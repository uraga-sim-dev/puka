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
 hadal:[0x113856,0x206dad,0x8ddbff,0xabbac7],
 palace:[0x151946,0x353986,0x95dfff,0x9389bd],
 bermuda:[0x073961,0x047fa4,0x69ffe9,0xffddab],
 hole:[0x032454,0x0c7195,0x8bffed,0xd6c58e],
 cave:[0x061533,0x075b79,0x81efff,0x92b7bb],
 midwater:[0x040d2b,0x0b3d77,0x52ccf7,0x555870],
 uraga:[0x073b50,0x127e92,0x8df4d5,0xbfba96],
 ocean:[0x073163,0x0976a8,0x86f1f5,0xd5c6a5],
 atlantic:[0x102e59,0x146795,0x88e2ef,0xb4bab1],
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
 trench:[0x123755,0x236fac,0x8adbff,0xadb8c8],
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
uniform float top,passage;
uniform vec2 slide;
vec3 column(){
 vec3 r=normalize(world-cameraPosition);
 float up=r.y;
 vec3 col=mix(abyss,sea,smoothstep(-.66,.06,up));
 col=mix(col,foam*1.02,pow(smoothstep(-.12,.83,up),1.22)*.8);
 // Keep a readable depth gradient in dark water without projecting surface
 // waves or solar shafts into a trench.
 if(deep>.5){
   col+=vec3(.094,.18,.22)*shine*smoothstep(-.61,.76,up);
   return col+.016*(texture2D(waterTex,gl_FragCoord.xy*.001953125).b-.5);
 }
 vec3 sun=normalize(vec3(.26,.49,-1.));
 float l=max(0.,dot(sun,r));
 float glow=pow(l,7.)*.54+pow(l,32.)*.5+pow(l,180.)*.52;
 float sur=smoothstep(.05,.42,up)*(1.-deep)*exp(-top*.018);
 vec2 p=(slide+cameraPosition.xz+r.xz*min(230.,top/max(up,.04)))*.037;
 vec2 wind=vec2(t*.013,0.);
 float distort=clouds(p*.85+wind)-.5;
 vec2 a=p+vec2(distort*.25,distort*.14);
 float m=clouds(a*vec2(.94,2.3)+wind)+.45*clouds(a*vec2(1.07,8.)-wind*.7);
 float ca=pools(a*.62);
 float electric=pow(clamp(m*.81+ca*.6-.3,0.,1.),3.);
 vec3 surface=mix(sea*.58,foam,clamp((m-.5)*1.5+.42*ca,0.,1.))+vec3(.67,1.,.97)*electric;
 float cracks=smoothstep(.39,.47,clouds(p*.5))*.3+smoothstep(.05,.3,ca)*.12;
 surface=mix(surface,foam*(.59+cracks+.24*distort),ice);
 col=mix(col,surface,sur*.88*(1.-passage*.85));
 // Broad and fine light shafts projected from the wavering ceiling.
 vec2 rayUV=vec2((r.x-.26)*.63/(.92-up*.48),r.z*.32)+(slide+cameraPosition.xz)*.002;
 float rays=clouds(rayUV+wind*.27)+.28*clouds(rayUV*4.-wind);
 rays=smoothstep(.46,.99,rays)*smoothstep(-.84,.46,up);
 col+=shine*(glow*vec3(.67,.97,.95)*(.32+sur*(.18+electric*.48*(1.-passage)))+.39*vec3(.58,1.,.97)*mix(rays,.48,passage*.88))*exp(-top*.006);
 col=1.-max(vec3(0.),1.-min(col,vec3(.8)))*exp(-max(col-.8,0.)*4.6);
 col+=.016*(texture2D(waterTex,gl_FragCoord.xy*.001953125).b-.5);
 return col;
}`;
const skyFrag=waterColumn+`void main(){gl_FragColor=vec4(column(),1.);}`;
const floorFrag=waterColumn+`
uniform float preserved,explore;
uniform float district,sediment;
uniform sampler2D shadeMap;
uniform vec2 shadeOrigin;
uniform sampler2D patina;
${wreckBed}
varying vec3 norm;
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
 float light=(pools(p*.077)*.96+pools(p*.15)*.43)*(1.-deep);
 // Distinguish silt, glacial gravel and quiet, deep water without displacing
 // the position or height of any terrain sample. Omit fine detail at speed.
 if(sediment>.5){
   float current=p.x*.54+p.y*.19+1.62*sin(.25*p.y+3.7*wide)+3.1*n;
   if(sediment<1.5){
     wide+=.086*sin(current);
     wave=.41*sin(4.*current);
     light*=.42;
   }else if(sediment<2.5){
     wave=grain+.22*sin(1.7*current);
     light*=.3;
   }else{
     wave=.29*sin(current*1.3);
     wide=.78*wide+.14;
   }
   wave*=(1.-smoothstep(9.,43.,d))*(1.-.97*passage);
 }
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
 // Broad relief reads at cruising distances. Suppress subpixel detail.
 float shoal=clouds(p*.0016)*.37+clouds(p*.007)*.33+clouds(p*.019)*.30;
 vec3 rock=mix(abyss*.73,sea*.54+foam*.14,smoothstep(.15,.73,shoal));
 float beds=smoothstep(.35,.65,shoal+.08*(n-.5));
 vec3 distant=mix(rock,sand*.91,beds*smoothstep(.72,.99,normalize(norm).y));
 float ridge=sin(1.23*dot(p,vec2(.42,.74))+24.*clouds(p*.0037)+3.3*n);
 distant*=.73+.48*n+.08*ridge*(1.-smoothstep(55.,120.,d))+.13*grain;
 float relief=clamp(dot(normalize(norm),normalize(vec3(.84,.43,.34))),.05,1.);
 col=mix(col,distant*(.57+1.08*relief),smoothstep(13.,58.,d));
 if(district>.5){
   // A soft footprint below the outcrops; all lookups use metre coordinates.
   vec2 uv=(p-shadeOrigin)/192.+.5;
   float shade=texture2D(shadeMap,uv).r*(1.-smoothstep(.36,.49,max(abs(uv.x-.5),abs(uv.y-.5))));
   shade*=1.-smoothstep(29.,61.,d);
   float stone=smoothstep(.405,.63,.82*shoal+.22*clouds(p*.029)+.07*shade);
   float tint=clouds(p*.044+.05*n);
   float lines=sin(p.y*17.+p.x*4.3+6.*tint+2.7*sin(p.x*1.27+p.y*.67));
   float scallops=(.04*lines+.14*grain)*(1.-smoothstep(4.,27.,d));
   vec3 powder=mix(sand*.75,sand*1.11,tint);
   vec3 slate=mix(abyss*.65,sea*.44+vec3(.23,.22,.16),n);
   float detail=(1.-smoothstep(14.,50.,d))*(1.-.97*passage);
   if(district<1.5){
     // Sheltered drifts between darker banks of coarse sand.
     float shoals=smoothstep(.39,.72,tint*.38+shoal*.62+.09*grain*detail);
     powder=mix(powder,vec3(.23,.39,.36),.63*shoals);
     scallops+=.039*sin(p.x*2.7-p.y*5.+8.*n)*detail;
   }else if(district<2.5){
     // Pale, rippled reef sand with small patches of exposed limestone.
     powder=mix(vec3(.94,.84,.61),vec3(1.,.99,.88),tint);
     slate=mix(vec3(.23,.51,.48),vec3(.81,.67,.46),n);
     stone*=.72;
   }else{
     // Illustrative sediment ribbons. The lighting is a broad, soft survey
     // light, not surface caustics or a spotlight with a hard falloff.
     float flow=p.x*.82+p.y*.42+6.*tint+2.*sin(.13*p.y+4.*shoal);
     powder=mix(vec3(.48,.64,.76),vec3(.86,.84,.74),smoothstep(.24,.77,tint));
     powder+=.027*sin(flow+4.*n)+.017*sin(5.*flow)*detail;
     slate=mix(vec3(.19,.32,.49),vec3(.54,.60,.66),n);
     stone*=.66;
     scallops*=.62;
   }
   col=mix(powder,slate,stone*.85)*(.53+.56*relief+scallops*(1.-.97*passage));
   col*=1.-shade*.43;
   float sun=light*(district<1.5?.31:.56)*(1.-smoothstep(18.,74.,d))*(1.-shade)*(1.-passage*.94);
   col+=vec3(.65,1.,.91)*sun;
   if(district>2.5){
     float spot=1.-smoothstep(7.,87.,d);
     col*=mix(vec3(.65,.86,1.),vec3(1.08,1.14,1.11),spot);
     col+=vec3(.044,.081,.109)*spot*(1.-shade);
   }
   float under=exp(-dot(world.xz,world.xz)*2.2)*exp(min(world.y,0.)*.43);
   col*=1.-.63*under;
 }
 float vis=d/(1.+passage*6.);
 float fog=1.-exp(-.0037*vis-.000019*vis*vis);
 vec3 ray=normalize(world-cameraPosition);
 vec3 mist=mix(abyss,sea,smoothstep(-.57,.08,ray.y));
 col=mix(col,mist,fog);
 if(vis>55.)col=mix(col,column(),smoothstep(55.,445.,vis));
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
  distance2[i]=d*d;bearing[i]=Math.atan2(x,-z);travel[i]=d;
  if(i<S){low[i]=Math.max(-32,Math.ceil(x));high[i]=Math.min(32,Math.floor(x));}
 }
 // One node ID corresponds to one geographic position, independently of LOD.
 let loc,alt,north,simulated,mooring,leaves,cursor,reads;
 function sample(i){
  const offset=i*3+1;
  if(samples[i])return xyz[offset];
  samples[i]=1;
  let v=0;
  if(!simulated&&travel[i]>0){
   // A horizontal unit is a metre along the actual bearing from the float.
   const q=Nav.step(loc,bearing[i]+north,travel[i]);
   reads++;
   v=Geo.elevation(q.lat,q.lon)-alt;
   // The mooring inspection model needs a small seating area for the sinker.
   // Keep the centre depth and the measured bed beyond the 12–24 m blend.
   if(mooring){
    const s=Nav.clamp((travel[i]-12)/12,0,1);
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
   if(!split&&!simulated&&r2<525*525){
    // Measure actual error at all four edge midpoints and across the original
    // diagonal. Coordinate weights matter because the lattice is nonlinear.
    const u=(xyz[mid*3]-xyz[a*3])/(xyz[c*3]-xyz[a*3]);
    const v=(xyz[mid*3+2]-xyz[a*3+2])/(xyz[b*3+2]-xyz[a*3+2]);
    const A=sample(a),B=sample(b),C=sample(c),D=sample(d);
    const estimate=u+v<=1?(1-u-v)*A+u*C+v*B:(u+v-1)*D+(1-u)*B+(1-v)*C;
    const limit=.016+.0018*Math.sqrt(r2);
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
 return function rebuild(center,mode,kind,frameNorth,theme){
  loc=center;north=frameNorth;
  mooring=theme==='mooring';
  simulated=kind!=='grid';
  alt=Geo.elevation(loc.lat,loc.lon);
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
// During a fast crossing the near grid can pass beneath Puka in a fraction
// of a second. Extend its edges out to 3.4 km with coarser geographic samples.
// Both LODs use actual metre offsets, even when the gear changes mid-turn.
function distantBed(scene,floor){
 const segments=30,rows=17,columns=segments*4,geo=new T.BufferGeometry();
 const coords=new T.BufferAttribute(new Float32Array((rows+1)*columns*3),3);
 const indices=[],nodes=[];
 for(let j=0;j<=rows;j++)for(let i=0;i<columns;i++){
  const side=Math.floor(i/segments),s=i%segments/segments*2-1;
  const r=640+68*j+5.6*j*j;
  const x=[s,1,-s,-1][side]*r,z=[-1,s,1,-s][side]*r;
  const k=j*columns+i,b=j*columns+(i+1)%columns;
  coords.setXYZ(k,x,0,z);
  nodes.push([Math.atan2(x,-z),Math.hypot(x,z)]);
  if(j<rows)indices.push(k,b,k+columns,b,b+columns,k+columns);
 }
 geo.setAttribute('position',coords);geo.setIndex(indices);
 const ring=new T.Mesh(geo,floor.material);
 ring.name='OuterBathymetry';ring.frustumCulled=false;ring.visible=false;scene.add(ring);
 return function extend(show,loc,north,reset){
  if(!show){ring.visible=false;return;}
  ring.position.y=floor.position.y;
  if(!ring.visible||reset){
   const a=floor.userData.centerElevation;
   for(let k=0;k<nodes.length;k++){
    const [heading,r]=nodes[k],p=Nav.step(loc,north+heading,r);
    const y=Math.min(-.25,Geo.elevation(p.lat,p.lon));
    coords.setY(k,y-a);
   }
   coords.needsUpdate=true;geo.computeVertexNormals();
  }
  ring.visible=true;
 };
}
function ocean(scene){
 const U={};for(let [k,v] of Object.entries({waterTex:noise(),preserved:0,patina:null,explore:0,t:0,shine:1,ice:0,deep:0,top:1,slide:new T.Vector2(),sightLine:new T.Vector4(0,0,0,0),sea:null,foam:null,abyss:null,sand:null})) U[k]={value:v};
 U.passage={value:0};U.district={value:0};U.sediment={value:0};U.shadeMap={value:null};U.shadeOrigin={value:new T.Vector2()};
 const sky=new T.Mesh(new T.SphereGeometry(980,36,24),new T.ShaderMaterial({uniforms:U,vertexShader:vertex,fragmentShader:skyFrag,side:T.BackSide,depthWrite:false}));
 sky.renderOrder=-50;scene.add(sky);
 // Nonlinear spacing puts most triangles within 15 scene units of the player.
 const N=120,g=new T.PlaneGeometry(2,2,N,N);g.rotateX(-Math.PI/2);
 const pos=g.attributes.position,expand=x=>x*(12+112*x*x+516*x**4);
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
 const flecks=new T.BufferGeometry(),seeds=new Float32Array(1380*3);
 let seed=1903;
 for(let i=0;i<seeds.length;i++)seeds[i]=(seed=Math.imul(seed,16807)>>>0)/4294967296;
 flecks.setAttribute('position',new T.BufferAttribute(seeds,3));
 const motes=new T.Points(flecks,new T.ShaderMaterial({
  transparent:true,depthWrite:false,uniforms:{origin:{value:new T.Vector3()},t:U.t},
  vertexShader:`uniform vec3 origin;uniform float t;varying float a;
  void main(){
   float span=position.x<.53?46.:143.;
   vec3 p=mod(position.yzx*vec3(43.11,12.37,1.)*span-origin+vec3(.09*sin(t*.46+position.y*6.),.057*t,0.),span)-span*.5;
   vec4 v=modelViewMatrix*vec4(p,1.);
   float r=length(p);
   gl_Position=projectionMatrix*v;
   gl_PointSize=clamp((16.+position.z*53.)*span*.024/max(1.,-v.z),1.45,5.);
   a=(1.-smoothstep(span*.23,span*.49,r))*smoothstep(2.,7.,r)*(.13+.46*position.y);
  }`,
  fragmentShader:`varying float a;void main(){
    float r=length(gl_PointCoord-.5);
    gl_FragColor=vec4(.76,.96,1.,a*(1.-smoothstep(.03,.5,r)));
  }`
 }));motes.frustumCulled=false;scene.add(motes);
 // Share far relief with instanced props so that each reef stays on its rock.
 const atlas=new Uint8Array(65*65),shelf=new T.DataTexture(atlas,65,65,T.RedFormat);
 shelf.magFilter=shelf.minFilter=T.LinearFilter;
 U.shelf={value:shelf};
 const rebuild=adaptiveBed(floor,N,atlas);
 const extend=distantBed(scene,floor);
 let area,style,offsetX=1e6,offsetZ=1e6;
 function shift(x,z,loc,bed,mode,force,theme="",kind="grid",frameNorth=0){
  if(mode!==area||theme!==style){
   style=theme;area=mode;let pal=palettes[theme]||palettes[mode]||palettes.uraga;
   ['abyss','sea','foam','sand'].forEach((k,i)=>U[k].value=new T.Color(pal[i]).convertLinearToSRGB());
   U.ice.value=mode.startsWith('polar')?1:0;
   U.sediment.value=mode==='river'?1:mode==='lake'||U.ice.value?2:mode==='deep'||mode==='trench'?3:0;
   U.deep.value=['deep','vent','trench','wreck','myth'].includes(mode)?1:0;
   if(['volcano','smokers','midwater','hadal','palace'].includes(theme))U.deep.value=1;
   U.shine.value=1-(theme?.50:.76)*U.deep.value;
   if(mode==='trench'||theme==='hadal')U.shine.value=.37;
   U.preserved.value=theme==='preserved'?1:0;
   U.explore.value=theme==='research'||theme==='smokers'?1:0;
   U.patina.value=U.preserved.value||U.explore.value?PukaWreck.relief():U.waterTex.value;
   if(U.preserved.value)U.shine.value=.49;
   scene.fog=new T.FogExp2(pal[1],mode==='wreck'?.026:.013);
   force=true;
  }
  // The centre and the depth readout refer to the same loaded grid. In a
  // vertical dive only the transform changes. On a swim resample the grid.
  const redraw=force||loc.lat!==offsetX||loc.lon!==offsetZ;
  if(redraw){
   offsetX=loc.lat;offsetZ=loc.lon;
   rebuild(loc,area,kind,frameNorth,theme);
   shelf.needsUpdate=true;
  }
  U.slide.value.set(x,z);
  floor.position.y=-bed;
  floor.visible=bed<910+U.passage.value*2300;
  extend(kind==='grid'&&floor.visible&&U.passage.value>.065,loc,frameNorth,redraw);
 }
 return {U,shift,update(t,loc,x,z,fast,camera,comfort=false){
  sky.position.copy(camera.position);
  U.t.value=t;
  U.top.value=Math.max(.15,loc.depth-camera.position.y);
  dust.visible=!comfort;
  dust.material.uniforms.s.value.set(x,-loc.depth,z);
  dust.material.uniforms.scale.value=Math.min(1.45,innerHeight/800);
  part.setDrawRange(0,fast?110:num);
  // Fixed points in a water volume provide parallax when both boundaries are
  // out of sight. No billboard streaks, speed multiplier or camera-relative drift.
  motes.material.uniforms.origin.value.set(x,-loc.depth,z);
 }};
}
const height=()=>0;
window.Ocean={ocean,height,wreckBed,waterColumn};
})();
