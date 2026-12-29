// All comparisons refer to ordinary guide entries. Place names come from the same
// depth-checked site table that is used for the public counts.
(()=>{
 const {areas,exact}=GuideWaters;
 const english={'日本近海':'Near Japan','東シナ海':'East China Sea','沖縄':'Okinawa','太平洋':'Pacific','大西洋':'Atlantic','インド洋':'Indian Ocean','地中海':'Mediterranean','北極':'Arctic','南極':'Antarctic','川':'Rivers','湖':'Lakes'};
 const sites=f=>exact[f.id]||f.sites||[];
 const inWater=(f,water)=>!water||sites(f).some(k=>areas[k]===water);
 const shared=(a,b,water)=>sites(a).find(k=>sites(b).includes(k)&&(!water||areas[k]===water));
 const index=new Map(Fauna.regular.map(f=>[f.id,f]));
 const neighbours=new Map(),pairs=[];
 function register(id,peer){
  const a=index.get(id),b=index.get(peer);
  if(!a||!b||a===b||!shared(a,b))throw Error('Missing shared habitat: '+id+' / '+peer);
  if(neighbours.get(id)?.includes(b))return;
  for(const [x,y] of [[a,b],[b,a]]){
   if(!neighbours.has(x.id))neighbours.set(x.id,[]);
   neighbours.get(x.id).push(y);
  }
  pairs.push([id,peer]);
 }
 const coastal=[
  'Chaetodon_auriga Chaetodon_vagabundus','Chaetodon_lunula Chaetodon_unimaculatus',
  'Chaetodon_trifascialis Chaetodon_ornatissimus','Chaetodon_ephippium Chaetodon_melannotus',
  'Chaetodon_kleinii Chaetodon_auripes','Forcipiger_flavissimus Heniochus_acuminatus',
  'Amphiprion_perideraion Amphiprion_sandaracinos','Amphiprion_clarkii Amphiprion_frenatus',
  'Abudefduf_vaigiensis Abudefduf_sexfasciatus','Dascyllus_aruanus Dascyllus_trimaculatus',
  'Lutjanus_kasmira Lutjanus_quinquelineatus','Lutjanus_fulvus Lutjanus_gibbus',
  'Centropyge_bicolor Centropyge_bispinosa','Seriola_quinqueradiata Seriola_aureovittata',
  'Caranx_ignobilis Caranx_melampygus','Auxis_rochei Auxis_thazard',
  'Scomber_australasicus Scomberomorus_niphonius','Acanthopagrus_schlegelii Acanthopagrus_latus',
  'Engraulis_japonicus Spratelloides_gracilis','Ditrema_temminckii Neoditrema_ransonnetii',
  'Sebastes_inermis Sebastiscus_marmoratus','Halichoeres_poecilopterus Pseudolabrus_sieboldi',
  'Sparus_aurata Diplodus_sargus','Diplodus_vulgaris Diplodus_annularis',
  'Spondyliosoma_cantharus Dentex_dentex','Mullus_barbatus Mullus_surmuletus',
  'Serranus_scriba Serranus_cabrilla','Chaetodon_capistratus Chaetodon_ocellatus',
  'Pomacanthus_arcuatus Pomacanthus_paru','Holacanthus_tricolor Holacanthus_ciliaris',
  'Ocyurus_chrysurus Lutjanus_apodus','Haemulon_flavolineatum Haemulon_sciurus',
  // Also include all 28 pairs that had >=95% silhouette overlap in the 842-entry guide.
  'Centropyge_loricula Pomacanthus_semicirculatus',
  'Plectroglyphidodon_lacrymatus Chrysiptera_parasema',
  'Melichthys_niger Rhinecanthus_rectangulus',
  'Sebastes_melanops Sebastes_mystinus',
  'Acanthurus_triostegus Pomacentrus_moluccensis',
  'Ctenochaetus_striatus Chrysiptera_parasema',
  'Ctenochaetus_striatus Plectroglyphidodon_lacrymatus',
  'Naso_lituratus Chrysiptera_cyanea',
  'Scolopsis_bilineata Lutjanus_quinquelineatus',
  'Pomacanthus_navarchus Pomacanthus_imperator',
  'Centropyge_ferrugata Pomacanthus_imperator',
  'Centropyge_ferrugata Pomacanthus_semicirculatus',
  'Acanthurus_olivaceus Acanthurus_leucosternon',
  'Boops_boops Mugil_cephalus',
  'Pomacentrus_moluccensis Chrysiptera_parasema',
  'Plectroglyphidodon_lacrymatus Pomacentrus_moluccensis',
  'Oplegnathus_punctatus Oplegnathus_fasciatus',
  'Ctenochaetus_striatus Acanthurus_triostegus',
  'Plectorhinchus_vittatus Ctenochaetus_striatus',
  'Acanthurus_olivaceus Acanthurus_triostegus',
  'Haemulon_sciurus Lutjanus_apodus',
  'Acanthurus_triostegus Chrysiptera_parasema',
  'Acanthurus_triostegus Plectroglyphidodon_lacrymatus',
  'Balistoides_viridescens Balistoides_conspicillum',
  'Sebastes_miniatus Sebastes_mystinus',
  'Sebastes_melanops Sebastes_miniatus',
  'Acanthurus_olivaceus Pomacentrus_moluccensis',
  'Ctenochaetus_striatus Acanthurus_sohal'
 ];
 for(const names of coastal)register(...names.split(' ').map(s=>'rf'+s));
 for(const f of Fauna.regular)if(f.compareWith)register(f.id,f.compareWith);
 const peers=(f,water)=>(neighbours.get(f.id)||[]).filter(b=>shared(f,b,water));
 window.GuidePairs={english,pairs,sites,inWater,shared,peers};
})();
