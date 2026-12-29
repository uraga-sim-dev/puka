// Original, fictional scenery in metres. One vertex-coloured mesh per motif.
(() => {
'use strict';
const T=THREE, v=(...a)=>new T.Vector3(...a), up=v(0,1,0), pi=Math.PI;
window.diveForm=function(kind){
 const position=[],normal=[],color=[],c=new T.Color(),point=v();
 let seed=947;
 const rand=()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296);
 const cube=new T.BoxGeometry(),round=new T.SphereGeometry(1,9,6),pebble=new T.IcosahedronGeometry(1,0);
 const tubes=new Map();
 function vertex(x,y,z,nx,ny,nz){
   const occlusion=.61+.39*T.MathUtils.smoothstep(y,-.3,1.65);
   position.push(x,y,z);normal.push(nx,ny,nz);
   color.push(c.r*occlusion,c.g*occlusion,c.b*occlusion);
 }
 function stamp(g,tint,at,scale,quat){
   const {position:p,normal:n}=g.attributes,idx=g.index;
   const mat=new T.Matrix4().compose(at,quat||new T.Quaternion(),scale);
   const nm=new T.Matrix3().getNormalMatrix(mat),dir=v();
   c.set(tint);
   for(let i=0,len=idx?idx.count:p.count;i<len;i++){
     const k=idx?idx.getX(i):i;
     point.fromBufferAttribute(p,k).applyMatrix4(mat);
     dir.fromBufferAttribute(n,k).applyNormalMatrix(nm);
     vertex(point.x,point.y,point.z,dir.x,dir.y,dir.z);
   }
 }
 const box=(col,x,y,z,w,h,d)=>stamp(cube,col,v(x,y,z),v(w,h,d));
 const oval=(col,x,y,z,w,h,d,g=round)=>stamp(g,col,v(x,y,z),v(w,h,d));
 function rod(col,a,b,r,edges=7,cap=true){
   const k=edges*2+Number(cap);
   if(!tubes.has(k))tubes.set(k,new T.CylinderGeometry(1,1,1,edges,1,!cap));
   const d=b.clone().sub(a),l=d.length();
   stamp(tubes.get(k),col,a.clone().lerp(b,.5),v(r,l,r),new T.Quaternion().setFromUnitVectors(up,d.normalize()));
 }
 const post=(col,x,y,z,h,r,n)=>rod(col,v(x,y,z),v(x,y+h,z),r,n);
 function panel(col,a,b,d,e,flip=false){
   c.set(col);
   const q=flip?[a,e,d,b]:[a,b,d,e];
   for(let i=1;i<3;i++){
     const n=q[i].clone().sub(a).cross(q[i+1].clone().sub(a)).normalize();
     for(const p of [a,q[i],q[i+1]])vertex(p.x,p.y,p.z,n.x,n.y,n.z);
   }
 }
 const brass=0xd88a32,rust=0xa64d30,dark=0x173247,steel=0x567884,
       ivory=0xf2efcf,light=0xace9ec,amber=0xffad15,red=0xf0582c,blue=0x1a6473;
 const sides=[-1,1];
 function trawler(){
   // Cross-sections from the broad transom to the raised stem.
   const sections=[[-10.6,2.32,2.81],[-9.35,2.94,2.6],[-6.7,3.35,2.46],[-3.8,3.49,2.34],
    [0,3.53,2.31],[3.1,3.44,2.46],[5.7,3.09,2.68],[8.1,2.18,3.1],[9.9,1.08,3.55],[11.25,.085,3.93]];
   function hull([x,z,y],s,k){
     return v(x*(.85+.15*k),-1.65+(1.65+y)*k,s*z*(.18+.82*Math.pow(k,.39)));
   }
   const boards=[0x65372b,0x834330,0x99482b,0x88452f,0x447574,0x397774,0x356b6c,0xddbf87,0x296668,0x2f5c5a];
   const rail=0x86573a,oak=0x96724a;
   for(const s of sides){
    for(let i=1;i<sections.length;i++){
     const a=sections[i-1],b=sections[i],A=k=>hull(a,s,k),B=k=>hull(b,s,k);
     for(let j=0;j<10;j++){
      const k=j*.1;
      panel(new T.Color(boards[j]).multiplyScalar(.69+.36*rand()),A(k),B(k),B(k+.1),A(k+.1),s<0);
      if(j>=5)rod(j===8?rail:0x3e4140,A(k),B(k),j===8?.087:.026,4,false);
     }
     panel(i%2?oak:0x896749,A(1),B(1),hull(b,0,1),hull(a,0,1),s<0);
     rod(rail,A(1),B(1),.14,6,false);
     if(i!==3&&i!==6){
       const h=v(0,.68,0);
       rod(rail,A(1),A(1).add(h),.057,5,false);
       rod(rail,A(1).add(h),B(1).add(h),.065,5,false);
     }
    }
   }
   const end=sections[0];
   for(let j=0;j<10;j++){
    const p=(s,k)=>hull(end,s,k*.1);
    panel(boards[j],p(-1,j),p(1,j),p(1,j+1),p(-1,j+1));
   }
   rod(rail,v(-10.6,2.81,-2.32),v(-10.6,2.81,2.32),.14);
   rod(rust,v(9.58,-1.6,0),v(11.28,4.08,0),.17);
   // Worn wheelhouse, two tiers of coamings, shaded window reveals.
   box(0x624337,-3,2.71,0,6.12,.81,4.43);
   box(0xd0b37f,-3,3.58,0,5.78,1.58,4.2);
   box(0x367175,-3,4.31,0,5.99,.22,4.37);
   box(0x8d6b4b,-3,5,0,5.62,1.35,4.03);
   box(0x395b5a,-3,5.79,0,6.32,.31,4.8);
   box(0x93a379,-3,5.97,0,6.09,.13,4.56);
   for(const s of sides){
    for(let j=0;j<4;j++){
     const x=-5.04+j*1.36;
     box(0x213f43,x,5,s*2.03,1.09,1.01,.09);
     box(j===1?0x143337:0x285755,x,5.26,s*2.084,.96,.26,.02);
     box(0xad9864,x,4.47,s*2.104,1.24,.086,.15);
    }
    for(let j=0;j<3;j++){
     box(dark,-3+s*2.828,5,(j-1)*1.25,.09,1.04,1.02);
     box(0x316361,-3+s*2.883,5.24,(j-1)*1.25,.03,.34,.94);
    }
    box(0x604033,-4.61,3.49,s*2.13,1.06,1.63,.09);
    box(blue,-4.61,3.78,s*2.19,.64,.62,.08);
    for(const x of [-2.68,-1.1]){
     rod(rail,v(x,3.72,s*2.1),v(x,3.72,s*2.17),.286,10);
     rod(dark,v(x,3.72,s*2.17),v(x,3.72,s*2.21),.193,10);
    }
    // Fenders and twin mooring bitts.
    for(const x of [-5.8,-1,2.3]){
     rod(rail,v(x,2.58,s*3.5),v(x-.21,1.94,s*3.62),.046,4);
     stamp(new T.TorusGeometry(.406,.127,5,10),0x273e3d,v(x-.21,1.62,s*3.55),v(1,1,1));
    }
    for(const x of [-8.5,6.5]){
     const y=x<0?2.65:2.91;
     box(0x544a3d,x,y,2.02*s,1.25,.19,.58);
     for(const dx of [-.31,.31]){
      post(steel,x+dx,y,2.02*s,.58,.13);post(rust,x+dx,y+.52,2.02*s,.09,.19);
     }
    }
   }
   post(0x533934,-4.71,6,.12,1.2,.39,11);
   post(rust,-4.71,6.71,.12,.3,.4,11);
   post(dark,-4.71,7.12,.12,.14,.45,11);
   box(0x6b503b,3.8,2.7,0,4.3,.49,2.95);
   for(let i=0;i<8;i++)box(i%2?0xad8057:oak,2.05+i*.5,3.02,0,.47,.17,2.83);
   const mast=v(.68,2.31,-.49),knuckle=v(.77,5.52,-.48),tip=v(8.51,3.5,.76);
   rod(rust,mast,knuckle,.18);rod(rail,knuckle,tip,.125);
   rod(rail,v(5.1,4.31,-1.9),v(5.05,4.6,2.34),.082);
   for(const s of sides)rod(0x504b39,knuckle,v(4,2.64,3.2*s),.043,4);
   for(let j=0;j<2;j++)post(j?0x387b77:rust,-7.58,2.52,(j-.5)*1.47,1.29,.51,10);
   // Sponge gardens and low sheets of growth over the broken paint.
   for(let j=0;j<42;j++){
     const a=sections[1+Math.floor(rand()*8)],p=hull(a,j%2?1:-1,.67+.33*rand());
     oval(j%3?0x49785b:0x9c7449,p.x+rand()-.5,p.y,p.z,.26+.8*rand(),.14+.42*rand(),.29,pebble);
   }
   for(let j=0;j<14;j++){
     const p=hull(sections[1+Math.floor(rand()*7)],j%2?1:-1,1);
     for(let i=0;i<3;i++){
       const x=p.x+.23*i,h=.24+rand()*.62,z=p.z-.17*i;
       post(j%2?0xca6b50:0xe19b34,x,p.y-.08,z,h,.16,5);
       post(0x803931,x,p.y+h-.08,z,.02,.112,5);
     }
   }
 }
 function research(lander){
   const radius=lander?1.44:1.95,top=lander?3.67:2.39;
   // Square-to-square truncated pyramid, padded mud feet and rescue eyes.
   const square=(r,y)=>[v(-r,y,-r),v(r,y,-r),v(r,y,r),v(-r,y,r)];
   const feet=square(radius,.23),crown=square(lander?.98:.8,top);
   for(let i=0;i<4;i++){
     const j=(i+1)%4,a=feet[i],b=feet[j],u=crown[i],w=crown[j];
     post(steel,a.x,-.16,a.z,.36,.336,8);
     post(dark,a.x,.16,a.z,.17,.278,8);
     rod(amber,a,b,.102);rod(amber,a,u,.119);
     rod(amber,u,w,.1);
     rod(amber,a.clone().lerp(u,.16),b.clone().lerp(w,.16),.067);
     if(!lander){
       const mid=a.clone().lerp(b,.5);
       rod(brass,mid,u,.07);rod(brass,mid,w,.07);
     }else{
       rod(steel,a.clone().lerp(u,.38),b.clone().lerp(w,.38),.063);
     }
     rod(ivory,a.clone().lerp(u,.74),a.clone().lerp(u,.86),.126);
     post(red,u.x,top,u.z,.15,.136);
   }
   box(dark,0,.47,0,2.5,.22,2.42);
   box(steel,0,.63,0,2.29,.1,2.26);
   box(amber,0,top-.049,0,lander?2:1.65,.22,lander?2:1.65);
   for(const s of sides){
     // Pressure bottles with two protective straps per bottle.
     for(const x of [-.68,0,.68]){
       const z=s*(lander?.8:.9);
       post(lander?steel:blue,x,.68,z,1.28,.267,9);
       for(const y of [.83,1.48])post(ivory,x,y,z,.135,.281,9);
       post(dark,x,1.94,z,.13,.296,9);post(amber,x,2.07,z,.16,.118);
     }
     box(red,s*.87,.18,0,.42,.47,1.8);
     rod(dark,v(.9*s,.45,0),v(1.55*s,.25,0),.09);
   }
   const camera=(x,y,z,s)=>{
     box(steel,x,y,z,.62,.54,.78);
     rod(dark,v(x,y,z+s*.34),v(x,y,z+s*.58),.257,10);
     rod(blue,v(x,y,z+s*.57),v(x,y,z+s*.625),.196,10);
     rod(light,v(x,y,z+s*.618),v(x,y,z+s*.636),.127,10);
     for(const dx of [-.43,.43]){
       rod(amber,v(x+dx,y,z),v(x+dx,y,z+s*.38),.159);
       rod(0xedffff,v(x+dx,y,z+s*.375),v(x+dx,y,z+s*.424),.139);
     }
   };
   if(lander){
     for(const s of sides){
       camera(0,1.62,1.04*s,s);
       rod(ivory,v(-.88,2.93,1.15*s),v(.88,2.93,1.15*s),.05);
       for(const x of [-.56,.56]){
         const z=s*.56;
         for(const y of [2.72,4.29]){
           oval(amber,x,y,z,.51,.52,.51);
           post(rust,x,y-.051,z,.102,.535,12);
           oval(0xffed93,x+.13,y+.284,z+s*.356,.128,.094,.09,pebble);
           post(ivory,x,y+.48,z,.112,.17);
         }
         rod(ivory,v(x,4.85,z),v(0,5.46,0),.058);
       }
     }
     post(steel,0,3.7,0,2.06,.081);
     post(amber,0,5.43,0,.35,.24);oval(light,0,5.79,0,.212,.235,.212);
     for(const s of sides)rod(amber,v(0,5.45,0),v(.84*s,5.47,0),.058);
   }else{
     // Cable coupling and central instrument cage.
     post(dark,0,0,0,.81,.49,10);
     for(const s of sides){
       box(ivory,s*1.11,1.22,0,.33,.95,1.25);
       for(let i=0;i<5;i++)box(steel,s*1.298,.92+i*.133,0,.075,.064,.9);
       camera(0,2.79,.51*s,s);
       post(red,1.57*s,.28,.74,1.45,.097);
       post(ivory,1.57*s,1.54,.74,.24,.16);
     }
     post(blue,0,2.45,0,.98,.23,10);
     post(ivory,0,3.27,0,.21,.41,12);
     oval(amber,0,3.48,0,.4,.39,.4);
     post(dark,0,3.815,0,.16,.16);
     for(const s of sides){
       rod(ivory,v(.71*s,2.48,0),v(.71*s,3.26,0),.066);
       rod(amber,v(.71*s,3.26,0),v(0,3.37,0),.066);
     }
   }
 };
 if(kind==='trawler')trawler();
 else if(kind==='station'||kind==='lander')research(kind==='lander');
 else throw Error('Unknown underwater scenery: '+kind);
 const g=new T.BufferGeometry();
 for(const [name,data] of Object.entries({position,normal,color}))g.setAttribute(name,new T.Float32BufferAttribute(data,3));
 if(kind==='trawler')g.rotateX(.163).rotateZ(-.036);
 return g;
};
})();
