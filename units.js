// Game state, thresholds, saved photos and geography always use SI. Only format at the point of display.
(()=>{
'use strict';
const FOOT=.3048, MILE=1609.344;
const us=()=>window.Game?.state?.units==='us';
const formats=new Map();
function number(value,max=0,min=0){
  if(!Number.isFinite(value))return '—';
  const key=max*10+min;
  if(!formats.has(key))formats.set(key,new Intl.NumberFormat('en-US',{minimumFractionDigits:min,maximumFractionDigits:max}));
  return formats.get(key).format(Object.is(value,-0)?0:value);
}
function distance(m,places){
  const imperial=us(),large=imperial?MILE:1000;
  if(Math.abs(m)>=large)return number(m/large,places??(Math.abs(m)<100*large?1:0))+(imperial?' mi':' km');
  return number(imperial?m/FOOT:m,places??0)+(imperial?' ft':' m');
}
function depthValue(m,places=0,minimum=places){
  return number(us()?m/FOOT:m,places,minimum);
}
function depth(m,places=0,minimum=places){
  return depthValue(m,places,minimum)+(us()?' ft':' m');
}
function size(m){
  const n=us()?m/FOOT:m, v=Math.abs(n);
  return number(n,v<.1?4:v<1?3:v<10?2:v<100||!us()?1:0)+(us()?' ft':' m');
}
// Swimming speeds default to metres per second regardless of the distance units.
const hourly=()=>!!window.Game?.state?.speedHourly;
const speedUnit=()=>hourly()?(us()?'mph':'km/h'):'m/s';
const speedFactor=()=>hourly()?(us()?3600/MILE:3.6):1;
function speed(mps){
  return number(mps*speedFactor(),1)+' '+speedUnit();
}
// Static captions include compact Japanese quantities, ranges, and dimensions such as "12 × 15 × 12 m".
// A unit suffix is required. Keep SVG commands, identifiers, coordinates, years and already-converted values intact.
const amount=String.raw`(?:\d{1,3}(?:,\d{3})+|\d+)(?:\.\d+)?`;
const span=String.raw`(?:\s*(?:[–—−~〜～×x-]|to)\s*${amount}){0,3}`;
const suffix=String.raw`km\/h|m\/s|キロメートル|センチメートル|ミリメートル|メートル|kilo(?:metres?|meters?)|centi(?:metres?|meters?)|milli(?:metres?|meters?)|metres?|meters?|km|cm|mm|m`;
const measure=new RegExp(String.raw`(?<![A-Za-z0-9_.])(${amount}${span})\s*(${suffix})(?![A-Za-z0-9_²³/])`,'gu');
const token=new RegExp(amount,'g');
function text(s){
  if(typeof s!=='string'||(!us()&&!s.includes('m/s')&&!s.includes('km/h')))return s;
  return s.replace(measure,(whole,values,unit)=>{
    const moving=unit==='m/s'||unit==='km/h';
    if(moving?unit===speedUnit():!us())return whole;
    const km=/^(?:k|キロ)/.test(unit),cm=/^(?:c|センチ)/.test(unit),mm=/^(?:mm|milli|ミリ)/.test(unit);
    const output=moving?speedUnit():km?'mi':'ft';
    const factor=moving?speedFactor()/(unit==='m/s'?1:3.6):km?1000/MILE:(mm?.001:cm?.01:1)/FOOT;
    return values.replace(token,n=>{
      const v=Number(n.replace(/,/g,''))*factor;
      return number(v,moving?1:v>=100?0:v>=10?1:v>=1?2:v>=.1?3:4);
    })+' '+output;
  });
}
window.Units=Object.freeze({get us(){return us()},distance,depth,depthValue,size,speed,text});
})();

