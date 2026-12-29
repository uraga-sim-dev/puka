// Underwater teaching models. Original geometry, deliberately enlarged.
// The paths shown are local imaginary curves. No routes, asset locations,
// construction drawings or photographs are used to generate these meshes.
(function(){
function make(site){
 const T=THREE, g=new T.Group(), V=(...p)=>new T.Vector3(...p), Y=V(0,1,0);
 const {id,kind,subkind:k}=site,pi=Math.PI,tau=2*pi,sin=Math.sin,cos=Math.cos,S=[-1,1];
 let seed=173;for(const a of id)seed=(seed*33+a.charCodeAt(0))>>>0;
 const rand=()=>((seed=Math.imul(1664525,seed)+1013904223>>>0)/4294967296);
 const ink=0x182733,dark=0x324353,grey=0x677884,steel=0xb1c1c0,light=0xdce0cd,
 gold=0xf1b133,rust=0x925443,orange=0xe86b2e,teal=0x298883,blue=0x2881a9,
 stone=0x838b81,concrete=0xbfbba5,brown=0x805535,moss=0x666f43;
 const parts=[],swimmers=[];
 g.position.set(-1.2,0,-7.5);
 function piece(geo,c,x,y,z){
  const o=new T.Object3D();o.position.set(x,y,z);parts.push([geo,new T.Color(c),o]);return o;
 }
 const box=(c,x,y,z,w,h,d)=>piece(new T.BoxGeometry(w,h,d),c,x,y,z);
 const ball=(c,x,y,z,r)=>piece(new T.SphereGeometry(r,12,8),c,x,y,z);
 const cyl=(c,x,y,z,r,h,b=r,n=18)=>piece(new T.CylinderGeometry(r,b,h,n),c,x,y,z);
 function rod(c,a,b,r,s=r,n=r>.12?20:8){
  const A=V(...a),B=V(...b),mid=A.clone().lerp(B,.5);
  const o=cyl(c,mid.x,mid.y,mid.z,s,A.distanceTo(B),r,n);
  o.quaternion.setFromUnitVectors(Y,B.sub(A).normalize());return o;
 }
 function ring(c,x,y,z,r,w,axis='y',n=24){
  const o=piece(new T.TorusGeometry(r,w,6,n),c,x,y,z);
  if(axis==='y')o.rotation.x=pi/2;if(axis==='x')o.rotation.y=pi/2;
  return o;
 }
 function hose(c,r,...pts){
  return piece(new T.TubeGeometry(new T.CatmullRomCurve3(pts.map(p=>V(...p))),pts.length*5,r,r>.12?14:8),c,0,0,0);
 }
 function flange(c,x,y,z,r,axis='x',n=10){
  const f=(a,b,d)=>axis==='x'?[x+d,y+a,z+b]:axis==='y'?[x+a,y+d,z+b]:[x+a,y+b,z+d];
  rod(c,f(0,0,-.10*r),f(0,0,.1*r),r,r,24);
  for(let i=0;i<n;i++){
   const a=r*.84*cos(i*tau/n),b=r*.84*sin(i*tau/n);
   rod(dark,f(a,b,-.14*r),f(a,b,.14*r),r*.061,r*.061,6);
   rod(steel,f(a,b,.14*r),f(a,b,.17*r),r*.04,r*.04,6);
  }
 }
 // Consolidate all stationary parts into a single indexed draw, preserving
 // cylindrical normals and part colours. No network or texture dependencies.
 function bake(first=0){
  let count=0,idx=0;
  const list=parts.splice(first);
  for(const [m] of list){count+=m.attributes.position.count;idx+=m.index?m.index.count:m.attributes.position.count;}
  const p=new Float32Array(3*count),n=new Float32Array(3*count),rgb=new Float32Array(3*count);
  const indices=new (count>65535?Uint32Array:Uint16Array)(idx);let base=0,at=0;
  for(const [m,c,o] of list){
   o.updateMatrix();m.applyMatrix4(o.matrix);
   const num=m.attributes.position.count;
   p.set(m.attributes.position.array,base*3);n.set(m.attributes.normal.array,base*3);
   const shade=.90+rand()*.15;
   c.multiplyScalar(shade);for(let j=0;j<num;j++)c.toArray(rgb,(base+j)*3);
   if(m.index)for(const j of m.index.array)indices[at++]=base+j;
   else for(let j=0;j<num;j++)indices[at++]=base+j;
   base+=num;m.dispose();
  }
  const m=new T.BufferGeometry();m.setIndex(new T.BufferAttribute(indices,1));
  for(const [name,a] of [['position',p],['normal',n],['color',rgb]])m.setAttribute(name,new T.BufferAttribute(a,3));
  return m;
 }
 function rock(x,y,z,r,c=stone,flat=.69){
  const o=piece(new T.DodecahedronGeometry(r,0),c,x,y,z);
  o.scale.set(1.12+rand()*.5,flat,1);o.rotation.set(rand()*.3,rand()*tau,rand()*.35);return o;
 }
 function cluster(x,y,z,r=.12,c=0xc69c79){
  for(let j=0;j<7;j++){
   const a=j*2.4,d=r*.25*Math.sqrt(j),s=r*(.24+rand()*.33);
   const v=V(x+d*cos(a),y+d*sin(a),z),q=v.clone().add(V(.28*s*cos(a),.38*s*sin(a),s));
   rod(c,v.toArray(),q.toArray(),s,s*.61,6);
   rod(0x493c31,q.toArray(),q.clone().add(V(0,0,.007)).toArray(),s*.34,s*.34,5);
  }
 }
 function coral(x,y,z,r){
  const c=[0xe68c49,0xe77c82,0xb598dd,0xeba850,0xe9744f][Math.floor(rand()*5)];
  for(let i=0;i<6;i++){
   let u=x+(i-2.5)*r*.18,v=y+(.54+rand()*.45)*r,w=z+.2*r*sin(i*3.5);
   rod(c,[x,y,z],[u,v,w],r*.119,r*.05,6);
   rod(c,[u,v,w],[u+.13*r,v+.22*r,w],r*.061,r*.038,6);
   rod(c,[u,v-.04*r,w],[u-.15*r,v+.13*r,w+.06*r],r*.061,r*.042,6);
  }
 }
 // One passing visitor per teaching scene, never a group.
 let visitor=false;
 function school(x,y,z,width){
  if(visitor)return;
  visitor=true;
  const start=parts.length;
  const col=k==='pen'||k==='ladder'?0x78a6b8:0xf8b73c;
  ball(col,0,0,0,.137).scale.set(1.94,.93,.47);
  rod(col,[-.134,0,0],[-.385,0,0],.034,.13,4).scale.z=.31;
  for(const s of S)ball(ink,.16,.022,s*.044,.022);
  if(k!=='pen')ball(ink,-.038,0,0,.069).scale.set(.58,1.91,1.01);
  const m=new T.Mesh(bake(start),new T.MeshStandardMaterial({vertexColors:true,roughness:.58,emissive:0x102020}));
  g.add(m);swimmers.push([m,x,y,z]);m.position.set(x,y,z);
 }
 function cable(c,r,s,y,z=0){
  hose(c,r,[s*1.92,y,z],[s*2.6,y*.67,z],[s*3.44,r+.045,z-.22],[s*4.55,r+.013,z-.9],[s*5.39,r-.085,z-1.1],[s*6.37,-.64,z-1.41]);
 }
 function inlineUnit(){
  const branch=id==='net-palau',seismic=kind==='observe',y=.52,z=-.16;
  const accent=id==='net-nnet'?orange:id==='net-snet'?gold:branch?teal:0xc49e5a;
  const shaft=(c,x1,x2,r,b=r)=>rod(c,[x1,y,z],[x2,y,z],r,b,32);
  shaft(seismic?0xb97b49:0x9daeb0,-1.17,1.17,.43);
  // Splined guards around the tapered sleeves, with a narrow circumferential seal.
  for(const s of S)for(let j=0;j<12;j++){
   let a=j*tau/12;
   rod(j%3?grey:steel,[s*1.158,y+.394*cos(a),z+.394*sin(a)],[s*1.478,y+.25*cos(a),z+.25*sin(a)],.026,.019,6);
  }
  for(const s of S){
   shaft(accent,.61*s,1.06*s,.453);
   for(const x of [.49,.61,.98])shaft(ink,s*x,s*(x+.031),.46);
   flange(steel,1.114*s,y,z,.52,'x',14);
   shaft(dark,s*1.15,s*1.34,.41,.313);
   shaft(grey,s*1.32,s*1.53,.316,.23);
   shaft(ink,s*1.48,s*2.11,.246,.116);
   for(let j=0;j<7;j++)shaft(j===0?gold:dark,s*(1.5+j*.084),s*(1.55+j*.084),.256-j*.018);
   if(seismic){
    // Split clamp for the cable coupling.
    for(const q of S){
     box(steel,s*1.39,y+q*.216,z,.24,.122,.39);
     for(const b of S)cyl(dark,s*1.39,y+q*.269,z+b*.135,.037,.065,.037,6);
    }
   }
   cable(ink,.113,s,y,z);
   // Two tapering rows of cable armour and a moulded anti-kink boot.
   for(let j=0;j<16;j++){
    const pts=[];
    for(let i=0;i<=9;i++){
     const u=i/9,a=j*tau/16+1.41*u,r=.114-.019*u;
     pts.push([s*(2.063+.39*u),y-y*.243*u+r*sin(a),z+.019*u+r*cos(a)]);
    }
    piece(new T.TubeGeometry(new T.CatmullRomCurve3(pts.map(p=>V(...p))),10,.016,5),j%3?grey:steel,0,0,0);
   }
   for(let j=0;j<3;j++)ring(j===0?accent:dark,s*(2.407+j*.032),y-.123-j*.009,z+.019,.117,.018,'x');
   for(const x of [.68,.925,1.056]){
    ring(x===.925?grey:steel,x*s,y,z,.452,.012,'x',48);
   }
   for(let j=0;j<14;j++){
    const a=j*tau/14,yy=y+.431*cos(a),zz=z+.431*sin(a);
    rod(grey,[s*1.141,yy,zz],[s*1.193,yy,zz],.048,.048,6);
    rod(light,[s*1.191,yy,zz],[s*1.207,yy,zz],.028,.028,8);
   }
   // Saddle, lower pressure shell and pebble berm meet at the sediment.
   box(grey,s*.83,.108,z,.26,.22,.95);
   for(const t of S)box(dark,s*.83,.18,z+t*.34,.18,.27,.12).rotation.x=-t*.32;
  }
  if(seismic){
   rod(steel,[0,.55,.15],[0,.55,.35],.2);
   flange(accent,0,.55,.35,.22,'z',8);
   for(let j=0;j<7;j++)rod(ink,[.095*sin(j*tau/7),.55+.095*cos(j*tau/7),.367],[.095*sin(j*tau/7),.55+.095*cos(j*tau/7),.38],.02);
   if(id==='net-nnet')for(const s of S){
    shaft(gold,s*.26,s*.32,.446);
    rod(steel,[s*.29,.92,z],[s*.29,1.01,z],.07);
    rod(ink,[s*.29,.996,z],[s*.29,1.026,z],.044);
   }
  }else if(branch){
   rod(steel,[0,y,z],[0,y,.56],.31,.233);
   flange(teal,0,y,.5,.34,'z');
   for(let j=0;j<6;j++)rod(ink,[0,y,.53+.085*j],[0,y,.60+.085*j],.223-.015*j);
   hose(dark,.117,[0,y,.85],[0,.45,1.31],[-.42,.22,2],[-1.68,.13,2.52],[-3.09,.13,2.66],[-5,-.49,3.34]);
  }else for(let j=0;j<9;j++)shaft(j===4?gold:steel,(j-4)*.09,(j-4)*.09+.042,.443);
  g.rotation.y=.29;
 }
 // Instrument frames, isolated pods, wet connectors and service loops.
 function instruments(){
  const camera=id==='net-neptune',colour=camera?orange:gold;
  for(let u=0;u<2;u++){
   let h=u?2.06:.22,w=u?.94:1.51,d=u?.57:1.04;
   for(const s of S){
    box(colour,0,h,s*d,2*w+.115,.111,.108);
    box(colour,s*w,h,0,.116,.11,d*2);
    for(const t of S)if(!u){
     box(grey,s*w,.093,t*d,.53,.18,.4);
     rod(colour,[s*w,h,t*d],[s*.94,2.06,t*.57],.084);
     rod(steel,[s*w,h,t*d],[-s*.94,2.06,t*.57],.038);
     cyl(dark,s*w,.21,t*d,.113,.17);
    }
   }
  }
  for(const s of S){
   box(dark,s*.64,.24,0,.16,.18,2.02);
   cyl(steel,s*.64,.83,-.22,.294,1.08);
   for(const y of [.41,.54,1.16,1.28])cyl(y===.54?colour:dark,s*.64,y,-.22,.318,.065);
   flange(grey,s*.64,1.37,-.22,.34,'y',8);
   for(let j=0;j<3;j++){
    const X=s*(.46+j*.14);
    cyl(j===1?orange:dark,X,1.47,-.22,.044,.2);
    hose(j===0?ink:j===1?gold:orange,.023,[X,1.5,-.22],[X+.12*s,1.78,-.25],[X+.26*s,1.46,.38],[s*.86,.59,.62],[s*.43,.58,.64]);
   }
   hose(ink,.068,[s*.4,.62,.61],[s*.99,.45,.69],[s*1.76,.11,.55],[s*3,.09,0],[s*4.4,.09,-1],[s*7,-.45,-3]);
  }
  // Doubled skid rails, lifting eyes, splice plates, bolts and conduit retainers.
  for(const s of S)for(const t of S){
   let x=1.51*s,z=1.04*t;
   box(colour,x,.117,z,.47,.089,.37);
   for(const u of S)for(const v of S)cyl(steel,x+.166*u,.18,z+.123*v,.032,.054,.035,6);
   for(let i=0;i<5;i++){
    let a=i/5,xx=s*(1.51-.57*a),zz=t*(1.04-.47*a),yy=.22+1.84*a;
    rod(i%2?grey:colour,[xx,yy,zz],[xx-s*.02,yy+.066,zz-t*.017],.103,.103,16);
   }
   box(colour,s*.94,2.074,t*.57,.223,.119,.254);
   for(const u of S)cyl(steel,s*(.94+u*.066),2.147,t*.57,.032,.052,.032,6);
  }
  for(const s of S){
   for(let j=0;j<4;j++)box(grey,.64*s,.47+j*.21,-.22,.64,.014,.06);
   for(const t of S)box(steel,.64*s+t*.302,.85,-.22,.036,.73,.081);
   for(const y of [.402,1.122])for(let j=0;j<3;j++)rod(steel,[s*(.16+j*.13),y,.748],[s*(.16+j*.13),y,.795],.022,.021,6);
  }
  box(blue,0,.765,.54,1.03,.95,.43);
  box(dark,0,.766,.775,.957,.71,.068);
  for(const x of [-.30,0,.30])for(const y of [.61,.93]){
   rod(steel,[x,y,.77],[x,y,.904],.101);
   rod(y<.8?gold:teal,[x,y,.879],[x,y,.96],.078);
   rod(ink,[x,y,.94],[x,y,.984],.051);
   ring(steel,x,y,.914,.099,.012,'z');
   for(let j=0;j<5;j++){
    const a=j*tau/5,X=x+.031*cos(a),Y=y+.031*sin(a);
    rod(gold,[X,Y,.974],[X,Y,.99],.006,.005,6);
   }
  }
  for(const s of S)ring(colour,.625*s,2.143,0,.117,.035,'z');
  // Thin tapered hydrophone on its own bracket.
  box(steel,-.86,2.04,0,.19,.165,1.15);
  cyl(steel,-.86,2.26,.12,.058,.39);
  cyl(ink,-.86,2.56,.12,.09,.32);
  ball(ink,-.86,2.72,.12,.09);
  hose(ink,.028,[-.86,2.27,.12],[-1.15,2.14,.14],[-1.19,1.52,.47],[-.3,.93,1.01]);
  if(camera){
   // Camera behind a glass dome. Paired lamps and four upward ADCP faces.
   rod(ink,[0,1.64,-.46],[0,1.64,.99],.287);
   for(const z of [-.46,.39,.69])ring(colour,0,1.64,z,.29,.042,'z');
   flange(steel,0,1.64,.97,.35,'z');
   ball(0x092942,0,1.64,1,.27).scale.z=.71;
   ring(blue,0,1.64,1.146,.162,.024,'z');
   ring(teal,0,1.64,1.18,.089,.009,'z');
   ball(0x071526,0,1.64,1.17,.072).scale.z=.39;
   for(let i=0;i<8;i++)for(const s of S){
    let x=s*.636+.081*cos(tau*i/8),y=1.66+.081*sin(tau*i/8);
    rod(light,[x,y,.778],[x,y,.787],.031,.032);
    rod(gold,[x,y,.785],[x,y,.79],.016,.016);
   }
   ball(0xb6ecff,.081,1.745,1.167,.041);
   for(const s of S){
    rod(dark,[s*.636,1.66,.12],[s*.636,1.66,.77],.155);
    ring(steel,s*.636,1.66,.765,.152,.019,'z');
    rod(0xfff6cc,[s*.636,1.66,.75],[s*.636,1.66,.78],.125);
    box(steel,s*.636,1.882,.36,.063,.34,.13);
   }
   cyl(ink,.53,2.195,-.097,.306,.274);
   for(const s of S)for(const t of S)
    rod(orange,[.53+s*.115,2.28,-.097+t*.115],[.53+s*.16,2.45,-.097+t*.16],.097);
  }else{
   // Low ground-motion housing and an elevated pressure head with a slender probe.
   cyl(dark,-1.86,.19,1.36,.495,.46);cyl(orange,-1.86,.398,1.36,.49,.133);
   flange(steel,-1.86,.473,1.36,.54,'y',12);
   ball(gold,-1.86,.485,1.36,.396).scale.y=.52;
   ring(ink,-1.86,.694,1.36,.115,.032,'z');
   for(const y of [.251,.347])ring(grey,-1.86,y,1.36,.493,.023);
   for(let i=0;i<11;i++)ring(i%2?dark:grey,.49,1.54+.034*i,.17,.155,.012);
   for(const s of S)rod(steel,[.49,1.49,.17],[.93*s,2.04,-.56],.024);
   hose(orange,.045,[-1.55,.42,1.36],[-1,.16,1.45],[-.45,.14,1.52],[0,.39,1.27],[0,.61,.955]);
   cyl(steel,.49,1.65,.17,.154,.65);cyl(ink,.49,1.988,.17,.21,.13);
   cyl(blue,.49,2.174,.17,.17,.236);flange(steel,.49,2.3,.17,.212,'y',6);
   cyl(steel,.72,2.36,.17,.023,.6);cyl(dark,.72,2.64,.17,.014,.13);
   box(grey,.55,2.07,.17,.51,.072,.135);
  }
  g.rotation.y=-.22;
 }
 function apron(){
  // Disturbance fades into the host sand rather than leaving a plinth.
  const a=new T.PlaneGeometry(1,1,44,32),p=a.attributes.position;
  for(let i=0;i<p.count;i++){
   const u=p.getX(i)*2,v=p.getY(i)*2;
   const r=Math.max(Math.abs(u),Math.abs(v),.625*(Math.abs(u)+Math.abs(v)));
   const dune=.011*sin(u*15+v*7)+.021*rand()+.035*sin(19*v+9*u);
   const skirt=Math.max(0,r-.693)*3.26;
   p.setXYZ(i,u*11,.061+dune-5.38*skirt**3,-v*6.44);
  }
  a.computeVertexNormals();
  // Keep the original seafloor's moving caustics, grain and sand hue. Own
  // the new material, sharing only the uniforms owned by Ocean. The game
  // can dispose each exhibit without ever disposing the terrain material.
  const sea=window.Game?.scene?.getObjectByName('Seabed')?.material;
  if(sea?.isShaderMaterial&&sea.uniforms.waterTex){
   const mat=new T.ShaderMaterial({
    uniforms:sea.uniforms,side:T.DoubleSide,
    vertexShader:sea.vertexShader.replace('norm=normal;', 'norm=mat3(modelMatrix)*normal;')
      .replace('void main(){','varying vec2 localSand;void main(){localSand=position.xz;'),
    fragmentShader:sea.fragmentShader.replace('void main(){','varying vec2 localSand;void main(){')
      .replace('gl_FragColor=vec4(col,1.);',
        'col*=1.-.29*exp(-dot(localSand*vec2(.36,1.12),localSand*vec2(.36,1.12)));gl_FragColor=vec4(col,1.);')
   });
   const sand=new T.Mesh(a,mat);sand.name='Sediment';g.add(sand);
  }else piece(a,0xb4a88d,0,0,0);
  for(let i=0;i<94;i++){
   const a=rand()*tau,r=.63+rand()*3.18;
   rock(r*cos(a),.042,r*sin(a)*.68,.034+rand()**2*.164,[0xb7b6a1,0x948b78,0x77766c,stone][i%4]);
  }
 }
 function rockBed(r,z=0){
  for(let j=0;j<108;j++){
   const a=rand()*tau,d=.61+rand()*r;
   rock(cos(a)*d,.022,z+sin(a)*d*.84,.22+.32*rand(),[0x5a6961,0x8d8977,0x6c7778,stone][j%4]);
  }
 }
 function bend(){
  // Bellmouth, swept J-tube and protected cable tail.
  hose(dark,.119,[1.9,4.14,1.67],[1.9,1.167,1.67],[2.12,.46,1.67],[2.86,.233,1.67],[3.61,.177,1.59],[4.67,.11,1.15],[6.32,-.37,.43]);
  rod(gold,[1.9,4.15,1.67],[1.9,1.01,1.67],.163,.215);
  const entry=k==='monopile'?[.65,5.52,.83]:[1.25,5.52,1.25];
  hose(gold,.162,[1.9,4.06,1.67],[1.86,4.51,1.64],entry);
  for(let i=0;i<3;i++)ring(grey,1.9,1.15+1.35*i,1.67,.212-.017*i,.027);
  for(let j=0;j<8;j++)ring(j===0?gold:grey,2.813+.15*j,.236-j*.011,1.68-.025*j,.126,.024,'x');
 }
 // Reusable castings, deposits and growth, in the same local coordinates as the exhibit.
 // Every solid follows the normal piece() / bake() path. No line or sprite impostors.
 function civilSilt(x,z,rx,rz,density=36){
  for(let i=0;i<density;i++){
   const a=rand()*tau,r=.85+rand()*.39,h=.045+.11*rand();
   const o=rock(x+rx*r*cos(a),.074,z+rz*r*sin(a),h,[0xa6997b,0xb4a78c,0x928d78,0x9c937b][i%4],.36);
   o.scale.x*=1.16;o.scale.z=1.25;
  }
 }
 function civilColony(x,y,z,a,r,bright=false){
  // Soft, irregular tubes with a dark central opening, growing out from their support.
  const hue=bright?[0xe5ad54,0xd27343,0xa77986,0x609899,0xc39275][Math.floor(5*rand())]:
   [0xc3ac87,0x897e60,0xa99e83,0x949b71][Math.floor(4*rand())];
  const ca=cos(a),sa=sin(a);
  for(let j=0;j<5;j++){
   const u=sin(j*2.41)*r*.31*Math.sqrt(j),v=cos(j*2.41)*r*.31*Math.sqrt(j),s=r*(.18+.18*rand());
   const p=[x+u*sa,y+v,z-u*ca],h=s*(bright?1.35:.88),q=[p[0]+h*ca,p[1]+h*(bright?.87:.4),p[2]+h*sa];
   rod(hue,p,q,s,s*.69,6);
   rod(0x493d33,q,[q[0]+.003*ca,q[1]+.002,q[2]+.003*sa],s*.42,s*.35,6);
  }
 }
 function civilWash(x,z,r,h,amount=19,bright=false){
  for(let i=0;i<amount;i++){
   const a=i*2.4+.24*rand(),y=.15+rand()**1.64*h,s=.066+rand()*.101;
   civilColony(x+r*cos(a),y,z+r*sin(a),a,s,bright);
  }
 }
 function rivet(x,y,z,r=.034){
  rod(0x694f3e,[x,y,z-.022],[x,y,z+.009],r*1.34,r*1.36,9);
  rod(0x9e9380,[x,y,z+.009],[x,y,z+.037],r,r*.91,6);
 }
 function civilDrips(x,y,z,size){
  // Small flaking patches and trails below exposed metal fasteners.
  for(let i=0;i<4;i++){
   const u=x+(rand()-.5)*size*.48,l=size*(.38+rand()*.71);
   const o=box(i%2?0x8f573d:0xa16b48,u,y-l*.46,z,.023+.014*rand(),l,.007);
   o.rotation.z=.037*(rand()-.5);
  }
 }
 function lattice(a,b,w,c,braced=false){
  // Built-up I-section with two flanges. Local Y runs along the span.
  const m=V(...a),q=V(...b),d=q.clone().sub(m),l=d.length(),axis=d.normalize();
  const cross=V(0,0,1).cross(axis).normalize();
  if(cross.lengthSq()<.01)cross.set(1,0,0);
  const n=cross.clone().cross(axis),basis=new T.Matrix4().makeBasis(cross,axis,n);
  const center=m.clone().lerp(q,.5);
  function run(off,width,depth,tint){
   const p=center.clone().addScaledVector(cross,off);
   box(tint,...p.toArray(),width,l,depth).quaternion.setFromRotationMatrix(basis);
  }
  run(0,w*.19,w*.72,c);
  for(const s of S)run(s*w*.41,w*.18,w,braced?0x84543e:c);
 }
 function reefTube(x,y,z,r,length,c){
  const shells=new T.CylinderGeometry(r,r,length,18,1,true);
  const inner=new T.CylinderGeometry(.78*r,.78*r,length,18,1,true);
  const idx=inner.getIndex().array;
  for(let j=0;j<idx.length;j+=3){const k=idx[j];idx[j]=idx[j+1];idx[j+1]=k;}
  inner.computeVertexNormals();
  piece(shells,c,x,y,z).rotation.x=pi/2;
  piece(inner,0x4c594f,x,y,z).rotation.x=pi/2;
  for(const s of S){
   const o=piece(new T.RingGeometry(.78*r,r,18),s>0?0xaa9b80:stone,x,y,z+s*length/2);
   if(s<0)o.rotation.y=pi;
  }
 }
 function reefs(){
  if(k==='frame'){
   // Sloped stone-faced shelves with recessed refuge tubes. Shapes are illustrative.
   for(let j=0;j<4;j++){
    const y=.161+j*.93,w=2.19-.365*j,d=.66+w*.35;
    box(0x8d9181,0,y,0,2*w,.205,2*d);
    for(const side of S){
     box(0x756d5b,0,y-.035,side*d,2*w+.026,.084,.066);
     for(let i=0;i<15;i++){
      const x=w*((i+.5)/7.5-1);
      rock(x,y+.048,side*d,.116+rand()*.079,[0x8b826f,0x99907d,0xb5a48c,0x8a735a][i%4]);
     }
    }
    if(j<3){
     for(const s of S)for(const t of S){
      const start=[s*(w-.169),y,t*(d-.163)],finish=[s*(w-.534),y+.93,t*(d-.29)];
      rod(0x9b9686,start,finish,.182,.157,7);
      for(let a=0;a<5;a++){
       const u=(a+.5)*.2;
       rock(s*(w-.147-u*.365),y+u*.93,t*(d-.125-u*.127),.174+rand()*.092,[stone,0x92856f,0xa89f8f][a%3]);
      }
     }
     for(const s of S)for(let i=0;i<4;i++){
      const z=(i-1.5)*.426;
      rod(0x817b65,[s*(w-.112),y,z],[s*(w-.49),y+.93,z],.139,.113,5);
      for(let a=1;a<5;a++)rock(s*(w-.094-.072*a),y+.186*a,z,.138+rand()*.081,0x9b896c);
     }
     const count=4-j;
     for(let i=0;i<count;i++){
      const x=(i-(count-1)/2)*.804;
      reefTube(x,y+.472,.034,.371,1.35-.12*j,0x9c9f8a);
      for(let u=0;u<4;u++){
       const a=rand()*tau;
       civilColony(x+.326*cos(a),y+.472+.326*sin(a),.71-.06*j,pi/2,.075+.04*rand(),u%2===0);
      }
     }
    }
    for(let k2=0;k2<3;k2++){
     const x=(k2-1)*.65*w;
     coral(x,y+.082,d-.116,.175+rand()*.227);
     civilColony(x+.09,y+.113,d-.011,pi/2,.15,true);
    }
   }
   for(let i=0;i<13;i++){
    const x=rand()*1.77-.885,z=rand()*1.3-.65;
    rock(x,3.06,z,.19+rand()*.158,0xad9674);
    if(i%3===0)coral(x,3.165,z,.3+rand()*.19);
   }
  }else{
   // One steel module, twin open towers and a connecting lower framework.
   for(const s of S){
    const X=s*1.258;
    for(const t of S)for(const q of S){
     const x=X+t*.618,z=q*1.309;
     lattice([x,.138,z],[x,3.82,z],.117,0x755948,true);
     box(0x746b58,x,.155,z,.48,.173,.448);
     for(const a of S)for(const b of S)cyl(ironTone(),x+a*.166,.25,z+b*.138,.032,.093,.034,6);
     for(let j=0;j<3;j++){
      const y=.353+j*1.111;
      rod(0x746751,[x,y,z],[X-t*.618,y+1.111,z],.037,.038,7);
      rod(0x8c674d,[x,y,z],[x,y+1.111,-z],.036,.039,7);
      if(q>0){
       box(0x6a5748,x,y,z+.059,.184,.253,.025);
       for(const h of S)rivet(x,y+h*.073,z+.082,.017);
      }
      civilColony(x,y+rand()*.71,z+q*.034,q*pi/2,.085+rand()*.088,true);
     }
    }
    for(let j=0;j<4;j++){
     const y=.353+j*1.111;
     for(const t of S){
      lattice([X-.68,y,t*1.309],[X+.68,y,t*1.309],.128,0x906747);
      lattice([X+t*.618,y,-1.31],[X+t*.618,y,1.31],.118,0x775745);
      if(j<2&&s===1)lattice([-.64,y,t*1.309],[.64,y,t*1.309],.13,0x78634e);
     }
     for(let n=-2;n<=2;n++)rod(0x766755,[X-.601,y,n*.455],[X+.601,y,n*.455],.033,.034,6);
     for(let n=0;n<4;n++)civilColony(X+rand()-.5,y+.053,1.334,pi/2,.125,true);
    }
    for(const z of [-.81,.067,.87]){
     reefTube(X,1.859,z,.341,.68,0x716657);
     rod(0x664c3e,[X-.413,1.521,z],[X+.413,1.521,z],.047);
    }
    coral(X-.203,2.59,1.303,.333);coral(X+.297,3.7,.92,.27);
   }
   for(const s of S)rod(rust,[-.63,.345,s*1.309],[.63,1.464,s*1.309],.038);
  }
  civilSilt(0,0,2.24,1.54,54);
  rockBed(1.7);g.rotation.y=.29;
 }
 function ironTone(){return [0x69584b,0x645a4c,0x82674f,0x855841][Math.floor(rand()*4)];}
 function caisson(){
  // Rounded chips, a graded rock toe and a continuous concrete bearing ledge.
  for(let i=-8;i<=8;i++)for(let j=0;j<7;j++){
   const z=2.701-j*.586,y=.077+Math.min(4,j)*.309;
   rock(.622*i+.16*rand(),y,z,.388+.18*rand(),[0x7d7869,0x8b8276,0x606c6e,0x918d77][(i+j+20)%4],.924);
  }
  for(let i=0;i<72;i++){
   const x=rand()*10.43-5.2,z=rand()*1.69+1.47;
   rock(x,.139+.415*(3.08-z),z,.134+rand()*.174,0x938c7d);
  }
  box(0x6b675c,0,.74,-1.16,10.43,1.426,3.33);
  for(let s=-2;s<=2;s++){
   const x=s*2.08;
   box(0x817f74,x,1.545,-.833,2.073,.326,2.754);
   box(0x97988a,x,1.727,-.86,2.068,.145,2.551);
   box(0x5d6059,x,4.28,-.91,2.082,5.15,1.989);
   for(let j=0;j<6;j++){
    const y=2.19+j*.852;
    box([0xaca995,0xb7b6a3,0xb1b29f,0xabac99][(s+j+4)%4],x,y,-.92,2.034,.841,2.118);
    for(const t of S)for(const b of S){
     rod(0x8c8778,[x+.714*t,y+.25*b,.13],[x+.714*t,y+.25*b,.154],.046,.043,9);
     rod(0x736c5e,[x+.714*t,y+.25*b,.153],[x+.714*t,y+.25*b,.16],.026,.021,8);
    }
    for(let n=-2;n<=2;n++)box(0xa39e89,x+n*.366,y,.14,.009,.826,.003);
    if((s+j)%3===0)civilDrips(x+.714,y+.244,.144,.217);
   }
   // Broken shell beds cluster along the permanent toe and vertical joints.
   for(let j=0;j<14;j++){
    const u=rand()-.5;
    civilColony(x+1.957*u,1.86+rand()**2*1.58,.143,pi/2,.086+rand()*.132);
   }
   for(let j=0;j<9;j++)rock(x+.207*j-.85,1.807,.361,.091+rand()*.09,0x91866b,.498);
  }
  for(let i=0;i<8;i++){
   const x=i*1.34-4.66,z=2.01+.3*rand(),y=.544+rand()*.17;
   // Four arms of a single armour block share the same central mass.
   const a=rand()*tau;
   for(let j=0;j<3;j++){
    const b=a+j*tau/3;
    rod(0x8e9184,[x,y,z],[x+.491*cos(b),y-.18,z+.491*sin(b)],.22,.127,7);
   }
   rod(0xaba794,[x,y-.009,z],[x+.073,y+.518,z-.053],.214,.124,7);
   civilColony(x,y+.16,z+.181,pi/2,.152);
  }
  g.rotation.y=-.28;
 }
 function piles(){
  const jacket=k==='jacket',mono=k==='monopile',pier=k==='pier';
  rockBed(pier?3.06:2.25);
  if(jacket){
   const w=y=>1.81-y*.101;
   for(const s of S)for(const t of S){
    const pos=(y,a=s,b=t)=>[w(y)*a,y,w(y)*b];
    rod(0xd69932,pos(-.24),pos(10),.211,.143);
    rod(0x77644a,pos(-.09),pos(1.14),.34,.31);
    for(const y of [.249,.78,1.045,2.93,5.77,8.339])rod(y>2?0xb7712e:dark,pos(y),pos(y+.087),y>2?.223:.343);
    for(let j=0;j<3;j++){
     const y=.256+j*2.72;
     for(const target of [pos(y+2.72,-s,t),pos(y+2.72,s,-t)]){
      rod(0xc78c31,pos(y),target,.086);
      const start=V(...pos(y)),stop=V(...target);
      for(const a of [.047,.473,.897]){
       const p=start.clone().lerp(stop,a),q=start.clone().lerp(stop,a+.058);
       rod(a===.473?0x85613b:0x9b682a,p.toArray(),q.toArray(),.107,.106,10);
      }
     }
     if(s>0)rod(0xc28536,pos(y),pos(y,-s,t),.092);
     if(t>0)rod(0xc28536,pos(y),pos(y,s,-t),.092);
    }
    for(let j=0;j<16;j++){
     const y=.27+rand()**2*4.68,a=j*2.41,r=y<1.14?.318:.195;
     civilColony(w(y)*s+r*cos(a),y,w(y)*t+r*sin(a),a,.082+.104*rand());
    }
    civilSilt(w(0)*s,w(0)*t,.493,.443,14);
   }
   for(const y of [1.4,2.69,4.04])rod(grey,[w(y),y,w(y)],[1.9,y,1.67],.074);
   bend();g.rotation.y=.256;
  }else if(mono||pier){
   const r=pier?2.3:1.15,c=pier?0xb3b09e:0xd4952d;
   cyl(c,0,4.73,0,r,10,r,56);
   for(let j=0;j<9;j++)ring(j<2?grey:pier?0x988f7e:0xaa712e,0,.22+.844*j,0,r,pier?.018:.023,'y',56);
   for(let j=0;j<36;j++){
    const a=tau*j/36;
    if(pier){
     const o=box(0x968e7e,r*sin(a),3.48,r*cos(a),.014,7,.013);o.rotation.y=a;
    }else if(j%3===0){
     const o=box(0x887252,r*sin(a),1.626,r*cos(a),.151,.534,.079);
     o.rotation.y=a;
     for(const y of [1.482,1.763])rod(grey,[r*sin(a),y,r*cos(a)],[(r+.068)*sin(a),y,(r+.068)*cos(a)],.024,.026,6);
    }
   }
   if(pier){
    cyl(0x858677,0,.42,0,2.414,.728,2.619,52);
    ring(0x817768,0,.775,0,2.422,.041,'y',52);
    for(let i=0;i<82;i++){
     const a=i*2.4;
     rock(2.73*cos(a),.223,2.73*sin(a),.145+.219*rand(),0x938b76);
    }
   }else{
    for(let j=0;j<4;j++){
     const h=.94+j*1.072;
     rod(grey,[.61,h,.901],[1.9,h,1.67],.074);
     box(0x775a36,.615,h,.976,.36,.25,.104).rotation.y=.55;
     ring(0x59645e,1.9,h,1.67,.212,.027);
    }
    for(const y of [3.648,3.797]){
     cyl(0xb07227,0,y,0,r+.075,.098,r+.075,46);
     for(let j=0;j<32;j++)cyl(0x8e774c,1.191*cos(j*tau/32),y+.047,1.191*sin(j*tau/32),.038,.067,.037,6);
    }
    bend();
   }
   civilWash(0,0,r,3.381,pier?72:53);civilSilt(0,0,r+.261,r+.261);
  }else{
   const house=k==='lighthouse';
   for(let j=0;j<(house?7:6);j++){
    const x=house?j===6?0:1.74*sin(j*tau/6):j%2?1.61:-1.61;
    const z=house?j===6?0:1.74*cos(j*tau/6):1.19-Math.floor(j/2)*2.39;
    cyl(house?0x4c524f:0x765133,x,4,z,.168,8.42,.229,16);
    if(house){
     if(j<6){
      for(const s of S)rod(0x756459,[x,.894,z],[1.74*sin((j+s)*tau/6),3.84,1.74*cos((j+s)*tau/6)],.047);
      rod(0x655448,[x,1.132,z],[0,3.76,0],.047);
     }
     // A short exposed helical iron plate marks the normally buried segment.
     const helix=(i,r)=>[x+r*cos(i*.324),.052+i*.019,z+r*sin(i*.324)];
     for(let i=0;i<36;i++){
      const p=[...helix(i,.212),...helix(i,.399),...helix(i+1,.399),...helix(i+1,.211)];
      const shape=new T.BufferGeometry();
      shape.setAttribute('position',new T.Float32BufferAttribute(p,3));shape.setIndex([0,2,1,0,3,2]);
      // Raised outer edge of the plate.
      shape.computeVertexNormals();
      piece(shape,0x866347,0,0,0);rod(0x714636,helix(i,.4),helix(i+1,.4),.022,.023,5);
     }
    }else{
     for(let n=0;n<15;n++){
      const a=n*tau/15,p=[x+.215*cos(a),.198+rand()*.64,z+.215*sin(a)];
      rod(n%3===0?0x4f3828:0x96633a,p,[x+.185*cos(a+.042),4.078+rand()*2.81,z+.185*sin(a+.042)],.012,.008,4);
     }
     lattice([x,.792,z],[-x,3.52,z],.135,0x63513f,true);
     if(j<4)lattice([x,3.458,z],[x,.83,z-2.39],.129,0x755538);
     for(const y of [.825,3.48]){
      box(0x624534,x,y,z+.18,.286,.324,.07);
      for(const s of S)rivet(x,y+s*.093,z+.236,.032);
     }
     if(j%2===1)box(0x815a3b,0,5.97,z,3.78,.26,.246);
     for(let n=0;n<4;n++){
      const a=rand()*tau;
      coral(x+.194*cos(a),.54+rand()*2.82,z+.193*sin(a),.17+.167*rand());
     }
    }
    for(let i=0;i<3;i++)ring(house?rust:dark,x,1.07+i*1.46,z,.216-i*.008,.028);
    civilWash(x,z,.209,house?2.61:4.32,house?11:23,!house);
    civilSilt(x,z,.372,.359,11);
   }
  }
 }
 function hydrocarbon(){
  // A shared *generic* collector. Local short curves have no real-world route.
  const c=0xd79b37;
  box(0x3f4948,0,.166,0,3.78,.266,2.624);
  for(let i=-9;i<=9;i++)lattice([i*.185,.302,-1.23],[i*.185,.302,1.23],.113,grey);
  for(const s of S){
   lattice([-1.848,.27,s*1.283],[1.848,.27,s*1.283],.271,0x76543d);
   lattice([s*1.76,.27,-1.3],[s*1.76,.27,1.3],.214,0x78614a);
   for(const t of S){
    const x=s*1.73,z=t*1.166;
    cyl(grey,x,.285,z,.253,.58,.281);
    cyl(c,x,1.438,z,.104,2.39);
    for(const y of [.637,2.301])ring(0x83593f,x,y,z,.119,.04);
    rod(0x92703b,[x,.35,z],[x,2.425,-z],.061);
    rod(c,[x,.43,z],[s*1.27,.954,z],.072);
    box(0x977548,x,2.384,z,.292,.225,.258);
    if(t>0){for(const b of S)rivet(x+b*.074,2.391,z+.143,.027);civilDrips(x,2.35,z+.136,.092);}
    civilWash(x,z,.229,.429,4);
    civilSilt(x,z,.379,.39,9);
   }
   lattice([-1.796,2.48,s*1.166],[1.796,2.48,s*1.166],.167,c);
   lattice([s*1.73,2.48,-1.166],[s*1.73,2.48,1.166],.171,c);
   const x=s*.82;
   cyl(0x336e66,x,1.21,0,.33,1.72);
   for(const y of [.414,.849,1.78,2.06])flange(0x88846d,x,y,0,.456,'y',10);
   cyl(grey,x,2.176,0,.183,.131,.243);
   ring(0x535947,x,2.235,0,.171,.027);
   rod(0x8a928b,[x,1.28,0],[x,1.28,.742],.189);
   flange(0x837966,x,1.28,.574,.26,'z',8);
   ring(c,x,1.28,.762,.303,.034,'z');
   for(let i=0;i<5;i++)rod(0x876841,[x,1.28,.762],[x+.306*sin(i*tau/5),1.28+.306*cos(i*tau/5),.762],.021);
   rod(0x5e6258,[x,1.28,.712],[x,1.28,.85],.084,.061,8);
   hose(c,.145,[x,1.38,0],[s*1.425,1.38,0],[s*2.21,1.28,0],[s*2.79,.31,-.25],[s*3.92,.183,-.96],[s*6.91,-.29,-1]);
   flange(0x826b56,s*1.553,1.38,0,.22,'x',8);
   for(let j=0;j<4;j++)hose(j%2?0x929287:0x445054,.031,[x,2,0],[x,2.307,.152*j],[s*.209,2.331,.168*j],[s*.136,.43,.2*j]);
   for(let j=0;j<4;j++){
    const z=.527+.16*j;
    rod(0x755940,[x,.74,z],[x,.787,z+.002],.048);
    hose(0x697882,.026,[s*1.53,.412,z],[s*1.53,.715,z],[x,.763,z],[x,.411,z]);
   }
  }
  for(let j=-3;j<=3;j++)lattice([.415*j,2.43,-1.12],[.415*j,2.43,-.615],.069,0x8f703e);
  lattice([-1.74,2.452,-.61],[1.74,2.452,-.61],.134,c);
  civilSilt(0,0,2.13,1.49,35);g.rotation.y=.292;
 }
 function utilities(){
  const shore=id==='net-dunant',pipe=kind==='pipe',c=id==='net-ichthys'?0x658a8c:id==='net-langeled'?0xc4b999:ink;
  const r=shore?.163:pipe?.416:.202,y=r+.089;
  for(let j=0;j<(pipe||shore?1:2);j++){
   const z=j===0?.43:-.37;
   hose(c,r,[-8,-.55,z-1.8],[-4,y-.06,z-.36],[-2.5,y,z],[0,y,z],[2.7,y,z],[4.54,y-.06,z-.19],[7.98,-.49,z-.66]);
   if(shore){
    rod(stone,[.29,y,z],[4.4,y,z],.41,.391);
    flange(steel,.28,y,z,.52,'x',12);
    for(let i=0;i<17;i++){
     const u=i*.15-2.29;
     for(const s of S){
      box(grey,u+.068,y+.016,z+s*.216,.129,.064,.079);
      cyl(steel,u+.062,y+.067,z+s*.225,.026,.054,.027,6);
     }
     rod(i%4===0?grey:0x716857,[u,y,z],[u+.138,y,z],.224,.21);
    }
    for(let i=0;i<44;i++){
     const x=1+rand()*3.2;
     rock(x,.185*(x-1),z+(rand()-.5)*2.56,.4+.33*rand());
    }
   }else if(pipe){
    for(let j=0;j<22;j++)ring(j%2?grey:stone,-1.27+j*.103,y,z,.417,.009,'x',34);
    for(const u of [-1.62,1.41]){
     for(const v of S)flange(steel,u+v*.073,y,z,.556,'x',16);
     for(const t of S)ring(dark,u+t*.218,y,z,r,.014,'x');
    }
   }else{
    for(const s of S)for(let i=0;i<3;i++){
     const u=s*(1.365+i*.344);
     rod(j?orange:gold,[u,y,z],[u+s*.056,y,z],.223);
     ring(dark,u+s*.081,y,z,.211,.016,'x');
    }
    for(let i=0;i<32;i++){
     const a=i*tau/32;
     rod(i%2?grey:steel,[-.41,y+.267*sin(a),z+.267*cos(a)],[.41,y+.267*sin(a),z+.267*cos(a)],.013,.013,5);
    }
    rod(grey,[-.774,y,z],[.774,y,z],.269);
    for(const s of S)for(let i=0;i<6;i++)
     rod(dark,[s*(.724+i*.071),y,z],[s*(.783+i*.071),y,z],.294-i*.015);
    for(const s of S){
     flange(steel,s*.53,y,z,.354,'x',8);
     ring(j?orange:gold,s*.411,y,z,.267,.023,'x');
    }
    if(j===1)for(const s of S){
     box(dark,s*1.668,.116,0,.296,.144,1.519);
     box(steel,s*1.668,.517,0,.174,.077,1.52);
     for(const b of S)cyl(grey,s*1.668,.359,b*.696,.039,.483,.039,6);
    }
   }
  }
  for(let i=0;i<48;i++)rock(rand()*6-3,.03,(i%2?1.26:-1.12)+(rand()-.5)*.5,.12+rand()*.21);
  g.rotation.y=shore?.84:.37;
 }
 function mooring(){
  const chain=k==='buoy';
  function tackle(x,y,z,r,angle){
   const eye=ring(0x8a7559,x,y,z,r,.265*r,'z',20);
   eye.rotation.y=angle;
   for(const s of S){
    const a=x+r*.811*s*cos(angle),b=z-r*.811*s*sin(angle);
    cyl(0x776850,a,y-.132,b,.058,.259,.061,8);
   }
  }
  function linked(path,n,length,bar,stud){
   // Rounded, straight-sided links follow arc-length samples of the same catenary-like curve.
   const curve=new T.CatmullRomCurve3(path.map(p=>V(...p)));
   const axis=V(0,0,1);
   for(let i=0;i<n;i++){
    const u=i/(n-1),center=curve.getPointAt(u),dy=curve.getTangentAt(u);
    const dx=dy.clone().cross(axis).normalize(),dz=dx.clone().cross(dy).normalize();
    const a=.249+i*pi*.5;
    const side=dx.multiplyScalar(cos(a)).addScaledVector(dz,sin(a));
    const p=(x,y)=>center.clone().addScaledVector(side,x*length).addScaledVector(dy,y*length);
    const points=[];
    for(const s of S)for(let j=0;j<=7;j++){
     const b=j*pi/7;
     points.push(p(s*.315*cos(b),s*(.185+.315*sin(b))));
    }
    const mesh=new T.TubeGeometry(new T.CatmullRomCurve3(points,true),22,bar,7,true);
    piece(mesh,i<n*.29?ironTone():[0x596059,0x6d6758,0x5f625c,0x785b47][i%4],0,0,0);
    if(stud)rod(0x846246,p(-.31,0).toArray(),p(.31,0).toArray(),bar*.73,bar*.71,7);
    if(i%5===1)civilColony(...p(.29,0).toArray(),pi/2,.051);
   }
  }
  if(chain){
   cyl(0x89887c,-.917,.331,0,.633,.59,.893,12);
   cyl(0x706955,-.917,.591,0,.297,.153,.36,8);
   tackle(-.917,.764,0,.164,pi/2);
   linked([[-.917,.991,0],[-.848,1.9,.01],[-.492,3.314,.096],[.511,5.309,0]],21,.286,.033,false);
   tackle(.524,5.499,0,.143,.14);
   cyl(0x3e453e,.512,5.677,0,.292,.359,.147);
   cyl(0xa1432c,.512,6.128,0,.928,.711,.461,32);
   for(let n=0;n<10;n++){
    const a=tau*n/10;
    rod(0x6f4b35,[.512+.294*cos(a),5.624,.294*sin(a)],[.512+.861*cos(a),6.357,.861*sin(a)],.034,.036,5);
   }
   ring(0x493e32,.512,6.339,0,.827,.066);
   ring(rust,.512,5.836,0,.507,.031);
   // Separate harbour exhibit: a heavier chain settles across the bed before rising.
   const z=.939;
   box(0x797968,-2.83,.248,z,1.024,.459,.83);
   tackle(-2.66,.527,z,.172,0);
   linked([[-2.47,.546,z],[-1.39,.212,1.106],[-.24,.251,1.22],[.97,.653,1.411],[2.187,1.609,1.15],[3.49,3.723,.52],[4.04,5.61,.12]],26,.45,.053,true);
   cyl(0x645945,4.067,5.893,.108,.228,.31,.107);
   cyl(0x5c6862,4.067,6.183,.108,.854,.435,.288,24);
   ring(0x403832,4.067,6.284,.108,.746,.064);
   civilSilt(-2.83,z,.557,.51,23);civilSilt(-.917,0,.899,.813,26);
   for(let n=0;n<10;n++){
    const a=n*tau/10;
    civilColony(-.917+.74*cos(a),.264,.74*sin(a),a,.103);
   }
  }else{
   // A rope to a U-bolt, not a loose chain dragging over live coral.
   rock(-.829,.156,0,.732,0xa3987a);coral(-.452,.477,.238,.429);
   coral(1.24,.062,.325,.78);coral(-1.61,.021,.71,.41);
   tackle(-.829,.731,0,.183,0);
   const path=new T.CatmullRomCurve3([V(-.829,.878,0),V(-.652,1.841,0),V(.139,3.41,0),V(.641,5.12,0)]);
   for(let j=0;j<3;j++){
    const pts=[];
    for(let i=0;i<=141;i++){
     const a=j*tau/3+i*.816;
     pts.push(path.getPointAt(i/141).add(V(.03*cos(a),0,.03*sin(a))));
    }
    piece(new T.TubeGeometry(new T.CatmullRomCurve3(pts),156,.038,5),j===1?0x9b9980:0xc5c0a7,0,0,0);
   }
   for(let n=0;n<7;n++)ring(0x766651,-.811+n*.004,1.053+.026*n,0,.066,.013,'y',12);
   ball(light,.641,5.63,0,.571);cyl(blue,.641,5.63,0,.579,.164,.579,32);
   for(const s of S)ring(0x817b62,.641,5.63+s*.509,0,.237,.034);
   civilSilt(-.829,0,1.048,.764,27);
  }
 }
 function nets(){
  // Real mesh threads for export as well as the live browser renderer.
  const guide=k==='setnet',cx=guide?-1.49:0;
  const strands=[[],[]],indices=[[],[]];
  function twine(a,b,c=0,r=.009){
   const u=V(...a),v=V(...b),d=v.clone().sub(u);
   if(d.lengthSq()<1e-9)return;
   d.normalize();
   const x=d.clone().cross(Math.abs(d.y)>.92?V(0,0,1):Y).normalize(),z=d.clone().cross(x);
   const vertices=strands[c],triangles=indices[c],n=vertices.length/3;
   for(let i=0;i<4;i++){
    const t=i*tau/4,k=x.clone().multiplyScalar(r*cos(t)).addScaledVector(z,r*sin(t));
    vertices.push(...u.clone().add(k).toArray(),...v.clone().add(k).toArray());
    const j=n+2*i,m=n+2*((i+1)%4);
    triangles.push(j,m,j+1,m,m+1,j+1);
   }
  }
  function sheet(at,n,h,topFloat=4){
   for(let i=0;i<n;i++){
    for(let j=0;j<h;j++){
     if((i+j)%2)twine(at(i,j),at(i+1,j+1),j<3?1:0);
     else twine(at(i+1,j),at(i,j+1),j<3?1:0);
    }
    for(const j of [0,h])twine(at(i,j),at(i+1,j),1,.029);
    if(i%topFloat===0&&topFloat>0){
     ball(i%8?0xe3c77e:orange,...at(i,h),.103).scale.y=1.18;
     cyl(0x765b3d,...at(i,0),.069,.143,.064,8);
    }
    if(i%8===0)for(let j=0;j<h;j++)twine(at(i,j),at(i,j+1),1,.021);
   }
  }
  const n=guide?44:64,h=22,rx=guide?1.78:2.094,rz=guide?1.276:2.094;
  const top=guide?3.401:3.812;
  const p=(i,j)=>{
   const a=(guide?.389:0)+i*(tau-(guide?.778:0))/n,t=j/h;
   const dip=sin(pi*t);
   return [cx+(rx-.133*dip)*cos(a)+.19*dip,.253+t*(top-.253)+.064*sin(4*a)*t,(rz-.081*dip)*sin(a)+.093*dip];
  };
  sheet(p,n,h);
  for(let j=0;j<h;j++)twine(p(n,j),p(n,j+1),1,.026);
  if(guide){
   const wall=(i,j)=>[.032+.16*i,.26+j*(top-.26)/h,.179*sin(.16*i)*sin(j*pi/h)];
   sheet(wall,26,h);
   const funnel=(i,j)=>{
    const t=j/12;
    return [-2.185-.81*t,.282+t*1.188+Math.max(0,t-.58)*.62,-1.09+i*.156];
   };
   sheet(funnel,14,12,0);
   const end=(i,j)=>[-2.91-.81*i/7,.247+j*.159,-.896];
   for(const s of S)sheet((i,j)=>end(i,j).map((a,k)=>k===2?s*a:a),7,20,4);
   sheet((i,j)=>[-3.72,.247+j*.159,-.896+i*.1493],12,20,4);
   for(const z of [-.926,.926])rod(0x615747,[-3.72,.086,z],[-3.72,3.46,z],.043);
  }else{
   for(const r of [2.081,2.211])ring(0x3b635d,cx,top,0,r,.056,'y',64);
   for(let j=0;j<16;j++){
    const a=tau*j/16;
    rod(0x757860,[1.984*cos(a),top,1.984*sin(a)],[2.267*cos(a),top,2.267*sin(a)],.039);
   }
  }
  // Crossed cords close the pen floor. The net sags slightly between the weighted rims.
  for(let i=-14;i<=14;i++){
   const a=i/15,b=Math.sqrt(1-a*a);
   for(let j=0;j<12;j++)for(const s of S){
    const foot=t=>{
     const u=b*(t/6-1),x=s===1?u:a,z=s===1?a:u;
     return [cx+rx*x,.253-.086*(1-x*x-z*z),rz*z];
    };
    twine(foot(j),foot(j+1),1,.009);
   }
  }
  for(const s of S){
   const a=p(n/4+(s===1?0:n/2),h);
   const b=[a[0]+s*.88,.209,a[2]+s*1.27];
   hose(0x877358,.021,a,[a[0]+s*.38,1.837,a[2]+s*.712],b);
   rock(...b,.304,0x787465);
   civilSilt(b[0],b[2],.38,.361,13);
  }
  for(let i=0;i<2;i++){
   const m=new T.BufferGeometry();
   m.setAttribute('position',new T.Float32BufferAttribute(strands[i],3));m.setIndex(indices[i]);m.computeVertexNormals();
   piece(m,i===1?0x5f6456:guide?0x719589:0x7fafa5,0,0,0);
  }
  g.rotation.y=.23;
 }
 function civil(){
  if(k==='tunnel'){
   for(const s of S){
    const x=s*1.421;
    rod(stone,[x,1.52,-3.31],[x,1.52,1.18],1.42,1.42,42);
    rod(ink,[x,1.52,1.165],[x,1.52,1.25],1.241,1.241,42);
    ring(concrete,x,1.52,1.251,1.304,.138,'z',44);
    for(let i=0;i<18;i++)rod(dark,[x+1.3*sin(tau*i/18),1.52+1.3*cos(tau*i/18),1.36],[x+1.3*sin(tau*i/18),1.52+1.3*cos(tau*i/18),1.41],.026);
    // Road slab, underfloor void, curb lines and bolted liner segments in cutaway.
    for(let j=0;j<12;j++){
     const a=tau*j/12;
     rod(0x8e8675,[x+1.19*sin(a),1.52+1.19*cos(a),1.26],[x+1.4*sin(a),1.52+1.4*cos(a),1.33],.014,.014,4);
    }
    box(grey,x,1.04,1.31,2.32,.178,.39);
    for(const t of S){
     box(0xadab9a,x+.991*t,1.168,1.316,.146,.089,.364);
     box(0x868576,x+.478*t,.701,1.292,.059,.529,.099);
    }
    box(0x797a71,x,.511,1.315,1.34,.085,.197);
    box(light,x,1.132,1.362,.061,.018,.241);
    for(let i=-1;i<=1;i++)box(gold,x+i*.61,2.54-.17*Math.abs(i),1.277,.187,.072,.081);
   }
   for(let j=0;j<5;j++)box([0x776047,0xa18566,0x8f7452,0x756148,0x9a8768][j],0,2.911+j*.093,-.965,6.49,.101,4.31);
   for(const t of S)for(let j=0;j<7;j++)box(j%2?0x766754:0x897961,t*3.072,.22+j*.417,-.97,.511,.423,4.28);
   for(let i=0;i<44;i++)rock((rand()-.5)*5.99,3.41,rand()*3.57-2.56,.261);
  }else if(k==='ladder'){
   for(let i=0;i<7;i++){
    let x=i*.932-2.822,h=.254+i*.42;
    box(stone,x,h*.5,0,.93,h,2.49);
    box(concrete,x-.435,h+.159,i%2?.34:-.34,.107,.485,1.812);
    box(stone,x,(h+1.49)/2,-1.287,.933,h+1.49,.17);
    for(let j=0;j<6;j++)rock(x+(rand()-.5)*.66,h+.011,(rand()-.5)*1.983,.048+.061*rand(),0x797859,.471);
    for(const s of S){
     box(0x8c8d7c,x-.436,h+.384,(i%2?.34:-.34)+s*.865,.163,.042,.073);
     rivet(x-.399,h+.237,(i%2?.34:-.34)+.912,.022);
    }
    box(0xb2af9a,x,h+1.49,-1.28,.927,.126,.292);
   }
  }else if(k==='lock'){
   for(const s of S){
    box(concrete,3.21*s,3,-.2,.8,6.21,4.71);
    const b=box(teal,s*1.423,3,-.51,3,6.1,.155);b.rotation.y=s*.349;
    for(let j=0;j<10;j++){
     const y=.244+j*.615;
     rod(grey,[0,y,.138],[s*2.83,y,-.896],.07);
     rod(dark,[0,y,.138],[s*2.83,y+.612,-.896],.066);
    }
    for(let i=0;i<4;i++){
     const y=1.452*i+.73;
     cyl(dark,s*2.783,y,-.768,.164,1.414);
     ring(rust,s*2.783,y+.582,-.768,.168,.039);
    }
    for(let j=0;j<8;j++){
     box(0x928d80,3.21*s,.72*j+.32,2.161,.778,.013,.019);
     for(const t of S)rivet(3.21*s+t*.203,.718*j+.238,2.166,.043);
     if(j%3===1)civilDrips(3.21*s+.194,.718*j+.236,2.18,.21);
    }
    civilSilt(3.11*s,2.11,.616,.352,19);
   }
   g.rotation.y=.19;
  }else{
   box(concrete,0,3,-.66,7.15,6.16,1.312);
   for(const s of S){
    let x=s*1.473;
    rod(ink,[x,1.87,-.091],[x,1.87,.133],1.33,1.33,34);
    ring(grey,x,1.87,.174,1.331,.134,'z',38);
    for(let i=-7;i<=7;i++)box(teal,x+i*.173,1.87,.219,.069,2*Math.sqrt(1.79-(i*.173)**2),.164);
    for(const y of [1.26,1.87,2.48])box(0x736b53,x,y,.316,y===1.87?2.84:2.49,.079,.089);
    for(let i=0;i<23;i++){
     const a=tau*i/23;
     rivet(x+1.338*sin(a),1.87+1.338*cos(a),.281,.044);
    }
    for(const b of S){
     box(0x827d65,x+b*1.44,2.431,.095,.092,4.854,.228);
     for(let i=0;i<5;i++)rivet(x+b*1.44,.68+i*.96,.214,.036);
    }
    civilSilt(x,.18,1.393,.469,27);
    for(let i=0;i<12;i++)rock(x+rand()*2.18-1.09,.167,.4+rand()*.39,.113+rand()*.171,0x797453,.612);
   }
   g.rotation.y=-.247;
  }
 }
 apron();
 if(kind==='telecom'&&id!=='net-dunant'||id==='net-snet'||id==='net-nnet')inlineUnit();
 else if(['power','pipe','telecom'].includes(kind))utilities();
 else if(kind==='observe')instruments();
 else if(kind==='offshore')hydrocarbon();
 else if(kind==='reef')reefs();
 else if(k==='breakwater')caisson();
 else if(['jetty','lighthouse','pier','monopile','jacket'].includes(k))piles();
 else if(k==='buoy'||k==='mooring')mooring();
 else if(kind==='fishery')nets();
 else if(k==='tunnel'||kind==='fresh')civil();
 else return null;

 // Mottling, oxide and silt are evaluated in exhibit coordinates. A grain
 // locked to the surface avoids sparkling as the camera turns.
 const mat=new T.MeshStandardMaterial({vertexColors:true,roughness:.72,metalness:.11,emissive:0x0a1012});
 mat.onBeforeCompile=shader=>{
  shader.vertexShader='varying vec3 surveyPoint;\n'+shader.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\nsurveyPoint=position;');
  shader.fragmentShader='varying vec3 surveyPoint;\n'+shader.fragmentShader.replace('#include <color_fragment>',`
   #include <color_fragment>
   vec3 a=surveyPoint;
   float d=sin(8.5*a.x+4.*a.z+1.7*sin(6.1*a.y))*sin(8.*a.y+sin(12.*a.z));
   float b=sin(32.*a.y+9.*a.z+6.*d)*sin(27.*a.z+32.*a.x);
   float grain=sin(132.*a.x+23.*b+51.*a.y)*sin(109.*a.z+67.*a.y+14.*d);
   float stain=smoothstep(.52,1.1,d*.56+b*.36+grain*.21+.21/(1.+abs(a.y)));
   diffuseColor.rgb*=vec3(.98+.095*b+.125*grain+.08*d);
   diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.134,.092,.047),stain*.53);
   float silt=1.-smoothstep(.04,.47,a.y+.075*d+.043*b);
   diffuseColor.rgb*=1.-.31*silt;
   diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.139,.143,.093),silt*.22);
  `);
 };
 const fixed=new T.Mesh(bake(),mat);fixed.userData.bake=true;g.add(fixed);
 if(swimmers.length)g.userData.tick=(time,comfort)=>{
  for(const [m,x,y,z] of swimmers){
   const t=comfort?0:time*.51+y;
   m.position.set(x+.24*sin(t),y+.063*sin(t*1.51),z+.076*cos(t));
   m.rotation.y=.102*sin(t*.87);
  }
 };
 return g;
}
window.FeatureModels={make};
})();

