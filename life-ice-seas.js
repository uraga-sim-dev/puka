// Six pairs at shared observation sites. See LIFE-ICE-SEAS.md for evidence and model limits.
(window.PukaLifePacks??=[]).push(({add,Skin,mix,flex,tau,low,dorsal,wing})=>{
const {sin,cos,abs,max,min,sqrt,hypot,atan2}=Math;
const starGuide='https://webstatic.niwa.co.nz/static/web/MarineIdentificationGuidesandFactSheets/Amazing_Antarctic_Asteroids_Ver1_2016-NIWA.pdf#page=';
const pairs=[
 ['イソギンチャク','barents',5,40,12,anemone,
  ['inDahlia','オオイボイソギンチャク','Dahlia anemone','Urticina felina',.16,
   'みじかくて ふとい しょくしゅが 花のように ひらくよ。下の ほうには いぼが たくさん。','Short, thick tentacles spread like petals. Look for bumps on the wide column below.',
   'https://www.marlin.ac.uk/species/detail/1392'],
  ['inPlume','ヒダベリイソギンチャク','Plumose anemone','Metridium senile',.21,
   'ほそい しょくしゅが ふわふわ。ふちが 波のように うねっているよ。','Look for little plumes of fine tentacles along a wavy rim.',
   'https://www.marinepia.or.jp/picturebook/invertebrate/entry-11723.html']],
 ['ナマコ','barents',12,160,45,cucumber,
  ['inScarlet',null,'Scarlet sea cucumber','Psolus fabricii',.092,
   '大きな うろこが かさなっているよ。赤い しょくしゅは 木のように わかれるよ。','Large scales overlap on the back. Can you follow the branches of the red tentacles?',
   'https://doris.ffessm.fr/Especes/Psolus-fabricii-Psolus-ecarlate-1099/%28rOffset%29/1',['赤い しょくしゅの ナマコ','Large scales']],
  ['inBrown',null,'Fuzzy sea cucumber','Psolus phantapus',.15,
   '小さな うろこを 見つけたかな。長い 体の はしが どちらも 上を むくよ。','Can you spot the tiny scales? Both ends of the long body turn up.',
   'https://www.mer-littoral.org/uk/30/psolus-phantapus.php',['体の はしが そる ナマコ','Both ends turn up']]],
 ['ヒトデ','baffin',10,110,35,(g,nine)=>star(g,nine?9:6),
  ['inSix',null,'Polar sea star','Leptasterias polaris',.24,
   'うでは ふつう むっつ。うでの 上を たどると 小さな とげが ならんでいるよ。','Usually six arms. Trace the little spines along each one.',
   'https://doris.ffessm.fr/Especes/Leptasterias-Hexasterias-polaris-Etoile-de-mer-polaire-994',['うでが むっつの ヒトデ','Six arms']],
  ['inNine',null,'Purple sunstar','Solaster endeca',.28,
   'まんなかが まるくて 大きいね。うでは ここのつの ことが 多いよ。','Look for the broad, round middle. This sea star often has nine arms.',
   'https://www2.habitas.org.uk/marbiop-ni/species.php?item=ZB1430',['うでが ここのつの ヒトデ','Nine arms']]],
 ['ヒトデ','ross weddell',70,390,180,(g,five)=>star(g,five?5:40),
  ['isMany',null,'Antarctic sun starfish','Labidiaster annulatus',.52,
   'ほそい うでが いっぱい。長い うでの 先が 水の中で もちあがるよ。','Count the long, slender arms. The tips can lift up into the water.',
   starGuide+'43',['ほそい うでの ヒトデ','Many narrow arms']],
  ['isFive',null,null,'Acodontaster hodgsoni',.18,
   'ふとい うでが いつつ。ふちに そって いたのような ところが ならぶよ。','Look at the five broad arms. Follow the row of plates all around the edge.',
   starGuide+'22',['ふちに いたのある ヒトデ','Plates along the edge']]],
 ['貝','antarctic',3,35,12,snail,
  ['isLimpet','ナンキョクカサガイ','Antarctic limpet','Nacella concinna',.042,
   'かさのような 貝がらが 岩を おおうよ。てっぺんから ふちまで すじが のびるよ。','Find the low cap on the rock. Trace the ribs from the peak to the rim.',
   'https://amider.rois.ac.jp/data/1895'],
  ['isWhelk','ナンキョクバイ','Antarctic whelk','Neobuccinum eatoni',.067,
   '貝がらが くるくる まいているね。先の ほうほど うずが 小さくなるよ。','Follow the spiral shell. Each turn gets smaller towards the tip.',
   'https://collections.tepapa.govt.nz/object/1241273']],
 ['魚','ross',110,380,210,icefish,
  ['isBars','トラフコオリウオ',null,'Pagetopsis macropterus',.27,
   '体の 横に ほそい しまが たくさん ならぶよ。せびれの かたちも 見くらべてね。','Count the narrow dark bars on the sides. Can you compare the shapes of the dorsal fins?',
   'https://www.fra.go.jp/jamarc/archive/jyoho/hakusei/koriuo_3/koriuo_3.htm'],
  ['isSail','カラスコオリウオ',"Jonah's icefish",'Neopagetopsis ionah',.44,
   'まえの せびれが たかく ひらくよ。はらびれは うしろまで 長く のびるよ。','The first dorsal fin rises like a sail. Look underneath for long, trailing pelvic fins.',
   'https://www.mpi.govt.nz/dmsdocument/4408/direct#page=47']]
];
for(const [cat,sites,min,max,depth,model,...pair] of pairs){
 pair.forEach(([id,name,en,latin,size,jaText,enText,url,marks],i)=>{
  add({id,cat,sites,size,min,max,depth,bed:cat!=='魚',ja:name||latin,en:en||latin,latin,jaText,enText,url,marks,
   compareWith:pair[1-i][0],build:g=>model(g,!!i)});
 });
}
const cream=0xffedce;
function animate(g,h,axis,fn,speed){
 return flex(h.mesh(g,{side:THREE.DoubleSide}),axis,fn,speed);
}
function anemone(g,plume){
 const h=new Skin(),top=plume?.59:.31,skin=plume?0xefbe88:0xa3393a;
 dorsal(h,[[0,.35,.34],[.055,.34,.33],[top*.58,plume?.16:.295,plume?.15:.29],[top,.31,.31],[top+.02,.002,.002]],
  (x,y,z,a,t)=>mix(skin,cream,.28*t+.08*sin(36*a)),40,6);
 if(!plume&&!low())for(let j=0;j<4;j++)for(let i=0;i<22;i++){
  const a=(i+j*.5)*tau/22,r=.30+.01*cos(j),s=.016+.006*sin(i*81+j);
  h.ell(r*cos(a),.076+j*.053,r*sin(a),s,s,s,i%3?0xf09a5e:cream,7,4);
 }
 const count=plume?(low()?54:162):(low()?30:60);
 for(let i=0;i<count;i++){
  const a=i*2.39996,c=cos(a),s=sin(a),lobe=cos(7*a),f=i/count;
  const base=(plume?.16:.09)+f*(plume?.136:.208),reach=base+f*(plume?.124:.196);
  const height=(plume?.235+.076*lobe:.255-.131*f)+.024*sin(i*51);
  h.tube([[base*c,top-.042,base*s],[base*c,top+.055,base*s],[reach*c-.012*s,top+height*.83,reach*s+.012*c],[(reach+.018)*c,top+height,(reach+.018)*s]],
   plume?.015:.033,(x,y,z,a,t)=>plume?mix(0xf6aa7e,0xfffbef,t*1.65):mix(i%2?0xec643c:0xffa544,cream,t>.55&&t<.79?.97:.23*t),8,12,.085);
 }
 return animate(g,h,0,(x,y,z)=>[max(0,y-top+.02)**2*(plume?.56:.39),8*z+4*x],plume?1.48:1.04);
}
function cucumber(g,brown){
 const h=new Skin(),shell=brown?0x825331:0xde612b,crown=brown?0xdab06b:0xf23926;
 const x0=brown?.308:.206,y0=brown?.283:.318;
 h.loft(brown?[[ -.473,.02,.02,.294],[-.409,.106,.117,.228],[-.271,.153,.147,.158],[.11,.15,.159,.151],[.293,.135,.14,.207],[.392,.04,.086,.31]]:
 [[-.44,.012,.006,.168],[-.352,.126,.162,.151],[-.123,.19,.232,.19],[.183,.184,.219,.192],[.353,.073,.158,.239],[.368,.008,.02,.276]],shell);
 if(!low()){
  const n=brown?21:10,k=brown?13:9;
  for(let i=0;i<n;i++)for(let j=0;j<k;j++){
   const x=((i+.5+(j%2)*.38)/n-.5)*.69,a=(j/(k-1)-.5)*2.53;
   const r=(brown?.15:.2)*sqrt(1-(x/.445)**2*(brown?.32:.84));
   h.ell(x,(brown?.154+.38*x*x:.172)+r*cos(a),r*sin(a)*(brown?1:1.14),brown?.026:.057,brown?.016:.034,brown?.024:.044,mix(shell,cream,.14+.26*abs(sin(i*2+j))),9,5);
  }
 }
 for(let i=0;i<10;i++){
  const a=tau*i/10,c=cos(a),s=sin(a);
  const p=(t,q=0)=>[x0+c*(.055+.177*t)-s*q,y0+.29*t-.026*c,s*(.055+.177*t)+c*q];
  h.tube([p(-.18),p(.35),p(.84),p(1)],.018,crown,8,11);
  for(const side of [-1,1])for(let j=0;j<(low()?1:3);j++){
   const t=.25+.206*j;
   h.tube([p(t),p(t+.16,.051*side),p(t+.25,.065*side)],.011,j===2?mix(crown,cream,.27):crown,6,7);
  }
 }
 return animate(g,h,2,(x,y,z)=>[max(0,y-.37)*.14,7*x+9*z],brown?.76:1.19);
}
function star(g,n){
 const h=new Skin(),many=n===40,five=n===5,disc=n===9?.204:many?.105:.136;
 const paint=({5:0xf4b970,6:0xcc6442,9:0x954086,40:0xb8462e})[n];
 if(five){
  const rim=a=>.234+.26*(.5+.5*cos(5*a))**2;
  h.patch(low()?50:140,low()?7:24,(t,a)=>[rim(a)*t*cos(a),.024+.127*sqrt(1-t*t),rim(a)*t*sin(a)],
   (x,y,z,a,t)=>mix(paint,cream,.15+.26*abs(sin(62*x)*cos(64*z))),true);
  for(let i=0;i<70;i++){
   const a=tau*i/70;
   h.ell(rim(a)*cos(a),.044,rim(a)*sin(a),.025,.026,.025,i%2?cream:0xeab56f,9,6);
  }
 }else{
  h.ell(0,.074,0,disc,.074,disc,(x,y,z,a,t)=>mix(paint,cream,.19+.1*sin(97*x+cos(83*z))),34);
  for(let i=0;i<n;i++){
   const a=tau*i/n,c=cos(a),s=sin(a),w=many?.012:n===6?.072:.059;
   const p=(t,q=0,up=0)=>{
    const r=disc*.72+(.489-disc*.72)*t,b=.016*sin(5*t+i)+q;
    return [c*r-s*b,.061-.03*t+up+(many?.067+.063*sin(i*6.8):.017)*t**3,s*r+c*b];
   };
   h.tube([p(0),p(.35),p(.78),p(1)],w,(x,y,z,a,t)=>mix(paint,cream,many?.45*(1+cos(t*42)):.18+.09*sin(a*5)),many?9:18,26,.065);
   if(!many&&!low())for(let j=0;j<10;j++)for(const q of [-.49,0,.49]){
    const t=j*.085+.059,u=w*(1-.94*t*t),v=n===6?.011:.006;
    h.ell(...p(t,u*q,u*sqrt(1-q*q)),v,n===6?v*1.4:v,v,mix(paint,cream,.64),7,4);
   }
  }
 }
 return animate(g,h,1,(x,y,z)=>[max(0,hypot(x,z)-.27)**2*(many?1.11:.222),atan2(z,x)*3],many?.96:.61);
}
function snail(g,whelk){
 const h=new Skin(),skin=whelk?0xe7ac70:0xd1af85;
 h.ell(0,.061,0,.44,.059,.263,skin,32);
 if(!whelk){
  h.patch(low()?48:160,low()?8:34,(t,a)=>{
   const r=t*(1+.012*sin(28*a));
   return [.475*r*cos(a)+.103*(1-t),.074+.287*(1-t**1.35),.355*r*sin(a)];
  },(x,y,z,a,t)=>mix(0x705143,0xe3d3a3,.46+.211*sin(19*a)+.126*cos(28*a)+.095*sin(55*t)),true);
 }else{
  // A continuous shrinking tube turns towards the apex. Its lip opens near the foot.
  h.patch(low()?14:40,low()?47:156,(t,a)=>{
   const u=t*4.25,k=.627**u,theta=u*tau-.87,r=k*(.167+.172*cos(a));
   return [r*cos(theta)-.36*(1-k),.313+.552*(1-k)+k*.251*sin(a),r*sin(theta)];
  },(x,y,z,a,t)=>mix(0x975b36,0xf2cb8c,.48+.22*sin(a*16)+.099*cos(501*t)+.09*sin(116*t)));
  h.ell(-.033,.279,0,.27,.21,.256,0xb57a4c);
  h.ell(.178,.285,-.144,.17,.225,.142,0x985f41);
  h.tube([[.247,.11,.069],[.361,.2,.059],[.485,.243,.053]],.039,skin,12,14,.71);
 }
 for(const s of [-1,1]){
  h.tube([[.296,.069,s*.051],[.422,.091,s*.107],[.485,whelk?.152:.097,s*.19]],.017,skin,8,10);
 }
 return animate(g,h,2,(x,y,z)=>[max(0,x-.42)*.154+max(0,.072-y)*.114,x*17+z*3],whelk?1.27:.85);
}
function icefish(g,sail){
 const h=new Skin(),ink=0x223141,fin=sail?0x535843:0x9b8057;
 const side=(x,y,z)=>mix(cream,sail?0x414a3f:mix(0xb79f75,0x463d35,.88*max(0,sin(148*x+2*sin(y*47)))),.64+5.4*y);
 h.loft([[-.345,.023,.021],[-.22,.041,.036],[-.034,.078,.066],[.123,.099,.095],
  [.244,.094,.104],[.325,.074,.084,-.006],[.446,.031,.06,-.02],[.478,.004,.019,-.026]],side,0,40,16);
 h.loft([[-.498,.094,.003],[-.466,.098,.009],[-.366,.037,.012],[-.33,.015,.012]],
  (x,y,z)=>mix(fin,cream,.24+.19*cos(atan2(y,x+.332)*25)));
 const rays=(x,y,z)=>mix(fin,cream,.23+.21*cos(200*x-88*y));
 dorsal(h,[[.018,.176,.015,-.194],[.075,.157,.009,-.18],[.119,.096,.004,-.154],[.129,.012,.001,-.105]],rays,38,5);
 dorsal(h,[[.079,.103,.015,.06],[.132,.114,.009,.048],[sail?.239:.164,.088,.005,sail?-.029:.041],
  [sail?.285:.185,.006,.001,sail?-.08:.087]],rays,38,6);
 dorsal(h,[[-.029,.148,.016,-.187],[-.091,.144,.006,-.18],[-.111,.057,.001,-.204]],rays,24,4);
 for(const s of [-1,1]){
  wing(h,s,[[.055,.03,.031,.119,-.011],[.101,.061,.05,.072,-.027],[.157,.055,.071,-.044,-.035],[.18,.004,.004,-.082,-.018]],rays,24,5);
  wing(h,s,[[.026,.016,.025,.153,-.074],[.058,.061,.029,.072,-.114],[.069,.088,.016,-.041,-.125],[.076,.005,.005,sail?-.244:-.155,-.136]],fin);
  h.tube([[.282,-.039,s*.09],[.38,-.034,s*.079],[.454,-.032,s*.059],[.474,-.029,0]],.004,ink);
 }
 if(sail)h.tube([[.41,.004,0],[.426,.043,0],[.445,.003,0]],.01,fin);
 h.eyes(.283,.038,.081,.037);
 return animate(g,h,2,(x,y,z)=>[max(0,.13-x)**2*(sail?.175:.23)+max(0,abs(z)-.11)*.24,x*8+z],sail?2.68:3.62);
}
});
