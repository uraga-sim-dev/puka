// UI-only travel. No persistence or world state changes until the commit callback.
(()=>{
'use strict';
let current=null;
const paint=()=>new Promise(resolve=>requestAnimationFrame(resolve));
const pause=ms=>new Promise(resolve=>setTimeout(resolve,ms));
function indicator(en,name){
 if(!document.getElementById('warpStyles')){
  const style=document.createElement('style');style.id='warpStyles';
  style.textContent=`
#warpTransit{margin:auto;width:min(365px,91vw);height:auto;max-height:92dvh;overflow:auto;box-sizing:border-box;text-align:center;align-items:center;gap:.64em;padding:1.55em 1.35em 1.2em;color:#f3fffa;background:linear-gradient(142deg,#095070,#083751);border:1px solid #bbfffb95;border-radius:24px;box-shadow:0 10px 32px #00375444;transition:opacity .14s}
#warpTransit::backdrop{background:#10799158;backdrop-filter:none;transition:background .14s}
#warpTransit.arriving::backdrop{background:#2195a99e}
#warpTransit.leaving{opacity:0}
#warpTransit.leaving::backdrop{background:transparent}
#warpTransit strong{font-size:1.24em;line-height:1.55;overflow-wrap:anywhere}
#warpTransit [role=status]{color:#b2f8f3;line-height:1.6}
#warpCancel{padding:.55em 1.6em;background:#106084;color:white;border:1px solid #a2f1ee90;border-radius:30px}
#warpCancel:disabled{visibility:hidden}
#warpTransit .gauge{display:flex;justify-content:center;align-items:center;gap:.44em;height:1.1em}
#warpTransit .gauge i{display:block;width:.63em;height:.63em;border:1.6px solid #d9ffff;background:#5ce6df;border-radius:50%;animation:pukaWait 1.2s ease-in-out infinite alternate}
#warpTransit .gauge i:nth-child(2){animation-delay:-.4s}
#warpTransit .gauge i:nth-child(3){animation-delay:-.8s}
@keyframes pukaWait{from{opacity:.3}to{opacity:1}}
@media(prefers-reduced-motion:reduce){#warpTransit .gauge i{animation:none}#warpTransit,#warpTransit::backdrop{transition:none}}
`;
  document.head.append(style);
 }
 const box=document.createElement('dialog');
 box.id='warpTransit';box.setAttribute('aria-labelledby','warpName');
 box.setAttribute('aria-describedby','warpStatus');
 box.innerHTML='<div class="gauge" aria-hidden="true"><i></i><i></i><i></i></div><strong id="warpName"></strong><span id="warpStatus" role="status"></span><button type="button" id="warpCancel"></button>';
 box.querySelector('strong').textContent=name||(en?'Your next stop':'つぎの海');
 box.querySelector('[role=status]').textContent=en?'Loading the sea…':'海を読み込み中…';
 const button=box.querySelector('button');
 button.textContent=en?'Cancel':'やめる';
 button.addEventListener('click',cancel);
 box.addEventListener('cancel',event=>{event.preventDefault();cancel()});
 document.body.append(box);
 box.showModal();
 return box;
}
function keyboard(event){
 if(!current||event.altKey||event.metaKey||event.ctrlKey)return;
 event.stopImmediatePropagation();
 if(event.key==='Escape'){event.preventDefault();cancel()}
 else if(event.repeat)event.preventDefault();
}
function discard(job){
 const hull=job.hull;if(!hull)return;
 job.hull=null;
 hull.userData.retire?.();
 const materials=new Set();
 hull.traverse(m=>{m.geometry?.dispose();if(m.material)materials.add(m.material)});
 for(const m of materials)m.dispose();
}
function finish(job){
 if(current!==job)return;
 current=null;
 if(Game.panel==='warpTransit')Game.panel='';
 window.removeEventListener('keydown',keyboard,true);
 job.box.close();job.box.remove();
 discard(job);
}
function cancel(){
 const job=current;
 if(!job||job.committed)return false;
 job.stop();finish(job);return true;
}
// Ownership passes once to game.js. A cancelled trip disposes only its own unmounted hull.
function takeHull(id){
 const job=current;
 if(!job?.committed||job.id!==id)return;
 const group=job.hull;job.hull=null;return group;
}
function prepareHull(site,job){
 if(!window.PukaWreck?.selected.has(site.id)||!window.DecompressionStream)return;
 const hull=job.hull=PukaWreck.make(site),u=hull.userData;
 if(!u.updateLOD||!u.ready)return;
 const far=u.ready();
 // Evaluate the near LOD in local space without moving the active camera.
 u.updateLOD({position:new THREE.Vector3(0,1,4),zoom:1},Game.renderer);
 return Promise.all([far,u.ready()]);
}
async function go(p,f,commit){
 if(current||!p||p.empty||p.land||p.checking||!Number.isFinite(p.lat)||!Number.isFinite(p.lon))return false;
 const en=!!Game.state.lang;
 const creature=f||(p.life&&Fauna.list.find(a=>a.id===p.life));
 const site=(p.life&&creature?Nav.home(creature):p.heading!=null?Nav.byId(p.site):p)||p;
 const target=p.life?site:p;
 const focus=creature?.id||p.focus||site.focus;
 const name=(creature||site)?.[en?'en':'ja']||creature?.latin;
 const job={id:site.id,committed:false,hull:null,box:indicator(en,name)};
 const cancelled=new Promise(resolve=>job.stop=resolve);
 current=job;
 // A beacon jump can start mid-swim without the map or guide pausing the simulation.
 // Keep that position fixed for both cancellation and the return waypoint.
 if(!Game.panel)Game.panel='warpTransit';
 window.addEventListener('keydown',keyboard,true);
 // Always let the top layer paint before decoding a grid or building geometry.
 const draw=()=>Promise.race([paint().then(paint),cancelled]);
 const wait=(tasks,ms)=>Promise.race([Promise.allSettled(tasks),pause(ms),cancelled]);
 try{
  await draw();if(job!==current)return false;
  // Keep the old terrain pinned until Game.warp selects the new anchor.
  // ready() uses the same default halo and cache keys as the arrival request.
  const terrain=Promise.resolve().then(()=>Terrain.ready(target.lat,target.lon,undefined,false));
  const detail=Promise.resolve().then(()=>{
   if(site.story)return prepareHull(site,job);
   if(focus&&!Game.state.reliefOnly)return Game.prepareAnimal?.(focus);
  });
  await wait([terrain,detail],4000);
  if(job!==current)return false;
  // Give any queued Escape or cancel action precedence over the change of site.
  await paint();if(job!==current)return false;
  const box=job.box;
  box.classList.add('arriving');
  box.querySelector('#warpStatus').textContent=en?'Getting the view ready…':'景色を準備中…';
  await draw();if(job!==current)return false;
  job.committed=true;box.querySelector('button').disabled=true;
  if(Game.panel==='warpTransit')Game.panel='';
  commit();
  // Mounted exhibits request the view-dependent detail only after the first camera update.
  await draw();
  const info=Game.study?.userData;
  if(!Game.state.reliefOnly&&typeof info?.ready==='function'){
   await wait([Promise.resolve().then(()=>info.ready())],950);
   await paint();
  }
  box.classList.add('leaving');
  if(!matchMedia('(prefers-reduced-motion: reduce)').matches)await pause(145);
  return true;
 }finally{finish(job)}
}
window.Warp=Object.freeze({go,cancel,takeHull,get busy(){return !!current}});
})();
