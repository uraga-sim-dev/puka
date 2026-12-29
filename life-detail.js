// Offline Blender surfaces. Each subdivided edge follows two animated cage vertices.
(()=>{
const ids=new Set('whaleShark turtle manta orca dolphin penguin shark clownfish squid octopus hammerhead seahorse puffer lantern jelly clione'.split(' '));
for(const id of [
 'swOdobenusrosmarus','swCephalorhynchuscommersonii','swSphyrnamokarran',
 'rfBalistoides_conspicillum','rfPomacanthus_imperator','bnjm221','abBeryx_splendens'
])ids.add(id);
const pending=new Map();
function request(id){
 if(!pending.has(id)){
  let accept,fail;
  const data=new Promise((resolve,reject)=>{accept=resolve;fail=reject});
  pending.set(id,{data,accept,fail});
  const el=document.createElement('script');el.src='data/life-models/'+id+'.js';
  el.onload=el.onerror=()=>{el.remove();if(pending.has(id)){pending.delete(id);fail(new Error(id))}};
  document.head.append(el);
 }
 return pending.get(id).data;
}
async function receive(id,s){
 const cb=pending.get(id);if(!cb)return;
 pending.delete(id);
 try{
  const u=Uint8Array.fromBase64?Uint8Array.fromBase64(s):Uint8Array.from(atob(s),c=>c.charCodeAt(0));
  cb.accept(await new Response(new Blob([u]).stream().pipeThrough(new DecompressionStream('gzip'))).arrayBuffer());
 }catch(e){cb.fail(e)}
}
function attach(group,near){
 const id=group.name,info=group.userData;
 if(!ids.has(id)||!window.DecompressionStream)return;
 let retired=false;
 info.retire=()=>{retired=true};
 const cages=[];
 near.traverse(m=>{
  const a=m.geometry?.attributes;
  if(m.geometry?.index&&a.color&&a.position.count>=800)cages.push([m,a.position.array.slice()]);
 });
 info.ready=request(id).then(buffer=>{
  if(retired)return false;
  let off=0;
  function take(T,l){let out=new T(buffer,off,l);off+=out.byteLength;return out}
  const links=cages.map(([m,rest])=>{
   const [n,k,f]=take(Uint32Array,3);
   if(n*3!==rest.length||k<=n)throw new Error('Changed cage '+id);
   const edge=take(Uint16Array,2*(k-n)),xyz=take(Float32Array,3*k),faces=take(Uint32Array,f),color=Float32Array.from(take(Uint8Array,k*3),x=>(x/255)**2);
   off=(off+3)&~3;
   const g=new THREE.BufferGeometry(),pos=new THREE.BufferAttribute(xyz.slice(),3).setUsage(THREE.DynamicDrawUsage);
   g.setAttribute('position',pos);
   g.setAttribute('color',new THREE.BufferAttribute(color,3));g.setIndex(new THREE.BufferAttribute(faces,1));g.computeVertexNormals();
   // Preserve the original species-specific pigments, including spotted skin.
   for(const [name,base] of Object.entries(m.geometry.attributes)){
    if(['position','color','normal'].includes(name))continue;
    const stride=base.itemSize,surf=new Float32Array(k*stride);surf.set(base.array);
    for(let i=n,j=0;i<k;i++,j+=2)for(let t=0;t<stride;t++)surf[stride*i+t]=.5*(surf[stride*edge[j]+t]+surf[stride*edge[j+1]+t]);
    g.setAttribute(name,new THREE.BufferAttribute(surf,stride));
   }
   const skin=new THREE.Mesh(g,m.material);skin.name=id+'-blender';skin.frustumCulled=false;
   const current=m.geometry.attributes.position.array,delta=new Float32Array(rest.length);
   return {m,skin,update(){
    let a=pos.array;
    for(let i=0;i<rest.length;i++){delta[i]=current[i]-rest[i];a[i]=xyz[i]+delta[i]}
    for(let i=rest.length,j=0;i<a.length;i+=3,j+=2){
     let u=3*edge[j],v=3*edge[j+1];
     for(let t=0;t<3;t++)a[i+t]=xyz[i+t]+.5*(delta[u+t]+delta[v+t]);
    }
    pos.needsUpdate=true;
   }};
  });
  if(off!==buffer.byteLength)throw new Error('Unexpected model revision');
  for(const l of links){l.m.geometry.setDrawRange(0,0);l.m.add(l.skin)}
  info.follow=()=>{for(const l of links)l.update()};
  info.follow();info.blender=true;return true;
 }).catch(e=>{console.warn('Using base model',id,e);return false});
}
window.LifeDetail={receive,attach,ids:Object.freeze([...ids])};
})();
