// Original procedural learning scenes. Units are illustrative, independent of navigation.
// Rebuild only the destination being visited. No changes to the sampled earth grid.
(()=>{
'use strict';
const T=THREE,V=(...a)=>new T.Vector3(...a),{sin,cos,pow,sqrt,abs,min,max,PI}=Math,TAU=PI*2;
function make(key,site,U){
 const root=new T.Group();root.name='Study · '+key;
 const ticks=[],color=new T.Color(),o=new T.Object3D();
 const anchored=key==='channel'||key==='kerama';
 let anchor=null;
 const notes=root.userData.notes=[];
 const note=(x,y,z,ja,en,detail,desc)=>notes.push({point:V(x,y,z),title:[ja,en],body:[detail,desc]});
 // All destinations using a shared baked scene must have identical anchor
 // points for the live plumes and for the illustrated labels.
 const thermal=key==='smokers'||key==='volcano';
 let seed=Array.from(thermal?key:site.id).reduce((a,b)=>Math.imul(a,33)^b.charCodeAt(0),37811);
 const R=()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296),pick=a=>a[Math.floor(R()*a.length)],j=n=>n*(R()*2-1);
 const add=(g,m,x=0,y=0,z=0)=>{const obj=new T.Mesh(g,m);root.add(obj);obj.position.set(x,y,z);return obj};
 const matrix=(x,y,z,w,h,d,rx=0,ry=0,rz=0)=>{
   o.position.set(x,y,z);o.scale.set(w,h,d);o.rotation.set(rx,ry,rz,'YXZ');o.updateMatrix();return o.matrix;
 };
 // Local texture coordinates stay fixed on the rocks while the observer swims.
 function surface(detail=1){
  const m=new T.MeshLambertMaterial({vertexColors:false,side:T.DoubleSide});
  m.customProgramCacheKey=()=> 'study'+detail+anchored;
  m.onBeforeCompile=s=>{
   s.uniforms.studyBed=U.shelf;s.uniforms.grit=U.waterTex;s.uniforms.current=U.t;s.uniforms.shine=U.shine;
   s.vertexShader='varying vec3 localRock,worldRock;\n'+s.vertexShader.replace('#include <project_vertex>',`
     #include <project_vertex>
     vec4 rpos=vec4(transformed,1.);
     #ifdef USE_INSTANCING
       rpos=instanceMatrix*rpos;
     #endif
     localRock=rpos.xyz;worldRock=(modelMatrix*rpos).xyz;
   `);
   if(anchored){
    s.vertexShader='attribute vec2 rockFoot; uniform sampler2D studyBed;\n'+s.vertexShader.replace('#include <project_vertex>',`
      vec2 bedUV=(rockFoot+modelMatrix[3].xz+32.5)/65.;
      float heightAboveGrid=(texture2D(studyBed,bedUV).r*255.-128.)/6.;
      vec4 moved=instanceMatrix*vec4(transformed,1.);
      moved.y+=heightAboveGrid;
      vec4 mvPosition=modelViewMatrix*moved;
      gl_Position=projectionMatrix*mvPosition;
    `).replace('localRock=rpos.xyz;', 'rpos.y+=heightAboveGrid;localRock=rpos.xyz;');
   }
   s.fragmentShader='varying vec3 localRock,worldRock; uniform sampler2D grit;uniform float current,shine;\n'+s.fragmentShader.replace('#include <opaque_fragment>',`
    vec3 p=localRock;
    vec2 uv=p.xz+vec2(.247,.936)*p.y;
    vec3 g=texture2D(grit,uv*.134).rgb;
    float ns=texture2D(grit,uv*.039).g;
    float speck=texture2D(grit,uv*.54).g;
    vec2 wave=uv*.068+vec2(.008*current,.016*sin(uv.x+current*.27));
    float lens=texture2D(grit,wave).r+.67*texture2D(grit,wave.yx*1.66).r;
    float ridge=abs(sin(p.y*14.+g.g*15.+ns*24.));
    float rock=.47*ns+.51*g.g+.28*speck+.18*g.b+.19*ridge;
    outgoingLight*=mix(1.,.15+rock,${detail.toFixed(2)});
    outgoingLight*=.83+.47*shine*lens;
    outgoingLight+=.035*shine*lens*vec3(.33,.98,.95);
    float viewDist=length(cameraPosition-worldRock);
    vec3 eye=normalize(cameraPosition);
    float sideDist=length(worldRock-eye*dot(worldRock,eye));
    if(viewDist<.48||(dot(worldRock,eye)>-.45&&sideDist<1.15&&g.b>smoothstep(.36,1.15,sideDist))) discard;
    #include <opaque_fragment>
   `);
  };
  return m;
 }
 const rockMat=surface(.98),plain=surface(.29),light=new T.MeshBasicMaterial({side:T.DoubleSide});
 const forms=new Map();
 function batch(k,create,c,x,y,z,w,h,d,rx,ry,rz,mat){
   if(!forms.has(k))forms.set(k,{g:create(),m:mat,items:[]});
   forms.get(k).items.push([matrix(x,y,z,w,h,d,rx,ry,rz).clone(),c,anchor]);
 }
 const ell=(c,x,y,z,w,h,d,rz=0,ry=0,rx=0)=>{
   const fine=max(w,h,d)<.05,small=max(w,h,d)<.26;
   batch(fine?'bud':small?'clam':'shell',()=>fine?new T.OctahedronGeometry(1):small?new T.SphereGeometry(1,7,5):new T.SphereGeometry(1,10,7),c,x,y,z,w,h,d,rx,ry,rz,plain);
 };
 const block=(c,x,y,z,w,h,d,rz=0,ry=0,rx=0)=>batch('block',()=>new T.BoxGeometry(),c,x,y,z,w,h,d,rx,ry,rz,rockMat);
 const disk=(c,x,y,z,r,h,rz=0,rx=0)=>batch(r<.14?'flute':'disk',()=>new T.CylinderGeometry(1,1,1,r<.14?8:24),c,x,y,z,r,h,r,rx,0,rz,plain);
 const glow=(c,x,y,z,w,h=w,d=w)=>batch('gem',()=>new T.SphereGeometry(1,12,8),c,x,y,z,w,h,d,0,0,0,light);
 function rough(high){
   const g=new T.IcosahedronGeometry(1,high?3:1),a=g.attributes.position;
   for(let i=0;i<a.count;i++){
    let x=a.getX(i),y=a.getY(i),z=a.getZ(i);
    const u=1+.08*sin(x*6+z*4)*cos(10*y+z*3)+.037*sin(17*z+8*x+12*y);
    a.setXYZ(i,x*u,(y+.042*sin(7*x+6*z))*u,z*u);
   }
   g.computeVertexNormals();return g;
 }
 const stone=(c,x,y,z,w,h,d,rz=0,ry=0,rx=0)=>{const hi=w+h>2.25,grain=w+h<.23;batch(hi?'cliff':grain?'grain':'rock',()=>grain?new T.IcosahedronGeometry(1):rough(hi),c,x,y,z,w,h,d,rx,ry,rz,rockMat)};
 const ray=V(),up=V(0,1,0);
 function stick(c,a,b,r,taper=1,bright=false){
   const edges=r<.05?5:8;
   const id='rod'+taper+bright+'x'+edges;
   if(!forms.has(id))forms.set(id,{g:new T.CylinderGeometry(taper,1,1,edges),m:bright?light:plain,items:[]});
   ray.subVectors(b,a);o.position.lerpVectors(a,b,.5);o.scale.set(r,ray.length(),r);o.quaternion.setFromUnitVectors(up,ray.normalize());o.updateMatrix();
   forms.get(id).items.push([o.matrix.clone(),c,anchor]);
 }
 function arc(c,arr,r,bright=false){
   const m=bright?new T.MeshBasicMaterial({color:c}):new T.MeshLambertMaterial({color:c});
   add(new T.TubeGeometry(new T.CatmullRomCurve3(arr),22,r,7,false),m);
 }
 function ring(c,x,y,z,r,t,rx=0,ry=0,rz=0,bright=false){
   const ratio=Number((t/r).toFixed(3));
   batch('ring'+ratio+bright,()=>new T.TorusGeometry(1,ratio,6,48),c,x,y,z,r,r,r,rx,ry,rz,bright?light:plain);
 }
 function halo(c,x,y,z,r,opacity=.4){
   const s=new T.Sprite(new T.SpriteMaterial({map:Models.aura,color:c,depthWrite:false,blending:T.AdditiveBlending,opacity}));
   s.scale.set(r,r,1);s.position.set(x,y,z);root.add(s);return s;
 }
 // Continuous rows of rock, sediment and mineral bands with a joined seam.
 function sheet(cols,rows,fn,smooth=true,bright=false){
   const a=[],colors=[],idx=[];
   for(let j=0;j<=rows;j++)for(let i=0;i<=cols;i++){
     const [x,y,z,c,t=1]=fn(i/cols,j/rows,i,j);
     a.push(x,y,z);color.set(c).multiplyScalar(t);colors.push(color.r,color.g,color.b);
     let k=a.length/3-1;
     if(i&&j)idx.push(k-cols-2,k-cols-1,k,k,k-1,k-cols-2);
   }
   let g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(a,3));g.setAttribute('color',new T.Float32BufferAttribute(colors,3));g.setIndex(idx);
   if(!smooth){let old=g;g=old.toNonIndexed();old.dispose()}g.computeVertexNormals();
   const mat=bright?new T.MeshBasicMaterial({side:T.DoubleSide}):surface(.87);mat.vertexColors=true;return add(g,mat);
 }
 function cloud(count,palette,xb,yb,zb,span,sy,sz,size,velocity){
   const a=[],cols=[],b=[];
   for(let i=0;i<count;i++){
    a.push(xb+j(span),yb+R()*sy,zb+j(sz));color.set(pick(palette));cols.push(color.r,color.g,color.b);b.push((.18+R()**2)*size);
   }
   const geo=new T.BufferGeometry();
   geo.setAttribute('position',new T.Float32BufferAttribute(a,3));geo.setAttribute('color',new T.Float32BufferAttribute(cols,3));geo.setAttribute('radius',new T.Float32BufferAttribute(b,1));
   const m=new T.ShaderMaterial({transparent:true,depthWrite:false,blending:T.AdditiveBlending,vertexColors:true,uniforms:{clock:{value:0},power:{value:velocity}},
    vertexShader:`attribute float radius; uniform float clock,power; varying vec3 tint;varying float fade;
    void main(){
     vec3 p=position;
     float k=fract((p.y-(${yb.toFixed(3)}))/${sy.toFixed(3)}+clock*power);
     p.y=${yb.toFixed(3)}+k*${sy.toFixed(3)};
     p.x+=.34*sin(clock*.43+p.z+p.y*.32);
     vec4 q=modelViewMatrix*vec4(p,1.);
     gl_Position=projectionMatrix*q;gl_PointSize=clamp(860.*radius/max(.3,-q.z),1.3,33.);
     tint=color;fade=.91*sin(3.14159*k)*smoothstep(.8,4.,-q.z)*(1.-smoothstep(16.,33.,-q.z));
    }`,
    fragmentShader:`varying vec3 tint;varying float fade;
     void main(){float r=length(gl_PointCoord-.5);gl_FragColor=vec4(tint,fade*(.28*exp(-r*r*10.)+.72*(1.-smoothstep(.04,.21,r))));}`});
   const mesh=new T.Points(geo,m);mesh.frustumCulled=false;root.add(mesh);ticks.push(t=>m.uniforms.clock.value=t);
 }
 const basalt=[0x364258,0x454458,0x342e43,0x464458,0x484257,0x584356,0x252e44];
 function gravel(n,x,z,span,extent,palette,y=0){
   for(let i=0;i<n;i++){
    const u=x+j(span),v=z+j(extent),w=.025+R()**3*.26;
    stone(pick(palette),u,y,v,w,w*(.28+R()*.66),w*(.5+R()*.8),j(.2),j(3));
   }
 }
 // A tapered, sheared water volume. Integrate the mineral concentration
 // along the camera ray, rather than turning a plane to face the viewer.
 // The existing game noise texture supplies all octaves of the eddies.
 function plume(x,y,z,h,r,black,alpha=1){
   const base=max(.055,r*.055),lean=.092+j(.039);
   const g=new T.CylinderGeometry(r,base,h,18,1,false);
   const pos=g.attributes.position;
   for(let i=0;i<pos.count;i++){
    const v=pos.getY(i)+h*.5;
    pos.setXYZ(i,pos.getX(i)+v*lean,v,pos.getZ(i));
   }
   g.computeBoundingSphere();
   const m=new T.ShaderMaterial({
    transparent:true,depthWrite:false,
    uniforms:{time:{value:0},seed:{value:R()*17},tex:U.waterTex,opacity:{value:alpha},
     H:{value:h},R:{value:r},B:{value:base},drift:{value:lean},dark:{value:black?1:0}},
    vertexShader:`
     varying vec3 startPoint,ray;uniform float drift;
     void main(){
      startPoint=position;
      vec4 p=modelMatrix*vec4(position,1.);
      ray=p.xyz-cameraPosition;
      ray.x-=drift*ray.y;
      startPoint.x-=drift*position.y;
      gl_Position=projectionMatrix*viewMatrix*p;
     }`,
    fragmentShader:`
     varying vec3 startPoint,ray;
     uniform sampler2D tex;
     uniform float H,R,B,drift,dark,time,seed,opacity;
     float turb(vec3 p){
      vec2 q=vec2(p.x+.438*p.z,p.y-.321*p.z);
      float n=texture2D(tex,q*.219+seed).g;
      float b=texture2D(tex,(p.zy-p.xx*.37)*.451+.33*n+seed).g;
      return .5+1.39*(n*.58+b*.42-.491);
     }
     void main(){
      vec3 d=normalize(ray);
      float k=(R-B)/H,rad=B+k*startPoint.y;
      float a=dot(d.xz,d.xz)-k*k*d.y*d.y;
      float b=dot(startPoint.xz,d.xz)-rad*k*d.y;
      float c=dot(startPoint.xz,startPoint.xz)-rad*rad;
      float len=d.y>0.?(H-startPoint.y)/max(.00001,d.y):startPoint.y/max(.00001,-d.y);
      if(a>.00001)len=min(len,(-b+sqrt(max(0.,b*b-a*c)))/a);
      if(len<=.00001)discard;
      float weight=0.,light=0.;
      vec3 stepBy=d*(len*.1);
      vec3 p=startPoint+.5*stepBy;
      for(int i=0;i<10;i++){
       float t=clamp(p.y/H,0.,1.),w=B+k*p.y;
       vec3 v=vec3(p.x,p.y-time*.56,p.z);
       float n=turb(v*.91);
       float f=turb(2.34*v+vec3(n,-time*.104,seed));
       float u=turb(v*7.31+vec3(f,n,.72));
       float swell=smoothstep(.001,.144,t);
       float phase=t*35.-time*2.02+seed;
       vec2 axis=vec2(.179*sin(phase),.108*cos(t*23.-time*1.54+seed));
       vec2 q=p.xz/w-(axis+vec2(n-.5,f-.5)*.987)*swell;
       float dist=length(q);
       float jet=.83-.43*smoothstep(0.,.22,t)+.159*sin(phase*1.974+f)*swell;
       float grain=(.28*n+.367*f+.353*u-.5)*(.33+.67*swell);
       float rho=1.-smoothstep(.046,.32,dist-jet*.51-1.147*grain);
       rho*=clamp(.79+grain*3.2+.41*(u-.5),.04,1.)*(1.-smoothstep(.18,1.,t));
       rho*=1.-smoothstep(.72,.966,length(p.xz)/w);
       float mass=rho*.1*len/max(w,.01);
       weight+=mass;
       light+=mass*(.18+.56*dist+.27*(f-.5)+.28*n+.23*t+.204*q.x+.28*(u-.5));
       p+=stepBy;
      }
      if(weight<.003)discard;
      float tone=clamp(light/weight,.04,.94);
      vec3 pale=mix(vec3(.25,.38,.42),vec3(.99,1.,.965),tone+.09);
      vec3 ore=mix(vec3(.016,.027,.039),vec3(.324,.374,.386),tone*tone);
      vec3 tint=mix(pale,ore,dark);
      float haze=smoothstep(12.,42.,length(ray));
      tint=mix(tint,vec3(.03,.24,.31),.63*haze);
      gl_FragColor=vec4(tint,opacity*(1.-exp(-weight*(2.2+dark*1.4)))*smoothstep(.1,1.,length(ray)));
     }`});
   const obj=add(g,m,x,y,z);obj.name=black?'Dark mineral plume':'Pale mineral plume';
   ticks.push(t=>{m.uniforms.time.value=t});
 }
 // Joined parametric strips. Use a single indexed geometry for each type of
 // substrate or animal so colour and curvature survive the offline bake.
 function sculpt(label,detail=.84){
   const p=[],c=[],indices=[],shade=new T.Color();
   const grid=(cols,rows,fn,invert=false,wrap=true)=>{
    const offset=p.length/3,stride=cols+(wrap?0:1);
    for(let v=0;v<=rows;v++)for(let u=0;u<stride;u++){
     const [x,y,z,col,s=1]=fn(u/cols,v/rows,u,v);
     p.push(x,y,z);shade.set(col).multiplyScalar(s);c.push(shade.r,shade.g,shade.b);
     if(v&&u<cols){
      const a=offset+stride*(v-1)+u,b=offset+stride*(v-1)+(u+1)%stride;
      if(invert)indices.push(a,a+stride,b,b,a+stride,b+stride);
      else indices.push(a,b,a+stride,b,b+stride,a+stride);
     }
    }
   };
   const finish=()=>{
    if(!indices.length)return;
    const g=new T.BufferGeometry();
    g.setAttribute('position',new T.Float32BufferAttribute(p,3));
    g.setAttribute('color',new T.Float32BufferAttribute(c,3));g.setIndex(indices);g.computeVertexNormals();
    const m=surface(detail);m.vertexColors=true;
    const o=add(g,m);o.name=label;
   };
   return {grid,finish};
 }
 function volcano(){
   // Axial's low south rim opens towards the camera. A compressed, gently
   // rectangular basin lies behind it. The back scarp falls in fault steps.
   const Z=-12.42,cone=sculpt('Caldera and fault scarps'),beds=sculpt('Tephra beds'),
         skin=sculpt('Glassy pillow lobes',.86);
   const smooth=v=>(v=max(0,min(1,v)),v*v*(3-2*v));
   const band=(a,b,t)=>smooth((t-a)/(b-a));
   const profile=(a,s)=>{
    const A=cos(a),B=sin(a),sq=pow(pow(abs(A),3.9)+pow(abs(B),3.9),-.2564);
    const scallop=1+.032*sin(7*a+2*s)+.024*cos(a*13+s*6)+.012*sin(a*29-s);
    const r=s*sq*scallop;
    const x=15.1*r*A-1.11*r*B,z=Z+12.21*r*B;
    const gap=1-band(.63,.94,B-.04*cos(a*8));
    const ridge=(2.93+.46*sin(5*a+1.12)+.39*sin(8*a)+.13*cos(17*a))*gap;
    const floor=.93+.173*B*s+.13*cos(8*x+sin(z))*.21;
    const t=s+.007*cos(a*9)+.009*sin(17*a);
    const s1=band(.317,.352,t),s2=band(.364,.395,t),s3=band(.396,.437,t);
    const wall=.22*s1+.51*s2+.27*s3;
    const collapse=1.-pow(max(0,(s-.452)/.583),.82);
    let y=(floor+ridge*wall)*collapse-1.36*band(.79,1,s);
    const outer=band(.26,.435,s);
    y+=outer*(.106*cos(a*17-16*s)+.082*sin(51*a+8*s)+.032*sin(132*a+23*s));
    y+=.048*sin(92*s+sin(a*19))+outer*.061*sin(81*s+a*5)+.032*cos(14*x-4*z);
    return [x,y,z];
   };
   cone.grid(190,69,(u,v)=>{
    const a=u*TAU,s=.0005+v*1.015,p=profile(a,s),edge=s>.31&&s<.447;
    const layer=sin(122*s+sin(a*11)*2);
    const wet=s<.31?0x343943:edge?(layer>.57?0x6e6260:0x494047):0x45434a;
    return [...p,wet,.93+.095*layer+j(.095)+(edge?.087*sin(52*a):0)];
   });
   cone.finish();
   // Eroded scarps. Rough blocks concentrate at the lip and its foot.
   for(let i=0;i<217;i++){
    const a=R()*TAU;if(sin(a)>.831)continue;
    const s=pick([.324,.374,.424,.437])+j(.015),p=profile(a,s);
    const w=.086+R()**1.6*.422;
    stone(pick([0x494344,0x645553,0x493c3b,0x584744,0x34323b]),...p,w*1.32,w*(.47+R()**2*1.6),w*.88,j(.335),-a,j(.254));
   }
   for(let i=0;i<48;i++){
    const a=R()*TAU,s=R()*.3,p=profile(a,s),w=.11+R()*.475;
    stone(pick(basalt),...p,w,w*.235,w*1.66,j(.12),-a);
   }
   // Ash and fine fragments form a gently fluted fan. The thin edge
   // intersects the older surface, instead of hovering above the basalt.
   const ash=(u,v)=>{
    const a=1.907+.718*u+.082*sin(4.2*v)+.024*sin(14*u+9*v);
    const s=.446+v*(.436+.084*cos(PI*u))+.033*cos(u*10);
    const p=profile(a,s);
    const t=pow(max(0,sin(PI*u)*sin(PI*v)),.48);
    const layer=sin(v*87+u*6+sin(u*11-v)*2.1);
    p[1]+=-.047+t*(.297+.041*layer+.025*sin(129*u+v*7));
    return [...p,layer>.56?0xac9387:0x927a70,.83+.15*sin(27*v+2*u)+.047*sin(98*u)+.053*layer];
   };
   beds.grid(60,44,ash,false,false);
   beds.finish();
   for(let i=0;i<181;i++){
    const [x,y,z]=ash(R()*.96+.02,R()*.94+.03),w=.012+R()**3*.124;
    stone(pick([0x61504a,0xb39e89,0x8c7767,0x5f534c]),x,y-.12*w,z,w,w*.672,w*.82,j(.42),j(PI));
   }
   // The chilled surface folds around an elongate extruding tongue. Radial
   // grooves taper along the flanks. An irregular shrinkage crack on a few
   // pillows exposes an extremely narrow, slowly cooling incandescent seam.
   function pillow(x,y,z,w,h,d,turn,pitch,lit,fine){
    const seed=R()*12,base=pick([0x453e43,0x353843,0x515157,0x3f444b,0x554d4a,0x494446]);
    const cy=cos(turn),sy=sin(turn),cp=cos(pitch),sp=sin(pitch);
    const crack=t=>1.26+.29*sin(seed+9*t)+.091*cos(21*t)+.058*sin(43*t+seed);
    function wall(a,t,open=false){
     const l=(t-.5)*3.108,f=sin(l),cap=pow(max(.0001,cos(l)),.798);
     const crest=sin(6*a+.62*f+seed);
     const broken=abs(a-crack(t)),fract=max(0,1.-broken/.112);
     const dip=.083*fract*max(0,sin(t*PI));
     const r=cap*(1+.104*f+.041*crest+.034*cos(11*a+4*f)+.022*sin(17*f+2*a+seed)+.02*cos(17*a)-dip+(open?.094:0));
     const dx=w*(r*cos(a)+.082*sin(2.3*f+seed));
     const dy=h*(r*sin(a)-.11*f*f+.061*sin(seed+3*f));
     const dz=d*f;
     const X=dx*cy+(dz*cp-dy*sp)*sy,Y=dy*cp+dz*sp,Z=(dz*cp-dy*sp)*cy-dx*sy;
     return [x+X,y+Y,z+Z,base,(.794+.31*sin(a)+.07*crest+.114*f)*(1.-.66*fract)];
    }
    skin.grid(fine?21:12,fine?14:8,(u,v)=>wall(u*TAU,v));
    if(lit){
     const pts=[];
     for(let n=0;n<20;n++){
      const t=.301+n*.024;
      pts.push(V(...wall(crack(t),t,true).slice(0,3)));
     }
     arc(0xff8a32,pts,.017*w,true);
     (root.userData.rifts??=[]).push([pts[1],pts[18],.32*w]);
     const q=pts[10];halo(0xfe6c30,q.x,q.y+.02,q.z,1.04*w,.35);
    }
   }
   // Flows descend from the lip in lobate tongues. Leave open areas so the
   // dark basin and the much finer sediment on its left remain readable.
   for(let track=0;track<18;track++){
    let a=track<11?.295+track*.144:2.72+(track-11)*.397;
    for(let j0=0;j0<9;j0++){
     const v=.431+j0*.048+j(.017);
     a+=j(.04);
     if(v>.76&&sin(a)<.1)continue;
     const [x,y,z]=profile(a,v),w=.395+j(.154);
     const pitch=max(-.67,min(.16,(profile(a,v+.017)[1]-profile(a,v-.017)[1])/.5));
     pillow(x,y+.13*w,z,w,w*(.62+R()*.17),w*(1.18+R()*.7),PI*.5-a+j(.27),pitch,
       track===3&&j0===3||track===7&&j0===5,z>-7.8);
    }
   }
   for(const s of [-1,1]){
    for(let i=0;i<41;i++){
     const x=s*(2.2+R()*8.72),z=-.39-R()*3.1;
     const w=.188+R()**2*.625;
     pillow(x,.013,z,w,.61*w,w*1.47,j(1.276),j(.14),false,i<14);
    }
   }
   // Close-up stack to the right of centre, visibly touching the apron.
   for(let layer=0;layer<3;layer++){
    for(let i=0;i<5-layer;i++){
     const w=.61+j(.107),x=2.89+.917*i+layer*.463,z=-4.37-.469*layer+j(.12);
     pillow(x,.271+layer*.532,z,w,w*.703,1.032+j(.269),.28+j(.293),-.15+j(.19),
        layer===1&&i===2||layer===2&&i===1,true);
    }
   }
   skin.finish();
   // Two short fissures cross only the inner floor. No spray, explosions
   // or rocks are launched. Light is a cue to the cooling sequence.
   for(const k of [0,1]){
    const line=[];
    for(let i=0;i<25;i++){
     const t=.069+.202*i/24;
     const [x,y,z]=profile(.33+k*2.3+.087*sin(i*.476)+j(.063),t);
     line.push(V(x,y+.056,z));
     if(i%6===2)halo(0xff884c,x,y+.12,z,2.45,.43);
     for(const s of [-1,1]){
      const w=.072+R()*.127;
      stone(0x472f2a,x,y+.034,z+s*(.082+w*.63),w,w*.57,w*.866);
     }
    }
    arc(0xffad48,line,.053,true);
     for(const j of [0,8,16])(root.userData.rifts??=[]).push([line[j],line[j+8],.52]);
    const p=line[15];plume(p.x,p.y,p.z,2.86,.777,false,.115);
   }
   gravel(360,0,-2.72,12,3.8,basalt);
   const mark=ash(.53,.586);
   note(...mark.slice(0,3),'火山灰の斜面','Ash slope','左のなだらかな斜面に注目。噴火でできた細かな岩やガラスの粒が、海水の中を沈んで積もるよ。ここでは明るい色で表したよ。','Look for the pale slope. Fine bits of rock and volcanic glass can sink through the water and settle there. We made them lighter so they stand out.');
   note(-2.01,3.72,-16.9,'山頂のカルデラ','Summit caldera','アクシアル海山の山頂には、南に開いた大きなくぼみがあるよ。下のマグマが移動し、地面が下がってできたんだ。模型では手前が南だよ。','The summit of Axial Seamount has a broad hollow open to the south. The ground sank as magma moved away below it. In this view, south is towards you.');
   note(4.95,1.69,-5.04,'枕状溶岩','Pillow lava','冷たい水にふれると、溶岩の外が先に固まるよ。中から次の溶岩が出て、まくらに似た丸い形が重なるんだ。光る割れ目は冷える途中の想像図だよ。','Cold water hardens the outside first. More lava pushes out and grows into the next pillow. Glowing cracks illustrate what cooling might look like.');
 }
 function hydro(){
   const towers=sculpt('Sulfide and pale mineral spires'),ledges=sculpt('Mineral crusts'),
         tubes=sculpt('Tubeworm tubes and gill filaments',.224),valves=sculpt('Vent clams',.281);
   // Growth around a widening conduit leads to overlapping lips and a
   // dark mineral-lined bore. Small ledges accrete on the uneven exterior.
   function chimney(x,z,h,w,black,main){
    const colors=black?[0x433730,0x726056,0x99714b,0xb3854d,0xd5a45d,0x513f38]:
                       [0x736452,0x9a8c72,0xb5ac8e,0xe2d5aa,0xeae1cd,0x716457];
    const phase=R()*TAU,lean=j(.31),r0=w*(main?.278:.39);
    function center(v){
     return [x+w*(.189*sin(phase+4.86*v)+v*lean),z+w*(.17*sin(phase+5.76*v)+.074*v)];
    }
    function radius(a,v){
     const bud=.129*sin(7*a+sin(11*v)+phase)+.087*sin(3*a+v*4)+.036*cos(19*a-v*7)+.046*sin(33*v+3*a);
     const relief=.61*(1-v)+.19*pow(1-v,5)+.061*sin(33*v+phase)+.037*cos(61*v+phase*.41);
     return (r0+w*relief)*(1+bud+.074*sin(9*a+7*v)*sin(19*v));
    }
    function mantle(a,v){
     const [X,Z]=center(v),radiusAt=radius(a,v);
     const band=cos(36*v+1.53*sin(a*3+phase)+.64*sin(a*8-4*v));
     const scallop=.017*sin(11*a+v*3+phase)+.023*cos(6*a+v*7)+.061*sin(3*a+5*v-phase);
     const col=v>.949?3:band>.806?2:band>-.17?1:0;
     return [X+radiusAt*cos(a),v*h+w*scallop-.16*(1-v)**5,Z+radiusAt*sin(a),colors[col],.97+.119*band+.12*sin(17*a-8*v)];
    }
    towers.grid(main?32:13,main?38:14,(u,v)=>mantle(TAU*u,v),true);
    const [X,Z]=center(1);
    const lips=[[1,0,3],[.9,.038,4],[.63,.024,4],[.47,-.021,3],[.36,-.129,0],[.04,-.16,5]];
    towers.grid(main?32:13,5,(u,v,i,row)=>{
     const a=u*TAU,[px,py,pz]=mantle(a,1),[rad,dy,k]=lips[row];
     return [X+(px-X)*rad,py+w*dy,Z+(pz-Z)*rad,colors[k],row>=4?.291:1];
    },true);
    // Rows of mineral shelves vary in thickness. The inner edge passes
    // into the trunk, avoiding loose beads or floating rock fragments.
    for(let i=0;i<(main?23:4);i++){
     const t=R()*TAU,m=.104+R()*.78,spread=.32+R()*.91,deep=w*(.142+R()*.404);
     const c=R()>.63?3:2;
     ledges.grid(9,4,(u,v,k,row)=>{
      const a=t+spread*(u-.5),[px,py,pz]=mantle(a,m);
      const d=deep*[-.53,.55,1,.76,-.54][row]*pow(.012+sin(PI*u),.62);
      const off=[-.361,-.231,.01,.136,.175][row];
      return [px+d*cos(a),py+deep*(off+.137*cos(7*u+t)),pz+d*sin(a),colors[row===2?c:1],.51+v*.629];
     },true,false);
    }
    if(main){
     plume(X,h-.05*w,Z,h*(black?1.24:1.08),h*(black?.365:.406),black,black?.993:.814);
     // A mineral-stained apron and talus cover the contact with the floor.
     for(let i=0;i<41;i++){
      const t=R()*TAU,r=w*(.7+R()*1.45),q=.069+R()**2*w*.43;
      stone(pick(colors),x+r*cos(t),q*.12,z+r*sin(t),q,q*(.61+R()*.72),q*(.78+R()*.61),j(.47),t,j(.39));
     }
    }
    return [X,h,Z];
   }
   const mouths=[];
   for(const [x,z,h,r,n] of [[-3.3,-9,6.7,.84,5],[4.23,-9.78,5.11,.792,4],[-4.91,-10.31,4.73,.63,3],
                              [-2.36,-9.64,4.09,.51,2],[-3.94,-7.76,2.57,.402,2],[1.28,-14.35,3.94,.68,3],
                              [5.5,-10.74,3.37,.64,2],[3.31,-9.3,2.34,.398,2],[-8.72,-15,4.34,.71,2],[9,-18,5.736,.841,3]]){
    const black=x<0||z< -12;
    mouths.push(chimney(x,z,h,r,black,true));
    for(let i=0;i<n;i++){
     const t=TAU*(i+R()*.33)/n,d=(.841+R()*.68)*r;
     chimney(x+cos(t)*d,z+sin(t)*d,h*(.19+R()**1.48*.53),(.214+R()*.145)*r,black,false);
    }
   }
   towers.finish();ledges.finish();
   for(let i=0;i<158;i++){
    const x=j(12),z=-9.8+j(5.68),s=.099+R()**2*1.14;
    stone(pick(basalt),x,-s*.134,z,s,s*.641,s*.759,j(.47),j(2));
   }
   gravel(348,0,-4.12,11,5,[0x453b34,0x64534b,0x735940,0x483b34,0x887463]);
   // Cooling fluid mixes and dilutes away from the hot jets. The worms
   // and clams sit on the cooler, diffuse margins, not on the outlets.
   function worm(x,z,h,w,angle,fine){
    const lean=.16+R()*.32,curve=.037+j(.06),phase=R()*TAU;
    const tx=cos(angle),tz=sin(angle);
    const axis=t=>{
     const d=lean*t*t*h+.054*h*sin(4*t+phase)*t;
     const k=curve*sin(4.5*t+phase)*h;
     return [x+tx*d+tz*k,t*h-.053,z+tz*d-tx*k];
    };
    const tube=(u,v)=>{
     const t=v*.951+v**8*.049,[X,Y,Z]=axis(t),a=u*TAU;
     const r=w*(1.18-.25*t+.086*sin(t*16+phase)+.064*cos(a*3-t)+.074*sin(55*t+sin(a)));
     return [X+cos(a)*r,Y,Z+sin(a)*r,v<.22?0xb9a382:0xe4dbc6,.823+.22*t+.083*sin(51*t+phase)];
    };
    const m=fine?10:7;
    tubes.grid(m,fine?15:8,tube,true);
    const [x1,y1,z1]=axis(1);
    tubes.grid(m,2,(u,v,i,row)=>{
     const [x2,y2,z2]=tube(u,1),q=[1,.93,.22][row];
     return [x1+q*(x2-x1),y2+[0,.23,-.13][row]*w,z1+q*(z2-z1),row===2?0x652825:0xeee6d4];
    },true);
    const tops=fine?7:4;
    for(let q=0;q<tops;q++){
     const a=phase+TAU*q/tops,c=cos(a),s=sin(a),length=w*(3.2+R()*2.17),splay=w*(.55+R()*.74);
     // Folded filaments with a brighter crest and narrow, dark longitudinal
     // grooves. A small bend follows the tube axis rather than pointing up.
     tubes.grid(fine?5:4,fine?7:4,(u,t)=>{
      const d=t*splay+.23*w,k=u*TAU+.39*sin(t*3+phase);
      const width=w*(.142+.518*pow(max(.0001,sin(PI*t)),.71))*(1-.74*t**5);
      const across=cos(k)*width,along=.519*width*sin(k);
      const P=length*t;
      return [x1+c*(d+along)-s*across+tx*P*.327,
              y1+P*.947-w*.374*t*t,
              z1+s*(d+along)+c*across+tz*P*.327,
              sin(k)>.18?0xf15247:0xb82b32,.806+.21*t+.074*cos(k*2)];
     });
    }
   }
   function cluster(x,z,s,n){
    for(let i=0;i<n;i++){
     const a=R()*TAU,k=R()**.77*s*.624;
     const X=x+cos(a)*k,Z=z+sin(a)*k,w=s*(.022+R()*.031),h=s*(.34+R()*.932);
     worm(X,Z,h,w,a+j(.647),i<5||w>.049);
     stone(pick([0x795442,0x4a4842,0x8a7863]),X,.008,Z,.19*s,w*2.82,.115*s,.09,a);
    }
   }
   for(const [x,z,s,n] of [[-3.24,-4.06,1.28,15],[3.373,-5.275,1.14,13],[-5.46,-6.76,.94,9],[6.861,-6.91,.82,8],
                            [-.73,-7.7,1.12,10],[-2.29,-2.78,.846,7],[2.73,-2.59,.589,5]])cluster(x,z,s,n);
   tubes.finish();
   function clam(x,z,r,turn,lean,opening){
    const c=cos(turn),s=sin(turn),C=cos(lean),S=sin(lean);
    const shell=pick([0xe6e2d5,0xddd6c5,0xe9e8d6,0xd7d2ca,0xcebfa8]);
    // Successive growth rings expand from an off-centre hinge. Each
    // convex valve returns to a thin, darker lip along the open margin.
    const valve=(u,v,side)=>{
      const a=u*TAU,t=.011+v*.989,A=cos(a),B=sin(a);
      const wrinkled=cos(39*t+sin(a*3)*.54);
      const line=t*(1+.017*wrinkled);
      const U=r*(line*A*.627*(1-.15*B)-.22*(1-t));
      const V=r*(line*B*1.15-.487*(1-t));
      const W=r*side*((.389+.014*wrinkled)*pow(max(0,1.-t*t),.691)+opening*(1+B)*t+.025);
      const x2=U*C-V*S,y2=V*C+U*S;
      return [x+c*x2+s*W,.462*r+y2,z-s*x2+c*W,v>.97?0xb09d80:v<.184?0xd2c19f:shell,
              .918+.091*wrinkled+.07*B+.053*side];
    };
    for(const side of [-1,1]){
     valves.grid(18,14,(u,v)=>valve(u,v,side),side>0);
    }
    // Continuous rolled edges meeting a recessed, folded mantle. The
    // soft tissue occupies the gap between the two curved shell halves.
    valves.grid(18,5,(u,v,i,row)=>{
     const inset=[0,.009,.046,.052,.011,0][row];
     const turn=[-1,-.793,-.27,.28,.785,1][row];
     const [X,Y,Z]=valve(u,1-inset,turn);
     return [X,Y,Z,[0xaf9675,0xd5c2a1,0x694842,0x4c3935,0xcdaf8a,0xa68d76][row],
             .87+.09*sin(u*29)];
    });
   }
   for(const [x,z,n,s] of [[-1.37,-4.38,8,1],[4.79,-3.1,11,1.18],[1.68,-6.21,8,.87],[.62,-6.92,5,.79],[-4.28,-2.85,6,1.08]]){
    for(let i=0;i<n;i++){
     const a=2.39996*i,d=.314*sqrt(i)*s,r=(.139+R()*.142)*s;
     clam(x+d*cos(a),z+.69*d*sin(a),r,j(1.26),j(.81),.033+R()*.067);
    }
   }
   valves.finish();
   cloud(127,[0x6c9ba3,0xb49c89,0xa2b6af],0,0,-9,9,8,4,.036,.039);
   note(...mouths[0],'熱水 約300℃　海水 約2℃','Vent ~300°C · sea ~2°C','深い海では水が強く押されていて、300℃をこえても液体のことがあるよ。熱水が約350℃の場所もあるんだ。冷たい海水とまざると、鉄と硫黄がくっついた小さな粒ができて黒い煙のように見えるよ。','High pressure can keep water liquid above 300°C. Some vents reach about 350°C. As the fluid meets cold seawater, tiny grains of iron sulfide form a dark cloud.');
   note(...mouths[1],'白い煙','White smoker','白い煙に見えるのも、とても小さな鉱物の粒だよ。どんなものが水にとけていたかで粒の色が変わるんだ。積み重なると、煙突が少しずつ育つよ。','The pale cloud is made of tiny minerals too. What was dissolved in the water affects their colour. Deposits slowly build the chimney.');
   note(-3.32,1.52,-4.13,'チューブワーム','Tube worms','白い管から出た赤いふさは、えらの役目をするよ。体の中の細菌が栄養を作ってくれるんだ。海水とまざって冷えたところでくらすよ。','The red plumes act as gills. Bacteria inside the worms make their food. The worms live where seawater has cooled the vent fluid.');
   note(4.79,.33,-3.1,'シロウリガイのなかま','Giant white vent clams','細長い白い二枚貝だよ。岩の割れ目に足を入れて体を支えるよ。えらの中にすむ細菌が、硫化水素などの力を使って栄養を作るんだ。','These white clams wedge a muscular foot into cracks. Bacteria in their gills use energy from chemicals such as hydrogen sulfide to make food.');
 }
 function clams(x,y,z,n,scale=1){
   for(let i=0;i<n;i++){
    const a=R()*TAU,u=x+cos(a)*R()*scale,v=z+sin(a)*R()*scale,r=scale*(.067+R()*.184),d=j(1.5);
    for(let t of [-1,1])ell(t===1?0xfff7d3:0xb8b8aa,u+.19*r*t*cos(d),y+r*.48,v-.19*r*t*sin(d),r*.41,r*.98,r*.64,-t*.28,d);
   }
 }
 function trench(){
  const japan=site.id==='sea-japan',hue=japan?0x655463:site.id==='tonga'?0x315e77:0x455079;
  for(let side of [-1,1]){
   const path=(z,v)=>side*(8.45+6*v+2.15*sin(.25*z+side*.43)+.8*cos(.14*z)+1.35*sin(.48*z+1.2*v))+2*sin(z*.16);
   sheet(124,47,(u,v)=>{
     let z=5-49*u,h=16*v-1.35+v*2.8*sin(z*.4+side*3)+v*.69*cos(z*1.22);
     let k=v*12+u*4+sin(z*.41+side*2)*.54;
     return [path(z,v)+side*(.38*sin(k*6)+j(.24)),h+j(.18),z,hue,.66+.27*cos(k*6)+v*.46+R()*.22];
   },false);
   for(let i=0;i<107;i++){
    const z=3-R()*39,v=R()**2*.83,h=v*13.9;
    stone(pick([0x4c608c,0x374e7d,hue,0x60688e,0x30405d]),path(z,v)+j(.6),h,z,.65+R()*1.75,.34+R()**2*1.9,1+R()*2.8,j(.25),j(.18),-.13+j(.17));
   }
   for(let i=0;i<110;i++){
    const z=2-26*R(),x=path(z,0)-side*R()*2,s=.05+R()**3*.9;
    stone(pick([0x8f90a4,0x767694,hue]),x,.13*s,z,s*1.22,s*.72,s,j(.34),R()*3);
   }
  }
  gravel(450,0,-8,7,12,[0x635e83,0xb8b6cd,0x867899]);
  const x=-3.7,z=-8.6;
  for(let a=0;a<4;a++){
   let dx=a%2?1:-1,dz=a<2?-1:1;
   const p=V(x+dx*1.06,0,z+dz*.91),q=V(x+dx*.54,2.12,z+dz*.57);
   disk(0xd28d34,p.x,.09,p.z,.35,.2);stick(0xf6ab29,p,q,.079);
   stick(0xfac254,V(x-dx*.89,.51,p.z),q,.035);
   ell(0xfda51b,q.x,q.y,q.z,.41,.41,.41);
   ring(0x273552,q.x,q.y,q.z,.406,.037,PI/2);
   glow(0xffeda0,q.x,1.78,q.z,.12,.063,.12);halo(0xffe88a,q.x,1.77,q.z,1.7);
  }
  block(0xf4bb5d,x,1.32,z,1.55,.22,1.47);block(0xcdd6ca,x,1.61,z,.86,.61,.94);
  disk(0x364257,x,1.04,z+.52,.28,.49,0,PI/2);
  glow(0x77fafe,x,1.04,z+.782,.167,.167,.038);
  halo(0x77faff,x,1.04,z+.85,2.35,.6);
  stick(0xebbd6e,V(x,1.75,z),V(x,3.56,z),.033);
  disk(0xff9338,x,3.32,z,.11,.47);
  note(x,3.54,z,'海底の観測機（想像図）','Example lander','自分で沈んで、海底で水のようすを調べる機械だよ。ここでは機械を大きく、両側の斜面を近くに描いたよ。','Landers sink on their own. This example is enlarged and the slopes are shown closer together.');
  cloud(520,[0x99d8ff,0xbbf4ff],0,0,-10,9,12,13,.045,-.024);
 }
 function fan(x,y,z,h,col){
  const tilt=j(.52),tip=pick([0xffcf88,0xff956b,0xf9bbd3,0xf5ae70]);
  function fork(p,a,len,n){
   let q=p.clone().addScaledVector(V(sin(a)*cos(tilt),cos(a),sin(a)*sin(tilt)+j(.129)),len);
   stick(n<=1?tip:col,p,q,h*(.007+n*.0045),.72);
   if(n>0)for(let i of [-1,1])fork(q,a*.8+i*(.24+R()*.44),len*(.63+R()*.22),n-1);
   else ell(tip,q.x,q.y,q.z,.015*h,.023*h,.015*h);
  }
  for(let a of [-.83,0,.83])fork(V(x,y,z),a,h*.325,5);
 }
 function sponge(x,y,z,h){
  let c=pick([0xee7945,0xa55094,0xedb548,0xc067bd]);
  for(let i=0;i<6;i++){
   let b=V(x+j(.4)*h,y,z+j(.39)*h),a=b.clone().add(V((b.x-x)*.4,h*(.35+.71*R()),(b.z-z)*.45));
   stick(c,b,a,.102*h,1.05);
   ell(0x522e58,a.x,a.y+.002,a.z,.075*h,.025*h,.075*h);
  }
 }
 const lime=[0xcb9275,0xa87a67,0x7b6b73,0x648a84,0xbca280,0xb88877];
 function reefRock(x,y,z,s,live=true){
   stone(pick(lime),x,y,z,s*1.3,s,s*1.34,j(.21),j(3));
   for(let i=0;i<8;i++){
    let a=R()*TAU,k=(.23+R()*.68),u=x+s*cos(a)*k,v=z+s*sin(a)*k,h=y+s*sqrt(1-k*k*.6)*.89;
    let r=(.16+R()*.32)*s;
    stone(pick(lime),u,h,v,r,r*.73,r*1.12,j(.26));
    if(!live)continue;
    if(i===0&&s>.63)fan(u,h+r*.28,v,min(2.6,s*1.39),pick([0xf34b63,0xc84b80,0xfb9258]));
    else if(i===1)sponge(u,h,v,min(1.3,.75*s));
    else if(i%2){
     const c=pick([0xffba65,0xefa797,0x83d896,0xc989b9,0xf68181]);
     for(let b=0;b<4;b++){
      let w=min(.77,r*(1.7-.22*b));
      ell(c,u-.2*r*b,h+.21*b*r,v,w,w*.155,w*.86,j(.19));
     }
    }
   }
 }
 function archway(x,z,r,col,cave=false){
  for(let i=0;i<=33;i++){
   let a=PI*i/33,u=x+cos(a)*r,v=sin(a)*r*1.23+.3,w=r*(.196+R()*.12);
   stone(pick(col),u,v,z+j(.6),w*1.24,w,w*2.3,j(.41),j(.51));
   for(let m=0;m<4;m++){
    let c=pick(col),k=w*(.25+R()*.43);
    stone(c,u+j(w),v+j(.75*w),z+w*1.66,k,k*.91,k,j(.5),j(.5));
   }
   if(!cave&&i%5===0)fan(u,v+w*.5,z+w,w,pick([0xea486e,0xe8532d,0x97549d]));
   if(cave&&i>3&&i<29){
    let s=w*(.73+R()*1.55);
    stick(0x9b877d,V(u,v,z+w*1.42),V(u+j(.29),v-s,z+w*1.42),.51*R(),.07);
   }
  }
 }
 function reef(){
  const cave=key==='cave',b=key==='bermuda',hole=key==='hole';
  if(b||cave)archway(.9,-13,5.72,cave?basalt:lime,cave);
  if(cave)archway(-2,-19,6.9,basalt,true);
  if(hole){
   sheet(126,40,(u,v)=>{
    let a=u*TAU,r=5.53*pow(v,.59),h=.062+v**8*.26;
    return [r*cos(a),h,-10+r*sin(a)/1.12,new T.Color(0x000824).lerp(new T.Color(0x149dcd),v**3),1+.09*cos(a*9+v*33)];
   },true,true);
   for(let i=0;i<86;i++){
    let a=i*TAU/86,r=5.6+j(.24);
    stone(pick(lime),r*cos(a),.08,-10+r*sin(a)/1.12,.52+R()*.53,.27+R()*.5,.78);
   }
   note(0,.65,-10,'深さ 120 m以上','Over 120 m deep','むかし海面が低いころ、石灰岩の中にできた洞窟がくずれて、大きな穴になったよ。下の青い色は深さを表すよ。','A limestone cave collapsed when the sea was lower. Blue shading represents depth.');
  }
  for(let side of [-1,1]){
    for(let i=0;i<18;i++){
     let z=-2.3*i+j(1),x=side*(5.5+R()*3+sin(i)+(hole?2:0));
     if(cave)stone(pick(basalt),x,j(.54),z,2.25,3+R()*3.7,3,j(.31),j(1));
     else reefRock(x,-.22,z,1.1+R()*1.38,i<8);
    }
    if(!cave&&!hole){
     reefRock(side*3.86,0,-1.6,1.12);
     fan(side*4.38,.68,-.45,1.89,0xf25465);sponge(side*2.9,0,-1.37,1.34);
    }
  }
  gravel(380,0,-7,8,10,lime);cloud(290,[0xffffda,0x90ffff],0,0,-9,9,11,11,.039,.009);
  if(b)note(4.8,4,-9,'海の岩とサンゴ','Rock and coral','バミューダには本当にサンゴ礁があるよ。「魔の三角海域」のお話を裏づける特別な現象は確認されていないよ。','Bermuda has real reefs. No evidence shows that unusual events are more common here.');
  if(cave)note(-3,5.3,-10,'つらら石','Stalactites','海面が今より低く、洞窟に空気があったころ、水のしずくが少しずつ石を作ったよ。','Drops of water built these shapes when sea level was lower and the cave was filled with air.');
 }
 function palace(){
  const white=0xe6cdae,bronze=0xd89a4f,blue=0x368897,turq=0x46e2dd;
  const col=(x,y,z,h,w,ruin=false)=>{
    block(white,x,y+.26*w,z,w*2.83,w*.52,w*2.83);
    disk(bronze,x,y+.63*w,z,1.29*w,.23*w);disk(white,x,y+h*.5,z,w,h*.9);
    for(let i=0;i<9;i++){
      let a=i*TAU/9;
      disk(0xd8bc9c,x+cos(a)*w,y+h*.5,z+sin(a)*w,w*.11,h*.87);
    }
    for(let u of [.14,.83])disk(bronze,x,y+h*u,z,1.153*w,.23*w);
    if(ruin){stone(white,x,y+h*.92,z,w,.5*w,w);return}
    disk(blue,x,y+h-w*.56,z,w*1.29,w*.62);block(white,x,y+h,z,w*2.81,w*.51,w*2.81);
  };
  function dome(x,y,z,s){
   for(let i=0;i<5;i++)disk([bronze,white,blue,turq,bronze][i],x,y+i*.18*s,z,(4.7-.14*i)*s,.22*s);
   ell(blue,x,y+.74*s,z,3.95*s,3.07*s,3.95*s);
   for(let k=0;k<16;k++){
    const a=k*TAU/16,p=[];
    for(let i=0;i<=8;i++){
      let t=PI*i/16,r=4*cos(t)*s;
      p.push(V(x+r*cos(a),y+.74*s+3.13*s*sin(t),z+r*sin(a)));
    }
    for(let i=0;i<8;i++)stick(bronze,p[i],p[i+1],.086*s);
   }
   disk(bronze,x,y+3.86*s,z,.62*s,.42*s);
   glow(0xfff4b1,x,y+4.47*s,z,.35*s,.66*s,.35*s);halo(0xfcb75e,x,y+4.58*s,z,4*s);
  }
  for(let i=0;i<10;i++)disk(i%2?white:0xb3a190,0,.13+i*.203,-16.8,12.6-i*.624,.245);
  for(let i=0;i<10;i++){
    let a=i*TAU/10;
    col(4*sin(a),2.03,-16.8+cos(a)*4,6.75,.43);
  }
  dome(0,8.78,-16.8,1.1);
  for(let s of [-1,1]){
   for(let i=0;i<5;i++){
    let x=s*(4.8+i*1.04),z=-3.5-i*3.49,h=[3.63,5.32,3.6,6.51,7.9][i]+s*.41;
    col(x,0,z,h,.6,i===2);
    if(i!==2){
     glow(0x92ffff,x,h+.62,z,.28,.54,.28);halo(0x53ffff,x,h+.62,z,2.8);
    }
    reefRock(x,.09,z+.93,.76+i*.067);
   }
   for(let i=0;i<4;i++){
    let x=s*(9.2+i*5),z=-23+R()*7,h=6+R()*6;
    disk(0xbd9f8f,x,h*.5,z,2.1,h);
    for(let k=0;k<8;k++)col(x+1.82*cos(k*PI/4),h,z+1.82*sin(k*PI/4),2.6,.21);
    dome(x,h+2.6,z,.59);
   }
   reefRock(s*3.7,0,-.96,1.2);
   fan(s*4.2,.43,-1.66,2.39,0xec4c9a);
  }
  for(let i=0;i<5;i++)disk(i%2?bronze:blue,0,2.19+i*.27,-10.6,1.6-i*.24,.29);
  for(let i=0;i<2;i++)ring(i?turq:bronze,0,4.92,-10.6,i?1.44:1.84,i?.029:.099,0,0,0,!!i);
  for(let i=0;i<12;i++)glow(0xffda7a,1.83*cos(i*PI/6),4.92+1.83*sin(i*PI/6),-10.6,.13);
  glow(0xddffff,0,4.92,-10.6,.77);halo(0x68f9ff,0,4.92,-9.97,6,.93);
  cloud(490,[0xffe877,0x9affff,0xffc2fa],0,0,-10,8,12,10,.076,.022);
  gravel(240,0,-3,8,7,[bronze,blue,white]);
  note(-5.82,4.73,-7,'物語の都','An imaginary city','古代ギリシャのプラトンが書いたお話に出てくる島だよ。神殿も光る真珠も、このゲームのために考えたよ。','An island in a story by Plato. The temple and pearl were invented for this game.');
 }
 function whale(){
   for(let i=0;i<31;i++){
    let s=.41-.0087*i,x=-4.1+i*.37,z=-8.1+1.16*sin(i*.14);
    disk(0xe9ceb4,x,s*1.18,z,s,s*.91,PI/2);
    stick(0xd5b592,V(x,s,z),V(x,s*2.81,z-.42),s*.41,.45);
    if(i<13){
     let r=1.89-.015*(i-6)**2;
     for(let side of [-1,1])arc(0xdfc7a2,Array.from({length:9},(_,k)=>{
      let a=k*.316;
      return V(x+.41*sin(a),.21+r*(1-cos(a))*.86,z+side*r*sin(a));
     }),s*.24);
    }
   }
   stone(0xd6bd9f,-5.16,.69,-8.12,1.36,.79,1.42);
   for(let side of [-1,1]){
    stick(0xe9dabd,V(-5.2,.63,-8.1+side*.71),V(-9,.21,-9+side*.19),.49,.07);
    arc(0xd0bda4,[V(-5,.33,-8.1+side),V(-6.8,.22,-8.45+side*1.18),V(-9,.13,-9)],.16);
   }
   for(let i=0;i<26;i++)clams(j(6),.04,-8+j(2),6,.42);
   gravel(540,0,-7,9,5,basalt);
   note(-3,2.39,-7,'クジラの骨','Whale bones','海の底にしずんだクジラの骨は、たくさんの小さな生き物がくらす場所になるよ。','Even after many years, whale bones can support a community on the seafloor.');
 }
 function pools(){
  if(key==='brine'){
   sheet(144,32,(u,v)=>{
    let a=TAU*u,r=v*(1+.075*cos(a*5)+.063*cos(a*8));
    return [r*6.52*sin(a),.112+.049*sin(a*23)*v,-9+4*r*cos(a),new T.Color(0x112864).lerp(new T.Color(0x6de8d8),v**3),.9+.18*sin(v*95+sin(a*11)*2)];
   },true,true);
   note(2.8,.48,-8,'とても塩からい水','Dense brine','塩がたくさんとけた水は、まわりの海水より重いよ。海底のくぼみにたまると、湖のように見えるんだ。','Water with more salt is denser. It pools in hollows on the seabed, forming what looks like a lake.');
  }
  for(let i=0;i<64;i++){
   const a=i*TAU/64,r=(key==='brine'?1.22:.45+R()*.69)+.069*sin(a*5)+.06*cos(a*8),x=r*6.52*sin(a),z=-9+4*r*cos(a);
   stone(pick(basalt),x,.033,z,.7,R()*.57,.86);
   if(key==='brine'){
    for(let i=0;i<14;i++)ell(pick([0x222241,0x554366,0x51403c]),x+j(.6),.26,z+j(.6),.087,.23,.085,j(1));
   }else clams(x,.22,z,10,.75);
  }
  if(key==='seep'){
   for(let i=0;i<6;i++)cloud(44,[0x98eaff],j(4),0,-7+j(2),.39,4,.32,.079,.14);
   note(-3.56,.74,-5.8,'冷湧水と貝','Cold seeps','熱くない水がわく所にも、体の中の細菌から栄養をもらう貝が集まるよ。','Clams can live on energy from bacteria inside their bodies, where cool fluids seep through the seabed.');
  }
 }
 switch(key){
  case 'smokers':hydro();break;
  case 'volcano':volcano();break;
  case 'hadal':trench();break;
  case 'cave':case 'bermuda':case 'hole':case 'reef':reef();break;
  case 'palace':palace();break;
  case 'seep':case 'brine':pools();break;
  case 'whale':whale();break;
  case 'midwater':cloud(680,[0xb6faff,0x8ac7ff],0,-8,-9,13,20,14,.049,-.013);break;
  case 'kerama':case 'channel':case 'shelf':
    for(let s of [-1,1]){
     if(key==='kerama')for(let i=0;i<5;i++){
      anchor=[s*(6+R()*3),-3*i];
      reefRock(anchor[0],-.26,anchor[1],1+R()*.52);
     }
     else for(let i=0;i<7;i++){
      let x=s*(3+R()*5),z=-1-R()*12;
      anchor=[x,z];stone(pick(lime),x,-.1,z,.82,.64,.76);clams(x,.06,z+.5,6,.41);
     }
    }
    anchor=null;
    gravel(260,0,-6,8,7,lime);
    break;
 }
 for(const {g,m,items} of forms.values()){
   if(anchored){
    const roots=items.flatMap(([mx,c,base])=>base||[mx.elements[12],mx.elements[14]]);
    g.setAttribute('rockFoot',new T.InstancedBufferAttribute(new Float32Array(roots),2));
   }
   const b=new T.InstancedMesh(g,m,items.length);
   if(anchored)b.frustumCulled=false;
   items.forEach(([mx,c],i)=>{b.setMatrixAt(i,mx);b.setColorAt(i,color.set(c))});root.add(b);
 }
 if(thermal)root.traverse(obj=>{
   if(obj===root)return;
   // The live layer keeps all additive accents, particles, volume shaders
   // and their uniforms. Only opaque, diffusely lit geometry enters Blender.
   obj.userData.bake=!!(obj.isMesh&&obj.material?.isMeshLambertMaterial&&!obj.material.transparent);
 });
 root.userData.tick=time=>{for(const f of ticks)f(time)};
 return root;
}
// Key points are local to each illustrative model. They follow its orientation.
function annotate(obj,p){
 if(!obj)return;
 const info=p.spec||p.damage||p.note;
 const note=(x,y,z,ja,en,body=info)=>(obj.userData.notes??=[]).push({point:V(x,y,z),title:[ja,en],body});
 switch(p.id){
  case 'titanic':
   note(-6.7,2,0,'船首側','Bow section',['前の部分は船の形をよく残しているよ。マストは倒れ、煙突は残っていないよ。','The bow still has its familiar outline. The mast is down and the funnels have gone.']);
   note(6.3,1.8,0,'くずれた船尾側','Collapsed stern',['船の後ろは大きくくずれているよ。前と後ろが見比べられるように、間を縮めてあるよ。','The stern has collapsed. The gap between the two parts is compressed for comparison.']);break;
  case 'yamato':
   note(-8.98,1.58,-1.18,'船首と菊の紋章','Bow and crest');
   note(6.33,2.39,0,'裏返った船尾側','Inverted aft section');break;
  case 'hiei':case 'kirishima':
   note(-3.41,2.15,0,'上を向いた船底','Upturned hull');
   note(6.38,2.17,1.26,'プロペラと舵','Propellers and rudders');break;
  case 'bismarck':
   note(-4.27,1.64,0,'砲塔が外れた跡','Empty turret mount',p.story);
   note(8.88,1,0,'欠けた船尾','Missing stern');break;
  case 'north-endurance':
   note(-5.1,2.65,0,'木の船体','Wooden hull');
   note(6.73,2.76,0,'舵をとる場所','Helm');break;
  case 'net-faster':
   note(0,.99,-.16,'光の中継器','Optical repeater',['海底ケーブルでは光が信号を運ぶよ。遠くまで進むうちに弱くなる光を、中継器で強くするんだ。','Light carries signals. As the light fades along a long cable, an optical repeater strengthens it.']);
   note(3.29,.14,0,'光ファイバーケーブル','Fibre optic cable');break;
  case 'net-snet':case 'net-nnet':note(0,.99,-.16,'観測装置を守る筒','Instrument housing');break;
  case 'net-neptune':note(0,1.93,1.14,'水中カメラ','Underwater camera');break;
  case 'net-donet':
   note(-.86,2.71,.12,'水中マイク','Hydrophone',['水の中を伝わる音を聞くよ。水圧計では、海面が上がったり下がったりした時の水の重さの変化を調べるんだ。','A hydrophone listens underwater. A pressure gauge senses changes in the water above it.']);
   note(2.93,.14,0,'観測ケーブル','Instrument cable');break;
  case 'net-palau':note(0,.95,0,'分岐装置','Branching unit');break;
  case 'net-dunant':note(0,.7,0,'岸に向かう保護管','Shore-end protection');break;
  case 'civil-sisters':note(-.4,3,0,'サンゴが育つ段','Coral terraces');break;
  case 'civil-kamaishi':
   note(2.2,3.12,.04,'コンクリートの箱','Concrete caisson');
   note(-2.46,.92,1.58,'石を積んだ土台','Rubble foundation');break;
  case 'civil-block':
   note(-1.12,3.94,.99,'鋼管を組んだ脚','Steel jacket');
   note(3.75,.15,1.56,'海底の電力ケーブル','Power cable');break;
 }
}
window.Wonders={make,annotate};

})();

