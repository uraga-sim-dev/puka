// Turntable for the open field guide. A single transparent WebGL canvas is reused.
(()=>{
 const T=THREE;
 let display,last=null;
 window.inspectCreature=(host,p,other=null,initialView='side')=>{
  if(!display){
   display=new T.WebGLRenderer({alpha:true,antialias:true});
   display.setPixelRatio(Math.min(devicePixelRatio,1.8));display.setClearColor(0,0);
  }
  if(last)last();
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
