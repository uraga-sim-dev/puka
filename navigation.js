// Positions in decimal degrees, distances and positive-down depths in metres.
// A spherical Earth keeps courses continuous across the antimeridian and poles.
(()=>{
'use strict';
const R=6371008.8,rad=Math.PI/180,pi=Math.PI,wrap=x=>((x+540)%360)-180,clamp=(v,a,b)=>Math.min(b,Math.max(a,v));
const places=Atlas.places;
const birds=Fauna.list.filter(f=>f.home).map(f=>({id:'habitat_'+f.id,ja:f.origin[0],en:f.origin[1],lat:f.home[0],lon:f.home[1],area:f.areas[0],focus:f.id,depth:f.homeDepth??9,note:f.note,url:f.url}));
const all=[...places,...HistorySea.list,...birds,...Inland.list.filter(p=>!places.some(x=>x.id===p.id))];const byId=id=>all.find(p=>p.id===id);
function dist(a,b){
 const f=Math.sin((a.lat-b.lat)*rad/2)**2+Math.cos(a.lat*rad)*Math.cos(b.lat*rad)*Math.sin((a.lon-b.lon)*rad/2)**2;
 return 2*R*Math.asin(Math.sqrt(clamp(f,0,1)));
}
function course(a,b){
 let y=a.lat*rad,q=b.lat*rad,x=(b.lon-a.lon)*rad;
 return Math.atan2(Math.sin(x)*Math.cos(q),Math.cos(y)*Math.sin(q)-Math.sin(y)*Math.cos(q)*Math.cos(x));
}
function step(a,angle,metres){
 let t=metres/R,u=a.lat*rad,v=a.lon*rad;
 const c=Math.cos(u)*Math.cos(t)-Math.sin(u)*Math.sin(t)*Math.cos(angle),s=Math.sin(t)*Math.sin(angle);
 return {lat:Math.atan2(Math.sin(u)*Math.cos(t)+Math.cos(u)*Math.sin(t)*Math.cos(angle),Math.hypot(c,s))/rad,lon:wrap((v+Math.atan2(s,c))/rad)};
}
function nearest(q,max=30000){
 let best=null;for(const p of places){
  if(Math.abs(p.lat-q.lat)>max/110000)continue;
  let d=dist(q,p);
  if(d<max && p.id!=='atlantis' && !inland[p.id]){max=d;best=p;}
 }return best;
}
const inland={baikal:[1130,14000],victoria:[55,38000],amazon:[38,1600],nile:[10,380]};
function water(q,site){
 let m=site?dist(q,site):Infinity;
 if(site&&site.story&&m<310)return {bottom:site.depth,kind:'wreck'};
 const fresh=Inland.water(q.lat,q.lon);
 if(fresh)return {bottom:fresh.bottom,kind:'inland',point:fresh};
 if(site&&inland[site.id]&&m<100){
   const [d,r]=inland[site.id];
   // A small playable patch, not an assertion about the actual shoreline.
   let bearing=course(site,q)+(site.id==='baikal'?-.56:site.id==='amazon'?1.38:0);
   let w=Math.hypot(m*Math.sin(bearing)/r,m*Math.cos(bearing)/r/(site.area==='river'?12:2));
   return {bottom:w<1?Math.max(2.7,d*(1-.91*w*w)):0,kind:'inland'};
 }
 let h=-Geo.elevation(q.lat,q.lon);
 if(site&&site.id==='atlantis'&&m<3100)return {bottom:60,kind:'legend'};
 if(site&&m<2800&&-Geo.elevation(site.lat,site.lon)<Math.min(5,site.depth+2)&&(!window.Terrain||Terrain.point(q.lat,q.lon).fallback)){
   return {bottom:Math.max(6,site.depth+7,h),kind:'coast'};
 }
 return {bottom:h,kind:'grid'};
}
function spawn(site,focus){
 let {lat,lon}=site,q={lat,lon},w=water(q,site);
 let d=site.story?site.depth-4:site.depth??12;
 if(focus)d=clamp(focus.depth??d,focus.min,focus.max);
 return {lat,lon,depth:clamp(d,1.3,w.bottom-1.25),heading:0,tilt:focus?.bed?-.25:focus?0:site.tilt??0,site:site.id||'',focus:focus?.id||site.focus||'',x:0,z:0};
}
function biome(q,p){
 if(p?.story)return 'wreck';
 if(p?.id.startsWith('habitat_')&&q.depth<=190)return p.area;
 if(p&&['river','lake','myth'].includes(p.area))return p.area;
 if(q.depth>=5700)return 'trench';
 if(q.depth>190)return p?.area==='vent'?'vent':'deep';
 if(p&&!['deep','vent','trench'].includes(p.area))return p.area;
 if(q.lat>66)return 'polarN';
 if(q.lat<-61)return 'polarS';
 return 'ocean';
}
function can(f,site,d,area=site.area){
 if(f.sites){
   const id=site.site||site.id;
   if(d<f.min||d>f.max||area==='wreck'||area==='myth')return false;
   if(f.sites.includes(id))return true;
   if(area==='lake'||area==='river'||f.areas.some(k=>k==='lake'||k==='river'))return false;
   if(id)return false;
   return f.sites.some(k=>{const p=byId(k);return p&&Math.abs(p.lat-site.lat)<.8&&dist(p,site)<80000});
 }
 if(area==='lake'||area==='river'){
   // Keep inland wildlife within the named waters represented in the guide.
   const id=site.site||site.id;
   if(f.id==='perch'&&!['nile','victoria','ne1159113145','ne1159123321'].includes(id))return false;
   if(f.id==='boto'&&!['amazon','ne1159127465','ne1159111139'].includes(id))return false;
   if(f.id==='seal'&&id!=='baikal')return false;
 }
 return f.areas.includes(area)&&Fauna.native(f.id,site.lat,site.lon)&&d>=f.min&&d<=f.max;
}
function home(f){
 if(f.sites)return byId(f.sites[0]);
 if(f.home)return byId('habitat_'+f.id);
 return [...places].sort((a,b)=>Number(b.focus===f.id)-Number(a.focus===f.id)||Number(f.areas.includes(b.area))-Number(f.areas.includes(a.area))).find(p=>{
   const q=spawn(p,f);return can(f,p,q.depth,biome(q,p));
 });
}
function distanceStr(m){return Units.distance(m);}
function coords(q,n=4){return Math.abs(q.lat).toFixed(n)+'°'+(q.lat>=0?'N':'S')+'  '+Math.abs(q.lon).toFixed(n)+'°'+(q.lon>=0?'E':'W');}
window.Nav={rad,wrap,clamp,all,byId,dist,course,step,water,spawn,nearest,biome,can,home,inland,coords,distanceStr};
})();
