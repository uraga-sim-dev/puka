// Bearing silhouettes are signs in the water, never a claim about optical visibility.
// All distances are measured to the existing atlas entry, not to a new invented coordinate.
(()=>{
const {sin,cos,atan2,tan,abs,PI}=Math,clamp=Nav.clamp;
const icons={
 whaleShark:'M2 31Q3 24 18 21L53 20L64 10L68 22Q78 24 96 29L116 9L111 31L116 46L96 35Q81 35 52 40L37 51L38 41L16 40Q3 38 2 31Z M9 30a2 2 0 1 0 4 0a2 2 0 1 0 -4 0 M20 25h3v3h-3Z M26 31h3v3h-3Z M32 25h3v3h-3Z M39 31h3v3h-3Z M46 25h3v3h-3Z M52 31h3v3h-3Z M58 25h3v3h-3Z M65 31h3v3h-3Z M72 27h3v3h-3Z M79 31h3v3h-3Z',
 spiderCrab:'M1 51L26 19L46 31L32 8L44 14L51 24L56 20L64 20L69 24L76 14L88 8L74 31L94 19L119 51L93 25L78 35L100 31L111 54L97 36L74 41L90 47L94 57L79 49L61 45L41 49L26 57L30 47L46 41L23 36L9 54L20 31L42 35L27 25Z',
 giantKelp:'M14 54L24 47Q18 42 8 22Q28 21 31 46L37 49Q12 8 27 5Q44 16 43 47Q51 25 42 15Q57 8 55 45Q67 24 61 2Q81 12 63 47Q87 38 78 13Q102 9 73 49Q94 37 101 25Q113 36 87 51L102 54Z',
 oarfish:'M1 35Q12 11 42 22T93 31L119 12Q111 28 98 34Q78 46 44 34L30 31L25 46L24 31L4 40Z',
 wreck:'M4 39L26 41 29 34H39V29H45V17H48V29H57V25H63L65 17H72L71 25H76L78 18H85L84 27H89V35H101V20H103V35L115 33 106 49 78 53 19 51Z M49 32H52V36H49Z M56 32H59V36H56Z M63 32H66V36H63Z M70 32H73V36H70Z',
 volcano:'M2 54Q14 49 28 41L40 29 45 22 53 19 64 22 71 19 80 27 88 36 98 43 118 53 88 56 40 55Z M47 25L55 24 38 43Z M64 26L74 25 92 43 72 33Z M55 15Q34 10 53 6Q60 -3 71 4Q89 1 80 11Q65 9 68 16L59 18Z',
 vent:'M7 55L19 49 27 45 29 32 36 30 38 39 45 38 49 17 55 15 62 18 61 29 68 32 73 24 80 23 84 39 91 37 92 47 114 55Z M50 12Q33 5 49 5Q57 -2 72 4Q87 0 85 9L72 10 58 13Z M74 20Q66 15 84 13Q99 11 92 18Z',
 observe:'M12 52L20 47 33 46 37 30H48V21H50V30H59V14H60V6H64V14H66V30H75V22H78V30H86L90 45 107 49 110 53H11Z M45 34L41 45H53V34Z M71 34V45H82L80 34Z M40 10H49V18H40Z M72 13H82V19H72Z',
 telecom:'M0 43Q22 42 32 34L38 27 47 22 79 22 86 26 91 33Q104 43 120 43V47Q102 48 88 37L81 39 75 42H46L38 38 33 38Q16 48 0 47Z M47 25H50V39H47Z M73 25H76V39H73Z',
 pipe:'M0 26L25 26V20H31V26L75 26V20H81V26H120V41H81V46H75V41H31V46H25V41H0Z M4 29V32H24V29Z M33 29V32H73V29Z M83 29V32H116V29Z',
 reef:'M10 54L14 32H28V14H65L72 29H98L111 54Z M21 37H33V49H21Z M44 37H56V49H44Z M67 37H78V49H67Z M85 37L96 48H85Z M34 18H43V28H34Z M49 18H59V28H49Z',
 port:'M2 18L116 13V22L107 23V52H99V23L81 24V54H74V24L43 26V55H35V26L19 27V53H11V27H2Z M42 28L70 46V52L42 34Z',
 wind:'M26 54L39 49 50 42 52 19H47V13H51V5H69V13H73V19H68L70 42 81 49 96 54Z M55 22V39H58V22Z M50 15V17H70V15Z',
 offshore:'M19 54L32 18H26V10H93V18H87L101 54H91L84 38 68 49H80V54H40V49H53L35 38 29 54Z M40 19L58 31 77 19Z M45 35L60 46 75 35 60 28Z',
 bridge:'M1 10H119V18H92V24H87V47H94V54H68V47H75V24H70V18H48V24H42V47H48V54H22V47H29V24H24V18H1Z',
 tunnel:'M5 53V46L22 39Q35 4 66 10Q94 15 100 42L115 53Z M36 51C36 13 84 13 84 51Z',
 fishery:'M9 18Q60 -3 111 18L100 47Q60 60 20 47Z M18 18Q60 5 102 18Q60 31 18 18Z M20 24L26 44 36 46 31 26Z M35 27L40 47 56 49V29Z M61 29V49L78 47 82 27Z M86 26L82 46 95 44 101 24Z',
 life:'M4 29Q14 28 24 20Q46 9 66 23Q84 34 96 28L117 13Q116 26 106 32Q111 34 115 47Q105 45 96 36Q69 36 56 43L41 43Q28 49 22 47L27 41Q3 39 4 29Z M16 29a2 2 0 1 0 4 0a2 2 0 1 0 -4 0',
 shark:'M2 33Q18 22 48 22L63 7 66 23 94 30 117 11 110 31 116 45 95 35 58 42 37 53 40 42Q12 40 2 33Z M22 30a2 2 0 1 0 4 0a2 2 0 1 0 -4 0',
 manta:'M3 7Q43 13 53 23L57 11 60 23 65 11 69 24Q97 11 117 6L74 42 61 45 61 59 59 59 59 45 47 42Z',
 squid:'M3 26L14 19Q32 14 69 28L81 22 116 16 86 28 116 31 81 34 111 52 71 38Q27 44 14 36Z'
};
const live=new Map();
function shape(p){
 if(p.story)return 'wreck';
 if(icons[p.life])return p.life;
 if(p.life){const f=Fauna.list.find(f=>f.id===p.life);return f.cat==='サメ'?'shark':f.cat==='エイ'?'manta':f.cat==='イカ'?'squid':'life'}
 if(p.subkind==='tunnel')return 'tunnel';
 if(p.kind==='fresh')return 'port';
 if(p.kind==='power')return 'telecom';
 if(p.kind==='seep'||p.id==='rise')return 'vent';
 return p.kind;
}
const name=(p,lang)=>lang?p.en:p.ja;
function hint(p,lang){
 if(!p)return '';
 if(p.story)return lang?'Watch quietly from outside.':'船の外から、しずかに見よう。';
 const note=p.note?.[lang]||p.spec?.[lang]||'';
 if(!note)return '';
 return String(note).split(lang?/(?<=\.)\s/:/(?<=。)/)[0];
}
function tag(p,lang){
 if(p.story)return lang?'Shipwreck':'沈船';
 if(p.life)return lang?'Wildlife':'生き物';
 return SeaAtlas.kinds[p.kind||'vent']?.[lang]||'';
}
function marker(p,lang){
 const el=document.createElement('div'),k=shape(p),title=name(p,lang);
 el.className='beacon';el.dataset.id=p.id;
 el.style.setProperty('--tint',SeaAtlas.kinds[p.story?'wreck':p.kind||'vent']?.[2]||'#91ffe0');
 el.innerHTML='<button class="shadow" data-a="landJump:'+p.id+'"><svg viewBox="0 0 120 60" aria-hidden="true"><path fill-rule="evenodd" d="'+(icons[k]||icons.reef)+'"/></svg><i></i><span></span></button><div class="beaconText"><b></b><small></small></div><div class="routes"><button class="diveTo" data-a="approach:'+p.id+'"></button><button data-a="landJump:'+p.id+'">'+(lang?'Go now':'すぐ行く')+'<small>'+(lang?'Jump straight there':'ひとっとび')+'</small></button></div>';
 const main=el.firstChild;main.title=(lang?'Go now to '+title:title+'にすぐ行く');main.setAttribute('aria-label',main.title);
 el.querySelector('b').textContent=title;
 el.querySelector('small').textContent=hint(p,lang);
 el.querySelector('.diveTo').textContent=lang?'Swim closer':'泳いで近づく';
 return el;
}
let latest,arrival,nearText;
function frame(g,focus){
 const layer=document.getElementById('distant'),q=g.loc,L=g.state.lang;
 if(!layer)return;
 if(layer!==latest||layer.langKey!==L){latest=layer;layer.langKey=L;layer.replaceChildren();live.clear();nearText=arrival=null}
 const disabled=(g.state.reliefOnly||!g.state.labels)&&!g.approaching;
 layer.hidden=disabled;
 if(disabled)return;
 const target=g.approaching;
 const list=[],W=innerWidth,H=innerHeight,narrow=W<730;
 const front=q.heading+(g.site?.frameNorth||0),angle=Math.atan(tan(g.camera.fov*PI/360)*g.camera.aspect);
 const here=g.site,goal=g.state.goalOff?null:g.state.goal;
 if(!here?.story||target)for(const p of Nav.landmarks){
   let d=Nav.dist(q,p);
   if(d<34||p.id===here?.id&&Math.hypot(q.x,q.z)<36)continue;
   const bearing=Nav.course(q,p)-front,rel=atan2(sin(bearing),cos(bearing)),lock=p===target,selected=lock||p.id===goal;
   if(!selected&&(d>950000||abs(rel)>angle*1.06||target))continue;
   const norm=clamp(rel,-angle,angle);
   let x=.5+.5*tan(norm)/tan(angle);
   const edge=x<.05?-1:x>.95?1:0;
   x=clamp(x,narrow?.19:.097,narrow?.81:.903);
   const y=clamp(.418+q.tilt*.53+(p.life?-.038:.039),.31,.54);
   list.push({p,x,y,d,lock,selected,edge,rel});
 }
 list.sort((a,b)=>Number(b.lock)-Number(a.lock)||Number(b.selected)-Number(a.selected)||a.d-b.d);
 const accepted=[];
 for(const item of list){
  const {p,d,x,y,lock,selected,edge,rel}=item;
  if(accepted.length>=(narrow?1:3)||accepted.some(o=>abs(o.x-x)*W<214))continue;
  if(!selected&&focus&&Math.abs(focus.screen.x-x*W)<143&&Math.abs(focus.screen.y-80-H*y)<100)continue;
  if(!selected&&Math.hypot(q.x,q.z)<24&&g.study&&d>8000&&(!['uraga','okinawa'].includes(here?.id)||d>160000||abs(x-.5)<.2))continue;
  accepted.push(item);
  let el=live.get(p.id);
  if(!el){el=marker(p,L);live.set(p.id,el);layer.append(el)}
  el.out=0;
  const m=clamp((Math.log10(150000)-Math.log10(d))/3.1,0,1);
  const close=selected||d<2300;
  el.classList.toggle('beaconClose',close);
  el.classList.toggle('beaconLock',lock);
  el.classList.toggle('beaconFirst',accepted.length===1&&!lock);
  el.classList.toggle('beaconDetail',d<1000&&!edge);
  el.style.left=(x*100).toFixed(3)+'%';el.style.top=(y*100).toFixed(2)+'%';
  el.style.setProperty('--span',Math.round((edge?66:73+m*171)*(narrow?.74:1))+'px');
  el.style.opacity=selected?1:clamp((angle*1.06-abs(rel))/.12,0,1)*clamp((950000-d)/100000,0,1);
  const label=(edge===-1?'‹  ':'')+tag(p,L)+' · '+Nav.distanceStr(d)+(edge===1?'  ›':'');
  const cap=el.querySelector('.shadow span');
  if(cap._raw!==label){cap._raw=label;cap.textContent=label}
  const b=el.querySelector('.diveTo');
  const title=lock?(L?'Stop':'止まる'):(L?'Swim closer':'泳いで近づく');
  if(b._raw!==title){b._raw=title;b.dataset.a=lock?'brake':'approach:'+p.id;b.innerHTML=title+(lock?'':'<small>'+(L?'Stop on the way':'とちゅうでとまれる')+'</small>')}
  el.classList.toggle('warpFirst',!lock&&d>(g.state.comfort?450:5000));
 }
 for(const [id,el] of live)if(!accepted.some(o=>o.p.id===id)){
   el.style.opacity='0';el.classList.add('leaving');el.out=el.out||performance.now();
   if(performance.now()-el.out>420){el.remove();live.delete(id)}
 }else el.classList.remove('leaving');
 const current=here&&(here.story||here.feature||here.id==='rise')&&Math.hypot(q.x,q.z)<24&&!target?here:null;
 const key=current?.id;
 if(key!==arrival){
   nearText?.remove();nearText=null;arrival=key;
   if(current){
    nearText=document.createElement('button');nearText.className='nearLandmark';nearText.dataset.a='record:'+key;
    nearText.innerHTML='<b></b><span></span>';
    nearText.firstChild.textContent=name(current,L);nearText.lastChild.textContent=hint(current,L);
    layer.append(nearText);
   }
 }
 if(nearText){
  const label=document.getElementById('label'),b=label.getBoundingClientRect();
  const collision=focus&&!label.hidden&&b.top<.14*H+nearText.offsetHeight+8&&b.bottom>.14*H&&b.left<W/2+nearText.offsetWidth/2+9&&b.right>W/2-nearText.offsetWidth/2-9;
  nearText.style.left=collision?(b.left+b.right>W?'39%':'61%'):'50%';
 }
}
function dissolve(g){
 // Keep the final complete frame over the first close one. No camera shake or blur.
 g.renderer.render(g.scene,g.camera);
 const source=g.renderer.domElement,c=document.createElement('canvas');
 c.width=source.width;c.height=source.height;
 c.getContext('2d').drawImage(source,0,0);
 c.className='landingFrame';source.after(c);
 const a=c.animate([{opacity:1},{opacity:0}],{duration:720,easing:'ease-in-out'});
 a.onfinish=a.oncancel=()=>c.remove();
}
window.Beacons={frame,dissolve,hint};
})();
