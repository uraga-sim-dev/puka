// Long distance travel is selected on the globe. No distant overlays in open water.
(()=>{
function dissolve(g){
 // Keep the final complete frame over the first close one. No camera shake or blur.
 g.renderer.render(g.scene,g.camera);
 const source=g.renderer.domElement,c=document.createElement('canvas');
 c.width=source.width;c.height=source.height;
 c.getContext('2d').drawImage(source,0,0);
 c.className='landingFrame';source.after(c);
 const a=c.animate([{opacity:1},{opacity:0}],{duration:720,easing:'ease-in-out'});
 a.onfinish=a.oncancel=()=>c.remove();
}
window.Beacons={dissolve};
})();
