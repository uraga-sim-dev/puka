// Independent field models. Collection notes and the limits of the reconstructions are in LIFE-ATLANTIC.md.
(window.PukaLifePacks??=[]).push(({add,Skin,flex,mix,tau,low})=>{
const {PI,sin,cos,abs,max,hypot}=Math,sides=[-1,1],ivory=0xfff0c8,ink=0x301f35;
const rows=[
["atFlamingo","カフスボタンガイ","Flamingo tongue","Cyphoma gibbosum",3,"だいだい色のわは、からをおおう、やわらかいまくのもようだよ。","Orange islands with dark rims sit on the soft mantle covering the shell.","https://caribbean-diving.linnaeus.naturalis.nl/linnaeus_ng/app/views/species/nsr_taxon.php?id=6905"],
["atZebra","シマウマダカラ","Measled cowrie","Macrocypraea zebra",8,"たまごのような、つやつやのからだよ。茶色の上に白い点をさがそう。","Look for pale spots on the glossy brown shell. Does its shape remind you of an egg?","https://txmarspecies.tamug.edu/invertdetails.cfm?scinameID=Macrocypraea+zebra"],
["atThorn","Spondylus americanus","Atlantic thorny oyster","Spondylus americanus",8,"まるいからに、かたいとげがならんでいるよ。","Stiff spines stand in rows on a rounded shell.","https://caribbean-diving.linnaeus.naturalis.nl/linnaeus_ng/app/views/species/nsr_taxon.php?epi=7&id=6913"],
["atFile","Ctenoides scaber","Rough fileclam","Ctenoides scaber",6,"二まいのからのあいだに、赤いひもみたいなものがゆれるよ。","Soft red tentacles wave in the gap between two ribbed shells.","https://caribreef.org/reef-fish-guide/invertebrates/rough-fileclam"],
["atEmerald","エメラルドグリーンクラブ","Emerald clinging crab","Mithraculus sculptus",2.4,"あしがふさふさ。はさみの先は、スプーンみたいな形だよ。","Look for hairy legs and the spoon-shaped ends of the curved claws.","https://www.marinepia.or.jp/picturebook/invertebrate/entry-11109.html"],
["atArrow","ノコギリイッカクガニ","Arrow crab","Stenorhynchus seticornis",3,"三角の体から、ほそいあしがのびているよ。顔の先の長いつのもさがそう。","Look for a pointed beak and long, slender legs on a triangular body.","https://caribbean-diving.linnaeus.naturalis.nl/linnaeus_ng/app/views/species/taxon.php?epi=7&id=6440"],
["atCoral","Carpilius corallinus","Batwing coral crab","Carpilius corallinus",12,"赤いこうらは、まるくふくらんでいるよ。白いつぶつぶをたどってみよう。","Trace the pale dotted lines across a rounded red shell.","https://caribbean-diving.linnaeus.naturalis.nl/linnaeus_ng/app/views/species/taxon.php?id=6419"],
["atStone","ストーン・クラブ","Florida stone crab","Menippe mercenaria",10,"はさみの先が黒いね。左右のはさみの大きさをくらべてみよう。","Find the black tips and compare the sizes of the two strong claws.","https://caribreef.org/reef-fish-guide/invertebrates/florida-stone-crab"],
["atDendronotus","スギノハウミウシ","Dendronotus frondosus","Dendronotus frondosus",5,"せなかに、小さな木みたいにえだわかれしたものがならんでいるよ。","Paired branches spread like little trees along its back.","https://www.huntsmanmarine.ca/species/dendronotus-frondosus-%28ascanius%2C-1774%29"],
["atCoryphella","Coryphella verrucosa","Coryphella verrucosa","Coryphella verrucosa",2.5,"せなかにある、ゆびのような形のたばを見よう。先に白いわがあるよ。","Clusters of finger-like cerata have pale rings near their tips.","https://www2.habitas.org.uk/marbiop-ni/species.php?item=W14560"],
["atKempf","Felimare kempfi","Purple-crowned sea goddess","Felimare kempfi",2.5,"せなかのうしろに、むらさき色の花みたいなえらがあるよ。","Find the purple gill plume like a flower towards the rear of the back.","https://www.caribbeanreeflife.com/uploads/2/1/3/0/21307912/caribbean_reef_life_4.pdf#page=193"],
["atHamner","Tritonicula hamnerorum","Hamner’s tritonia","Tritonicula hamnerorum",2,"体の左右にある、小さくえだわかれした白いふさをさがそう。","Find the small white branching tufts down both sides of its body.","https://www.caribbeanreeflife.com/uploads/2/1/3/0/21307912/caribbean_reef_life_4.pdf#page=195"]
];
// Short observational cues for young readers, separate from names.
const hints=[
 ['だいだい色の わ','Orange rings'],['茶色と白の もよう','White spots on brown'],
 ['とげの ならぶ 貝','Shell with spines'],['赤い ひものような ふさ','Red tentacles'],
 ['みどりの はさみ','Green claws'],['ほそくて 長い あし','Long, slender legs'],
 ['赤くて まるい こうら','Round red shell'],['はさみの 先が 黒い','Black claw tips'],
 ['木の えだの かたち','Branching tufts'],['先が 白い たば','White-tipped bundles'],
 ['むらさきの えら','Purple gills'],['白い ふさ','White tufts']
];
rows.forEach(([id,ja,en,latin,cm,jaText,enText,url],i)=>{
 const north=i===8||i===9;
 add({id,ja,en,latin,marks:hints[i],cat:i<4?'貝':i<8?'カニ':'ウミウシ',sites:north?'sea-fundy':'carib',bed:true,
   size:cm/100,min:north?5:3,max:north?32:15,depth:north?18:8,compareWith:rows[i^1][0],jaText,enText,url,
   build:g=>i<2?snail(g,i):i<4?oyster(g,i):i<8?crab(g,i):slug(g,i)});
});
const pebble=(x,z)=>.5+.23*sin(x*48+sin(z*9))+.25*cos(57*z+2*sin(x*14));
const dot=(x,z)=>hypot(x-Math.round(x),z-Math.round(z));
function snail(g,i){
 const s=new Skin(),f=new Skin(),zebra=i===1,rad=zebra?.273:.181;
 const paint=(x,y,z,a,t)=>{
   const u=x*(zebra?13:8)+.33*sin(a*5+7*x),v=a*(zebra?18:11)/tau+.24*sin(x*25+a);
   const d=dot(u,v);
   if(zebra)return d<.198?ivory:mix(0x663220,0xb3764b,.5+.42*sin(x*25-.5*cos(a*4)));
   return d<.287?0xf7a32e:d<.386?ink:ivory;
 };
 const N=low()?24:100;
 s.loft([[-.445,.01,.01,.113],[-.374,rad*.62,rad*.68,.075+rad*.45],[-.18,rad*.91,rad*.98,.087+rad*.73],
  [.04,rad,rad,.09+rad*.76],[.27,rad*.74,rad*.84,.077+rad*.62],[.394,.09,.108,.13],[.432,.01,.012,.104]],paint,0,N,low()?6:16);
 s.ell(0,.082,0,.405,.032,.049,ink);
 for(const sign of sides){
  s.tube([[-.415,.091,0],[-.23,.056,sign*.055],[.24,.058,sign*.058],[.42,.1,0]],.024,ivory,9,21,.68);
  if(!low())for(let j=-8;j<=8;j++)s.ell(.037*j,.037,sign*.059,.008,.012,.018,0x99582e,8);
  f.tube([[.305,.075,sign*.055],[.42,.09,sign*.083],[.49,.198,sign*.124]],.014,zebra?0x824832:0xf9b656,8,14,.13);
  f.ell(.438,.1,sign*.089,.011,.011,.011,ink);
 }
 f.ell(-.012,.029,0,.478,.034,rad*.74,zebra?0xbc845b:0xf5ad67,32);
 s.mesh(g,{shininess:zebra?68:33});
 const move=flex(f.mesh(g),2,(x,y,z)=>[.022*max(0,y-.08)*9+.005,8*x+6*z],1.86);
 return t=>move(t);
}
function oyster(g,i){
 const s=new Skin(),m=new Skin(),rough=i===3,base=rough?0xffe6cb:0xe47832,edge=rough?0xe04b38:0xffe097;
 for(const sign of sides){
  const cy=rough?.174:.211,ry=rough?.101:.179;
  s.patch(low()?24:88,low()?9:26,(t,a)=>{
   const u=-cos(PI*t),w=sin(PI*t),R=.39*(1+.033*sin(21*a));
   return [.42*u,cy+sign*(ry*w*sin(a)+.066+.046*u),R*w*cos(a)+.022*sin(a)*w];
  },(x,y,z)=>mix(base,edge,.44+.24*sin(60*z/(.74+x))+.2*cos(23*x)),sign<0);
 }
 if(!rough){
  for(let j=0;j<14;j++){
   const a=j*tau/14;
   for(let k=1;k<=(low()?1:3);k++){
    const r=.12+.076*k,px=r*cos(a),pz=r*sin(a),y=.275+.179*Math.sqrt(1-(r/.422)**2)+.046*px/.42;
    s.tube([[px,y-.038,pz],[1.14*px,y+.056,1.14*pz],[1.29*px,y+.097+.032*sin(6*a),1.29*pz]],.022,edge,7,10,.18);
   }
  }
 }
 m.ell(0,rough?.231:.262,0,.395,.074,.354,rough?0xd4242d:0x99273a,32);
 if(rough)for(let j=0;j<(low()?17:44);j++){
   const a=j*tau/(low()?17:44),l=.47+.057*sin(j*17);
   m.tube([[.315*cos(a),.205,.312*sin(a)],[.413*cos(a+.045),.241+.03*sin(7*a),.41*sin(a+.045)],[l*cos(a),.252+.077*cos(14*a),l*sin(a)]],.011,j%3?0xff493b:ivory,6,11,.11);
 }
 const shell=s.mesh(g,{side:THREE.DoubleSide}),wave=flex(m.mesh(g),1,(x,y,z)=>[.004+.16*max(0,hypot(x,z)-.33),12*x+8*z],2.6);
 return t=>{wave(t);shell.scale.y=1+.008*sin(1.3*t)};
}
function crab(g,i){
 const s=new Skin(),l=new Skin(),arrow=i===5,emerald=i===4,stone=i===7,coral=i===6;
 const c=[0x41884d,0xe89c44,0xc23624,0xa66448][i-4],light=[0x91ce66,0xffde98,0xffbe80,0xf4ba7b][i-4];
 const w=arrow?.077:emerald?.205:.245,h=arrow?.257:.147;
 const paint=(x,y,z)=>{
  if(coral&&dot(19*x+.45*sin(40*z),20*z+.35*cos(18*x))<.168)return ivory;
  if(arrow&&abs(sin(100*z/(1.45-4*x)))<.21)return ink;
  return mix(c,light,.8*pebble(x,z));
 };
 if(arrow)s.loft([[-.105,.009,.02,h],[-.066,.055,.088,h],[.003,.045,.061,h],[.128,.021,.021,h+.031],[.322,.002,.001,h+.101]],paint,0,34,6);
 else s.ell(-.025,h,0,w*.826,coral?.129:.109,w,paint,low()?16:66,low()?10:40);
 for(let d of sides){
  const x=arrow?.084:.123,z=d*(arrow?.023:.083);
  s.ell(x,h+.048,z,.025,.026,.023,c);s.ell(x+.008,h+.066,z,.018,.02,.018,ink);
  if(!low())s.ell(x+.019,h+.076,z+.008,.006,.006,.006,ivory,8);
  for(let a=0;a<4;a++){
   const f=1-a*.667,X=f*(arrow?.397:.263)-.099,Z=d*((arrow?.585:.454)-.161*f*f),mid=arrow?.428:.218;
   const p=[f*w*.52-.039,h-.022,d*w*.51],q=[.69*X,mid-.03*a,Z*.72],b=[.93*X,.097,Z*.91],v=[X,.006,Z];
   const r=arrow?.008:.023;
   l.tube([p,q],r,c,8,7,.81);l.tube([q,b,v],r*.8,light,8,10,.13);l.ell(...q,r*1.24,r*1.2,r*1.2,c,9);
   if(emerald&&!low())for(let k=1;k<10;k++){
    const u=k*.095,x=q[0]*(1-u)+u*b[0],y=q[1]*(1-u)+u*b[1],z=q[2]*(1-u)+u*b[2];
    l.tube([[x,y,z],[x+.02*sin(k),y+.02,z+.039*d]],.004,0x915e39,5,4,.1);
   }
  }
  const r=arrow?.028:stone&&d===1?.112:emerald?.067:.083,base=arrow?.229:.33,cy=arrow?.17:.109,k=d*(arrow?.153:.234);
  l.tube([[.012,h-.02,d*w*.64],[base*.33,cy,k*1.32],[base*.85,cy,k]],r*.55,c,11,11,.74);
  l.ell(base*.86,cy,k,r*1.17,r*.82,r*.74,paint,22);
  for(const u of sides){
   const x=base*.86+r*1.95,y=cy+r*u*.335,z=k-d*.044;
   l.tube([[base*.86+r*.54,cy+r*.45*u,k],[base*.86+r*1.42,cy+r*.62*u,k-d*.021],[x,y,z]],r*.32,stone?ink:arrow?0x67469b:light,10,9,.19);
   if(emerald)l.ell(x,y,z,.018,.008,.021,ivory,12);
  }
 }
 s.mesh(g);
 const move=flex(l.mesh(g),1,(x,y,z)=>[x>.19?.016:.009*max(0,y/.21),12*x+9*z],2.96);
 return t=>move(t);
}
function slug(g,i){
 const s=new Skin(),m=new Skin(),dend=i===8,ring=i===9,crown=i===10;
 const w=crown?.177:.106,body=ring?0xcfeef2:crown?0xfff4d8:dend?0xad694b:0xe9c69f;
 s.loft([[-.51,.003,.004,.028],[-.27,.051,w*.78,.058],[.014,.083,w,.087],[.33,.074,w*.91,.077],[.44,.038,w*.82,.052],[.465,.001,.001,.049]],
   (x,y,z)=>dend?mix(body,ivory,pebble(x,z)):body,0,34,7);
 s.ell(.02,.018,0,.438,.021,w*.95,ivory,30);
 if(crown){
  s.ell(.04,.119,0,.444,.066,.213,(x,y,z)=>hypot((x-.04)/.444,z/.213)>.77?0xffb82f:dot(7*x+.19*cos(29*z),8*z+.13*sin(31*x))<.311?0x272540:0xfdf5cf,low()?22:83,low()?9:43);
  for(let j=0;j<7;j++){
   const a=j*tau/7,x=-.211+.091*cos(a),z=.087*sin(a);
   m.tube([[-.196,.167,0],[x,.271,z],[x+.017,.317,z]],.018,0x5533ae,8,10,.2);
   if(!low())for(let k=1;k<=6;k++)m.ell(x,.23+k*.012,z,.035-.002*k,.006,.019,0x9275da,8);
  }
 }
 for(const d of sides){
  const y=crown?.17:.115,tip=crown?0x6e41bb:ivory;
  m.tube([[.294,y,d*.057],[.312,y+.096,d*.077],[.354,y+.15,d*.093]],.022,tip,10,11,.42);
  if(!crown)m.tube([[.407,.072,d*.043],[.488,.102,d*.081],[.53,.122,d*.139]],.014,ivory,8,11,.21);
  if(!crown)for(let j=0;j<(dend?6:7);j++){
    const x=.229-j*(dend?.104:.091),z=d*w*.52,h=(1-j*.085)*(ring?.175:dend?.229:.129);
    if(ring){for(let k=0;k<(low()?2:6);k++){
      const a=k*.87+.16,jx=x+.033*cos(a),jz=z+d*.05*(1+sin(a)),yy=.11+h*(.7+.32*cos(a));
      m.tube([[x,.095,z],[jx,(.12+yy)/2,jz],[jx-.022,yy,jz*1.19]],.015,(_,y)=>y>yy-.032?0xfdf9dc:0xc04335,8,13,.36);
    }}else{
      const Y=.122+h,Z=z+d*.105;
      m.tube([[x,.09,z],[x-.026,.122+h*.57,Z*.81],[x-.041,Y,Z]],.022,(_,y)=>y>Y-.083?ivory:body,8,11,.13);
      for(let u of sides)for(let k=0;k<(low()?1:3);k++){
        const y=.117+h*(.24+.21*k),zz=Z*(.65+.117*k);
        m.tube([[x-.025,y,zz],[x+.037*u-.025,y+.042,zz+.024*d],[x+.044*u-.025,y+.069,zz+.041*d]],.009,ivory,6,7,.14);
      }
    }
  }
 }
 const tips=flex(m.mesh(g),2,(x,y,z)=>[.102*max(0,y-.081),10*x+4*z],2.1);
 const glide=flex(s.mesh(g),2,(x,y,z)=>[.007,9*x],2.1);
 return t=>{tips(t);glide(t)};
}
});
