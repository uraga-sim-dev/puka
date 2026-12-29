// 5-degree pixel-centred tile. Hierarchical interpolation refines a 16-cell
// lattice down to single cells. Nodes without a residual are synthesized.
// The shoreline and priority shelves use unquantized corrections.
(()=>{
'use strict';
const W=1200,N=W*W;
function traverse(visit,z){
 for(let y=0;y<W;y+=16)for(let x=0;x<W;x+=16){
  const i=y*W+x;
  visit(i,x?z[i-16]:y?z[i-16*W]:0,16);
 }
 for(let d=8;d>=1;d>>=1){
  const s=d*2,b=d*W;
  for(let y=0;y<W;y+=s)for(let x=d;x<W;x+=s){
   const i=y*W+x;
   visit(i,x+d<W?(z[i-d]+z[i+d])>>1:z[i-d],d);
  }
  for(let y=d;y<W;y+=s)for(let x=0;x<W;x+=d){
   const i=y*W+x;
   visit(i,y+d<W?(z[i-b]+z[i+b])>>1:z[i-b],d);
  }
 }
}
function decode(raw){
 if(raw[0]!==80||raw[1]!==75||raw[2]!==3)throw Error('Invalid bathymetry');
 const z=new Int16Array(N),stride=new Uint8Array(N);let p=3;
 traverse((i,guess,d)=>{
  let v=raw[p++];
  if(v>=128){let hi=raw[p++];v=(v&127)|((hi&127)<<7);if(hi>=128)v|=raw[p++]<<14}
  z[i]=guess+((v>>>1)^-(v&1));stride[i]=v?d:0;
 },z);
 if(p!==raw.length)throw Error('Grid size');
 return {z,stride};
}
globalThis.PukaCodec={decode,traverse};
})();
