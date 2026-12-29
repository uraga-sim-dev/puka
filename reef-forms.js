// Local, decorative seabed specimens. All geometry uses metres, Y up.
// A colony is one colour mesh so it can be instanced in a single draw call.
window.reefForm=function reefForm(kind,variant){
 'use strict';
 const T=THREE,kelp=kind==='kelp',v=variant%3,TAU=2*Math.PI;
 let seed=(kelp?391:763)+v*117;
 const rand=()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296);
 const pick=xs=>xs[Math.floor(rand()*xs.length)];
 const xyz=[],rgb=[],palette=new Map();
 function point(x,y,z,c,k=1){
  if(!palette.has(c))palette.set(c,new T.Color(c));
  const {r,g,b}=palette.get(c);
  return [x,y,z,k*r,k*g,k*b];
 }
 function tri(...pts){
  for(const p of pts){xyz.push(p[0],p[1],p[2]);rgb.push(p[3],p[4],p[5]);}
 }
 const loop=(n,fn)=>Array.from({length:n},(_,i)=>fn(i*TAU/n,i));
 function join(lo,hi){
  for(let i=0;i<lo.length;i++){
   const j=(i+1)%lo.length;
   tri(lo[i],hi[i],lo[j]);tri(hi[i],hi[j],lo[j]);
  }
 }
 function cap(r,p){
  for(let i=0;i<r.length;i++)tri(r[i],p,r[(i+1)%r.length]);
 }
 // Overlapping lips leave deep, shadowed joints below the sunlit edges.
 function ledge(x,y,z,w,h,d,n,large=false){
  const c=kelp?pick([0x57645e,0x4b645a,0x536568,0x677067]):pick([0x67887c,0x787f72,0x739596]);
  const top=kelp?pick([0x819457,0x739265,0x8d935c]):pick([0xa88784,0x83ad8e,0x9ca489]);
  const phase=rand()*TAU;
  const sides=loop(n,a=>[a+phase,.82+.29*rand(),.12*rand()-.065,.74+.36*rand()]);
  const cuts=large?[[0,.81,.31],[.42,1,.41],[.55,.90,.35],[.63,1.04,.75],[.9,.85,1]]:[[0,.91,.29],[.62,1,.74],[.89,.69,1]];
  let last;
  for(const [u,r,light] of cuts){
   const rim=sides.map(([a,size,bias,k])=>point(
    x+w*(Math.cos(a)*r*size+.11*u),y+h*(u+bias),z+d*Math.sin(a)*r*size,u>.8?top:c,k*light));
   if(last)join(last,rim);last=rim;
  }
  cap(last,point(x,y+h,z,top));
 }
 // Each blade has a folded central vein, two rippled edges and a swept tip.
 function clump(x,y,z,height,count,long){
  for(let i=0;i<count;i++){
   const a=i*2.4+rand()*.5,h=height*(.63+.45*rand()),phase=rand()*TAU;
   const c=long?pick([0xb89937,0x829830,0xb87f2a,0x8b7224,0x839338]):pick([0x548a48,0x3b956d,0x81b252]);
   const lean=.32+rand()*.47,N=long?8:3;
   let prev;
   for(let k=0;k<=N;k++){
    const u=k/N,bend=phase+u*6.1;
    const reach=h*(.085+lean*u**1.57+.082*Math.sin(bend));
    const cx=x+reach*Math.cos(a)+h*.18*u,cz=z+reach*Math.sin(a);
    const cy=y+h*(u-.055-.19*lean*u**4+.035*Math.sin(8*u+phase));
    const twist=a+.95*Math.sin(bend*.73);
    const width=h*(long?.059:.038)*(.11+Math.sin(Math.PI*u)**.63)*(1+.25*Math.cos(bend*2.7));
    const row=[-1,0,1].map(q=>point(cx+width*(q*Math.sin(twist)+(!q?.32:0)*Math.cos(twist)),
     cy+width*.39*q*Math.cos(bend*2.3),cz+width*(-q*Math.cos(twist)+(!q?.32:0)*Math.sin(twist)),
     c,(q===0?1.19:q===1?.81:1)*(.28+u*.89)));
    if(prev)for(let j=0;j<2;j++){tri(prev[j],row[j],prev[j+1]);tri(row[j],row[j+1],prev[j+1]);}
    prev=row;
   }
  }
 }
 // Branches taper toward the top, spreading into one wide current-facing fan.
 function fan(x,y,z,H,theta,c,tip){
  const co=Math.cos(theta),si=Math.sin(theta);
  function grow(start,angle,length,depth){
   const [x,y,z]=start,b=length*Math.sin(angle),jitter=(rand()-.5)*length*.42;
   const end=[x+co*b-si*jitter,y+length*Math.cos(angle),z+si*b+co*jitter];
   const radius=H*(.014+.009*depth);
   const rim=([xx,yy,zz],r,tint,k)=>loop(4,a=>{
    const u=Math.cos(a)*r,w=Math.sin(a)*r;
    return point(xx+u*Math.cos(angle)*co-w*si,yy-u*Math.sin(angle),zz+u*Math.cos(angle)*si+w*co,tint,k);
   });
   const hi=rim(end,radius*.69,depth?c:tip,1);
   join(rim(start,radius,c,.65),hi);
   if(!depth){
    cap(hi,point(end[0],end[1]+radius,end[2],tip));return;
   }
   for(const sign of [-1,1])grow(end,angle*.61+sign*(.3+rand()*.35),length*(.66+.17*rand()),depth-1);
  }
  for(const a of [-.92,0,.92])grow([x,y,z],a,H*.42,3);
 }
 function sponges(x,y,z,h,c,rim){
  for(let i=0;i<5;i++){
   const w=(rand()*.066+.096)*h,l=h*(i===0?1:.45+rand()*.43);
   const a=i*2.4,dx=i?w*1.8*Math.cos(a):0,dz=i?w*1.8*Math.sin(a):0;
   const ring=(u,r,col,k)=>loop(7,t=>point(x+dx*(1+u*.48)+w*r*Math.cos(t),y+u*l,z+dz*(1+u*.48)+w*r*Math.sin(t),col,k));
   const base=ring(-.15,.67,c,.4),lip=ring(.98,1,c,.94),inside=ring(1,.72,rim,1.13);
   join(base,lip);join(lip,inside);cap(inside,point(x+dx*1.48,y+.74*l,z+dz*1.48,0x291e43,.48));
  }
 }
 function table(x,y,z,w,count,c){
  for(let i=0;i<count;i++){
   const angle=2.4*i,size=w*(.61+rand()*.39);
   const cx=x+w*.31*Math.cos(angle),cz=z+w*.31*Math.sin(angle),cy=y+w*i*.19;
   const edges=loop(11,t=>[t,.87+rand()*.21,.075*Math.cos(t*3+angle)]);
   const rim=(r,height,tint,k)=>edges.map(([t,sizeK,offset])=>point(cx+Math.cos(t)*r*sizeK*size,
    cy+size*(height+offset*r),cz+Math.sin(t)*r*sizeK*size*.85,tint,k));
   const base=rim(.19,-.39,c,.3),side=rim(1,-.045,c,.65),lip=rim(.98,.025,0xffd89c,1.03),face=rim(.88,.029,c,1.1);
   join(base,side);join(side,lip);join(lip,face);cap(face,point(cx,cy+.008,cz,c,.76));
  }
 }
 function dome(x,y,z,r,c){
  let last;
  for(let k=0;k<5;k++){
   const u=k*.313;
   const rim=loop(20,(a,i)=>{
    const t=a+.23*Math.cos(u*6),w=r*Math.cos(u)*(i%2?1:.91);
    return point(x+Math.cos(t)*w,y+.84*r*Math.sin(u),z+Math.sin(t)*w,c,(i%2?1.12:.48)*(.55+.45*Math.sin(u)));
   });
   if(last)join(last,rim);last=rim;
  }
  cap(last,point(x,y+.84*r,z,c));
 }
 const top=kelp?[1.12,1.51,.91][v]:[1.73,1.33,1.54][v];
 ledge(0,-1,0,2.63,1.52,2.3,11,true);
 ledge(-.42,.13,-.29,1.86,top-.13,1.33,10,true);
 const outcrops=[];
 for(let i=0;i<7;i++){
  const a=i*TAU/7+.13*v,h=.54+rand()*.52;
  const x=Math.cos(a)*1.99,z=Math.sin(a)*1.73;
  const y=.29+rand()*.56;
  ledge(x,y-h-.34,z,1.04,h+.34,.91,7);
  outcrops.push([x,y-.075,z]);
 }
 // A cushion of finger corals tucked along the cracks of the larger shelves.
 function cushion(x,y,z,h,c,tip){
  for(let i=0;i<8;i++){
   const a=i*2.4,w=h*(.068+rand()*.051),r=Math.sqrt(i)*.165*h;
   const dx=Math.cos(a)*r,dz=Math.sin(a)*r,height=h*(.7+rand()*.28)-r*.43;
   const ring=(k,u,col,f)=>loop(4,t=>point(x+dx*k+w*Math.cos(t),y+u,z+dz*k+w*Math.sin(t),col,f));
   const head=ring(1.17,height,c,1);
   join(ring(.68,-.35,c,.36),head);cap(head,point(x+dx*1.26,y+height+w*1.12,z+dz*1.26,tip,1.09));
  }
 }
 for(let i=0;i<6;i++){
  const a=i*2.4,w=.22+rand()*.31,x=Math.cos(a)*2.66,z=Math.sin(a)*2.22;
  const ring=loop(6,t=>point(x+w*Math.cos(t),-.06,z+w*Math.sin(t),0x527367,.55));
  cap(ring,point(x+w*.12,w*.65,z,0x8f9b72));
 }
 if(kelp){
  clump(-.57,top-.1,-.21,[3.18,2.69,3.36][v],13,true);
  for(const i of [0,2,5])clump(...outcrops[i],1.05+rand()*1.24,5,true);
  for(const i of [1,3,6])clump(...outcrops[i],1.0,8,false);
  for(const i of [1,3,5,7,9]){
   const a=i*1.28;
   clump(2.61*Math.cos(a),-.07,2.12*Math.sin(a),.91,5,false);
  }
  cushion(-1.07,top-.17,.16,.61,0xe59f6b,0xffe4ad);
  sponges(.34,top-.16,.11,.79,0xdd8f57,0xffc277);
  sponges(...outcrops[4],.86,0xb36674,0xe5b884);
  fan(...outcrops[1],1.29,.6+v,0xce6447,0xffbe85);
 }else{
  const c=[0xe75550,0xe77c36,0xb45990][v];
  if(v===0){
   fan(-.47,top-.24,-.37,2.28,.09,c,0xffc690);
   fan(...outcrops[4],1.24,1.8,0xeb9964,0xffdcaa);
  }else{
   table(-.37,top-.12,-.17,1.28,5,c);
   fan(...outcrops[4],1.99,1.1+v,0xe05471,0xffc59f);
  }
  table(...outcrops[0],.97,4,[0xd97a54,0xa95d85,0xdf9164][v]);
  table(...outcrops[3],.76,3,0xea9b42);
  dome(...outcrops[2],.79,0xc8b856);
  dome(...outcrops[5],.66,0x65b498);
  sponges(...outcrops[1],.92,0xc34d73,0xf3a275);
  sponges(...outcrops[6],1.09,0x8565af,0xe6abe2);
  clump(1.14,.35,1.37,1.02,7,false);
  const lip=v?.37:top-.13,front=v?1.42:.23;
  cushion(-1.18,lip,front,.68,[0xf59e41,0xef6246,0xe3868d][v],0xffe79c);
  cushion(.26,lip-.04,front,.62,0x9466aa,0xffc3ec);
  clump(-.06,.22,1.95,.88,6,false);
 }
 const g=new T.BufferGeometry();
 g.setAttribute('position',new T.Float32BufferAttribute(xyz,3));
 g.setAttribute('color',new T.Float32BufferAttribute(rgb,3));
 g.computeVertexNormals();
 return g;
};
