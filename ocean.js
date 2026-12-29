/* Puka • light, suspended dust, caustics and relief. */
(()=>{
'use strict';
const T=THREE;
// Shared shading for Blender sediment and its continuation onto the geographic grid.
const wreckBed=`
vec3 siltLight(vec2 w, vec3 ray,float dist){
 vec4 grit=texture2D(patina,w*.94);
 vec4 patchy=texture2D(patina,w*.073);
 float streak=sin(w.x*2.8+w.y*8.1+5.3*patchy.r+patchy.g*2.1+grit.r*.65);
 float closest=1.-smoothstep(4.,11.,abs(w.x)*.55+abs(w.y+14.));
 float l=.59+.29*patchy.r+.29*grit.g+.18*grit.r+.031*streak;
 vec3 sandColor=mix(vec3(.235,.305,.327),vec3(.406,.402,.353),closest);
 vec3 mist=mix(vec3(.018,.075,.126),vec3(.036,.208,.246),smoothstep(-.67,.05,ray.y));
 float fog=exp(-.00188*dist*dist);
 return mix(mist,sandColor*l,fog);
}
`;
const palettes={
 research:[0x071e30,0x0a4558,0x63acbb,0x837969],
 preserved:[0x031e33,0x073949,0x5aafbc,0x8d917f],
 volcano:[0x071329,0x115575,0x75dce5,0x655563],
 smokers:[0x06152f,0x075667,0x52c5df,0x635a79],
 hadal:[0x070f32,0x123d83,0x489aea,0x8095bf],
 palace:[0x151946,0x353986,0x95dfff,0x9389bd],
 bermuda:[0x073961,0x047fa4,0x69ffe9,0xffddab],
 hole:[0x032454,0x0c7195,0x8bffed,0xd6c58e],
 cave:[0x061533,0x075b79,0x81efff,0x92b7bb],
 midwater:[0x040d2b,0x0b3d77,0x52ccf7,0x555870],
 uraga:[0x063560,0x047eaa,0x66f4ec,0xead79e],
 med:[0x09275c,0x066aa7,0x64f1f4,0xf0d4a0],
 reef:[0x063e63,0x038eb0,0x78ffe3,0xffde96],
 polarN:[0x0b2b5b,0x1c80ae,0xb8fafa,0x9cb4ca],
 polarS:[0x0b3052,0x207e9d,0xc1fbff,0xabbcce],
 lake:[0x063549,0x147f8d,0x88e8de,0xb0b098],
 river:[0x0f4146,0x228684,0xe8efb1,0xdab074],
 kelp:[0x074054,0x027f87,0x59ffd2,0xc5bd79],
 deep:[0x101b49,0x19529c,0x6eaff5,0x9b91ab],
 wreck:[0x0d294b,0x18577a,0x88bace,0xb09787],
 vent:[0x171a42,0x404586,0x9299e9,0xb37c6b],
 trench:[0x111747,0x244396,0x808bfb,0x747fa6],
 myth:[0x262563,0x4652a9,0xe9aaff,0xefa07b]
};
const noise=()=>{
 // Toroidal Voronoi cells plus gradient noise, packed in three channels.
 const w=512, px=new Uint8Array(w*w*4),fract=n=>n-Math.floor(n);
 const hash=(i,j,n=9)=>fract(Math.sin(((i+n)%n)*157.3+((j+n)%n)*34.7+13)*4192.137);
 for(let i=0;i<w*w;i++){
  let u=(i%w)/w,v=(i>>9)/w,x=u*9+.34*Math.sin(v*31.416+Math.sin(25.13*u)),y=v*9+.34*Math.cos(u*37.699+Math.cos(v*18.849));
  let a=4,b=4;
  for(let k=-1;k<=1;k++)for(let m=-1;m<=1;m++){
    const h=Math.floor(x)+k,j=Math.floor(y)+m;
    let d=(x-h-.15-.7*hash(h,j))**2+(y-j-.15-.7*hash(h+3,j+4))**2;
    if(d<a){b=a;a=d}else b=Math.min(b,d);
  }
  let n=0;
  for(let q=4;q<=256;q*=2){
   let X=Math.floor(u*q),Y=Math.floor(v*q),s=fract(u*q),t=fract(v*q);
   s=s*s*(3-2*s);t=t*t*(3-2*t);
   n+=((hash(X,Y,q)*(1-s)+hash(X+1,Y,q)*s)*(1-t)+(hash(X,Y+1,q)*(1-s)+hash(X+1,Y+1,q)*s)*t)*1.9/q;
  }
  px[i*4]=255*Math.exp(-12*(Math.sqrt(b)-Math.sqrt(a)));px[i*4+1]=255*n;
  px[i*4+2]=255*Math.random();px[i*4+3]=255;
 }
 let map=new T.DataTexture(px,w,w);map.wrapS=map.wrapT=T.RepeatWrapping;map.magFilter=T.LinearFilter;
 map.generateMipmaps=true;map.minFilter=T.LinearMipMapLinearFilter;map.needsUpdate=true;return map;
};
const common=`
uniform float t,ice,shine,deep;
uniform sampler2D waterTex;
uniform vec3 abyss,sea,foam,sand;
varying vec3 world;
float clouds(vec2 p){return texture2D(waterTex,p).g;}
float pools(vec2 p){
 vec2 q=p+vec2(0.021*sin(p.y*17.+t),.018*cos(p.x*12.-t));
 vec2 flow=vec2(t*.014,t*-.012);
 return texture2D(waterTex,q+flow).r*0.7+texture2D(waterTex,q.yx*1.36+flow).r*.5;
}
`;
// RGBs in the water shaders are display referred.
const waterColumn=common+`
uniform float top;
vec3 column(){
 vec3 r=normalize(world-cameraPosition);
 float up=r.y;
 float depth=smoothstep(-.55,.48,up);
 vec3 col=mix(abyss,sea,smoothstep(-.66,.06,up));
 col=mix(col,foam*1.02,pow(smoothstep(-.12,.83,up),1.22)*.8);
 vec3 sun=normalize(vec3(.26,.49,-1.));
 float l=max(0.,dot(sun,r));
 float glow=pow(l,7.)*.54+pow(l,32.)*.5+pow(l,180.)*.52;
 float sur=smoothstep(.09,.47,up)*(1.-deep);
 vec2 p=r.xz/(max(up,.05)+.045)*(.14+.025*top);
 vec2 wind=vec2(t*.013,0.);
 float distort=clouds(p*.85+wind)-.5;
 vec2 a=p+vec2(distort*.25,distort*.14);
 float m=clouds(a*vec2(.94,2.3)+wind)+.45*clouds(a*vec2(1.07,8.)-wind*.7);
 float ca=pools(a*.62);
 float electric=pow(clamp(m*.81+ca*.6-.3,0.,1.),3.);
 vec3 surface=mix(sea*.58,foam,clamp((m-.5)*1.5+.42*ca,0.,1.))+vec3(.67,1.,.97)*electric;
 float cracks=smoothstep(.39,.47,clouds(p*.5))*.3+smoothstep(.05,.3,ca)*.12;
 surface=mix(surface,foam*(.59+cracks+.24*distort),ice);
 col=mix(col,surface,sur*.88);
 // Broad and fine light shafts projected from the wavering ceiling.
 vec2 rayUV=vec2((r.x-.26)*.63/(.75-up*.71),r.z*.26);
 float rays=clouds(rayUV+wind*.27)+.28*clouds(rayUV*4.-wind);
 rays=smoothstep(.46,.99,rays)*smoothstep(-.84,.46,up);
 col+=shine*(glow*vec3(.67,.97,.95)*(.43+sur*(.24+electric))+.5*vec3(.58,1.,.97)*rays);
 col+=.016*(texture2D(waterTex,gl_FragCoord.xy*.001953125).b-.5);
 return col;
}`;
const skyFrag=waterColumn+`void main(){gl_FragColor=vec4(column(),1.);}`;
const floorFrag=waterColumn+`
uniform float preserved,explore;
uniform sampler2D patina;
${wreckBed}
varying vec3 norm;
uniform vec2 slide;
void main(){
 vec2 p=world.xz+slide;
 float d=distance(world,cameraPosition);
 if(preserved>.5){
   vec3 result=siltLight(p,normalize(world-cameraPosition),d);
   if(d>19.)result=mix(result,column(),smoothstep(19.,45.,d));
   gl_FragColor=vec4(result,1.);return;
 }
 float n=clouds(p*.065);
 float wide=clouds(p*.012)*.5+n*.48;
 float grain=(texture2D(waterTex,p*.12).b-.5);
 float wave=sin(9.9*(p.y*.53+p.x*.35)+18.*n+sin(1.5*p.x));
 float light=pools(p*.077)*.96+pools(p*.15)*.43;
 float slope=clamp(dot(normalize(norm),normalize(vec3(.43,.78,-.25))),0.,1.);
 vec3 base=mix(abyss*.9,sand*(.93+.14*wave+grain*.21),smoothstep(.04,.73,wide));
 base=mix(base,vec3(.07,.24,.29)*(.53+n),1.-smoothstep(.48,.92,normalize(norm).y));
 vec3 col=base*(.51+slope*.59)+vec3(.52,.94,.89)*(.075+.34*light)*(.21+.79*shine);
 if(explore>.5){
   vec4 grit=texture2D(patina,p*.99);
   vec4 mud=texture2D(patina,p*.071);
   float dune=sin(p.x*2.14+p.y*7.4+5.*mud.r+mud.g*1.3+grit.r*.5);
   float pool=exp(-.011*dot(p+vec2(0.,5.),p+vec2(0.,5.)));
   col=mix(vec3(.182,.248,.267),vec3(.457,.425,.357),pool)*(.51+.29*mud.r+.27*grit.r+.32*grit.g+.039*dune);
 }
 float fog=1.-exp(-.00245*d*d);
 vec3 ray=normalize(world-cameraPosition);
 vec3 mist=mix(abyss,sea,smoothstep(-.57,.08,ray.y));
 col=mix(col,mist,fog);
 if(d>16.)col=mix(col,column(),smoothstep(16.,43.,d));
 gl_FragColor=vec4(col,1.);
}`;
const vertex=`varying vec3 world,norm;void main(){norm=normal;world=(modelMatrix*vec4(position,1.)).xyz;gl_Position=projectionMatrix*viewMatrix*vec4(world,1.);}`;
// Each 8 x 8 patch can split three times on the same irregular lattice.
// Working storage is fixed. A rebuild samples only the nodes it actually needs.
function adaptiveBed(floor,N,atlas){
 const g=floor.geometry,pos=g.attributes.position,S=N+1,P=pos.count;
 const xyz=pos.array,index=g.index.array,normal=g.attributes.normal;
 const bearing=new Float64Array(P),travel=new Float64Array(P),distance2=new Float32Array(P);
 const marked=new Uint8Array(P),samples=new Uint8Array(P);
 const first=new Uint16Array(N*N),sizes=new Uint8Array(N*N);
 const low=new Int16Array(S),high=new Int16Array(S);
 pos.setUsage(T.DynamicDrawUsage);normal.setUsage(T.DynamicDrawUsage);g.index.setUsage(T.DynamicDrawUsage);
 for(let i=0;i<P;i++){
  const x=xyz[3*i],z=xyz[3*i+2],d=Math.hypot(x,z);
  distance2[i]=d*d;bearing[i]=Math.atan2(x,-z);travel[i]=d*(64+1.6*d);
  if(i<S){low[i]=Math.max(-32,Math.ceil(x));high[i]=Math.min(32,Math.floor(x));}
 }
 // One node ID corresponds to one geographic position, independently of LOD.
 let loc,alt,vertical,hist,stage,simulated,leaves,cursor,reads;
 function sample(i){
  const offset=i*3+1;
  if(samples[i])return xyz[offset];
  samples[i]=1;
  let v=0;
  if(!simulated&&travel[i]>0){
   const q=Nav.step(loc,bearing[i],travel[i]);
   reads++;
   v=2.05*Math.asinh((Geo.elevation(q.lat,q.lon)-alt)/vertical);
   if(stage){
     // The illustrated diorama meets the surrounding relief at its rim.
     // The unmodified relief is always available with G.
     let d=Nav.clamp((Math.hypot((xyz[offset-1]+loc.x)*.89,xyz[offset+1]+loc.z+8)-14)/9,0,1);
     v*=d*d*(3-2*d);
    }else if(hist){
    // Preserve the original level area beneath interpretive wreck models.
    const s=Nav.clamp((Math.hypot((xyz[offset-1]+loc.x)*.8,xyz[offset+1]+loc.z+14)-12)/8,0,1);
    v*=s*s*(3-2*s);
   }
  }
  xyz[offset]=v;
  return xyz[offset];
 }
 function refine(a,n){
  const b=a+n*S,c=a+n,d=b+n,m=n>>1,mid=a+m*(S+1);
  if(n>1){
   const r2=distance2[mid];
   // Keep the original mesh at the float. Beyond the fully opaque fog the
   // corner elevations suffice. Deeper, smooth water tolerates wider cells.
   let split=r2<16 || (n>2&&r2<289) || (n>4&&r2<420);
   if(!split&&!simulated&&r2<48*48){
    // Measure actual error at all four edge midpoints and across the original
    // diagonal. Coordinate weights matter because the lattice is nonlinear.
    const u=(xyz[mid*3]-xyz[a*3])/(xyz[c*3]-xyz[a*3]);
    const v=(xyz[mid*3+2]-xyz[a*3+2])/(xyz[b*3+2]-xyz[a*3+2]);
    const A=sample(a),B=sample(b),C=sample(c),D=sample(d);
    const estimate=u+v<=1?(1-u-v)*A+u*C+v*B:(u+v-1)*D+(1-u)*B+(1-v)*C;
    const limit=(.0014+.000076*r2)*(alt< -1000?1.35:1);
    split=Math.abs(sample(mid)-estimate)>limit ||
          Math.abs(sample(a+m)-(A+(C-A)*u))>limit ||
          Math.abs(sample(b+m)-(B+(D-B)*u))>limit ||
          Math.abs(sample(a+m*S)-(A+(B-A)*v))>limit ||
          Math.abs(sample(c+m*S)-(C+(D-C)*v))>limit;
   }
   if(split){
    refine(a,m);refine(a+m,m);refine(a+m*S,m);refine(mid,m);return;
   }
  }
  sample(a);sample(b);sample(c);sample(d);
  marked[a]=marked[b]=marked[c]=marked[d]=1;
  first[leaves]=a;sizes[leaves++]=n;
 }
 function emit(i,j,k){
  index[cursor++]=i;index[cursor++]=j;index[cursor++]=k;
  // Rasterize the exact final triangles into the 65 x 65 prop height texture.
  // Integer sample bounds use the same X and Z coordinates by construction.
  const a=i%S,b=j%S,c=k%S;
  const x0=low[Math.min(a,b,c)],x1=high[Math.max(a,b,c)];
  if(x1<x0)return;
  const z0=low[(Math.min(i,j,k)/S)|0],z1=high[(Math.max(i,j,k)/S)|0];
  if(z1<z0)return;
  const x=xyz[3*i],z=xyz[3*i+2],h=xyz[3*i+1];
  const dx=xyz[3*j]-x,dz=xyz[3*j+2]-z,dh=xyz[3*j+1]-h;
  const ex=xyz[3*k]-x,ez=xyz[3*k+2]-z,eh=xyz[3*k+1]-h;
  const inv=1/(dz*ex-dx*ez);
  for(let y=z0;y<=z1;y++)for(let t=x0;t<=x1;t++){
   const u=((y-z)*ex-(t-x)*ez)*inv,v=(dz*(t-x)-dx*(y-z))*inv;
   if(u>=-1e-7&&v>=-1e-7&&u+v<=1.0000001){
    atlas[(y+32)*65+t+32]=Nav.clamp(128+Math.round((h+u*dh+v*eh)*6),0,255);
   }
  }
 }
 function edge(center,a,step,n){
  let prev=a;
  for(let i=1;i<=n;i++){
   const v=a+i*step;
   if(marked[v]){emit(center,prev,v);prev=v;}
  }
 }
 function stitch(a,n){
  const b=a+n*S,c=a+n,d=b+n,m=n>>1;
  // Every split marks its edge midpoint. Fan only where a finer neighbour
  // meets a coarse one, using every shared boundary node in identical order.
  if(n===1||!(marked[a+m]||marked[b+m]||marked[a+m*S]||marked[c+m*S])){
   emit(a,b,c);emit(b,d,c);return;
  }
  const mid=a+m*(S+1);
  sample(mid);
  edge(mid,a,S,n);edge(mid,b,1,n);edge(mid,d,-S,n);edge(mid,c,-1,n);
 }
 return function rebuild(center,mode,theme){
  stage=!!theme&&!['channel','kerama','midwater','preserved'].includes(theme);
  loc=center;hist=mode==='wreck';simulated=mode==='river'||mode==='lake'||mode==='myth';
  alt=Geo.elevation(loc.lat,loc.lon);
  vertical=Math.max(15,Math.sqrt(Math.abs(alt))*2.35);
  leaves=cursor=0;reads=1;marked.fill(0);samples.fill(0);
  for(let z=0;z<N;z+=8)for(let x=0;x<N;x+=8)refine(z*S+x,8);
  for(let i=0;i<leaves;i++)stitch(first[i],sizes[i]);
  g.setDrawRange(0,cursor);
  // Three r160 computes normals over index.count rather than the draw range.
  // Limit both the normal pass and the GPU update to the active prefix.
  g.index.count=cursor;
  g.index.clearUpdateRanges();g.index.addUpdateRange(0,cursor);
  g.index.needsUpdate=true;pos.needsUpdate=true;g.computeVertexNormals();
  floor.userData.centerElevation=alt;
  floor.userData.triangles=cursor/3;
  floor.userData.terrainSamples=reads;
 };
}
function ocean(scene){
 const U={};for(let [k,v] of Object.entries({waterTex:noise(),preserved:0,patina:null,explore:0,t:0,shine:1,ice:0,deep:0,top:1,slide:new T.Vector2(),sightLine:new T.Vector4(0,0,0,0),sea:null,foam:null,abyss:null,sand:null})) U[k]={value:v};
 const sky=new T.Mesh(new T.SphereGeometry(160,36,24),new T.ShaderMaterial({uniforms:U,vertexShader:vertex,fragmentShader:skyFrag,side:T.BackSide,depthWrite:false}));
 sky.renderOrder=-50;scene.add(sky);
 // Nonlinear spacing puts most triangles within 15 scene units of the player.
 const N=120,g=new T.PlaneGeometry(2,2,N,N);g.rotateX(-Math.PI/2);
 const pos=g.attributes.position,expand=x=>x*(9+85*x*x);
 for(let i=0;i<pos.count;i++)pos.setXYZ(i,expand(pos.getX(i)),0,expand(pos.getZ(i)));
 const floor=new T.Mesh(g,new T.ShaderMaterial({uniforms:U,vertexShader:vertex,fragmentShader:floorFrag,side:T.DoubleSide}));
 floor.name='Seabed';floor.frustumCulled=false;scene.add(floor);
 const light=new T.HemisphereLight(0xd5faff,0x80a8cb,1.94),sun=new T.DirectionalLight(0xfff6d9,2.16),rim=new T.DirectionalLight(0x5efff6,1.36);
 sun.position.set(4,9,4);rim.position.set(2,5,-4);scene.add(light,sun,rim);
 const num=1100,part=new T.BufferGeometry(),data=new Float32Array(num*3);
 for(let i=0;i<data.length;i++)data[i]=(Math.random()-.5)*39;
 part.setAttribute('position',new T.BufferAttribute(data,3));
 const dust=new T.Points(part,new T.ShaderMaterial({
  transparent:true,depthWrite:false,blending:T.AdditiveBlending,uniforms:{t:U.t,s:{value:new T.Vector3()},scale:{value:1}},
  vertexShader:`uniform vec3 s;uniform float t,scale;varying float a;void main(){
   vec3 p=mod(position-s+vec3(.22*sin(t*.45+position.z),t*.124,0.)+19.5,39.)-19.5;
   vec4 center=modelViewMatrix*vec4(p,1.);
   gl_Position=projectionMatrix*center;
   float seed=fract(position.x*139.);
   gl_PointSize=clamp((22.+seed*43.)/(-center.z+.5),1.2,10.)*scale;
   a=(1.-smoothstep(7.,19.,-center.z))*smoothstep(.8,3.,-center.z)*(.08+.55*seed);
  }`,fragmentShader:`varying float a;void main(){float x=distance(gl_PointCoord,vec2(.5));gl_FragColor=vec4(.6,.94,1.,a*(1.-smoothstep(.02,.49,x)));}`
 }));dust.frustumCulled=false;scene.add(dust);
 // Share far relief with instanced props so that each reef stays on its rock.
 const atlas=new Uint8Array(65*65),shelf=new T.DataTexture(atlas,65,65,T.RedFormat);
 shelf.magFilter=shelf.minFilter=T.LinearFilter;
 U.shelf={value:shelf};
 const rebuild=adaptiveBed(floor,N,atlas);
 let area,style,offsetX=1e6,offsetZ=1e6;
 function shift(x,z,loc,bed,mode,force,theme=""){
  if(mode!==area||theme!==style){
   style=theme;floor.visible=theme!=="midwater";area=mode;let pal=palettes[theme]||palettes[mode]||palettes.uraga;
   ['abyss','sea','foam','sand'].forEach((k,i)=>U[k].value=new T.Color(pal[i]).convertLinearToSRGB());
   U.ice.value=mode.startsWith('polar')?1:0;
   U.deep.value=['deep','vent','trench','wreck','myth'].includes(mode)?1:0;
   if(['volcano','smokers','midwater','hadal','palace'].includes(theme))U.deep.value=1;
   U.shine.value=1-(theme?.50:.76)*U.deep.value;
   U.preserved.value=theme==='preserved'?1:0;
   U.explore.value=theme==='research'||theme==='smokers'?1:0;
   U.patina.value=U.preserved.value||U.explore.value?PukaWreck.relief():U.waterTex.value;
   if(U.preserved.value)U.shine.value=.49;
   scene.fog=new T.FogExp2(pal[1],mode==='wreck'?.026:theme?.032:.041);
   force=true;
  }
  // The grid is georeferenced at each vertex, including the centre.
  // Re-use it between small movements. Colour and caustics never move a vertex.
  const travelled=this.cache?Nav.dist(loc,this.cache):Infinity;
  if(force||travelled>=2||((x!==offsetX||z!==offsetZ)&&performance.now()-(this.updated||0)>=90)){
   offsetX=x;offsetZ=z;this.updated=performance.now();
   this.cache={lat:loc.lat,lon:loc.lon};
   rebuild(loc,area,theme);
   shelf.needsUpdate=true;
  }
  U.slide.value.set(x,z);
  floor.position.y=-bed;
 }
 let previousTime=0;
 return {U,shift,update(t,loc,x,z,fast,camera,comfort=false){
  sky.position.copy(camera.position);
  // Integrate a slower clock to avoid a jump when comfort is toggled.
  U.t.value+=Math.max(0,t-previousTime)*(comfort?.27:1);
  previousTime=t;
  U.top.value=Math.min(4,loc.depth/10);
  dust.visible=!comfort;
  dust.material.uniforms.s.value.set(x,-loc.depth*.6,z);
  dust.material.uniforms.scale.value=Math.min(1.45,innerHeight/800);
  part.setDrawRange(0,fast?110:num);
 }};
}
// The instanced props read the same bathymetry in their vertex shader.
const height=()=>0;
window.Ocean={ocean,height,wreckBed};
})();
