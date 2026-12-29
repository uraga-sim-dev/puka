// World state and simulation. UI and input are bound separately.
(()=>{
'use strict';
const T=THREE, $=s=>document.getElementById(s), C=Nav.clamp, PI=Math.PI;
const storeName='puka.local.lite.v3';
function load(){try{return JSON.parse(localStorage.getItem(storeName))||{}}catch{return {}}}
const state=Object.assign({lang:0,units:'metric',furigana:true,pos:null,seen:{},visits:{},collected:[],goal:'okinawa',back:null,
  miniMap:true,mapTrail:true,photoZoomStart:1,resumePosition:true,photoSmall:false,speedHourly:false,parentNotes:true,cameraLift:0,stableView:false,departAIS:false,
  sound:true,volume:30,ambience:65,restMins:20,rest:true,fov:57,sensitivity:1,distance:2.6,vignette:0,comfort:true,labels:true,quality:1,reliefOnly:false},load());
// Existing profiles also store the old default. Keep any custom boom length.
if(!state.closeChase&&state.distance===5.5)state.distance=2.6;
state.closeChase=true;
const save=()=>{try{localStorage.setItem(storeName,JSON.stringify(state));return true;}catch{return false;}};
const renderer=PukaGraphics.create($('water'));
const scene=new T.Scene(),camera=new T.PerspectiveCamera(57,1,.055,5200),ocean=Ocean.ocean(scene),robot=Models.puka(),gem=Models.memory();
robot.name='Puka';
// Player-relative frame. The origin is the float, +X east, -Z north, +Y up.
let swimYaw=0,swimPitch=0,viewYaw=0,viewPitch=0;
scene.add(robot,gem);
const surface=SurfaceLife.create(scene,ocean.U);
const scenery=Seascape.create(scene,ocean.U);
const keys=new Set(),padKeys=new Set(),ui={},models=new Map(),gardens=new Map();
const held=code=>keys.has(code)||padKeys.has(code);
const manualKeys=['KeyW','KeyS','KeyA','KeyD','KeyZ','KeyX','Space','ShiftLeft','ShiftRight','PageUp','PageDown','ArrowUp','ArrowDown','ArrowLeft','ArrowRight'];
let showcase,theme="",exhibit,base,loc,site,mode,depthInfo,garden,hull,smoke,targets=[],clock=0,lastT=0,lastSave=0,lastMove=0,oldDepth=0,refresh=true,look=0,acc=0;
const recent=new Map();let round=0;
// World metres per second. The numbers above cruise are game travel speeds.
const speeds=Object.freeze([8,65,310,1700,3400,6800]);
const run={state,ui,keys,renderer,scene,camera,playing:false,panel:'',photo:false,photoZoom:1,speed:0,auto:false,move:false,bearing:0,vertical:0,coast:false,
 get study(){return showcase||hull||(exhibit?.userData.notes?exhibit:null)},get loc(){return loc},get site(){return site},get info(){return depthInfo},get area(){return mode},get animals(){return targets},get time(){return clock},
 speeds,
 padKeys,held,get level(){return site?.story?0:this.speed},
 get nearShip(){return surface.close&&!loc.focus?surface.closest:null},
 get fast(){return this.move&&this.level>=2},
 prepareAnimal(id){
   if(!models.has(id)){
    if(models.size>=12){
     const old=[...models.keys()].find(k=>!targets.some(o=>o.f.id===k));
     if(old==null)return;
     disposeObject(models.get(old));models.delete(old);
    }
    models.set(id,Fauna.make(id));
   }
   return models.get(id).userData.ready;
 },
 diving:false,pausedDive:false,mps:0,dive,approach,save,resize,warp,stop,play,snap,updateObjects,advance,seen,realTime:()=>Date.now()
};
function resize(){
 camera.aspect=innerWidth/innerHeight;camera.fov=state.fov;camera.updateProjectionMatrix();
 renderer.setPixelRatio(Math.min(devicePixelRatio,state.quality===1?1.75:1)*state.quality);renderer.setSize(innerWidth,innerHeight,false);
}
function visit(){
 if(site&&!state.visits[site.id])state.visits[site.id]={...loc,date:Date.now()};
}
function seen(f){
 if(!state.seen[f.id]){state.seen[f.id]={...loc,date:Date.now()};save();return true}return false;
}
function play(){
 if(!run.playing){
   run.playing=true;state.pos=loc;visit();save();
   SurfaceTraffic.depart(state.departAIS);
   ui.started?.();
 }
}
let diveRate=0;
function dive(surface=false){
 if(site?.story||run.photo)return;
 const cancel=run.diving;stop();run.speed=0;
 if(!cancel){run.pausedDive=false;run.diving=surface?'up':'down';run.coast=false;}
}
function stop(){
 if(run.diving)run.pausedDive=run.diving;
 run.mps=0;run.diving=false;diveRate=0;
 keys.clear();padKeys.clear();ui.releasePads?.();run.via=null;run.approaching=null;run.manualLock=false;run.auto=false;run.move=false;run.vertical=0;run.bearing=0;
}
function warp(p,focus=null,record=true){
 if(p.life){focus=Fauna.list.find(f=>f.id===p.life);p=Nav.home(focus)}
 if(record&&loc)state.back={...loc};
 const old=p.heading!=null;
 // Depth belongs to the broad-area grid marker, never to a real facility.
 const ground=!old&&!focus&&p.feature&&!p.natural&&window.AreaDepth?.[p.id];
 if(ground)p={...p,depth:Math.max(1.3,ground-3.6),tilt:p.id==='net-faster'?-.33:-.21};
 loc=old?{lat:p.lat,lon:p.lon,depth:p.depth,heading:p.heading,tilt:p.tilt,site:p.site,focus:p.focus,x:p.x,z:p.z}:Nav.spawn(p,focus);
 // A place's representative species isn't an explicit visit from the guide.
 loc.visitAnimal=old?!!p.visitAnimal:!!(focus||p.id?.startsWith('habitat_'));
 if(!loc.visitAnimal)loc.focus='';
 site=Nav.byId(loc.site);coverage={lat:loc.lat,lon:loc.lon};lastSafe=null;terrainVersion=-1;
 const loaded=Geo.preload(loc.lat,loc.lon);
 depthInfo=Nav.water(loc,site);loc.depth=C(loc.depth,1.3,depthInfo.bottom-1.25);
 const benthicVisit=!old&&focus?.bed;
 if(benthicVisit)loc.depth=Math.max(1.3,depthInfo.bottom-2.5);
 // A shallow provisional layer must not permanently truncate a saved dive.
 const target=loc,provisional=loc.depth;
 const wanted=old?p.depth:focus?C(focus.depth??p.depth??12,focus.min,focus.max):p.depth;
 if(!site?.story&&(benthicVisit||wanted>provisional))loaded.then(()=>{
  if(target!==loc||loc.depth!==provisional||loc.lat!==p.lat||loc.lon!==p.lon)return;
  depthInfo=Nav.water(loc,site);
  const bottom=depthInfo.bottom;
  loc.depth=benthicVisit?Math.max(1.3,bottom-2.5):C(wanted,1.3,Math.max(1.3,bottom-1.25));
  oldDepth=loc.depth;refresh=true;
  if(run.playing){if(loc.depth!==provisional){encounter=null;updateObjects(true)}save()}
 });
 run.speed=0;stop();run.pausedDive=false;run.coast=false;oldDepth=loc.depth;
 viewYaw=swimYaw=loc.heading;swimPitch=0;viewPitch=loc.tilt;
 refresh=true;lastMove=0;
 if(run.playing){state.pos=loc;visit();save();}
 updateObjects(true);
 ui.arrival?.();
}
function disposeObject(obj){
 if(!obj)return;
 obj.userData.retire?.();scene.remove(obj);let materials=new Set(),geos=new Set();
 obj.traverse(m=>{if(m.isInstancedMesh)m.dispose();if(m.geometry)geos.add(m.geometry);if(m.material)materials.add(m.material)});
 materials.forEach(m=>m.dispose());geos.forEach(g=>g.dispose());
}
function gardenFor(area){
 if(!gardens.has(area)){
   if(gardens.size>=3){
    const oldest=[...gardens.keys()].find(k=>gardens.get(k)!==garden);disposeObject(gardens.get(oldest));gardens.delete(oldest);
   }
   gardens.set(area,Models.garden(area,ocean.U));
 }
 return gardens.get(area);
}
function bedLevel(){
 return depthInfo.bottom-loc.depth;
}
// One encounter in a fixed patch of water. Swimming away must leave the
// animal behind, even on a vertical dive or when crossing a biome boundary.
let encounter=null;
function setupAnimals(){
 const fresh=encounter?.origin!==loc||encounter.site!==loc.site;
 const blocked=site?.story||site?.feature&&!site.natural&&!loc.focus;
 const active=targets[0];
 if(active){
   const distance=Math.hypot(active.cx-loc.x,active.cz-loc.z,active.depth-loc.depth);
   if(!fresh&&!blocked&&distance<48)return;
   scene.remove(active.mesh);targets=[];
 }
 if(!fresh){
   const travelled=Math.hypot(loc.x-encounter.x,loc.z-encounter.z,loc.depth-encounter.depth);
   if(travelled<encounter.gap||clock<encounter.after)return;
 }
 encounter={origin:loc,site:loc.site,x:loc.x,z:loc.z,depth:loc.depth,gap:18,after:clock+2};
 // Avoid replacing one animal with another during a rapid transit.
 if(blocked||(!loc.focus&&(run.diving||run.mps>24)))return;
 const requested=loc.focus&&Fauna.list.find(a=>a.id===loc.focus);
 const month=new Date().getMonth()+1;
 const priority=a=>(recent.get(a.id)??0)-(state.seen[a.id]?0:5)-(a.months?.includes(month)?4:0)-
    (a.depth!=null&&Math.abs(a.depth-loc.depth)<Math.max(5,loc.depth*.16)?2:0);
 // A guide visit brings one specimen close. Other encounters start out
 // ahead, separated by stretches of open water. Never sample the specimen list.
 const f=requested?[requested]:Fauna.regular.filter(a=>Nav.can(a,loc,loc.depth,mode)&&
    (!a.bed||depthInfo.bottom-loc.depth<5&&Nav.can(a,loc,depthInfo.bottom,mode)));
 if(!f.length)return;
 f.sort((a,b)=>priority(a)-priority(b));
 const a=f[0],side=round%2?-1:1;
 const size=requested?C(Math.sqrt(a.size)*2.15,1.25,7):C(a.size,.55,13);
 const dx=requested?1.45:side*(1.9+1.35*Math.sin(round*2.4));
 const forward=requested?(a.bed?3.5:3.85):fresh?16:36;
 const angle=loc.heading,c=Math.cos(angle),s=Math.sin(angle);
 const cx=loc.x+dx*c+forward*s,cz=loc.z+dx*s-forward*c;
 const where=Nav.step(loc,angle+(site?.frameNorth||0)+Math.atan2(dx,forward),Math.hypot(dx,forward));
 const floor=depthInfo.kind==='grid'?-Geo.elevation(where.lat,where.lon):depthInfo.bottom;
 if(!requested&&(floor<2.8||!a.bed&&floor-loc.depth<.7||a.bed&&!Nav.can(a,loc,floor,mode)))return;
 const depth=a.bed?floor:C(loc.depth-.62,Math.max(.65,a.min),Math.min(a.max,floor-.65));
 const specimen=!!requested&&!Nav.can(a,loc,depth,mode);
 recent.set(a.id,++round);
 encounter.gap=75+round*29%45;
 encounter.after=clock+11;
 if(!models.has(a.id)&&models.size>=12){
   const old=models.keys().next().value;
   disposeObject(models.get(old));models.delete(old);
 }
 if(!models.has(a.id))models.set(a.id,Fauna.make(a.id));
 const mesh=models.get(a.id);
 mesh.scale.setScalar(size);scene.add(mesh);
 targets.push({f:a,mesh,cx,cz,depth,size,angle,from:clock,specimen});
}
function updateObjects(force=false){
 const area=Nav.biome(loc,site),change=area!==mode;
 if(loc.focus&&encounter?.origin===loc&&(lastMove>25||Math.abs(loc.depth-encounter.depth)>25)){
   loc.focus='';loc.visitAnimal=false;force=true;
 }
 if(force||change){oldDepth=loc.depth;lastMove=0}
 if(change||force){
  mode=area;refresh=true;
  if(garden)scene.remove(garden);
  garden=gardenFor(area);scene.add(garden);
  if(hull){disposeObject(hull);hull=null;}
  if(exhibit){disposeObject(exhibit);exhibit=null;}
  if(showcase){disposeObject(showcase);showcase=null;}
  theme=['squid','goblin','frilled','lantern','oarfish','angler'].includes(loc.focus)&&!site?.story?'midwater':site?.wonder||'';
  const animal=Fauna.list.find(f=>f.id===loc.focus);
  if(animal?.bed)theme='tidepool';
  else if(animal?.sites&&site?.wonder&&!['kerama','channel','shelf'].includes(theme))theme='midwater';
  if(theme&&theme!=='tidepool'){showcase=Wonders.make(theme,site,ocean.U);PukaExhibits.mount(showcase,site,ocean.U);scene.add(showcase)}
  if(site&&!theme&&(site.area===area||site.feature)){
   exhibit=site.feature&&!site.natural?FeatureModels.make(site):Field.make(site.id);
   if(exhibit){
    scene.add(exhibit);base=exhibit.position.clone();
    if(site.feature){
     Wonders.annotate(exhibit,site);PukaExhibits.mount(exhibit,site,ocean.U);
     if(site.id.startsWith('net-')||site.id==='civil-sisters'){base.z=-5.07;base.x=-.61;}
    }
   }
  }
  if(site?.story){hull=window.Warp?.takeHull(site.id)||PukaWreck.make(site);Wonders.annotate(hull,site);scene.add(hull);}
  if(smoke){disposeObject(smoke);smoke=null;}
  if(area==='vent'&&!theme){
    smoke=new T.Group();scene.add(smoke);
    for(let i=0;i<20;i++){
     const sprite=new T.Sprite(new T.SpriteMaterial({map:Models.aura,color:0x372945,depthWrite:false,opacity:.4}));
     smoke.add(sprite);
    }
  }
  setupAnimals();
  return;
 }
 if(lastMove>25||Math.abs(oldDepth-loc.depth)>18){
  lastMove=0;oldDepth=loc.depth;
 }
 setupAnimals();
}
let terrainVersion=-1,coverage=null,lastSafe=null;
function updateTerrain(){
 if(!coverage||Nav.dist(loc,coverage)>5000||Math.abs(loc.lat-coverage.lat)>.04){
   coverage={lat:loc.lat,lon:loc.lon};
   Geo.preload(loc.lat,loc.lon);
 }
 if(terrainVersion===Terrain.version)return;
 terrainVersion=Terrain.version;refresh=true;
 depthInfo=Nav.water(loc,site);
 // If new detail resolves land, never keep the vehicle under a dry cell.
 if(depthInfo.kind==='grid'&&depthInfo.bottom<2.8){
   let best=lastSafe&&Nav.dist(lastSafe,loc)<25000&&Nav.water(lastSafe,site).bottom>=2.8?lastSafe:null;
   for(let range=25;!best&&range<24000;range*=1.7){
    for(let i=0;i<24;i++){
     const p=Nav.step(loc,i*PI/12,range);
     if(Nav.water(p,site).bottom>=2.8){best=p;break;}
    }
   }
   if(best){loc.lat=best.lat;loc.lon=best.lon;run.coast=true;stop();depthInfo=Nav.water(loc,site)}
 }
 loc.depth=C(loc.depth,1.3,Math.max(1.3,depthInfo.bottom-1.25));
}
// Only an explicit guide selection can take over the course.
const wrapAngle=a=>Math.atan2(Math.sin(a),Math.cos(a));
// A single intermediate point is enough to skirt many islands on the final leg.
// Never force a path across a dry cell. The player can still take the warp.
function localDetour(from,to){
 const d=Nav.dist(from,to);
 if(d<220||d>85000)return null;
 function clear(a,b){
   const dir=Nav.course(a,b),len=Nav.dist(a,b),n=Math.ceil(len/Math.max(30,d/520));
   for(let i=1;i<=n;i++)if(Nav.water(Nav.step(a,dir,len*i/n),site).bottom<3)return false;
   return true;
 }
 if(clear(from,to))return null;
 const dir=Nav.course(from,to);
 for(const factor of [.045,.09,.18,.33,.56,.83])for(const part of [.5,.24,.76]){
  const mid=Nav.step(from,dir,d*part);
  for(const side of [1,-1]){
   const via=Nav.step(mid,dir+side*PI/2,d*factor);
   if(clear(from,via)&&clear(via,to))return via;
  }
 }
 return null;
}
function approach(p){
 if(!p)return;
 if(site?.story||Nav.dist(loc,p)<32){warp(p);return}
 stop();state.back={...loc};state.goal=p.id;state.goalOff=false;
 run.via=localDetour(loc,p);run.approaching=p;run.auto=true;run.speed=2;
 run.coast=false;save();
}
function finish(p){
 const guided=!!run.approaching;
 window.Beacons?.dissolve(run);
 warp(p,null,!guided);
 state.goalOff=true;
 save();
}
function advance(dt){
 run.mps=0;
 if(run.diving){
  if(run.vertical||manualKeys.some(held)){
   run.diving=false;diveRate=0;
  }else{
   // Ease in and brake before the observation depth, tracking the loaded bottom.
   const goingUp=run.diving==='up',end=goingUp?1.3:Math.max(1.3,depthInfo.bottom-3);
   const left=goingUp?loc.depth-end:end-loc.depth;
   diveRate=Math.min(360,diveRate+dt*240,Math.sqrt(Math.max(0,400*left)));
   const v=Math.max(0,Math.min(left,diveRate*dt));
   loc.depth+=goingUp?-v:v;
   run.mps=dt?v/dt:0;run.move=v>0;
   if(v>0){swimYaw=loc.heading;swimPitch=goingUp?PI/2:-PI/2;}
   if(left-v<.001){stop();run.pausedDive=false;swimPitch=0;updateObjects();save()}
   else if(Math.abs(oldDepth-loc.depth)>Math.max(22,diveRate*.9)||Nav.biome(loc,site)!==mode)updateObjects();
   return;
  }
 }
 const previousDepth=loc.depth;let swimMetres=0;
 const k=key=>+held(key);
 if(run.approaching&&(manualKeys.some(held)||run.bearing||run.vertical||!run.auto)){
  run.via=null;run.approaching=null;run.manualLock=false;run.auto=false;
 }
 const drive=C(k('KeyW')-k('KeyS')+(run.auto?1:0),-1,1),right=k('KeyX')-k('KeyZ');
 const rise=held('Space')||held('ArrowUp')||held('PageUp');
 const sink=held('ShiftLeft')||held('ShiftRight')||held('ArrowDown')||held('PageDown');
 const lift=C(Number(rise)-Number(sink)+run.vertical,-1,1);
 // Manual thrust follows the viewing pitch. The guided approach stays level.
 const pitch=run.approaching?0:loc.tilt;
 const forward=drive*Math.cos(pitch),up=drive*Math.sin(pitch)+lift;
 const steer=Number(held('KeyD')||held('ArrowRight'))-Number(held('KeyA')||held('ArrowLeft'));
 loc.heading+=C(steer+run.bearing,-1,1)*dt*1.18*state.sensitivity/(run.photo?run.photoZoom:1);
 let level=run.level,hist=!!site?.story;
 run.move=!!(forward||right||up);
 if(run.move)run.pausedDive=false;
 let speed=hist?3.2:speeds[level];
 if(run.photo&&run.photoZoom>1)speed/=run.photoZoom;
 const horizontal=Math.hypot(forward,right);
 const component=1/Math.max(1,Math.hypot(horizontal,up));
 if(forward||right){
  const north=site?.frameNorth||0;
  let angle=loc.heading+Math.atan2(right,forward),course=angle+north,metres=speed*dt*component*horizontal;
  const dest=run.approaching;
  let closing=false;
  if(dest){
   const aim=run.via||dest,gap=Nav.dist(loc,aim);
   if(gap<=32){if(run.via)run.via=null;else finish(dest);return}
   const turn=wrapAngle(Nav.course(loc,aim)-course),rate=1.1;
   loc.heading+=C(turn,-dt*rate,dt*rate);
   loc.tilt*=Math.exp(-dt*1.7);
   if(Math.abs(turn)>dt*rate){run.move=false;swimYaw=loc.heading;swimPitch=0;return}
   angle=loc.heading;course=angle+north;
   metres=Math.min(metres,dt*Math.max(18,(gap-25)*2.35),gap-31.95);
   closing=gap-metres<=32;
   if(gap<82000)Terrain.prefetch(dest.lat,dest.lon);
  }
  let q=loc,w=depthInfo,travel=0,turn=0;
  const local=Terrain.point(loc.lat,loc.lon);
  // Inspect the whole path even at 6,800 m/s. Clear every intervening ridge,
  // and spend actual travel distance on ascent over an uphill section.
  const n=Math.max(1,Math.ceil(metres/15));
  const stride=metres/n,vertical=up*dt*speed*component/n;
  let depth=loc.depth,swum=0,blocked=false;
  for(let i=0;i<n;i++){
   let dx=stride,v=Nav.step(q,course+turn,dx),sample=Nav.water(v,site);
   if(sample.bottom<2.8){blocked=true;break;}
   let newDepth=hist?depth:C(depth-vertical,1.3,sample.bottom-1.25);
   if(!hist&&newDepth<depth-Math.abs(vertical)-1e-7){
    const limit=stride*stride+vertical*vertical;
    let lo=0,hi=stride;
    for(let j=0;j<21;j++){
     const mid=(lo+hi)*.5,candidate=Nav.step(q,course+turn,mid);
     const here=Nav.water(candidate,site),z=C(depth-vertical,1.3,here.bottom-1.25);
     if(here.bottom>=2.8&&mid*mid+(z-depth)**2<=limit){
      lo=mid;v=candidate;sample=here;newDepth=z;
     }else hi=mid;
    }
    if(lo===0){blocked=true;break;}
    dx=lo;
   }
   // Parallel transport the heading along a great circle, including at the pole.
   if(Math.abs(q.lat)>60||Math.abs(v.lon-q.lon)>90){
    const b=Nav.course(v,q)+PI;
    turn+=Math.atan2(Math.sin(b-course-turn),Math.cos(b-course-turn));
   }
   q=v;w=sample;travel+=dx;swum+=Math.hypot(dx,newDepth-depth);depth=newDepth;
  }
  const dx=Math.sin(angle)*travel,dz=-Math.cos(angle)*travel;
  if(hist&&(loc.z+dz< -7.8||Math.hypot(loc.x+dx,loc.z+dz)>27)){travel=0;}
  run.coast=blocked||!travel;
  if(!run.coast&&closing&&!run.via){finish(dest);return}
  if(run.coast&&run.approaching){stop();run.speed=0;}
  if(travel){
   if(!local.fallback)lastSafe={lat:loc.lat,lon:loc.lon};
   loc.lat=q.lat;loc.lon=q.lon;loc.heading+=turn;loc.x+=dx;loc.z+=dz;depthInfo=w;
   if(!hist){loc.depth=depth;run.mps=dt?swum/dt:0;}
   // Backing up or moving sideways must not spin the chase camera.
   swimMetres=travel;swimYaw=loc.heading;lastMove+=travel;
   if(!hist&&w.point&&w.point.id!==site?.id){site=Nav.byId(w.point.id);loc.site=site.id;loc.focus='';loc.visitAnimal=false;visit();refresh=true;lastMove=26;updateObjects(true);ui.arrival?.();}
   if(!hist&&!w.point&&(!site||Nav.dist(q,site)>17500||['lake','river'].includes(site.area))){
    const p=run.approaching?null:Nav.nearest(q,17500);
    if(p!==site){site=p;loc.site=site?.id||'';loc.x=loc.z=0;loc.focus='';loc.visitAnimal=false;visit();refresh=true;lastMove=26;updateObjects(true);ui.arrival?.();}
   }
   if(!hist&&level>0){let ahead=Nav.step(loc,course,speed*.9);Terrain.prefetch(ahead.lat,ahead.lon);}
  }
 }
 if(up&&(hist||!swimMetres))loc.depth-=up*dt*(hist?1.6:speed)*component;
 loc.depth=C(loc.depth,hist?Math.max(1.3,site.depth-9):1.3,depthInfo.bottom-(hist?3:1.25));
 if(hist||!swimMetres)run.mps=dt?Math.hypot(swimMetres,loc.depth-previousDepth)/dt:0;
 if(!swimMetres)swimYaw=loc.heading;
 swimPitch=Math.atan2(previousDepth-loc.depth,swimMetres);
 run.move=run.mps>1e-5;
 updateObjects();
}
function projection(p){
 const v=p.clone().project(camera);
 return {x:(v.x+1)*innerWidth*.5,y:(1-v.y)*innerHeight*.5,visible:v.z>0&&v.z<1&&Math.abs(v.x)<.99&&Math.abs(v.y)<.98};
}
function renderFrame(dt){
 const intro=!run.playing,fast=run.fast;
 const {x,z}=loc,history=!!site?.story;
 const surfaceMode=state.reliefOnly||intro||history||site?.feature||loc.focus?'off':mode;
 const bed=surface.prepare(loc,bedLevel(),surfaceMode,depthInfo.bottom);
 const zoom=run.photo?run.photoZoom:1;
 if(camera.zoom!==zoom){camera.zoom=zoom;camera.updateProjectionMatrix();}
 const aspect=Math.max(1,Math.min(1.55,1.35/camera.aspect));
 const d=(intro?4.8:state.distance)*aspect;
 const offset=intro&&!history&&innerWidth>670?1.45:0;
 // Smooth the boom, never the float's displacement or the seabed.
 const region=!surface.close&&depthInfo.kind==='grid'&&!state.reliefOnly&&Seascape.region(site);
 const ascent=Math.max(0,Math.sin(swimPitch));
 const reach=ocean.U.passage;
 if(intro||history||run.photo)reach.value=0;
 else reach.value+=(C((run.mps-310)/2600,0,1)-reach.value)*(1-Math.exp(-dt*7));
 const survey=(region&&!loc.focus?C((bed-4)*.006,0,.26)*(1-ascent):0)+.08*reach.value;
 const pitchTarget=state.stableView||(!run.diving&&!run.approaching)?loc.tilt:C(loc.tilt+swimPitch*.74-survey,-1.14,1.08);
 if(intro||run.photo){viewYaw=loc.heading;viewPitch=loc.tilt}
 else{
   const follow=1-Math.exp(-dt*6.2);
   viewYaw+=wrapAngle((state.stableView?loc.heading:swimYaw)-viewYaw)*follow;
   // Catch up with a fast ascent before the camera can lead the swimmer.
   const lift=ascent*C(run.mps/65,0,1);
   viewPitch+=(pitchTarget-viewPitch)*(1-Math.exp(-dt*(6.2+4.8*lift)));
 }
 const yaw=viewYaw,tilt=viewPitch;
 const boom=tilt-(history?.39:.148);
 let r=d*Math.cos(boom),h=-d*Math.sin(boom)+(state.cameraLift||0);
 if(intro||run.photo){
   r=d*Math.cos(tilt);h=(history?3.02:1.84)*d/5.5-d*Math.sin(tilt);
 }
 if(surface.close)h=Math.min(h,loc.depth-.39);
 r=Math.max(.13,r);
 const cx=-Math.sin(yaw)*r-Math.cos(yaw)*offset;
 const cz=Math.cos(yaw)*r-Math.sin(yaw)*offset;
 let clearance=bed;
 if(bed<40&&depthInfo.kind==='grid'){
   const eye=Nav.step(loc,Math.atan2(cx,-cz)+(site?.frameNorth||0),Math.hypot(cx,cz));
   clearance=-Geo.elevation(eye.lat,eye.lon)-loc.depth;
 }
 const y=C(h,.32-clearance,loc.depth-.24);
 camera.position.set(cx,y,history?Math.max(cz,-8.03-z):cz);
 const aim=intro||run.photo?tilt-(history?.306:.115):Math.atan2(-y,r)+.148;
 camera.rotation.order='YXZ';camera.rotation.set(aim,-yaw,0);camera.updateMatrixWorld();
 robot.scale.setScalar(intro?1:1/3.256);
 robot.position.set(0,intro?.14:0,0);
 if(surface.near&&!loc.focus){
   const right=d*Math.tan(camera.fov*PI/360)*Math.min(.57,.32*camera.aspect)*surface.near;
   robot.position.x=right*Math.cos(yaw);robot.position.z=right*Math.sin(yaw);
   robot.scale.multiplyScalar(1-.51*surface.near);
 }
 robot.rotation.order='YXZ';
 robot.rotation.set(intro?-tilt*.52:-swimPitch,intro?-yaw-.24:PI-swimYaw,0);
 robot.userData.tick(clock,fast,intro,dt);robot.visible=!run.photo;
 const near=Math.hypot(x,z)<56,shown=near&&!state.reliefOnly&&bed<67&&!surface.close;
 const style=theme==='hadal'?'':!state.reliefOnly&&targets[0]?.f.bed?'tidepool':shown&&hull?.userData.updateLOD?'preserved':shown?(theme||(site?.feature&&!site.natural?(['deep','trench'].includes(mode)?'research':'facility'):'')):'';
 ocean.shift(x,z,loc,bed,mode,refresh,surface.close?'mooring':style,depthInfo.kind,site?.frameNorth||0);refresh=false;ocean.update(clock,loc,x,z,fast,camera,state.comfort);
 surface.update(clock,loc,surfaceMode,state.comfort,camera);
 scenery.update(region,loc,camera,bed);
 garden.visible=!surface.close&&!region&&bed<85&&!state.reliefOnly&&(!site?.feature||!!site.natural)&&(!style||style==='channel'||style==='kerama');
 if(showcase){showcase.visible=shown;showcase.position.set(-x,-bed,-z);if(shown){showcase.userData.updateLOD?.(camera,renderer);showcase.userData.tick(ocean.U.t.value,state.comfort);}}
 garden.position.set(-x,-bed,-z);
 if(garden.visible)garden.userData.place?.(loc,depthInfo.bottom,depthInfo.kind,site?.frameNorth||0);
 if(exhibit){exhibit.position.set(base.x-x,base.y-bed,base.z-z);exhibit.visible=shown;if(shown){exhibit.userData.updateLOD?.(camera,renderer);exhibit.userData.tick?.(clock,state.comfort);}}
 if(hull){hull.visible=!state.reliefOnly;hull.position.set(-x,-bed,-14-z);hull.rotation.y=-.21;hull.userData.updateLOD?.(camera,renderer);}
 if(smoke)smoke.visible=shown;
 if(smoke)smoke.children.forEach((s,i)=>{
   let f=(clock*.124+i/20)%1;s.position.set(2.24-x+f*Math.sin(f*6)+f,5.3-bed+f*9,-5-z);
   s.scale.setScalar(1+5*f);s.material.opacity=.63*(1-f);
 });
 gem.visible=!surface.close&&!!site?.num&&!state.collected.includes(site.id)&&!intro&&!run.photo;
 if(gem.visible){
   const side=theme&&!['channel','kerama'].includes(theme);
   const goal=Nav.step(site,side?1.44:0,10);
   let b=Nav.course(loc,goal),m=Nav.dist(loc,goal);
   const y=loc.depth-Nav.spawn(site).depth;
   gem.position.set(Math.sin(b)*m,y+.22*Math.sin(clock*1.34),-Math.cos(b)*m);
   gem.userData.tick(clock);
   if(Math.hypot(m,y)>41||state.reliefOnly||gem.position.dot(camera.position)>0)gem.visible=false;
   if(m<2.35&&Math.abs(y)<2.6&&!run.photo){
    state.collected.push(site.id);gem.visible=false;save();ui.found?.(site);
   }
 }
 for(const o of targets){
   const mesh=o.mesh,a=clock-o.from;
   // Horizontal and vertical offsets use the same metre scale as Puka.
   const sway=.61*Math.sin(a*.37),wave=.17*Math.sin(a*.51);
   mesh.position.set(o.cx-x,loc.depth-o.depth,o.cz-z);
   mesh.rotation.order='YXZ';
   if(o.f.bed){
     // Use the floor at the animal, not the player's depth above a slope.
     if(depthInfo.kind!=='grid')mesh.position.y=-bed;
     mesh.rotation.set(0,-o.angle+PI+.38,0);
   }else{
     mesh.position.x+=sway*Math.cos(o.angle);
     mesh.position.z+=sway*Math.sin(o.angle);
     mesh.position.y+=wave;
     mesh.rotation.set(-.1,-o.angle+PI+.38+.19*Math.sin(a*.34),.05*Math.sin(a*.64));
   }
   mesh.userData.updateLOD?.(camera,renderer);mesh.userData.tick?.(clock);
   o.screen=projection(o.f.bed?mesh.position.clone().add(new T.Vector3(0,o.size*.42,0)):mesh.position);o.range=mesh.position.length();
   mesh.visible=!surface.close||!!loc.focus;
   o.visible=mesh.visible&&o.screen.visible&&o.range<23;
 }
 const primary=targets[0];
 if(primary&&loc.focus===primary.f.id&&primary.range<18){
   const p=primary.mesh.position;
   ocean.U.sightLine.value.set(p.x,p.y,p.z,C(primary.size*.46,.98,2.4));
 }else ocean.U.sightLine.value.w=0;
 renderer.render(scene,camera);
 if(!intro&&!run.panel&&!run.photo)ui.frame?.(dt);
 DiveMap.update(run);
}
function snap(){
 renderFrame(0);let c=document.createElement('canvas'),s=renderer.domElement;
 c.width=Math.min(state.photoSmall?960:1920,s.width);c.height=Math.round(s.height*c.width/s.width);
 c.getContext('2d').drawImage(s,0,0,c.width,c.height);
 return c.toDataURL('image/jpeg',.92);
}
function animate(t){
 const dt=lastT?Math.max(0,(t-lastT)*.001):0;lastT=t;
 if(!run.panel&&!document.hidden){
  updateTerrain();clock+=dt;
  // Substep long foreground frames so a low frame rate never slows travel.
  if(run.playing&&dt>0){
   const n=Math.ceil(dt*30);
   for(let i=0;i<n;i++)advance(dt/n);
  }
  renderFrame(dt);
  if(run.playing&&t-lastSave>2000){save();lastSave=t;}
 }
 requestAnimationFrame(animate);
}
window.Game=run;
document.addEventListener('visibilitychange',()=>{lastT=0;});
resize();window.addEventListener('resize',resize);
// Start south of Uraga's centre No. 1 buoy, heading north. The separate
// Continue button keeps the previous dive available while the title is open.
const south=Nav.step(UragaFleet.marks.uraga.find(m=>m.ais==='URAGA-CENTER-NO1LB'),PI,23);
run.startAtUraga=()=>{
 const point={...Nav.byId('uraga'),...south};
 const startDepth=bottom=>Math.max(1.3,Math.min(100,bottom-5.5));
 warp({...Nav.spawn(point),depth:startDepth(Nav.water(point,point).bottom),tilt:0,
       focus:'turtle',visitAnimal:true},null,false);
 const opening=loc,initialDepth=loc.depth;
 Geo.preload(south.lat,south.lon).then(()=>{
  if(loc!==opening||loc.x||loc.z||run.diving||run.move||loc.lat!==south.lat||loc.lon!==south.lon)return;
  const water=Nav.water(loc,site);
  if(loc.depth!==initialDepth&&loc.depth!==Math.min(initialDepth,water.bottom-1.25))return;
  depthInfo=water;loc.depth=startDepth(water.bottom);oldDepth=loc.depth;refresh=true;
  encounter=null;updateObjects(true);
 });
};
run.startAtUraga();
window.addEventListener('pagehide',save);window.addEventListener('blur',()=>{stop();save();});
requestAnimationFrame(animate);
})();
