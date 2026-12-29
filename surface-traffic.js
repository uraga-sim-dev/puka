// Departure snapshot adapted from Uraga Simulator's ais.js, observer-ais.js,
// vessel-kind.js, coastal-fleet.js and coastal-merchant.js (MIT).
(()=>{
'use strict';
const {ships,marks}=UragaFleet,rad=Math.PI/180;
const {boxes,berths}=SeaAreas,regions=Object.keys(boxes);
const catalog=Object.fromEntries(regions.map(k=>[k,marks[k]||SeaAreas.marks.filter(m=>m.region===k)]));
const inside=({lat,lon},[s,w,n,e])=>lat>=s&&lat<=n&&lon>=w&&lon<=e;
const regionAt=p=>regions.find(key=>inside(p,boxes[key]))||null;
const valid=(v,max)=>Number.isFinite(v)&&v>0&&v<=max;
const angle=v=>Number.isFinite(v)&&v>=0&&v<360?v:null;
const sites={...SeaAreas.sites,
 nakanose:{ja:'中ノ瀬航路',en:'Nakanose Channel',lat:35.37,lon:139.75,area:'uraga'},
 kin:{ja:'沖縄・金武中城港',en:'Kin-Nakagusuku, Okinawa',lat:26.22,lon:127.825,area:'reef'},
 kinNorth:{ja:'沖縄・金武湾',en:'Kin Bay, Okinawa',lat:26.39833,lon:127.915,area:'reef'},
 naha:{ja:'沖縄・那覇沖',en:'Off Naha, Okinawa',lat:26.22,lon:127.63,area:'reef'}
};
for(const [id,p] of Object.entries(sites))Nav.all.push({id,...p,depth:5});
function siteAt(p){
 const area=regionAt(p);
 if(area!=='uraga'&&area!=='okinawa')return area;
 if(area==='uraga')return p.lat>=35.34?'nakanose':'uraga';
 if(p.lon<127.52)return 'okinawa';
 if(p.lon<127.77)return 'naha';
 return p.lat>26.33?'kinNorth':'kin';
}

// AIS reports dimensions, not shaft or blade counts. Use a civilian template
// and retain the reported hull dimensions independently of the template.
function classify(p,id){
 const code=p.type,L=p.length;
 if(!Number.isInteger(code)||p.is_military||p.isMilitary||p.military||p.naval||p.warship||p.isWarship||p.jcg)return;
 if([p.ship_type,p.shipType,p.aisType,p.ais_type,p.vessel_type].some(c=>Number(c)===35))return;
 const subtype=[p.subtype,p.type_name,p.ship_type_name,p.vessel_type_name].join(' ');
 const identity=[subtype,p.operator,p.name,p.model,p.appearance].join(' ').normalize('NFKC');
 if(/\b(military|naval|navy|warship|patrol|coast[ -]?guard|cruiser|frigate|destroyer|battleship|submarine|aircraft carrier|USS|USNS|USCGC|JS|JCGS?)\b|海軍|軍艦|巡視|護衛艦|駆逐艦|潜水艦/i.test(identity))return;
 if(code===30)return 'fishing';
 if([31,32,52].includes(code))return 'tug';
 if([36,37].includes(code))return 'pleasure';
 if([33,50,53,54,59].includes(code))return 'utility';
 if(code>=60&&code<=69||code>=40&&code<=49){
  if(/jetfoil|hydrofoil|ジェットフォイル|水中翼/i.test(subtype))return 'jetfoil';
  if(L>=65&&L<=85&&/^(?:SHIRAHAMA\s*MARU|しらはま丸)[@ ]*$/i.test(p.name))return 'shirahama';
  if(L>=190)return 'ferry224';
  if(L>=112)return 'ferry144';
  if(L>=65&&L<=85)return 'ropax';
  return 'passenger';
 }
 if(code<70||code>89)return;
 const gas=/\b(?:LPG|LNG|gas)\b|ガス/i.test(subtype);
 const box=/container|コンテナ/i.test(subtype);
 const flag=String(p.flag??'').trim().toUpperCase();
 const japanese=/^43[12]\d{6}$/.test(String(id))&&(!flag||/^(JP|JPN|JAPAN|日本|日本国|🇯🇵)$/.test(flag));
 if(gas)return 'lng';
 if(/vehicle|car carrier|PCTC|PCC\b|自動車/i.test(subtype))return 'vehicleCarrier';
 if(japanese&&L>=60&&L<=85){
  if(code>=80)return 'oil499';
  if(box)return 'box499';
  if(/cement|limestone|セメント|石灰石/i.test(subtype))return 'cement499';
  return 'coastal499';
 }
 if(code>=80)return L>=285?'vlcc':japanese&&L<160?'jpTanker':'tanker';
 if(/bulk|ばら積|バラ積/i.test(subtype))return L>=250?'cape290':'bulk190';
 if(box||L>=200&&!/general cargo/i.test(subtype))return L>=330?'container364':japanese&&L<200?'jpFeeder':'container';
 if(japanese&&L<=155)return /grab|グラブ/i.test(subtype)?'jpGrab':'jpCoaster';
 return 'generalCargo';
}
function shipAt(point,model,p){
 const base=ships[model],length=valid(p.length,450)?p.length:base.length;
 const scale=length/base.length;
 const beam=valid(p.beam,90)&&p.beam<length? p.beam:base.beam*scale;
 const draft=valid(p.draught,25)&&p.draught<beam? p.draught:base.draft*beam/base.beam;
 const heading=(angle(p.heading)??angle(p.cog)??0)*rad;
 // Position reports refer to the antenna. Transform its centre offset in
 // the vessel's frame only when the reported dimensions are consistent.
 const offset=(a,b,total)=>valid(a,total)&&valid(b,total)&&Math.abs(a+b-total)<1?(a-b)/2:0;
 const forward=offset(p.to_bow,p.to_stern,length);
 const starboard=offset(p.to_starboard,p.to_port,beam);
 const centre=Nav.step(point,heading+Math.atan2(starboard,forward),Math.hypot(forward,starboard));
 return {...centre,model,heading,length,beam,draft,spacing:(base.spacing||0)*beam/base.beam,
  moving:valid(p.sog,102.2)&&p.sog>=.6&&![1,5,6].includes(p.nav_status),type:'ship'};
}
function aidAt(point,p){
 const name=String(p.name||'').toUpperCase().replace(/[@ ]+$/,'');
 // Message 21 can designate a purely virtual mark. No chain or pile exists.
 if(p.virtual||p.virtual_aid||p.virtual_aton||p.virtual_aid_flag||/^(V\s*\/|VIRTUAL\b)/.test(name))return;
 const code=p.type;
 if(!Number.isInteger(code)||code<9||code>31||[15,16,17,18,31].includes(code))return;
 const type=code>=19?'buoy':'beacon';
 const color=code===29?'striped':[13,23,25].includes(code)?'green':[14,24,26].includes(code)?'red':'yellow';
 return {...point,type,color,ais:name,ja:type==='buoy'?'ブイ':'固定灯標',en:type==='buoy'?'Buoy':'Fixed beacon'};
}
function chart(){
 return Object.fromEntries(Object.entries(catalog).map(([key,rows])=>[key,rows.map(m=>({...m}))]));
}
function parse(data,now){
 if(data?.type!=='FeatureCollection'||!Array.isArray(data.features))throw Error('Invalid AIS data');
 const latest=new Map();
 for(const f of data.features){
  const p=f?.properties,g=f?.geometry;
  if(f?.type!=='Feature'||!['aton','vessel'].includes(p?.kind)||g?.type!=='Point'||!Array.isArray(g.coordinates))continue;
  const [lon,lat]=g.coordinates,id=f.id??p.mmsi,seen=Date.parse(p.position_at||p.seen);
  const region=regionAt({lon,lat});
  if(!region||lat < -90||lat>90||lon < -180||lon>180||!Number.isFinite(lon)||!Number.isFinite(lat)||!Number.isInteger(id)||!valid(id,999999999))continue;
  if(!Number.isFinite(seen)||seen<now-1800000||seen>now+60000||seen<=(latest.get(id)?.seen??0))continue;
  if(!/^(aishub|udp|station)(:|$)/i.test(p.source))continue;
  latest.set(id,{p,seen,region,point:{lon,lat}});
 }
 const items=chart();
 for(const [id,{p,seen,region,point}] of latest){
  const list=items[region];
  if(p.kind==='vessel'){
   const model=classify(p,id);
   if(model){
    const ship=shipAt(point,model,p);
    if(regionAt(ship)===region)list.push({...ship,seen,antenna:point});
   }
  }else{
   const mark=aidAt(point,p);
   if(!mark)continue;
   const existing=list.find(m=>m.type===mark.type&&
     !m.wave&&((m.ais&&m.ais===mark.ais&&Nav.dist(m,point)<500)||Nav.dist(m,point)<100));
   if(existing)Object.assign(existing,point,{seen});
   else list.push({...mark,seen});
  }
 }
 return items;
}

let items=chart(),request,status='idle',retryAfter=0;
const starts=[];
async function depart(enabled=true){
 request?.abort();
 const controller=new AbortController();
 request=controller;
 items=chart();
 for(const key in samples)delete samples[key];
 if(!enabled){status='local';window.Game?.ui.trafficReady?.();return}
 const now=Date.now();
 while(starts.length&&starts[0]<=now-61000)starts.shift();
 if(starts.length>=20||now<retryAfter){status='offline';return}
 starts.push(now);
 status='loading';
 const timer=setTimeout(()=>controller.abort(),14000);
 try{
  const bounds=Object.values(boxes).map(b=>'bbox='+b.join(',')).join('&');
  const url='https://ais.openwaters.io/v1/vessels?'+bounds+'&kind=vessel,aton&max_age=30m&max_age_moving=30m';
  const res=await fetch(url,{signal:controller.signal,credentials:'omit',redirect:'error',referrerPolicy:'no-referrer',cache:'no-store'});
  if(res.status===429)retryAfter=Date.now()+1000*(Number(res.headers.get('Retry-After'))||61);
  if(!res.ok)throw Error('AIS '+res.status);
  const data=await res.json();
  if(controller!==request)return;
  items=parse(data,Date.now());
  status='ready';
 }catch{
  if(controller===request)status='offline';
 }finally{
  clearTimeout(timer);
  if(controller===request)window.Game?.ui.trafficReady?.();
 }
}
function sample(region,model){
 // A fixed model berth, independent of the float. No simulated targets move
 // towards the viewer and no sample is labelled as an AIS report.
 const centre=Nav.step(berths[region],Math.PI/2,ships[model].length*.41);
 return {...shipAt(Nav.step(centre,0,45),model,{heading:90,sog:3}),sample:true};
}
const samples={};
function inArea(region){
 const list=items[region];
 if(!list)return [];
 if(samples[region])return [...list,samples[region]];
 if(status==='loading'||list.some(m=>m.type==='ship'))return list;
 return [...list,defaults[region]];
}
const defaults=Object.fromEntries(regions.map(id=>[id,sample(id,id==='uraga'?'coastal499':id==='okinawa'?'ropax':'passenger')]));
function choose(region,entry){
 if(entry.type==='ship'&&entry.sample)samples[region]=entry;
 else delete samples[region];
}
function position(entry,part){
 const {heading:h=0,draft:D,length:L,beam:B}=entry;
 const bow=part==='bow',anchor=part==='anchor';
 let x=0,z=0,depth=anchor?Math.max(1.5,Nav.water(entry).bottom-1.88):4.1;
 let heading=-.3,range=2.3,tilt=anchor?-.38:.42;
 if(anchor&&entry.type==='buoy')x=Math.min(2.7,Nav.water(entry).bottom*.108);
 if(entry.wave&&!anchor){depth=2.5;tilt=.42;range=1.75}
 if(entry.type==='ship'){
  const spec=ships[entry.model];
  const stern=spec.drive==='outboard'?-.53:spec.drive==='azimuth'?-.37:-.42;
  x=bow?L*(.5-(spec.thrusters[0]??.045)):stern*L;
  z=bow?B*.32:entry.spacing*.5;
  range=Math.max(1.6,D*(bow?1.58:.8));
  heading=h-(bow?1.94:spec.drive==='crp'?1.04:.92);
  depth=D*(bow?1.22:1.08)+1.6;
  tilt=bow?.44:.47;
  // Sight along the tunnel axis from outside the beam, not from below the keel.
  if(bow&&spec.thrusters.length){
    heading=h-Math.PI/2;tilt=.062;range=.23*B+1;
    depth=Math.max(1.3,.49*D+.384);
  }
 }
 const focus=Nav.step(entry,h+Math.atan2(z,x),Math.hypot(x,z));
 const loc=Nav.step(focus,heading+Math.PI,range);
 return {...loc,site:siteAt(entry),depth,tilt,heading,focus:'',x:0,z:0};
}
function inspection(region,entry,part){
 const dest=position(entry,part);
 if(entry.type!=='ship'&&!(Nav.water(entry).bottom>=2.9&&Nav.water(entry).bottom<=300))return null;
 if(entry.type==='ship'&&entry.seen){
  // Coarse shoreline grids can put a berthed ship on land. Keep the report
  // in place and visit a clearly labelled example at the model berth.
  const bottom=Nav.water(dest,Nav.byId(dest.site)).bottom;
  if(bottom<dest.depth+1.25||Nav.water(entry).bottom<entry.draft||regionAt(dest)!==region){
   const visible=sample(region,entry.model);
   return {dest:position(visible,part),visible};
  }
 }
 return {dest,visible:entry};
}
window.SurfaceTraffic={regions,catalog,depart,parse,regionAt,inArea,sample,choose,position,inspection,get status(){return status}};
})();
