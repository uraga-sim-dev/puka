(()=>{
'use strict';
const G=Game,S=G.state,$=id=>document.getElementById(id),D=$('dialog'),by=id=>Nav.byId(id)||Fauna.list.find(f=>f.id===id)||Field.list.find(f=>f.id===id);
const t=(ja,en)=>S.lang?en:ja,txt=v=>Array.isArray(v)?v[S.lang]:v,nm=p=>p?Language.name(p,S.lang):t('外洋','Open ocean'),alt=p=>S.lang?(p.latin||''):p.en||p.latin||'';
const icons={
 menu:'M4 6H20 M4 12H20 M4 18H20',
 star:'M12 2l3.2 6.55L22 9.6l-5 4.9 1.2 7L12 18l-6.2 3.5 1.2-7-5-4.9 6.8-1.05Z',
 layers:'M12 2L2 7L12 12L22 7ZM2 12L12 17L22 12M2 17L12 22L22 17',
 flat:'M2 5L9 2L15 5L22 2V19L15 22L9 19L2 22ZM9 2V19M15 5V22',
 globe:'M22 12a10 10 0 1 1-20 0 10 10 0 0 1 20 0M2 12h20M12 2c6 5 6 15 0 20C6 17 6 7 12 2',
 book:'M12 6Q7 2 2 5v15q5-3 10 0 5-3 10 0V5q-5-3-10 1v14M5 9q2-1 4 0M5 13q2-1 4 0',
 camera:'M2 8q0-2 2-2h3l2-3h6l2 3h3q2 0 2 2v11q0 2-2 2H4q-2 0-2-2zM16.5 13a4.5 4.5 0 1 1-9 0 4.5 4.5 0 0 1 9 0M18.6 9h.1',
 sound:'M3 9h4l5-5v16l-5-5H3zM16 8q4 4 0 8M19 4q7 8 0 16',
 mute:'M3 9h4l5-5v16l-5-5H3zM16 9l6 6M22 9l-6 6',
 settings:'M10 2h4l.55 2.78 2.11.91L19 4.2 21.8 7l-1.5 2.4.9 2.1L23 12v2l-2.1.65-.86 2.13 1.15 2.09-2.77 2.55-2.04-1.44-2.04.91L14 23h-4l-.5-2.38-2.13-.87-2.32 1.21-2.53-2.67 1.33-2.27L3 14l-2-.58V10l2.37-.52.86-2.05L3 5.1 5.78 2.6 8 4l1.65-.6ZM15.5 12a3.5 3.5 0 1 1-7 0 3.5 3.5 0 0 1 7 0',
 close:'M5 5l14 14M19 5L5 19',next:'M9 5l7 7-7 7',back:'M20 12H4m7-7-7 7 7 7',
 play:'M7 4q0-1 1-.5L21 12 8 20.5q-1 .5-1-.5z',plus:'M5 12h14M12 5v14',minus:'M5 12h14',
 help:'M22 12a10 10 0 1 1-20 0 10 10 0 0 1 20 0M9 9a3 3 0 1 1 4.5 2.6q-1.5.8-1.5 2.4M12 17.4v.3',
 anchor:'M15 5a3 3 0 1 1-6 0 3 3 0 0 1 6 0M12 8v14M2 13c0 11 20 11 20 0m-17 3-3-3-1 4m18-1 3-3 1 4M8 11h8',
 wave:'M2 7q2-3 5 0t5 0 5 0 5 0M2 12q2-3 5 0t5 0 5 0 5 0M2 17q2-3 5 0t5 0 5 0 5 0',
 pin:'M12 22Q4 14 4 10a8 8 0 0 1 16 0q0 4-8 12M15 10a3 3 0 1 1-6 0 3 3 0 0 1 6 0',
 compass:'M22 12a10 10 0 1 1-20 0 10 10 0 0 1 20 0M16 6l-1 8-8 4 2-8z',
 fish:'M6 12 2 7v10l4-5q7-12 16 0-9 12-16 0M17 11h.1M15 6q-3 6 0 12',
 records:'M5 5h15v16H5zM3 9h4M3 13h4M3 17h4M10 10h6M10 14h4M7 2h11',
 gem:'M3 9 8 3h8l5 6-9 12zM3 9h18M8 3l4 6 4-6M12 9v12',
 check:'M4 13l5 5L20 6',full:'M8 4H3v5M16 4h5v5M3 15v5h5M21 15v5h-5',
 dice:'M6 3h12q3 0 3 3v12q0 3-3 3H6q-3 0-3-3V6q0-3 3-3ZM8 8h.1M12 12h.1M16 16h.1',
 flag:'M5 22V4q4-3 8 0t8 0v10q-4 3-8 0t-8 0',
 down:'M12 2v12m-5-5 5 5 5-5M2 19q2-3 5 0t5 0 5 0 5 0',
 photo:'M3 4h18v16H3zM3 17l6-6 5 5 3-3 4 4M17 8h.1',
 save:'M12 2v13m-5-5 5 5 5-5M3 16v5h18v-5'
};
const I=id=>id?'<svg viewBox="0 0 24 24" fill="'+(id==='play'?'currentColor':'none')+'" stroke="currentColor" stroke-width="1.85" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="'+icons[id]+'"/></svg>':'';
const btn=(a,label,ic='',cls='pill',title='')=>'<button data-a="'+a+'" class="'+cls+'" '+(title?'title="'+title+'" aria-label="'+title+'"':'')+'>'+I(ic)+label+'</button>';
const circle=(a,ic,title)=>btn(a,'',ic,'circle',title);
const float=(s,n=1)=>s.toLocaleString('en-US',{minimumFractionDigits:n,maximumFractionDigits:n});
const seenCount=items=>items.reduce((sum,f)=>sum+Number(!!S.seen[f.id]),0);
let planet,toastTimer,focus=null,view=null,actionId='',listKind='animals',previousPanel='',lastCompass=-9999,atlasSelection,globeTab=0,photos=[];
function say(text){clearTimeout(toastTimer);$('toast').textContent=text;$('toast').classList.add('show');toastTimer=setTimeout(()=>$('toast').classList.remove('show'),3200);}
function tools(){
 $('tools').innerHTML=(!G.playing?btn('language',t('EN','日本語'),'','pill','日本語 / English'):'')+
 circle('sound',S.sound?'sound':'mute',t('環境音','Ambient sound'))+circle('help','help',t('遊び方','Controls'))+circle('full','full',t('全画面','Full screen'))+circle('settings','settings',t('設定','Settings'));
}
function intro(){
 let logo=t('<div>プカ<span>と</span></div><b>7</b>つ<span>の</span>海','Puka<div><span>and the</span> <b>7</b> Seas</div>');
 $('intro').innerHTML='<div class="brand"><div class="eyebrow">'+t('PUKA　·　アルファ版 0.3.2','PUKA　·　ALPHA 0.3.2')+(PukaGraphics.mode==='2d'?t('　·　かるいひょうじ','　·　LITE'):'')+'</div><h1 class="logo '+(S.lang?'en':'')+'">'+logo+'<svg class="logoWave" viewBox="0 0 290 40" fill="none" aria-hidden="true"><path d="M3 26Q40 8 86 21T173 19T258 18" stroke="#79fbe7" stroke-width="9" stroke-linecap="round"/><circle cx="274" cy="15" r="5" fill="#fff"/><circle cx="289" cy="4" r="3" fill="#a8ffee"/></svg></h1><div class="start">'+
 btn('start',t('浦賀水道 南口から','Start at Uraga')+I('next'),'play','primary')+
 (S.resumePosition!==false&&S.pos?btn('resume',t('つづきから','Continue')+I('next'),'back','secondary resumeDive'):'')+
 btn('map',t('地球儀から選ぶ','Choose on globe')+I('next'),'globe','secondary')+
 btn('traffic',t('船とブイ','Ships & buoys')+I('next'),'anchor','secondary')+
 '</div></div><div class="bottom"><div class="here">'+I('pin')+'<div>'+(G.site?.story?t('海の記憶','Remembrance'):nm(G.site))+'<span>'+(G.site?.story?txt(G.site.region):G.site?.fiction?t('物語の世界','Imaginary place'):Nav.coords(G.loc,3))+'</span></div></div><div class="introLinks">'+
 btn('aisChoice',t('出航時のAIS','Departure AIS')+' · '+(S.departAIS?'ON':'OFF'),'','pill')+
 btn('origin',t('プカのお話','Puka’s story'),'book')+'</div></div>';
 $('intro').querySelector('[data-a=aisChoice]').setAttribute('aria-pressed',String(!!S.departAIS));
}
// The player controls visibility. Swimming, changing speed and time never hide the HUD.
let hudShown=true;
function controls(show=hudShown){
 hudShown=show;
 if(!show)PukaPads.release();
 $('hud').classList.toggle('quiet',!show);
 $('tools').hidden=G.photo||(G.playing&&!show);
 if(!$('controls'))return;
 $('controls').hidden=!show;
 $('hudToggle').textContent=show?t('かくす','Hide'):t('だす','Show');
 $('hudToggle').setAttribute('aria-expanded',String(show));
}
function hud(){
 const item=(id,ic,text,k)=>btn(id,text+'<sup>'+k+'</sup>',ic,'',text+' ['+k+']');
 $('hud').innerHTML='<div id="swimReadout">'+
 '<button id="place" data-a="location" title="'+t('この場所について','About this place')+'"></button>'+
 '<div id="depth"><span class="meter">'+t('深さ','Depth')+'</span><strong id="number"></strong><span class="unit">'+(Units.us?'ft':'m')+'</span></div>'+
 '<button id="swimStats" data-a="speedMenu" title="'+t('速さをえらぶ（1～6）','Choose speed (1–6)')+'"><span class="meter">'+t('速さ','Speed')+'</span><span id="gear" data-plain></span><output id="velocity" data-plain></output></button></div>'+
 '<div id="studyPins" hidden></div><div id="sighting" hidden><button id="label" data-a="read"></button>'+circle('photo','camera',t('写真を撮る','Take a photo'))+'</div>'+
 '<div id="controls" hidden><canvas id="compass"></canvas><div id="localInfo"><button id="chart" data-a="survey" class="glass"></button><button class="pill" id="goal" data-a="target"></button><div id="historyRead"></div></div>'+
 '<div id="swimMenu"><div id="motionKeys"><div class="glass" id="speed" role="group" aria-label="'+t('泳ぐ速さ','Swim speed')+'">'+G.speeds.map((m,i)=>{
  const speed=m.toLocaleString('en-US')+' m/s';
  return btn('speed'+i,'<b>'+(i+1)+'</b><small data-plain>'+speed+'</small>','','',t('速さ ','Speed ')+(i+1)+' · '+speed);
 }).join('')+'</div>'+
 '<button data-a="dive" id="diveKey" aria-keyshortcuts="V"></button><button data-a="reverseDive" id="reverseDive" hidden></button></div>'+
 '<div class="glass" id="nav">'+item('map','globe',t('地図','Map'),'M')+item('guide','book',t('図鑑','Guide'),'B')+item('photo','camera',t('写真','Photo'),'P')+item('log','records',t('記録','Log'),'J')+item('history','anchor',t('海の記憶','History'),'H')+'</div></div></div>';
 $('hud').insertAdjacentHTML('beforeend','<button id="hudToggle" class="pill" data-a="toggleHud" aria-controls="controls swimReadout diveMap"></button>');
 $('controls').append($('speed'));
 PukaPads.mount(t);
 lastCompass=-9999;focus=null;
 $('shutter').innerHTML='<div id="photoLens" role="group" aria-label="'+t('写真の倍率','Photo zoom')+'">'+[1,2,4,8,12].map(z=>'<button data-a="lens:'+z+'" aria-pressed="'+(z===G.photoZoom)+'">'+z+'×</button>').join('')+'</div>'+btn('cancelPhoto',t('戻る','Back'),'back')+btn('shoot','','camera','circle shot',t('撮る','Capture'))+btn('album',t('アルバム','Album'),'photo');
}
function refresh(){
 PukaPads.release();
 Language.apply(S.lang);$('water').setAttribute('aria-label',t('プカと7つの海','Puka and the Seven Seas'));document.body.classList.toggle('active',G.playing);$('intro').hidden=G.playing;
 $('hud').hidden=!G.playing||G.photo;$('tools').hidden=G.photo;$('shutter').hidden=!G.photo;
 document.body.classList.toggle('photo',G.photo);
 if(!G.playing)intro();else hud();tools();controls();G.save();
}
function compass(){
 let heading=((G.loc.heading+(G.site?.frameNorth||0))/Nav.rad%360+360)%360,c=$('compass');
 c.hidden=!!G.site?.story&&G.site.frameNorth==null;
 if(c.hidden)return;
 if(Math.abs(lastCompass-heading)<.16&&c.width===c.clientWidth*2)return;
 c.width=c.clientWidth*2;c.height=114;lastCompass=heading;
 let a=c.getContext('2d');a.scale(2,2);a.translate(c.width/4,0);a.textAlign='center';
 a.fillStyle='#ffdf61';a.beginPath();a.moveTo(-5,37);a.lineTo(5,37);a.lineTo(0,29);a.fill();
 for(let i=Math.floor(heading/5)*5-60;i<heading+60;i+=5){
  let x=(i-heading)*3.2;let major=i%45===0;
  a.fillStyle=major?'white':'#d6f7ff';a.globalAlpha=Math.max(0,Math.min(1,2-Math.abs(x)/(c.width/8)));
  a.fillRect(x-1,22,major?2:1,major?7:3);
  if(major){a.font="bold 15px 'Segoe UI'";a.fillText(['N','NE','E','SE','S','SW','W','NW'][(i/45+8)%8],x,16);}
 }
}
function setHTML(el,html){if(el._last!==html){el.innerHTML=html;el._last=html;}}
function placeInfo(p,q){
 if(p?.story)return WreckIndex.position(p,S.lang)+' · '+WreckIndex.model(p,S.lang);
 if(p?.fiction)return t('物語の世界　場所も建物も空想だよ','A legend · Imaginary site and buildings');
 if(p?.id==='bermuda')return t('実在の島々　「魔の三角海域」は伝説','Real islands · The Triangle is a legend');
 if(p?.feature&&!p.natural)return t('位置は概略　設備の形と配置は推定','Approximate area · Illustrative model');
 if(p?.wonder==='volcano')return t('位置は概略　噴火のようすは想像図','Regional marker · Imagined eruption');
 if(p?.wonder==='hadal'){
   if(q.depth<=5)return t('水面の近く','Near the surface');
   if(G.info.bottom-q.depth>60)return t('海溝の上','Above the trench');
   return t('海溝の底','Trench floor');
 }
 if(p?.wonder==='smokers')return t('熱水噴出孔の模型　温度は一例','Hydrothermal vents · Example temperatures');
 if(p?.feature)return t('位置は概略　近くの景色は想像図','Approximate area · Illustrated scene');
 if(p?.id?.startsWith('habitat_'))return t('生息域の一例　位置は概略','Example habitat · Approximate location');
 return Nav.coords(q);
}
function studyPins(){
 const target=$('studyPins'),study=G.study,notes=study?.userData.notes;
 target.hidden=!!focus||!study?.visible||!notes?.length||!S.labels;
 if(target.hidden)return;
 // A projected location alone says nothing about depth. Test in metres before projecting.
 let nearest=null,range=6;
 for(let i=0;i<notes.length;i++){
   const v=notes[i].point.clone().applyMatrix4(study.matrixWorld),r=v.length();
   if(r>range)continue;
   v.project(G.camera);
   if(v.z<=0||v.z>=1||Math.abs(v.x)>.87||v.y>.52||v.y<-.68)continue;
   range=r;nearest={i,x:(v.x+1)*innerWidth/2,y:(1-v.y)*innerHeight/2};
 }
 target.hidden=!nearest;
 if(!nearest)return;
 const {i,x,y}=nearest;
 setHTML(target,btn('clue:'+i,txt(notes[i].title),'','studyPin'));
 const b=target.firstChild,left=Nav.clamp(x-b.offsetWidth/2,8,innerWidth-b.offsetWidth-8);
 b.style.left=Math.round(left)+'px';b.style.top=Math.round(y-b.offsetHeight-22)+'px';
 b.style.setProperty('--pin',(x-left)+'px');
}
function shipScale(p){
 if(!p.length)return '';
 const n=Math.round(p.length);
 return '<div class="shipScale">'+I('anchor')+'<strong>'+t('もとの全長はプカ約'+n+'台分','Original length ≈ '+n+' Pukas')+'</strong><small>'+t('ひれを広げたプカの幅を 1 m としたゲーム内の比較だよ。','For comparison, Puka measures 1 m across the fins in this game.')+'</small></div>';
}
function updateControls(p,q,history){
 PukaPads.refresh();
 const ascent=returningToSurface();
 $('diveKey').hidden=!!history||G.info.bottom<9;
 setHTML($('diveKey'),G.diving?'■ '+t('止まる','Stop'):ascent?'↑ '+t('水面へ','Surface'):'↓ '+t('海底へ','Dive'));
 $('diveKey').classList.toggle('busy',!!G.diving);
 $('reverseDive').hidden=$('diveKey').hidden||!!G.diving||!G.pausedDive||q.depth<=1.31||G.info.bottom-q.depth<=3.01;
 if(!$('reverseDive').hidden)setHTML($('reverseDive'),ascent?'↓ '+t('海底へ','Dive'):'↑ '+t('水面へ','Surface'));
 $('chart').hidden=G.info.kind!=='grid'&&!history;
 setHTML($('chart'),I('layers')+t('海底地形図','Bathymetry'));
 $('speed').hidden=false;
 [...$('speed').children].forEach((b,i)=>{b.disabled=!!history&&i!==0;b.classList.toggle('on',G.level===i);b.setAttribute('aria-pressed',String(G.level===i));});
 const dest=G.approaching||Nav.byId(S.goal);
 $('goal').hidden=!!G.nearShip||!!history||!dest||(!G.approaching&&(S.goalOff??(p?.feature||G.study&&!['channel','kerama'].includes(p?.wonder))));
 if(!$('goal').hidden){
   const m=Nav.dist(dest,q);
   $('goal').dataset.a=G.approaching?'brake':'target';
   setHTML($('goal'),I('flag')+(G.approaching?t('止まる','Stop'):t('目的地','Goal'))+' · '+Nav.distanceStr(m));
 }
 const field=p&&Field.list.find(o=>o.site===p.id);
 const nearby=SurfaceTraffic.regionAt(q)&&!S.reliefOnly&&!p?.feature&&!history?btn('traffic',t('船とブイ','Ships & buoys'),'anchor'):'';
 setHTML($('historyRead'),nearby+(p?.feature?btn('record:'+p.id,p.natural?t('海域の解説','Area notes'):t('説明用の模型','Illustration'),'book'):history?btn('story',t('この船の記録を読む','Read the story'),'book'):field&&p.id!=='uraga'&&S.labels?btn('record:'+field.id,t('この海の記録','Field notes'),'book'):''));
 compass();
}
function frame(){
 const q=G.loc,p=G.site,history=p?.story;
 const e=G.nearShip,model=e?.type==='ship'?UragaFleet.ships[e.model]:e;
 const title=e&&S.labels?(e.sample?t('見本 · ','Model · '):e.seen?'AIS · ':'')+nm(model):nm(p);
 setHTML($('place'),I(history||e?'anchor':'pin')+'<strong>'+title+'</strong>');
 const out=(id,s)=>{if($(id)._prev!==s){$(id)._prev=s;$(id).textContent=s}};
 out('number',Units.depthValue(q.depth,1));
 out('gear',(G.level+1)+'/6');
 out('velocity',float(G.mps,1)+' m/s'+(S.speedHourly?' · '+Units.speed(G.mps):''));
 $('frame').style.opacity=G.fast&&!S.comfort?S.vignette/100:0;
 if(!$('controls').hidden)updateControls(p,q,history);
 // Keep just one nearby name. A narrow hysteresis band avoids flicker on the edge.
 const tag=$('sighting');
 let next=null;
 if(hudShown&&S.labels&&!history){
  for(const o of G.animals){
   if(!o.visible||o.range>(o===focus?6:5.5)||o.screen.y<Math.max(145,innerHeight*.19)||o.screen.y>innerHeight*.9||o.screen.x<innerWidth*.05||o.screen.x>innerWidth*.95)continue;
   if(!next||o.range<next.range)next=o;
  }
 }
 focus=next;tag.hidden=!focus;
 if(focus){
   const a=focus.f;
   setHTML($('label'),'<strong>'+(a.sample||focus.specimen?t('標本 · ','Specimen · '):'')+(nm(a)===a.latin&&a.marks?txt(a.marks):nm(a))+'</strong>');
   const x=Nav.clamp(focus.screen.x,tag.offsetWidth/2+8,innerWidth-tag.offsetWidth/2-8);
   const y=Nav.clamp(focus.screen.y-(focus.size>=5?88:54),tag.offsetHeight+74,innerHeight-70);
   tag.style.left=Math.round(x)+'px';tag.style.top=Math.round(y)+'px';
   tag.style.setProperty('--pin',(focus.screen.x-x+tag.offsetWidth/2)+'px');
   G.seen(a);
 }
 studyPins();
 window.SeaSound?.set(S.sound&&G.panel!=='break',S.volume,G.area,G.fast,S.ambience);
}
function closePanel(){
 planet?.destroy();planet=null;G.panel='';D.close();G.stop();sound();
}
function open(id,title,ic,html,extra=''){
 resetPointers();planet?.destroy();planet=null;G.stop();G.panel=id;
 D.innerHTML='<header><h2 id="panelName">'+I(ic)+title+'</h2>'+extra+circle('close','close',t('閉じる','Close'))+'</header><div class="main">'+html+'</div>';
 if(!D.open)D.showModal();
}
const box=html=>'<section class="panel">'+html+'</section>';
const sub=text=>'<div class="sub">'+text+'</div>';
const action=html=>'<div class="action">'+html+'</div>';
const band=html=>'<div class="band">'+html+'</div>';
const minor=text=>'<small>'+text+'</small>';
const src=(url,text=t('出典','Source'))=>url?'<span class="reference">'+text+'</span>':'';
const sourceName=p=>S.lang&&/[一-龯ぁ-んァ-ヺ]/.test(p.source||'')?String(p.url).split('/')[2]:p.source;
const row=(id,ic,title,subtitle,trail='',sel=false)=>btn(id,'<span>'+title+'<small>'+subtitle+'</small></span>'+trail,ic,'row'+(sel?' selected':''));
function travel(p,f){
 if(!p||p.land||p.checking||p.empty)return;
 return Warp.go(p,f,()=>{closePanel();G.photo=false;G.play();G.warp(p,f);refresh()});
}
// Only render trusted catalogue labels and numeric positions. AIS names never
// become HTML. Keep the same vessel selected when switching from stern to bow.
let trafficRegion,visitSurface;
const lastView=Object.fromEntries(SurfaceTraffic.regions.map(id=>[id,{}]));
function trafficPanel(region){
 if(!Object.hasOwn(lastView,region))return;
 trafficRegion=region;
 const last=lastView[region],fleet=UragaFleet.ships;
 const list=SurfaceTraffic.inArea(region);
 const reports=list.filter(e=>e.type==='ship'&&e.seen).sort((a,b)=>Nav.dist(a,G.loc)-Nav.dist(b,G.loc));
 let marks=list.filter(e=>e.type!=='ship');
 // An uncharted area offers a real buoy in another area, with its location shown.
 const localMarks=marks.length;
 const markRegion=localMarks?region:SurfaceTraffic.regions.filter(k=>SurfaceTraffic.catalog[k].length)
  .sort((a,b)=>Nav.dist(Nav.byId(a),Nav.byId(region))-Nav.dist(Nav.byId(b),Nav.byId(region)))[0];
 if(!localMarks)marks=SurfaceTraffic.catalog[markRegion];
 const samples=Object.keys(fleet).map(key=>SurfaceTraffic.sample(region,key));
 const ships=reports.concat(samples);
 const name=o=>t(o.ja,o.en);
 const status=SurfaceTraffic.status==='local'?t('見本の船で遊んでいます。出航時のAISは設定で選べます。','Model ships. Departure AIS is available in Settings.'):SurfaceTraffic.status==='loading'?t('出航時の船の位置を調べています','Checking vessel positions at departure…'):
   SurfaceTraffic.status==='offline'?t('AISにつながらないので、見本の船で遊べます','AIS unavailable. Explore the model fleet.'):
   reports.length?t('出航時の船の位置を使っています。船はその場にとどまります。','Ships stay at their positions from departure.'):
   t('この海では船の位置が届きませんでした。見本の船で遊べます。','No vessel reports here. Explore the model fleet.');
 const group=(label,options)=>options?'<optgroup label="'+label+'">'+options+'</optgroup>':'';
 const option=(i,label)=>'<option value="'+i+'">'+label+'</option>';
 const shipOptions=group(t('出航時の船','Ships at departure'),reports.map((e,i)=>
   option(i,'AIS '+(i+1)+' · '+name(fleet[e.model])+' · '+Nav.distanceStr(Nav.dist(G.loc,e)))).join(''))+
  group(t('見本の船','Model fleet'),samples.map((e,i)=>option(i+reports.length,name(fleet[e.model]))).join(''));
 const markOptions=marks.map((e,i)=>option(i,(e.seen?'AIS · ':'')+
   name(e).replace(/^(浦賀水道航路|金武中城港|Kin-Nakagusuku · )/,'').replace(/灯浮標$/,'ブイ'))).join('');
 const areas=SurfaceTraffic.regions.map(k=>option(k,name(Nav.byId(k))+(SurfaceTraffic.catalog[k].length?'  ⚓':''))).join('');
 const card=(id,label,options)=>
  '<section class="marineCard"><label for="'+id+'">'+label+'</label>'+
   '<select data-plain id="'+id+'">'+options+'</select><img alt="" id="'+id+'Photo">'+
  '<div id="'+id+'Info" aria-live="polite"></div><div class="action" id="'+id+'Actions"></div></section>';
 const note=t('形、色、軸や羽根の数、装備の位置には推定をふくみます。','Shapes, colours, shafts, blade counts and equipment positions include estimates.');
 open('traffic',t('船とブイ','Ships & buoys'),'anchor',box(
   '<div class="marineMenu"><div class="seaPicker"><label for="seaChoice">'+t('海を選ぶ','Select area')+'</label><select id="seaChoice" data-plain>'+areas+'</select><span>'+t('⚓ 標識の記録あり','⚓ Charted marks')+'</span></div>'+
   '<p>'+status+'</p><div class="marineGrid">'+
   card('shipMenu',t('船を選ぶ','Choose a ship'),shipOptions)+
   card('markMenu',localMarks?t('ブイ・灯標を選ぶ','Choose a buoy or beacon'):t('別の海のブイ · ','Other waters · ')+name(Nav.byId(markRegion)),markOptions)+'</div>'+
   minor(note)+minor('Data: AISHub contributors (www.aishub.net) · Open Waters AIS volunteer database (openwaters.io/ais/) · ODbL 1.0')+'</div>'));
 const shipMenu=$('shipMenu'),markMenu=$('markMenu');
 $('seaChoice').value=region;$('seaChoice').onchange=()=>trafficPanel($('seaChoice').value);
 const same=ships.find(e=>e===last.ship||last.ship?.sample&&e.sample&&e.model===last.ship.model);
 const initial=same||reports.find(e=>e.model==='shirahama')||reports[0]||
   samples.find(e=>e.model===(region==='uraga'?'coastal499':'ferry144'));
 shipMenu.selectedIndex=ships.indexOf(initial);
 markMenu.selectedIndex=Math.max(0,marks.indexOf(last.mark));
 const look=(part,label)=>btn('look:'+part,label,'next');
 function shipInfo(){
  const e=ships[shipMenu.selectedIndex],spec=fleet[e.model];
  const [a,b]=spec.blades,jet=spec.drive==='jet',tandem=['crp','pod'].includes(spec.drive);
  const screw=jet?t('ウォータージェット','Waterjet'):tandem?t('前後に２つ・羽根は'+a+'枚と'+b+'枚',a+' + '+b+' blades · contra-rotating'):
    t((b?'２軸・羽根はそれぞれ':'１軸・羽根は')+a+'枚',(b?'Twin shafts · '+a+' blades each':'Single shaft · '+a+' blades'));
  $('shipMenuPhoto').src='data/vessels/'+e.model+'.webp';
  $('shipMenuInfo').innerHTML='<strong>'+name(spec)+'</strong>'+
    minor(t('全長 ','Length ')+Units.size(e.length)+'　'+screw)+
    minor((e.sample?t('見本','Model'):'AIS')+' · '+Nav.coords(e)+(spec.thrusters.length?t('　船首スラスター ',' · Bow thrusters ')+spec.thrusters.length:''));
  $('shipMenuActions').innerHTML=look('stern',t('船尾へ','Stern'))+look('bow',t('船首へ','Bow'));
 }
 function markInfo(){
  const m=marks[markMenu.selectedIndex],fixed=m.type==='beacon';
  $('markMenuPhoto').src='data/vessels/'+(fixed?'beacon':m.wave?'wave':m.color)+'.webp';
  $('markMenuInfo').innerHTML='<strong>'+name(m)+'</strong>'+
   minor(m.wave?t('波を測る球と係留ロープ','Wave sensor and mooring line'):fixed?t('海底からのびる柱','A fixed pile rises from the seabed'):t('くさりと海底のおもり','Chain and seabed weight'))+
   minor((m.seen?'AIS · ':'')+Nav.coords(m));
  $('markMenuActions').innerHTML=look('top',t('水面へ','Surface'))+
    look('anchor',fixed?t('柱の下へ','Footing'):t('おもりへ','Weight'));
 }
 shipMenu.onchange=()=>{last.ship=ships[shipMenu.selectedIndex];shipInfo()};
 markMenu.onchange=()=>{last.mark=marks[markMenu.selectedIndex];markInfo()};
 shipInfo();markInfo();
 visitSurface=part=>{
  const ship=part==='stern'||part==='bow';
  const entry=ship?ships[shipMenu.selectedIndex]:marks[markMenu.selectedIndex];
  Warp.go(SurfaceTraffic.position(entry,part),null,()=>{
   // The local bathymetry is available after the warp prefetch.
   const area=ship?region:markRegion;
   const visit=SurfaceTraffic.inspection(area,entry,part);
   if(!visit){say(t('この地点では係留の深さを確認できません。','Mooring depth is unavailable here.'));return}
   const {dest,visible}=visit;
   last[ship?'ship':'mark']=entry;
   SurfaceTraffic.choose(area,visible);
   closePanel();S.reliefOnly=false;G.photo=false;
   G.warp(dest);refresh();
   if(visible!==entry)say(t('船の近くの水深が足りないので、同じ形の見本を見よう。','Too shallow at this position. Showing the same model in deeper water.'));
  });
 };
}
G.ui.trafficReady=()=>{if(G.panel==='traffic')trafficPanel(trafficRegion)};
function split(inner){return '<aside class="side">'+inner+'<div class="list" id="rows"></div></aside>';}
function searchBox(hint){return '<input type="search" autocomplete="off" autocorrect="off" spellcheck="false" id="find" placeholder="'+hint+'" aria-label="'+hint+'">';}
const searchForm=s=>s.normalize('NFKC').toLowerCase().replace(/[ァ-ヶ]/g,c=>String.fromCharCode(c.charCodeAt(0)-96));
const aliases={eggJelly:'目玉焼きクラゲ めだまやきくらげ',redAbalone:'レッドアバロニ',northernShrimp:'アマエビ'};
function matches(p){
 const q=$('find').value.trim().toLowerCase();if(!q)return true;
 if(q&&searchForm([p.ja,Reading.kana(p.ja),aliases[p.id]||''].join(' ')).includes(searchForm(q)))return true;
 return !q||[p.ja,p.en,Reading.kana(p.ja),p.latin,p.cat,p.family,...(p.marks||[]),...(p.sites||[]).map(k=>nm(Nav.byId(k))),...(p.spec||[]),...(p.linkInfo?.coasts||[]),...(p.wonder?p.note||[]:[]),...WreckIndex.terms(p),...(p.feature?SeaAtlas.kinds[p.kind].slice(0,2):[]),...(p.region||[]),...(p.sea!=null?Atlas.seas[p.sea]:[])].join(' ').toLowerCase().includes(q);
}
function globe(initial=G.site||{...G.loc,ja:'現在地',en:'Current position',id:G.loc.site}){
 planet=openMarineMap({initial,simple:!arguments.length,open,t,txt,nm,I,btn,circle,row,searchBox,selectPoint:p=>atlasSelection=p,guide,travel,say});
}
function chart(){
 const fromMap=G.panel==='map';
 const p=fromMap&&atlasSelection&&!atlasSelection.empty?atlasSelection:G.loc;
 open('sky',t('星図','Star chart'),'star','<section id="skyChart"></section>',btn(fromMap?'map':'guide',fromMap?t('地図へ','Map'):t('図鑑へ','Guide'),'back'));
 StarChart.show($('skyChart'),p,!!S.lang);
}
const storyYear=p=>p.yearLabel?txt(p.yearLabel):String(p.year);
const photoGrid=(pics)=>'<div class="grid">'+pics.map(p=>btn('pic:'+p.id,'<img alt="" src="'+p.data+'"><span>'+nm(Nav.byId(p.site))+' · '+float(p.depth,1)+' m</span>','','')).join('')+'</div>';
// Section through the published marker. Sample the same terrain as the game.
function troughProfile(p){
 const pts=[];
 for(let i=-24;i<=24;i++){
  const q=Nav.step(p,Math.PI/4,i*500);
  pts.push(Math.max(0,-Geo.elevation(q.lat,q.lon)));
 }
 const scale=Math.ceil(Math.max(...pts)/500)*500||500;
 const y=d=>Math.round(16+94*d/scale);
 const floor=pts.map((d,i)=>(12+7*i)+','+y(d)).join(' ');
 const label=t('海底の断面','Sea floor profile');
 return '<figure class="troughProfile"><figcaption>'+label+'　'+t('南西から北東へ','SW to NE')+' · '+Units.distance(24000)+'</figcaption>'+
  '<svg role="img" aria-label="'+label+'" viewBox="0 0 360 120" width="100%">'+
  '<rect width="360" height="120" rx="10" fill="#094060"/><path fill="#1582a1" d="M12 16H348V110H12Z"/>'+
  '<polyline fill="#1c5466" stroke="#9ff1de" stroke-width="2" points="12,110 '+floor+' 348,110"/>'+
  '<path stroke="#ffee8f" stroke-dasharray="4 3" d="M180 16V'+y(pts[24])+'"/>'+
  '<circle cx="180" cy="'+y(pts[24])+'" r="4" fill="#ffeb8a"/>'+
  '<text x="180" y="39" fill="#fff" stroke="#054465" stroke-width="3" paint-order="stroke" text-anchor="middle" font-size="16" font-weight="bold">'+Units.depth(pts[24],1,0)+'</text></svg>'+
  minor(t('黄色の点が代表点。深さは推定で、たてに広げた図だよ。','Yellow marks the regional point. Estimated depths, vertically exaggerated.'))+'</figure>';
}
function coastCard(p){
 if(p.id==='sea-sagami-trough')return troughProfile(p);
 if(!p.linkInfo)return '';
 const n=p.linkInfo;
 const meta=p.kind==='observe'?t('陸上局の地域','Shore stations'):p.kind==='pipe'?t('結ぶ地域','Regions linked'):t('陸揚げ地域','Landings');
 return '<div class="coastCard"><span>'+t('長さ','Length')+'</span><strong>'+t('約 ','≈ ')+n.length+'</strong><span>'+meta+'</span><strong>'+txt(n.coasts)+'</strong><span>'+t('使用開始','In service')+'</span><strong>'+p.year+t('年','')+'</strong></div>'+minor(t('公開ルートは概略です。地図には海域の目印だけを載せています。','Public routes are approximate. The map marks only a broad area.'));
}
function specimenViews(a,b=null){
 const tools='<button type="button" data-viewpoint="side">'+t('横から','Side')+'</button><button type="button" data-viewpoint="top">'+t('上から','Top')+'</button><button type="button" data-viewpoint="front">'+t('正面','Front')+'</button>'+
  '<button type="button" id="compareSamples" aria-pressed="'+!!b+'">'+(b?t('ひとつに もどす','One at a time'):t('くらべる','Compare'))+'</button>';
 if(!b)return '<div id="specView">'+tools+'<output></output></div>';
 return '<div id="samplePair">'+sub(t('魚の標本　体長を 100 にそろえて くらべよう','Fish specimens · Both body lengths set to 100'))+
  '<div class="sampleColumns">'+[a,b].map(f=>'<b>'+nm(f)+'</b>').join('')+'</div>'+
  '<div id="turntable" class="paired"><span>↔　'+t('ドラッグで回転','Drag to turn')+'</span></div>'+
  '<div id="specView"><div class="sampleColumns">'+[a,b].map(f=>'<div><output aria-label="'+nm(f)+'"></output>'+minor(t('標本の体長 ','Sample length ')+Units.size(f.size))+'</div>').join('')+'</div>'+tools+'</div>'+
  '<p>'+t('リストから魚をえらぶと、右の標本がかわるよ。','Pick another fish in the list to replace the specimen on the right.')+'</p>'+
  minor(t('体長はおびれのつけねまで。ひれや色は推定です。','Length ends at the base of the tail. Fins and colours are estimates.'))+'</div>';
}
function entry(p){
 if(p.feature){
  const cat=SeaAtlas.kinds[p.kind][S.lang],year=p.year&&!p.linkInfo?'　·　'+p.year+t('年',''):'';
  return sub(cat+year)+'<h3>'+nm(p)+'</h3>'+minor(alt(p))+band(txt(p.region)+'　·　'+t('海域の代表点','Regional marker'))+
    coastCard(p)+'<p>'+txt(p.note)+'</p>'+(p.spec?'<p>'+txt(p.spec)+'</p>':'')+minor(t('地図の印はおおまかな地域を示しています。','Markers show broad regions.')+(p.natural?(p.wonder?t(' 近くの景色や形は学習用の想像図です。縮尺は実際と異なります。',' The nearby scenery is an illustration, not to scale.'):''):t(' 水中で見えるのはしくみを学ぶための模型です。実際の位置や形とは異なります。',' The model illustrates how it works. Actual locations and shapes differ.')))+
    action(btn('visit:'+p.id,t('ここへ行く','Go here'),'play','primary')+btn('showMap:'+p.id,t('地図で見る','View map'),'globe'))+
    minor(t('資料　','Source · ')+sourceName(p));
 }
 if(p.body){
   const hab=Nav.byId(p.site);
   return sub(alt(p))+'<h3>'+nm(p)+'</h3><h4>'+txt(p.q)+'</h4><p>'+txt(p.body)+'</p>'+
   band(I('pin')+nm(hab)+'　'+Nav.coords(hab))+
   minor(t('海のしくみを紹介するための例です。物の位置や大きさは演出です。','An educational example. Placements and sizes are illustrative.'))+
   action(btn('visit:'+hab.id,t('この海へ行く','Visit this sea'),'play','primary')+btn('showMap:'+hab.id,t('地球儀','Globe'),'globe'))+src(p.url);
 }
 const f=!!p.latin,h=!!p.story,hab=f?Nav.home(p):p;
 const record=f?S.seen[p.id]:S.visits[p.id];
 const found=photos.filter(a=>f?a.names.includes(p.id):a.site===p.id);
 const obs=Nav.water(hab,hab);
 let title=p.sample?t('魚の標本　','Fish specimen · ')+txt(p.marks):f?(!S.lang&&p.cat?p.cat+'　':'')+(nm(p)===p.latin&&p.marks?txt(p.marks):p.latin):h?txt(p.region):p.sea!=null?txt(Atlas.seas[p.sea]):p.area==='lake'?t('湖・湾','Lake / bay'):t('川','River');
 return sub(title)+'<h3>'+nm(p)+'</h3>'+(p.sample?minor((nm(p)===p.latin?'':p.latin+' · ')+p.family+' · '+p.qty+t(' 点の標本',' specimens')):S.lang||nm(p)===alt(p)?'':minor(alt(p)))+
 (f?'<div id="turntable"><span>↔　'+t('ドラッグで回転','Drag to turn')+'</span></div>':'')+
 (p.sample?specimenViews(p):'')+
 band(f?(p.sample?t('標本の体長 ','Sample length '):t('大きさの目安 ','Approx. size '))+Units.size(p.size)+'　'+t('出会える深度 ','Game depth ')+Units.depthValue(p.min,1,0)+'–'+Units.depth(p.max,1,0)+'　'+nm(hab):
 h?WreckIndex.tag(p,S.lang)+'　'+storyYear(p)+'　'+t('水深 約 ','Depth ≈ ')+p.depth.toLocaleString('en-US')+' m　'+WreckIndex.length(p,S.lang)+'<br>'+WreckIndex.stance(p,S.lang):
 (p.fiction?t('伝説・空想の場所','Imaginary location'):Nav.coords(p))+'　'+(obs.kind==='grid'?t('推定水深 ','Est. bottom '):t('設定水深 ','Simulated '))+float(obs.bottom,1)+' m')+
 '<p>'+(p.note?txt(p.note):t('水域の形は地図をもとに簡略化しています。','The shape of this waterway is simplified from a map.'))+'</p>'+
 fieldLinks(p)+(h?shipScale(p)+(p.damage?'<p>'+txt(p.damage)+'</p>':'')+'<p>'+txt(p.story)+'</p>'+minor(WreckIndex.position(p,S.lang)+(p.exact?'　'+Nav.coords(p,4):'')+' · '+WreckIndex.model(p,S.lang)+'<br>'+t('模型で推定した部分　','Estimated in the model · ')+WreckIndex.limits(p,S.lang)+'<br>'+t('水深は資料の概数です。模型の大きさや配置は、外から見やすいように調整しています。','Depths are approximate. Scale and placement are adjusted for viewing.')):'')+
 (obs.kind==='inland'?minor(t('内水域の水深・川幅はゲーム用の設定です。','Inland depths and river widths are illustrative.')):'')+
 (p.sample?minor(t('ひれや色は推定です。地図はすむ地域の例です。体長はおびれのつけねまで。','Fins and colours are estimates. The marker represents a region. Length ends at the base of the tail.')):f?minor(t('大きさは体長やひれを広げた幅などの目安。画面では小さな生き物を拡大しています。','Size may refer to length or span. Smaller creatures are magnified for viewing.')):'')+
 action(btn('visit:'+p.id,f?t('会いに行く','Go see it'):t('ここへ行く','Visit'),'play','primary')+
 (f?circle('speak:'+p.id,'sound',t('名前を聞く','Read name')):'')+btn('showMap:'+hab.id,t('地球儀','Globe'),'globe')+
 (record?btn('revisit:'+p.id,t('記録地点に戻る','Return to record'),'back'):'') )+
 minor((record?I('check')+' '+new Date(record.date).toLocaleDateString()+' · '+(h?WreckIndex.position(p,S.lang):p.fiction?t('物語の場所','Imaginary site'):Nav.coords(record))+' · '+float(record.depth)+' m　':'')+
 (p.url?src(p.url,t('資料　','Source · ')+(sourceName(p)||String(p.url).split('/')[2])):'')+
 (p.num&&obs.kind==='grid'?('　'+((g)=>src(RegionIndex[g.key]?.url||Geo.url,g.source+' · '+g.spacing))(Terrain.point(p.lat,p.lon))):''))+(found.length?photoGrid(found):'');
}
 const labels={魚:'Fish',深海魚:'Deep-sea fish',サメ:'Sharks',エイ:'Rays',ウミガメ:'Sea turtles',クジラ:'Whales',イルカ:'Dolphins',ペンギン:'Penguins',アザラシ:'Seals',アシカ:'Sea lions',セイウチ:'Walruses',オットセイ:'Fur seals',タコ:'Octopuses',イカ:'Squid',クラゲ:'Jellies',カニ:'Crabs',エビ:'Shrimps',貝:'Shells',ウミウシ:'Sea slugs',ヒトデ:'Sea stars',サンゴ:'Corals',海藻:'Algae',海草:'Seagrass',クリオネ:'Sea angels',ヨコエビ:'Amphipods',ウニ:'Sea urchins',ナマコ:'Sea cucumbers',イソギンチャク:'Anemones'};
function returningToSurface(){
 return G.pausedDive?G.pausedDive==='up':G.info.bottom-G.loc.depth<=4;
}
function lifeFilters(items){
 const cats=[...new Set(items.map(f=>f.cat))];
 const areas=Object.entries(GuidePairs.english).filter(([area])=>items.some(f=>GuidePairs.inWater(f,area)));
 return '<div id="lifeFilters"><select id="lifeGroup" aria-label="'+t('種類','Type')+'"><option value="">'+t('すべて','All types')+'</option><option value="@here">'+t('この水域','Local area')+'</option>'+cats.map(c=>'<option value="'+c+'">'+t(c,labels[c]||c)+'</option>').join('')+'</select>'+
  '<select id="lifeWater" aria-label="'+t('水域','Water')+'"><option value="">'+t('すべての水域','All waters')+'</option>'+areas.map(([ja,en])=>'<option value="'+ja+'">'+t(ja,en)+'</option>').join('')+'</select>'+
  (items===Fauna.regular?'<label><input id="pairOnly" type="checkbox"> '+t('くらべる','Compare')+'</label>':'')+
  '<label><input id="newOnly" type="checkbox"> '+t('まだ見ていない','Unseen')+'</label><b id="lifeTotal"></b></div>';
}
// A comparison is an observation aid. Opening one never writes to the sighting log.
function compareLife(host,a,choices,water){
 const controls=document.createElement('div');
 controls.id='fishCompare';
 const button=(label,fn)=>{
  const b=document.createElement('button');
  b.type='button';b.textContent=label;b.onclick=fn;
  return b;
 };
 const panel=document.createElement('div');panel.className='compareNotes';panel.hidden=true;
 const tools=document.createElement('div');tools.className='pairTools';tools.hidden=true;
 const toggle=button('',()=>show(panel.hidden));
 let index=0;
 function show(on){
  const b=choices[index];
  panel.hidden=tools.hidden=!on;toggle.setAttribute('aria-pressed',String(on));
  toggle.textContent=on?t('ひとつに もどす','One at a time'):t('くらべる','Compare')+'　'+(nm(b)===b.latin&&b.marks?txt(b.marks):nm(b));
  host.classList.toggle('paired',on);
  const viewer=inspectCreature(host,a,on?b:null);
  if(!on)return;
  tools.replaceChildren();
  const place=Nav.byId(GuidePairs.shared(a,b,water));
  const views=[['side',t('横から','Side')],['top',t('上から','Top')],['front',t('正面','Front')]];
  for(const [key,label] of views){
   const b=button(label,()=>viewer.pose(key));
   b.dataset.pose=key;tools.append(b);
  }
  const still=button('',()=>{
   const stopped=viewer.pause();
   still.textContent=stopped?t('うごかす','Move'):t('とめる','Pause');
   still.setAttribute('aria-pressed',String(stopped));
  });
  still.textContent=t('とめる','Pause');still.dataset.pause='';tools.append(still);
  if(choices.length>1)tools.append(button(t('つぎの あいて','Next match')+' '+(index+1)+'/'+choices.length,()=>{
   index=(index+1)%choices.length;show(true);
  }));
  panel.innerHTML=[a,b].map(f=>'<div><b>'+nm(f)+'</b> · '+Units.size(f.size)+'<br>'+txt(f.note)+'</div>').join('')+
    '<small>'+nm(place)+t(' で どちらも 見られるよ。くらべやすいように 大きさを そろえたよ。',' · Both live in this area. The models are enlarged to compare shapes.')+'</small>';
 }
 controls.append(toggle,tools,panel);host.after(controls);
 show(!!$('pairOnly')?.checked);
}
function guide(sel=null,kind=null){
 listKind=kind||(sel?sel.feature?'features':sel.sample?'samples':sel.latin?'animals':sel.body?'notes':sel.story?'history':'places':'animals');
 let chosen=sel,hasEntries=false,partner=null,savedFilters;
 const animals=listKind==='samples'?Fauna.specimens:Fauna.regular;
 const biology=listKind==='animals'||listKind==='samples';
 let hist=listKind==='history';
 const groupTitle=listKind==='samples'?t('魚の標本','Fish specimens'):t('通常図鑑','Life guide');
 const groupCount=biology?'<span class="catalogSize">'+groupTitle+'　'+animals.length.toLocaleString(S.lang?'en-US':'ja-JP')+t('項目',' entries')+'</span>':'';
 open(hist?'history':'guide',hist?t('海の記憶','Remembrance'):t('海の図鑑','Field guide')+groupCount,hist?'anchor':'book',
 split(searchBox(hist?t('ふねの なまえを さがす','Find a ship'):t('なまえ・がくめい・うみをさがす','Search names and regions'))+'<div id="guideTabs" class="chips"></div>'+(biology?lifeFilters(animals):''))+'<section class="panel'+(hist?' memories':'')+'" id="detail"></section>',
 hist?'':btn('sky',t('星図','Stars'),'star')+btn('log','<span class="guideSeen">'+(listKind==='samples'?t('見た標本','Specimens seen'):t('見た生き物','Life seen'))+'</span>'+seenCount(animals)+' / '+animals.length,'check','pill',t('発見記録','Sightings')));
 function listing(){
   const items=listKind==='wonders'?SeaAtlas.wonders:listKind==='features'?SeaAtlas.list:biology?animals:listKind==='history'?HistorySea.list:listKind==='notes'?Field.list:[...Atlas.places,...Nav.all.filter(p=>/^ne\d/.test(p.id))];
   let shown=items.filter(matches);
   if(biology){
    const cat=$('lifeGroup').value,water=$('lifeWater').value;
    if(water)shown=shown.filter(p=>GuidePairs.inWater(p,water));
    if($('pairOnly')?.checked)shown=shown.filter(p=>GuidePairs.peers(p,water).length);
    if(cat==='@here')shown=shown.filter(p=>Nav.can(p,G.loc,G.loc.depth,G.area));
    else if(cat)shown=shown.filter(p=>p.cat===cat);
    if($('newOnly').checked)shown=shown.filter(p=>!S.seen[p.id]);
    $('lifeTotal').textContent=shown.length+t(' 件',' found');
   }
   // Pin the first specimen while the child searches for a second one.
   hasEntries=shown.length>0;
   if(!partner&&!shown.includes(chosen))chosen=hist&&!$('find').value.trim()?null:shown[0];
   $('guideTabs').innerHTML=[['animals',t('生き物','Life')],['samples',t('魚の標本','Fish specimens')],['wonders',t('海のふしぎ','Wonders')],['places',t('水域','Places')],['features',t('海の設備と自然','Sites & nature')],['notes',t('海のしくみ','Ocean life')],['history',t('海の記憶','History')]].map(([a,b])=>btn('kind:'+a,b,'',a===listKind?'on':'')).join('');
   $('rows').innerHTML=shown.map(p=>row('entry:'+p.id,p.latin?'fish':p.story?'anchor':'wave',nm(p),p.story?'':p.marks?(p.sample?t('標本 · ','Specimen · '):'')+txt(p.marks)+' · '+nm(Nav.home(p)):alt(p),S.seen[p.id]||S.visits[p.id]?I('check'):'',p===(partner||chosen))).join('');
   if(partner){
    const pinned=$('rows').querySelector('[data-a="entry:'+chosen.id+'"]');
    if(pinned)pinned.disabled=true;
    if(!hasEntries)$('rows').innerHTML=minor(t('ほかの魚をさがしてね','Try searching for another fish.'));
   }
   const tabs=$('guideTabs'),active=tabs.querySelector('.on');
   if(active&&tabs.scrollWidth>tabs.clientWidth)tabs.scrollLeft=active.getBoundingClientRect().left-tabs.getBoundingClientRect().left+tabs.scrollLeft-12;
   if(!partner||!$('samplePair'))renderEntry();
 }
 function renderEntry(){
   const pose=$('specView')?.querySelector('[data-viewpoint][aria-pressed=true]')?.dataset.viewpoint;
   $('detail').innerHTML=partner?specimenViews(chosen,partner):chosen?entry(chosen):hist&&hasEntries?'<div class="chooseMemory">'+I('anchor')+'<strong>'+t('見たい船をえらんでね','Choose a ship to visit')+'</strong></div>':minor(t('検索結果がありません','No results'));
   $('detail').scrollTop=0;
   if(chosen&&(listKind==='places'||listKind==='wonders')&&!['river','lake','myth'].includes(chosen.area)){
    const item=chosen,dest=$('detail');
    Terrain.prefetch(item.lat,item.lon).then(()=>{
     if(item===chosen&&dest.isConnected)dest.innerHTML=entry(item);
    });
   }
   if(chosen?.sample){
    if(!partner)$('specView').after($('detail').querySelector('.action'));
    inspectCreature($('turntable'),chosen,partner,pose);
    $('compareSamples').onclick=()=>{
     const filters=[$('find'),$('lifeWater'),$('lifeGroup'),$('newOnly')];
     if(partner){
      partner=null;
      filters.forEach((el,i)=>{el[el.type==='checkbox'?'checked':'value']=savedFilters[i]});
     }
     else{
      savedFilters=filters.map(el=>el.type==='checkbox'?el.checked:el.value);
      // Offer a recognisable contrast in the same water where possible.
      const peers=animals.filter(f=>f!==chosen&&f.sites.some(id=>chosen.sites.includes(id)));
      const pool=peers.length?peers:animals.filter(f=>f!==chosen);
      const height=f=>f.measure[1]/f.measure[0];
      const score=f=>(nm(f)!==f.latin?1:0)+Math.abs(height(f)-height(chosen));
      partner=pool.reduce((a,b)=>score(a)>=score(b)?a:b);
      $('find').value='';$('lifeWater').value='';$('lifeGroup').value='';$('newOnly').checked=false;
     }
     listing();
     const selected=$('rows').querySelector('.selected');
     requestAnimationFrame(()=>selected?.scrollIntoView({block:'nearest',inline:'center'}));
     $('compareSamples').focus({preventScroll:true});
    };
    return;
   }
   if(chosen?.latin){
    const host=$('turntable'),water=$('lifeWater').value;
    const choices=GuidePairs.peers(chosen,water);
    if(choices.length)compareLife(host,chosen,choices,water);
    else inspectCreature(host,chosen);
   }
 }
 $('find').oninput=listing;
 for(const el of document.querySelectorAll('#lifeFilters select,#lifeFilters input'))el.onchange=()=>{listing();$('rows').scrollTo(0,0)};
 $('rows').onclick=e=>{
   const a=e.target.closest('button');if(!a||a.disabled)return;
   $('rows').querySelector('.selected')?.classList.remove('selected');
   const item=by(a.dataset.a.slice(6));
   if(partner)partner=item;else chosen=item;
   a.classList.add('selected');renderEntry();
 };
 listing();$('rows').querySelector('.selected')?.scrollIntoView({block:'nearest'});
}
function fieldLinks(p){
 if(!p)return '';
 const links=Field.list.filter(o=>o.site===p.id);
 return links.length?action(links.map(o=>btn('record:'+o.id,nm(o),'book')).join('')):'';
}
async function survey(){
 const q={...G.loc},site=G.site;
 const title=t('海底地形図','Bathymetry')+'　'+(site?.story?txt(site.region):!site&&Terrain.point(q.lat,q.lon).key==='savo'?t('ガダルカナル周辺・サボ島北西','Guadalcanal · NW of Savo Island'):nm(site));
 open('survey',title,'wave','<section id="compareGrid">'+t('地形を読み込み中…','Loading terrain…')+'</section>');
 const slot=$('compareGrid');
 await Terrain.ready(q.lat,q.lon);
 if(!slot.isConnected)return;
 Survey.draw(slot,q,Boolean(S.lang));
 if(site?.story){
  const note=document.createElement('p');
  note.textContent=WreckIndex.position(site,S.lang)+t('。地形格子の水深と、資料にある船の水深には差があります。',' · Charted depths and reported wreck depths can differ.');
  slot.prepend(note);
 }
}
function locationInfo(){
 const q=G.loc,p=G.site,h=G.info;
 const g=Terrain.point(q.lat,q.lon);
 const origin=({regional:t('地域資料','Regional grid'),direct:t('実測由来','Direct source'),indirect:t('推定由来','Indirect source'),mixed:t('混合','Mixed'),unknown:t('不明','Unknown'),land:t('陸・対象外','Land / unavailable')})[Geo.quality(q.lat,q.lon)];
 const s=h.kind==='grid'?(g.source+' · '+g.spacing+' · '+origin+(g.blended?t(' · 境界で混合',' · Edge blend'):'')+(g.fallback?t(' · 広域版',' · Base layer'):'')):h.kind==='inland'?t('Natural Earth · 水深と川幅は演出','Natural Earth · simulated depth and width'):h.kind==='wreck'?WreckIndex.position(p,S.lang)+t('・水深は文献に基づく概数',' · Approximate reported depth'):t('ゲーム用の設定','Illustration');
 open('location',nm(p),'pin',box(sub(p?.fiction?placeInfo(p,q):p?.story&&!p.exact?txt(p.region):Nav.coords(q,6))+band(t('深度 ','Depth ')+float(q.depth)+' m　'+(h.kind==='grid'?t('推定水深 ','Est. bottom '):h.kind==='wreck'?t('文献水深 約 ','Reported '):t('設定水深 ','Simulated '))+float(h.bottom,1)+' m')+
 '<p>'+s+'</p>'+minor(t('海の水深は格子から補間した推定値です。岩やサンゴ、小さな沈船、観測機、ケーブル、動物の配置は演出です。航海には使えません。','Ocean depths are interpolated estimates. Rock formations, corals, small wrecks, instruments, cables and wildlife are illustrative. Not for navigation.'))+
 (p?.note?'<p>'+txt(p.note)+'</p>':'')+fieldLinks(p)+action((p?btn('readSite',t('図鑑で読む','Read in guide'),'book','primary'):'')+btn('map',t('地球儀を開く','Open globe'),'globe')+btn('credits',t('出典','Sources')))));
}
function log(album=false){
 const sightings=(items,title)=>'<h4>'+title+'　'+seenCount(items)+' / '+items.length+'</h4>'+items.filter(f=>S.seen[f.id]).sort((a,b)=>S.seen[b.id].date-S.seen[a.id].date).map(f=>{const p=S.seen[f.id];return row('record:'+f.id,'fish',nm(f),new Date(p.date).toLocaleDateString(S.lang?'en-US':'ja-JP')+' · '+nm(Nav.byId(p.site))+' · '+Units.depth(p.depth,1,0),I('next'));}).join('');
 open('log',t('観測記録','Observation log'),'records',box(
 '<div class="chips">'+btn('log',t('発見記録','Sightings'),'check',album?'':'on')+btn('album',t('写真 ','Photos ')+photos.length,'photo',album?'on':'')+'</div>'+
 (album?(photos.length?photoGrid(photos):'<p>'+t('写真モードを開いて、カメラのボタンか Enter で撮影しよう。','Open photo mode and press Enter or the shutter.')+'</p>'+btn('photo',t('写真を撮る','Take a photo'),'camera','primary')):
 band(t('訪れた地点 ','Visited ')+Object.keys(S.visits).length+'　'+t('メモリ ','Memories ')+S.collected.length+' / 50')+
 minor(t('見た生き物 ','Life seen ')+seenCount(Fauna.regular)+' / '+Fauna.regular.length+'　'+t('魚の標本 ','Fish specimens ')+seenCount(Fauna.specimens)+' / '+Fauna.specimens.length)+
 minor(t('名前が画面に出たときに記録します。金色のメモリは、近くを通ると拾えます。','Sightings are saved when a name appears. Swim near a golden memory to pick it up.'))+
 sightings(Fauna.regular,t('生き物','Wildlife'))+sightings(Fauna.specimens,t('魚の標本','Fish specimens'))+
 '<h4>'+t('訪れた場所','Visited places')+'</h4>'+Object.keys(S.visits).reverse().map(Nav.byId).filter(Boolean).map(p=>row('record:'+p.id,p.story?'anchor':'pin',nm(p),p.story?WreckIndex.position(p,S.lang):p.fiction?t('物語の世界','Imaginary place'):Nav.coords(S.visits[p.id]),S.collected.includes(p.id)?I('gem'):'')).join(''))));
}
function localDate(d){return new Date(d).toLocaleString(S.lang?'en-US':'ja-JP');}
function season(p){return txt([['冬','Winter'],['春','Spring'],['夏','Summer'],['秋','Autumn']][(Math.floor((new Date(p.date).getMonth()+1)/3)+(p.lat<0?2:0))%4]);}
function detailPic(p){
 const a=Nav.byId(p.site);
 open('pic',nm(a),'photo',box('<img class="photoView" alt="" src="'+p.data+'">'+band(localDate(p.date)+'　'+season(p)+'　'+(a?.story?storyYear(a):a?.fiction?t('物語','Legend'):t('現代','Present'))+'　'+(a?.story?WreckIndex.position(a,S.lang):a?.fiction?t('空想の場所','Imaginary place'):Nav.coords(p))+'　'+float(p.depth)+' m')+
 '<div class="chips">'+p.names.map(id=>btn('record:'+id,nm(by(id)),'fish','')).join('')+'</div>'+
 action(btn('album',t('アルバム','Album'),'back')+btn('download:'+p.id,t('画像を保存','Download'),'save','primary')+btn('returnPhoto:'+p.id,t('ここに戻る','Return here'),'pin'))));
}
function database(){
 return new Promise((resolve,reject)=>{
  let req=indexedDB.open('puka.photos.lite.v3',1);
  req.onupgradeneeded=()=>req.result.createObjectStore('photos',{keyPath:'id'});
  req.onerror=()=>reject(req.error);req.onsuccess=()=>resolve(req.result);
 });
}
let photoDB;
database().then(db=>{
 photoDB=db;let req=db.transaction('photos').objectStore('photos').getAll();
 req.onsuccess=()=>{photos=req.result.reverse();};
}).catch(()=>{photoDB=null;});
function photo(){
 G.stop();
 if(!G.playing)G.play();
 closePanel();G.photo=!G.photo;G.photoZoom=G.photo?S.photoZoomStart:1;refresh();$('frame').style.opacity=0;
}
let lastShot=-500;
function shoot(){
 if(performance.now()-lastShot<500)return;lastShot=performance.now();
 let data=G.snap(),names=G.animals.filter(o=>o.visible).map(o=>o.f.id),id=Date.now();
 const p={...G.loc,id,names,data,date:id};photos.unshift(p);
 function fail(){say(t('端末に保存できません。アルバムから画像を保存してください','Storage unavailable. Download the photo from the album.'));}
 if(photoDB){
  try{const tx=photoDB.transaction('photos','readwrite');tx.objectStore('photos').put(p);
  tx.oncomplete=()=>say(t('アルバムに保存しました','Saved to album'));tx.onabort=fail;}catch{fail();}
 }else fail();
}
function credits(){
 open('credits',t('出典と制作','Credits & sources'),'book',box(
 sub('PUKA AND THE SEVEN SEAS   /   0.3')+
 '<h4>'+t('船とブイ','Ships & buoys')+'</h4>'+
 minor('Uraga Simulator · MIT · '+t('海上保安庁 水路通報','Japan Coast Guard Notices to Mariners'))+
 minor('Data: AISHub contributors (https://www.aishub.net/terms).')+
 minor('Contains information from the Open Waters AIS volunteer database (https://openwaters.io/ais/), available under the Open Database License (ODbL) 1.0 (https://opendatacommons.org/licenses/odbl/1-0/).')+
 '<h4>'+t('世界の地形','Global terrain')+'</h4><p>'+src(Geo.url,Geo.source)+'<br>'+src(Inland.url,Inland.source)+'</p><h4>'+t('地域の地形データ','Regional bathymetry')+'</h4><p>'+Object.values(RegionIndex).filter((r,i,a)=>a.findIndex(x=>x.source===r.source)===i).map(r=>src(r.url,r.source)+' · '+src(r.licenseUrl,r.license)+'<br><small>'+r.credit+'</small>').join('<br>')+'<br>'+t('範囲を切り出し、格子の向きと単位をそろえて丸め、境界を合成しました。','Cropped, reoriented, rounded and blended along the edges.')+'</p>'+
 minor(t('取得日 ','Retrieved ')+Geo.date+t('。浅い海や大陸棚は細かく、深い海は粗くしました。7地域には詳細格子を使っています。読み込み中は旧版の6分・15秒格子を使用。実測・推定の混合です。湖と川の輪郭は簡略化し、水深と川幅は仮の値です。',' · Adaptive seafloor grid and seven regional grids. 6′ and 15″ base while loading. Interpolated from measured and estimated data. Inland outlines simplified, depths and widths simulated.'))+
 '<h4>'+t('図鑑と海の記憶','Guide and history')+'</h4><p>'+t('図鑑に資料の提供元を表示します。生き物の大きさと出現範囲は目安です。沈船は公表地点または概略位置と、資料をもとにした模型で表しています。','The guide lists sources. Sizes and encounter ranges are illustrative. Wrecks use published or approximate locations and interpretive models.')+'</p>'+
 '<h4>'+t('星図・環境音','Stars & sounds')+'</h4><p>HYG v4.1 · David Nash (Astronexus) · CC BY-SA 4.0<br>'+t('星の位置・明るさ・色のデータを抜き出して加工しました。海の音はプログラム内で合成しています。','Star data extracted and adapted. Water sounds are synthesized locally.')+'</p>'+
 minor(t('明るさ、距離、起伏、配置は演出です。航海には使えません。','Light, distances, relief and placements are stylized. Not for navigation.'))+
 '<h4>'+t('ライセンス','Licences')+'</h4><p>'+src('LICENSE.txt','Puka · MIT')+'　'+src('THIRD-PARTY.md',t('外部資料の利用条件','Third-party notices'))+'　'+src('vendor/LICENSE-THREE.txt','Three.js r160 · MIT')+'　'+src('vendor/OFL.txt','Zen Maru Gothic · OFL')+'</p>'+
 minor(t('写真と記録はこのブラウザ内だけに保存します。出航時のAISをオンにすると、Open Waters AIS から船の位置を読み込みます。','Photos and records stay in your browser. Optional departure positions come from Open Waters AIS.'))));
}
const {settings,restNow,soundInfo,resetRest}=familyControls({G,D,open,box,btn,t,minor,sound,I,closePanel});
function origin(){
 const scene='<svg class="memorySea" viewBox="0 0 560 102" aria-hidden="true"><g fill="none" stroke="#9cffff" opacity=".5"><path d="M0 19Q46 4 92 19T184 19T276 19T368 19T460 19T552 19"/><path d="M60 80Q128 31 198 66T319 65T492 58" stroke-dasharray="2 8" stroke-width="3"/><circle cx="232" cy="48" r="6"/><circle cx="247" cy="36" r="3"/><circle cx="325" cy="71" r="4"/></g><g transform="translate(280 57) rotate(14)"><path fill="#ffcc56" d="M0-31 25 0 0 31-25 0Z"/><path fill="#fff9c5" d="M0-31 5-4-25 0Z"/><path fill="#f49f37" d="M5-4 25 0 0 31Z"/></g></svg>';
 open('origin',t('プカのお話','Puka’s story'),'book',box('<article class="pukaStory">'+scene+
 '<h3>'+t('海に落とした、ぼくの記憶','The memories I lost at sea')+'</h3>'+
 '<p>'+t('ぼくはプカ。海を調べる観測フロートだよ。未来から来たのかな。それとも、遠い星からかな。そこが、どうしても思い出せないんだ。','I’m Puka, a float that studies the ocean. Did I come from the future or from a distant planet? That’s the bit I can’t remember.')+'</p>'+
 '<p>'+t('海面より上を見る器官はないけれど、海の中なら、１秒で6,800 mも泳げるよ。どんなに深くもぐっても、ぼくはこわれない。','I have no way to see above the surface. Underwater I can swim 6,800 metres in a second. Even the deepest water can’t break me.')+'</p>'+
 '<p>'+t('金色に光るものが見えたら、そばを泳いでみて。世界中の海に落とした、ぼくの記憶のかけらなんだ。','If you see something glowing gold, swim close. It’s a piece of my memory. I dropped them in seas all over the world.')+'</p>'+
 '<p>'+t('この旅にエンディングはないよ。記憶をぜんぶ集めたあとも、いっしょに泳ごう。','There’s no ending to this journey. Even after we find every memory, we can keep swimming together.')+'</p></article>'));
}
function help(){
 const rows=[
 [t('タッチ','Touch'),t('左のスティックを上にたおすと前へ、下でうしろへ。右のまるで、むきを変えよう。上へ・下へはおしたままにしてね。','Slide up or down on the left to move. Drag on the right to look around. You can use both hands at once.')],
 [t('ボタン','Buttons'),t('「かくす」で海を広く見よう。「だす」でボタンがもどるよ。','Hide gives you a clear view. Show brings the buttons back.')],
 ['W / S',t('Wで見ているほうへ泳ぐよ。上を見ればななめ上へ。Sでうしろにもどるよ。','W swims where you look, even up or down. S swims in reverse.')],
 ['A / D',t('左にまわる / 右にまわる。Wをおしながら、Aで左に、Dで右に曲がれます。','Turn left / right. Hold W and press A or D to steer while swimming.')],
 ['Z / X',t('向きはそのままで、左 / 右に動きます。','Move left / right without turning.')],
 [t('マウス / ← →','Mouse / ← →'),t('海の上でマウスを動かして、むきを変えよう。おさなくていいよ。← と → でもまわれるよ。','Move the mouse over the water to look around. No click needed. ← and → turn too.')],
 ['Space / Shift',t('Spaceで上へ、Shiftで下へ。右のボタン、↑ と ↓、PageUp と PageDown、マウスのホイールでも動けるよ。','Space to rise, Shift to dive. The right buttons, ↑ / ↓, PageUp / PageDown and the mouse wheel work too.')],
 ['V',t('海底へ自動で潜る。底の近くでは水面へ。途中で止めるにはもう一度押します。','Dive toward the bottom or return to the surface from near the seabed. Press again to stop.')],
 ['G',t('岩やサンゴを隠して海底の形を観察。','Toggle seabed scenery.')],
 ['T',t('海底地形図で現在地の旧版と新版の格子を比較。','Compare seabed grids at the current location.')],
 ['1 – 6',t('左のボタンか、すうじのキーで速さをえらぼう。1はゆっくり。6はいちばんはやいよ。','Pick a speed on the left or use the number keys. 1 is slowest and 6 is fastest.')],
 [t('ミニマップ','Mini-map'),t('プカのいる場所と泳いだ道がわかります。「拡大」で近くを、「縮小」で広い海を見てみよう。','Follow your position and trail. Zoom in for nearby landmarks and out for the wider sea.')],
 ['M',t('遠くの海へは地図の印を選んで「すぐ行く」。地球一周は約<span data-plain>40,075 km（24,902 mi）</span>。','Use map markers to warp over long distances. Earth measures about <span data-plain>40,075 km (24,902 mi)</span> around the equator.')],
 ['F',t('Fで6、もう一度で1にもどるよ。','F switches to 6, then back to 1.')],
 ['R / Esc',t('自動で前進 / 停止・閉じる','Auto-swim / stop or close')],['M / B / I',t('地球儀 / 図鑑 / 表示中の名前を読む','Globe / field guide / inspect the label')],
 ['P / Enter',t('写真モード / 撮影。下のボタンで 1～12 倍を選べます。名前やプカは写りません。','Photo mode / capture. Choose 1× to 12×. Labels and Puka stay out of the photo.')],
 ['J / H / Tab',t('記録 / 海の記憶 / ボタンをかくす・だす','Log / history / hide or show controls')]];
 open('help',t('遊び方','Controls'),'help',box('<p>'+t('プカは海の中を旅する観測フロート。行きたい海を選んで、好きな速さで泳いでみよう。','Puka is a little observation float. Pick a place and swim at your own pace.')+'</p><table>'+rows.map(([a,b])=>'<tr><td><kbd>'+a+'</kbd></td><td>'+b+'</td></tr>').join('')+'</table><p>'+t('名前が見えるだけで記録されます。金色のメモリは近くを通ると拾えます。図鑑は初めから全部読めます。','A name on screen records a sighting. Swim past gold memories to collect them. The entire guide is open from the start.')+'</p>'+action(btn('origin',t('プカのお話','Puka’s story'),'book')+btn('settings',t('設定','Settings'),'settings')+btn('credits',t('出典と制作','Credits & sources'),'book'))));
}
function sound(){window.SeaSound?.set(S.sound&&G.panel!=='break',S.volume,G.area,G.fast,S.ambience);}
function unlock(){if(S.sound){window.SeaSound?.start();sound();}}
function doAction(a){
 const [op,key]=a.split(':'),p=key?by(key):null,pic=photos.find(x=>x.id===+key);
 switch(op){
 case 'origin':origin();break;
 case 'aisChoice':
  open('aisChoice',t('出航時のAIS','Departure AIS'),'anchor',box('<p>'+t('保護者の方へ。オンにすると、出航時に一度、決められた海域の船の位置を Open Waters AIS から受け取ります。端末の位置や遊んだ記録は送りません。','For parents. When enabled, the game requests ship positions for preset waters once at departure from Open Waters AIS. It sends no device location or play records.')+'</p><p>'+t('オフでも見本の船で遊べます。','You can explore the model fleet offline.')+'</p>'+action(btn('aisSet:off',t('オフ','Off'))+btn('aisSet:on',t('オン','On'),'check','primary'))));break;
 case 'aisSet':S.departAIS=key==='on';closePanel();refresh();break;
 case 'start':G.play();break;
 case 'resume':if(S.pos){G.warp({...S.pos},null,false);G.play()}break;
 case 'traffic':
  G.play();
  trafficPanel(key||SurfaceTraffic.regionAt(G.loc)||'uraga');
  break;
 case 'look':visitSurface(key);break;
 case 'map':globe();break;
 case 'sky':chart();break;
 case 'close':closePanel();break;
 case 'full':if(document.fullscreenElement)document.exitFullscreen();else document.documentElement.requestFullscreen().catch(()=>say('F11'));break;
 case 'sound':S.sound=!S.sound;tools();unlock();sound();G.save();break;
 case 'help':help();break;
 case 'settings':settings('sound');break;
 case 'pref':settings(key);break;
 case 'soundInfo':soundInfo();break;
 case 'restNow':restNow();break;
 case 'credits':credits();break;
 case 'units':if(!['metric','us'].includes(key))break;S.units=key;refresh();if(G.panel)settings('view');break;
 case 'dive':G.dive(returningToSurface());break;
 case 'reverseDive':G.dive(!returningToSurface());break;
 case 'language':window.speechSynthesis?.cancel();S.lang=1-S.lang;refresh();if(G.panel)settings();break;
 case 'toggle':S[key]=!S[key];if(key==='rest')resetRest();refresh();settings();unlock();sound();break;
 case 'quality':S.quality=S.quality===1?.72:1;G.resize();G.save();settings();break;
 case 'title':closePanel();G.playing=false;G.photo=false;G.startAtUraga();hudShown=true;refresh();break;
 case 'guide':guide();break;
 case 'history':guide(G.site?.story?G.site:null,'history');break;
 case 'story':case 'readSite':guide(G.site);break;
 case 'read':if(focus)guide(focus.f);else locationInfo();break;
 case 'location':locationInfo();break;
 case 'survey':survey();break;
 case 'log':log();break;
 case 'album':log(true);break;
 case 'record':guide(p);break;
 case 'clue':{
  const n=G.study?.userData.notes[+key];
  if(n)open('study',txt(n.title),'book',box(sub(nm(G.site))+'<p>'+txt(n.body)+'</p>'+minor(placeInfo(G.site,G.loc))+action((G.study.userData.design?btn('observe:'+key,t('望遠で見る','Zoom in'),'camera','primary'):'')+btn('record:'+G.site.id,t('図鑑で読む','Read in guide'),'book','primary')+btn('close',t('海にもどる','Resume')))));
  break;
 }
 case 'observe':{
  const object=G.study,n=object?.userData.notes?.[+key];
  if(!n||!object.userData.design||!object.visible)break;
  // Pivot the existing camera to a model-local annotation. Never change the
  // float's position, water depth, coverage grid or selected part of the map.
  const v=object.localToWorld(n.point.clone());
  const d=S.distance*Math.max(1,Math.min(1.55,1.35/G.camera.aspect));
  const radius=Math.hypot(v.x,v.z);
  let tilt=G.loc.tilt;
  for(let j=0;j<13;j++)tilt=Math.atan2(v.y-1.84*d/5.5+d*Math.sin(tilt),radius+d*Math.cos(tilt))+.115;
  if(radius>.1)G.loc.heading=Math.atan2(v.x,-v.z);
  G.loc.tilt=Nav.clamp(tilt,-.51,.47);
  const span=G.site.kind==='observe'?1.85:G.site.id==='net-faster'?3.75:G.site.wonder?4.8:4.2;
  const wanted=Math.max(.6,Math.min(G.camera.aspect,1))*(radius+d)*2*Math.tan(S.fov*Math.PI/360)/span;
  photo();
  G.photoZoom=Math.abs(tilt-G.loc.tilt)>.035?1:[1,2,4,8,12].reduce((a,b)=>Math.abs(b-wanted)<Math.abs(a-wanted)?b:a,1);
  for(const b of $('photoLens').children)b.setAttribute('aria-pressed',b.dataset.a==='lens:'+G.photoZoom);
  break;
 }
 case 'kind':guide(null,key);break;
 case 'marker':{const pin=planet.findPin?.(key)||p;if(pin)planet.choose(pin);break}
 case 'me':planet.choose({...G.loc,id:G.loc.site,ja:'現在地',en:'Current location'});break;
 case 'go':if(!atlasSelection?.empty&&!atlasSelection?.checking)travel(atlasSelection);break;
 case 'random':planet.choose(Atlas.places[Math.floor(Math.random()*49)]);break;
 case 'return':travel(S.back);break;
 case 'plus':planet.magnify(1);break;
 case 'minus':planet.magnify(-1);break;
 case 'target':globe(Nav.byId(S.goal));break;
 case 'approach':if(p){if(G.site?.story||Nav.dist(G.loc,p)<32){travel(p);break}closePanel();G.play();G.approach(p)}break;
 case 'landJump':travel(p);break;
 case 'brake':G.stop();G.speed=0;break;
 case 'setGoal':S.goal=atlasSelection.id;S.goalOff=false;G.save();closePanel();G.play();break;
 case 'visit':if(p.latin)travel(Nav.home(p),p);else travel(p);break;
 case 'showMap':globe(p);break;
 case 'revisit':travel(S.seen[key]||S.visits[key]);break;
 case 'photo':case 'cancelPhoto':photo();break;
 case 'lens':
  if(G.photo&&[1,2,4,8,12].includes(+key)){
   G.photoZoom=+key;
   for(const b of $('photoLens').children)b.setAttribute('aria-pressed',b.dataset.a===a);
  }
  break;
 case 'shoot':shoot();break;
 case 'pic':detailPic(pic);break;
 case 'returnPhoto':travel(pic);break;
 case 'download':{const a=document.createElement('a');a.href=pic.data;a.download='Puka-'+pic.id+'.jpg';a.click();break;}
 case 'speak':{
  const language=Language.profile(S.lang).voice;
  const voice=window.speechSynthesis?.getVoices().find(v=>v.localService&&v.lang.toLowerCase().startsWith(language.slice(0,2)));
  if(!voice||!window.SpeechSynthesisUtterance){say(t('この端末では読み上げられません','No on-device voice available'));break;}
  if(!S.volume){say(t('音量は0です','Volume is zero'));break;}
  window.speechSynthesis.cancel();const speech=new SpeechSynthesisUtterance(nm(p));speech.voice=voice;speech.lang=language;speech.rate=.87;speech.volume=S.volume*.005;
  speech.onerror=()=>say(t('この端末では読み上げられません','Voice unavailable'));window.speechSynthesis.speak(speech);
  break;
 }
 case 'toggleHud':controls(!hudShown);break;
 case 'speedMenu':controls(true);updateControls(G.site,G.loc,G.site?.story);$('speed').querySelector('.on')?.focus();break;
 case 'speed0':case 'speed1':case 'speed2':case 'speed3':case 'speed4':case 'speed5':
   if(G.diving)G.stop();
   G.speed=G.site?.story?0:+op.at(-1);break;
 }
}
document.addEventListener('click',e=>{let b=e.target.closest('button[data-a]');if(b&&!b.disabled)doAction(b.dataset.a);});
D.oncancel=e=>{e.preventDefault();closePanel();};
D.onclick=e=>{if(e.target===D){let r=D.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)closePanel();}};
window.addEventListener('pointerdown',unlock,{once:true});
window.addEventListener('keydown',unlock,{once:true});
window.addEventListener('keydown',e=>{
 if(e.ctrlKey||e.metaKey||e.altKey)return;
 let k=e.code;
 if(G.panel){
  if(!e.repeat&&e.target.tagName!=='INPUT'&&({KeyT:'survey',KeyM:'map',KeyB:'guide',KeyJ:'log',KeyH:'history'})[k]===G.panel)closePanel();
  return;
 }
 if(e.target.tagName==='BUTTON'&&k==='Enter'&&e.target.matches(':focus-visible')&&!G.photo)return;
 if(!G.playing){
  if(k==='KeyM'||k==='KeyH'||k==='KeyB'){doAction(k==='KeyM'?'map':k==='KeyB'?'guide':'history');return;}
  if(!['KeyW','KeyA','KeyS','KeyD','KeyZ','KeyX','ArrowUp','ArrowDown','ArrowLeft','ArrowRight','PageUp','PageDown','Space','Enter'].includes(k))return;
  G.play();if(k==='Enter'){e.preventDefault();return;}
 }
 if(['Space','Tab','ArrowUp','ArrowDown','ArrowLeft','ArrowRight','PageUp','PageDown','Enter'].includes(k))e.preventDefault();
 if(['KeyW','KeyS','KeyA','KeyD','Space','ShiftLeft','ShiftRight','ArrowUp','ArrowDown','ArrowLeft','ArrowRight'].includes(k))PukaPads.dismiss();
 if(e.repeat)return;
 if(k==='Escape'){if(G.photo)photo();else{G.stop();G.speed=0}return;}
 if(k==='KeyG'){S.reliefOnly=!S.reliefOnly;G.save();say(S.reliefOnly?t('地形を観察　模型と岩を非表示','Seabed relief · props hidden'):t('模型と岩を表示','Scenery visible'));return;}
 if(k==='KeyP'){photo();return;}
 if(k==='KeyV'&&!G.photo){doAction('dive');return;}
 if(G.photo&&k==='Enter'){e.target.blur?.();shoot();return;}
 if(!G.photo&&/^(Digit|Numpad)[1-6]$/.test(k)){doAction('speed'+(+k.at(-1)-1));return;}
 if(k==='KeyF'&&!G.site?.story){doAction(G.speed===5?'speed0':'speed5');return;}
 if(k==='KeyR'){if(G.approaching){G.stop();G.speed=0;return}G.auto=!G.auto;}
 if(k==='KeyS')G.auto=false;
 if(k==='Tab'&&!G.photo){controls(!hudShown);return;}
 let a=({KeyT:'survey',KeyM:'map',KeyH:'history',KeyB:'guide',KeyJ:'log',KeyI:'read'})[k];
 if(a&&!G.photo){doAction(a);return;}
 G.keys.add(k);
});
function release(code){
 G.keys.delete(code);
 if(G.manualLock&&code==='KeyW')G.stop();
}
window.addEventListener('keyup',e=>release(e.code));
let mouse=null,moveTouch=null,wheel;
const water=$('water');
water.oncontextmenu=e=>e.preventDefault();
water.onpointerdown=e=>{
 if(!G.playing||G.panel)return;
 PukaPads.dismiss();
 const move=e.pointerType==='touch'&&e.clientX<innerWidth/2&&!G.photo;
 if(move?moveTouch:mouse)return;
 water.setPointerCapture(e.pointerId);
 if(move){moveTouch={id:e.pointerId,y:e.clientY,key:null};return}
 mouse={id:e.pointerId,x:e.clientX,y:e.clientY,swim:e.button===2};
 if(mouse.swim)G.keys.add('KeyW');
};
function resetPointers(){
 PukaPads.release();
 if(moveTouch?.key)release(moveTouch.key);
 if(mouse?.swim)release('KeyW');
 moveTouch=mouse=null;
}
window.addEventListener('blur',resetPointers);
water.onpointermove=e=>{
 if(!G.playing||G.panel)return;
 if(!mouse&&e.pointerType==='mouse'&&!e.altKey){
  const zoom=G.photo?G.photoZoom:1;
  G.loc.heading+=Nav.clamp(e.movementX,-150,150)*S.sensitivity*.004/zoom;
  G.loc.tilt=Nav.clamp(G.loc.tilt-Nav.clamp(e.movementY,-150,150)*S.sensitivity*.003/zoom,-.95,.95);
  return;
 }
 if(e.pointerId===moveTouch?.id){
  const dy=e.clientY-moveTouch.y,key=dy< -10?'KeyW':dy>10?'KeyS':null;
  if(moveTouch.key&&key!==moveTouch.key)release(moveTouch.key);
  moveTouch.key=key;
  if(key){G.auto=false;G.keys.add(key)}
  return;
 }
 if(e.pointerId!==mouse?.id)return;
 const zoom=G.photo?G.photoZoom:1;
 G.loc.heading+=(e.clientX-mouse.x)*S.sensitivity*.004/zoom;
 G.loc.tilt=Nav.clamp(G.loc.tilt-(e.clientY-mouse.y)*S.sensitivity*.003/zoom,-.95,.95);
 mouse.x=e.clientX;mouse.y=e.clientY;
};
water.onpointerup=water.onlostpointercapture=water.onpointercancel=e=>{
 if(e.pointerId===moveTouch?.id){
  if(moveTouch.key)release(moveTouch.key);
  moveTouch=null;return;
 }
 if(!mouse||e.pointerId!==mouse.id)return;
 if(mouse.swim)release('KeyW');
 mouse=null;
};
water.onwheel=e=>{
 if(!G.playing||G.panel||!e.deltaY||e.ctrlKey)return;
 e.preventDefault();
 G.vertical=-Math.sign(e.deltaY);
 clearTimeout(wheel);wheel=setTimeout(()=>G.vertical=0,160);
};
Object.assign(G.ui,{frame,started:refresh,arrival:sound,found:p=>{
 say(t('メモリを拾った！　','Memory found · ')+nm(p)+'　'+S.collected.length+' / 50');
 window.SeaSound?.bubble();
 if(S.goal===p.id)S.goal=Atlas.places.find(a=>!S.collected.includes(a.id))?.id||'uraga';
}});
refresh();
})();
