// Whole-sky lesson, using the sea surface directly above the selected point.
// Equatorial J2000 to local horizon using approximate GMST. See STARS.md.
(()=>{
'use strict';
const rad=Math.PI/180, tau=2*Math.PI;
const names={
  32349:['シリウス','Sirius'],30438:['カノープス','Canopus'],69673:['アークトゥルス','Arcturus'],
  71683:['リギル・ケンタウルス','Rigil Kentaurus'],91262:['ベガ','Vega'],24608:['カペラ','Capella'],
  24436:['リゲル','Rigel'],37279:['プロキオン','Procyon'],7588:['アケルナル','Achernar'],
  27989:['ベテルギウス','Betelgeuse'],68702:['ハダル','Hadar'],97649:['アルタイル','Altair'],
  60718:['アクルックス','Acrux'],21421:['アルデバラン','Aldebaran'],65474:['スピカ','Spica'],
  80763:['アンタレス','Antares'],37826:['ポルックス','Pollux'],113368:['フォーマルハウト','Fomalhaut'],
  102098:['デネブ','Deneb'],49669:['レグルス','Regulus'],36850:['カストル','Castor'],
  11767:['北極星','Polaris'],54061:['ドゥーベ','Dubhe'],67301:['アルカイド','Alkaid'],
  15863:['ミルファク','Mirfak'],677:['アルフェラッツ','Alpheratz'],26311:['アルニラム','Alnilam'],
  85927:['シャウラ','Shaula'],14576:['アルゴル','Algol'],62956:['アリオト','Alioth']
};
// Original simple stick figures. Each run is its own polyline of HIP IDs.
const figures=[
 ['オリオン座','Orion',[27989,25336,25930,24436,27366,26727,27989],[25930,26311,26727]],
 ['北斗七星','Big Dipper',[67301,65378,62956,59774,54061,53910,58001,59774]],
 ['こぐま座','Ursa Minor',[11767,85822,82080,77055,79822,75097,72607,77055]],
 ['カシオペヤ座','Cassiopeia',[746,3179,4427,6686,8886]],
 ['みなみじゅうじ座','Crux',[60718,61084],[59747,62434]],
 ['はくちょう座','Cygnus',[102098,100453,98110,95947],[102488,100453,97165]],
 ['さそり座','Scorpius',[78820,78401,78265],[78401,80112,80763,81266,82396,82514,82729,84143,86228,87073,86670,85927,85696]],
 ['しし座','Leo',[49669,50583,54872,57632,54879,49669],[50583,50335,48455,47908]],
 ['ぎょしゃ座','Auriga',[24608,28360,28380,25428,23015,24608]],
 ['おおいぬ座','Canis Major',[32349,30324],[32349,34444,35904],[34444,33579,30122]],
 ['ペガススの四辺形','Square of Pegasus',[677,113881,113963,1067,677]],
 ['みなみのさんかく座','Triangulum Australe',[82273,77952,74946,82273]],
 ['いて座のティーポット','Teapot',[88635,89931,90496,88635],[89931,90185,93506,92855,89931],[89931,92041,92855],[92855,93864,94141,93506]]
];
function show(container,loc,english){
 const t=(ja,en)=>english?en:ja, index=english?1:0;
 const latitude=Number(loc.lat),longitude=Number(loc.lon);
 const n=(v,p,m)=>Math.abs(v).toFixed(2)+'°'+(v<0?m:p);
 const pos=n(latitude,'N','S')+'  '+n(longitude,'E','W');
 const root=document.createElement('div');
 root.className='pukaSky';
 root.innerHTML='<div class="psView"><canvas role="img"></canvas></div><aside>'+
  '<div class="psCap">'+t('海の上の星空','SKY ABOVE THE SEA')+'</div>'+
  '<strong class="psPos">'+pos+'</strong>'+
  '<label>'+t('観察する日','Date')+'<b class="psDate"></b><input class="psMonth" type="range" min="1" max="12" value="1"></label>'+
  '<label>'+t('その場所の太陽時','Local mean solar time')+'<b class="psClock"></b><input class="psTime" type="range" min="18" max="30" step="0.25" value="21"></label>'+
  '<div class="psButtons"><button type="button" aria-pressed="true">'+t('星座線','Figures')+'</button><button type="button" aria-pressed="true">'+t('星の名前','Names')+'</button></div>'+
  '<section><div class="psCap">'+t('星を選んでみよう','PICK A STAR')+'</div><select></select><div class="psData"></div></section>'+
  '<p>'+t('円の中心は真上、ふちは水平線。空を見上げた向きなので左が東です。青白い星は赤い星よりも表面が高温です。','The centre is straight up. The rim is the horizon. Looking up puts east on the left. Blue-white stars have hotter surfaces than red stars.')+'</p>'+
  '<small>'+t('昼の明るさを省いた学習用の星図','Teaching model with daylight omitted')+'<br>HYG 4.1 · David Nash · CC BY-SA 4.0</small></aside>';
 container.replaceChildren(root);
 const el=q=>root.querySelector(q),canvas=el('canvas'),ctx=canvas.getContext('2d');
 const month=el('.psMonth'),hour=el('.psTime'),select=el('select');
 const [lines,labels]=root.querySelectorAll('button');
 select.setAttribute('aria-label',t('星を選ぶ','Select a star'));
 let selected=null,visible=[],byId;
 const key=s=>names[s.id]?.[index]||'HIP '+s.id;
 const stars=window.StarData.map(([id,ra,decl,mag,ci])=>({
  id,ra:ra*15*rad,s:Math.sin(decl*rad),c:Math.cos(decl*rad),mag,
  color:ci==null?'#f5f8ff':ci<0?'#a4caff':ci<.35?'#d5e7ff':ci<.7?'#fffbea':ci<1.1?'#ffe0ac':'#ffa477'
 })).sort((a,b)=>a.mag-b.mag);
 function update(){
  const h=+hour.value,m=+month.value-1;
  const local=Date.UTC(2000,m,15)+h*3600000;
  const d=new Date(local),clock=d.toISOString().slice(11,16);
  const date=english?d.toLocaleString('en-US',{timeZone:'UTC',day:'numeric',month:'short',year:'numeric'}):
   '2000年'+(m+1)+'月'+d.getUTCDate()+'日';
  el('.psDate').textContent=date;
  el('.psClock').textContent=clock;
  hour.setAttribute('aria-valuetext',clock);month.setAttribute('aria-valuetext',date);
  canvas.setAttribute('aria-label',pos+' '+date+' '+clock+' '+t('天頂を中心に星を表示','Sky centred on the zenith'));
  const days=(local-Date.UTC(2000,0,1,12))/86400000-longitude/360;
  const sidereal=((18.697375+24.065709824279*days)%24*15+longitude)*rad;
  const sin=Math.sin(latitude*rad),cos=Math.cos(latitude*rad);
  visible=[];byId=new Map();
  for(const s of stars){
   const ha=sidereal-s.ra;
   const up=sin*s.s+cos*s.c*Math.cos(ha);
   if(up<0)continue;
   s.alt=Math.asin(Math.min(1,up))/rad;
   s.az=Math.atan2(-s.c*Math.sin(ha),cos*s.s-sin*s.c*Math.cos(ha));
   visible.push(s);byId.set(s.id,s);
  }
  if(!byId.has(selected))selected=visible[0].id;
  pick(selected);
 }
 function pick(id){
  selected=id;
  const star=byId.get(id);
  const options=visible.filter(s=>names[s.id]||s.id===id).map(s=>new Option(key(s),s.id));
  select.replaceChildren(...options);select.value=String(id);
  el('.psData').textContent=t('高度 ','Alt ')+star.alt.toFixed(1)+'°　'+t('方位 ','Az ')+((star.az/rad+360)%360).toFixed(1)+'°　'+t('等級 ','Mag ')+star.mag.toFixed(1);
  draw();
 }
 function draw(){
  const margin=!english&&window.Reading?47:31;
  const w=canvas.clientWidth,h=canvas.clientHeight,r=Math.min(w,h)/2-margin;
  if(r<45)return;
  const ratio=Math.min(2,window.devicePixelRatio||1);
  canvas.width=Math.round(w*ratio);canvas.height=Math.round(h*ratio);
  ctx.setTransform(ratio,0,0,ratio,w*ratio/2,h*ratio/2);
  const circle=(x,y,R,color,fill=true)=>{
   ctx.beginPath();ctx.arc(x,y,R,0,tau);
   if(fill){ctx.fillStyle=color;ctx.fill()}else{ctx.strokeStyle=color;ctx.stroke()}
  };
  const radial=(x,y,R,colors)=>{
   const g=ctx.createRadialGradient(x,y,0,x,y,R);
   colors.forEach(([k,c])=>g.addColorStop(k,c));return g;
  };
  ctx.textAlign='center';ctx.textBaseline='middle';
  circle(0,0,r,radial(0,0,r,[[0,'#050d26'],[.64,'#0c1c42'],[.94,'#123763'],[1,'#165276']]));
  ctx.lineWidth=1;
  circle(0,0,r,'#8cdbff9e',false);circle(0,0,r+6,'#77cbfe44',false);
  for(let i=0;i<72;i++){
   const angle=i*tau/72,sn=Math.sin(angle),cs=Math.cos(angle),L=i%3?4:8;
   ctx.beginPath();ctx.moveTo((r+2)*sn,(r+2)*cs);ctx.lineTo((r+L)*sn,(r+L)*cs);
   ctx.strokeStyle=i%3?'#99cdf047':'#a4eaffaa';ctx.stroke();
  }
  const card=t(['北','東','南','西'],['N','E','S','W']);
  card.forEach((s,i)=>{
   const d=r+margin*.59;
   pukaCaption(ctx,s,14,1,800).draw(-Math.sin(i*tau/4)*d,-Math.cos(i*tau/4)*d,i?'#a3d4e6':'#92ffe8');
  });
  ctx.save();ctx.beginPath();ctx.arc(0,0,r,0,tau);ctx.clip();
  ctx.setLineDash([3,5]);ctx.strokeStyle='#7aadd53c';
  for(const n of [1,2])circle(0,0,n*r/3,'#7aadd53c',false);
  for(let i=0;i<6;i++){
   const a=i*tau/12,x=Math.sin(a)*r,y=Math.cos(a)*r;
   ctx.beginPath();ctx.moveTo(-x,-y);ctx.lineTo(x,y);ctx.stroke();
  }
  ctx.setLineDash([]);
  for(const s of visible){
   const len=(1-s.alt/90)*r;
   s.x=-Math.sin(s.az)*len;s.y=-Math.cos(s.az)*len;
  }
  const labelFigures=[];
  if(lines.getAttribute('aria-pressed')==='true'){
   ctx.strokeStyle='#80d9f47a';ctx.lineWidth=1.15;
   for(const f of figures){
    const members=new Set();
    for(const run of f.slice(2))for(let i=1;i<run.length;i++){
     const a=byId.get(run[i-1]),b=byId.get(run[i]);
     if(!a||!b)continue;
     members.add(a);members.add(b);ctx.beginPath();ctx.moveTo(a.x,a.y);ctx.lineTo(b.x,b.y);ctx.stroke();
    }
    if(members.size>=3){
     const m=[...members],avg=p=>m.reduce((sum,s)=>sum+s[p],0)/m.length;
     labelFigures.push({x:avg('x'),y:avg('y'),text:f[index]});
    }
   }
  }
  const scale=Math.min(1.3,Math.max(.7,r/262));
  for(let i=visible.length-1;i>=0;i--){
   const s=visible[i],d=scale*(.54+Math.pow((6-s.mag)/6,2.5)*2.1);
   const {x,y,color}=s;
   if(s.mag<2.6)circle(x,y,d*5.4,radial(x,y,d*5.4,[[0,color+'96'],[.36,color+'3e'],[1,color+'00']]));
   ctx.globalAlpha=Math.min(1,1.7-s.mag*.22);
   circle(x,y,d,color);
   ctx.globalAlpha=1;
   if(s.mag<1.2){
    ctx.fillStyle=color+'cc';ctx.fillRect(x-.45,y-2.4*d,.9,4.8*d);
    ctx.fillRect(x-2.4*d,y-.45,4.8*d,.9);circle(x,y,d*.62,'#fff');
   }
  }
  ctx.restore();
  const focus=byId.get(selected);
  ctx.lineWidth=1.7;circle(focus.x,focus.y,10,'#ffdd76',false);
  const used=[];
  function label(x,y,text,color,bold){
   const sz=r<180?10:12;
   const title=pukaCaption(ctx,text,sz,1,bold?750:500);
   const half=title.width/2+4,hh=title.height/2+2.5,gap=16+title.extra*.5;
   for(const [dx,dy] of [[0,-gap],[0,gap],[half+8,0],[-half-8,0]]){
    const X=x+dx,Y=y+dy;
    if(Math.hypot(Math.abs(X)+half,Math.abs(Y)+hh)>r)continue;
    if(used.some(p=>Math.abs(X-p.x)<half+p.half&&Math.abs(Y-p.y)<hh+p.hh))continue;
    ctx.lineWidth=3;ctx.strokeStyle='#0a1935d9';ctx.lineJoin='round';
    title.draw(X,Y,color,Infinity,true);used.push({x:X,y:Y,half,hh});return;
   }
  }
  label(focus.x,focus.y,key(focus),'#ffe59b',true);
  for(const f of labelFigures)label(f.x,f.y,f.text,'#7de8e1',true);
  if(labels.getAttribute('aria-pressed')==='true')for(const s of visible){
   if(!names[s.id]||s.id===selected||s.mag>(r<180?1.25:2.2))continue;
   label(s.x,s.y,key(s),'#dce8ff',false);
  }
 }
 canvas.onclick=e=>{
  const box=canvas.getBoundingClientRect();
  let best=15,chosen;
  for(const s of visible){
   const d=Math.hypot(s.x+box.width/2+box.left-e.clientX,s.y+box.height/2+box.top-e.clientY)+Math.max(0,s.mag-1)*1.15;
   if(d<best){chosen=s.id;best=d}
  }
  if(chosen)pick(chosen);
 };
 for(const b of [lines,labels])b.onclick=()=>{b.setAttribute('aria-pressed',String(b.getAttribute('aria-pressed')!=='true'));draw()};
 select.onchange=()=>pick(+select.value);
 month.oninput=hour.oninput=update;
 update();
 const observer=new ResizeObserver(()=>root.isConnected?draw():observer.disconnect());
 observer.observe(canvas);
 document.fonts.ready.then(()=>{if(root.isConnected)draw()});
}
window.StarChart={show};
})();
