// North-up overview. Read the game's own loaded elevation grids. Never request
// extra world tiles, mutate the swimmer, or change the 3D camera while zooming.
window.DiveMap=(()=>{
'use strict';
const widths=[500,1000,2000,4000,8000,16000,32000,64000,128000,256000,512000,1024000,2048000];
const defaultView={uraga:6,okinawa:5,mariana:6};
const box=document.createElement('aside'),canvas=document.createElement('canvas'),pen=canvas.getContext('2d');
box.id='diveMap';
const here=document.createElement('div');here.className='currentSea';
 let ruby,trailMode;
 box.append(here,canvas);
const row=document.createElement('div');row.className='zoomRow';box.append(row);
let zoom=6,language,ratio,W,H,layer,position,lastLoc,drawn,trail=[],symbols=[];
const makeButton=(id,delta)=>{
 const b=document.createElement('button');
 b.id=id;b.type='button';
 b.onclick=()=>{zoom=Nav.clamp(zoom+delta,0,widths.length-1);layer=null;update(Game)};
 row.append(b);return b;
};
const plus=makeButton('diveZoomIn',-1),minus=makeButton('diveZoomOut',1);
function labels(eng){
 language=eng;
 box.setAttribute('aria-label',eng?'Location map':'いまの ばしょ');
 for(const b of [plus,minus]){
  const add=b===plus,word=eng?(add?'Zoom in':'Zoom out'):(add?'拡大':'縮小');
  b.setAttribute('aria-label',word);
  const icon='<svg viewBox="0 0 16 16" aria-hidden="true"><path d="M2 8H14'+(add?'M8 2V14':'')+'" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"/></svg>';
  b.innerHTML=icon+word;
 }
 drawn=null;
}
function resize(){
 const size=canvas.getBoundingClientRect();
 if(!size.width||!size.height)return;
 W=Math.round(size.width);H=Math.round(size.height);
 ratio=Math.max(1.5,Math.min(devicePixelRatio,2));
 canvas.width=Math.ceil(W*ratio);canvas.height=Math.ceil(H*ratio);
 pen.setTransform(ratio,0,0,ratio,0,0);layer=null;
}
new ResizeObserver(resize).observe(canvas);
const menus=new ResizeObserver(([entry])=>{
 const h=entry.contentRect.height;
 if(h>0)box.style.setProperty('--menu-height',Math.ceil(h)+'px');
});
// Elevation colours in sRGB. A separate deep ramp keeps trench edges visible.
const ramp=[[-11000,10,23,70],[-10100,16,52,111],[-8400,25,105,157],
 [-5500,19,83,137],[-1600,17,78,128],[-400,21,104,146],[-100,27,133,165],
 [-34,35,175,189],[-9,82,211,198],[-.1,151,231,202],[0,246,227,165],
 [17,175,211,133],[80,119,182,121],[275,61,133,101],[900,46,110,87],[6000,202,208,175]];
const palette=new Uint8ClampedArray(17001*3);
for(let j=0;j<ramp.length-1;j++){
 const a=ramp[j],b=ramp[j+1];
 for(let i=Math.ceil(a[0]);i<b[0];i++){
  const s=(i-a[0])/(b[0]-a[0]);
  for(let c=0;c<3;c++)palette[(i+11000)*3+c]=a[1+c]+s*(b[1+c]-a[1+c]);
 }
}
const sheet=document.createElement('canvas'),ctx=sheet.getContext('2d',{alpha:false});
const metresPerDegree=6371008.8*Math.PI/180;
const at=(q,p)=>{
 const d=Nav.dist(q,p),a=Nav.course(q,p);
 return [d*Math.sin(a),-d*Math.cos(a)];
};
// Render a geographic tile with a margin. Subsequent frames pan the cached
// result while the position, heading, and track keep updating at game speed.
function prepare(q,G){
 const width=widths[zoom],polar=Math.abs(q.lat)>78||width>128000;
 const mapW=(width<4000&&G.mps>500)||polar?109:191,step=width/mapW;
 const w=Math.ceil(mapW*1.42),h=Math.ceil(H/W*mapW*1.48);
 sheet.width=w;sheet.height=h;
 const image=ctx.createImageData(w,h),buf=image.data;
 const lat=q.lat,lon=q.lon,dx=step/metresPerDegree/Math.cos(lat*Nav.rad),dy=step/metresPerDegree;
 const scale=W/width,prev=new Float32Array(w);
 const inland=G.info.kind==='inland';
 let i=0;
 for(let y=0;y<h;y++){
  const j=y+.5-h/2,latitude=lat-j*dy;
  let west=0;
  for(let x=0;x<w;x++){
   const k=x+.5-w/2;
   const p=polar?Nav.step(q,Math.atan2(k,-j),step*Math.hypot(k,j)):null;
   const a=p?p.lat:latitude,b=p?p.lon:lon+k*dx;
   let z=Geo.elevation(a,b);
   if(inland&&z>=0){const river=Inland.water(a,b);if(river)z=-river.bottom}
   const slope=(y?prev[x]-z:0)+(x?west-z:0);
   const light=Nav.clamp(1+slope/(step*1.4+3),.71,1.19);
   const c=(11000+Nav.clamp(Math.floor(z),-11000,5999))*3;
   buf[i++]=palette[c]*light;buf[i++]=palette[c+1]*light;buf[i++]=palette[c+2]*light;buf[i++]=255;
   west=z;prev[x]=z;
  }
 }
 ctx.putImageData(image,0,0);
 layer={lat,lon,scale,version:Terrain.version,w:w*step*scale,h:h*step*scale};
 plus.disabled=zoom===0;minus.disabled=zoom===widths.length-1;
 symbols=[];
 for(const p of Atlas.places){
  if(p.story||p.fiction||Math.abs(p.lat-lat)>width/100000)continue;
  const [x,y]=at(layer,p);
  if(Math.abs(x)<width*.72&&Math.abs(y)<width*.65)symbols.push({p,x:x*scale,y:y*scale});
 }
}
function write(label,x,y,align='center',size=12){
 pen.textAlign=align;pen.textBaseline='middle';
 pen.lineJoin='round';pen.lineWidth=3.1;pen.strokeStyle='#042a42e0';pen.fillStyle='#fff';
 pen.font='bold '+size+'px "Segoe UI",maru,sans-serif';
 pen.strokeText(label,x,y);pen.fillText(label,x,y);
}
function render(q,G,heading){
 const [u,v]=at(layer,q),s=layer.scale;
 const cx=W*.5,cy=H*.5,X=cx-u*s,Y=cy-v*s;
 pen.drawImage(sheet,X-layer.w/2,Y-layer.h/2,layer.w,layer.h);
 pen.lineCap='round';pen.lineJoin='round';
 const area=SurfaceTraffic.regionAt(q);
 if(area&&!G.site?.story&&G.info.kind==='grid'&&!G.state.reliefOnly){
   for(const m of SurfaceTraffic.inArea(area)){
    if(m.type==='ship'&&zoom>5)continue;
    const [x,y]=at(layer,m),px=X+x*s,py=Y+y*s;
    if(px<3||py<3||px>W-3||py>H-3)continue;
    pen.save();pen.translate(px,py);pen.rotate(m.heading||0);
    pen.fillStyle=m.type==='ship'?'#fffce2':'#ffad70';pen.strokeStyle='#094052';pen.lineWidth=1.2;
    pen.beginPath();
    if(m.type==='ship'){pen.moveTo(0,-5);pen.lineTo(2.3,-1);pen.lineTo(2.3,4);pen.lineTo(-2.3,4);pen.lineTo(-2.3,-1);pen.closePath()}
    else pen.arc(0,0,2.4,0,Math.PI*2);
    pen.fill();pen.stroke();pen.restore();
   }
 }
 if(trail.length&&G.state.mapTrail!==false){
  pen.beginPath();
  for(const p of trail){
   const [x,y]=at(layer,p);pen.lineTo(X+x*s,Y+y*s);
  }
  pen.lineTo(cx,cy);pen.strokeStyle='#063855b5';pen.lineWidth=4.4;pen.stroke();
  pen.strokeStyle='#fff5b5';pen.lineWidth=2;pen.stroke();
 }
 const occupied=[];
 for(const {p,x,y} of symbols){
  if(occupied.length===2)break;
  const px=x+X,py=y+Y,label=language?p.en:p.ja;
  if(!label||label.length>(language?18:9)||px<8||px>W-24||py<25||py>H-27)continue;
  const w=label.length*(language?6.3:11);
  const xName=Nav.clamp(px,6+w*.5,W-6-w*.5);
  if(Math.abs(xName-cx)<w*.5+21&&Math.abs(py-cy)<31||occupied.some(y=>Math.abs(py-y)<24))continue;
  pen.beginPath();pen.arc(px,py,3.1,0,Math.PI*2);pen.fillStyle='#f6fffe';pen.strokeStyle='#104863';pen.lineWidth=2;pen.stroke();pen.fill();
  write(label,xName,py-11,'center',11);occupied.push(py);
 }
 // The swimmer stays centred. The gold point indicates the facing direction.
 pen.save();pen.translate(cx,cy);pen.rotate(heading);
 pen.fillStyle='#06253e50';pen.beginPath();pen.arc(0,0,16,0,Math.PI*2);pen.fill();
 pen.strokeStyle='#f2ffffb0';pen.lineWidth=1;pen.stroke();
 pen.beginPath();pen.moveTo(0,-13);pen.lineTo(9,10);pen.lineTo(0,6);pen.lineTo(-9,10);pen.closePath();
 pen.lineWidth=4;pen.strokeStyle='#052944';pen.stroke();pen.fillStyle='#ffbc30';pen.fill();
 pen.strokeStyle='#fffad0';pen.lineWidth=1.7;pen.stroke();pen.restore();
 write('N',W-17,13,'center',12);
 pen.beginPath();pen.moveTo(W-17,21);pen.lineTo(W-12,33);pen.lineTo(W-17,30);pen.lineTo(W-22,33);pen.closePath();
 pen.lineWidth=2;pen.strokeStyle='#06304a';pen.stroke();pen.fillStyle='white';pen.fill();
 const metric=!Units.us,feet=1/.3048,mile=1609.344;
 const units=metric?1:W/s*.18>=mile?mile:1/feet;
 const ideal=W*.21/s/units,power=10**Math.floor(Math.log10(ideal));
 const length=power*(ideal/power>=5?5:ideal/power>=2?2:1)*units;
 const px=length*s;
 pen.beginPath();pen.moveTo(12,H-13);pen.lineTo(12,H-9);pen.lineTo(12+px,H-9);pen.lineTo(12+px,H-13);
 pen.lineWidth=4;pen.strokeStyle='#073444';pen.stroke();pen.lineWidth=2;pen.strokeStyle='white';pen.stroke();
 write(Units.distance(length,0),12,H-22,'left',11);
 write(Nav.coords(q,W<155?1:zoom<5?3:2),W-9,H-13,'right',W<180?10:11);
}
function update(G){
 box.hidden=G.state.miniMap===false;
 if(box.hidden||!G.playing||G.photo||!G.loc)return;
 const q=G.loc;
 if(!box.isConnected){
  document.getElementById('hud').append(box);resize();
  menus.disconnect();
  const menu=document.getElementById('swimMenu');if(menu)menus.observe(menu);
 }
 if(!W)return;
 if(G.state.lang!==language||ruby!==G.state.furigana){ruby=G.state.furigana;labels(G.state.lang);here._label=null}
 const sea=G.site?Language.name(G.site,language):(language?'Open ocean':'外洋');
 const label=(language?'Here · ':'いま · ')+sea;
 if(label!==here._label){here.textContent=here._label=label;here.title=label}
 if(trailMode!==G.state.mapTrail){trailMode=G.state.mapTrail;trail=[];drawn=null;position=null}
 if(lastLoc!==q){
  lastLoc=q;zoom=defaultView[G.site?.id]??(G.info.kind==='inland'?3:7);
  trail=[];position=null;layer=null;
 }
 const heading=q.heading+(G.site?.frameNorth||0);
 if(layer&&layer.version===Terrain.version&&drawn&&drawn.lat===q.lat&&drawn.lon===q.lon&&drawn.heading===heading&&drawn.us===Units.us&&drawn.traffic===SurfaceTraffic.status)return;
 if(!position||Nav.dist(q,position)>Math.max(.5,Math.min(90,widths[zoom]/W*1.4))){
  position={lat:q.lat,lon:q.lon};trail.push(position);if(trail.length>120)trail.shift();
 }
 if(!layer||layer.version!==Terrain.version||Nav.dist(layer,q)>widths[zoom]*.105)prepare(q,G);
 render(q,G,heading);drawn={lat:q.lat,lon:q.lon,heading,us:Units.us,traffic:SurfaceTraffic.status};
}
return {update};
})();
