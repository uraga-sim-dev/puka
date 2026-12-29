// Blender 4.5 mesh streaming for the 15 featured wrecks. No HTTP or workers.
// The two gzip streams per ship are ordinary local scripts to support opening index.html from disk.
(()=>{
'use strict';
const T=THREE;
const selected=new Set('titanic yamato hiei bismarck north-endurance kirishima musashi akagi kaga north-hood north-lusitania britannic north-andrea-doria north-erebus north-terror'.split(' '));
const timber=new Set(['north-endurance','north-erebus','north-terror']);
const requests=new Map();
const names=id=>'data/wreck-models/'+id+'.js';
function load(id,lod){
 const key=id+'.'+lod;
 if(requests.has(key))return requests.get(key).promise;
 let resolve,reject;
 const promise=new Promise((ok,err)=>{resolve=ok;reject=err});
 requests.set(key,{promise,resolve,reject});
 const script=document.createElement('script');
 script.src=names(key);
 script.onerror=()=>{script.remove();requests.delete(key);reject(Error('Missing local geometry '+key));};
 script.onload=()=>script.remove();
 document.head.append(script);
 return promise;
}
async function receive(ship,lod,data){
 const key=ship+'.'+lod,req=requests.get(key);
 if(!req)return;
 try{
  const bytes=typeof Uint8Array.fromBase64==='function'?Uint8Array.fromBase64(data):Uint8Array.from(atob(data),s=>s.charCodeAt(0));
  const source=new Blob([bytes]).stream().pipeThrough(new DecompressionStream('gzip'));
  const b=await new Response(source).arrayBuffer();
  const [magic,n,k,scale]=new Uint32Array(b,0,4);
  if(magic!==0x31424b50||n>1000000||b.byteLength!==16+n*14+k*4||scale!==3000||k%3)throw Error('Invalid local mesh '+key);
  const p=new Int16Array(b,16,n*3),a=new Float32Array(p.length);
  for(let i=0;i<p.length;i++){if(i>2)p[i]+=p[i-3];a[i]=p[i]/scale;}
  const nm=new Int8Array(b,16+n*6,n*4),al=new Uint8Array(b,16+n*10,n*4);
  const start=16+14*n;
  const ix=new Uint32Array(start%4?b.slice(start):b,start%4?0:start,k);
  for(let i=1;i<k;i++){ix[i]+=ix[i-1];if(ix[i]>=n)throw Error('Invalid vertex index');}
  req.resolve({a,nm,al,ix});
 }catch(e){req.reject(e)}
 finally{requests.delete(key)}
}
function buffer(d){
 const g=new T.BufferGeometry();
 g.setAttribute('position',new T.BufferAttribute(d.a,3));
 g.setAttribute('bend',new T.BufferAttribute(d.nm,4,true));
 g.setAttribute('stain',new T.BufferAttribute(d.al,4,true));
 g.setIndex(new T.BufferAttribute(d.ix,1));g.computeBoundingSphere();return g;
}
// A seamless, original material atlas. R is layered pigment, G is coarse pits,
// B and A are the signed slopes of fine accretion. All fields occupy ship space.
let atlas;
function relief(){
 if(atlas)return atlas;
 const w=512,N=w*w,M=w-1,pix=new Uint8Array(N*4),a=new Float32Array(N),b=new Float32Array(N),c=new Float32Array(N);
 let x=38741247;
 function noise(){x=Math.imul(x,1664525)+1013904223>>>0;return x/4294967296-.5}
 for(let j=4;j<=w;j*=2){
  const g=Float32Array.from({length:j*j},noise),q=j-1;
  for(let v=0;v<w;v++){
   const y=v*j/w,h=Math.floor(y);let t=y-h;t=t*t*(3-2*t);
   const d=h*j,e=((h+1)&q)*j;
   for(let u=0,i=v*w;u<w;u++,i++){
    const z=u*j/w,k=z|0,l=(k+1)&q;let s=z-k;s=s*s*(3-2*s);
    const r=(g[d+k]*(1-s)+g[d+l]*s)*(1-t)+(g[e+k]*(1-s)+g[e+l]*s)*t;
    a[i]+=r*(j<128?.57:.34);
    if(j>16)b[i]+=.63*r;
    c[i]+=r*(j<64?.55:j<256?.37:.13);
   }
  }
 }
 const byte=n=>Math.min(255,Math.max(0,128+n*128));
 for(let i=0;i<N;i++){
  const u=i&M,v=i-u;
  pix[i*4]=byte(a[i]);pix[i*4+1]=byte(b[i]);
  pix[i*4+2]=byte((c[v+((u+1)&M)]-c[v+((u-1)&M)])*3.1);
  pix[i*4+3]=byte((c[(i+w)%N]-c[(i+N-w)%N])*3.1);
 }
 atlas=new T.DataTexture(pix,w,w);atlas.wrapS=atlas.wrapT=T.RepeatWrapping;
 atlas.magFilter=T.LinearFilter;atlas.minFilter=T.LinearMipmapLinearFilter;atlas.generateMipmaps=true;atlas.anisotropy=4;atlas.needsUpdate=true;
 return atlas;
}
const vert=`
attribute vec4 bend,stain;
varying vec3 p,N,E;
varying vec2 foot;varying vec3 viewRay;
varying vec4 paint;
varying float type;
void main(){
 p=position;
 vec4 world=modelMatrix*vec4(p,1.);
 E=transpose(mat3(modelMatrix))*(cameraPosition-world.xyz);
 foot=(mat3(modelMatrix)*p).xz+vec2(0.,-14.);
 viewRay=world.xyz-cameraPosition;
 N=bend.xyz;
 type=bend.w*127.;
 paint=stain;
 gl_Position=projectionMatrix*viewMatrix*world;
}`;
const frag=`
uniform float wood,phase,ironBand;
uniform vec2 resolution;
uniform sampler2D patina;
varying vec3 p,N,E;
varying vec2 foot;varying vec3 viewRay;
varying vec4 paint;
varying float type;
${Ocean.wreckBed}
float line(float x,float w){
 float s=abs(fract(x+.5)-.5);
 float f=clamp(fwidth(x)*.7,.001,.52);
 return 1.-smoothstep(w-f,w+f,s);
}
float hash(float x){return fract(sin(x*213.931)*14413.097);}
void main(){
 float d=length(E);
 if(type>.5&&type<1.5){
  vec3 base=siltLight(foot,normalize(viewRay),d);
  vec3 deriv=normalize(cross(dFdx(p),dFdy(p)));
  float lit=clamp(dot(deriv,normalize(vec3(-.47,.74,.54))),0.,1.);
  float edge=smoothstep(.009,.14,p.y)*smoothstep(.12,1.1,min(10.48-abs(p.x),3.3-abs(p.z)));
  float shade=.57+.38*lit+.12*texture2D(patina,p.xz*.73).g;
  shade*=.31+.69*paint.a;
  shade*=clamp(paint.r*1.87+.072,.56,1.);
  shade*=.82+.18*paint.g*2.42;
  vec3 col=mix(base,base*shade,edge);
  gl_FragColor=vec4(col,1.);return;
 }
 vec3 eye=normalize(E);
 vec3 face=normalize(cross(dFdx(p),dFdy(p)));
 vec3 n=normalize(mix(face,N*sign(dot(N,face)),type>0.5?.43:.27));
 vec3 weight=pow(abs(n),vec3(5.));
 weight/=max(.0001,weight.x+weight.y+weight.z);
 vec3 coords=p*1.72;
 vec4 X=texture2D(patina,coords.zy),Y=texture2D(patina,coords.xz),Z=texture2D(patina,coords.xy);
 vec4 grain=X*weight.x+Y*weight.y+Z*weight.z;
 vec3 bump=vec3(0.,X.a-.5,X.b-.5)*weight.x+vec3(Y.b-.5,0.,Y.a-.5)*weight.y+vec3(Z.b-.5,Z.a-.5,0.)*weight.z;
 vec2 q=vec2(p.x+.38*p.z,p.y+.19*p.z);
 vec4 m=texture2D(patina,q*.194+phase);
 vec4 bleed=texture2D(patina,vec2((p.x+.66*p.z)*.79,(p.y+.19*p.z)*.053)+m.gb*.022);
 float wet=.52*bleed.r+.27*bleed.g+.21*grain.r;
 float pat=.64*m.r+.36*grain.r;
 float crust=smoothstep(.45,.74,.44*wet+.56*pat);

 vec3 color=paint.rgb;
 float ao=paint.a;
 float dust=smoothstep(.34,.82,n.y+grain.r*.48-.26)*smoothstep(.28,.59,m.g+grain.g*.24);
 if(type<.5){
   // Interrupted sheet laps and rivet courses on the hull, narrow timbers on polar vessels.
   vec2 plate=vec2(p.x+.15*p.z,p.y+.018*sin(p.x*4.)+.012*(m.r-.5));
   plate=mix(plate,p.xz,step(.62,weight.y));
   plate=mix(plate,p.zy,step(.62,weight.x));
   vec2 grid=plate*vec2(.81,mix(3.9,12.8,wood));
   grid.x+=floor(grid.y)*.41;
   float div=max(line(grid.x,.003),line(grid.y,.014));
   float rivet=length(vec2(fract(plate.x*14.8)-.5,(fract(grid.y)-.072)*3.7));
   float vis=1.-smoothstep(.045,.43,fwidth(grid.y));
   float seams=1.-.4*div*vis+.16*line(grid.y-.026,.015)*vis;
   vec3 aged=mix(vec3(.18,.196,.172),vec3(.48,.237,.106),clamp(.47+wet*.63,0.,1.));
   float course=ironBand*(1.-smoothstep(.21,.48,abs(p.y-.73+(m.b-.5)*.12)))*smoothstep(1.,1.5,abs(p.z));
   color=mix(color,vec3(.617,.281,.134),course*(.31+.44*bleed.g));
   float alloy=smoothstep(.055,.29,color.r-color.b)*smoothstep(.51,.76,color.r);
   vec3 base=mix(color*vec3(1.04,.99,.93),aged,.68*crust*(1.-.91*alloy));
   base=mix(base,vec3(.27,.36,.32),.59*smoothstep(.65,.94,m.g+.25*(grain.g-.5)));
   base+=vec3(.23,.11,.061)*smoothstep(.58,.91,wet+.14*grain.r);
   if(wood>.5){
     float grainline=texture2D(patina,vec2(plate.x*.238,plate.y*4.72+.074*m.b)).g;
     base=mix(color,vec3(.37,.254,.142),.23)*(.61+.65*grainline+.23*m.g);
     base+=.12*vec3(.57,.46,.31)*crust;
   }
   color=base*seams;
   color+=.177*(1.-smoothstep(.076,.16,rivet))*vis*(1.-wood);
   color=mix(color,vec3(.59,.506,.39),.47*dust*(1.-alloy));
   n=normalize(n+bump*(.29+.51*crust));
 }else if(type<1.5){
   color=vec3(.418,.397,.345)*(.87+.32*m.g+.22*grain.g);
   n=normalize(n+.51*bump);
 }else if(type<2.5){
   color=mix(color,vec3(.68,.53,.36),.37)*.79;
   n=normalize(n+.25*bump);
 }else{
   color=mix(color,vec3(.36,.16,.058),.42);
   n=normalize(n+.56*bump);
 }
 color*=.58+.48*grain.r+.37*grain.g;
 vec3 key=normalize(vec3(-.47,.79,.55));
 vec3 rim=normalize(vec3(.54,.39,-.86));
 vec3 side=normalize(vec3(.97,.18,.27));
 float lambert=clamp(dot(key,n),0.,1.);
 float lamp=pow(max(0.,dot(eye,n)),.83);
 float back=pow(max(0.,dot(rim,n)),1.6);
 float glint=pow(max(0.,dot(n,normalize(key+eye))),14.);
 vec3 light=vec3(.126,.213,.267)+vec3(1.03,.98,.816)*lambert+vec3(.47,.59,.66)*lamp+vec3(.11,.23,.25)*max(0.,dot(n,side));
 light+=vec3(.32,.71,.79)*back;
 color=color*light*(.18+.86*ao)+vec3(.19,.203,.164)*glint*ao;
 color+=vec3(.035,.133,.145)*pow(1.-max(.0,dot(eye,n)),3.)*ao;
 color*=.96+.051*grain.g;
 float lens=1.-smoothstep(.58,1.,dot(eye,normalize(vec3(.0,.32,1.))));
 vec3 mist=mix(vec3(.016,.142,.182),vec3(.06,.275,.323),.5+.5*eye.y);
 float transmission=exp(-.024*max(0.,d-7.));
 color*=mix(vec3(.86,1.,1.07),vec3(1.17,1.06,.996),smoothstep(.07,.92,lamp)*.54+.46*lambert);
 color*=.85+.15*smoothstep(.01,.43,p.y);
 color=mix(mist,color,transmission);
 color*=1.018-.078*lens;
 vec2 uvClip=gl_FragCoord.xy / resolution;
 color*=1.0-.18*pow(clamp(length(uvClip-.5)*1.5,0.,1.),2.);
 color+=vec3(.012,.025,.03)*(1.-lamp);
 gl_FragColor=vec4(color,1.);
}`;

function make(s){
 if(!selected.has(s.id)||!window.DecompressionStream)return HistorySea.make(s.id);
 const group=new T.Group(),cache={},pending={},u=group.userData;
 group.name=s.en;
 const mat=new T.ShaderMaterial({vertexShader:vert,fragmentShader:frag,side:T.DoubleSide,uniforms:{
  patina:{value:relief()},resolution:{value:new T.Vector2(1,1)},wood:{value:+timber.has(s.id)},ironBand:{value:+(s.id==='hiei')}, phase:{value:s.depth%17*.23}
 }});
 let active,wanted='far',disposed=false,failed=false;
 function show(lod){
  if(disposed||!cache[lod]||active===cache[lod])return;
  if(active)active.visible=false;
  active=cache[lod];active.visible=true;u.lod=lod;
 }
 function request(lod){
  if(disposed||failed||pending[lod])return pending[lod];
  pending[lod]=load(s.id,lod).then(data=>{
   if(disposed||failed)return;
   const mesh=new T.Mesh(buffer(data),mat);
   mesh.visible=false;mesh.name=s.id+'/'+lod;group.add(mesh);cache[lod]=mesh;
   if(!active||lod===wanted)show(lod);
  }).catch(err=>{
   if(disposed)return;
   console.warn(err.message);failed=true;
   if(!active){
    group.add(HistorySea.make(s.id));u.lod='fallback';mat.dispose();
   }
  });
  return pending[lod];
 }
 const eye=new T.Vector3();
 u.updateLOD=(cam,renderer)=>{
  renderer.getDrawingBufferSize(mat.uniforms.resolution.value);
  if(disposed||failed)return;
  group.worldToLocal(eye.copy(cam.position));
  const d=Math.hypot(eye.x-Math.min(9.4,Math.max(-9.4,eye.x)),eye.y-1,eye.z)/cam.zoom;
  // Two thresholds keep the level stable as the float hovers at the boundary.
  wanted=d<(wanted==='close'?20:18.6)?'close':'far';
  if(cache[wanted])show(wanted);else request(wanted);
 };
 u.ready=async()=>{await request(wanted);return u.lod};
 u.retire=()=>{disposed=true;if(!active)mat.dispose()};
 request('far');
 return group;
}
window.PukaWreck={make,receive,selected,relief};
})();

