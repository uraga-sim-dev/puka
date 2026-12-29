// Two local, north-up azimuthal equidistant maps. Both use the exact same
// projections, light, colours, contours, and sampling locations.
(() => {
'use strict';
const W=705, H=449, MID_X=(W-1)/2, MID_Y=(H-1)/2, EXTENT=16000;
const STEP=EXTENT/(W-1), clamp=x=>Math.max(0,Math.min(1,x));
const sea=[[182,245,226],[68,214,210],[14,173,194],[12,135,179],
           [12,100,157],[18,76,139],[22,53,107],[17,36,80]];
const tint=sea.map(c=>'rgb('+c.join(',')+')').join(',');
const ramp=new Uint8Array(1024*3);
for(let i=0;i<1024;i++){
  const x=i*(sea.length-1)/1023, j=Math.min(sea.length-2,x|0);
  for(let k=0;k<3;k++)ramp[i*3+k]=Math.round(sea[j][k]+(x-j)*(sea[j+1][k]-sea[j][k]));
}

function sample(loc){
  const grids=[new Float32Array(W*H),new Float32Array(W*H)];
  const old=Terrain.base.elevation, updated=Geo.elevation;
  let lo=Infinity, hi=-Infinity;
  for(let y=0,i=0;y<H;y++)for(let x=0;x<W;x++,i++){
    const dx=x-MID_X, dy=MID_Y-y;
    const p=Nav.step(loc,Math.atan2(dx,dy),Math.sqrt(dx*dx+dy*dy)*STEP);
    const a=grids[0][i]=old(p.lat,p.lon), b=grids[1][i]=updated(p.lat,p.lon);
    if(a<0){lo=Math.min(lo,-a);hi=Math.max(hi,-a)}
    if(b<0){lo=Math.min(lo,-b);hi=Math.max(hi,-b)}
  }
  // A local range keeps deep-water relief legible even 10 km below sea level.
  // Always include the entire depth range visible in both panels.
  if(!isFinite(lo)){lo=0;hi=10}
  const span=Math.max(5,hi-lo);
  const raw=span/5, power=10**Math.floor(Math.log10(raw));
  const major=[1,1.5,2,2.5,3,4,5,6,8,10].find(v=>v*power>=raw)*power;
  const low=Math.max(0, Math.floor(lo/major)*major);
  const count=Math.max(4, Math.ceil((hi-low)/major));
  return {grids,low,major,count,span:count*major,interval:major/4};
}

function paint(canvas,z,bounds){
  canvas.width=W; canvas.height=H;
  const ctx=canvas.getContext('2d'), image=ctx.createImageData(W,H), rgba=image.data;
  const {low,span,interval}=bounds;
  for(let y=0,i=0;y<H;y++)for(let x=0;x<W;x++,i++){
    const h=z[i], land=h>=0;
    const l=z[x===0?i:i-1],r=z[x===W-1?i:i+1],u=z[y===0?i:i-W],d=z[y===H-1?i:i+W];
    const gx=(r-l)*.5,gy=(d-u)*.5;
    const steep=Math.sqrt(gx*gx+gy*gy), gain=(land?3.1:7.6)/STEP;
    // North-west light, sloping relief and a restrained curvature term.
    const dot=(1+gain*(gx*.53+gy*.69))/Math.sqrt(1+(gain*steep)**2);
    const curvature=clamp(.5+(4*h-l-r-u-d)*.042)-.5;
    const light=Math.max(.63,Math.min(1.31,1+(dot-1)*(land?.18:.32)+curvature*.12));
    let red, green, blue;
    if(land){
      const v=clamp(h/250);
      red=236-57*v; green=225-28*v; blue=188-24*v;
    }else{
      const j=3*Math.round(clamp((-h-low)/span)*1023);
      // Distance to the nearest isobath in pixels. Suppress unresolved bands
      // on steep slopes rather than introducing stripes or moiré.
      const t=-h/interval,n=Math.round(t),big=n%4===0;
      const dist=Math.abs(t-n)*interval/Math.max(.0001,steep);
      const alpha=n>0?clamp((big?1.43:.96)-dist)*clamp(1.6-steep/interval*(big?1.4:3))*(big?.35:.2):0;
      red=ramp[j]*(1-alpha)+alpha*4;
      green=ramp[j+1]*(1-alpha)+alpha*36;
      blue=ramp[j+2]*(1-alpha)+alpha*59;
      const shore=clamp(1.25+h/Math.max(.01,steep))*.84;
      red+=(248-red)*shore;green+=(255-green)*shore;blue+=(232-blue)*shore;
    }
    const p=4*i;
    rgba[p]=red*light; rgba[p+1]=green*light; rgba[p+2]=blue*light; rgba[p+3]=255;
  }
  ctx.putImageData(image,0,0);
}

function draw(container,loc,english=false){
  const tr=(a,b)=>english?b:a;
  const center={lat:loc.lat,lon:loc.lon};
  const polar=Math.abs(center.lat)>89.999999;
  const up=polar?Nav.step(center,0,1000).lon:0;
  const orient=polar?Math.round(Math.abs(up))+'°'+(up<0?'W':'E'):'N';
  const bounds=sample(center);
  const keyDistance=Units.us?1609.344:2000, width=Units.distance(EXTENT,2);
  const interval=Units.depth(bounds.interval,Units.us&&bounds.interval>=1?1:3,0);
  const root=document.createElement('div');
  root.className='sv-chart';
  const labels=Array.from({length:bounds.count+1},(_,i)=>
    '<span style="left:'+(i*100/bounds.count)+'%">'+Units.depthValue(bounds.low+i*bounds.major,bounds.major<10?2:0,0)+'</span>').join('');
  const half=n=>'<section class="sv-half">'+
    '<div class="sv-meta"><div class="sv-dataset"><b>'+ (n?tr('更新後','After'):tr('更新前','Before'))+
    '</b><span class="sv-origin"></span></div><div class="sv-reading"></div></div>'+
    '<div class="sv-map" tabindex="0" role="img" aria-label="'+
    (n?tr('更新後の地形','Updated relief'):tr('更新前の地形','Previous relief'))+'">'+
    '<canvas></canvas><div class="sv-grid"></div>'+
    '<div class="sv-north"><b>'+orient+'</b><svg viewBox="0 0 20 27" aria-hidden="true">'+
    '<path d="M10 1 19 25 10 20 1 25Z" fill="#fff"/><path d="M10 1V20L19 25Z" fill="#83e3ed"/></svg></div>'+
    '<div class="sv-mark"></div><div class="sv-pointer" hidden></div>'+
    '<div class="sv-distance"><i style="width:'+100*keyDistance/EXTENT+'%"></i><span>'+Units.distance(keyDistance)+'</span></div></div></section>';
  root.innerHTML='<div class="sv-pair">'+half(0)+half(1)+'</div>'+
    '<div class="sv-key"><div class="sv-measure">'+tr('水深','Depth')+(Units.us?' (ft)':' (m)')+'</div>'+
    '<div class="sv-colors"><div style="background:linear-gradient(to right,'+tint+')"></div>'+labels+'</div>'+
    '<div class="sv-land"><i></i>'+tr('陸地','Land')+'</div></div>'+
    '<div class="sv-base"><span class="sv-position"></span><span>'+
      tr('等深線 '+interval+' ごと','Contours every '+interval)+
      '　·　'+tr('横幅 '+width,width+' across')+'</span></div>'+
    '<div class="sv-note">'+tr('同じ範囲・配色・陰影で比較しています。水深は推定値です。航海には使えません。',
      'Both maps use the same extent, colours and shading. Depths are estimates. Not for navigation.')+'</div>';
  const panels=[...root.querySelectorAll('.sv-half')].map((el,k)=>{
    paint(el.querySelector('canvas'),bounds.grids[k],bounds);
    return {map:el.querySelector('.sv-map'),marker:el.querySelector('.sv-pointer'),
      reading:el.querySelector('.sv-reading'),source:el.querySelector('.sv-origin')};
  });
  const info=root.querySelector('.sv-position');
  let px=.5,py=.5;
  function probe(x=.5,y=.5,active=false){
    px=clamp(x); py=clamp(y);
    const dx=(px-.5)*EXTENT, dy=(.5-py)*(H-1)*STEP;
    const p=active?Nav.step(center,Math.atan2(dx,dy),Math.hypot(dx,dy)):center;
    const data=Terrain.point(p.lat,p.lon);
    info.textContent=(active?tr('指した地点','Cursor'):tr('中心','Centre'))+'　'+Nav.coords(p,4);
    panels.forEach((view,k)=>{
      const z=k?data.z:Terrain.base.elevation(p.lat,p.lon);
      const label=k?data.source:'GEBCO 2025';
      const raw=k?data.spacing:Terrain.base.resolution(p.lat,p.lon);
      const spacing=Units.text(english?String(raw).replace('約','≈'):raw);
      const provider=label==='GtTM'?'NIED GtTM':label;
      view.source.textContent=provider+'　'+spacing;
      view.source.title=provider+' '+spacing+(k&&data.blended?tr('（接続域）',' (blended)'):'');
      view.reading.textContent=(z>0?tr('標高 ','Land +'):tr('水深 ','Depth '))+Units.depth(Math.abs(z),1);
      view.marker.hidden=!active;
      view.marker.style.left=px*100+'%';view.marker.style.top=py*100+'%';
    });
  }
  panels.forEach(({map})=>{
    function pointer(e){
      const r=map.getBoundingClientRect();
      probe((e.clientX-r.left)/r.width,(e.clientY-r.top)/r.height,true);
    }
    map.onpointermove=map.onpointerdown=pointer;
    map.onpointerleave=map.onblur=()=>probe();
    map.onkeydown=e=>{
      const v={ArrowRight:[1,0],ArrowLeft:[-1,0],ArrowUp:[0,-1],ArrowDown:[0,1]}[e.key];
      if(e.key==='Home'){e.preventDefault();probe();return}
      if(!v)return;
      e.preventDefault();e.stopPropagation();
      const step=e.shiftKey?16:4;
      probe(px+v[0]*step/(W-1),py+v[1]*step/(H-1),true);
    };
  });
  probe();
  container.replaceChildren(root);
  return root;
}
window.Survey=Object.freeze({draw});
})();
