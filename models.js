// Original observation float, reef gardens, rocks and geological features.
(()=>{
'use strict';
const T=THREE, vec=(...a)=>new T.Vector3(...a), pi=Math.PI;
function add(p,g,m,x=0,y=0,z=0,sx=1,sy=1,sz=1){
 const o=new T.Mesh(g,m);o.position.set(x,y,z);o.scale.set(sx,sy,sz);p.add(o);return o;
}
const ball=new T.SphereGeometry(1,40,24),box=new T.BoxGeometry(),tube=new T.CylinderGeometry(1,1,1,36);
const paint=(color,metalness=.16,roughness=.39)=>new T.MeshStandardMaterial({color,metalness,roughness});
function neon(color){return new T.MeshBasicMaterial({color});}
function bubble(p,r,alpha=.45){
 let mat=new T.ShaderMaterial({transparent:true,depthWrite:false,blending:T.AdditiveBlending,uniforms:{alpha:{value:alpha}},
 vertexShader:`varying float rim;void main(){vec4 v=modelViewMatrix*vec4(position,1.);rim=1.-abs(dot(normalize(normalMatrix*normal),normalize(v.xyz)));gl_Position=projectionMatrix*v;}`,
 fragmentShader:`varying float rim;uniform float alpha;void main(){gl_FragColor=vec4(.55,.94,1.,alpha*(.016+pow(rim,4.)+.17*exp(-pow((rim-.69)*22.,2.))));}`});
 return add(p,ball,mat,0,0,0,r,r,r);
}
function puka(){
 let g=new T.Group(),milk=paint(0xf3fff9),shell=paint(0xffb320,.15,.29),teal=paint(0x026078),black=paint(0x0c2332,.42,.22),glass=paint(0x06233c,.55,.26),cyan=neon(0x8cfff3),gold=neon(0xffd854);
 const casing=add(g,ball,milk,0,0,-.02,.74,.59,.77);
 add(g,ball,shell,0,.035,-.12,.75,.59,.63);
 add(g,ball,milk,0,.015,.19,.727,.567,.563);
 add(g,ball,black,0,.018,.32,.67,.49,.476);
 add(g,ball,glass,0,.025,.37,.637,.459,.452);
 // The visor faces local +Z. The chase view sees the hatch on -Z.
 const hatch=new T.Group();g.add(hatch);hatch.visible=false;
 add(hatch,ball,teal,0,-.055,-.642,.427,.349,.157);
 add(hatch,ball,milk,0,-.055,-.680,.397,.316,.148);
 for(let s of [-1,0,1]){
  add(hatch,ball,teal,s*.086,-.048,-.82+Math.abs(s)*.004,.018,.141,.012);
 }
 const fins=[],eyes=[];
 for(let s of [-1,1]){
  let path=new T.CatmullRomCurve3([vec(-.10,.0,.03*s),vec(0,-.023,0),vec(.10,.0,-.03*s)]);
  let eye=add(g,new T.TubeGeometry(path,16,.026,8,false),cyan,.237*s,.107,.804);
  eye.rotation.y=s*.022;eyes.push(eye);
  const f=new T.Group(),hinge=new T.Group(),flap=new T.Group();
  g.add(f);f.position.set(s*.59,-.03,-.08);
  f.add(hinge);hinge.position.x=s*.31;
  hinge.add(flap);flap.position.x=-s*.31;
  fins.push({f,hinge});
  let shape=new T.Shape();shape.moveTo(0,-.33);shape.lineTo(s*.93,.07);shape.quadraticCurveTo(s*1.04,.21,s*.84,.23);shape.lineTo(0,.22);shape.closePath();
  let wing=add(flap,new T.ExtrudeGeometry(shape,{depth:.08,bevelThickness:.034,bevelSize:.044,bevelSegments:4}),milk,0,.02,0);
  wing.rotation.x=pi/2;
  add(flap,ball,shell,s*.87,-.02,.12,.168,.072,.19);
  add(f,ball,teal,s*.31,-.024,.06,.22,.16,.38);
  add(f,tube,black,s*.31,-.024,.37,.142,.095,.142).rotation.x=pi/2;
  add(f,new T.TorusGeometry(.095,.018,10,32),cyan,s*.31,-.024,.425);
  add(f,ball,black,s*.31,-.024,.42,.068,.068,.032);
  add(flap,ball,gold,s*.923,-.02,.23,.045,.03,.05);
  add(g,ball,teal,s*.42,-.436,0,.098,.11,.35);
 }
 add(g,tube,black,0,.6,-.08,.147,.09,.147);
 add(g,tube,teal,0,.725,-.08,.035,.22,.035);
 add(g,ball,shell,0,.851,-.08,.102,.116,.102);
 add(g,ball,gold,0,.895,-.03,.079,.073,.079);
 add(g,ball,teal,0,-.54,.114,.194,.084,.225);
 let shield=bubble(g,1.25,.18);shield.scale.set(1.78,1.08,1.09);
 g.userData.tick=(t,fast,intro=false,dt=1/60)=>{
  casing.scale.z=intro?.77:.704;
  hatch.visible=!intro;
  fins.forEach(({f,hinge},i)=>{
   const side=i?1:-1;
   // Preserve the title pose. Under way, ports and swept tips point aft.
   f.scale.z=intro?1:-1;
   // Sweep only the foil about its pylon. Both thrusters stay parallel.
   hinge.rotation.y+=((fast?-side*.56:0)-hinge.rotation.y)*(1-Math.exp(-8.35*dt));
   f.rotation.z=side*(.07+Math.sin(t*1.32)*.065);
  });
  eyes.forEach(o=>o.scale.y=.99-.42*Math.max(0,Math.sin(t*1.25))**80);
  shield.material.uniforms.alpha.value=fast?.125:.055;
 };return g;
}
function glowTex(){
 const c=document.createElement('canvas');c.width=c.height=128;let k=c.getContext('2d'),g=k.createRadialGradient(64,64,0,64,64,64);
 g.addColorStop(0,'#ffffff');g.addColorStop(.33,'#ffffff70');g.addColorStop(1,'#ffffff00');k.fillStyle=g;k.fillRect(0,0,128,128);return new T.CanvasTexture(c);
}
const aura=glowTex();
function memory(){
 const g=new T.Group(),mat=neon(0xffdf62);
 bubble(g,.55,.8);add(g,new T.OctahedronGeometry(.254),mat).scale.y=1.26;
 const sprite=new T.Sprite(new T.SpriteMaterial({map:aura,color:0xffc73d,transparent:true,depthWrite:false,blending:T.AdditiveBlending}));
 sprite.scale.setScalar(2.8);g.add(sprite);
 let halo=add(g,new T.TorusGeometry(.47,.014,8,48),neon(0xffffce));
 halo.rotation.x=1.17;
 for(let i=0;i<6;i++){let a=i*pi/3;add(g,ball,mat,Math.sin(a)*.58,Math.cos(a)*.47,Math.sin(a)*.18,.026,.026,.026);}
 g.userData.tick=t=>{g.rotation.y=t*.56;halo.rotation.y=t*.9;};return g;
}
function garden(mode,U){
 const root=new T.Group(),ice=mode.startsWith('polar'),deep=['trench','deep','vent','wreck'].includes(mode),warm=['reef','med','atlantic','ocean','myth'].includes(mode),wreck=mode==='wreck';
 let seed=mode==='uraga'?991:mode.split('').reduce((n,c)=>n*13+c.charCodeAt(0),23);const rnd=()=>((seed=Math.imul(1664525,seed)+1013904223>>>0)/4294967296),pick=a=>a[Math.floor(rnd()*a.length)];
 let base;
 const batches=[],temp=new T.Object3D();
 function batch(geometry,params={}){
  let items=[];
  batches.push(()=>{
    if(!items.length)return;
    let mat=new T.MeshLambertMaterial(params);
    mat.onBeforeCompile=shader=>{
      const gl=`varying vec3 vReef;
      uniform float t,shine;
      uniform sampler2D waterTex;
      uniform vec2 slide; uniform vec4 sightLine;
      `;
      for(let k of ['t','shine','waterTex','slide','shelf','sightLine'])shader.uniforms[k]=U[k];
      shader.vertexShader='attribute vec2 aBase;uniform sampler2D shelf;\n'+gl+shader.vertexShader.replace('#include <project_vertex>',`
        vec4 local=instanceMatrix*vec4(transformed,1.);
        vec2 cell=aBase-slide;
        vec2 tile=floor((cell+28.)/56.);
        local.xz-=56.*tile;
        vec2 delta=cell-56.*tile;
        float edge=1.-smoothstep(19.,27.9,max(abs(delta.x),abs(delta.y)));
        float spread=.60+.40*cos(dot(aBase-56.*tile,vec2(.131,.075)));
        float growth=edge*(.46+.54*spread);
        local.xz=mix(aBase-56.*tile,local.xz,growth);
        local.y*=growth;
        vec2 uvBed=(mod(cell+28.,56.)+4.5)/65.;
        if(instanceMatrix[3].y<13.)local.y+=(texture2D(shelf,uvBed).r*255.-128.)/6.;
        #ifdef USE_COLOR
          local.x+=.113*transformed.y*sin(t*1.2+instanceMatrix[3].x*.47+transformed.y*1.9);
        #endif
        vec4 wp=modelMatrix*local;
        vReef=wp.xyz;
        vec4 mvPosition=viewMatrix*wp;
        gl_Position=projectionMatrix*mvPosition;
      `);
      shader.fragmentShader=gl+shader.fragmentShader.replace('#include <opaque_fragment>',`
        vec2 u=(vReef.xz+slide+vReef.y*.33)*.085;
        float n=texture2D(waterTex,u*.61).g;
        vec2 f=u+.063*sin(22.*u.yx+t*.8);
        float ca=texture2D(waterTex,f+.01*t).r+.55*texture2D(waterTex,f.yx-.012*t).r;
        float grain=texture2D(waterTex,vReef.xy*.083+vReef.z*.045).b;
        float viewDist=length(vReef-cameraPosition);
        vec3 sight=normalize(cameraPosition);
        float along=dot(vReef,sight);
        float radius=length(vReef-sight*along);
        float clearPath=smoothstep(1.3,2.9,radius+max(-.45-along,0.));
        if(sightLine.w>.0){
          vec3 path=sightLine.xyz-cameraPosition;
          float u=clamp(dot(vReef-cameraPosition,path)/max(.001,dot(path,path)),0.,1.);
          float transverse=length(vReef-mix(cameraPosition,sightLine.xyz,u));
          clearPath=min(clearPath,smoothstep(sightLine.w,sightLine.w+.68,transverse));
         }
         if(viewDist<.9||grain>clearPath)discard;
        outgoingLight*=(.43+.67*n+.13*grain+ca*.49*shine);
        outgoingLight+=.04*shine*ca*vec3(.38,.94,.84);
        #include <opaque_fragment>
      `);
    };
    geometry.setAttribute('aBase',new T.InstancedBufferAttribute(new Float32Array(items.flatMap(v=>v[2])),2));
    let mesh=new T.InstancedMesh(geometry,mat,items.length);mesh.frustumCulled=false;
    items.forEach(([mat,col],i)=>{mesh.setMatrixAt(i,mat);mesh.setColorAt(i,col);});root.add(mesh);
  });
  return (c,x,y,z,w,h,d,rz=0,ry=0,rx=0)=>{
    temp.position.set(x,y,z);temp.scale.set(w,h,d);temp.rotation.set(rx,ry,rz,'YXZ');temp.updateMatrix();
    items.push([temp.matrix.clone(),new T.Color(c),base||[x,z]]);
  };
 }
 let stoneG=new T.DodecahedronGeometry(1,1);
 let v=stoneG.attributes.position;
 for(let i=0;i<v.count;i++){let x=v.getX(i),y=v.getY(i),z=v.getZ(i),r=1+.13*Math.sin(x*4+y*7)*Math.cos(z*12+x);v.setXYZ(i,x*r,y*r,z*r);}
 stoneG.computeVertexNormals();
 let stone=batch(stoneG),ell=batch(new T.SphereGeometry(1,9,6)),stick=batch(new T.CylinderGeometry(.71,1,1,6)),disc=batch(new T.CylinderGeometry(1,.8,1,13));
 let leafG=new T.PlaneGeometry(1,1,2,7),lv=leafG.attributes.position,cs=[];
 for(let i=0;i<lv.count;i++){let x=lv.getX(i),y=lv.getY(i)+.5;lv.setXYZ(i,x*(.11+.89*Math.sin(y*pi)**.64)+.37*Math.sin(y*6.1),y,.12*Math.sin(y*4)+.085*Math.abs(x));cs.push(.26+.74*y,.32+.68*y,.33+.67*y);}
 leafG.setAttribute('color',new T.Float32BufferAttribute(cs,3));leafG.computeVertexNormals();
 let leaf=batch(leafG,{side:T.DoubleSide,vertexColors:true});
 function fronds(x,y,z,h){
  for(let i=0;i<11;i++){
   let a=rnd()*pi*2;
   leaf(pick([0x8db638,0x489b55,0x0ea971,0x347756,0xb7c946,0x33905b]),x+.14*Math.sin(a),y,z+.14*Math.cos(a),(.075+rnd()*.065)*h,h*(.43+rnd()*.7),h*.82,rnd()*.58,a,rnd()*.26);
  }
 }
 function fan(x,y,z,h){
  let c=pick([0xff623e,0xe65461,0xffaa32,0xd94d80,0xff7e59,0x8c51bc]),a=rnd()*2;
  function branch(x,y,z,b,l,n){
    let dx=-Math.sin(b)*l*Math.cos(a),dy=Math.cos(b)*l,dz=Math.sin(b)*l*Math.sin(a);
    let r=(.038+n*.017)*h;
    stick(c,x+dx/2,y+dy/2,z+dz/2,r,l*1.1,r,b,a);
    if(n){for(let j=-1;j<=1;j+=2)branch(x+dx,y+dy,z+dz,b*.78+j*(.33+rnd()*.52),l*(.62+.22*rnd()),n-1);}
    else ell(0xffb26f,x+dx,y+dy,z+dz,r*.9,r*1.2,r*.9);
  }
  for(let j=-1;j<=1;j++)branch(x,y,z,j*.88,.37*h,3);
 }
 function tubeSponge(x,y,z,h){
   let c=pick([0xfe9835,0xe75273,0xd46893,0x7752ac,0xe06a3e]);
   for(let i=0;i<6;i++){
    let w=h*(.07+rnd()*.095),r=rnd()*h*.42,l=(.32+rnd()*.63)*h,xx=x+Math.cos(i)*r,zz=z+Math.sin(i)*r;
    disc(c,xx,y+l*.48,zz,w,l,w);ell(0x7e364f,xx,y+l*.99,zz,w*.67,w*.14,w*.67);
   }
 }
 function table(x,y,z,h){
   let c=pick([0xf29c50,0xe85d44,0xff9e70,0xe85667,0xecbf51]);
   for(let j=0;j<10;j++){
    let u=x+Math.sin(j*2.4)*h*.49,w=z+Math.cos(j*2.4)*h*.4,r=h*(.31+rnd()*.35);
    ell(0xffcf97,u,y+j*.064*h,w,r,h*.081,r*.81);ell(c,u,y+(j*.064+.052)*h,w,r*.93,h*.083,r*.77);
   }
 }
 const colors=deep?[0x494468,0x384563,0x665069]:ice?[0x5f8aa5,0x698794,0x697999]:[0x42635a,0x2d5d60,0x70775c,0x366767,0x5c7d6f];
 function outcrop(x,z,w,h,near){
  if(mode==='uraga')h*=.29;
  base=[x,z];
  let y=wreck?0:Ocean.height(x,z);
  stone(pick(colors),x,y-.26*h,z,w,h,w*.76,.19*rnd(),rnd()*5);
  if(!near)return;
  for(let i=0;i<10;i++){
   let a=i*2.4,xx=x+Math.sin(a)*w*.92,zz=z+Math.cos(a)*w*.7,sz=w*(.19+.36*rnd());
   stone(pick(colors),xx,y,zz,sz,sz*(.55+rnd()*.8),sz*.88,rnd()*.45,a);
  }
  if(ice||deep)return;
  for(let i=0;i<8;i++){
   if(mode==='uraga'&&i>=2)break;
   let a=i*2.4,r=rnd()*.93,xx=x+Math.sin(a)*w*r,zz=z+Math.cos(a)*w*r*.78,yy=y+h*(Math.sqrt(1-r*r)-.34);
   let s=Math.min(w,1.15)*(.45+rnd()*.95);
   if(warm&&i%4!==1)pick([fan,tubeSponge,fan,table])(xx,yy,zz,s);else fronds(xx,yy,zz,s*(mode==='reef'?1.3:1.82));
  }
 }
 if(!wreck){
  for(let s of [-1,1]){
   outcrop(s*6.55,-3.6,2.99,3.22,true);outcrop(s*4.59,-6.2,1.75,1.63,true);
   outcrop(s*8.5,-10.6,3.12,5.1,true);outcrop(s*3.4,-.3,1.38,1.44,true);
  }
 }
 for(let i=0;i<52;i++){
  let x=rnd()*62-31,z=rnd()*62-31;
  if(Math.abs(x)<9&&Math.abs(z)<14||wreck&&Math.abs(x)<15&&Math.abs(z)<24)continue;
  let size=.62+rnd()*2.3;
  outcrop(x,z,size,size*(.23+rnd()*.66),i<22&&!wreck);
 }
 base=null;
 for(let i=0;i<510;i++){
  let x=rnd()*46-23,z=rnd()*46-23,y=wreck?0:Ocean.height(x,z),s=.031+rnd()**3*.28;
  if(!ice&&!deep&&i<95&&Math.abs(x)>2)fronds(x,y-.1,z,.45+1.12*rnd());else stone(pick(colors),x,y,z,s,s*.64,s*.89);
 }
 if(ice)for(let i=0;i<41;i++){
  let x=rnd()*50-25,z=rnd()*50-25;
  stone(pick([0x9ed6ed,0x71c1df,0xabeafa]),x,15.2,z,2.2+3*rnd(),2.4+rnd()*1.7,2.7+rnd()*2,.2-rnd()*.4,rnd()*5);
 }
 if(mode==='vent')for(let i=0;i<15;i++){
  let x=2.2+Math.sin(i*2.3)*1.8,z=-5+Math.cos(i*2.3)*1.7,h=2+4*rnd();
  stick(0x523b45,x,h/2,z,.38,h,.41);disc(0xe27b43,x,h,z,.28,.15,.28);
  for(let j=0;j<7;j++)ell(0x735045,x+.13*rnd(),h*j/8,z,.41,.22,.42);
 }
 if(mode==='myth'||mode==='med'){
  for(let i=0;i<10;i++){
   let x=(i%5-2)*4.6,z=-13-Math.floor(i/5)*5,h=i===2?1:3+rnd()*5;
   disc(0xe2c4a4,x,h/2,z,.71,h,.72);disc(0xf3d3ba,x,h,z,.9,.54,.9);
   for(let j=0;j<h;j+=1.2)disc(0xbf9f76,x,j,z,.73,.07,.73);
  }
 }
 if(mode==='uraga'||mode==='deep'){
  for(let i=-12;i<=12;i++){
   let x=-3.4+Math.sin(i*.3);
   stick(0xf5a335,x,Ocean.height(x,i*2)+.08,i*2,.09,2.14,.09,0,.15*Math.cos(i*.3),pi/2);
   if(!(i%4))disc(0x14455c,x,Ocean.height(x,i*2)+.12,i*2,.16,.52,.16,0,0,pi/2);
  }
 }
 batches.forEach(fn=>fn());
 // Mid-distance stones sit on fixed metre cells outside the detailed garden.
 // Rebase the local origin at cell boundaries, without scrolling the rocks.
 if(!wreck){
  const material=new T.MeshLambertMaterial();
  // Match the water tint of the sediment behind the rocks at grazing angles.
  material.onBeforeCompile=s=>{
   s.uniforms.bottomTint=U.abyss;s.uniforms.waterTint=U.sea;
   s.fragmentShader='uniform vec3 bottomTint,waterTint;\n'+s.fragmentShader.replace('#include <fog_fragment>',`
    float d=length(vViewPosition);
    float up=-(vec4(normalize(vViewPosition),0.)*viewMatrix).y;
    vec3 tint=mix(bottomTint,waterTint,smoothstep(-.57,.08,up));
    float farBlend=smoothstep(57.,94.,d);
    gl_FragColor.rgb=mix(gl_FragColor.rgb,tint,1.-exp(-.004*d-.000019*d*d));
    gl_FragColor.rgb=mix(gl_FragColor.rgb,mix(waterTint*.55,bottomTint,.48),farBlend*.23);
   `);
  };
  const rocks=new T.InstancedMesh(stoneG,material,19*19*3);
  rocks.frustumCulled=false;rocks.name='Outcrops';root.add(rocks);
  const rgb=new T.Color();
  let cellX,cellZ,revision,anchor;
  root.userData.place=(loc,ground,kind,north)=>{
   rocks.visible=kind==='grid';
   if(!rocks.visible)return;
   const size=12,X=Math.floor(loc.x/size),Z=Math.floor(loc.z/size);
   rocks.position.y=ground;
   if(anchor===loc&&X===cellX&&Z===cellZ&&revision===Terrain.version)return;
   cellX=X;cellZ=Z;revision=Terrain.version;anchor=loc;
   // The parent is offset by -x,-bed,-z. Instance y uses negative depth.
   let count=0;
   for(let i=X-9;i<=X+9;i++)for(let k=Z-9;k<=Z+9;k++){
    let h=Math.imul(i,1099129)^Math.imul(k,3133789)^971;
    const random=()=>{h=Math.imul(h^(h>>>16),0x45d9f3b);return ((h^(h>>>16))>>>0)/4294967296};
    const x=(i+random())*size,z=(k+random())*size;
    const field=.48+.27*Math.cos(x*.075+z*.061)+.23*Math.sin(z*.114-x*.025);
    if(field<random()*.96||Math.hypot(x,z)<16)continue;
    const dx=x-loc.x,dz=z-loc.z;
    const point=Nav.step(loc,Math.atan2(dx,-dz)+north,Math.hypot(dx,dz));
    const baseY=Geo.elevation(point.lat,point.lon),az=random()*6.28;
    if(baseY>-4)continue;
    const radius=(1.4+3.7*random())*field,high=radius*(deep?.22:.36);
    for(let j=0;j<3;j++){
     const r=radius*(1-.3*j);
     temp.position.set(x+Math.sin(az)*j*radius*.81,baseY-.17*high,z+Math.cos(az)*j*radius*.81);
     temp.rotation.set(random()*.25,az+random(),.14*random());
     temp.scale.set(r,high*(1-.24*j),r*.75);
     temp.updateMatrix();rocks.setMatrixAt(count,temp.matrix);
     rocks.setColorAt(count++,rgb.set(colors[Math.floor(random()*colors.length)]).multiplyScalar(.55+random()*.37));
    }
   }
   rocks.count=count;rocks.instanceMatrix.needsUpdate=true;
   if(rocks.instanceColor)rocks.instanceColor.needsUpdate=true;
  };
 }
 return root;
}
window.Models={garden,puka,memory,bubble,aura};
})();
