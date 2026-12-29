// Small-scale scenery, not measured bathymetry. One coloured mesh per outcrop.
(()=>{
'use strict';
const T=THREE,{PI,cos,sin}=Math;
window.reliefForm=function reliefForm(kind,variant=0){
 const reef=kind==='okinawa',deep=kind==='mariana';
 let seed=(reef?2833:deep?419:89)+variant*991;
 const rand=()=>((seed=Math.imul(1664525,seed)+1013904223>>>0)/4294967296);
 const pick=a=>a[Math.floor(rand()*a.length)];
 const xyz=[],rgb=[],c=new T.Color();
 const vert=(x,y,z,hex,f)=>{
   c.setHex(hex).multiplyScalar(f);
   return [x,y,z,c.r,c.g,c.b];
 };
 function face(a,b,d){
   const f=.84+.27*rand();
   for(const v of [a,b,d]){
     xyz.push(v[0],v[1],v[2]);
     rgb.push(f*v[3],f*v[4],f*v[5]);
   }
 }
 function join(a,b){
   for(let j=0;j<a.length;j++){
     const k=(j+1)%a.length;
     face(a[j],b[j],a[k]);face(b[j],b[k],a[k]);
   }
 }
 // Each ring follows the same faults as its neighbours. The dark narrow
 // courses are recesses and the overhanging lips get a lighter upper edge.
 function stack(x,z,y,top,rx,rz,n,rows,tilt=0,drift=0,rough=.12){
   const phase=rand()*1.4,shape=[];
   for(let i=0;i<n;i++){
     const t=phase+2*PI*(i+.35*rand())/n;
     const r=1+rough*(2*rand()-1);
     shape.push([r*cos(t)*rx,r*sin(t)*rz,rough*(rand()-.5)*Math.min(rx,4)*1.62,.63+.52*rand()]);
   }
   let prev;
   for(const [h,s,hex,f] of rows){
     const line=shape.map(([dx,dz,l,g])=>{
       const b=s*(1+rough*(rand()-.5)*.94);
       return vert(x+dx*b+h*drift,y+(top-y)*h+(l+tilt*dx)*b,z+dz*b,hex,f*g);
     });
     if(prev)join(prev,line);
     prev=line;
   }
   const end=rows[rows.length-1],peak=vert(x+drift,top+.035*rx,z,end[2],end[3]*1.12);
   for(let j=0;j<n;j++)face(prev[j],peak,prev[(j+1)%n]);
 }
 const strata=reef?[0x416767,0x948865,0xe0ab7e,0xffdea5,0xffedb2]:
    deep?[0x1e384e,0x425c70,0x6a849f,0x95afc1,0xbac6c7]:
    [0x132f3c,0x285462,0x49777b,0x769283,0x98b495];
 const [dark,base,flank,lip,crown]=strata;
 const main=[[0,1.19,dark,.38],[.36,1.03,base,.8],[.48,.89,flank,.79],
    [.52,.84,dark,.41],[.55,1,base,.87],[.68,.91,flank,.96],[.71,.88,lip,.9],
    [.75,.74,dark,.55],[.8,.84,flank,.88],[.95,.71,lip,1],[1,.54,crown,1]];
 const knuckle=[[0,1.09,dark,.36],[.6,.99,base,.93],[.83,.86,flank,1],[1,.52,crown,1.03]];
 function mussels(x,z,h){
   const salt=pick([0xfbb442,0xff8862,0xffca66]);
   for(let i=0;i<4;i++){
     const a=2.4*i,dx=x+.61*cos(a),dz=z+.52*sin(a);
     stack(dx,dz,h-1.35,h+.28+.41*rand(),.39,.33,4,
       [[0,1,dark,.58],[.83,1.14,salt,.85],[1,.62,0xffebbc,.94]],0,.18*cos(a));
   }
 }
 function table(x,z,h,r){
   const accent=pick([0xff7368,0xf68835,0xff6d94,0xffc342,0x6bdab1]);
   const rows=[[0,.37,0x7f5846,.55],[.63,.24,accent,.56],[.85,1,accent,.87],[1,.94,accent,1.21]];
   stack(x,z,h-2.3,h+.77,r,r*.83,7,rows,-.08,.09);
   stack(x+r*.65,z+r*.13,h-2.2,h+.47,r*.72,r*.59,6,rows,.14,-.08);
 }
 if(reef&&variant===0){
   // Bent limestone vault. Its open span is actual geometry, even from below.
   let prev;
   for(let j=0;j<=15;j++){
     const a=j*PI/15,ca=cos(a),sa=sin(a),line=[];
     const r=3.78+.4*cos(a*5)+.55*rand();
     for(let k=0;k<10;k++){
       const t=k*PI/5+.12*sin(a*3),b=cos(t)*r*(.83+.34*rand());
       const y=10.9*sa-b*sa;
       line.push(vert(-9.2*ca+b*ca,y,1.1*sin(3*a)+sin(t)*(r+1.21),
         b>1?base:b>-.8?flank:crown,(.69+.30*rand())*(.79-.23*cos(t))));
     }
     if(prev)join(prev,line);
     prev=line;
   }
   for(const s of [-1,1])stack(9.7*s,0,-6,4.9,4.85,5.7,9,main,-.11*s,-.41*s);
   for(const [x,z,h,r] of [[-8,1,10.4,1.6],[-4,1,13.8,1.8],[1,-.6,15,1.72],[5,.8,13.2,1.34],[9.5,0,8.6,1.5]])table(x,z,h,r);
   for(const s of [-1,1])for(let k=0;k<3;k++)stack(s*(8.9+rand()*3),k%2?4:-4,-2,2+rand()*3,2.3,2.7,6,knuckle);
 }else if(deep){
   // Long, gently folded aprons with an asymmetric scarp on the upper slope.
   // These are scenery on the measured bed, not extra vents or soundings.
   const high=[1.7,5.6,3.3][variant],bend=[.7,-1.1,1.5][variant];
   const fold=[[0,1.22,dark,.7],[.42,1,base,.86],[.68,.92,flank,.95],[.81,.76,lip,.98],
     [.85,.69,base,.9],[.89,.68,flank,.98],[1,.31,crown,1]];
   stack(0,0,-6,high,12.8,6.1,16,fold,.14*bend,bend,.096);
   for(let i=0;i<5;i++){
     const x=i*5-10,z=(i%2?3.8:-4)+1.5*sin(x*.37);
     const a=1.4+2.1*rand();
     stack(x,z,-3.4,.3+rand()*a*.5,a,a*.73,7,knuckle,.16*bend,.5);
   }
 }else if(reef){
   // Offset carbonate lobes with plate corals concentrated on exposed rims.
   // Leave channels of bright sand between colonies.
   const lobes=variant===1?[[-5,-1,7,4.7,5.5],[2,1,6,4.4,3.9],[8,0,4.4,3,2.6]]:
     [[-8,2,4.7,3.1,3.2],[-2,-1,7.2,4.1,5.1],[6,1,6.5,4.9,6.6]];
   for(const [x,z,rx,rz,h] of lobes){
     stack(x,z,-5.7,h,rx,rz,12,main,.1,.22,.21);
     table(x-.92,z+.61,h,1.36+rand()*.75);
     if(h>4.4)table(x+rx*.52,z-rz*.23,h-.36,1.24);
   }
   for(let i=0;i<7;i++){
     const x=rand()*21-10.5,z=(i%2?4.2:-4.3)+rand()-.5;
     stack(x,z,-3,.81+1.37*rand(),1.6+rand()*1.36,2+rand(),8,knuckle);
   }
 }else{
   // Wave-cut rock shelves. A single dip per formation keeps the fracture
   // planes parallel, while broken slabs step down towards the sand.
   const dip=[.19,-.24,.08][variant];
   const strataRows=[[0,1.12,dark,.64],[.58,1,base,.86],[.68,.9,dark,.78],
     [.74,.97,flank,1],[.91,.88,lip,.92],[.97,.71,flank,.9],[1,.66,crown,.89]];
   for(let j=0;j<4;j++){
     const x=sin(j*2.6+variant)*3,z=(j-1.5)*2.35,h=[4.5,5.9,3.2][variant]-.8*j;
     stack(x,z,-6,h,10-j*.66,3.2+rand(),9,strataRows,dip,.44,.16);
     if(j===0||j===3)mussels(x+.44,z,h);
   }
   for(let i=0;i<5;i++){
     const x=-10+rand()*20,z=i%2?-5.3:5.5;
     stack(x,z,-3.8,.69+rand(),2.8+rand()*2,2.2,6,knuckle,dip);
   }
 }
 const g=new T.BufferGeometry();
 g.setAttribute('position',new T.Float32BufferAttribute(xyz,3));
 g.setAttribute('color',new T.Float32BufferAttribute(rgb,3));
 g.computeVertexNormals();g.computeBoundingSphere();
 return g;
};
})();
