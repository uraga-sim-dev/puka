// Markers refer to the same broad study areas as the atlas. No live tracking.
(()=>{
 const kinds=new Set('telecom power pipe observe reef port wind offshore bridge fresh fishery volcano vent seep'.split(' '));
 const entries=[...HistorySea.list,...SeaAtlas.list.filter(p=>kinds.has(p.kind)),...SeaAtlas.wonders.filter(p=>['rise','sea-axial','sea-rift'].includes(p.id))];
 const pins=[];
 for(const f of Fauna.regular){
  if(f.size<3)continue;
  const site=Nav.home(f);
  if(!site)continue;
  const {lat,lon,area}=site;
  const p={id:'life_'+f.id,life:f.id,focus:f.id,kind:'life',ja:f.ja,en:f.en,note:f.note,lat,lon,area,depth:Nav.spawn(site,f).depth,habitat:site.id};
  pins.push(p);
 }
 Nav.all.push(...pins);
 Nav.landmarks=[...new Set([...entries,...pins])];
})();
