// Stream native, pixel-centred GEBCO 2025 and regional grids over file://.
// Lon/lat are in degrees, elevation in metres (up positive). See GEO.md.
(()=>{
'use strict';
const base=window.Geo, regions=Object.values(RegionIndex), cache=new Map(), pending=new Map(), failed=new Map();
const slots=new Array(2592),codes=Array.from({length:2592},(_,i)=>String(Math.floor(i/72)).padStart(2,'0')+String(i%72).padStart(2,'0'));
const size=1200,rad=Math.PI/180,clamp=(x,a,b)=>Math.max(a,Math.min(b,x));
const wrap=x=>x>=-180&&x<180?x:((x%360+540)%360)-180;
const adjacent=(row,col)=>codes[clamp(row,0,35)*72+(col+72)%72];
let version=0, active=new Set(),hot='',lastPromise=Promise.resolve(), hits=0;
const indexOf=k=>Number(k.slice(0,2))*72+Number(k.slice(2));
const node=typeof document==='undefined';
if(node){
 if(!window.PukaCodec)require('./grid-codec.js');
 if(!window.TileIDs)require('./data/ids.js');
}
const blank={z:new Int16Array(size*size),dry:true};
function touch(k){
 const v=cache.get(k);
 if(v){cache.delete(k);cache.set(k,v)}
}
function prune(){
 for(const k of cache.keys()){
  if(cache.size<=18)break;
  if(active.has(k))continue;
  if(!RegionIndex[k])slots[indexOf(k)]=null;
  cache.delete(k);
 }
}
async function decode(k,b64){
 const meta=RegionIndex[k], w=meta?.w||size,h=meta?.h||size,n=w*h;
 let raw;
 if(node) raw=require('node:zlib').inflateSync(Buffer.from(b64,'base64'));
 else{
  let data;
  if(Uint8Array.fromBase64)data=Uint8Array.fromBase64(b64);
  else{const s=atob(b64);data=new Uint8Array(s.length);for(let i=0;i<s.length;i++)data[i]=s.charCodeAt(i)}
  raw=new Uint8Array(await new Response(new Blob([data]).stream().pipeThrough(new DecompressionStream('deflate'))).arrayBuffer());
 }
 let t;
 if(!meta)t=PukaCodec.decode(raw);
 else{
 if(raw.length!==n*2)throw Error('Tile length '+k);
 let z=new Int16Array(n);
 for(let y=0,i=0;y<h;y++){
  let delta=0;
  for(let x=0;x<w;x++,i++){
   const b=raw[i]|raw[i+n]<<8;
   delta+=(b>>>1)^-(b&1);
   z[i]=delta+(y?z[i-w]:0);
  }
 }
 t={z};
 }
 cache.set(k,t);if(!meta)slots[indexOf(k)]=t;
 ++hits;++version;prune();
}
function finish(k,err){
 const p=pending.get(k);if(!p)return;
 pending.delete(k);
 if(err){console.warn('Puka terrain',k,err);failed.set(k,Date.now());hot=''}
 p.resolve(!err);
}
window.PukaTile=async(k,s,restored=false)=>{
 if(!pending.has(k))return;
 try{
  if(!node&&!restored&&window.crypto?.subtle&&!(await TileStore.verify(k,s)))throw Error('Invalid tile checksum');
  await decode(k,s);finish(k);
  if(!node&&!restored)void TileStore.put(k,s);
 }catch(e){finish(k,e)}
};
function request(k){
 if(!RegionIndex[k]&&!(k in TileIDs)){slots[indexOf(k)]=blank;return true}
 if(cache.has(k)){touch(k);return true}
 if(pending.has(k))return pending.get(k).promise;
 if(Date.now()-(failed.get(k)||0)<30000)return false;
 failed.delete(k);
 const item={};item.promise=new Promise(r=>item.resolve=r);pending.set(k,item);
 const src='data/'+(RegionIndex[k]?'regions':'world')+'/'+k+'.js';
 if(node){
  require('node:fs').readFile(require('node:path').join(__dirname,src),'utf8',(err,s)=>{
   if(err||!s.startsWith('PukaTile("'+k+'","'))return finish(k,err||'tile header');
   window.PukaTile(k,s.slice(s.indexOf('","')+3,s.lastIndexOf('"')));
  });
 }else{
  TileStore.get(k).catch(()=>null).then(saved=>{
  if(saved)return window.PukaTile(k,saved,true);
  const script=document.createElement('script');script.dataset.tile=k;script.src=src;
  script.async=true;script.onload=()=>script.remove();script.onerror=()=>{script.remove();finish(k,'unavailable')};
  document.head.append(script);
  });
 }
 return item.promise;
}
function polar(lat,lon){
 const e=.08181919084262149,t=e*Math.sin(lat*rad);
 const rho=12497046.268844713*Math.tan((90-lat)*rad/2)*Math.pow((1+t)/(1-t),e/2);
 return [rho*Math.sin(lon*rad),-rho*Math.cos(lon*rad)];
}
function regionXY(r,lat,lon,pad=0){
 const polarGrid=r.projection===3996;
 if(polarGrid){if(lat<88)return null;[lon,lat]=polar(lat,lon)}
 const y=(lat-r.south)/r.dy;
 if(y< -pad||y>r.h-1+pad)return null;
 const x=(lon-r.west)/r.dx;
 if(x< -pad||x>r.w-1+pad)return null;
 return [x,y];
}
function needed(lat,lon,halo=24500){
 const keys=new Set(),dy=halo/110000+.005,dx=Math.min(25,dy/Math.max(.001,Math.cos(Math.abs(lat)*rad)));
 lon=wrap(lon);
 for(const r of regions){
  const pad=r.projection===3996?halo/99:Math.max(dx/r.dx,dy/r.dy);
  if(regionXY(r,lat,lon,pad))keys.add(r.key);
 }
 // Polar IBCAO spans all meridians. Avoid opening 72 GEBCO files at 90°.
 if(keys.has('north')&&lat>89.75)return keys;
 const row=Math.min(35,Math.floor((lat+90)/5)),col=Math.floor((lon+180)/5);
 keys.add(adjacent(row,col));
 for(let y=Math.floor((lat+90-dy)/5);y<=Math.floor((lat+90+dy)/5);y++)
  for(let x=Math.floor((lon+180-dx)/5);x<=Math.floor((lon+180+dx)/5);x++)keys.add(adjacent(y,x));
 return keys;
}
function ready(lat,lon,halo,anchor=true){
 const keys=needed(lat,lon,halo);
 if(anchor){
  const signature=Array.from(keys).join('/');
  if(hot===signature&&Array.from(keys).every(k=>cache.has(k)||pending.has(k)||!(k in TileIDs)))return lastPromise;
  active=keys;hot=signature;
 }
 const promise=Promise.all(Array.from(keys,request)).then(a=>a.every(Boolean));
 if(anchor)lastPromise=promise;
 return promise;
}
function preload(lat,lon){return ready(lat,lon)}
function prefetch(lat,lon){return ready(lat,lon,16000,false)}
function cell(x,y){
 const i=Math.floor(y/size)*72+Math.floor(x/size),t=slots[i];
 if(!t)return NaN;
 return t.z[(y%size)*size+x%size];
}
function world(lat,lon,info){
 const x=(lon+180)*240-.5,y=clamp((lat+90)*240-.5,0,43199);
 const ix=Math.floor(x),iy=Math.floor(y),u=x-ix,v=y-iy;
 const a=ix<0?86399:ix,b=a===86399?0:a+1,d=Math.min(43199,iy+1);
 let z;
 const t=slots[Math.floor(iy/size)*72+Math.floor(a/size)];
 if(t&&a%size!==1199&&iy%size!==1199){
  const j=iy%size*size+a%size,p=t.z;
  z=(1-v)*(p[j]*(1-u)+p[j+1]*u)+v*(p[j+size]*(1-u)+p[j+size+1]*u);
 }else{
  z=(1-v)*(cell(a,iy)*(1-u)+cell(b,iy)*u)+v*(cell(a,d)*(1-u)+cell(b,d)*u);
 }
 if(!Number.isFinite(z)){
  if(info)Object.assign(info,{key:'base',source:'GEBCO 2025',spacing:base.resolution(lat,lon),quality:base.quality(lat,lon),fallback:true});
  return base.elevation(lat,lon);
 }
 // The last row consists of cell centres. Collapse only the unsampled
 // half-pixel beyond that row to one south pole, independent of longitude.
 if(lat < -90+1/480)z+=(base.elevation(-90,0)-z)*(1-(lat+90)*480);
 if(info){
  const exact=(lat>=2&&lat<=42&&lon>=105&&lon<=132)||z>=-200&&z<0;
  Object.assign(info,{key:'world',source:'GEBCO 2025',spacing:exact?'15″':'15″–4′',quality:z>=0?'land':'unknown'});
 }
 return z;
}
function elevation(lat,lon,info){
 lat=clamp(lat,-90,90);lon=wrap(lon);
 for(const r of regions){
  const xy=regionXY(r,lat,lon);
  if(!xy)continue;
  const data=cache.get(r.key);
  if(!data)break;
  const [x,y]=xy,i=Math.min(r.w-2,x|0),j=Math.min(r.h-2,y|0),u=x-i,v=y-j;
  const p=j*r.w+i,z=data.z;
  const k=clamp(Math.min(x,y,r.w-1-x,r.h-1-y)/8,0,1);
  const local=((1-v)*(z[p]*(1-u)+z[p+1]*u)+v*(z[p+r.w]*(1-u)+z[p+r.w+1]*u))*r.scale;
  if(info)Object.assign(info,{key:r.key,source:r.label,spacing:r.spacing,quality:'regional',blended:k<1});
  if(k>=1)return local;
  const other=world(lat,lon);
  return other+(local-other)*k*k*(3-2*k);
 }
 return world(lat,lon,info);
}
function point(lat,lon){const r={};r.z=elevation(lat,lon,r);return r}
const resolution=(y,x)=>point(y,x).spacing,quality=(y,x)=>point(y,x).quality;
function mapColor(y,x){
 const h=elevation(y,x);
 if(h>=0)return base.shade(y,h||Math.max(0,base.elevation(y,x)),0);
 return base.shade(y,h,(h-elevation(y+.003,x-.003))*8);
}
window.Terrain=Object.freeze({base,ready,prefetch,point,world,regionXY,needed,polar,
 get version(){return version},get stats(){return {loaded:hits,cache:[...cache.keys()],pending:[...pending.keys()],failed:[...failed.keys()]}}});
window.Geo=Object.freeze({...base,elevation,quality,resolution,preload,mapColor});
})();

