// Local submarine scenery. The measured depth grid still defines swimming,
// camera clearance, the survey view and the terrain surface. These decorative
// objects, including the research instruments and fishing boat, are illustrative.
window.Seascape=(()=>{
'use strict';
const T=THREE, regions=['','uraga','okinawa','mariana'];
const region=site=>Math.max(0,regions.indexOf(site?.id));
const vertex=`
uniform vec2 slide;
uniform float t;
varying vec3 wp,rgb,N;
varying float farEdge;
void main(){
 vec3 v=position;
 #ifdef TINY
   float rangeToFoot=distance((modelMatrix*instanceMatrix[3]).xyz,cameraPosition);
   v*=1.-smoothstep(.66*RANGE,RANGE,rangeToFoot);
 #endif
 #ifdef KELP
   float wave=sin(1.48*t+instanceMatrix[3].x*.7+v.y*.94);
   v.x+=.047*wave*max(v.y-.8,0.);
 #endif
 vec4 p=instanceMatrix*vec4(v,1.);
 wp=(modelMatrix*p).xyz;
 mat3 m=mat3(instanceMatrix);
 vec3 n=normal/vec3(dot(m[0],m[0]),dot(m[1],m[1]),dot(m[2],m[2]));
 N=normalize(m*n);
 rgb=color*instanceColor;
 #ifdef TINY
   farEdge=1.;
 #else
   farEdge=1.-smoothstep(.69*RANGE,RANGE,distance(cameraPosition,wp));
 #endif
 gl_Position=projectionMatrix*viewMatrix*vec4(wp,1.);
}`;
const fragment=`
#define world wp
${Ocean.waterColumn}
uniform float diveDepth;
uniform vec4 sightLine;
varying vec3 rgb,N;
varying float farEdge;
void main(){
 vec3 view=wp-cameraPosition;
 float d=length(view);
 if(d<.22||farEdge<.001)discard;
 // Clear an aperture between the eye and the float when exploring a crevice.
 float along=clamp(dot(view,-cameraPosition)/max(dot(cameraPosition,cameraPosition),.001),0.,1.);
 float clear=length(view+cameraPosition*along);
 if(clear<.94)discard;
 #ifdef ROCK
   // Leave enough room to see the next opening even in a very narrow cleft.
   if(d<2.1||clear<1.68)discard;
 #endif
 if(sightLine.w>0.){
    vec3 line=sightLine.xyz-cameraPosition;
    float a=clamp(dot(view,line)/dot(line,line),0.,1.);
    if(length(view-a*line)<min(.94,sightLine.w))discard;
 }
 vec3 ray=view/d;
 vec3 norm=normalize(N);
 if(dot(norm,view)>0.)norm=-norm;
 float up=norm.y;
 vec3 sun=normalize(vec3(.53,.88,.37));
 float diffuse=max(0.,dot(norm,sun));
 float back=max(0.,dot(norm,vec3(-.26,.73,-.62)));
 vec3 p=vec3(wp.x+slide.x,wp.y-diveDepth,wp.z+slide.y);
 vec2 st=p.xz+p.y*vec2(.41,.63);
 vec2 a=st*.066;
 vec4 sample1=texture2D(waterTex,st*.042);
 vec4 sample2=texture2D(waterTex,st*.177);
 float patina=(.69+.4*sample1.g+.25*sample2.g);
 float ripples=texture2D(waterTex,a+.024*sin(18.*a.yx+t*.93)+.009*t).r+
               texture2D(waterTex,a.yx*1.54-.017*t).r*.61;
 float rim=pow(clamp(1.+dot(norm,ray),0.,1.),3.);
 vec3 c=rgb*patina*(vec3(.24,.35,.43)+.21*up+vec3(.95,.85,.72)*diffuse+.29*back);
 c+=.065*rim*vec3(.35,.91,1.)*(.68+.32*up);
 float caustic=ripples*(.32+.68*max(up,0.))*(1.-deep)*(1.-smoothstep(18.,78.,d));
 c+=caustic*(vec3(.09,.29,.21)+c*.56)*(1.-passage*.94);
 if(deep>.5){
  float beam=1.-smoothstep(9.,77.,d);
  c=c*mix(vec3(.65,.87,1.08),vec3(1.46,1.45,1.4),beam);
  c+=vec3(.021,.047,.061)*(.57+.43*beam)*(.78+.42*up)+rim*vec3(.01,.04,.07);
 }
 vec3 col=linearToOutputTexel(vec4(max(c,vec3(0.)),1.)).rgb;
 vec3 tint=mix(abyss,sea,smoothstep(-.57,.08,ray.y));
 if(d>55.)tint=mix(tint,column(),smoothstep(55.,445.,d/(1.+passage*6.)));
 float trans=exp(-.009*d-.000044*d*d);
 #ifdef RIDGE
   trans=exp(-.0045*d-.000012*d*d)*(1.-smoothstep(236.,445.,d))*(.91+.09*passage);
 #endif
 gl_FragColor=vec4(mix(tint,col,trans*farEdge),1.);
}`;
// A continuous low ridge, sculpted along its length. Its edges dip below
// the depth grid so that the silhouette merges smoothly with the seafloor.
function headland(kind){
 const xyz=[],rgb=[],paint=new T.Color(),deep=kind===3,reef=kind===2;
 const dark=new T.Color(deep?0x203b5b:reef?0x336660:0x214857);
 const cap=new T.Color(deep?0x99b6ce:reef?0xf5c596:0x77a09e);
 function tri(a,b,c,brightness){
  for(const p of [a,b,c]){
   xyz.push(...p);
   paint.lerpColors(dark,cap,Nav.clamp((p[1]+5)/30,0,1));
   rgb.push(paint.r*brightness,paint.g*brightness,paint.b*brightness);
  }
 }
 let prev;
 const cross=deep?[0,.26,.71,.94,1,.81,.48,.17,0]:
   reef?[0,.42,.83,.96,.94,1,.86,.58,0]:[0,.15,.38,.61,.8,1,.86,.43,0];
 for(let i=0;i<=16;i++){
  const x=(i-8)*4.4,u=i/16,line=[];
  const bend=8*Math.sin(x*.11)+3*Math.cos(.26*x+kind);
  const crest=(deep?27:reef?17:21)*(1+.17*Math.sin(x*.21+kind)+.22*Math.cos(x*.13));
  const tail=Math.pow(Math.sin(Math.PI*u),.64);
  for(let j=0;j<=8;j++){
   const z=(j-4)*(deep?8:6.4),ripple=Math.sin(.43*x+j*.78+kind);
   const y=i===0||i===16||j===0||j===8?-36:tail*crest*cross[j]+ripple*1.38-4;
   line.push([x*2+2*ripple,y,z+bend+.12*x]);
  }
  if(prev)for(let j=0;j<8;j++){
   const k=.84+.09*Math.sin(i+j*1.9);
   tri(prev[j],line[j],line[j+1],k);tri(prev[j],line[j+1],prev[j+1],k+.08);
  }
  prev=line;
 }
 const g=new T.BufferGeometry();
 g.setAttribute('position',new T.Float32BufferAttribute(xyz,3));
 g.setAttribute('color',new T.Float32BufferAttribute(rgb,3));g.computeVertexNormals();
 return g;
}
// Deterministic miniature gravel fans, from palm-sized stones to dark reef rubble.
function stones(kind){
 const g=new T.DodecahedronGeometry(1,0),pos=g.attributes.position;
 const out=[],rgb=[],c=new T.Color();
 const colors=kind===2?[0xe2b980,0x988878,0x937854,0xe0dcb0]:kind===3?[0x3c4574,0x758aa6,0x8d7b8f,0x506384]:[0x225457,0x756f5c,0xa7a26a,0x386964];
 for(let j=0;j<6;j++){
  let radius=.83/(1+j*.44),x=j===0?0:Math.sin(j*2.4)*1.08,z=j===0?0:Math.cos(j*2.4)*.79;
  c.set(colors[j%4]);
  for(let i=0;i<pos.count;i++){
   const a=pos.getX(i),b=pos.getY(i),d=pos.getZ(i),k=.72+.48*b;
   out.push(x+a*radius+b*radius*.21,b*radius*(.41+.13*(j%3)),z+d*radius*.72);
   rgb.push(k*c.r,k*c.g,k*c.b);
  }
 }
 g.dispose();
 const geo=new T.BufferGeometry();
 geo.setAttribute('position',new T.Float32BufferAttribute(out,3));
 geo.setAttribute('color',new T.Float32BufferAttribute(rgb,3));geo.computeVertexNormals();
 return geo;
}
// Each stamp darkens the nearby sediment without a second scene render.
function shadowAtlas(U){
 const n=384,px=new Uint8Array(n*n),tex=new T.DataTexture(px,n,n,T.RedFormat);
 tex.magFilter=tex.minFilter=T.LinearFilter;U.shadeMap.value=tex;
 const origin=U.shadeOrigin.value;
 function stamp(x,z,a,b,yaw,strength){
  const u=2*(x-origin.x)+n/2-.5,v=2*(z-origin.y)+n/2-.5,r=Math.ceil(Math.max(a,b)*2);
  if(u+r<0||u-r>n||v+r<0||v-r>n)return;
  const sin=Math.sin(yaw),cos=Math.cos(yaw),A=.25/(a*a),B=.25/(b*b);
  for(let j=Math.max(0,Math.ceil(v-r));j<=Math.min(n-1,v+r);j++){
   const dz=j-v;
   for(let i=Math.max(0,Math.ceil(u-r));i<=Math.min(n-1,u+r);i++){
    const dx=i-u,s=dx*cos-dz*sin,t=dx*sin+dz*cos;
    const f=1-A*s*s-B*t*t;
    if(f>0)px[j*n+i]=Math.max(px[j*n+i],strength*f*f);
   }
  }
 }
 return {stamp,reset(x,z){px.fill(0);origin.set(x,z);tex.needsUpdate=true;}};
}
function create(scene,U){
 const root=new T.Group(),shadow=shadowAtlas(U);
 root.name='DiveScenery';scene.add(root);
 U.diveDepth={value:0};
 let area=-1,oldX,oldZ,version,oldRapid;
 const batch=new Map(),materials=new Map();
 const frustum=new T.Frustum(),matrix=new T.Matrix4(),sphere=new T.Sphere(),temp=new T.Object3D(),ink=new T.Color();
 function group(key,make,range,capacity,kelp=false){
  const index=range+(kelp?'k':'');
  if(!materials.has(index)){
   const defines={RANGE:range.toFixed(1)};if(kelp)defines.KELP=1;
   if(range<80)defines.TINY=1;
   if(key.startsWith('crag')||key==='ridge')defines.ROCK=1;
   if(key==='ridge')defines.RIDGE=1;
   materials.set(index,new T.ShaderMaterial({uniforms:U,defines,vertexShader:vertex,fragmentShader:fragment,vertexColors:true,side:T.DoubleSide}));
  }
  const mesh=new T.InstancedMesh(make(),materials.get(index),capacity);
  mesh.name=key;mesh.frustumCulled=false;mesh.count=0;
  mesh.setColorAt(0,ink.set(0xffffff));mesh.instanceMatrix.setUsage(T.DynamicDrawUsage);
  mesh.instanceColor.setUsage(T.DynamicDrawUsage);root.add(mesh);
  batch.set(key,{mesh,range,items:[],pool:[],last:[]});
 }
 function setup(id){
  for(const {mesh} of batch.values()){mesh.geometry.dispose();mesh.dispose();root.remove(mesh);}
  batch.clear();area=id;oldX=NaN;
  const name=regions[id];
  for(let i=0;i<3;i++){
   group('crag'+i,()=>reliefForm(name,i),216,170);
   if(id!==3)group('garden'+i,()=>reefForm(id===1?'kelp':'coral',i),66,112,id===1);
  }
  group('gravel',()=>stones(id),68,246);
  group('ridge',()=>headland(id),458,75);
  if(id===1){
   group('trawler',()=>diveForm('trawler'),165,6);
   group('station',()=>diveForm('station'),132,12);
   group('cable',()=>{
    const g=new T.CylinderGeometry(1,1,1,9,1,true).toNonIndexed();
    const attrs=new Float32Array(g.attributes.position.count*3);attrs.fill(1);
    return g.setAttribute('color',new T.BufferAttribute(attrs,3));
   },115,220);
  }
  if(id===3){
   group('lander',()=>diveForm('lander'),135,8);
  }
 }
 const yAxis=new T.Vector3(0,1,0);
 function build(x0,z0,rapid){
  for(const g of batch.values()){g.items.length=0;g.last.length=0;}
  const center=Nav.byId(regions[area]);
  const floor=(x,z)=>{
   const p=Nav.step(center,Math.atan2(x,-z),Math.hypot(x,z));
   return Geo.elevation(p.lat,p.lon);
  };
  shadow.reset(x0,z0);
  function put(key,x,y,z,w,h,l,yaw,rad,tone=1,tilt=null){
   const g=batch.get(key);if(!g)return;
   temp.position.set(x,y,z);temp.scale.set(w,h,l);
   if(tilt)temp.quaternion.setFromUnitVectors(yAxis,tilt);
   else temp.rotation.set(0,yaw,0);
   temp.updateMatrix();
   // Reuse transform storage. Fast swimming can replace entire cells each frame.
   const o=g.pool[g.items.length]??={m:new T.Matrix4(),color:new T.Color()};
   o.x=x;o.y=y;o.z=z;o.rad=rad;o.m.copy(temp.matrix);
   if(tone instanceof T.Color)o.color.copy(tone);else o.color.setScalar(tone);
   g.items.push(o);
  }
  const deep=area===3,warm=area===2;
  function crag(v,x,z,w,h,l,yaw,tone=1){
   let y=floor(x,z);
   if(y>-7)return;
   h=Math.min(h,(-y-2)/20);
   put('crag'+v,x,y,z,w,h,l,yaw,Math.hypot(17*w,20*h,9*l),tone);
   if(warm&&v===0){
    for(let s of [-1,1])shadow.stamp(x+s*9.5*w*Math.cos(yaw),z-s*9.5*w*Math.sin(yaw),9*w,9*l,yaw,240);
   }else shadow.stamp(x-1.4*h,z-.87*h,20*w,12*l,yaw,250);
  }
  function garden(v,x,z,size,yaw){
   // Allow for the full radius of broad fan corals and kelp on both sides.
   if(beside(x,z))x=Math.sign(x)*Math.max(Math.abs(x),3.52*size+1.16);
   const y=floor(x,z);if(y>-6)return;
   put('garden'+v,x,y-.13*size,z,size,size,size,yaw,5*size);
   shadow.stamp(x,z,4.5*size,3.7*size,yaw,244);
  }
  // Seed by site-local cells, never by frame, view direction or speed.
  function field(spacing,radius,seed,draw){
   for(let i=Math.floor((x0-radius)/spacing);i<=Math.floor((x0+radius)/spacing);i++)
   for(let j=Math.floor((z0-radius)/spacing);j<=Math.floor((z0+radius)/spacing);j++){
    let a=(Math.imul(i,158497)^Math.imul(j,317203)^seed^area)>>>0;
    const rand=()=>{a=Math.imul(a^(a>>>16),0x45d9f3b)+337;return ((a^(a>>>16))>>>0)/4294967296;};
    const x=(i+.08+.84*rand())*spacing,z=(j+.08+.84*rand())*spacing;
    if((x-x0)**2+(z-z0)**2>radius**2)continue;
    draw(x,z,rand);
   }
  }
  const beside=(x,z)=>Math.abs(x)<58&&z<55&&z>-16800;
  const near=(x,z,r)=>Math.abs(x-x0)<r&&Math.abs(z-z0)<r;
  // Alternate open basins and tiers of tilted headlands along the channel.
  // Keep a broad passage along both axes at the starting sites.
  field(146,625,2739,(x,z,r)=>{
   if(Math.abs(x)<111||Math.abs(z)<88||Math.hypot(x,z)<325||r()<.21)return;
   const y=floor(x,z);
   if(y>-19)return;
   const a=.81+.47*r(),h=Math.min((deep?1.3:1)*(.56+.74*r()),(-y-4)/41);
   put('ridge',x,y,z,a,h,a,Math.PI*r(),Math.hypot(86*a,41*h),.83+.27*r());
  });
  // Outcrops follow patches, with open sand in between. Far fewer placements
  // in the trench; the rock forms there are long, shallow sediment fans.
  const patch=(x,z)=>.5+.31*Math.sin(.057*x+.024*z)+.19*Math.cos(z*.087-.021*x);
  const variant=r=>warm?1+(r()>.5):Math.floor(3*r());
  const strike=(x,z,r)=>deep?1.24+.38*Math.cos(z*.021)+r()*.23:warm?r()*Math.PI:.57+.41*Math.sin(x*.04)+r()*.63;
  field(67,323,4341,(x,z,r)=>{
   if(r()<(deep?.5:.29)||beside(x,z)||Math.hypot(x,z)<55)return;
   const a=.9+1.36*r();
   if(Math.abs(z)<18*a||Math.abs(x)<18*a)return;
   crag(variant(r),x,z,a,a*(.63+.62*r()),a*(.72+.4*r()),strike(x,z,r),.72+r()*.4);
  });
  field(32,269,9521,(x,z,r)=>{
   if(r()>(deep?.39:.71)*patch(x,z)||beside(x,z)&&Math.abs(x)<33)return;
   const size=.41+.68*r();
   if(Math.abs(z)<17*size||Math.abs(x)<17*size)return;
   crag(variant(r),x,z,size,size*(.68+r()*.74),size*(.67+.48*r()),strike(x,z,r),.71+.42*r());
  });
  // Leave room to swim around instruments, through the arch and over the wreck.
  field(41,278,2789,(x,z,r)=>{
   if(!beside(x,z)||Math.abs(x)<22||r()<(deep?.49:.26))return;
   const a=Math.min((Math.abs(x)-9)/16,.73+1.22*r());
   crag(variant(r),x,z,a,a*(.55+.74*r()),a*.89,strike(x,z,r),.94);
  });
  if(warm){
   // The open limestone vault is a destination, not a repeating terrain tile.
   for(const [x,z,a] of [[0,-30,1.26],[-24,-2044,1.08],[31,-3556,1.5],[29,-5515,1.39],[-22,-7176,1.04]]){
    if(near(x,z,320))crag(0,x,z,a,a,a,.1*Math.sign(x),1.1);
   }
  }
  if(deep){
   for(const [x,z,w,h] of [[-31,-42,1.7,1.1],[38,-78,2.1,1.52],[-42,-141,1.26,1.75],[29,-278,1.6,1.08]]){
    if(near(x,z,310))crag(1,x,z,w,h,w*.84,1.3+.21*Math.sin(x));
   }
  }else{
   field(8.3,91,473,(x,z,r)=>{
    if(Math.abs(x)<5.1&&beside(x,z)||r()>.25+.74*patch(x,z))return;
    if(!warm&&((z< -13&&z> -42&&x<0&&x> -29)||(z< -57&&z> -91&&x>0&&x<18)))return;
    const h=(.81+.93*r())*(1.02+.37*Math.sin(x*.096+z*.22));
    garden(Math.floor(3*r()),x,z,h,r()*6.28);
   });
   for(const [x,z,size,v] of [[-6.5,-6,1.37,0],[6,-11,1.1,2],[10,-16,1.57,1],[-8,-23,1.18,2],[7.3,-36,1.2,0]]){
    if(near(x,z,87)&&(warm||z!==-23))garden(v,x,z,size,.32*x);
   }
  }
  // Only populate fans where rubble gathers. A sparse foreground keeps the
  // cables readable and the fine sediment between the landers visible.
  if(!rapid)field(5.4,86,817,(x,z,r)=>{
   if(r()>(deep?.18:.32)+.54*patch(x,z))return;
   const y=floor(x,z);if(y>-3)return;
   const a=.09+r()**2*(Math.abs(x)<4?.4:deep?.71:.91);
   put('gravel',x,y,z,a,a,a,r()*6.283,2*a,.69+.56*r());
   shadow.stamp(x,z,1.7*a,1.7*a,0,190);
  });
  if(area===1){
   // A cabled observation line. Each segment is tangent to the measured bed.
   const yellow=new T.Color(0xffa420),strap=new T.Color(0x364046);
   const wire=(i,p)=>{const z=12-i*3,x=-3.27+Math.sin(i*.18)*.81;
     return p.set(x,floor(x,z)+.105,z);};
   const p=new T.Vector3(),q=new T.Vector3(),d=new T.Vector3(),c=new T.Vector3();
   let prev=-1;
   for(let i=Math.max(0,Math.floor((-z0-136)/3));i<Math.min(5480,Math.ceil((-z0+157)/3));i++){
    if(!near(-3,12-i*3,142))continue;
    if(prev===i)p.copy(q);else wire(i,p);
    prev=i+1;wire(prev,q);d.subVectors(q,p);c.addVectors(p,q).multiplyScalar(.5);
    if(p.y>-5||c.y>-5)continue;
    put('cable',c.x,c.y,c.z,.109,d.length()+.028,.109,0,1.7,yellow,d.normalize());
    if(!(i%4))put('cable',c.x,c.y,c.z,.165,.45,.165,0,.3,strap,d);
    shadow.stamp(c.x,c.z,.38,2.98,0,172);
    if(i>510?i%93===7:[9,39,121,191,258,333,443,501].includes(i)){
     const x=Math.min(-4.24,p.x);
     put('station',x,floor(x,p.z)-.11,p.z,1,1,1,.23,6);
     shadow.stamp(x,p.z,4.1,3.7,.23,253);
    }
   }
   for(const [x,z,angle] of [[-15.2,-37,.27],[15.8,-657,-.52],[-14.7,-1215,-.26],[16.5,-3215,.25],[-15.8,-6727,-.27],[18.3,-8035,.72]]){
    if(!near(x,z,206))continue;
    put('trawler',x,floor(x,z),z,1,1,1,angle,15);
    shadow.stamp(x,z,17,7,angle,248);
   }
  }
  if(deep){
   for(const [x,z] of [[4.6,-23],[-5.5,-266],[6.7,-608],[-4.4,-1108],[5.8,-1450],[-6.5,-2192],[-6.8,-4112],[5.5,-5534],[-6.2,-7566]]){
    if(!near(x,z,165))continue;
    put('lander',x,floor(x,z)-.12,z,1,1,1,-.43,7);
    shadow.stamp(x,z,4,4,-.43,229);
   }
  }
 }
 function update(id,loc,camera,bed){
  U.district.value=id||0;
  root.visible=!!id&&bed<405;
  if(!root.visible)return;
  if(id!==area)setup(id);
  U.diveDepth.value=loc.depth;
  const anchor=Nav.byId(regions[id]),a=Nav.course(anchor,loc),r=Nav.dist(anchor,loc);
  const x=r*Math.sin(a),z=-r*Math.cos(a);
  root.position.set(-x,loc.depth,-z);
  // Match the shadow lookup even if this area was entered from another sea.
  const tileX=Math.round(x/20)*20,tileZ=Math.round(z/20)*20;
  const rapid=window.Game?.mps>800;
  if(tileX!==oldX||tileZ!==oldZ||version!==Terrain.version||oldRapid!==rapid){
   oldX=tileX;oldZ=tileZ;version=Terrain.version;oldRapid=rapid;
   build(tileX,tileZ,rapid);
  }
  U.shadeOrigin.value.set(tileX+loc.x-x,tileZ+loc.z-z);
  matrix.multiplyMatrices(camera.projectionMatrix,camera.matrixWorldInverse);frustum.setFromProjectionMatrix(matrix);
  for(const {mesh,range,items,last} of batch.values()){
   let count=0,dirty=false;
   for(const o of items){
    sphere.center.set(o.x-x,o.y+loc.depth,o.z-z);
    sphere.radius=o.rad;
    if(sphere.center.distanceToSquared(camera.position)>(range+o.rad)**2||!frustum.intersectsSphere(sphere))continue;
    if(last[count]!==o){
     mesh.setMatrixAt(count,o.m);mesh.setColorAt(count,o.color);last[count]=o;dirty=true;
    }
    if(++count===mesh.instanceMatrix.count)break;
   }
   mesh.visible=count>0;mesh.count=count;last.length=count;
   if(dirty){mesh.instanceMatrix.needsUpdate=true;mesh.instanceColor.needsUpdate=true;}
  }
 }
 return {update};
}
return {create,region};
})();
