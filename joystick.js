// Independent pointer ownership lets one thumb steer while the other swims.
window.PukaPads=(()=>{
 'use strict';
 const G=Game, el=id=>document.getElementById(id);
 const pointers=new Map(), arrows={KeyA:'ArrowLeft',KeyD:'ArrowRight',Space:'ArrowUp',ShiftLeft:'ArrowDown'};
 let hint=true,buttons=[],stick,look,stickButton;
 function label(kanji,kana){
  return G.state.furigana===false?kanji:'<ruby>'+kanji+'<rt>'+kana+'</rt></ruby>';
 }
 function dismiss(){
  hint=false;el('padHint')?.remove();
 }
 function sync(){
  G.padKeys.clear();
  for(const p of pointers.values())for(const key of p.keys)G.padKeys.add(key);
 }
 function refresh(){
  if(!stick||!stick.isConnected)return;
  let x=0,y=0;
  for(const b of buttons){
   const key=b.dataset.key, down=G.held(key)||G.held(arrows[key])||
     (key==='ShiftLeft'&&(G.held('ShiftRight')||G.held('PageDown')))||(key==='Space'&&G.held('PageUp'));
   if(down!==b.classList.contains('pressed')){
    b.classList.toggle('pressed',down);b.setAttribute('aria-pressed',String(down));
   }
   if(down){x+=(key==='KeyD')-(key==='KeyA');y+=(key==='KeyS')-(key==='KeyW')}
  }
  const drag=[...pointers.values()].find(p=>p.pad===stick);
  if(drag){x=drag.dx;y=drag.dy}
  const factor=70/Math.max(1,Math.hypot(x,y));
  const transform='translate('+x*factor+'%,'+y*factor+'%)';
  if(stickButton.style.transform!==transform)stickButton.style.transform=transform;
 }
 function release(){
  pointers.clear();G.padKeys.clear();
  look?.classList.remove('activePad');refresh();
 }
 function update(e,p){
  if(p.pad===look){
   G.loc.heading+=(e.clientX-p.x)*G.state.sensitivity*.006;
   G.loc.tilt=Nav.clamp(G.loc.tilt-(e.clientY-p.y)*G.state.sensitivity*.0045,-.95,.95);
   p.x=e.clientX;p.y=e.clientY;return;
  }
  if(p.pad===stick){
   const rect=stick.getBoundingClientRect();
   const x=(e.clientX-rect.left-rect.width/2)/(rect.width*.32);
   const y=(e.clientY-rect.top-rect.height/2)/(rect.height*.32);
   p.dx=x;p.dy=y;p.keys=[];
   if(Math.abs(x)>.23&&Math.abs(x)>.42*Math.abs(y))p.keys.push(x<0?'KeyA':'KeyD');
   if(Math.abs(y)>.23&&Math.abs(y)>.42*Math.abs(x))p.keys.push(y<0?'KeyW':'KeyS');
  }
  if(p.keys.includes('KeyS'))G.auto=false;
  sync();refresh();
 }
 function bind(pad){
  pad.oncontextmenu=e=>e.preventDefault();
  pad.onpointerdown=e=>{
   if(e.button!==0||!G.playing||G.panel||G.photo)return;
   e.preventDefault();dismiss();
   pad.setPointerCapture(e.pointerId);
   const p={pad,x:e.clientX,y:e.clientY,keys:pad.dataset.key?[pad.dataset.key]:[]};
   pointers.set(e.pointerId,p);
   if(pad===look)look.classList.add('activePad');
   update(e,p);
  };
  pad.onpointermove=e=>{
   const p=pointers.get(e.pointerId);
   if(p&&p.pad===pad)update(e,p);
  };
  pad.onpointerup=pad.onpointercancel=pad.onlostpointercapture=e=>{
   if(!pointers.delete(e.pointerId))return;
   if(pad===look)look.classList.remove('activePad');
   sync();refresh();
  };
 }
 function mount(t){
  release();
  const direction=(key,jp,kana,en)=>'<button type="button" class="padDirection" data-key="Key'+key+'" aria-keyshortcuts="'+key+'" aria-pressed="false"><kbd>'+key+'</kbd><span>'+t(label(jp,kana),en)+'</span></button>';
  const height=(rise,key,code,jp,rd,en)=>'<button type="button" class="depthPad" id="'+(rise?'riseKey':'sinkKey')+'" data-key="'+code+'" aria-keyshortcuts="'+key+'" aria-pressed="false"><b aria-hidden="true">'+(rise?'↑':'↓')+'</b><span><kbd>'+key+'</kbd><strong>'+t(label(jp,rd)+'へ',en)+'</strong></span></button>';
  const aim=t(label('向','む')+'きを'+label('変','か')+'える','Look around');
  const start=t(label('左','ひだり')+'で'+label('動','うご')+'く　'+label('右','みぎ')+'で'+aim,'Move on the left · Look on the right');
  el('controls').insertAdjacentHTML('beforeend',
   '<div id="movePad" class="joystick" role="group" aria-label="'+t('うごく','Move')+'">'+
    direction('W','前','まえ','Forward')+direction('A','左','ひだり','Left')+
    direction('S','後','うしろ','Back')+direction('D','右','みぎ','Right')+'<i class="thumb"></i></div>'+
   '<div id="lookPad" class="joystick" role="group" aria-label="'+t('むきをかえる','Look around')+'"><i aria-hidden="true">↑</i><i aria-hidden="true">↓</i><span>'+aim+'</span><b aria-hidden="true">←　→</b></div>'+
   '<div id="heightPad">'+height(true,'Space','Space','上','うえ','Up')+height(false,'Shift','ShiftLeft','下','した','Down')+'</div>'+
   '<div id="mouseHint">'+t('マウスで向き・ホイールで上下','Move mouse to look · Scroll to rise or dive')+'</div>'+
   (hint?'<div id="padHint" role="status">'+start+'</div>':''));
  stick=el('movePad');look=el('lookPad');stickButton=stick.querySelector('.thumb');
  buttons=[...el('controls').querySelectorAll('[data-key]')];
  for(const pad of [stick,look,el('riseKey'),el('sinkKey')])bind(pad);
  G.ui.releasePads=release;
  refresh();
 }
 document.addEventListener('visibilitychange',()=>{if(document.hidden)release()});
 return {mount,refresh,release,dismiss};
})();
