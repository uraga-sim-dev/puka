// Orthographic globe. Inverse projection is shared between drawing and picking.
(()=>{
'use strict';
const rad=Nav.rad,K=Nav.clamp,levels=[1,1.8,4,8.5,26,90,300,900,2400];
let texture,px,W,H;
// Both the ocean atlas and sky chart reserve space for readings before testing label collisions.
function caption(ctx,text,size,scale=1,weight='bold'){
 const font=weight+' '+Math.round(size*scale)+'px "Yu Gothic UI",sans-serif';
 const rubyFont='600 '+Math.round(10*scale)+'px "Yu Gothic UI",sans-serif';
 const parts=window.Reading?.parts&&/[\u3400-\u9fff々]/.test(text)?Reading.parts(text):[];
 const ruby=parts.some(p=>p.kana);
 const runs=(ruby?parts:[{text}]).map(p=>{
  ctx.font=font;
  let width=ctx.measureText(p.text).width;
  if(p.kana){
   ctx.font=rubyFont;
   width=Math.max(width,ctx.measureText(p.kana).width+scale);
  }
  return {text:p.text,kana:p.kana,width};
 });
 const width=runs.reduce((sum,p)=>sum+p.width,0),extra=ruby?12*scale:0;
 function draw(x,y,color,maxWidth=Infinity,outline=false){
  ctx.save();
  if(width>maxWidth){ctx.translate(x,0);ctx.scale(maxWidth/width,1);x=0}
  ctx.textAlign='center';ctx.textBaseline='middle';ctx.fillStyle=color;
  const put=(s,x,y)=>{if(outline)ctx.strokeText(s,x,y);ctx.fillText(s,x,y)};
  let left=x-width*.5;
  for(const p of runs){
   const mid=left+p.width*.5;
   ctx.font=font;put(p.text,mid,y+extra*.5);
   if(p.kana){ctx.font=rubyFont;put(p.kana,mid,y-(size*.5+1)*scale)}
   left+=p.width;
  }
  ctx.restore();
 }
 return {width,height:size*scale+extra,extra,draw};
}
window.pukaCaption=caption;
// Negative terrain can be a dry basin (for example in Central Asia).
// A coarse sea mask is only a guard against isolated lowlands. Depth and
// the final position still come from the full grid. Keep a coastal margin.
let marine;
function nearMarine({lat,lon}){
 const w=1440,h=720;
 const col=x=>Math.floor((Nav.wrap(x)+180)*4)%w,row=y=>K(Math.floor((y+90)*4),0,h-1);
 if(!marine){
  marine=new Uint8Array(w*h);
  const queue=new Int32Array(w*h);
  let head=0,tail=0;
  // Scan rows once. Sampling the compressed base during flood-fill would
  // evict and re-decode the same tiles many times on mobile.
  for(let y=0;y<h;y++)for(let x=0;x<w;x++)
   if(Terrain.base.elevation((y+.5)/4-90,(x+.5)/4-180)<0)marine[y*w+x]=1;
  function visit(x,y){
   if(y<0||y>=h)return;
   x=(x+w)%w;
   const at=y*w+x;
   if(marine[at]===1)queue[tail++]=at;
   marine[at]=2;
  }
  // Named marine sites seed marginal seas whose straits can be lost at ¼°.
  for(const p of [...Atlas.places,...HistorySea.list]){
   if(p.area!=='lake'&&p.area!=='river')visit(col(p.lon),row(p.lat));
  }
  while(head<tail){
   const at=queue[head++],x=at%w,y=Math.floor(at/w);
   for(let i=-1;i<=1;i++)for(let j=-1;j<=1;j++)visit(x+i,y+j);
  }
 }
 return marine[row(lat)*w+col(lon)]===2;
}
// Search from the tap in metres on the sphere, including across the date line.
// A distant shore can first appear on the coarse map. Recheck the selected
// shore on the detailed grid before allowing a jump. Never snap land to a river.
async function nearbySea(tap,active){
 const sea=p=>Geo.elevation(p.lat,p.lon)<=-2.8&&!Inland.water(p.lat,p.lon)&&nearMarine(p);
 for(let pass=0;pass<4&&active();pass++){
  let best=null;
  for(let radius=40;!best&&radius<5e6;radius*=1.22){
   for(let i=0;i<64;i++){
    const bearing=i*Math.PI/32;
    let point=Nav.step(tap,bearing,radius);
    if(!sea(point))continue;
    let lo=0,hi=radius;
    while(hi-lo>15){
     const mid=(lo+hi)/2,q=Nav.step(tap,bearing,mid);
     if(sea(q)){hi=mid;point=q}else lo=mid;
    }
    if(!best||hi<best.distance)best={point,distance:hi};
   }
  }
  if(!best)return null;
  const {point}=best;
  await Terrain.prefetch(point.lat,point.lon);
  if(sea(point))return point;
 }
 return null;
}
function globe(canvas,initial,points,name,select,openCluster=()=>{},{kinds,type,jump}=SeaAtlas){
 if(!texture){
  texture=Geo.mapTexture(2048);W=texture.width;H=texture.height;
  px=texture.getContext('2d',{willReadFrequently:true}).getImageData(0,0,W,H).data;
 }
 let ctx=canvas.getContext('2d'),lat=initial.lat,lon=initial.lon,picked=initial,zoom=0,drag=null,request=0;
 let w,h,r,cx,cy,scale,sl,cl,markers=[],flat=false,ky=1,sy=0,labels=[];
 const paths=new Map(Object.entries(kinds).map(([k,v])=>[k,new Path2D(v[3])]));
 function forward(p){
  if(flat)return {x:cx+r*Nav.wrap(p.lon-lon)*rad,y:cy-ky*(p.lat-sy)*rad,z:1};
  const x=(p.lon-lon)*rad,u=p.lat*rad,a=Math.cos(u),b=Math.sin(u);
  const z=sl*b+cl*a*Math.cos(x);
  return {x:cx+r*a*Math.sin(x),y:cy-r*(cl*b-sl*a*Math.cos(x)),z};
 }
 function inverse(u,v){
  if(flat){const la=sy-(v-cy)/ky/rad;return Math.abs(la)>90||Math.abs(u-cx)>Math.PI*r?null:{lat:la,lon:Nav.wrap(lon+(u-cx)/r/rad)}}
  const x=(u-cx)/r,y=(cy-v)/r,m=1-x*x-y*y;if(m<0)return null;
  const z=Math.sqrt(m);
  return {lat:Math.asin(K(y*cl+z*sl,-1,1))/rad,lon:Nav.wrap(lon+Math.atan2(x,cl*z-sl*y)/rad)};
 }
 function draw(){
  request=0;
  scale=Math.min(1.6,devicePixelRatio);w=Math.round(canvas.clientWidth*scale);h=Math.round(canvas.clientHeight*scale);
  if(!w||!h)return;
  canvas.width=w;canvas.height=h;cx=w/2;cy=h/2;r=.448*Math.min(w,h)*levels[zoom];
  sl=Math.sin(lat*rad);cl=Math.cos(lat*rad);
  if(flat){
   r=w*levels[zoom]/(2*Math.PI);ky=h*levels[zoom]/Math.PI;
   sy=K(lat,-90+90/levels[zoom],90-90/levels[zoom]);
  }
  let img=ctx.createImageData(w,h),arr=img.data;
  for(let j=0;j<h;j++)for(let i=0;i<w;i++){
    let x=(i-cx)/r,y=(cy-j)/r,m=1-x*x-y*y;
    if(!flat&&m<0)continue;
    let z=flat?1:Math.sqrt(m),u=flat?Nav.wrap(lon+x/rad):Nav.wrap(lon+Math.atan2(x,z*cl-y*sl)/rad),v=flat?sy+(cy-j)/ky/rad:Math.asin(K(y*cl+z*sl,-1,1))/rad;
    let at=(Math.min(H-1,Math.floor((90-v)/180*H))*W+Math.floor((u+180)/360*W))*4;
    let a=(j*w+i)*4,light=flat?.96:.76+.24*z+.18*y-.12*x,rim=Math.pow(1-z,3);
    if(zoom>=2&&!drag){
     let rgb=zoom>4?Geo.mapColor(v,u):Terrain.base.mapColor(v,u);
     if(Inland.water(v,u))rgb=0x2796b1;
     arr[a]=(rgb>>16)*light;arr[a+1]=((rgb>>8)&255)*light;arr[a+2]=(rgb&255)*light;
    }else{
     arr[a]=px[at]*light+rim*58;arr[a+1]=px[at+1]*light+rim*164;arr[a+2]=px[at+2]*light+rim*194;
    }arr[a+3]=255;
  }
  ctx.putImageData(img,0,0);
  function dot(x,y,radius,fill,line,width=1){
   ctx.beginPath();ctx.arc(x,y,radius,0,Math.PI*2);
   if(fill){ctx.fillStyle=fill;ctx.fill();}if(line){ctx.strokeStyle=line;ctx.lineWidth=width*scale;ctx.stroke();}
  }
  ctx.shadowColor='#40eeee';ctx.shadowBlur=21*scale;if(!flat)dot(cx,cy,r,null,'#81ffffaa',1.4);ctx.shadowBlur=0;
  let step=[30,15,10,5,1,.5,.2,.05,.02][zoom];
  ctx.lineWidth=.75*scale;ctx.strokeStyle='#cdf5ff36';ctx.beginPath();
  let bounds=Math.min(180,120/levels[zoom]),range=Math.min(180,bounds/Math.max(.001,Math.cos((Math.abs(lat)+bounds)*rad)));
  if(flat){
   let d=step*rad*r,e=step*rad*ky;
   for(let x=((cx-lon*rad*r)%d+d)%d;x<w;x+=d){ctx.moveTo(x,0);ctx.lineTo(x,h)}
   for(let y=((cy+sy*rad*ky)%e+e)%e;y<h;y+=e){ctx.moveTo(0,y);ctx.lineTo(w,y)}
  }
  if(!flat)for(let axis=0;axis<2;axis++){
   let U=axis?lon:lat,V=axis?lat:lon,b=axis?range:bounds,c=axis?bounds:range;
   const stride=axis?Math.max(step,Math.ceil(b/step/20)*step):step;
   for(let i=Math.ceil((U-b)/stride)*stride;i<=U+b;i+=stride){
    let live=false;
    for(let j=V-c;j<=V+c;j+=c/110){
      let point=axis?{lon:i,lat:j}:{lat:i,lon:j};let a=forward(point);
      if(a.z<=0||Math.abs(point.lat)>90){live=false;continue;}
      if(live)ctx.lineTo(a.x,a.y);else ctx.moveTo(a.x,a.y);live=true;
    }
   }
  }ctx.stroke();
  const places=points();markers=[];labels=[];
  function onLine(x,y,a,b,r){
   const dx=b.x-a.x,dy=b.y-a.y;
   const u=K(((x-a.x)*dx+(y-a.y)*dy)/(dx*dx+dy*dy||1),0,1);
   return (a.x+dx*u-x)**2+(a.y+dy*u-y)**2<r*r;
  }
  function crosses(a,b,c,d){
   const side=(p,q,r)=>(q.x-p.x)*(r.y-p.y)-(q.y-p.y)*(r.x-p.x);
   return side(a,b,c)*side(a,b,d)<0&&side(c,d,a)*side(c,d,b)<0;
  }
  function label(str,m,fixed){
   const title=caption(ctx,str,fixed?14:12,scale);
   const width=Math.min(w-6*scale,title.width+scale*19),height=scale*(fixed?29:23)+title.extra;
   const gap=(fixed?39:31)*scale+title.extra*.72,side=width*.5+21*scale;
   let x,y;
   const candidates=fixed?[[0,-gap],[0,gap]]:[[0,gap],[0,-gap]];
   if(zoom>1||fixed)candidates.push([side,0],[-side,0],[side,gap],[-side,gap],[side,-gap],[-side,-gap],[0,-gap*2],[0,gap*2]);
   if(zoom>=3)for(const s of [-1,1]){
    for(const shift of [-.5,.5])for(const row of [1,2,3,4])candidates.push([side*shift,s*row*gap]);
    candidates.push([side*s,-gap*2],[side*s,gap*2],[0,s*gap*3],[0,s*gap*4]);
    for(let row=0;row<=3;row++){
     candidates.push([(side+gap*2)*s,row*gap]);
     if(row)candidates.push([(side+gap*2)*s,-row*gap]);
    }
   }
   let best=Infinity,position;
   for(const [dx,dy] of candidates){
    x=K(m.x+dx,width/2+3*scale,w-width/2-3*scale);y=m.y+dy;
    if(y<height/2+2||y>h-height/2-2||y<52*scale&&x-width/2<195*scale||y<191*scale&&x+width/2>w-64*scale)continue;
    if(labels.some(a=>Math.abs(a.x-x)<(a.w+width)*.5+4*scale&&Math.abs(a.y-y)<(a.h+height)*.5+4*scale))continue;
    if(markers.some(a=>Math.abs(a.x-x)<width*.5+(a.bar||a.radius)+4*scale&&Math.abs(a.y-y)<height*.5+a.radius+4*scale))continue;
    const t=maxContact(m.x-x,m.y-y,width,height),tip={x:x+(m.x-x)*t,y:y+(m.y-y)*t};
    let cost=Math.hypot(m.x-tip.x,m.y-tip.y)/scale;
    if(cost>=best)continue;
    if(markers.some(a=>a!==m&&onLine(a.x,a.y,m,tip,a.radius+2*scale)))continue;
    for(const l of labels){
     if(crosses(m,tip,l.m,l.tip))cost+=64;
     if(onLine(l.x,l.y,m,tip,l.h*.57)||onLine(x,y,l.m,l.tip,height*.57))cost+=64;
    }
    if(cost<best){position={x,y,tip};best=cost}
   }
   if(!position){
    if(!fixed)return;
    x=K(m.x,width/2,w-width/2);y=K(m.y+(m.y>51*scale?-gap:gap),height/2,h-height/2);
    position={x,y,tip:{x,y}};
   }
   ({x,y}=position);
   labels.push({...position,w:width,h:height,m,title,fixed});
   if(m.p?.story||m.p?.life||m.p?.feature||Math.abs(x-m.x)>scale*21){
    const a=Math.atan2(y-m.y,x-m.x);
    ctx.strokeStyle=fixed?'#ffe699':'#f7e5cb';ctx.lineWidth=1.3*scale;ctx.beginPath();
    ctx.moveTo(m.x+Math.cos(a)*m.radius,m.y+Math.sin(a)*m.radius);ctx.lineTo(x,y);ctx.stroke();
   }
  }
  function maxContact(dx,dy,width,height){
   return Math.min(1,width*.5/(Math.abs(dx)||.01),height*.5/(Math.abs(dy)||.01));
  }
  function drawLabel({x,y,w:width,h:height,title,fixed}){
   ctx.fillStyle=fixed?'#ffe095':'#04203df4';ctx.beginPath();ctx.roundRect(x-width/2,y-height/2,width,height,9*scale);ctx.fill();
   title.draw(x,y,fixed?'#092843':'#edfaff',width-10*scale);
  }
  let active=forward(picked);
  if(picked?.empty||!places.length&&!picked.checking||(picked&&(picked.feature||picked.story||picked.life)&&!places.includes(picked)))active.z=-1;
  // All groupings and displaced symbols are screen-only. The original point remains the warp destination.
  const groups=[],spacing=scale*[40,37,34,32,30,29,29,29,29][zoom];
  function merge(a,b){
   const n=a.members.length,k=b.members.length;
   a.x=(a.x*n+b.x*k)/(n+k);a.y=(a.y*n+b.y*k)/(n+k);
   a.members.push(...b.members);a.radius=(n+k>=10?15:13)*scale;
   a.mixed=a.mixed||b.mixed||a.kind!==b.kind;
   a.bar=0;
   if(b.p.id===picked.id)a.p=b.p;
  }
  const symbols=[];
  for(const p of places){
   const {x,y,z}=forward(p);
   if(z<0||x<0||y<0||x>w||y>h)continue;
   const kind=type(p),col=kinds[kind][2],large=p.id===picked.id||zoom>=2;
   const radius=(large?11:kind==='sea'?4.2:7)*scale;
   const marker={x,y,p,kind,col,radius,large,members:[p]};
   if(large&&['telecom','power','pipe','current','observe'].includes(kind))marker.bar=24*scale;
   symbols.push(marker);
  }
  // First group closest neighbours. A second pass handles overlapping centroids as the viewport turns.
  for(const m of symbols){
   let neighbour=null,best=spacing*spacing;
   for(const g of groups){
    const d=(g.x-m.x)**2+(g.y-m.y)**2;
    if(d<best){best=d;neighbour=g}
   }
   if(neighbour)merge(neighbour,m);else groups.push({...m,members:[m.p]});
  }
  for(let i=0;i<groups.length;i++){
   const g=groups[i];
   for(let j=i+1;j<groups.length;j++){
    const other=groups[j];
    if((g.x-other.x)**2+(g.y-other.y)**2<spacing*spacing){
     merge(g,other);groups.splice(j,1);j=i;
    }
   }
  }
  // Animals can share a reef. At close range, separate their pins and draw leaders to the true position.
  // Dense groups stay selectable through the list until there is enough space to open them.
  const spread=new Set(groups.filter(g=>zoom>=3&&g.members.length>1&&(g.members.length<=10||zoom>=6)));
  markers=groups.filter(g=>!spread.has(g));
  const expanded=new Set([...spread].flatMap(g=>g.members));
  const offsets=[[0,0]];
  for(let ring=1;ring<=4;ring++){
   for(let j=0;j<6*ring;j++){
    const a=Math.PI*j/(3*ring);
    offsets.push([Math.cos(a)*ring*38*scale,Math.sin(a)*ring*38*scale]);
   }
  }
  for(const m of symbols.filter(m=>expanded.has(m.p)).sort((a,b)=>Number(b.p.id===picked.id)-Number(a.p.id===picked.id))){
   const offset=offsets.find(([dx,dy])=>{
    const x=m.x+dx,y=m.y+dy;
    return x>15*scale&&y>15*scale&&x<w-15*scale&&y<h-15*scale&&
      !markers.some(n=>Math.abs(n.y-y)<32*scale&&Math.abs(n.x-x)<(n.bar||n.radius)+(m.bar||m.radius)+9*scale);
   });
   if(offset&&(offset[0]||offset[1])){
    const x=m.x+offset[0],y=m.y+offset[1];
    ctx.beginPath();ctx.moveTo(m.x,m.y);ctx.lineTo(x,y);ctx.lineWidth=1.35*scale;ctx.strokeStyle=m.col;ctx.stroke();
    dot(m.x,m.y,2.7*scale,m.col,'#082d48',.8);m.x=x;m.y=y;
   }
   markers.push(m);
  }
  const selected=markers.find(m=>m.p.id===picked.id);
  if(selected){active={...selected,z:1};markers.push(...markers.splice(markers.indexOf(selected),1))}
  for(const m of markers){
   const {x,y,p,kind,col,radius,large,bar}=m;
   if(m.members?.length>1){
    const tint=m.mixed?'#79e9e0':col;
    dot(x,y,radius+2*scale,'#082e48',tint,1.25);
    dot(x,y,radius-1*scale,tint);
    ctx.font='bold '+Math.round(14*scale)+'px Arial';ctx.textAlign='center';ctx.textBaseline='middle';
    ctx.fillStyle='#082e48';ctx.fillText(String(m.members.length),x,y+scale*.65,radius*1.79);continue;
   }
   if(bar){
    ctx.lineCap='round';ctx.beginPath();ctx.moveTo(x-bar,y);ctx.lineTo(x+bar,y);
    for(const [c,l] of [['#072f4e',5],[col,2.6]]){ctx.strokeStyle=c;ctx.lineWidth=l*scale;ctx.stroke()}
    for(const a of [-bar,bar])dot(x+a,y,3*scale,col,'#072f4e',1.2);
   }
   dot(x,y,radius,large?'#082d48':col,large?col:'#0e3d53',large?2:1.4);
   if(large){
    ctx.save();ctx.translate(x,y);ctx.scale(scale*.63,scale*.63);ctx.translate(-12,-12);
    ctx.strokeStyle=col;ctx.lineWidth=2.2;ctx.lineJoin='round';ctx.lineCap='round';ctx.stroke(paths.get(kind));ctx.restore();
   }
  }
  const me=forward(Game.loc);
  if(me.z>0&&!markers.some(m=>Math.hypot(m.x-me.x,m.y-me.y)<m.radius+4*scale))dot(me.x,me.y,4*scale,'#fcffff','#055779',1.5);
  if(active.z>0&&active.x>0&&active.x<w&&active.y>0&&active.y<h){
   // When the current position lies under a nearby group, leave the count unobstructed.
   const covered=!selected&&markers.find(m=>Math.hypot(m.x-active.x,m.y-active.y)<m.radius+11*scale);
   if(!selected&&!covered)dot(active.x,active.y,6*scale,'#ffdb58','#193446',2);
   if(!covered)dot(active.x,active.y,Math.max(17*scale,(active.radius||0)+6*scale),null,'#fff7a8',2);
   label(name(picked),selected||{...active,p:picked,radius:12*scale},true);
  }
  if(zoom>0)for(const m of markers){
   if(m.p.id===picked.id||m.members.length>1)continue;
   const title=name(m.p);
   // Use the public abbreviation in crowded views. The selected card always carries the full name.
   const short=m.kind==='observe'&&zoom<5&&title.match(/[（(]([^（）()]+)[）)]$/);
   label(short?short[1]:title,m,false);
  }
  labels.forEach(drawLabel);
 }
 function redraw(){if(!request)request=requestAnimationFrame(draw);}
 let alive=true,panTimer,pending=null;
 function cancelTap(){
  if(!pending)return;
  picked=pending.previous;pending=null;select(picked);redraw();
 }
 async function tap(q){
  // Don't resize the globe or allow a slow terrain request to redirect a later tap.
  const job=pending={previous:picked};
  const active=()=>alive&&pending===job;
  const pin={...q,id:'',ja:'選んだ地点',en:'Selected point',depth:10,checking:true};
  picked=pin;select(pin);redraw();
  await Terrain.prefetch(q.lat,q.lon);
  if(!active())return;
  let info=Nav.water(q);
  if(info.bottom<2.8||!info.point&&!nearMarine(q)){
   const coast=await nearbySea(q,active);
   if(!active())return;
   if(!coast){pin.land=true}
   else{
    Object.assign(pin,coast,{adjusted:true,ja:'近くの海',en:'Nearby sea'});
    info=Nav.water(coast);
   }
  }
  if(info.point)Object.assign(pin,{id:info.point.id,ja:info.point.ja,en:info.point.en});
  pending=null;pin.checking=false;
  select(pin);redraw();
  if(!pin.land)jump(pin);
 }
 function preloadMap(){
  clearTimeout(panTimer);
  if(zoom>=5)panTimer=setTimeout(()=>Terrain.prefetch(lat,lon).then(()=>{if(alive)redraw()}),90);
 }
 function choose(p,center=true){
   pending=null;
   picked=p;if(center){lat=p.lat;lon=p.lon;if((p.feature||p.story||p.life)&&zoom<2)zoom=2;}
   if(p.land!==undefined)p={...p,checking:true},picked=p;
   select(p);redraw();
   if(p.empty)return;
   Terrain.prefetch(p.lat,p.lon).then(()=>{
    if(!alive||picked!==p)return;
    if(p.land!==undefined){p.land=Nav.water(p).bottom<2.8;p.checking=false}
    select(p);redraw();
   });
 }
 function magnify(dir){cancelTap();openCluster([]);zoom=K(zoom+dir,0,levels.length-1);redraw();preloadMap();}
 canvas.onwheel=e=>{e.preventDefault();magnify(-Math.sign(e.deltaY));};
 canvas.onpointerdown=e=>{
  if(!e.isPrimary){if(drag)drag.moved=true;return}
  if(e.button!==0)return;
  cancelTap();openCluster([]);canvas.setPointerCapture(e.pointerId);drag={x:e.clientX,y:e.clientY,lat,lon,id:e.pointerId,moved:false};
 };
 canvas.onpointermove=e=>{
  if(!drag||e.pointerId!==drag.id)return;
  let dx=e.clientX-drag.x,dy=e.clientY-drag.y;if(Math.hypot(dx,dy)<(e.pointerType==='touch'?7:3))return;
  drag.moved=true;lat=K(drag.lat+dy*scale/(flat?ky:r)/rad,-90,90);lon=Nav.wrap(drag.lon-dx*scale/r/rad/(flat?1:Math.max(.1,Math.cos(lat*rad))));redraw();
 };
 canvas.onpointercancel=e=>{if(drag?.id===e.pointerId){drag=null;redraw()}};
 canvas.onpointerup=e=>{
  if(!drag||drag.id!==e.pointerId)return;
  let click=!drag.moved&&Math.hypot(e.clientX-drag.x,e.clientY-drag.y)<(e.pointerType==='touch'?7:3);
  drag=null;redraw();if(!click){preloadMap();return}
  const bounds=canvas.getBoundingClientRect();
  let x=(e.clientX-bounds.left)*w/bounds.width,y=(e.clientY-bounds.top)*h/bounds.height;
  const text=labels.find(l=>Math.abs(l.x-x)<=l.w/2&&Math.abs(l.y-y)<=l.h/2);
  if(text){choose(text.m.p,false);if(text.m.members?.length>1)openCluster(text.m.members);return}
  let hit=markers.reduce((t,m)=>{let d=Math.min(Math.hypot(m.x-x,m.y-y),m.bar?Math.hypot(Math.max(0,Math.abs(m.x-x)-m.bar),m.y-y)+7*scale:Infinity);return d<t.d?{...m,d}:t},{d:17*scale});
  if(hit.members?.length>1){
    const a=hit.members;lat=a.reduce((n,p)=>n+p.lat/a.length,0);
    lon=Nav.wrap(a[0].lon+a.reduce((n,p)=>n+Nav.wrap(p.lon-a[0].lon)/a.length,0));
    const extent=Math.max(...a.map(p=>Math.max(Math.abs(lat-p.lat),Math.abs(Nav.wrap(lon-p.lon))*(flat?.5:Math.cos(lat*rad)))));
    zoom=Math.min(levels.length-1,zoom+1);
    while(zoom+1<levels.length&&zoom<4&&extent*levels[zoom+1]<(flat?64:40))zoom++;
    choose(hit.p,false);openCluster(a);preloadMap();return;
  }
  if(hit.p)return choose(hit.p,false);
  let q=inverse(x,y);if(!q)return;
  tap(q);
 };
 const observer=new ResizeObserver(redraw);observer.observe(canvas);
 choose(picked);
 return {choose,redraw,magnify,cancelTap,setFlat(v){flat=v;redraw()},center(a,b,z){lat=a;lon=b;zoom=z;redraw();preloadMap()},get zoom(){return zoom},get flat(){return flat},destroy:()=>{alive=false;clearTimeout(panTimer);observer.disconnect();cancelAnimationFrame(request);}};
}
window.createGlobe=globe;
})();
