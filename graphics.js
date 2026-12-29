// Keep the simulation, controls, depth grid and saved game independent of the GPU.
window.PukaGraphics=(()=>{
 'use strict';
 const T=THREE;
 let mode;
 function create(canvas){
  let gpu=null,light=false;
  // Some shaders and the terrain data texture require WebGL 2. Don't let
  // Three choose WebGL 1 on devices missing those features.
  if(new URLSearchParams(location.search).get('lite')!=='1'){
   for(const antialias of [true,false]){
    const opts={alpha:false,antialias,powerPreference:antialias?'high-performance':'default',preserveDrawingBuffer:false};
    try{
     const context=canvas.getContext('webgl2',opts);
     if(!context||context.isContextLost())continue;
     gpu=new T.WebGLRenderer({...opts,canvas,context});
     light=!antialias;break;
    }catch(err){console.warn('Puka graphics',err.message)}
   }
  }
  mode=gpu?'webgl':'2d';
  if(!gpu){
   // A failed constructor can still have bound the original canvas to WebGL.
   const next=canvas.cloneNode(false);canvas.replaceWith(next);
   return software(next);
  }
  if(light){
   const setRatio=gpu.setPixelRatio.bind(gpu);
   gpu.setPixelRatio=r=>setRatio(Math.min(r,1));
  }
  return gpu;
 }
 // Small software rasterizer for browsers with no usable WebGL 2 context.
 // Project the game's meshes with its own camera. Depth testing also works
 // for the propellers, fins, and objects partially buried in the seabed.
 function software(domElement){
  const ctx=domElement.getContext('2d',{alpha:false});
  if(!ctx)throw Error('Canvas unavailable');
  let w,h,image,pixels,zbuf,ratio=1,vertices=new Float32Array(0),focal,sea;
  const mv=new T.Matrix4(),world=new T.Matrix4(),local=new T.Matrix4(),norm=new T.Matrix3();
  const instance=new T.Color(),white=new T.Color(),point=new T.Vector3();
  function setSize(width,height){
   const scale=Math.min(ratio,960/Math.max(width,height),Math.sqrt(415000/(width*height)));
   w=domElement.width=Math.max(1,Math.round(width*scale));
   h=domElement.height=Math.max(1,Math.round(height*scale));
   image=ctx.createImageData(w,h);pixels=image.data;zbuf=new Float32Array(w*h);
  }
  // Inverse depth and screen-space barycentric weights, one sample per pixel.
  function triangle(a,b,c){
   const v=vertices,ax=v[a],ay=v[a+1],bx=v[b],by=v[b+1],cx=v[c],cy=v[c+1];
   const l=Math.max(0,Math.ceil(Math.min(ax,bx,cx))),r=Math.min(w-1,Math.floor(Math.max(ax,bx,cx)));
   if(l>r)return;
   const t=Math.max(0,Math.ceil(Math.min(ay,by,cy))),end=Math.min(h-1,Math.floor(Math.max(ay,by,cy)));
   if(t>end)return;
   const det=(by-cy)*(ax-cx)+(cx-bx)*(ay-cy);
   if(Math.abs(det)<.005)return;
   const du=(by-cy)/det,dv=(cy-ay)/det;
   let u0=(l-cx)*du+(t-cy)*(cx-bx)/det,v0=(l-cx)*dv+(t-cy)*(ax-cx)/det;
   const az=v[a+2],bz=v[b+2],cz=v[c+2];
   for(let y=t;y<=end;y++){
    let u=u0,q=v0;
    for(let x=l,i=y*w+l;x<=r;x++,i++,u+=du,q+=dv){
     const s=1-u-q;
     if(u<-.00001||q<-.00001||s<-.00001)continue;
     const z=u*az+q*bz+s*cz;
     if(z<=zbuf[i])continue;
     zbuf[i]=z;
     const j=i*4;
     pixels[j]=u*v[a+3]+q*v[b+3]+s*v[c+3];
     pixels[j+1]=u*v[a+4]+q*v[b+4]+s*v[c+4];
     pixels[j+2]=u*v[a+5]+q*v[b+5]+s*v[c+5];
    }
    u0+=(cx-bx)/det;v0+=(ax-cx)/det;
   }
  }
  // Six components: screen position, 1/z and lit RGB. The last two
  // vertices are reserved for intersections with the near plane.
  function cut(a,b,k){
   const v=vertices,za=1/v[a+2],zb=1/v[b+2],f=(.06-za)/(zb-za);
   for(let j=0;j<2;j++){
    const mid=(j?h:w)*.5-.5;
    v[k+j]=mid+((1-f)*(v[a+j]-mid)*za+f*(v[b+j]-mid)*zb)/.06;
   }
   v[k+2]=1/.06;
   for(let j=3;j<6;j++)v[k+j]=v[a+j]*(1-f)+v[b+j]*f;
   return k;
  }
  function clipped(a,b,c,k){
   const v=vertices,fa=v[a+2]>0&&v[a+2]<=1/.06,fb=v[b+2]>0&&v[b+2]<=1/.06,fc=v[c+2]>0&&v[c+2]<=1/.06;
   if(fa&&fb&&fc){triangle(a,b,c);return}
   if(!fa&&!fb&&!fc)return;
   if(fa===fb){const old=a;a=c;c=b;b=old}
   else if(fa===fc){const old=a;a=b;b=c;c=old}
   const m=cut(a,b,k),n=cut(a,c,k+6);
   if(v[a+2]>0&&v[a+2]<=1/.06)triangle(a,m,n);
   else{triangle(m,b,c);triangle(m,c,n)}
  }
  function draw(obj,matrix,cam,tint,floor){
   const g=obj.geometry,at=g.attributes,pos=at.position,mat=obj.material;
   mv.multiplyMatrices(cam.matrixWorldInverse,matrix);
   if(!floor){
    if(!g.boundingSphere)g.computeBoundingSphere();
    const radius=g.boundingSphere.radius*matrix.getMaxScaleOnAxis();
    point.copy(g.boundingSphere.center).applyMatrix4(mv);
    if(point.z>radius||point.z+radius< -180||radius*focal< -point.z*.65||
        Math.abs(point.x)>radius*2-point.z*w/(2*focal)||Math.abs(point.y)>radius*2-point.z*h/(2*focal))return;
   }
   const total=pos.count*6;
   if(vertices.length<total+12)vertices=new Float32Array(total+12);
   const v=vertices,m=mv.elements,n=norm.getNormalMatrix(matrix).elements;
   const col=at.color||at.stain||at.clay,normal=at.normal||at.bend||at.vector,base=mat.color||white;
   const red=base.r*tint.r,green=base.g*tint.g,blue=base.b*tint.b;
   const fog=sea.sea.value,sand=sea.sand.value;
   for(let i=0,k=0;i<pos.count;i++,k+=6){
    const x=pos.getX(i),y=pos.getY(i),z=pos.getZ(i);
    const d=-(m[2]*x+m[6]*y+m[10]*z+m[14])||.00001;
    v[k]=(w-1)*.5+focal*(m[0]*x+m[4]*y+m[8]*z+m[12])/d;
    v[k+1]=(h-1)*.5-focal*(m[1]*x+m[5]*y+m[9]*z+m[13])/d;
    v[k+2]=1/d;
    let lum=1;
    if(normal&&!mat.isMeshBasicMaterial){
     const nx=normal.getX(i),ny=normal.getY(i),nz=normal.getZ(i);
     const a=n[0]*nx+n[3]*ny+n[6]*nz,b=n[1]*nx+n[4]*ny+n[7]*nz,c=n[2]*nx+n[5]*ny+n[8]*nz;
     lum=.66+.47*Math.max(0,(.31*a+.88*b+.36*c)/Math.sqrt(a*a+b*b+c*c+.00001));
    }
    if(floor)lum*=.92+.06*Math.cos(x*1.72+z*.68)+.05*Math.sin(z*2.3-x);
    const f=Math.max(0,d-3),mix=1/(1+f*f*.00125),lit=255*lum*mix,mist=255*(1-mix);
    v[k+3]=mist*fog.r+lit*(floor?sand.r:Math.sqrt(red*(col?col.getX(i):1)));
    v[k+4]=mist*fog.g+lit*(floor?sand.g:Math.sqrt(green*(col?col.getY(i):1)));
    v[k+5]=mist*fog.b+lit*(floor?sand.b:Math.sqrt(blue*(col?col.getZ(i):1)));
   }
   const idx=g.index?.array,start=g.drawRange.start,end=Math.min(g.index?.count??pos.count,start+g.drawRange.count);
   for(let j=start;j+2<end;j+=3){
    if(idx)clipped(6*idx[j],6*idx[j+1],6*idx[j+2],total);
    else clipped(6*j,6*j+6,6*j+12,total);
   }
  }
  function render(scene,cam){
   scene.updateMatrixWorld();cam.updateMatrixWorld();
   focal=h*.5*cam.projectionMatrix.elements[5];
   const floor=scene.getObjectByName('Seabed');
   sea=floor.material.uniforms;
   const surface=sea.foam.value,mid=sea.sea.value,dark=sea.abyss.value;
   zbuf.fill(0);
   for(let y=0;y<h;y++){
    const rise=Math.max(-1,Math.min(1,((h*.5-y)/focal+cam.rotation.x)*1.6));
    const color=rise>0?surface:dark,amount=rise>0?rise*rise*.73:-rise;
    const r=255*(mid.r+(color.r-mid.r)*amount),g=255*(mid.g+(color.g-mid.g)*amount),b=255*(mid.b+(color.b-mid.b)*amount);
    for(let j=4*y*w,stop=j+w*4;j<stop;j+=4){
     pixels[j]=r;pixels[j+1]=g;pixels[j+2]=b;pixels[j+3]=255;
    }
   }
   const scenery=[];
   scene.traverseVisible(o=>{
    if(!o.isMesh||!o.geometry.attributes.position||o.material.visible===false||
       o.renderOrder===-50||o.material.opacity<.22||(o.material.transparent&&o.material.isShaderMaterial))return;
    if(!o.isInstancedMesh){
     draw(o,o.matrixWorld,cam,white,o===floor||o.name==='OuterBathymetry');return;
    }
    for(let i=0;i<o.count;i++){
     o.getMatrixAt(i,local);world.multiplyMatrices(o.matrixWorld,local);
     const d=point.setFromMatrixPosition(world).distanceToSquared(cam.position);
     if(d<95*95)scenery.push({o,i,d});
    }
   });
   // A coral garden may have hundreds of copies. Limit the background only.
   scenery.sort((a,b)=>a.d-b.d);
   let budget=125000;
   for(const {o,i} of scenery){
    const cost=o.geometry.attributes.position.count;
    if(cost>budget)continue;
    budget-=cost;
    o.getMatrixAt(i,local);world.multiplyMatrices(o.matrixWorld,local);
    if(o.instanceColor)o.getColorAt(i,instance);
    draw(o,world,cam,o.instanceColor?instance:white,false);
   }
   ctx.putImageData(image,0,0);
  }
  return {domElement,setSize,setPixelRatio(r){ratio=r},getDrawingBufferSize(v){return v.set(w,h)},render};
 }
 return {create,get mode(){return mode}};
})();
