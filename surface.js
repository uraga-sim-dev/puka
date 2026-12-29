// Georeferenced traffic in Japan, fictional launch elsewhere. MIT.
// The boat's origin is the waterline. Its +X axis points towards the bow.
(()=>{
'use strict';
const T=THREE,PI=Math.PI;
const smooth=(a,b,v)=>{v=Math.max(0,Math.min(1,(v-a)/(b-a)));return v*v*(3-2*v)};
const {parts}=MarineModels;
function vessel(){
 const fixed=parts(),rotor=parts(),group=new T.Group();
 group.name='Research launch · submerged hull';
 // Transom to stem: longitudinal station, half beam, local draught.
 const frames=[[-4,1.12,.49],[-3.6,1.22,.56],[-2.45,1.36,.75],[-1.4,1.46,.95],
  [0,1.48,1.07],[1.1,1.39,1.07],[2.1,1.15,1.01],[3,.77,.89],[3.65,.43,.68],
  [4.06,.21,.45],[4.32,.065,.22],[4.45,.009,.02]];
 const chine=[[1,0],[.997,.11],[.992,.18],[.976,.32],[.94,.52],[.85,.68],[.69,.79],[.29,.92],[0,1]];
 const paint=[0x153848,0xffdda1,0x1d4351,0xc84b36,0xbe493a,0xab4236,0x9a392b,0x722e26];
 const point=([x,w,h],[r,d],s)=>[x,-h*d,w*r*s];
 for(const s of [-1,1]){
  for(let j=0;j<chine.length-1;j++){
   const g=new T.BufferGeometry(),xyz=[],tri=[];
   for(const f of frames){
    let i=xyz.length/3;
    xyz.push(...point(f,chine[j],s),...point(f,chine[j+1],s));
    if(i)tri.push(i-2,i,i+1,i+1,i-1,i-2);
   }
   g.setAttribute('position',new T.Float32BufferAttribute(xyz,3));
   g.setIndex(tri);g.computeVertexNormals();fixed.add(g,paint[j]);
  }
  const transom=[];
  for(let j=0;j<chine.length-1;j++)
    transom.push(-4,0,0,...point(frames[0],chine[j],s),...point(frames[0],chine[j+1],s));
  const g=new T.BufferGeometry();
  g.setAttribute('position',new T.Float32BufferAttribute(transom,3));g.computeVertexNormals();
  fixed.add(g,0x943f34);
  // Bilge keels follow the hull rather than floating off the flanks.
  const line=frames.slice(1,9).map(f=>new T.Vector3(...point(f,chine[6],s)));
  fixed.add(new T.TubeGeometry(new T.CatmullRomCurve3(line),32,.037,5),0x3b4143);
  for(let i=0;i<4;i++)fixed.add(new T.BoxGeometry(.065,.042,.28),0x182e36,.03+i*.113,-.934,.55*s,-s*.22);
 }
 const bronze=0xd89948,steel=0x45636a;
 const ellipse=(set,col,x,y,z,a,b,c)=>set.add(new T.SphereGeometry(1,16,9).scale(a,b,c),col,x,y,z);
 fixed.add(new T.BoxGeometry(2.8,.094,.097),0x583732,.40,-1.049,0);
 // Keel-mounted survey transducer and its fairing.
 ellipse(fixed,steel,1.64,-1.037,0,.64,.205,.29);
 ellipse(fixed,0x203239,1.59,-1.142,0,.39,.146,.246);
 fixed.add(new T.CylinderGeometry(.15,.15,.036,18),0xacc9bd,1.59,-1.279,0);
 // Shaft log, cutlass bearing, rudder stock and a swept control surface.
 fixed.add(new T.CylinderGeometry(.06,.117,1.82,12),steel,-2.48,-.967,0,0,0,PI/2-.088);
 fixed.add(new T.BoxGeometry(.12,.38,.104),steel,-3.08,-.813,0,0,0,.34);
 ellipse(fixed,bronze,-3.11,-1.016,0,.17,.104,.104);
 fixed.add(new T.CylinderGeometry(.07,.07,.42,10),steel,-3.805,-.604,0);
 const foil=new T.Shape();
 foil.moveTo(-3.72,-.654);foil.lineTo(-4.14,-.654);foil.lineTo(-4.31,-1.42);
 foil.lineTo(-3.81,-1.42);foil.closePath();
 fixed.add(new T.ExtrudeGeometry(foil,{depth:.053,bevelThickness:.016,bevelSize:.015,bevelSegments:2}),0x842f21,0,0,-.026);
 ellipse(rotor,bronze,0,0,0,.22,.115,.115);
 // Three cupped, pitched blades. Rotation is about the shaft, not screen space.
 for(let j=0;j<3;j++){
  const pts=[],idx=[],a=2*PI*j/3;
  for(let i=0;i<=12;i++){
   const u=i/12,r=.055+.40*u,f=Math.sqrt(1-(2*u-1)**2)*(.08+.079*u);
   for(let k=0;k<4;k++){
    const v=k/1.5-1,l=f*v+.09*u*u;
    pts.push(f*v*(.75-.45*u)+f*(1-v*v)*.14,r*Math.cos(a)-l*Math.sin(a),r*Math.sin(a)+l*Math.cos(a));
    const p=pts.length/3-1;
    if(i&&k)idx.push(p-5,p-1,p,p-5,p,p-4);
   }
  }
  const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(pts,3));
  g.setIndex(idx);g.computeVertexNormals();rotor.add(g,0xffbd5f);
 }
 const hull=fixed.mesh('Keel and sonar dome'),prop=rotor.mesh('Bronze screw');
 prop.position.set(-3.434,-1.05,0);group.add(hull,prop);
 return {group,hull,prop};
}
// Alpha-only penumbras lie on the water plane. No aircraft geometry is created.
function shadow(plane){
 const ink=document.createElement('canvas'),blur=document.createElement('canvas');
 ink.width=blur.width=512;ink.height=blur.height=512;
 const pen=ink.getContext('2d'),soft=blur.getContext('2d');
 pen.translate(256,256);
 if(plane){
  for(const s of [-1,1]){
   pen.save();pen.scale(1,s);
   pen.beginPath();pen.moveTo(204,0);pen.bezierCurveTo(198,18,163,20,134,20);
   for(const [x,y] of [[72,20],[-18,187],[-42,195],[-14,20],[-125,15],[-180,75],
     [-200,76],[-169,10],[-198,0]])pen.lineTo(x,y);
   pen.closePath();pen.fill();
   pen.beginPath();pen.roundRect(16,68,57,19,6);pen.fill();
   pen.restore();
  }
 }else{
  pen.beginPath();pen.moveTo(-191,-100);pen.bezierCurveTo(65,-152,193,-56,213,0);
  pen.bezierCurveTo(193,56,65,152,-191,100);pen.closePath();pen.fill();
 }
 soft.filter='blur('+(plane?4.5:14)+'px)';soft.drawImage(ink,0,0);
 const map=new T.CanvasTexture(blur);
 const mat=new T.ShaderMaterial({transparent:true,depthWrite:false,
   uniforms:{tex:{value:map},t:{value:0},strength:{value:0}},
   vertexShader:'varying vec2 st;void main(){st=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
   fragmentShader:`varying vec2 st;uniform sampler2D tex;uniform float t,strength;
   void main(){
    vec2 p=st+.004*vec2(sin(57.*st.y+t),cos(52.*st.x-t))+.003*sin(97.*st+vec2(t,-t));
    float a=texture2D(tex,p).a*strength*(.95+.05*sin(131.*p.y+2.*t));
    gl_FragColor=vec4(.016,.119,.175,a);
   }`});
 const o=new T.Mesh(new T.PlaneGeometry(plane?6.02:12.2,plane?6.02:6.8).rotateX(PI/2),mat);
 o.name=plane?'Aircraft penumbra on water':'Boat penumbra on water';o.renderOrder=-3;
 return o;
}
function wash(){
 const g=new T.BufferGeometry(),p=new Float32Array(147*3);
 let seed=7347;
 for(let i=0;i<p.length;i++)p[i]=(seed=(Math.imul(seed,1664525)+1013904223)>>>0)/4294967296;
 g.setAttribute('position',new T.BufferAttribute(p,3));
 const m=new T.ShaderMaterial({transparent:true,depthWrite:false,uniforms:{t:{value:0},strength:{value:0}},
  vertexShader:`uniform float t,strength;varying float alpha;void main(){
    float f=fract(position.x+t*(.29+position.z*.11)),a=position.y*123.+f*9.;
    vec3 q=vec3(-3.48-4.7*f,-.98*(1.-f)-.115+.10*cos(a)+.24*(position.z-.5)*(1.-f),(.24+f*.62)*sin(a*1.43));
    vec4 v=modelViewMatrix*vec4(q,1.);
    gl_Position=projectionMatrix*v;
    gl_PointSize=clamp((26.+77.*position.y)/max(.5,-v.z),1.5,13.);
    alpha=strength*smoothstep(0.,.12,f)*(1.-smoothstep(.46,1.,f));
  }`,
  fragmentShader:`varying float alpha;void main(){
    vec2 p=gl_PointCoord-.5;float d=length(p);
    float ring=smoothstep(.14,.37,d)*(1.-smoothstep(.35,.49,d));
    float gleam=1.-smoothstep(.025,.16,length(p+vec2(.13,.17)));
    gl_FragColor=vec4(.81,.98,1.,alpha*(.69*ring+.86*gleam));
  }`});
 const o=new T.Points(g,m);o.name='Screw wash';o.frustumCulled=false;return o;
}
function launch(scene){
 const root=new T.Group();root.name='Surface life';root.visible=false;scene.add(root);
 let boat,shade,wing,spray,site='',origin=0,ox=0,oz=0,cycle=0,time=0;
 function init(){
  boat=vessel();shade=shadow(false);wing=shadow(true);spray=wash();
  root.add(boat.group,wing);boat.group.add(shade,spray);
  shade.position.set(-.17,0,.14);wing.rotation.y=PI-.36;
 }
 function effect(o,a){
  o.visible=a>.002;
  o.material.uniforms.strength.value=a;o.material.uniforms.t.value=time;
 }
 return function update(t,loc,mode,comfort){
  const ok=mode==='med'||mode==='kelp'&&loc.site==='monterey';
  if(!ok||loc.depth>=18){root.visible=false;site='';return;}
  if(!boat)init();
  const key=mode+'/'+loc.site;
  if(site!==key){site=key;origin=t;time=0;cycle=-1;}
  time+=Math.max(0,t-origin);origin=t;
  const period=Math.floor((time+20)/47);
  if(cycle!==period){cycle=period;ox=loc.x||0;oz=loc.z||0;}
  const s=time-period*47-3.4;
  const strength=(1-smooth(12,18,loc.depth))*(1-smooth(15,19,Math.abs(s)));
  root.visible=strength>.001;
  if(!root.visible)return;
  const ceiling=loc.depth;
  root.position.set(ox-(loc.x||0),ceiling-.025,oz-(loc.z||0));
  const g=boat.group,course=.62,travel=.79*s;
  g.rotation.y=course;
  g.position.set(-2.25+Math.cos(course)*travel,0,-5.21-Math.sin(course)*travel);
  const range=Math.hypot(root.position.x+g.position.x,root.position.z+g.position.z);
  const alpha=strength*(1-smooth(13,23,range))*smooth(1.35,3.3,loc.depth+range*.55);
  g.visible=alpha>.001;
  for(const mesh of [boat.hull,boat.prop]){
   const m=mesh.material;
   if(m.transparent!==(alpha<.998)){m.transparent=alpha<.998;m.needsUpdate=true;}
   m.opacity=alpha;
  }
  boat.prop.rotation.x=-time*6.12;
  effect(shade,alpha*.49);effect(spray,alpha*(comfort?.64:.93));
  wing.position.set(4.32-1.87*s,.01,-4.45-.70*s);
  effect(wing,.53*strength*(1-smooth(5.6,8.3,Math.abs(s))));
 };
}
// The geography is in metres. The decorative seabed is usually compressed,
// but under a mooring it must meet the actual foot of the chain.
function create(scene,U){
 const local=launch(scene),objects=new Map();
 const root=new T.Group();root.name='Ships and navigation marks';scene.add(root);
 let near=0,closest=null;
 function drop(entry,mesh){
  root.remove(mesh);
  mesh.traverse(o=>{
   if(o.isInstancedMesh)o.dispose();
   o.geometry?.dispose();o.material?.dispose();
  });
  objects.delete(entry);
 }
 function prepare(loc,bed,mode,bottom){
  const region=mode!=='off'&&mode!=='wreck'&&SurfaceTraffic.regionAt(loc);
  const visible=new Set();
  near=0;closest=null;
  let nearestGap=Infinity;
  if(region)for(const entry of SurfaceTraffic.inArea(region)){
   const ship=entry.type==='ship',limit=(entry.length||0)/2+68;
   if(Math.abs(entry.lat-loc.lat)>limit/110000||Math.abs(((entry.lon-loc.lon+540)%360)-180)*Math.cos(loc.lat*PI/180)>limit/110000)continue;
   const range=Nav.dist(loc,entry);
   if(range>limit||ship&&loc.depth>entry.draft+56)continue;
   const bearing=Nav.course(loc,entry)-(Nav.byId(loc.site)?.frameNorth||0);
   const course=(entry.heading||0)-(Nav.byId(loc.site)?.frameNorth||0);
   const along=range*Math.cos(bearing-course);
   const across=range*Math.sin(bearing-course);
   const gap=Math.hypot(Math.max(0,Math.abs(along)-(entry.length||0)/2),Math.max(0,Math.abs(across)-(entry.beam||0)/2));
   if(gap>64)continue;
   const height=ship?0:Nav.water(entry).bottom;
   if(!ship&&(height<2.9||height>300))continue;
   let obj=objects.get(entry);
   if(obj&&!ship&&obj.userData.height!==height){drop(entry,obj);obj=null}
   if(!obj){
    obj=ship?MarineModels.vessel(entry,U):MarineModels.aid(entry,height,U);
    obj.userData.height=height;
    objects.set(entry,obj);root.add(obj);
   }
   visible.add(entry);
   obj.rotation.y=PI/2-course;
   obj.position.set(range*Math.sin(bearing),loc.depth,-range*Math.cos(bearing));
   // Under a ship, let the viewer pass below it without a collision or a
   // sudden wall of red if the float rises into the illustrated hull.
   obj.visible=!ship||loc.depth>entry.draft+.25||Math.abs(across)>entry.beam*.51||Math.abs(along)>entry.length*.51;
   if(gap<nearestGap){nearestGap=gap;closest=entry}
   // A side view of a large bow needs more room than a buoy or a tug.
   const room=ship?entry.beam*.30:0;
   near=Math.max(near,1-smooth(13+room,40+room,gap));
  }
  for(const [entry,mesh] of objects)if(!visible.has(entry))drop(entry,mesh);
  return bed+(Math.min(90,bottom-loc.depth)-bed)*near;
 }
 function update(t,loc,mode,comfort,camera){
  local(t,loc,mode,comfort);
  for(const [entry,obj] of objects){
   if(entry.type==='ship'){
    obj.userData.tick(comfort?t*.62:t);
    if(obj.visible&&loc.depth-camera.position.y<entry.draft){
     const cam=obj.worldToLocal(camera.position.clone());
     obj.visible=Math.abs(cam.x)>.501*entry.length||Math.abs(cam.z)>.51*entry.beam;
    }
   }
  }
 }
 return {prepare,update,get close(){return near>.86},get near(){return near},get closest(){return closest}};
}
window.SurfaceLife={create};
})();
