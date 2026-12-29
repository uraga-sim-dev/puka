// Local Blender exhibits. Compressed meshes, including a contact-shadow map for the sand.
// Visiting the same design elsewhere reuses the geometry with a different patina.
(()=>{
'use strict';
const T=THREE;
const common={'net-kitahon':['net-nsl',.94,.08],'net-basslink':['net-nsl',1.08,.61],
 'net-kaombo':['net-ormen',.94,.91],'net-ichthys':['net-langeled',.93,.52],
 'sea-rift':['rise',1,.27]};
const pending=new Map();
function fetchLocal(id,lod){
 const key=id+'.'+lod;
 if(pending.has(key))return pending.get(key).promise;
 let ok,fail;
 const promise=new Promise((resolve,reject)=>{ok=resolve;fail=reject});
 pending.set(key,{promise,ok,fail});
 const script=document.createElement('script');
 script.src='data/exhibits/'+key+'.js';
 script.onerror=()=>{script.remove();pending.delete(key);fail(Error('Missing local exhibit '+key))};
 script.onload=()=>script.remove();
 document.head.append(script);return promise;
}
async function put(id,lod,data){
 const key=id+'.'+lod,r=pending.get(key);if(!r)return;
 try{
  const bytes=Uint8Array.fromBase64?Uint8Array.fromBase64(data):Uint8Array.from(atob(data),s=>s.charCodeAt(0));
  const b=await new Response(new Blob([bytes]).stream().pipeThrough(new DecompressionStream('gzip'))).arrayBuffer();
  const [magic,n,k,scale]=new Uint32Array(b,0,4),end=16+n*14+4*k;
  if(magic!==0x31304652||!n||n>1e6||!k||k%3||scale<400||scale>3100||![0,256*192].includes(b.byteLength-end))throw Error('Invalid local exhibit '+key);
  const xyz=new Int16Array(b,16,n*3),a=new Float32Array(n*3);
  for(let i=0;i<xyz.length;i++){if(i>2)xyz[i]+=xyz[i-3];a[i]=xyz[i]/scale;}
  const c=new Uint8Array(b,16+n*6,n*4),norm=new Int8Array(b,16+n*10,n*4);
  const ix=new Uint32Array(b.slice(end-k*4,end));
  for(let i=0;i<k;i++){if(i)ix[i]+=ix[i-1];if(ix[i]>=n)throw Error('Exhibit index out of bounds')}
  r.ok({a,c,norm,ix,shadow:new Uint8Array(b,end)});
 }catch(e){r.fail(e)}finally{pending.delete(key)}
}
function mesh(d,material){
 const g=new T.BufferGeometry();
 g.setAttribute('position',new T.BufferAttribute(d.a,3));
 g.setAttribute('clay',new T.BufferAttribute(d.c,4,true));
 g.setAttribute('vector',new T.BufferAttribute(d.norm,4,true));
 g.setIndex(new T.BufferAttribute(d.ix,1));g.computeBoundingSphere();
 return new T.Mesh(g,material);
}
const vertex=`
 attribute vec4 clay, vector;
 varying vec3 p, normalWS, E;
 varying vec4 paint;
 varying float kind;
 void main(){
  p=position;
  vec4 w=modelMatrix*vec4(p,1.);
  normalWS=mat3(modelMatrix)*vector.xyz;
  paint=clay;kind=127.*vector.w;
  E=cameraPosition-w.xyz;
  gl_Position=projectionMatrix*viewMatrix*w;
 }
`;
const fragment=`
 varying vec3 p,normalWS,E;
 varying vec4 paint;
 varying float kind;
 uniform vec3 tintSea;
 uniform sampler2D pits,water;
 uniform float t,rock,warm,seed,aged,variant,oil;
 uniform vec4 glowA[10],glowB[10];
 void main(){
  float dist=length(E);
  if(dist<.27)discard;
  vec3 n=normalize(normalWS);
  vec3 eye=normalize(E);
  if(dot(n,eye)<0.)n=-n;
  vec3 W=n*n; W*=W; W/=max(.001,W.r+W.g+W.b);
  vec3 q=p+vec3(seed,seed*.82,-seed*.52);
  vec4 X=texture2D(pits,q.zy*1.06),Y=texture2D(pits,q.xz*1.06),Z=texture2D(pits,q.xy*1.06);
  vec4 fine=X*W.x+Y*W.y+Z*W.z;
  vec3 bump=W.x*vec3(0.,X.a-.5,X.b-.5)+W.y*vec3(Y.b-.5,0.,Y.a-.5)+W.z*vec3(Z.b-.5,Z.a-.5,0.);
  vec2 panel=vec2(q.x+.62*q.z,q.y-.33*q.z);
  vec4 base=texture2D(pits,panel*.21);
  vec4 longGrain=texture2D(pits,vec2(q.x+q.z*.67,q.y*.068)*.89+base.rg*.018);
  float grain=fine.g;
  float age=.34*base.r+.36*fine.r+.3*longGrain.r;
  float salt=smoothstep(.56,.77,age+.09*grain);
  vec3 c=paint.rgb;
  float ao=paint.a;
  float sheen=0.;
  float sediment=smoothstep(.35,.9,n.y+grain*.36-.21)*smoothstep(.34,.78,.61*base.r+.56*fine.r);
  if(rock>.5){
    float mineral=smoothstep(.50,.84,.52*base.r+.27*grain+.31*fine.r);
    float strata=sin(p.y*55.+4.6*base.r+9.*fine.r)*.064;
    float scale=1.-smoothstep(.1,.45,fwidth(p.y)*55.);
    float living=smoothstep(.33,.64,c.r-c.b)+smoothstep(.62,.88,c.r)*smoothstep(.62,.87,c.g);
    c*=.78+.14*base.g+.28*fine.r+.18*grain+strata*scale;
    c=mix(c,mix(vec3(.28,.243,.21),vec3(.66,.48,.24),min(.98,rock-1.)),.37*mineral*(1.-min(1.,living)));
    c=mix(c,vec3(.49,.474,.425),.28*sediment*(1.-min(1.,living)));
    n=normalize(n+bump*(.81-.53*min(1.,living)));
  }else if(kind<.5){
    float bright=smoothstep(.27,.64,max(c.g,c.r));
    float band=smoothstep(.12,.49,c.r-c.b);
    if(oil>.5)c.g*=1.-.39*band;
    else c*=mix(vec3(1.),vec3(.72,1.043,1.09),variant*(1.-band*.71));
    float patina=(.42+.54*aged)*salt;
    float rust=smoothstep(.46,.81,.35*base.r+.51*longGrain.r+.23*fine.g);
    float moss=smoothstep(.55,.82,base.g+.23*grain);
    float foot=1.-smoothstep(.13,.49+.28*variant,p.y+.095*base.r);
    float worn=patina*(.27+.73*bright);
    c=mix(c,vec3(.216,.238,.18),worn*.46);
    c=mix(c,vec3(.46,.202,.079)*(.74+.55*grain),rust*worn);
    c=mix(c,vec3(.16,.26,.15),aged*.48*moss);
    c=mix(c,vec3(.56,.489,.357),(.41*sediment+.29*foot)*(.42+.53*aged));
    c*=.91+.18*grain+.12*(fine.r-.5);
    n=normalize(n+bump*(.089+.26*aged+.52*patina));
    sheen=(.86-.51*aged)*(1.-worn)*(1.-.61*sediment);
  }else{
    float colony=texture2D(pits,q.xz*.14+q.y*.095).r;
    if(variant>.0&&kind<1.5&&colony<.37*variant)discard;
    c=mix(c,c*vec3(.73,1.05,.72),variant*colony);
    c*=.71+.37*fine.g+.18*base.g;
    n=normalize(n+.35*bump);
  }
  vec3 key=normalize(vec3(-.4,.85,.37)),rim=normalize(vec3(.61,.3,-.79));
  float sun=max(0.,dot(key,n));
  float light=pow(max(0.,dot(eye,n)),1.52);
  float edge=pow(max(0.,dot(rim,n)),1.47);
  float glint=pow(max(0.,dot(n,normalize(eye+key))),39.);
  float view=pow(1.-max(0.,dot(n,eye)),3.);
  vec2 uv=p.xz*.098+p.y*vec2(.015,-.044)+t*vec2(.008,-.007);
  float sparkle=texture2D(water,uv).r+.39*texture2D(water,uv.yx*1.31).r;
  vec3 irradiance=vec3(.16,.252,.295)+vec3(.74,.694,.571)*sun+vec3(.359,.377,.39)*light+vec3(.17,.414,.46)*edge;
  irradiance+=vec3(.11,.214,.21)*sparkle*(.18+.82*warm);
  vec3 outColor=c*irradiance*(.14+.87*ao);
  outColor+=glint*(.065+.47*sheen)*ao*vec3(.85,.96,1.);
  outColor+=vec3(.035,.123,.161)*view*ao*(.67+sheen);
  if(rock>.5&&rock<1.5){
    float flux=0.;
    for(int i=0;i<10;i++){
     vec3 start=glowA[i].xyz,delta=glowB[i].xyz-start;
     vec3 rel=p-start;
     float u=clamp(dot(delta,rel)/max(.0001,dot(delta,delta)),0.,1.);
     float r=length(rel-u*delta)/max(.01,glowA[i].w);
     flux=max(flux,exp(-r*r*.55));
    }
    outColor+=vec3(1.,.31,.048)*flux*(.53+.45*base.r+.34*grain)*(.53+.52*ao);
   }
   outColor=mix(outColor,tintSea,1.-exp(-(.00131+.00078*warm)*dist*dist));
  gl_FragColor=vec4(outColor,1.);
 }`;

function mount(root,site,U){
 if(!root||!site||!window.DecompressionStream)return;
 const fixed=[];root.traverse(m=>{if(m.userData.bake)fixed.push(m)});
 if(!fixed.length)return;
 const [id,scale,variant]=common[site.id]||[site.id,1,0];
 const rock=id==='sea-axial'?1:id==='rise'?2:0;
 if(!rock&&!/^(net|civil)-[a-z]+$/.test(id))return;
 const u=root.userData,cache={},tasks={},eye=new T.Vector3();
 const sand=root.getObjectByName('Sediment');
 const glow=index=>Array.from({length:10},(_,i)=>{
   const v=u.rifts?.[i],a=v?.[index];
   return a?new T.Vector4(a.x,a.y,a.z,v[2]):new T.Vector4(0,-50,0,0);
 });
 const material=new T.ShaderMaterial({vertexShader:vertex,fragmentShader:fragment,side:T.DoubleSide,uniforms:{
  glowA:{value:glow(0)},glowB:{value:glow(1)},pits:{value:PukaWreck.relief()},water:U.waterTex,t:U.t,tintSea:U.sea,
  warm:{value:0},rock:{value:rock},aged:{value:id.startsWith('civil-')?.81:.22},
  seed:{value:[...site.id].reduce((a,b)=>(a*31+b.charCodeAt(0))%1237,0)/139},
  variant:{value:variant},oil:{value:+(site.id==='net-kaombo')}
 }});
 root.scale.setScalar(scale);
 let disposed=false,active,shade,wanted='far';
 u.design=id;
 const note=(point,ja,en,body=site.spec||site.note)=>(u.notes??=[]).push({point:new T.Vector3(...point),title:[ja,en],body});
 if(id==='net-neptune'){
  note([.53,2.43,-.1],'流速計','Current profiler',['ななめ上に音を出すよ。海の中の小さな粒から返ってくる音の変化で、水の流れる向きと速さがわかるんだ。','It sends sound upward at an angle. Echoes from tiny particles reveal how fast the water moves and in which direction.']);
 }
 if(id==='net-donet'){
  note([-1.86,.68,1.36],'地震計','Seismometer',['海の底がいつ、どの向きに、どれくらいゆれたかを記録するよ。','Records when the seabed shakes, how strongly and in which direction.']);
  note([.49,2.23,.17],'津波計（水圧計）','Tsunami pressure gauge',['津波が通ると、上にある水の重さが変わるよ。押す力の小さなちがいを感じとるんだ。','The weight of water above the seabed changes as a tsunami passes. A pressure gauge senses even small changes.']);
  note([.72,2.68,.17],'水温計','Thermometer',['細い先で水の温度をはかるよ。温度の変化は、水圧の記録を調べるときの手がかりにもなるんだ。','The tip measures water temperature. Changes help scientists interpret the pressure readings.']);
 }
 if(!rock&&!u.notes?.length){
  const labels={
   power:[.1,.61,.43,'電力ケーブル','Power cable'],pipe:[1.4,1.03,.43,'管のつなぎ目','Pipe joint'],offshore:[.81,1.29,.74,'海底の設備','Subsea frame'],
   reef:[1.23,3,.93,'鋼鉄のわく','Steel frame'],jetty:[0,2.41,0,'桟橋のくい','Jetty piles'],buoy:[0,1.43,0,'鎖のつなぎ方','Chain links'],mooring:[0,1.43,0,'係留ロープ','Mooring line'],
   monopile:[0,1.56,1,'一本のくい','Monopile'],pier:[0,1.33,1.81,'橋を支える土台','Pier base'],tunnel:[0,2.02,.42,'海底の下の断面','Tunnel section'],lighthouse:[0,1.43,0,'ねじぐい','Screw piles'],
   pen:[0,2.41,0,'いけすの網','Net pen'],setnet:[0,1.41,0,'魚を案内する網','Leader net'],intake:[1.47,1.9,.27,'取水口の格子','Intake screen'],lock:[0,2.67,0,'水門','Lock gates'],ladder:[0,1.25,0,'水の階段','Fish ladder']
  };
  const [x,y,z,ja,en]=labels[site.subkind||site.kind]||[0,1,0,site.ja,site.en];
  note([x,y,z],ja,en);
 }
 function show(lod){
  if(disposed||!cache[lod]||active===cache[lod])return;
  if(!active)for(const m of fixed)m.visible=false;
  if(active)active.visible=false;
  active=cache[lod];active.visible=true;u.lod=lod;
 }
 function request(lod){
  if(tasks[lod]||disposed)return tasks[lod];
  return tasks[lod]=fetchLocal(id,lod).then(d=>{
    if(disposed)return;
    if(!shade&&sand&&d.shadow.length){
      shade=new T.DataTexture(d.shadow,256,192,T.RedFormat);
      shade.magFilter=shade.minFilter=T.LinearFilter;shade.needsUpdate=true;
      const a=sand.material;
      a.uniforms={...a.uniforms,footprint:{value:shade}};
      a.fragmentShader='uniform sampler2D footprint;\n'+a.fragmentShader.replace('gl_FragColor=vec4(col,1.);',`
       vec2 f=vec2(localSand.x,-localSand.y);
       float shadow=texture2D(footprint,(f*16.+vec2(128.5,96.5))/vec2(256.,192.)).r;
       float edge=1.-smoothstep(.86,1.,max(abs(f.x)/8.,abs(f.y)/6.));
       col*=1.-.84*edge*shadow;
       gl_FragColor=vec4(col,1.);`);
      a.needsUpdate=true;
    }
    const m=mesh(d,material);m.visible=false;m.name=id+'/'+lod;
    root.add(m);cache[lod]=m;
    if(!active||lod===wanted)show(lod);
  }).catch(e=>{if(!disposed){console.warn(e.message);if(!active)u.lod='fallback'}});
 }
 u.updateLOD=cam=>{
  if(disposed)return;
  root.worldToLocal(eye.copy(cam.position));
  const r=rock?Math.hypot(eye.x,eye.z+8,eye.y-2):Math.hypot(eye.x,eye.z,eye.y-1);
  material.uniforms.warm.value=1.-U.deep.value;
  const threshold=rock?18:14.8;
  wanted=r/cam.zoom<threshold+(wanted==='close'?1.65:0)?'close':'far';
  if(cache[wanted])show(wanted);else request(wanted);
 };
 u.ready=async()=>{await request(wanted);return u.lod};
 u.retire=()=>{disposed=true;shade?.dispose();if(!active)material.dispose()};
 // Draw the local guide until the first requested level arrives.
}
window.PukaExhibits={mount,put};
})();

