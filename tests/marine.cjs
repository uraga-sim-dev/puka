// Run with node tests/marine.cjs. All reports here are synthetic.
'use strict';
const assert=require('node:assert/strict');
const fs=require('node:fs');
global.window=global;
global.THREE=require('../vendor/three.min.js');
global.Inland={list:[],water:()=>null};
global.Fauna=global.HistorySea={list:[]};
global.Geo={elevation:()=>-60};
for(const f of ['atlas','navigation','units','data/fleet','data/sea-areas','surface-traffic','marine-models','surface'])require('../'+f+'.js');

const T=THREE,S=SurfaceTraffic,now=Date.now(),U={t:{value:0},waterTex:{value:null}};
const {ships,marks}=UragaFleet;
function inspected(root){
 root.traverse(o=>{
  if(!o.geometry)return;
  for(const a of Object.values(o.geometry.attributes))assert(a.array.every(Number.isFinite),root.name);
  if(o.isInstancedMesh)assert(o.instanceMatrix.array.every(Number.isFinite));
 });
}
assert.equal(Object.keys(ships).length,27);
const scene=new T.Scene(),viewer=SurfaceLife.create(scene,U),camera=new T.PerspectiveCamera();
const group=scene.getObjectByName('Ships and navigation marks');
function visit(area,entry,part){
 S.choose(area,entry);
 const q=S.position(entry,part);
 assert.equal(S.regionAt(q),area);
 assert(Nav.byId(q.site));
 const bed=viewer.prepare(q,3,area,60);
 assert.equal(bed,60-q.depth);
 viewer.update(1,q,area,false,camera);
 assert(viewer.close);
 assert.equal(group.children.length,1);
 const obj=group.children[0];
 assert(obj.visible,entry.model||entry.en);
 const gap=Nav.dist(q,entry);
 assert(Math.abs(Math.hypot(obj.position.x,obj.position.z)-gap)<1e-6);
 return obj;
}
for(const [id,spec] of Object.entries(ships)){
 assert(fs.existsSync(__dirname+'/../data/vessels/'+id+'.webp'),id);
 const entry=S.sample('uraga',id);
 const m=visit('uraga',entry,'stern');
 inspected(m);
 const rotors=m.children.filter(c=>c.userData.blades);
 assert.deepEqual(rotors.map(p=>p.userData.blades),spec.blades);
 if(rotors.length===2){
  const tandem=['pod','crp'].includes(spec.drive);
  assert.equal(rotors[0].position.z===rotors[1].position.z,tandem);
  assert(rotors[0].rotation.x*rotors[1].rotation.x<0);
 }
 const p=m.position.clone();
 m.userData.tick(2);
 assert.deepEqual(m.position,p);
 assert.equal(visit('uraga',entry,'bow'),m);
 assert.equal(m.name,spec.en);
}
assert.deepEqual(ships.shirahama.blades,[4,4]);
assert.equal(ships.coastal499.drive,'crp');
assert.equal(ships.jetfoil.blades.length,0);
assert.equal(marks.uraga.length,21);
assert.equal(marks.okinawa.length,4);
for(const [area,list] of Object.entries(marks)){
 for(const entry of list){
  const a=visit(area,entry,'top');
  inspected(a);
  const b=visit(area,entry,'anchor');
  assert.equal(a,b);
  const links=a.getObjectByName('Mooring chain');
  assert.equal(!!links,entry.type==='buoy');
  if(links){
   const temp=new T.Matrix4(),y=i=>{links.getMatrixAt(i,temp);return temp.elements[13]};
   assert(Math.abs(y(0)+1.71)<.15);
   assert(Math.abs(y(links.count-1)+60-1.112)<.15);
  }
 }
}
viewer.prepare(Nav.byId('hawaii'),3,'off',60);
assert.equal(group.children.length,0);

for(const key of S.regions){
  const area=SeaAreas.boxes[key];
  assert(area.length===4&&area[0]<area[2]&&area[1]<area[3]);
  for(const model of Object.keys(ships)){
    const ship=S.sample(key,model);
    for(const side of ['bow','stern']){
      const q=S.position(ship,side);
      assert.equal(S.regionAt(q),key);
      assert(Number.isFinite(q.depth)&&Nav.byId(q.site));
    }
  }
  for(const mark of S.catalog[key]){
    assert.equal(S.regionAt(mark),key);
    if(marks[key])continue;
    const m=visit(key,mark,'top');
    assert.equal(visit(key,mark,'anchor'),m);
    assert.equal(!!m.getObjectByName('Mooring chain'),mark.type==='buoy');
  }
}
assert.equal(S.regions.length,53);
assert.equal(Object.values(S.catalog).flat().length,87);
const report=(id,kind,type,xy=[139.75,35.22],delta=0,other={})=>({
 type:'Feature',id,geometry:{type:'Point',coordinates:xy},
 properties:{source:'aishub',seen:new Date(now+delta).toISOString(),kind,type,...other}
});
const data={type:'FeatureCollection',features:[
 report(431000001,'vessel',70,undefined,-2000),
 report(431000001,'vessel',60,undefined,0,{name:'SHIRAHAMAMARU',heading:90,length:79,beam:16,draught:3.2,to_bow:60,to_stern:19}),
 report(431000001,'vessel',80,undefined,-5000),
 report(431000002,'vessel',70,undefined,-1800001),
 report(431000003,'vessel',70,undefined,120000),
 report(431000004,'vessel',70,[60,23]),
 report(431000005,'vessel',70,undefined,0,{source:'unknown'}),
 report(431000006,'vessel',35),
 report(431000007,'vessel',70,undefined,0,{military:true}),
 report(431000008,'vessel',70,[127.5,26.15],0,{length:75,beam:12,heading:511,cog:170}),
 report(994310001,'aton',29,[139.777,35.212],0,{name:'URAGA-CENTER-NO1LB'}),
 report(994310002,'aton',29,undefined,0,{name:'V/TOKYOWAN-NO2'}),
 report(994310003,'aton',29,undefined,0,{virtual_aid:true}),
 report(994310004,'aton',13,[127.55,26.15]),
 report(994310005,'aton',23,[127.82512,26.22])
]};
const result=S.parse(data,now);
assert.equal(result.uraga.length,22);
assert.equal(result.okinawa.length,6);
assert.equal(result.uraga[0].lat,35.212);
assert.equal(marks.uraga[0].lat,35.21194444);
assert.equal(result.okinawa[0].lon,127.82512);
assert.equal(result.okinawa.at(-1).type,'beacon');
const ship=result.uraga.at(-1);
assert.equal(ship.model,'shirahama');
assert.equal(ship.heading,Math.PI/2);
assert.equal(S.inspection('uraga',ship,'stern').visible,ship);
Geo.elevation=()=>-2;
const shallow=S.inspection('uraga',ship,'stern');
assert(shallow.visible.sample);
assert.equal(shallow.visible.model,ship.model);
assert.notEqual(shallow.visible.lat,ship.lat);
Geo.elevation=()=>-60;
assert(Math.abs(Nav.dist(ship,{lat:35.22,lon:139.75})-20.5)<.001);
assert.equal(result.okinawa[4].model,'coastal499');
assert(Math.abs(result.okinawa[4].heading-170*Nav.rad)<1e-7);
assert.equal(Units.speed(4.1),'4.1 m/s');
assert.equal(Units.text('18 km/h'),'5 m/s');
assert.equal(Units.text('5 m/s'),'5 m/s');

(async()=>{
 let queries=0;
 global.fetch=async url=>{
  queries++;
  assert.equal(new URL(url).searchParams.getAll('bbox').length,S.regions.length);
  return {ok:true,json:async()=>data};
 };
 await S.depart(false);
 assert.equal(queries,0);
 await S.depart(true);
 assert.equal(queries,1);
 assert.equal(S.status,'ready');
 assert.equal(S.inArea('uraga').filter(e=>e.seen&&e.type==='ship').length,1);
 assert(!S.inArea('uraga').some(e=>e.sample));
 global.fetch=async()=>{throw Error('Offline')};
 await S.depart();
 assert.equal(S.status,'offline');
 for(const area of ['uraga','okinawa']){
  assert.equal(S.inArea(area).filter(e=>e.sample).length,1);
  assert(!S.inArea(area).some(e=>e.seen));
 }
 console.log('OK: 27 vessels in 53 regions, 87 marks, 3036 destinations, AIS filtering, coordinates, fallback and units.');
})().catch(e=>{console.error(e);process.exitCode=1});
