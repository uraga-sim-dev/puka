// Turntable for the open field guide. A single transparent canvas is reused.
(()=>{
 const T=THREE;
 let display,last=null;
 // The guide's orthographic camera lets us project the existing meshes directly.
 // Interpolate their skin pigments and depth so overlapping fins stay in front.
 function softwareDisplay(){
  const canvas=document.createElement('canvas'),ctx=canvas.getContext('2d');
  const point=new T.Vector3(),normal=new T.Vector3(),light=new T.Vector3(.3,.7,.65).normalize();
  const projection=new T.Matrix4(),mvp=new T.Matrix4(),normals=new T.Matrix3();
  let image,depth,vertices=new Float32Array(0);
  function setSize(w,h){
   const scale=Math.min(devicePixelRatio,1.5,960/w,480/h);
   canvas.width=Math.max(1,Math.round(w*scale));canvas.height=Math.max(1,Math.round(h*scale));
   image=ctx.createImageData(canvas.width,canvas.height);
   depth=new Float32Array(canvas.width*canvas.height);
  }
  function drawMesh(mesh){
   if(!mesh.isMesh||!mesh.material.visible)return;
   const {attributes,index,drawRange}=mesh.geometry;
   const {position,color,normal:n}=attributes;
   if(!position||!drawRange.count)return;
   const {width:w,height:h,data}=image,mat=mesh.material,tint=mat.color;
   mvp.multiplyMatrices(projection,mesh.matrixWorld);
   normals.getNormalMatrix(mesh.matrixWorld);
   if(vertices.length<position.count*6)vertices=new Float32Array(position.count*6);
   const v=vertices;
   for(let i=0,j=0;i<position.count;i++,j+=6){
    point.fromBufferAttribute(position,i).applyMatrix4(mvp);
    v[j]=(point.x+1)*w/2-.5;v[j+1]=(1-point.y)*h/2-.5;v[j+2]=point.z;
    const lum=n ? .68+.47*Math.max(0,normal.fromBufferAttribute(n,i).applyNormalMatrix(normals).dot(light)) : 1;
    v[j+3]=255*Math.sqrt(lum*(tint?.r??1)*(color?.getX(i)??1));
    v[j+4]=255*Math.sqrt(lum*(tint?.g??1)*(color?.getY(i)??1));
    v[j+5]=255*Math.sqrt(lum*(tint?.b??1)*(color?.getZ(i)??1));
   }
   const end=Math.min(index?.count??position.count,drawRange.start+drawRange.count);
   for(let i=drawRange.start;i+2<end;i+=3){
    const a=6*(index?index.getX(i):i),b=6*(index?index.getX(i+1):i+1),c=6*(index?index.getX(i+2):i+2);
    const x=v[a],y=v[a+1],bx=v[b]-x,by=v[b+1]-y,cx=v[c]-x,cy=v[c+1]-y;
    const det=bx*cy-cx*by;
    if(Math.abs(det)<1e-7)continue;
    const left=Math.max(0,Math.ceil(Math.min(x,v[b],v[c]))),right=Math.min(w-1,Math.floor(Math.max(x,v[b],v[c])));
    const top=Math.max(0,Math.ceil(Math.min(y,v[b+1],v[c+1]))),bottom=Math.min(h-1,Math.floor(Math.max(y,v[b+1],v[c+1])));
    for(let py=top;py<=bottom;py++)for(let px=left;px<=right;px++){
     const u=((px-x)*cy-(py-y)*cx)/det,t=((py-y)*bx-(px-x)*by)/det,s=1-u-t;
     if(u<0||t<0||s<0)continue;
     const z=s*v[a+2]+u*v[b+2]+t*v[c+2],pixel=py*w+px;
     if(z>=depth[pixel])continue;
     depth[pixel]=z;
     for(let k=3;k<6;k++)data[4*pixel+k-3]=s*v[a+k]+u*v[b+k]+t*v[c+k];
     data[4*pixel+3]=255*mat.opacity;
    }
   }
  }
  return {domElement:canvas,software:true,setSize,render(scene,cam){
   scene.updateMatrixWorld();cam.updateMatrixWorld();
   projection.multiplyMatrices(cam.projectionMatrix,cam.matrixWorldInverse);
   image.data.fill(0);depth.fill(Infinity);
   scene.traverseVisible(drawMesh);
   ctx.putImageData(image,0,0);
  }};
 }
 function makeDisplay(){
  if(window.PukaGraphics?.mode!=='2d'){
   try{
    const renderer=new T.WebGLRenderer({alpha:true,antialias:true});
    renderer.setPixelRatio(Math.min(devicePixelRatio,1.8));renderer.setClearColor(0,0);
    return renderer;
   }catch{/* A second WebGL context can fail even if the ocean is running. */}
  }
  return softwareDisplay();
 }
 window.inspectCreature=(host,p,other=null,initialView='side')=>{
  if(last)last();
  if(!display||display.getContext?.().isContextLost())display=makeDisplay();
  const canvas=display.domElement;
  host.prepend(canvas);
  const scene=new T.Scene(),cam=new T.OrthographicCamera(-1,1,1,-1,.01,24),g=Fauna.make(p.id);
  const model=new T.Group();model.add(g);scene.add(model);
  const top=new T.DirectionalLight(0xfff3cc,2.24),rim=new T.DirectionalLight(0xb5fdfa,1.84);
  top.position.set(2,4,3);rim.position.set(-1,.7,-2);scene.add(top,rim,new T.HemisphereLight(0xd7f9ff,0xaabedc,1.96));
  cam.position.z=5;
  let yaw=Math.PI+.31,pitch=-.17,press=null,t=0,req=0,w=0,h=0;
  // Align the measured body lengths, excluding the estimated tail fins.
  const samplePair=p.sample&&other?.sample;
  const boundsFor=fish=>{
   if(samplePair)fish.scale.setScalar(1/fish.children[0].userData.standardLength);
   return new T.Box3().setFromObject(fish);
  };
  const b=boundsFor(g);
  const size=b.getSize(new T.Vector3());
  g.position.sub(b.getCenter(new T.Vector3()));
  // In comparison mode the two models have independent centres but share a camera and a pose.
  const second=other?Fauna.make(other.id):null,peer=new T.Group();
  let held=false,previousTime=0,inverse=1;
  if(second){
   const bounds=boundsFor(second);
   second.position.sub(bounds.getCenter(new T.Vector3()));
   size.max(bounds.getSize(new T.Vector3()));
   peer.add(second);scene.add(peer);
   pitch=p.bed&&other.bed?.51:0;yaw=Math.PI;
  }
  const bar=p.sample?document.getElementById('specView'):null;
  let view='';
  const rest=[];
  if(bar)for(const fish of [g,second])fish?.traverse(o=>{
   const pos=o.geometry?.attributes.position;
   if(pos)rest.push([pos,pos.array.slice()]);
  });
  function viewpoint(which){
   view=which;
   if(!bar)return;
   for(const b of bar.querySelectorAll('button'))b.setAttribute('aria-pressed',String(b.dataset.viewpoint===view));
   if(view){
    for(const [pos,initial] of rest){pos.array.set(initial);pos.needsUpdate=true}
    yaw=view==='front'?Math.PI/2:Math.PI;pitch=view==='top'?Math.PI/2:0;
   }
   for(const [i,out] of bar.querySelectorAll('output').entries()){
    const [L,D,W,H,J,M,Tail]=(i?other:p).measure,percent=x=>+(x/L*100).toFixed(1),en=Game.state.lang;
    const label=view==='top'?[en?'Width ':'はば ',W,en?'Mouth ':'口のはば ',M]:
      view==='front'?[en?'Head height ':'頭の高さ ',H,en?'Mouth ':'口のはば ',M]:
      samplePair?[en?'Height ':'高さ ',D,en?'Jaw ':'下あご ',J]:
      [en?'Jaw ':'下あご ',J,en?'Tail base height ':'おびれのつけねの高さ ',Tail];
    out.textContent=(samplePair?'':en?'Length 100　':'体長 100　')+label[0]+percent(label[1])+'　'+label[2]+percent(label[3]);
   }
  }
  if(bar){
   bar.onclick=e=>{const b=e.target.closest('[data-viewpoint]');if(b)viewpoint(b.dataset.viewpoint)};
   viewpoint(initialView);
  }
  canvas.onpointerdown=e=>{if(view)viewpoint('');canvas.setPointerCapture(e.pointerId);press=[e.clientX,e.clientY];};
  canvas.onpointerup=canvas.onlostpointercapture=()=>press=null;
  canvas.onpointermove=e=>{
   if(!press)return;
   yaw+=(e.clientX-press[0])*.017;pitch=Nav.clamp(pitch+(e.clientY-press[1])*.01,-1.5,1.5);
   press=[e.clientX,e.clientY];
  };
  last=()=>{
   cancelAnimationFrame(req);
   for(const fish of [g,second])if(fish){fish.userData.retire?.();fish.traverse(o=>{o.geometry?.dispose();o.material?.dispose();});}
   last=null;
  };
  function draw(now){
   if(!host.isConnected||!document.getElementById('dialog').open){last?.();return;}
   if(!host.clientWidth||!host.clientHeight||(display.software&&previousTime&&now-previousTime<50)){
    req=requestAnimationFrame(draw);return;
   }
   if(w!==host.clientWidth||h!==host.clientHeight){
    w=host.clientWidth;h=host.clientHeight;display.setSize(w,h,false);
    const height=second?Math.max(size.y,size.z,Math.max(size.x,size.z)*2*h/w)*.61:
      Math.max(.48, size.y+.20*size.z,Math.max(size.z,size.x)*h/w)*.65;
    inverse=height;
    cam.top=height;cam.bottom=-height;cam.left=-height*w/h;cam.right=-cam.left;cam.updateProjectionMatrix();
    if(second){model.position.x=cam.left*.5;peer.position.x=-model.position.x;}
   }
   if(!press&&!held)t+=previousTime?Math.min(.1,(now-previousTime)/1000):0;
   previousTime=now;
   if(view||second)model.rotation.set(pitch,yaw,0);else model.rotation.set(pitch,yaw+.07*Math.sin(t*.65),.02);
   if(second){
    // Keep long arms, legs and tentacles inside their half of the turntable when it turns.
    const cy=Math.abs(Math.cos(yaw)),sy=Math.abs(Math.sin(yaw)),cp=Math.abs(Math.cos(pitch)),sp=Math.abs(Math.sin(pitch));
    const half=.55*Math.max((size.x*cy+size.z*sy)*2*h/Math.max(1,w),size.y*cp+(size.x*sy+size.z*cy)*sp);
    const k=Math.min(1,inverse/Math.max(.001,half));
    model.scale.setScalar(k);peer.scale.setScalar(k);
   }
   if(!view)g.userData.tick?.(t);
   if(second){peer.rotation.copy(model.rotation);if(!view)second.userData.tick?.(t);}
   display.render(scene,cam);req=requestAnimationFrame(draw);
  }
  req=requestAnimationFrame(draw);
  return {
   pause(){held=!held;return held;},
   pose(key){
    pitch=key==='top'?Math.PI/2:0;
    yaw=key==='front'?Math.PI/2:Math.PI;
   }
  };
 };
})();
