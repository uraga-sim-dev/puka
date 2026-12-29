// Original interactive polar models and observation windows. See LIFE-POLAR.md.
(window.PukaLifePacks??=[]).push(({add,Skin,mix,flex,tau,low,dorsal,wing})=>{
const {abs,max,min,sin,cos,hypot,sqrt,pow,PI}=Math;
const ross='https://www.mpi.govt.nz/dmsdocument/4408/direct#page=';
const refs=[
 // size in m, game depth range, viewing depth, viewing areas
 ['pnLump','魚','ランプフィッシュ','Lumpfish','Cyclopterus lumpus',.33,5,150,16,'barents',
  'まるい体に こぶが ならぶよ。おなかの ひれは、岩に くっつく きゅうばんだよ。',
  'Follow the rows of bumps. The fins on the belly form a disc that grips rocks.',
  'https://www.kaiyukan.com/connect/encyclopedia/156.html'],
 ['pnWolf','魚','ニシオオカミウオ','Atlantic wolffish','Anarhichas lupus',.82,25,180,90,'barents',
  '頭から 尾のほうまで、せびれが 長く つづくよ。横の しまは いくつあるかな。',
  'One long dorsal fin runs almost to the tail. How many dark bars can you count?',
  'https://www.fao.org/fishery/aqspecies/2456/en/en'],
 ['pnCapelin','魚','カラフトシシャモ','Capelin','Mallotus villosus',.16,2,130,20,'barents baffin',
  'せびれと おびれの 間を 見てね。小さな あぶらびれが あるよ。',
  'Look for a tiny adipose fin between the dorsal fin and the forked tail.',
  'https://www.hi.no/en/hi/temasider/arter/lodde--barentshavet'],
 ['pnComb','貝','オーロラニシキ','Iceland scallop','Chlamys islandica',.082,15,170,55,'barents',
  'ちょうつがいから ふちまで、ほそい すじが おうぎのように ひろがるよ。',
  'Narrow ribs spread like a fan from the hinge to the shell edge.',
  'https://naturalsciences.museumwales.ac.uk/BritishBivalves/Browserecord.php?-recid=220'],
 ['pnGreen','ウニ',null,'Green sea urchin','Strongylocentrotus droebachiensis',.076,3,90,18,'barents',
  'みどりがかった 体を、みじかい とげが ぎっしり おおっているよ。',
  'Look for a low, greenish dome packed with short spines.',
  'https://www2.habitas.org.uk/marbiop-ni/species.php?item=ZB3810',['みじかい とげの ウニ','Short spines']],
 ['pnCrab','カニ','ヒラガニモドキ','Great spider crab','Hyas araneus',.09,8,170,24,'barents',
  '上から 見ると こうらは さんかくに ちかいね。先が ふたつに わかれているよ。',
  'Look down on the roughly triangular shell. Two projections point forward between the eyes.',
  'https://ns-crustacea.linnaeus.naturalis.nl/linnaeus_ng/app/views/species/nsr_taxon.php?epi=180&id=120027'],
 ['psIce','魚',null,'Antarctic icefish','Chionodraco hamatus',.39,40,400,130,'ross weddell',
  '長い はなの先に 小さな つのが あるよ。目の 下には ななめの しまが ふたつ。',
  'A little spine projects from the long snout. Find the pair of slanting cheek stripes.',
  ross+'44',['つののある コオリウオのなかま','Snout spine']],
 ['psRock','魚','ショウワギス','Emerald rockcod','Trematomus bernacchii',.24,6,280,36,'ross davis weddell habitat_chinstrap',
  'むなびれの つけねに 小さな てんてん。口の まわりは うすい 色だよ。',
  'Look for dots at the base of the pectoral fin and a pale area around the mouth.',
  ross+'36'],
 ['psSilver','魚','コオリイワシ','Antarctic silverfish','Pleuragramma antarcticum',.18,8,350,55,'antarctic ross weddell bell davis',
  'ほのかに ピンク色の 体が ぎんいろに ひかるよ。海の 中ほどを 泳ぐんだ。',
  'A hint of pink shows through the silvery sheen. This fish swims in open water.',
  'https://www.fishbase.org/FieldGuide/FieldGuideSummary.php?GenusName=Pleuragramma&SpeciesName=antarcticum'],
 ['psComb','貝','ナンキョクツキヒ','Antarctic scallop','Adamussium colbecki',.083,15,210,110,'ross',
  'まるくて うすい 貝がら。ふちに そって いくつも まがった すじが あるよ。',
  'Trace the curved lines running parallel to the rim of the thin, rounded shell.',
  'https://pmc.ncbi.nlm.nih.gov/articles/PMC6431546/'],
 ['psUrchin','ウニ',null,'Antarctic sea urchin','Sterechinus neumayeri',.046,6,245,24,'ross antarctic',
  '赤むらさきの まるい 体。長い とげの 先だけ、白く 見えるよ。',
  'Look for the white tips on the long spines that radiate from the round, reddish body.',
  'https://www.reeflex.net/tiere/8636_Sterechinus_neumayeri.htm',['とげの先が 白い ウニ','Pale spine tips']],
 ['psStar','ヒトデ',null,'Red sea star','Odontaster validus',.12,5,300,30,'antarctic ross habitat_chinstrap',
  'ふとい うでが いつつ。せなかに ひとつだけ うすい ピンクの まるが あるよ。',
  'Count five broad arms. The small pale pink plate on its back is called a madreporite.',
  'https://animaldiversity.org/accounts/Odontaster_validus/',['せなかに まるのある ヒトデ','Pale plate on top']]
];
for(const [id,cat,name,en,latin,size,min,max,depth,sites,jaText,enText,url,marks] of refs){
 const bed=cat!=='魚';
 const build=g=>!bed?swimmer(g,id):cat==='貝'?valves(g,id==='psComb'):cat==='ウニ'?urchin(g,id==='psUrchin'):cat==='カニ'?spider(g):star(g);
 add({id,cat,ja:name||latin,en,latin,size,min,max,depth,sites,jaText,enText,url,bed,marks,build});
}
const dark=0x182839,ivory=0xffefd2;
function swimmer(g,id){
 const h=new Skin(),flippers=new Skin(),far=low();
 const lump=id==='pnLump',wolf=id==='pnWolf',ice=id==='psIce',rock=id==='psRock',silver=id==='psSilver',cap=id==='pnCapelin';
 const [back,belly,fin,height,width,fx,fy,eye,pace,bend]={
  pnLump:[0x2e6969,0xe1efb9,0x67a398,.194,.149,.296,.057,.039,4.7,.039],
  pnWolf:[0x36425d,0xc2e0e9,0x425273,.127,.102,.345,.056,.028,2.6,.121],
  pnCapelin:[0x2b6979,0xe8ffff,0x5198ac,.057,.042,.36,.009,.024,6.1,.071],
  psIce:[0x768597,0xfff8dc,0x9eb2c1,.089,.093,.252,.067,.036,2.9,.058],
  psRock:[0x675139,0xffdd9a,0xae814d,.114,.099,.314,.052,.033,3.3,.048],
  psSilver:[0x777285,0xffeddf,0xd59593,.075,.044,.336,.014,.028,4.3,.067]
 }[id];
 const slender=silver||cap;
 // Axial cross-sections run from the tail stem to the upper lip.
 const profile=lump?[[0,.15,.18],[.13,.36,.38],[.35,.84,.85],[.56,1.08,1],[.77,.93,.94],[.9,.7,.75],[.97,.37,.44],[1,.009,.015]]:
 wolf?[[0,.21,.23],[.16,.46,.35],[.45,.71,.62],[.66,.91,.89],[.83,1,1],[.94,.7,.82],[.99,.33,.46],[1,0,0]]:
 ice?[[0,.26,.21],[.24,.52,.43],[.56,1,.8],[.68,1.04,1],[.77,.98,.91],[.82,.72,.81],[.95,.42,.63],[.99,.24,.38],[1,.01,.02]]:
 rock?[[0,.23,.17],[.19,.47,.41],[.49,.84,.79],[.73,1,1],[.86,.9,.96],[.98,.48,.55],[1,0,0]]:
 [[0,.28,.22],[.18,.54,.45],[.45,.92,.85],[.64,1,1],[.81,.94,.9],[.93,.61,.65],[1,0,0]];
 const rear=wolf?-.382:-.329,nose=ice?.461:.483,dx=nose-rear;
 const xat=u=>rear+dx*u;
 function body(x){
  const u=min(.999999,max(0,(x-rear)/dx));
  let i=0;while(u>profile[i+1][0])i++;
  const a=profile[i],b=profile[i+1],v=(u-a[0])/(b[0]-a[0]);
  const t=v*v*(3-2*v)*.32+.68*v;
  return [height*(a[1]+(b[1]-a[1])*t),width*(a[2]+(b[2]-a[2])*t),ice&&u>.8?-.018*(u-.8)/.2:0];
 }
 const point=(x,y,s,offset=0)=>{const [r,w,c]=body(x);return [x,c+y*r,s*(w*sqrt(max(0,1-y*y))+offset)]};
 function paint(x,y,z,o,u){
  const f=sin(o),cloud=sin(27*x+16*y)+cos(55*y+12*x)+sin(64*x-21*y);
  let c=mix(belly,back,.4+.55*f);
  if(lump)c=mix(c,0x124e58,max(0,.28*cloud));
  if(wolf&&u<.86)c=mix(c,0x1c263f,min(.78,max(0,(cos(91*x+sin(32*y)*.62)-.18)*1.5))*(f<-.5?.29:1));
  if(ice&&u<.73&&f>-.3)c=mix(c,0x596277,max(0,(cloud-.31)*.48));
  if(rock)c=u>.9?ivory:mix(c,cloud>0?0x453324:0xafbc75,.43*abs(cloud));
  if(slender)c=mix(c,silver?0xffc3b7:0xadffe4,max(0,.49-.5*abs(f)));
  if(slender&&abs(f-.04)<.14)c=mix(c,0xf2faff,.82);
  return c;
 }
 h.patch(far?16:44,far?48:132,(u,o)=>{const x=xat(u),[a,b,c]=body(x);return [x,c+a*sin(o),b*cos(o)]},paint);
 const [ry,rz,cy]=body(fx);
 h.eyes(fx,fy,rz*sqrt(max(.02,1-((fy-cy)/ry)**2)),eye,rock?0xf5a749:ice?0xb8dedf:0xffde91);
 for(const s of [-1,1]){
  const gap=ice?.151:wolf?.097:lump?.075:.052;
  h.tube([point(nose-gap,-.19,s,.0015),point(nose-gap*.52,-.28,s,.0015),point(nose-.007,-.18,s,.001),[nose,-.003+(ice?-.018:0),0]],.0039,dark,8,19,.84);
  const finX=lump?.218:ice?.109:rock?.15:.199,fw=slender?.062:wolf?.09:.118,reach=slender?.091:.159;
  const [r,w]=body(finX);
  wing(flippers,s,[[w*.76,.025,.012,finX,-.17*r],[w+.043,.51*fw,.016,finX-.048,-.38*r],[w+reach*.81,.73*fw,.013,finX-.097,-.64*r],[w+reach,.01,.002,finX-.129,-.76*r]],
   (x,y,z)=>mix(fin,rock?0xffcf85:0xd6ffff,.31+.2*cos((x+abs(z))*119)),22,6);
  if(!lump&&!wolf)wing(h,s,[[.008,.027,.01,slender?.028:.178,-height*.79],[.04,.059,.009,slender?-.037:.104,-height*1.18],[.064,0,0,slender?-.097:.021,-height*1.39]],fin);
  if(ice)for(const x of [.196,.254])h.tube([point(x,.37,s),point(x-.018,.01,s),point(x-.06,-.53,s)],.011,0x414552,9,18,.49);
  if(rock)for(const [x,y] of [[.151,.2],[.193,.06],[.175,-.18],[.196,.38]]){
    const [a,b,c]=point(x,y,s);h.ell(a,b,c,.010,.01,.009,0x372626,10);
  }
  if(lump)for(const q of [.63,.065,-.48])for(let j=0;j<9;j++){
    const x=-.183+j*.047,y=q+.12*sin(6*x+1.2),[a,b,c]=point(x,y,s);
    h.ell(a,b,c,.018,.018,.017,q<0?0xbedda9:0x8dc58b,12);
  }
 }
 if(lump){
   h.ell(.158,-.183,0,.124,.023,.091,0xfbe8a6,26);
   h.ell(.158,-.196,0,.086,.014,.064,0x6f967b,20);
   for(let j=0;j<7;j++){const x=j*.042-.049;h.ell(x,body(x)[0],0,.029,.03,.021,0x659465);}
 }
 if(ice)h.tube([[.423,.011,0],[.459,.035,0],[.493,.062,0]],.014,0xceded5,10,13);
 function ribbon(a,b,H,sign=1,points=0){
  const start=xat(a),stop=xat(b);
  h.patch(far?6:14,far?22:92,(t,o)=>{
    const x=start+(stop-start)*t,k=(1+sin(o))*.5,w=pow(max(0,sin(t*PI)),.56);
    const ht=H*w*(1-(points?.17*abs(sin(points*PI*t)):0));
    return [x-.046*k*w,point(x,sign*.90,1)[1]+sign*ht*k,.006*w*cos(o)];
  },(x,y,z,o,t)=>mix(fin,ivory,.23+.17*cos(t*(points||9)*tau)),sign===1);
 }
 if(lump){ribbon(.47,.16,.091,1,8);ribbon(.37,.145,.072,-1,7)}
 else if(cap){ribbon(.56,.403,.074,1,9);ribbon(.204,.131,.029);ribbon(.31,.135,.04,-1,10)}
 else if(wolf){ribbon(.831,.041,.065,1,32);ribbon(.47,.056,.054,-1,20)}
 else {ribbon(.73,.596,ice?.136:rock?.087:.035,1,6);ribbon(.583,.09,ice?.097:rock?.059:.039,1,21);ribbon(.48,.095,.055,-1,20)}
 const tailSize=lump?.127:wolf?.056:ice?.096:.085;
 const fork=cap?.095:silver?.049:0;
 h.patch(far?10:22,far?14:38,(t,o)=>{
  const a=sin(o),sy=tailSize*(.29+.71*t),len=rear+.514;
  const span=fork?len-fork*(1-abs(a)):len*sqrt(1-.51*a*a);
  return [rear+.016-t*span,sy*a,(.015-.012*t)*cos(o)];
 },(x,y)=>mix(fin,ivory,.18+.15*sin(y*283)),true);
 const swim=flex(h.mesh(g,{side:THREE.DoubleSide,shininess:slender?57:21}),2,x=>[bend*pow(max(0,.27-x)/.77,wolf?1.4:2.26),-(wolf?8.5:5)*x],pace);
 const wave=flex(flippers.mesh(g,{side:THREE.DoubleSide}),1,(x,y,z)=>[.019*abs(z)/.25,4*x],pace*(lump?1.32:.72));
 return t=>{swim(t);wave(t)};
}
function valves(g,south){
 // Two curved shells joined at the rear, one hinge for both levels of detail.
 const base=new Skin(),lid=new Skin(),coarse=low(),w=south?.495:.407;
 const hinge=-.387,level=south?.068:.107,grooves=south?11:32;
 for(const side of [-1,1]){
  const h=side>0?lid:base;
  const rim=theta=>.535+.384*cos(theta);
  h.patch(coarse?66:196,coarse?11:35,(t,a)=>{
    const r=rim(a)*t,ridge=.5+.5*cos(grooves*a);
    const depth=sin(PI*t)*(south?.048:.086)+.009+ridge*t*(south?.009:.02)+.009*pow(t,7);
    return [hinge+r*cos(a)+.009*ridge*t,level+side*depth,r*sin(a)*w/.651];
  },(x,y,z,a,t)=>{
    const streak=.5+.5*cos(grooves*a);
    let tint=south?mix(0x7e244c,0xd37980,.27+.41*streak):mix(0xa33530,0xffbb73,.22+.64*streak);
    tint=mix(tint,south?0xffd7b7:0xffdeb0,(south?.36:.17)*pow(cos(t*PI*14),8));
    return mix(tint,ivory,max(0,t-.946)*15);
  },side>0);
  for(const d of [-1,1]){
   const l=south?.151:d===1?.239:.134;
   wing(h,d,[[.01,.052,.016,hinge,level],[l*.6,.065,.012,hinge+.011,level+side*.007],[l,.02,.007,hinge-.03,level+side*.012]],south?0xa25062:0xf9a667);
  }
 }
 base.ell(.038,level,0,.318,.043,w*.69,0xf6ae63,19);
 for(let j=-9;j<=9;j++){
  const a=.119*j,r=.535+.384*cos(a);
  base.ell(hinge+.953*r*cos(a),level+.007,.957*r*sin(a)*w/.651,.009,.008,.009,0x226396,8);
 }
 base.mesh(g,{side:THREE.DoubleSide,shininess:28});
 const shell=lid.mesh(g,{side:THREE.DoubleSide,shininess:34});
 return t=>{
   const a=.051+(south?.068:.082)*(.5+.5*sin(t*(south?.89:1.33)))**3;
   shell.rotation.z=a;
   shell.position.set(hinge*(1-cos(a))+level*sin(a),level*(1-cos(a))-hinge*sin(a),0);
 };
}
function urchin(g,south){
 const h=new Skin(),spines=new Skin(),n=low()?(south?81:121):(south?207:371);
 const W=south?.231:.333,H=south?.227:.218,y0=H+.014;
 h.ell(0,y0,0,W,H,W,south?0x9c264f:0x64814c,34,24);
 const turn=2.39996322973;
 for(let i=0;i<n;i++){
   const q=(i+.6)/n*1.47-.47,z=sqrt(1-q*q),a=turn*i;
   const dx=z*cos(a),dz=z*sin(a),L=(south?.244:.136)*(.81+.17*cos(37*a));
   const at=u=>[dx*(W*.94+L*u),y0+q*(H*.94+L*u),dz*(W*.94+L*u)];
   const tint=south?mix(0xb3305c,0xe25176,.5+.5*sin(i)):mix(0x467656,0xa4ab49,.5+.5*sin(i));
   spines.tube([at(0),at(.63),at(1)],south?.011:.012,
    (x,y,z,o,t)=>mix(tint,ivory,max(0,(t-(south?.62:.85))*3)),7,6,.22);
   if(!low()&&i%3===0)h.ell(...at(.17),.018,.018,.018,south?0xfa8075:0xe5de92,8);
 }
 h.mesh(g);
 return flex(spines.mesh(g),0,(x,y,z)=>[.019*max(0,hypot(x,y-y0,z)/W-1),14*z+9*y],south?.92:1.24);
}
function star(g){
 const h=new Skin(),far=low(),scarlet=0xd34236;
 const radius=a=>.257+.218*pow(.5+.5*cos(5*a),1.74);
 const surface=(u,a)=>.076+.065*(1-u*u)+.017*u*cos(5*a);
 h.patch(far?60:170,far?13:37,(t,a)=>{
  const u=sin(t*PI),r=u*radius(a);
  return [r*cos(a),t<.5?surface(u,a)*(.5+.5*sqrt(1-u*u)):.016+.02*u,r*sin(a)];
 },(x,y,z,a,t)=>mix(t>.51?0xe6834e:scarlet,0xffc276,(.5+.5*sin(84*x)*cos(87*z))*.38+max(0,1-abs(.5-t)*23)*.36),true);
 for(let j=0;j<(far?36:138);j++){
  const a=j*2.39996,u=sqrt(j/(far?36:138))*.958,r=u*radius(a);
  h.ell(r*cos(a),surface(u,a)*(.5+.5*sqrt(1-u*u)),r*sin(a),.009,.009,.009,0xf5623c,7);
 }
 for(let arm=0;arm<5;arm++){
  const a=arm*tau/5;
  for(let j=1;j<12;j++){
   const r=j*.039;
   h.ell(r*cos(a),surface(j*.081,a)*(.5+.5*sqrt(1-(j*.081)**2)),r*sin(a),.012,.011,.012,0xff9b65,8);
  }
 }
 h.ell(.092,.144,.066,.028,.012,.028,0xffdecc,18);
 return flex(h.mesh(g,{side:THREE.DoubleSide}),1,(x,y,z)=>[.017*max(0,(hypot(x,z)-.26)*4),11*x+7*z],.86);
}
function spider(g){
 const h=new Skin(),legs=new Skin(),claw=new Skin(),ochre=0xbd6848,tip=0x672e30;
 h.loft([[-.236,0,0,.116],[-.19,.056,.116,.131],[-.071,.094,.161,.153],[.067,.082,.115,.148],[.179,.047,.068,.141],[.214,.02,.022,.145]],
  (x,y,z)=>mix(0xb4694e,0xea985b,.48+.22*cos(76*x)+.21*sin(69*z)),0,35,7);
 for(const s of [-1,1]){
  h.tube([[.163,.15,.023*s],[.216,.156,.022*s],[.263,.185,.04*s]],.02,0xcc815b,10,10);
  h.tube([[.14,.154,.053*s],[.167,.183,.078*s]],.018,ochre,10,8,.79);
  h.ell(.17,.19,.08*s,.018,.018,.017,dark,14);
  h.ell(.177,.198,.09*s,.004,.004,.004,ivory,8);
  for(let k=0;k<5;k++){
   h.ell(-.15+k*.055,.227-.004*abs(k-2)**2,.043*s,.018,.019,.018,0xf1ad7c,11);
   h.ell(-.12+k*.05,.192,.105*s,.014,.016,.014,0xb5603e,10);
  }
  for(let k=0;k<4;k++){
   const x=.064-.07*k,reach=.238-.15*k,span=.466-.032*k;
   const root=[x,.133,s*.102],a=[x+reach*.42,.264,s*span*.68],b=[x+reach*.67,.13,s*span*.91],c=[x+reach*.77,.009,s*span];
   for(const [v,w,d] of [[root,a,.021],[a,b,.016],[b,c,.013]]){
     legs.tube([v,w],d,(X,y,z,o,t)=>mix(ochre,t<.17?ivory:tip,t<.17?.65:.27*t),9,8,w===c?.1:.78);
     legs.ell(...v,d*1.14,d*1.11,d*1.12,ochre,10);
   }
  }
  const path=[[.11,.126,.06*s],[.191,.095,.205*s],[.288,.119,.187*s],[.34,.133,.169*s]];
  h.tube(path,.028,0xc1704f,12,18,.9);
  h.ell(.349,.132,.162*s,.052,.039,.033,0xdc845e,18);
  h.tube([[.362,.124,.162*s],[.424,.11,.14*s],[.458,.126,.125*s]],.018,ivory,10,14);
  claw.tube([[.366,.148,.162*s],[.412,.164,.143*s],[.458,.142,.125*s]],.015,ivory,10,14);
 }
 h.mesh(g);
 const walk=flex(legs.mesh(g),0,(x,y,z)=>[.021*max(0,abs(z)-.124),29*x+7*z],1.35);
 const pinch=flex(claw.mesh(g),1,(x,y,z)=>[max(0,x-.371)*.14,3*z],1.98);
 return t=>{walk(t);pinch(t)};
}
});

