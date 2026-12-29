// Below-water fittings in metres. Local +X is forward, +Z starboard, Y=0 the waterline.
(()=>{
'use strict';
const T=THREE,PI=Math.PI,TAU=2*PI,sides=[-1,1];
const V=(...p)=>new T.Vector3(...p);
const mix=(a,b,t)=>a+(b-a)*t;
const ease=(a,b,t)=>T.MathUtils.smoothstep(t,a,b);
const red=0xb74032,oxide=0x96312b,boot=0x162d3c,zinc=0xacbcbc,iron=0x40535c;
const brass=0xfab452,gold=0xb56627;

// Batch the fixed parts and the rotating screw separately.
function parts(){
 const p=[],n=[],c=[];
 function add(g,color,x=0,y=0,z=0,ax=0,ay=0,az=0){
  g.rotateX(ax);g.rotateY(ay);g.rotateZ(az);g.translate(x,y,z);
  const a=g.attributes.position,b=g.attributes.normal,idx=g.index,col=new T.Color(color);
  for(let i=0;i<(idx?idx.count:a.count);i++){
   const k=idx?idx.getX(i):i;
   p.push(a.getX(k),a.getY(k),a.getZ(k));n.push(b.getX(k),b.getY(k),b.getZ(k));
   c.push(col.r,col.g,col.b);
  }
  g.dispose();
 }
 function mesh(name){
  const g=new T.BufferGeometry();
  for(const [label,values] of [['position',p],['normal',n],['color',c]])
   g.setAttribute(label,new T.Float32BufferAttribute(values,3));
  const m=new T.MeshPhongMaterial({vertexColors:true,side:T.DoubleSide,shininess:24,specular:0x285a61});
  const o=new T.Mesh(g,m);o.name=name;return o;
 }
 return {add,mesh};
}
function grid(nx,ny,point){
 const positions=[],index=[];
 for(let i=0;i<=nx;i++)for(let j=0;j<=ny;j++){
  const k=positions.length/3;
  positions.push(...point(i/nx,j/ny));
  if(i&&j)index.push(k-ny-2,k-1,k,k-ny-2,k,k-ny-1);
 }
 const g=new T.BufferGeometry();
 g.setAttribute('position',new T.Float32BufferAttribute(positions,3));
 g.setIndex(index);g.computeVertexNormals();
 return g;
}
function oval(batch,color,x,y,z,a,b,c){
 batch.add(new T.SphereGeometry(1,28,14).scale(a,b,c),color,x,y,z);
}
function bar(batch,color,r,from,to,r2=r){
 const start=V(...from),end=V(...to),centre=start.clone().lerp(end,.5);
 const g=new T.CylinderGeometry(r2,r,start.distanceTo(end),16);
 g.applyQuaternion(new T.Quaternion().setFromUnitVectors(V(0,1,0),end.sub(start).normalize()));
 batch.add(g,color,...centre.toArray());
}
function block(batch,color,x,y,z,w,h,d){
 batch.add(new T.BoxGeometry(w,h,d),color,x,y,z);
}
function ring(batch,color,x,y,z,r,t,axis='z'){
 batch.add(new T.TorusGeometry(r,t,8,36),color,x,y,z,axis==='y'?PI/2:0,axis==='x'?PI/2:0);
}

// One pitched, cambered section at each radius. A closed foil keeps a
// rounded leading edge and a thin, visible trailing edge at grazing angles.
function screw(radius,blades,hand,cpp=false){
 const batch=parts(),r=radius;
 oval(batch,gold,0,0,0,.38*r,.193*r,.193*r);
 bar(batch,brass,.204*r,[-.135*r,0,0],[.18*r,0,0],.21*r);
 ring(batch,gold,-.14*r,0,0,.19*r,.014*r,'x');
 bar(batch,brass,.06*r,[-.4*r,0,0],[-.15*r,0,0],.186*r);
 for(let j=0;j<blades;j++){
  const a=TAU*j/blades;
  if(cpp){
   const foot=f=>[0,f*r*Math.cos(a),f*r*Math.sin(a)];
   bar(batch,brass,r*.112,foot(.14),foot(.235));
  }
  const foil=grid(24,20,(u,v)=>{
   const length=.176+.824*u;
   const chord=(.188+.274*Math.sin(PI*Math.pow(u,1.35)))*Math.sqrt(1-Math.pow(u,7))*Math.sqrt(4/blades);
   const t=Math.cos(v*TAU),thickness=(.049-.041*u)*Math.sin(v*TAU)*(1-.28*t);
   const pitch=Math.atan2(.94,TAU*length);
   const camber=.045*chord*(1-t*t);
   const skew=.48*u*u-.082*u;
   const angle=a+hand*(skew+t*chord*Math.cos(pitch)/length);
   const x=t*chord*Math.sin(pitch)+camber+thickness-.115*u*u;
   return [x*r,r*length*Math.cos(angle),r*length*Math.sin(angle)];
  });
  batch.add(foil,brass);
 }
 const prop=batch.mesh('Propeller · '+blades+' blades');
 prop.material.shininess=58;prop.material.specular.setHex(0xffda85);
 prop.userData={hand,blades};
 return prop;
}

function hullProfile(spec,L,B,D){
 const work=spec.family==='work';
 const stations=UragaFleet.sections[spec.shape].map(([u,w,rake])=>[u-rake*.68,w]);
 const stern=stations[0][0],bow=stations.at(-1)[0];
 const fine=spec.family==='ferry'||work;
 function depth(u){
  const aft=work?.16:.22;
  const rise=spec.drive==='outboard'?.68:spec.drive==='jet'?.83:.085;
  const run=mix(rise,1,ease(.056,aft,u));
  const entry=1-(spec.bulb===false||work?.91:.77)*ease(.865,1,u);
  return D*run*entry;
 }
 function width(u,y){
  const i=stations.findIndex(row=>row[0]>=u);
  let half;
  if(i<0)half=stations.at(-1)[1];
  else if(i===0)half=stations[0][1];
  else{
   const [a,w]=stations[i-1],[b,v]=stations[i];
   half=mix(w,v,(u-a)/(b-a));
  }
  const q=Math.min(1,Math.max(0,-y/depth(u)));
  const power=mix(1.72,fine?3.25:5.6,ease(.06,.3,u)*(1-ease(.67,.93,u)));
  return B*.5*half*Math.pow(Math.max(0,1-q**power),1/power)*(1-.23*q*ease(.76,.96,u));
 }
 return {depth,width,stations,stern,bow};
}

// Split both hull skins around the bow tunnel mouths. The bore and lip
// follow the same curved plating, so a side view looks through the ship.
function shell(batch,spec,ship){
 const {length:L,beam:B,draft:D}=ship;
 const work=spec.family==='work',d=spec.drive==='jet'?D*.22:D;
 const {depth,width,stations,stern,bow}=hullProfile(spec,L,B,d);
 const holes=spec.thrusters.map(f=>({u:1-f,y:-.49*d,r:Math.min(d*.189,L*.0096,1.74)}));
 const xs=new Set(stations.map(row=>row[0]));
 for(let i=1;i<72;i++)xs.add(mix(stern,bow,i/72));
 for(const hole of holes)for(let i=0;i<=36;i++)xs.add(hole.u+hole.r*Math.cos(PI*i/36)/L);
 const us=[...xs].sort((a,b)=>a-b);
 const point=(u,y,s)=>[(u-.5)*L,y,s*width(u,y)];
 const gap=(u)=>{
  for(const {u:c,y,r} of holes){
   const x=(c-u)*L;
   if(Math.abs(x)<=r)return [y+Math.sqrt(r*r-x*x),y-Math.sqrt(r*r-x*x)];
  }
  const mid=-depth(u)*.49;
  return [mid,mid];
 };
 const lowerHull=new T.Color(oxide);
 const paint=spec.family==='ferry'?0x155273:spec.family==='tanker'?0x733433:0x234657;
 const levels=[u=>d*.36,u=>d*.031,u=>-.036*d,u=>-depth(u)*.077,u=>gap(u)[0],u=>gap(u)[1],u=>-depth(u)];
 for(const s of sides){
  const strip=(lo,hi,n,tint)=>{
   const g=grid(us.length-1,n,(a,t)=>{
    const u=us[Math.round(a*(us.length-1))],y=mix(lo(u),hi(u),1-(1-t)**2);
    return point(u,y,s);
   });
   batch.add(g,tint);
  };
  strip(levels[0],levels[1],1,paint);
  strip(levels[1],levels[2],1,boot);
  strip(levels[2],levels[3],1,0xe9bd85);
  strip(levels[3],levels[4],6,red);
  strip(levels[5],levels[6],14,lowerHull);
  // Sacrificial anodes, sea chests and a long, narrow bilge keel.
  if(!work){
   batch.add(grid(32,1,(a,t)=>{
    const u=.26+.43*a;
    const y=-d*(.847+.037*t*Math.sin(PI*a));
    return [(u-.5)*L,y,s*(width(u,-d*.847)+.057*d*t*Math.sin(PI*a))];
   }),0x66292a);
   for(const u of [.134,.18,.29,.47,.65,.79,.835]){
    const y=-depth(u)*.42;
    block(batch,zinc,(u-.5)*L,y,width(u,y)*s,d*.102,d*.038,d*.037);
   }
   const y=-d*.69,z=width(.31,y);
   block(batch,boot,-.19*L,y,s*z,.42*d,.24*d,.047*d);
   for(let i=-4;i<=4;i++)block(batch,iron,-.19*L+i*.043*d,y,s*(z+.027*d),.016*d,.238*d,.024*d);
  }
 }
 for(const u of [stern,bow]){
  batch.add(grid(1,26,(a,t)=>{
   const y=mix(d*.36,-depth(u),1-(1-t)**2);
   return point(u,y,2*a-1);
  }),oxide);
 }
 batch.add(grid(us.length-1,1,(a,t)=>point(us[Math.round(a*(us.length-1))],d*.36,2*t-1)),0x506574);
 if(!work&&spec.bulb!==false){
  // Longitudinal sections give the bulb a finer neck and a rounded fore end.
  const nose=(bow-.5)*L;
  const span=.089*L,base=nose-.075*L;
  batch.add(grid(28,32,(a,t)=>{
   const f=Math.sin(PI*a)**.51*(.82+.22*a);
   return [base+span*a,-d*(.635+.09*a)+.271*d*f*Math.sin(t*TAU),Math.min(B*.137,d*.46)*f*Math.cos(t*TAU)];
  }),red);
 }
 for(const {u,y,r} of holes){
  function bore(a,t){
   const dx=r*Math.cos(a*TAU),dy=r*Math.sin(a*TAU);
   return [L*(u-.5)+dx,y+dy,width(u+dx/L,y+dy)*(2*t-1)];
  }
  batch.add(grid(72,2,bore),0x3a2727);
  for(const s of sides){
   const lip=grid(72,8,(a,t)=>{
    const radius=r*(1.044+.047*Math.cos(t*TAU));
    const dx=radius*Math.cos(a*TAU),dy=radius*Math.sin(a*TAU);
    return [(u-.5)*L+dx,y+dy,s*(width(u+dx/L,y+dy)+r*(.03+.045*Math.sin(t*TAU)))];
   });
   batch.add(lip,0xd56746);
   for(let i=-2;i<=2;i++){
    const x=(u-.5)*L+i*.34*r,h=Math.sqrt(r*r-(i*.34*r)**2);
    bar(batch,iron,.031*r,[x,y-h,s*width(u+i*.34*r/L,y-h)],[x,y+h,s*width(u+i*.34*r/L,y+h)]);
   }
  }
  const x=(u-.5)*L;
  bar(batch,iron,.19*r,[x,y,-r*.46],[x,y,r*.46]);
  for(let j=0;j<4;j++)batch.add(grid(12,4,(a,t)=>{
   const q=j*PI/2+.32*a+.29*(2*t-1)*Math.sin(PI*a)**.4;
   return [x+r*(.11+.8*a)*Math.cos(q),y+r*(.11+.8*a)*Math.sin(q),r*.22*(t-.5)];
  }),brass);
 }
 // Continuous topsides and a restrained deck silhouette at the surface.
 const house=spec.family==='ferry'||work;
 const x=(house?0:-.28)*L;
 block(batch,0xe7eee9,x,.53*d,0,L*(house?.49:.116),.46*d,.72*B);
 block(batch,0x153e55,x,.7*d,0,L*(house?.496:.12),.087*d,.73*B);
 if(spec.family==='container')for(let i=0;i<7;i++)
  block(batch,[0x407176,0x97372a,0x535b6a][i%3],L*(i*.079-.152),.56*d,0,L*.075,.4*d,B*.7);
 if(spec.family==='lng')for(let i=0;i<4;i++)oval(batch,0xdbe2df,L*(i*.151-.15),.37*d,0,B*.42,B*.42,B*.42);
}

// Balanced, tapered rudder with an elliptical leading edge and a sharp tail.
function rudder(batch,x,z,d,chord){
 const top=-.09*d;
 bar(batch,iron,.068*d,[x,0,z],[x,-.31*d,z]);
 const point=(a,t)=>{
  const y=mix(top,-d*.982,t),u=(1-Math.cos(TAU*a))*.5;
  const c=chord*(1-.18*t);
  return [x+c*(.285-u)-t*.03*d,y,z+c*.118*Math.sin(TAU*a)*(1.4-u)];
 };
 batch.add(grid(22,5,point),0xb94435);
 for(const t of [0,1])batch.add(grid(12,1,(a,b)=>point(b?a/2:1-a/2,t)),oxide);
 for(const t of [.22,.56,.85])for(const s of sides)
  block(batch,zinc,x-.061*d,mix(top,-d*.982,t),z+s*.115*chord,.146*d,.046*d,.042*d);
}
function propulsion(batch,spec,ship,root){
 const {length:L,draft:D,beam:B,spacing}=ship;
 const {drive,blades}=spec;
 if(drive==='jet'){
  for(const s of sides){
   const z=s*.25*B;
   bar(batch,iron,.043*B,[-L*.46,-D*.135,z],[-L*.39,-D*.135,z]);
   ring(batch,zinc,-L*.46,-D*.135,z,.042*B,.006*B,'x');
  }
  for(const [x,w,legs] of [[L*.422,B*.78,[0]],[-L*.379,B*.978,[-B*.255,B*.255]]]){
   for(const z of legs)bar(batch,iron,.027*B,[x,-.95*D,z],[x+L*.023,0,z],.044*B);
   oval(batch,iron,x,-.96*D,0,.097*B,.039*D,.5*w);
  }
  return;
 }
 const tandem=drive==='crp'||drive==='pod',azimuth=drive==='azimuth',outboard=drive==='outboard';
 const twin=blades.length===2&&!tandem;
 const x=outboard?-.53*L:azimuth?-.37*L:-.42*L;
 const radius=Math.min((azimuth?.265:.335)*D,.037*L,twin?.41*spacing:.22*B);
 const y=outboard?-.93*D:-D*.616;
 function rotor(x,z,j,factor){
  const prop=screw(radius*factor,blades[j],j?1:-1,twin);
  prop.position.set(x,y,z);root.add(prop);
 }
 for(const side of twin?sides:[0]){
  const z=side*spacing/2;
  if(outboard){
   block(batch,iron,x+.26*D,-.18*D,0,.52*D,1.57*D,.21*D);
   block(batch,boot,x+.28*D,.46*D,0,.92*D,1.09*D,.74*D);
   block(batch,zinc,x+.24*D,-.57*D,0,.89*D,.047*D,.5*D);
  }else if(azimuth){
   bar(batch,iron,.14*D,[x+.14*D,y,z],[x+.14*D,0,z]);
   oval(batch,oxide,x+.2*D,y,z,.32*D,.12*D,.12*D);
   batch.add(new T.CylinderGeometry(radius*1.16,radius*1.08,radius*.91,36,1,true),oxide,x,y,z,0,0,PI/2);
   for(const s of sides)ring(batch,zinc,x+s*radius*.455,y,z,radius*(1.12-s*.04),.034*radius,'x');
  }else{
   const bearing=x+.53*radius;
   bar(batch,iron,.105*radius,[x,y,z],[x+.147*L,y,z]);
   bar(batch,zinc,.194*radius,[bearing,y,z],[bearing+.63*radius,y,z],.238*radius);
   if(twin){
    for(const sign of sides)bar(batch,oxide,.078*radius,[bearing+.23*radius,y,z],[bearing+.051*L,0,z+sign*.087*B],.148*radius);
   }else{
    bar(batch,oxide,.21*radius,[bearing+.64*radius,y,z],[x+.115*L,y,z],.69*radius);
    // A central skeg ties the stern tube to the bottom.
    batch.add(grid(28,12,(a,v)=>{
     const u=(1-Math.cos(TAU*a))*.5;
     return [bearing+.65*radius+.082*L*u,mix(y,0,v),(.54+.24*v)*radius*Math.sin(TAU*a)];
    }),oxide);
   }
  }
  rotor(x,z,side>0?1:0,1);
  if(tandem){
   const aft=x-radius*.971;
   rotor(aft,0,1,.872);
   bar(batch,iron,.112*radius,[aft,y,0],[x,y,0]);
   if(drive==='pod'){
    oval(batch,oxide,aft-.49*radius,y,0,.57*radius,.221*radius,.221*radius);
    bar(batch,oxide,.156*radius,[aft-.76*radius,y,0],[aft-.76*radius,0,0]);
   }else for(const s of sides)rudder(batch,aft-.53*radius,s*.94*radius,D,radius*.92);
  }else if(!azimuth&&!outboard){
   rudder(batch,x-1.07*radius,z,D,Math.min(.464*D,L*.038));
  }
 }
}

// Local plating and moving refraction highlights reuse Puka's ocean texture.
function finish(hull,U,draft){
 const m=hull.material;
 m.shininess=32;m.specular.setHex(0x456577);
 m.onBeforeCompile=shader=>{
  Object.assign(shader.uniforms,{waterTex:U.waterTex,phase:U.t,scaleD:{value:draft}});
  shader.vertexShader='varying vec3 steelPoint;\n'+shader.vertexShader.replace('#include <begin_vertex>',
    '#include <begin_vertex>\nsteelPoint=position;');
  shader.fragmentShader='varying vec3 steelPoint; uniform sampler2D waterTex; uniform float phase,scaleD;\n'+
   shader.fragmentShader.replace('#include <color_fragment>',`
    #include <color_fragment>
    vec3 p=steelPoint/scaleD;
    vec2 uv=vec2(p.x,p.y+.35*abs(p.z));
    vec2 patchUV=uv*vec2(1.22,4.5);
    patchUV.x+=floor(patchUV.y)*.5;
    vec2 edge=abs(fract(patchUV)-.5);
    vec2 aa=fwidth(patchUV);
    vec2 seam=(1.-smoothstep(vec2(.001),aa+.006,edge))*(1.-smoothstep(vec2(.035),vec2(.19),aa));
    float streaks=texture2D(waterTex,uv*vec2(1.8,.075)).g;
    float grain=texture2D(waterTex,uv*.42).b;
    vec2 q=steelPoint.xz*.058+steelPoint.y*.051;
    float light=texture2D(waterTex,q+vec2(phase*.023,0.)).r+texture2D(waterTex,q.yx*1.3-phase*.02).r;
    diffuseColor.rgb*=(.84+.31*streaks+.10*grain+.42*light-.19*(seam.x+seam.y));
    diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.019,.24,.31),.85*smoothstep(.01,.46,p.y));
   `);
 };
}
function vessel(ship,U){
 const root=new T.Group(),batch=parts(),spec=UragaFleet.ships[ship.model];
 root.name=spec.en;
 shell(batch,spec,ship);
 propulsion(batch,spec,ship,root);
 const hull=batch.mesh('Hull · '+spec.en);
 finish(hull,U,ship.draft);
 root.add(hull);
 const screws=root.children.filter(c=>c.userData.blades);
 root.userData.tick=time=>{
  for(const prop of screws){
   prop.rotation.x=prop.userData.hand*(.32+(ship.moving?time*1.38:0));
  }
 };
 return root;
}

// Stud links rotate by a quarter turn on alternating pitches. Instancing keeps
// the entire mooring, from the lower shackle to the sinker, in one draw.
function chain(top,bottom,bend){
 const path=new T.QuadraticBezierCurve3(V(0,-top,0),V(.05,-bottom+.33*(bottom-top),.04),V(bend,-bottom,0));
 const count=Math.max(1,Math.round(path.getLength()/.232));
 const batch=parts();
 const curve=new T.CurvePath();
 curve.add(new T.LineCurve3(V(.071,.065,0),V(.071,-.065,0)));
 for(let i=0;i<2;i++){
  const sign=i?1:-1;
  for(let j=0;j<10;j++){
   const end=k=>V(-sign*.071*Math.cos(PI*k/10),sign*(.065+.071*Math.sin(PI*k/10)),0);
   curve.add(new T.LineCurve3(end(j),end(j+1)));
  }
  if(!i)curve.add(new T.LineCurve3(V(-.071,-.065,0),V(-.071,.065,0)));
 }
 batch.add(new T.TubeGeometry(curve,26,.022,7,true),iron);
 bar(batch,iron,.014,[-.063,0,0],[.063,0,0]);
 const link=batch.mesh('Stud link');
 const mesh=new T.InstancedMesh(link.geometry,link.material,count);
 const placement=new T.Object3D(),up=V(0,1,0);
 mesh.name='Mooring chain';mesh.material.shininess=42;
 for(let i=0;i<count;i++){
  const t=(i+.5)/count;
  placement.position.copy(path.getPointAt(t));
  placement.quaternion.setFromUnitVectors(up,path.getTangentAt(t));
  placement.rotateY(i%2*PI/2+.34*Math.sin(t*7));
  placement.updateMatrix();
  mesh.setMatrixAt(i,placement.matrix);
  mesh.setColorAt(i,new T.Color(i%6===3?0xd5ad95:0xffffff));
 }
 return mesh;
}
function aid(mark,bottom,U){
 const root=new T.Group(),batch=parts(),floating=mark.type==='buoy';
 const tint={green:0x0aa975,red:0xd53425,striped:0xe94432,yellow:0xf2a729}[mark.color];
 root.name=mark.en;
 const bend=floating?Math.min(2.7,bottom*.108):0;
 const cyl=(color,a,b,top,base=top,x=0,z=0)=>batch.add(new T.CylinderGeometry(top,base,a-b,36),color,x,(a+b)/2,z);
 const footing=floating?1.36:2.14;
 cyl(0x737b78,-bottom+.32,-bottom-.62,footing,footing*1.07,bend);
 cyl(0xb0a68c,-bottom+.73,-bottom+.31,footing*.7,footing,bend);
 for(let i=0;i<10;i++){
  const a=TAU*i/10;
  cyl(iron,-bottom+.79,-bottom+.72,.054,.06,bend+Math.cos(a)*.66*footing,Math.sin(a)*.66*footing);
 }
 if(mark.wave){
  // Waverider demonstration. A short stabilising chain leads to rubber cord,
  // polypropylene rope and a float above a weight. Layout below is schematic.
  oval(batch,tint,0,0,0,.45,.45,.45);
  ring(batch,0x432d24,0,0,0,.456,.028,'y');
  cyl(0xfbb13b,-.397,-.48,.185,.138);
  ring(batch,zinc,0,-.526,0,.079,.014);
  const upper=chain(.6,1.56,0);
  root.add(upper);
  const joint=Math.min(1.56+(bottom-3)*.51,31.56);
  const a=[0,-1.56,0],b=[bend*.32,-joint,0],c=[bend-.22,-bottom+3.76,.12],d=[bend,-bottom+.96,0];
  bar(batch,0x231d20,.035,a,b);
  for(const [x,y,z] of [a,b]){
    cyl(zinc,y+.07,y-.07,.054,.06,x,z);
    ring(batch,brass,x,y,z,.062,.012,'y');
  }
  bar(batch,0xedd290,.023,b,c);
  oval(batch,0xffac18,...c,.16,.21,.16);
  bar(batch,0xedd290,.022,c,d);
  ring(batch,iron,bend,-bottom+.89,0,.148,.045);
  cyl(iron,-bottom+.8,-bottom+.715,.235,.26,bend);
  for(let i=0;i<7;i++){
   const th=i*TAU/7;
   ring(batch,0x7d4934,bend+.47*Math.cos(th),-bottom+.783,.47*Math.sin(th),.139,.033,i%2?'x':'y');
  }
 }else if(floating){
  cyl(iron,-bottom+.86,-bottom+.72,.39,.46,bend);
  ring(batch,0x754a33,bend,-bottom+.94,0,.209,.065);
  cyl(tint,.52,-.37,1.465);
  if(mark.color==='striped')for(let i=0;i<4;i++)
   batch.add(new T.CylinderGeometry(1.471,1.471,.89,12,1,true,i*PI/2,PI/4),0xf2ece2,0,.075,0);
  cyl(boot,-.37,-.48,1.49);
  cyl(0x994533,-.48,-.99,1.44,.72);
  cyl(iron,-.99,-1.36,.46,.38);
  cyl(0x252f36,-1.34,-1.48,.55);
  ring(batch,zinc,0,-1.27,0,.414,.033,'y');
  ring(batch,0x855131,0,-1.598,0,.178,.052);
  bar(batch,zinc,.047,[-.272,-1.51,0],[.272,-1.51,0]);
  for(let i=0;i<12;i++){
   const a=i*TAU/12;
   const foot=r=>[Math.cos(a)*r,-1.49,Math.sin(a)*r];
   bar(batch,zinc,.026,foot(.471),[.471*Math.cos(a),-1.425,.471*Math.sin(a)]);
   bar(batch,iron,.025,[1.42*Math.cos(a),-.48,1.42*Math.sin(a)],[.71*Math.cos(a),-.984,.71*Math.sin(a)]);
  }
  if(bottom>2.88)root.add(chain(1.711,bottom-1.112,bend));
 }else{
  cyl(iron,.53,-bottom+.62,.77,.92);
  cyl(tint,1.15,-1.32,.81);
  for(let y=1.39;y<bottom-.65;y+=3.1){
   cyl(boot,-y,-y-.134,.937);
   ring(batch,zinc,0,-y,0,.9,.032,'y');
  }
  for(const s of sides)for(const t of sides)
   bar(batch,iron,.15,[s*1.01,-bottom+.61,t*1.01],[s*.5,-bottom+3.33,t*.5]);
  cyl(zinc,-bottom+.91,-bottom+.7,1.21);
 }
 if(!mark.wave){
 cyl(tint,2.65,.36,.46,.72);
 cyl(boot,2.8,2.64,.63);
 cyl(0xffed95,3.17,2.8,.212);
 }
 const body=batch.mesh(floating?'Buoy and sinker':'Fixed pile and footing');
 finish(body,U,2.5);
 root.add(body);
 return root;
}
window.MarineModels={parts,vessel,aid};
})();
