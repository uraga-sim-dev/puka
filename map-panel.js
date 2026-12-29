// Layer state is local to the map. Regional symbols are deliberately not cable routes.
window.openMarineMap=({initial,simple,open,t,txt,nm,I,btn,circle,row,searchBox,selectPoint,guide,travel,say})=>{
 const $=id=>document.getElementById(id);
 const landmarks=new Map((Nav.landmarks||[]).map(p=>[p.id,p]));
 const union=sites=>[...new Map([...sites,...landmarks.values()].map(p=>[p.id,p])).values()];
 const all=union(SeaAtlas.all), searchable=union(Nav.all);
 const kinds={...SeaAtlas.kinds,life:['大きな生き物','Large animals','#94ffc2','M3 11Q5 14 7 13C10 7 18 6 22 11Q22 18 14 18Q8 18 6 15Q4 16 2 15ZM17 11h.2M11 6q0-4-3-3M12 6q0-4 3-3M13 15l-3 4']};
 const type=p=>p.life?'life':p.id==='rise'?'vent':SeaAtlas.type(p);
 const icon=k=>k!=='life'?SeaAtlas.icon(k):'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="'+kinds.life[3]+'"/></svg>';
 const group=p=>p.life&&lifeView()?(p.sample?t('魚の標本','Fish specimen'):t('生き物','Animal')):kinds[type(p)][Game.state.lang], allKinds=Object.keys(kinds);
 const searchKey=s=>s.normalize('NFKC').toLowerCase().replace(/[ァ-ヶ]/g,c=>String.fromCharCode(c.charCodeAt(0)-96));
 const readings=new Map(searchable.map(p=>[p.id,window.Reading?.kana(p.ja)||'']));
 let map,picked=initial,visible=[],explicit=false,focus='';
 const lang=Game.state.lang, W=WreckIndex;
 const areas={
  savo:['ガダルカナル','Guadalcanal','hiei',-9.14,159.76,6],
  yamato:['大和','Yamato','yamato',29.86,128.6,4],
  med:['地中海','Mediterranean','med-roma',38.1,16,3],
  eur:['ヨーロッパ','Europe','atl-unity',54.8,6.7,3]
 };
 const visitKinds=new Set(Array.from(landmarks.values(),type));
 const key=type(initial),active=new Set(key==='sea'?visitKinds:[key]);
 let section=key==='wreck'?1:key==='inland'?2:key==='life'?4:key==='sea'?5:3;
 const badge=k=>'<i style="--pin:'+kinds[k][2]+'">'+icon(k)+'</i>';
 const era=p=>p.natural?'nature':typeof p.year==='number'?(p.year<1900?'early':p.year<1950?'war':p.year<2000?'post':'now'):p.yearLabel?'early':'unknown';
 const quantity=p=>p.story||p.life?p.depth:AreaDepth[p.id];
 const depth=p=>{const v=quantity(p);return !(v>0)?'unknown':v<=50?'shallow':v<=200?'shelf':v<=1000?'slope':'deep'};
 const options=a=>a.map(([k,s])=>'<option value="'+k+'">'+s+'</option>').join('');
 const years=[['',t('すべての時代','All periods')],['early',t('1900年より前','Before 1900')],['war','1900 – 1949'],['post','1950 – 1999'],['now',t('2000年以降','Since 2000')],['nature',t('自然の地形・現象','Natural features')],['unknown',t('年代なし','Undated')]];
 const depthRange=(a,b)=>Units.depthValue(a)+' – '+Units.depth(b);
 const depths=[['',t('すべての深さ','All depths')],['shallow',depthRange(0,50)],['shelf',depthRange(50,200)],['slope',depthRange(200,1000)],['deep',t(Units.depth(1000)+' より深い','Below '+Units.depth(1000))],['unknown',t('不明','Unknown')]];
 const chooseType=options([['',t('種類を選ぶ','Filter by type')],...allKinds.map(k=>[k,kinds[k][Game.state.lang]])]);
 const shipOptions=(type,dict,label)=>options([['',label],...Object.keys(dict).filter(k=>HistorySea.list.some(p=>p[type]===k)).map(k=>[k,dict[k][lang]])]);
 const extra='<div id="mapModes">'+btn('globeMode',t('地球儀','Globe'),'globe','on')+btn('flatMode',t('地図','Map'),'flat','')+btn('sky',t('星図','Stars'),'star','')+'</div>'+(Game.state.back?circle('return','back',t('前に戻る','Return')):'')+circle('random','dice',t('おまかせ','Random'));
 open('map',t('海の地図','Ocean atlas'),'globe',
 '<aside class="side" id="chartsSide">'+searchBox(t('いきもの・うみ・ふね・しせつをさがす','Search animals, seas, ships and sites'))+
 '<div class="chips" id="tabs"></div>'+
 '<div id="typeLine"><select aria-label="'+t('種類','Type')+'" id="mapKind">'+chooseType+'</select>'+btn('layers',t('レイヤー','Layers'),'layers','layerBtn')+'</div>'+
 '<div id="wreckFilters" hidden><select id="wreckCountry" aria-label="'+t('船の所属国','Ship affiliation')+'">'+shipOptions('country',W.country,t('すべての国','All affiliations'))+'</select><select id="wreckClass" aria-label="'+t('船種','Vessel type')+'">'+shipOptions('ship',W.ship,t('すべての船種','All vessels'))+'</select></div>'+
 '<div id="filters"><select aria-label="'+t('時代','Period')+'" id="mapYear">'+options(years)+'</select><select aria-label="'+t('深さ','Depth')+'" id="mapDepth">'+options(depths)+'</select></div>'+
 '<div id="wreckRegions" hidden></div>'+
 '<div id="mapCount"></div><div class="list" id="rows"></div></aside>'+
 '<section id="globeArea"><canvas id="planet" aria-label="'+t('海の地図・海をタップですぐ行く','Ocean map · Tap water to travel')+'"></canvas>'+
 '<div id="tapHint"><span>'+t('海をタップで すぐ行く','Tap water to travel')+'</span>'+btn('togglePins',t('印をかくす','Hide pins'),'pin','pill')+'</div>'+
 '<div id="zoom">'+circle('plus','plus',t('拡大','Zoom in'))+circle('minus','minus',t('縮小','Zoom out'))+circle('me','compass',t('現在地','Location'))+'</div>'+
 '<div id="mapKey"></div><div id="northTick">N <b>↑</b></div>'+
 '<div id="layerTray" hidden></div><div id="clusterTray" hidden></div><div id="goBox"></div></section>',extra);
 const set=new Set(all.map(x=>x.id));
 let view=simple?'start':'full',animalPins,pinsHidden=false;
 const lifeView=()=>view==='animals'||view==='samples';
 function animals(){
  if(!animalPins){
   const pins=new Map([...landmarks.values()].filter(p=>p.life).map(p=>[p.life,p]));
   animalPins=Fauna.list.map(f=>{
    if(pins.has(f.id))return {...pins.get(f.id),latin:f.latin};
    const h=Nav.home(f);if(!h)return null;
    return {id:'life_'+f.id,life:f.id,latin:f.latin,sample:f.sample,kind:'life',ja:f.ja,en:f.en,note:f.note,habitat:h.id,area:h.area,
     lat:h.lat,lon:h.lon,depth:Math.max(1.3,f.depth??Math.min(f.max,Math.max(f.min,h.depth??10)))};
   }).filter(Boolean);
   for(const x of animalPins)set.add(x.id);
  }
  return animalPins.filter(x=>!!x.sample===(view==='samples'));
 }
 const side=$('chartsSide');
 const shortcut=(id,icon,ja,en)=>btn('browse:'+id,'<span>'+t(ja,en)+'</span>'+I('next'),icon,'quickChoice');
 side.insertAdjacentHTML('afterbegin','<div id="mapWelcome"><strong>'+t('何を見たい？','What would you like to see?')+'</strong>'+
    shortcut('animals','fish','生き物を探す','Find animals')+shortcut('ships','anchor','沈船を探す','Find wrecks')+
    shortcut('wonders','wave','海のふしぎを探す','Ocean wonders')+
    btn('browse:full',t('くわしく探す','All filters'),'layers','moreMap')+'</div>'+
    '<div id="mapPath">'+btn('browse:start',t('戻る','Back'),'back','')+'<b></b>'+btn('browse:full',t('くわしく','Filters'),'layers','')+'</div>');
 function layout(){
   side.dataset.view=view;
   const label={animals:t('生き物','Animals'),samples:t('魚の標本','Fish specimens'),ships:t('沈船','Wrecks'),wonders:t('海のふしぎ','Wonders')};
   $('mapPath').innerHTML=btn('browse:start',t('戻る','Back'),'back','')+'<b>'+(label[view]||'')+'</b>'+
    (lifeView()?btn(view==='animals'?'browse:samples':'browse:animals',view==='animals'?t('魚の標本','Specimens'):t('生き物','Animals'),'','alternateGuide'):btn('browse:full',t('くわしく','Filters'),'layers',''));
   $('find').placeholder=label[view]?t('なまえをいれてね','Search by name'):t('いきもの・うみ・ふね・しせつをさがす','Search animals, seas, ships and sites');
 }
 layout();
 const habitat=p=>p.habitat?nm(Nav.byId(p.habitat)):t('生息海域の例','Example habitat');
 const detail=(p,ships=false)=>p.life?(p.sample?t('標本 · ','Specimen · '):'')+habitat(p)+' · '+Units.depth(p.depth,1,0):
   p.story&&ships?W.country[p.country][lang]+' · '+txt(p.yearLabel)+' · '+Units.depth(p.depth,1,0):
   p.feature||p.story?txt(p.region):p.sea!=null?txt(Atlas.seas[p.sea]):group(p);
 function reset(){focus='';for(const id of ['find','mapKind','mapYear','mapDepth','wreckCountry','wreckClass'])$(id).value='';}
 function lists(){
  $('clusterTray').hidden=true;
  const onlyShips=active.size===1&&active.has('wreck'), onlyAnimals=active.size===1&&active.has('life');
  $('globeArea').classList.toggle('shipsOnly',onlyShips);
  $('wreckFilters').hidden=$('wreckRegions').hidden=!onlyShips;
  if(!onlyShips){focus='';$('wreckCountry').value=$('wreckClass').value=''}
  if(onlyShips)$('wreckRegions').innerHTML=Object.entries(areas).map(([k,v])=>btn('area:'+k,v[lang],'',focus===k?'on':'')).join('');
  const country=$('wreckCountry').value,ship=$('wreckClass').value;
  const find=searchKey($('find').value.trim()),kind=$('mapKind').value,year=$('mapYear').value,band=$('mapDepth').value;
  const tabs=[t('海','Seas'),t('沈船','Wrecks'),t('川と湖','Inland'),t('設備・自然','Sites & nature'),t('大きな生き物','Large animals'),t('見学場所','Highlights')];
  $('tabs').innerHTML=[5,0,2,1,3,4].map(i=>btn('tab:'+i,tabs[i],'',section===i&&!(find&&i===5)?'on':'')).join('');
  const quick=lifeView()||view==='wonders'||view==='ships';
  const pool=lifeView()?animals():view==='wonders'?SeaAtlas.wonders:view==='ships'?HistorySea.list:find&&!explicit&&!onlyShips?searchable:all;
  visible=pool.filter(p=>{
   if(!quick&&(!find||explicit||onlyShips)&&!active.has(type(p))||kind&&kind!==type(p)||year&&year!==era(p)||band&&band!==depth(p)||country&&p.country!==country||ship&&p.ship!==ship)return false;
   return !find||searchKey([p.ja,p.en,p.latin,readings.get(p.id)||Reading.kana(p.ja),p.life&&habitat(p),...(p.spec||[]),...(p.linkInfo?.coasts||[]),...(p.wonder?p.note||[]:[]),p.areaJa,p.areaEn,...(p.region||[]),...W.terms(p),...(p.sea!=null?Atlas.seas[p.sea]:[]),...kinds[type(p)].slice(0,2),p.id==='yamato'?'大和 東シナ海':null].filter(Boolean).join(' ')).includes(find);
  });
  if(!focus&&onlyShips)visible.sort((a,b)=>Nav.dist(a,Game.loc)-Nav.dist(b,Game.loc));
  if(focus){
   const ref=Nav.byId(areas[focus][2]);
   visible.sort((a,b)=>Nav.dist(a,ref)-Nav.dist(b,ref));
  }
  const nearby=!quick&&section===5&&!find;
  if(nearby)visible=visible.filter(p=>landmarks.has(p.id)).sort((a,b)=>Nav.dist(a,Game.loc)-Nav.dist(b,Game.loc));
  $('mapCount').innerHTML='<strong>'+visible.length+(onlyShips?t(' 隻',' ships'):onlyAnimals?t(' 件',visible.length===1?' entry':' entries'):t(' 件',' sites'))+'</strong><span>'+(onlyShips?(focus?t('選んだ船に近い順','By distance from preset'):t('国は船の主な所属先','Ship affiliation')):onlyAnimals&&lifeView()?(view==='samples'?t('魚の標本','Fish specimens'):t('生き物','Wildlife')):onlyAnimals?t('印は見学できる場所','Viewing spots'):nearby?t('今いる場所に近い順','Closest first'):view==='wonders'?t('深さは見学の目安','Approximate viewing depth'):t('設備の深さは海域の目安','Site depth = regional estimate'))+'</span>';
  $('rows').innerHTML=visible.map(p=>'<button data-a="marker:'+p.id+'" class="mapResult '+(picked?.id===p.id?'active':'')+'">'+badge(type(p))+
  '<span>'+nm(p)+'<small>'+detail(p,onlyShips)+'</small></span>'+I('next')+'</button>').join('')||
  '<div class="emptyMap">'+t('条件に合う場所がありません。','No places match.')+'</div>';
  $('rows').scrollTop=0;
  const legend=Array.from(new Set(visible.map(type)));
  $('mapKey').innerHTML=!legend.length?'':legend.length>3?
   '<span><b>3</b>'+t('数字を選んで拡大','Select a number to zoom')+'</span>':
   legend.map(k=>'<span>'+badge(k)+(lifeView()&&k==='life'?(view==='samples'?t('魚の標本','Fish specimens'):t('生き物','Life')):kinds[k][lang])+(onlyShips?t('　数字は隻数',' · Ship counts'):onlyAnimals?t('　数字は件数',' · Entry counts'):'')+'</span>').join('');
 }
 function selected(p){
  if(picked!==p)$('clusterTray').hidden=true;
  picked=p;selectPoint(p);
  const sel=$('rows').querySelector('.active');sel?.classList.remove('active');
  if(p?.id)$('rows').querySelector('[data-a="marker:'+p.id+'"]')?.classList.add('active');
  if(!p||p.empty){
    $('goBox').innerHTML='<div class="emptyMap">'+t('海をタップすると、そこへ行けるよ。','Tap the water to go there.')+'</div>';return;
  }
  const kind=type(p), water=Nav.water(p,p), q=quantity(p)??water.bottom;
  const date=p.yearLabel?txt(p.yearLabel):p.year?p.year+t('年',''):'';
  const desc=p.story?(p.service?txt(p.service)+'<br>':'')+txt(p.region)+'　·　'+W.length(p,lang)+'<br>'+W.stance(p,lang):p.note?Units.text(txt(p.note))+(p.spec?'<br>'+Units.text(txt(p.spec)):''):'';
  const meta=p.checking?t('地形を確認中…','Loading…'):p.land?t('水域を選んでね','Choose water'):
   p.life?habitat(p)+t('（生息海域の例）・見学の水深 ',' (example habitat) · Viewing depth ')+Units.depth(q,1,0):p.id==='atlantis'?t('伝説・架空の場所','Imaginary location'):p.story?W.position(p,lang)+' · '+W.model(p,lang)+t('　文献水深 約',' · Depth ≈ ')+Units.depth(q,1,0):
   (p.feature?t(p.linkInfo?'公開ルートは概略・海域の代表点　':'広域の代表点・位置は概略　',p.linkInfo?'Approximate route · Regional marker · ':'Approximate area · '):Nav.coords(p,3)+'　')+(water.kind==='inland'?t('設定水深 ','Simulated depth '):t('推定水深 ','Est. depth '))+Units.depth(q,1,0);
  const approach=!Game.site?.story&&landmarks.has(p.id)&&!p.checking&&!p.land&&p.land===undefined;
  const distant=approach&&Nav.dist(Game.loc,p)>10000;
  const approachButton=approach?btn('approach:'+p.id,t('泳いで近づく','Swim closer'),'compass',distant?'approachMap far':'approachMap'):'';
  const guideButton=set.has(p.id)?btn('record:'+(p.life||p.id),t('図鑑で読む','Read guide'),'book','guideLink'):'';
  $('goBox').innerHTML='<div><div class="infoTag">'+badge(kind)+(p.story?W.tag(p,lang):group(p))+(date?'　·　'+date:'')+'</div><strong>'+nm(p)+'</strong>'+
  (desc?'<p>'+desc+'</p>':'')+'<small>'+meta+'</small></div><aside>'+
  (p.num?circle('setGoal','flag',t('目的地にする','Set goal')):'')+(p.land||p.checking?'':btn('go',t('すぐ行く','Go now'),'play','primary'))+
  (distant?guideButton+approachButton:approachButton+guideButton)+'</aside>';
 }
 function redraw(){
  lists();
  if(!visible.some(p=>p.id===picked?.id)){
   map.choose(visible[0]||{id:'',ja:'',en:'',empty:true,lat:0,lon:0},true);
  }else map.redraw();
 }
 function tray(){
  $('layerTray').innerHTML='<div class="trayTop"><b>'+t('地図に表示するもの','Map layers')+'</b>'+btn('layers',t('完了','Done'),'check','pill')+'</div>'+
  '<div class="allLayers">'+btn('allLayers',t('すべて表示','Show all'))+btn('noLayers',t('すべて隠す','Hide all'))+'</div><div class="layerList">'+allKinds.map(k=>'<label><input data-layer="'+k+'" type="checkbox" '+(active.has(k)?'checked':'')+'>'+badge(k)+kinds[k][Game.state.lang]+'</label>').join('')+'</div>'+
  '<small>'+t('線の形の印は種類を表します。実際のルートや区域の境界は表示しません。','Line symbols are categories, not routes or boundaries.')+'</small>';
 }
 function cluster(items){
  const box=$('clusterTray');box.hidden=!items.length;if(!items.length)return;
  const ships=items.every(p=>p.story),animals=items.every(p=>p.life);
  const count=ships?t(' 隻の船',' ships'):animals?(view==='samples'?t(' 件の標本',' specimens'):t(' 件の生き物',' life entries')):t(' 件の見学場所',' places');
  box.innerHTML='<div class="trayTop"><b>'+items.length+count+'</b>'+btn('hideCluster',t('閉じる','Close'),'close','pill')+'</div>'+
   items.map(p=>btn('marker:'+p.id,badge(type(p))+'<span>'+nm(p)+'<small>'+detail(p,true)+'</small></span>'+I('next'))).join('');
 }
 function displayPins(){
   if(pinsHidden&&view==='start')return [];
   if(!lifeView())return visible;
   // One marker per observation area. Keep the selected species on top.
   const areas=new Map();
   for(const x of visible)if(!areas.has(x.habitat)||x.id===picked?.id)areas.set(x.habitat,x);
   return [...areas.values()];
 }
 async function jump(p){
   if(!await travel(p)||Game.panel||!Game.playing)return;
   const lead=p.adjusted?t('近くの海へ　','Nearby sea · '):'';
   const label=Game.info.kind==='inland'?t('設定水深 ','Simulated depth '):t('推定水深 ','Est. depth ');
   say(lead+Nav.coords(Game.loc,4)+'　'+label+Units.depth(Game.info.bottom,1,0));
 }
 lists();map=createGlobe($('planet'),initial,displayPins,nm,selected,cluster,{kinds,type,jump});
 map.findPin=id=>visible.find(x=>x.id===id);
 const events=$('dialog');
 const handle=e=>{
  const b=e.target.closest('button[data-a]');if(!b||Game.panel!=='map')return;
  const a=b.dataset.a;
  map.cancelTap();
  $('clusterTray').hidden=true;
  if(a==='togglePins'){
   pinsHidden=!pinsHidden;
   b.innerHTML=I('pin')+(pinsHidden?t('印を出す','Show pins'):t('印をかくす','Hide pins'));
   map.redraw();
  }else if(a.startsWith('browse:')){
   view=a.slice(7);reset();layout();
   $('layerTray').hidden=true;
   explicit=view!=='start'&&view!=='full';
   active.clear();section=view==='ships'?1:lifeView()?4:view==='wonders'?3:5;
   if(section===1)active.add('wreck');
   else if(section===4)active.add('life');
   else for(const k of visitKinds)active.add(k);
   lists();
   const target=visible.find(x=>picked?.id===x.id)||visible[0];
   if(view!=='start'&&target){map.choose(target,false);map.center(target.lat,target.lon,0)}
   else map.redraw();
   return;
  }else if(a.startsWith('area:')){
   const area=a.split(':')[1], [,,id,lat,lon,z]=areas[area];
   reset();focus=area;lists();$('rows').scrollTo(0,0);map.choose(Nav.byId(id),false);map.center(lat,lon,z);
  }else if(a.startsWith('tab:')){
   section=Number(a.split(':')[1]);reset();explicit=true;active.clear();
   for(const k of allKinds)if([k==='sea',k==='wreck',k==='inland',!['sea','inland','wreck','life'].includes(k),k==='life',visitKinds.has(k)][section])active.add(k);
   $('layerTray').hidden=true;redraw();
   if(section===4||section===5){const p=visible.find(p=>p.id===picked.id)||visible[0];if(p)map.center(p.lat,p.lon,0)}
   if(section===1&&visible.length){map.choose(visible[0],false);map.center(visible[0].lat,visible[0].lon,0)}
  }else if(a==='flatMode'||a==='globeMode'){
   map.setFlat(a==='flatMode');for(const c of $('mapModes').children)c.classList.toggle('on',b===c);
  }else if(a==='layers'){
   const el=$('layerTray');el.hidden=!el.hidden;if(!el.hidden)tray();
  }else if(a==='allLayers'||a==='noLayers'){
   reset();explicit=true;section=-1;active.clear();if(a==='allLayers')allKinds.forEach(k=>active.add(k));tray();redraw();
  }
 };
 events.addEventListener('click',handle);
 $('layerTray').onchange=e=>{
  const k=e.target.dataset.layer;if(!k)return;
  explicit=true;section=-1;$('mapKind').value='';if(e.target.checked)active.add(k);else active.delete(k);redraw();
 };
 $('find').oninput=()=>{if(section===5&&active.size>1)explicit=false;redraw()};
 $('mapKind').onchange=()=>{const k=$('mapKind').value;section=-1;explicit=true;active.clear();(k?[k]:allKinds).forEach(s=>active.add(s));$('layerTray').hidden=true;redraw()};
 $('mapYear').onchange=$('mapDepth').onchange=$('wreckCountry').onchange=$('wreckClass').onchange=redraw;
 const destroy=map.destroy;
 map.destroy=()=>{events.removeEventListener('click',handle);destroy()};
 return map;
};
