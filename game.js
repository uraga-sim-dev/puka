// World state and simulation. UI and input are bound separately.
(()=>{
'use strict';
const T=THREE, $=s=>document.getElementById(s), C=Nav.clamp, PI=Math.PI;
const storeName='puka.local.lite.v3';
function load(){try{return JSON.parse(localStorage.getItem(storeName))||{}}catch{return {}}}
const state=Object.assign({lang:0,units:'metric',furigana:true,pos:null,seen:{},visits:{},collected:[],goal:'okinawa',back:null,
  sound:true,volume:30,ambience:65,restMins:20,rest:true,speedLimit:18,fov:57,sensitivity:1,distance:5.5,vignette:0,comfort:true,labels:true,quality:1,reliefOnly:false},load());
const save=()=>{try{localStorage.setItem(storeName,JSON.stringify(state));return true;}catch{return false;}};
const renderer=new T.WebGLRenderer({canvas:$('water'),antialias:true,alpha:false,powerPreference:'high-performance',preserveDrawingBuffer:false});
const scene=new T.Scene(),camera=new T.PerspectiveCamera(57,1,.045,230),ocean=Ocean.ocean(scene),robot=Models.puka(),gem=Models.memory();
scene.add(robot,gem);
const surface=SurfaceLife.create(scene);
const keys=new Set(),ui={},models=new Map(),gardens=new Map();
let showcase,theme="",exhibit,base,loc,site,mode,depthInfo,garden,hull,smoke,targets=[],clock=0,lastT=0,lastSave=0,lastMove=0,oldDepth=0,refresh=true,look=0,acc=0;
const recent=new Map();let round=0;
const run={state,ui,keys,renderer,scene,camera,playing:false,panel:'',photo:false,photoZoom:1,speed:0,auto:false,move:false,bearing:0,vertical:0,coast:false,
 get study(){return showcase||hull||(exhibit?.userData.notes?exhibit:null)},get loc(){return loc},get site(){return site},get info(){return depthInfo},get area(){return mode},get animals(){return targets},get time(){return clock},
 get level(){if(site?.story)return 0;const speed=this.speed===2?2:keys.has('ShiftLeft')||keys.has('ShiftRight')?1:this.speed;return state.comfort?Math.min(1,speed):speed},
 get fast(){return this.move&&this.level===2},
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
 keys.clear();run.via=null;run.approaching=null;run.manualLock=false;run.auto=false;run.move=false;run.vertical=0;run.bearing=0;
}
function warp(p,focus=null,record=true){
 if(p.life){focus=Fauna.list.find(f=>f.id===p.life);p=Nav.home(focus)}
 if(record&&loc)state.back={...loc};
 const old=p.heading!=null;
 // Depth belongs to the broad-area grid marker, never to a real facility.
 const ground=!old&&!focus&&p.feature&&!p.natural&&window.AreaDepth?.[p.id];
 if(ground)p={...p,depth:Math.max(1.3,ground-3.6),tilt:p.id==='net-faster'?-.33:-.21};
 loc=old?{lat:p.lat,lon:p.lon,depth:p.depth,heading:p.heading,tilt:p.tilt,site:p.site,focus:p.focus,x:p.x,z:p.z}:Nav.spawn(p,focus);
 site=Nav.byId(loc.site);coverage={lat:loc.lat,lon:loc.lon};lastSafe=null;terrainVersion=-1;
 const loaded=Geo.preload(loc.lat,loc.lon);
 depthInfo=Nav.water(loc,site);loc.depth=C(loc.depth,1.3,depthInfo.bottom-1.25);
 // A shallow provisional layer must not permanently truncate a saved dive.
 const target=loc,provisional=loc.depth;
 const wanted=old?p.depth:focus?C(focus.depth??p.depth??12,focus.min,focus.max):p.depth;
 if(!site?.story&&wanted>provisional)loaded.then(()=>{
  if(target!==loc||loc.depth!==provisional||loc.lat!==p.lat||loc.lon!==p.lon)return;
  const bottom=Nav.water(loc,site).bottom;
  loc.depth=C(wanted,1.3,Math.max(1.3,bottom-1.25));
  oldDepth=loc.depth;refresh=true;
  if(run.playing){setupAnimals();save()}
 });
 run.speed=0;stop();run.pausedDive=false;run.coast=false;oldDepth=loc.depth;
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
 const gap=Math.max(0,depthInfo.bottom-loc.depth);
 const bed=C(1.08+Math.log1p(gap)*.68,1.62,6.7);
 if(site?.story)return C(gap,2.9,9);
 if(!state.reliefOnly&&targets[0]?.f.bed)return Math.min(2.1,bed);
 if(!state.reliefOnly&&Math.hypot(loc.x,loc.z)<40){
   if(site?.feature&&!site.natural)return Math.min(bed,2.55);
   if(theme&&theme!=='midwater')return C(bed,2,3.6);
 }
 return bed;
}
function setupAnimals(){
 targets.forEach(o=>scene.remove(o.mesh));targets=[];
 if(site?.story||site?.feature&&!site.natural&&!loc.focus)return;
 // Specimens are an explicit visit, never a random wildlife encounter.
 const specimen=loc.focus&&Fauna.specimens.find(x=>x.id===loc.focus);
 const f=(specimen?[specimen]:Fauna.regular).filter(x=>Nav.can(x,loc,loc.depth,mode));
 if(!f.length)return;
 const lead=loc.focus,month=new Date().getMonth()+1;
 // Candidates wait their turn even out of season. In-season, unseen and
 // depth-matched species move ahead a few turns, never to the exclusion of others.
 const priority=a=>(recent.get(a.id)??0)-(state.seen[a.id]?0:5)-(a.months?.includes(month)?4:0)-
    (a.depth!=null&&Math.abs(a.depth-loc.depth)<Math.max(5,loc.depth*.16)?2:0);
 f.sort((a,b)=>Number(b.id===lead)-Number(a.id===lead)||priority(a)-priority(b));
 // Placed in distinct lanes. A new group appears beyond the previous pass.
 let places=[[2.48,1.78,-4.23],[-7.1,2.1,-11],[9.6,2.04,-11],[-4.4,.32,-5.6]];
 const count=lead||theme||f[0].bed?1:2;
 const chosen=f.slice(0,count).filter((a,i)=>!i||!a.bed);
 round+=1;
 chosen.forEach((a,i)=>{
   recent.set(a.id,round);
   if(!models.has(a.id)&&models.size>=12){
    const old=[...models.keys()].find(k=>!chosen.some(a=>a.id===k));
    disposeObject(models.get(old));models.delete(old);
   }
   if(!models.has(a.id))models.set(a.id,Fauna.make(a.id));
   let mesh=models.get(a.id),[x,y,z]=places[i];
   let size=C(Math.sqrt(a.size)*2.15,1,8.1)*(i===0?1.32:.94);
   if(a.id==='turtle'&&!i)size=3.28;
   if(!i&&size>4){z-=3.1;x-=.6;size=Math.min(8.1,size);}
   if(i&&a.size>4){z-=4.3;y+=.89;x*=1.55;size*=.8;}
   if(!i&&theme==='midwater'){x=.76;z+=1.25;size*=1.18;y=1.63;}
   if(!i&&['hammerhead','clione','seahorse','lantern','manta'].includes(a.id))y=.41;
   if(!i&&a.id==='hammerhead')y=1.33;
   if(!i&&a.id==='seahorse'){y=2.06;z=-2.97;x=1.28;}
   if(!i&&['amphipod','dubia','javaPod'].includes(a.id))y=-.36;
   if(a.bed){x=1.54;y=0;z=-5.8;size=C(size,2.65,4.7)}
   mesh.scale.setScalar(size);scene.add(mesh);
   targets.push({f:a,mesh,i,x,y,z,size,ox:loc.x,oz:loc.z,angle:loc.heading,from:clock});
 });
}
function updateObjects(force=false){
 const area=Nav.biome(loc,site),change=area!==mode;
 if(lastMove>25||targets.some(o=>o.f.id===loc.focus&&!Nav.can(o.f,loc,loc.depth,area))){
   if(loc.focus){loc.focus='';force=true}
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
 if((!targets.length&&Math.abs(oldDepth-loc.depth)>1)||targets.some(o=>!Nav.can(o.f,loc,loc.depth,area))||lastMove>25||Math.abs(oldDepth-loc.depth)>18){
  setupAnimals();lastMove=0;oldDepth=loc.depth;
 }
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
// A guided dive follows the great circle. Manual forward travel uses the same
// capture radius only when aimed at a marker, never on a lateral pass.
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
 run.via=localDetour(loc,p);run.approaching=p;run.auto=true;run.speed=state.comfort?1:2;
 run.coast=false;save();
}
function finish(p){
 const guided=!!run.approaching;
 window.Beacons?.dissolve(run);
 warp(p,null,!guided);
 state.goalOff=true;
 save();
}
function intercept(course,step){
 if(!state.labels||state.reliefOnly||run.photo)return;
 let best,range=Infinity;
 for(const p of Nav.landmarks){
  if(Math.abs(p.lat-loc.lat)>(step+16000)/111000)continue;
  const d=Nav.dist(loc,p);
  if(d>=range||d>step+16000||d<1)continue;
  if(d<34&&Math.hypot(loc.x,loc.z)<27&&(p.id===loc.site||p.habitat===loc.site))continue;
  const a=Math.abs(wrapAngle(Nav.course(loc,p)-course));
  if(a>.055||Math.sin(a)*d>90)continue;
  best=p;range=d;
  if(p.id===state.goal)return p;
 }
 return best;
}
function advance(dt){
 run.mps=0;
 if(run.diving){
  if(run.vertical||['Space','KeyC','KeyW','KeyA','KeyS','KeyD','ArrowUp','ArrowDown'].some(k=>keys.has(k))){
   run.diving=false;diveRate=0;
  }else{
   // Ease in and brake before the observation depth, tracking the loaded bottom.
   const goingUp=run.diving==='up',end=goingUp?1.3:Math.max(1.3,depthInfo.bottom-3);
   const left=goingUp?loc.depth-end:end-loc.depth;
   diveRate=Math.min(360,diveRate+dt*240,Math.sqrt(Math.max(0,400*left)));
   const v=Math.max(0,Math.min(left,diveRate*dt));
   loc.depth+=goingUp?-v:v;
   run.mps=dt?v/dt:0;run.move=v>0;
   if(left-v<.001){stop();run.pausedDive=false;updateObjects();save()}
   else if(Math.abs(oldDepth-loc.depth)>Math.max(22,diveRate*.9)||Nav.biome(loc,site)!==mode)updateObjects();
   return;
  }
 }
 const previousDepth=loc.depth;let swimMetres=0;
 const k=key=>+keys.has(key);
 if(run.approaching&&(['KeyW','KeyS','KeyA','KeyD','Space','KeyC','ArrowUp','ArrowDown','ArrowLeft','ArrowRight'].some(c=>keys.has(c))||run.bearing||run.vertical||!run.auto)){
  run.via=null;run.approaching=null;run.manualLock=false;run.auto=false;
 }
 let forward=k('KeyW')-k('KeyS')+k('ArrowUp')-k('ArrowDown')+(run.auto?1:0),right=k('KeyD')-k('KeyA');
 let up=C(k('Space')-k('KeyC')+run.vertical,-1,1);
 loc.heading+=(k('ArrowRight')-k('ArrowLeft')+run.bearing)*dt*1.18*state.sensitivity/(run.photo?run.photoZoom:1);
 let level=run.level,hist=!!site?.story;
 run.move=!!(forward||right||up);
 if(run.move)run.pausedDive=false;
 let speed=hist?3.2:depthInfo.kind==='inland'?[3.8,49,310][level]:[4.1,65,310][level];
 if(state.comfort)speed=Math.min(speed,state.speedLimit);
 if(run.photo&&run.photoZoom>1){speed/=run.photoZoom;up/=run.photoZoom;}
 if(forward||right){
  const north=site?.frameNorth||0;
  let angle=loc.heading+Math.atan2(right,forward),course=angle+north,metres=speed*dt;
  const dest=run.approaching||(!hist&&forward>0&&!right&&level>0?intercept(course,metres):null);
  let closing=false;
  if(dest){
   const aim=run.via||dest,gap=Nav.dist(loc,aim);
   if(gap<=32){if(run.via)run.via=null;else finish(dest);return}
   if(run.approaching){
    const turn=wrapAngle(Nav.course(loc,aim)-course);
    const rate=state.comfort?.68:1.1;
    loc.heading+=C(turn,-dt*rate,dt*rate);
    loc.tilt*=Math.exp(-dt*1.7);
    if(Math.abs(turn)>dt*rate){run.move=false;return}
    angle=loc.heading;course=angle+north;
   }else if(gap<Math.max(420,metres+95)){
    // Lock a nearly head-on pass before the next step can cross the target.
    run.manualLock=!run.auto;run.approaching=dest;run.auto=true;keys.clear();state.back={...loc};
    angle=Nav.course(loc,dest)-north;course=angle+north;loc.heading=angle;
   }
   metres=Math.min(metres,dt*Math.max(18,(gap-25)*2.35),gap-31.95);
   closing=gap-metres<=32;
   if(gap<82000)Terrain.prefetch(dest.lat,dest.lon);
  }
  let q=loc,w=depthInfo,travel=0,turn=0;
  const local=Terrain.point(loc.lat,loc.lon);
  const n=Math.ceil(metres/(!['world','base'].includes(local.key)?15:140));
  for(let i=0;i<n;i++){
   let v=Nav.step(q,course+turn,metres/n),sample=Nav.water(v,site);
   if(sample.bottom<2.8)break;
   // Parallel transport the heading along a great circle, including at the pole.
   if(Math.abs(q.lat)>60||Math.abs(v.lon-q.lon)>90){
    const b=Nav.course(v,q)+PI;
    turn+=Math.atan2(Math.sin(b-course-turn),Math.cos(b-course-turn));
   }
   q=v;w=sample;travel+=metres/n;
  }
  let scale=hist?1:Math.min(1,(level===2?17:12)/speed);
  let dx=Math.sin(angle)*travel*scale,dz=-Math.cos(angle)*travel*scale;
  if(hist&&(loc.z+dz< -7.8||Math.hypot(loc.x+dx,loc.z+dz)>27)){travel=0;}
  run.coast=travel<metres*.99;
  if(!run.coast&&closing&&!run.via){finish(dest);return}
  if(run.coast&&run.approaching){stop();run.speed=0;}
  if(travel){
   if(!local.fallback)lastSafe={lat:loc.lat,lon:loc.lon};
   loc.lat=q.lat;loc.lon=q.lon;loc.heading+=turn;loc.x+=dx;loc.z+=dz;depthInfo=w;
   swimMetres=travel;lastMove+=Math.hypot(dx,dz);
   if(!hist&&w.point&&w.point.id!==site?.id){site=Nav.byId(w.point.id);loc.site=site.id;loc.focus='';visit();refresh=true;lastMove=26;updateObjects(true);ui.arrival?.();}
   if(!hist&&!w.point&&(!site||Nav.dist(q,site)>17500||['lake','river'].includes(site.area))){
    const p=run.approaching?null:Nav.nearest(q,17500);
    if(p!==site){site=p;loc.site=site?.id||'';loc.x=loc.z=0;loc.focus=site?.focus||'';visit();refresh=true;lastMove=26;updateObjects(true);ui.arrival?.();}
   }
   if(!hist&&level>0){let ahead=Nav.step(loc,course,speed*.9);Terrain.prefetch(ahead.lat,ahead.lon);}
  }
 }
 if(up)loc.depth-=up*dt*(hist?1.6:state.comfort?6:[2.8,65,360][level]);
 loc.depth=C(loc.depth,hist?Math.max(1.3,site.depth-9):1.3,depthInfo.bottom-(hist?3:1.25));
 run.mps=dt?Math.hypot(swimMetres,loc.depth-previousDepth)/dt:0;
 updateObjects();
}
function projection(p){
 const v=p.clone().project(camera);
 return {x:(v.x+1)*innerWidth*.5,y:(1-v.y)*innerHeight*.5,visible:v.z>0&&v.z<1&&Math.abs(v.x)<.99&&Math.abs(v.y)<.98};
}
function renderFrame(dt){
 const intro=!run.playing,fast=run.fast;
 let x=loc.x,z=loc.z,bed=bedLevel(),yaw=loc.heading;
 let ox=x-Math.round(x/56)*56,oz=z-Math.round(z/56)*56;
 const history=!!site?.story;
 const zoom=run.photo?run.photoZoom:1;
 if(camera.zoom!==zoom){camera.zoom=zoom;camera.updateProjectionMatrix();}
 let d=(intro?4.8:state.distance)*Math.max(1,Math.min(1.55,1.35/camera.aspect));
 const offset=intro&&!history&&innerWidth>670?1.45:0;
 let tilt=loc.tilt,th=tilt-(history?.306:.115);
 let h=Math.max(1.12-bed,(history?3.02:1.84)*d/5.5-d*Math.sin(tilt)),r=d*Math.cos(tilt);
 camera.position.set(-Math.sin(yaw)*r-Math.cos(yaw)*offset,h,Math.cos(yaw)*r-Math.sin(yaw)*offset);
 if(history)camera.position.z=Math.max(camera.position.z,-8.03-z);
 camera.rotation.order='YXZ';camera.rotation.set(th,-yaw,0);camera.updateMatrixWorld();
 robot.scale.setScalar(history?.58:intro?1:site?.feature&&!site.natural?.47:theme&&theme!=='channel'&&theme!=='kerama'?.63:.82);
 robot.position.set(0,history?-.34:intro?.14:site?.feature&&!site.natural?-.67:theme&&theme!=='channel'&&theme!=='kerama'?-.37:0,0);
 // Keep Puka above the centre controls, including when inspecting a deep trench.
 if(!intro&&!history&&!run.photo&&depthInfo.bottom>=9){
   const safeBottom=innerHeight-(innerWidth<=610?248:C(innerWidth*.027,16,50)+(innerHeight>770?171:152));
   const centre=projection(robot.position);
   const eyeMargin=.42*robot.scale.x*innerHeight/(2*d*Math.tan(camera.fov*Math.PI/360));
   const overlap=centre.y+eyeMargin-safeBottom;
   if(overlap>0)robot.position.y+=Math.min(d*.16,overlap*2*d*Math.tan(camera.fov*Math.PI/360)/innerHeight);
 }
 robot.rotation.order='YXZ';robot.rotation.set(-tilt*.52,-yaw+(intro?-.24:0),-.04+Math.sin(clock*.74)*.034);robot.userData.tick(clock,fast);
 robot.visible=!run.photo;
 // The compressed trench floor and its instruments belong to the last 60 m of a dive.
 const aboveTrench=site?.wonder==='hadal'&&depthInfo.bottom-loc.depth>60&&!state.reliefOnly;
 const near=Math.hypot(x,z)<39,shown=near&&!state.reliefOnly&&!aboveTrench;
 const style=aboveTrench?'midwater':!state.reliefOnly&&targets[0]?.f.bed?'tidepool':shown&&hull?.userData.updateLOD?'preserved':shown?(theme||(site?.feature&&!site.natural?(['deep','trench'].includes(mode)?'research':'facility'):'')):'';
 ocean.shift(ox,oz,loc,bed,mode,refresh,style);refresh=false;ocean.update(clock,loc,x,z,fast,camera,state.comfort);
 surface(clock,loc,state.reliefOnly||intro?'off':mode,state.comfort);
 garden.visible=!state.reliefOnly&&(!site?.feature||!!site.natural)&&(!style||style==='channel'||style==='kerama');
 if(showcase){showcase.visible=shown;showcase.position.set(-x,-bed,-z);if(shown){showcase.userData.updateLOD?.(camera,renderer);showcase.userData.tick(ocean.U.t.value,state.comfort);}}
 garden.position.set(-ox,-bed,-oz);
 if(exhibit){exhibit.position.set(base.x-x,base.y-(site?.feature?Math.min(bed,2.55):bed),base.z-z);exhibit.visible=shown;if(shown){exhibit.userData.updateLOD?.(camera,renderer);exhibit.userData.tick?.(clock,state.comfort);}}
 if(hull){hull.visible=!state.reliefOnly;hull.position.set(-x,-bed,-14-z);hull.rotation.y=-.21;hull.userData.updateLOD?.(camera,renderer);}
 if(smoke)smoke.visible=!state.reliefOnly;
 if(smoke)smoke.children.forEach((s,i)=>{
   let f=(clock*.124+i/20)%1;s.position.set(2.24-ox+f*Math.sin(f*6)+f,5.3-bed+f*9,-5-oz);
   s.scale.setScalar(1+5*f);s.material.opacity=.63*(1-f);
 });
 gem.visible=!!site?.num&&!state.collected.includes(site.id)&&!intro&&!run.photo;
 if(gem.visible){
   const side=theme&&!['channel','kerama'].includes(theme);
   const goal=Nav.step(site,side?1.44:0,10);
   let b=Nav.course(loc,goal),m=Nav.dist(loc,goal);
   const y=C(loc.depth-Nav.spawn(site).depth,-20,20);
   gem.position.set(Math.sin(b)*m,y+.22*Math.sin(clock*1.34),-Math.cos(b)*m);
   gem.userData.tick(clock);
   if(m>41||state.reliefOnly)gem.visible=false;
   if(m<2.35&&Math.abs(y)<2.6&&!run.photo){
    state.collected.push(site.id);gem.visible=false;save();ui.found?.(site);
   }
 }
 for(let o of targets){
   let a=clock-o.from,i=o.i;
   let phase=.22*Math.sin(a*.34+i),drift=(i?2.4:.72)*Math.sin(a*(i?.21:.27));
   let tx=o.x+drift+(intro&&i===1?2.55:0),tz=o.z+Math.cos(a*.26+i)*.62;
   let localX=tx*Math.cos(o.angle)+tz*Math.sin(-o.angle),localZ=tz*Math.cos(o.angle)+tx*Math.sin(o.angle);
   let mesh=o.mesh;mesh.position.set(localX+o.ox-x,o.y+.26*Math.sin(a*.46+i),localZ+o.oz-z);
   mesh.rotation.order='YXZ';mesh.rotation.set(-.23+i*.05,-o.angle+(i%2?-.34:PI+.38)+phase,.05*Math.sin(a*.64));
   if(o.f.bed){
    mesh.position.set(o.x*Math.cos(o.angle)-o.z*Math.sin(o.angle)+o.ox-x,-bed,o.z*Math.cos(o.angle)+o.x*Math.sin(o.angle)+o.oz-z);
    mesh.rotation.set(0,-o.angle+PI+.38,0);
   }
   mesh.userData.updateLOD?.(camera,renderer);mesh.userData.tick?.(clock);
   o.screen=projection(o.f.bed?mesh.position.clone().add(new T.Vector3(0,o.size*.42,0)):mesh.position);o.range=mesh.position.length();
   o.visible=o.screen.visible&&o.range<23;
 }
 const primary=targets[0];
 if(primary&&loc.focus===primary.f.id&&primary.range<18){
   const p=primary.mesh.position;
   ocean.U.sightLine.value.set(p.x,p.y,p.z,C(primary.size*.46,.98,2.4));
 }else ocean.U.sightLine.value.w=0;
 renderer.render(scene,camera);
 if(!intro&&!run.panel&&!run.photo)ui.frame?.(dt);
}
function snap(){
 renderFrame(0);let c=document.createElement('canvas'),s=renderer.domElement;
 c.width=Math.min(1920,s.width);c.height=Math.round(s.height*c.width/s.width);
 c.getContext('2d').drawImage(s,0,0,c.width,c.height);
 return c.toDataURL('image/jpeg',.92);
}
function animate(t){
 const dt=Math.min(.08,Math.max(0,(t-lastT)*.001));lastT=t;
 if(!run.panel&&!document.hidden){
  updateTerrain();clock+=dt;
  if(run.playing)advance(dt);
  renderFrame(dt);
  if(run.playing&&t-lastSave>2000){save();lastSave=t;}
 }
 requestAnimationFrame(animate);
}
window.Game=run;
resize();window.addEventListener('resize',resize);
warp(state.pos||Atlas.places[0],null,false);window.addEventListener('pagehide',save);window.addEventListener('blur',()=>{stop();save();});
requestAnimationFrame(animate);
})();
