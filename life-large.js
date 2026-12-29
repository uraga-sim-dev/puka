// Twenty-four original, articulated silhouette studies. Units (m) are guide values.
// The selected locations and depths are illustrative. See LIFE-LARGE.md.
'use strict';
(window.PukaLifePacks??=[]).push(({add,Skin,wing,dorsal,flex,mix,honey,low})=>{
const {sin,cos,abs,max,min,sqrt,PI,exp}=Math, sat=x=>min(1,max(0,x)),sq=x=>x*x;
const noaa='https://www.fisheries.noaa.gov/species/',florida='https://www.floridamuseum.ufl.edu/discover-fish/species-profiles/';
const group=(cat,build)=> (id,ja,en,latin,size,max,sites,depth,slug,jaText,enText,months=[])=>{
 const url=slug.startsWith('https:')?slug:build===shark||build===ray?florida+slug+'/':noaa+slug;
 add({id,ja,en,latin,size,min:1,max,sites,depth,cat,jaText,enText,url,build,months});
};
const S=group('サメ',shark),R=group('エイ',ray),T=group('ウミガメ',turtle),W=group('クジラ',whale),D=group('イルカ',whale),P=group('アザラシ',seal);
S('blueShark','ヨシキリザメ','Blue shark','Prionace glauca',2.6,270,
 'kumano uraga sea-shelf med azores monterey peru bermuda sargasso brazil falkland nz hawaii sri cape benguela goree mariana',36,'blue-shark',
 '長くとがった胸びれと、細くのびた鼻先。背びれが少しうしろにあるのも見つけてね。','Look for the long, tapered nose and extremely long pointed side fins. The first dorsal fin sits well back.');
S('tigerShark','イタチザメ','Tiger shark','Galeocerdo cuvier',3.4,150,
 'hawaii okinawa sea-shelf gbr fiji bermuda carib brazil red maldives sri seychelles galapagos goree',22,'tiger-shark',
 '丸く幅の広い鼻先をしているよ。トラのようなしまは、大きくなるとだんだんうすくなるよ。','A broad rounded nose and dark stripes are clues. The stripes fade as the shark grows.');
S('reefTip','ツマグロ','Blacktip reef shark','Carcharhinus melanopterus',1.35,30,
 'okinawa gbr fiji hawaii maldives red seychelles',5,'blacktip-reef-shark',
 'ひれの先が黒く、そのすぐ下に白い帯があるよ。サンゴ礁の浅い海でくらすサメだよ。','Look for black fin tips edged with white. This shark often swims in shallow reef waters.');
S('basking','ウバザメ','Basking shark','Cetorhinus maximus',7,180,
 'monterey med iceland azores kumano nz uraga',14,'basking-shark',
 '頭をぐるりと囲むような大きなえらの切れ目があるよ。ゆったりと泳ぎながら小さなプランクトンをこし取るんだ。','Five large gill slits almost encircle its head. It swims slowly and filters tiny plankton.');
R('southernRay','サザンスティングレイ','Southern stingray','Hypanus americanus',1.1,35,
 'carib bermuda',6,'southern-stingray',
 'ひし形の体の上に目が出ているよ。目のうしろにある穴は、水を取りこむ入り口だよ。','The eyes rise above the diamond-shaped disc. The holes just behind them take in water.');
R('blueRay','ルリホシエイ','Bluespotted ribbontail ray','Taeniura lymma',.27,25,
 'red gbr maldives seychelles',7,'bluespotted-ribbontail-ray',
 '丸みのある体に、るり色の水玉。尾の両わきには青い線があるよ。','Blue dots cover a rounded disc. A pair of blue lines follows the sides of the tail.');
R('eagleRay','大西洋のマダラトビエイの仲間','Atlantic spotted eagle ray','Aetobatus narinari',1.6,50,
 'bermuda carib brazil',8,'spotted-eagle-ray',
 'とがった翼のようなひれに白い水玉。前に出た鼻先はカモのくちばしのような形だよ。','Pale spots cover long, pointed wings. Notice the duckbill-like snout projecting from the head.');
R('cowRay','ウシバナトビエイの仲間','Cownose ray','Rhinoptera bonasus',.91,38,
 'carib brazil',7,'cownose-ray',
 '頭の前にくぼみがあって、ウシの鼻のように左右に分かれて見えるよ。','A notch at the front separates the two lobes that give this ray its name.');
T('greenTurtle','アオウミガメ','Green turtle','Chelonia mydas',1.05,48,
 'okinawa sea-shelf gbr fiji hawaii maldives seychelles galapagos red carib bermuda med ascension sri brazil',6,'green-turtle',
 '大きなこうらに小さな頭。背中の真ん中にこうらの板が五つならぶよ。','A small head peeks out from a broad shell. Five large shields run along the middle of its back.');
T('hawksbill','タイマイ','Hawksbill turtle','Eretmochelys imbricata',.79,35,
 'seychelles okinawa gbr fiji red maldives carib',9,'hawksbill-turtle',
 'タカのくちばしのような、とがった口が目印。こうらの板が重なって、ふちがぎざぎざだよ。','Look at the pointed, hawk-like beak and overlapping shell plates with a jagged edge.');
T('leatherback','オサガメ','Leatherback turtle','Dermochelys coriacea',1.65,470,
 'peru monterey hawaii fiji kumano sri carib bermuda azores brazil goree sargasso nz',38,'leatherback-turtle',
 'こうらは皮ふでおおわれているよ。たてに走る七本のすじをさがしてみよう。','Skin covers this turtle’s shell. Look for seven raised ridges running along its back.');
T('oliveRidley','ヒメウミガメ','Olive ridley turtle','Lepidochelys olivacea',.65,66,
 'sri peru galapagos gbr brazil goree',13,'olive-ridley-turtle',
 '上から見ると、少しハートに似たこうらだよ。左右にならぶ板の枚数にはちがいがあるんだ。','Seen from above, the shell looks heart-shaped. The number of plates on each side can vary.');
W('spermWhale','マッコウクジラ','Sperm whale','Physeter macrocephalus',14,960,
 'azores kumano med mariana tonga hawaii monterey peru nz bermuda sargasso brazil cape sri seychelles maldives java',430,'sperm-whale',
 '四角い頭は体の長さの三分の一ほど。息をする穴は頭の左上にひとつだけあるよ。','Its massive head takes up about a third of its length. There is a single blowhole on the left side of the forehead.');
W('beluga','シロイルカ（ベルーガ）','Beluga whale','Delphinapterus leucas',4.1,145,
 'beaufort baffin barents kara laptev chukchi',12,'beluga-whale',
 'おでこは丸く、大人になると体が白くなるよ。背びれのかわりになだらかなすじがあるんだ。','A rounded forehead and a low ridge in place of a dorsal fin are clues. Adults turn white.');
W('blueWhale','シロナガスクジラ','Blue whale','Balaenoptera musculus',25,180,
 'antarctic weddell ross amundsen davis bell drake',24,'blue-whale',
 '世界でいちばん大きな動物。長い体の青みがかったまだら模様は、一頭ずつちがうよ。','The world’s largest animal has a long body with blue-grey markings that differ from whale to whale.',[12,1,2]);
W('bowhead','ホッキョククジラ','Bowhead whale','Balaena mysticetus',15,140,
 'baffin beaufort chukchi barents',16,'bowhead-whale',
 '大きく弓のように曲がった頭と、白いあごを見てね。背びれがなく、氷のそばでくらすよ。','Its great curved head and white chin are unmistakable. It has no dorsal fin and lives near sea ice.',[6,7,8]);
D('commonDolphin','マイルカ','Short-beaked common dolphin','Delphinus delphis',2.1,120,
 'med uraga kumano sea-shelf monterey azores bermuda goree nz cape peru',12,'short-beaked-common-dolphin',
 '横から見ると、黄色っぽいもようと灰色のもようが砂時計のようにつながっているよ。','Two patches meet like an hourglass on its side, yellow in front and grey behind.');
D('spinner','ハシナガイルカ','Spinner dolphin','Stenella longirostris',1.78,95,
 'hawaii okinawa gbr fiji maldives red seychelles sri carib',11,'spinner-dolphin',
 'くちばしは細く、すっと長くのびるよ。背中からおなかにかけて色が三段に分かれているね。','The beak is long and thin. Look for three bands of colour from its back down to its belly.');
D('whiteSide','カマイルカ','Pacific white-sided dolphin','Lagenorhynchus obliquidens',2.2,125,
 'uraga kumano monterey',11,'pacific-white-sided-dolphin',
 '短いくちばしと、かまのように曲がった大きな背びれ。白いわき腹が光って見えるよ。','A short beak, strongly curved dorsal fin and pale sides help identify this dolphin.');
D('risso','ハナゴンドウ','Risso’s dolphin','Grampus griseus',3.1,295,
 'kumano med sea-shelf monterey hawaii azores bermuda carib maldives sri nz',55,'rissos-dolphin',
 'おでこは丸く、真ん中にたてのみぞがあるよ。背びれは高く、先がうしろに曲がるよ。','A vertical groove runs down its rounded forehead. Its high dorsal fin curves backwards.');
P('harpSeal','タテゴトアザラシ','Harp seal','Pagophilus groenlandicus',1.67,140,
 'barents baffin iceland',13,'harp-seal',
 '大人の背中には、楽器のハープに似た黒い模様が出るよ。顔も黒く見えるね。','Look for the dark face and harp-shaped marking on the back of this adult.');
P('ringSeal','ワモンアザラシ','Ringed seal','Pusa hispida',1.28,72,
 'kara beaufort baffin barents laptev chukchi',11,'ringed-seal',
 '短い鼻と丸い体。背中やわき腹には、白っぽい輪の模様がたくさんあるよ。','A short nose and plump body go with many pale rings on the back and sides.');
P('beardSeal','アゴヒゲアザラシ','Bearded seal','Erignathus barbatus',2.3,135,
 'chukchi barents beaufort kara laptev',16,'bearded-seal',
 '鼻のまわりから長い白いひげがのびているよ。海の底を調べるのに役立つんだ。','The long white whiskers on its muzzle help it feel along the sea floor.');
P('weddellSeal','ウェッデルアザラシ','Weddell seal','Leptonychotes weddellii',3,280,
 'davis antarctic ross weddell amundsen bell',12,'https://www.antarctica.gov.au/about-antarctica/animals/seals/weddell-seal/',
 '南極の海にくらすよ。体にくらべて頭は小さく、背中は灰色のまだら模様だよ。','A small head, broad body and dappled grey back are clues to this Antarctic seal.');


// Shared tail wave. A shark bends laterally, cetaceans drive their horizontal flukes vertically.
function swim(mesh,axis,speed,amount){
 const beat=flex(mesh,axis,(x,y,z)=>[amount*sq(sat((.19-x)/.69)),4.6*x+.71*y-.58*z],speed);
 return t=>{beat(t);mesh.rotation.x=.033*sin(t*speed*.48);mesh.rotation.z=.019*sin(t*speed*.63);};
}
function shark(g,id){
 const h=new Skin(),blue=id==='blueShark',tiger=id==='tigerShark',tip=id==='reefTip',bask=id==='basking';
 const ink=0x14223a,back=blue?0x115592:tiger?0x637272:tip?0x8b7961:0x495356;
 const side=blue?0x61b9d7:tiger?0xaeb9a9:tip?0xd5b994:0x8c8981;
 const profile=[
  [-.346,0,0],[-.327,.018,.014],[-.278,.021,.019],[-.204,.034,.029],[-.074,.057,.05],[.07,.073,.066],[.201,.076,.067],
  [.295,.067,.057],[.361,.055,.05],[.425,.039,.039,.003],[.478,.018,.021,.012],[.497,0,0,.014]
 ];
 let f=blue?.8:tiger?1.17:bask?1.28:1;
 for(const v of profile){v[1]*=f;v[2]*=f}
 if(tiger||tip){
  const w=tiger?1:.73;
  profile.splice(8,4,[.393,.058*w,.067*w],[.453,.035*w,.056*w,.002],[.486,.017*w,.036*w,.007],[.497,0,0,.007]);
 }
 if(bask)profile.splice(8,4,[.378,.069,.067],[.431,.047,.046,.009],[.472,.024,.024,.028],[.498,0,0,.036]);
 h.loft(profile,(x,y,z,a)=>{
  const q=sin(a);let c=mix(back,side,(.73-q)*.83);
  if(tiger){
   const flank=sat((.372-x)*10)*sat((x+.32)*12),w=sin(x*129+5*y+cos(79*y+x*22)*.63+.37*sin(x*213));
   c=mix(c,0x273a46,sat((w-.25)*2.6)*sat(.8+q+.28*sin(78*x))*flank*.78);
  }
  if(tip)c=mix(c,0xfff5dd,sat(.65-abs(q+.22+x*.75)*4));
  return mix(c,bask?0xcec8ac:0xf7f9ef,(-.46-q+.07*sin(24*x))*14);
 },0,52,tiger?16:8);
 const fin=(x,y,z,a,t)=>tip?t>.72?ink:t>.61?0xfbfce6:back:mix(back,side,.36*t+.12*sin(141*x+27*z));
 const dx=blue?-.057:tip?.05:.02;
 dorsal(h,[[.048*f,.086,.022,dx],[.096*f,.049,.013,dx-.002],[.14*f,.021,.006,dx-.026],[.154*f,0,0,dx-.052]],fin,24,7);
 dorsal(h,[[.021*f,.041,.009,-.217],[.054*f,.019,.005,-.218],[.071*f,0,0,-.237]],fin);
 dorsal(h,[[-.021*f,.033,.009,-.213],[-.046*f,.018,.005,-.22],[-.059*f,0,0,-.24]],side);
 for(const s of [-1,1]){
  const ny=(bask?.155:blue?.086:.109)*s,tx=bask?-.464:-.427;
  if(s<0)dorsal(h,[[.01,.046,.013,-.333],[ny*.38,.035,.011,-.361],[ny*.84,.017,.004,tx+.03],[ny,0,0,tx]],fin,20,6);
  else dorsal(h,[[-.007,.047,.016,-.339],[.046,.041,.009,-.372],[.109,.031,.006,-.434],[.138,.019,.003,-.468],[bask?.181:.158,0,0,-.505]],fin,20,6);
  const reach=blue?.289:tiger?.195:.223;
  wing(h,s,[[.032,.062,.013,.169,-.032*f],[.084,.054,.014,.131,-.047*f],[reach*.74,.029,.007,.062,-.068*f],[reach,0,0,blue?-.083:-.018,-.082*f]],fin,28,6);
  wing(h,s,[[.023,.037,.011,-.127,-.031*f],[.061,.021,.007,-.152,-.048*f],[.079,0,0,-.184,-.046*f]],fin);
  for(let j=0;j<5;j++){
   const x=.182+j*(bask?.033:.016);
   const pts=[];
   for(let i=0;i<10;i++){
    const a=(i/9-.5)*(bask?2.62:1.31);
    const X=x+.006*cos(2*a);
    const h=(.076-.102*max(0,x-.213))*f,w=(.067-.106*max(0,x-.212))*f;
    pts.push([X,h*sin(a),s*(w*cos(a)+.001)]);
   }
   h.tube(pts,bask?.005:.0023,0x253442,7,15,.74);
  }
  const xx=blue?.436:tiger||tip?.464:.433;
  const ww=tiger?.051:tip?.039:blue?.024:.038;
  h.tube([[xx-.063,-.02,.89*s*ww*1.27],[xx-.033,-.021,s*ww],[xx,-.015,s*ww*.71],[xx+.009,-.013,0]],.0027,ink,7,14,.64);
 }
 h.eyes(blue?.381:tiger||tip?.412:.397,.015,blue?.036:tiger?.063:tip?.046:.059,bask?.005:blue?.013:.009,blue?0xacc2cc:0xb29863);
 return swim(h.mesh(g,{shininess:27}),2,bask?.92:tiger?1.57:2.36,bask?.079:.122);
}
function ray(g,id){
 const h=new Skin(),blue=id==='blueRay',eagle=id==='eagleRay',cow=id==='cowRay',wide=eagle||cow;
 const back=blue?0xcca251:eagle?0x234862:cow?0x876447:0x736960;
 const belly=0xfff2d4;
 const paint=(x,y,z,o)=>{
  if(cos(o)<0)return mix(belly,back,sat((abs(z)-.42)*10)*.55);
  const shade=mix(back,blue?0xf4c77e:eagle?0x5c999f:0xc7a77d,.4+.23*sin(x*21+sin(z*34))+.05*cos(z*92));
  if(!blue&&!eagle)return shade;
  const s=blue?10:17;
  const d=honey(x*s+.09*cos(z*42),z*s+.09*sin(44*x+z*7));
  const r=(blue?.21:.191)+.078*cos(z*39+x*48);
  const edge=mix(shade,blue?0x193774:0xd8e7ec,((r+.067)-d)*22);
  return mix(edge,blue?0x1dd9fa:0xe6fbfd,(r-d)*19);
 };
 const bulge=blue?.062:.069;
 const rows=wide?[[0,.174,.071,.038],[.069,.187,.054,.028],[.109,.162,.042,.018],[.214,.11,.016,-.009],[.394,.043,.009,-.085],[.477,.013,.004,-.139],[.5,0,0,-.161]]:
  blue?[[0,.278,.061,.015],[.099,.266,.057,.012],[.176,.231,.032,.006],[.24,.172,.013,.01],[.282,.102,.007,.017],[.301,0,0,.015]]:
       [[0,.273,.072,.017],[.113,.242,.055,.01],[.213,.163,.022,-.012],[.313,.08,.009,-.024],[.378,.014,.004,-.047],[.385,0,0,-.048]];
 for(const s of [-1,1]){
  wing(h,s,rows,paint,blue||eagle?128:64,blue||eagle?19:11);
  if(wide){
   if(cow)h.loft([[.114,.039,.038,.003,s*.037],[.174,.057,.057,.005,s*.041],[.224,.036,.044,.008,s*.04],
    [.245,.024,.035,.004,s*.041],[.261,.006,.019,-.007,s*.043],[.264,0,0,-.01,s*.042]],(x,y,z)=>y<-.012?belly:back);
   if(eagle&&s===1)h.loft([[.114,.042,.071],[.174,.057,.098,.005],[.224,.036,.069,.008],
    [.247,.018,.046,.004],[.275,.009,.035,-.005],[.288,0,0,-.009]],(x,y,z)=>y<-.012?belly:back);
  }else{
   h.ell(.127,.047,.064*s,.061,.036,.028,back);
   h.ell(.101,.078,.063*s,.02,.006,.012,0x142c34);
  }
  for(let j=0;j<5;j++){
   const x=.06-j*.019;
   const y=-bulge*(1-.68*sq((x-.016)/.248));
   h.tube([[x,y,.025*s],[x-.004,y+.005,.046*s],[x-.007,y+.009,.064*s]],.0027,0x776f69,6,9,.67);
  }
 }
 h.eyes(wide?.183:.151,wide?.021:.076,wide?.092:.075,wide?.011:.013,blue?0xf0ba61:0xe6c890);
 if(wide)dorsal(h,[[.015,.042,.014,-.114],[.044,.025,.007,-.137],[.067,0,0,-.168]],back);
 const tip=wide?-.75:-.72;
 h.loft([[tip,0,0,-.028],[tip+.02,.004,.004,-.029],[-.55,.007,.007,-.021],[-.306,.012,.012,-.016],[-.204,.022,.021,-.009],[-.075,.041,.037]],(x,y,z,o)=>blue?mix(back,0x2caeff,2.7-5*abs(sin(o))):back,0,18,5);
 if(blue)dorsal(h,[[-.012,.132,.006,-.495],[-.031,.112,.005,-.512],[-.042,.069,.004,-.54],[-.049,0,0,-.577]],0x60a4cb);
 const m=h.mesh(g,{shininess:18});
 const wave=flex(m,1,(x,y,z)=>[(wide?.156:.061)*sq(sat((abs(z)-.076)/(wide?.425:.224)))+.024*sat(-.56-x),wide?x*2.45-abs(z)*2.78:x*10+abs(z)*5],wide?1.56:2.4);
 return t=>{wave(t);m.rotation.x=.28+.125*sin(t*.76);m.rotation.z=.047*cos(t*.8)};
}


// A dome with a flatter plastron. Scute boundaries follow the narrowing shell.
// Leatherbacks have seven raised ridges in place of a tiled surface.
function turtle(g,id){
 const h=new Skin(),leather=id==='leatherback',hawk=id==='hawksbill',ridley=id==='oliveRidley';
 const olive=ridley?0x777f54:hawk?0x8a410f:0x795627;
 const tan=hawk?0xe29629:ridley?0xa4a57c:0xc09956,ink=leather?0x202837:hawk?0x472714:0x45442d;
 const cream=leather?0xa4a8ab:hawk?0xffdb8c:0xefe3b2;
 const skin=(x,y,z,a,t)=>{
  const d=honey(x*26+sin(y*96)*.11,(abs(z)+y*.56)*27);
  if(leather)return mix(ink,0xf4e2e1,(.16-d+.09*cos(x*15-z*39))*9);
  return mix(ridley?0x697453:ink,cream,(d-.36)*10+sat(-y*16-.3));
 };
 const width=leather?.205:ridley?.282:.26;
 const nside=ridley?6:4;
 const scute=(t,a)=>{
  const w=abs(cos(a)),b=sin(t*PI);
  if(w>.93)return (t*12)%1;
  const limit=.403-.18*(1-b)+.066*cos(t*10*PI);
  return w<limit?(t*5+.08*w)%1:(t*nside+.38*(w-.5)+.075)%1;
 };
 h.patch(low()?48:124,low()?31:118,(t,a)=>{
  const u=2*t-1,v=cos(a),q=sin(a),r=sqrt(max(0,1-u*u));
  const w=width*r*(leather?.925+.313*u:ridley?1+.34*u:1+.091*u);
  const crest=leather?.017*sat((cos((a-PI*.5)*14)-.05)/.95):hawk?.011*(1-scute(t,a)):0;
  const serrated=hawk?.009*sat(-u*2+.7)*sat((abs(v)-.82)*10)*sin(78*t):0;
  return [-.085+.366*u,-.022+(q>0?q*(.159*r+crest*r):q*.068*r),v*(w+serrated+crest*r*.52)];
 },(x,y,z,a,t)=>{
  if(sin(a)<0)return mix(cream,olive,sq(cos(a))*.36);
  if(leather)return mix(skin(x,y,z),0x959ca8,sat(cos((a-PI*.5)*14))*.68);
  const w=abs(cos(a)),b=scute(t,a);
  const line=min(abs(w-.93),abs(w-(.403-.18*(1-sin(t*PI))+.066*cos(t*10*PI))),min(b,1-b)*.68);
  const fleck=.47+.19*sin(x*82+3*sin(66*z))+.25*cos(86*z+8*sin(38*x))+.14*sin(186*x+122*z);
  const c=mix(olive,tan,fleck);
  return mix(ink,mix(c,cream,sat((.081-line)*12)*.77),line*33);
 });
 h.loft([[.14,.031,.054,-.031],[.276,.045,.061,-.022],[.328,.058,.064,-.006],[.39,.076,.077,.011],[.43,.065,.064,.013],[.463,.036,.046,-.005],[.478,0,0,-.015]],skin,0,46,9);
 h.loft([[.401,.028,.067,-.017],[.444,.029,.057,-.011],[.478,.023,.031,-.012],[hawk?.511:.492,.012,.014,hawk?-.026:-.019],[hawk?.514:.496,0,0,hawk?-.047:-.022]],(x,y,z)=>mix(cream,ink,sat(y*25+.36)),0,30);
 h.eyes(.422,.025,.066,.016,leather?0x878592:0xcba165);
 for(const s of [-1,1]){
  h.ell(.471,.009,.017*s,.007,.004,.005,0x202027);
  h.tube([[.409,-.019,.067*s],[.451,-.026,.054*s],[.47,-.025,.037*s],[hawk?.499:.49,-.024,.01*s]],.0036,0x31232a);
  const reach=leather?.61:ridley?.437:.478;
  wing(h,s,[[.086,.048,.031,.186,-.037],[.186,.059,.035,.197,-.042],[.249,.072,.024,.17,-.062],[reach*.75,.065,.016,.114,-.091],[reach*.91,.038,.009,.047,-.135],[reach,0,0,-.039,-.187]],skin,44,11);
  wing(h,s,[[.085,.061,.024,-.285,-.047],[.162,.094,.021,-.314,-.048],[.221,.057,.011,-.359,-.041],[.245,0,0,-.409,-.032]],skin,26,8);
  if(!leather)h.tube([[.215,-.059,.289*s],[.226,-.057,.293*s],[.235,-.069,.297*s]],.0052,cream);
 }
 h.loft([[-.49,0,0,-.039],[-.436,.016,.021,-.049],[-.338,.031,.032,-.055]],skin);
 const m=h.mesh(g,{shininess:16});
 const flap=flex(m,1,(x,y,z)=>[.54*max(0,abs(z)-.235)*sat((x+.231)*6),x*4.6-abs(z)*2.4],ridley?2.14:leather?1.25:1.67);
 return t=>{flap(t);m.rotation.x=.082*sin(t*.85);m.rotation.z=.036*cos(t*.9)};
}

// The nose profiles, jawlines, fin stations and flank markings are independent.
// Forehead profiles are separate from the lower jaw in the two large-headed whales.
function whale(g,id){
 const h=new Skin(),sperm=id==='spermWhale',bow=id==='bowhead',blue=id==='blueWhale',white=id==='beluga';
 const common=id==='commonDolphin',spinner=id==='spinner',pac=id==='whiteSide',risso=id==='risso';
 const dolphin=common||spinner||pac||risso;
 const dark=white?0xdbedf5:blue?0x487286:sperm?0x414b5a:bow?0x243242:dolphin&&!risso?0x172538:0x495869;
 const silver=white?0xfffcf3:blue?0x86adbc:sperm?0x77838e:bow?0x43556b:0xb9cad4,light=0xf1f6e6;
 const marks=(x,y,z,a,t)=>{
  const q=sin(a),u=abs(z);
  if(sperm){
   const crease=sin(230*x+3*cos(61*y+20*x));
   return mix(dark,silver,.45-.27*q+.19*crease*sat((.16-x)*13));
  }
  if(bow)return mix(dark,silver,.42+.2*cos(x*26+y*39)-q*.27);
  if(white)return mix(dark,silver,.46+.32*q+.13*sin(x*10));
  if(blue){
   const fleck=honey(x*23+sin(71*y)*.16,(y+.64*u)*41+.33*cos(72*x));
   const ground=mix(dark,silver,.47-.29*q+.29*cos(79*x+sin(72*z))+(.4-fleck)*.91);
   return mix(ground,0xcbe1de,sat((-q-.54)*2));
  }
  if(risso){
   const streak=sat((sin(211*(x+.77*y)+.45*cos(y*57))-.88)*9)*sat(.37+cos(x*67-y*92));
   return mix(mix(dark,silver,.48+.42*sat(x*3+.2)+.04*sin(x*48)),light,.68*streak-.32*q);
  }
  if(pac){
   const blaze=exp(-sq((q-.58-.22*sin(x*9))*8))*sat((.35-x)*9);
   const band=sat((.32+.31*sin(11*x-.1)-q)*9)*sat((q+.51-.12*sin(x*11))*8);
   return mix(mix(dark,silver,.06+.65*blaze+.92*band),light,(-.55-q)*9);
  }
  if(common){
   const a1=x-.034;
   const bow=max(-.26,.45-1.8*exp(-abs(a1)*16));
   const c=mix(dark,a1>0?0xf7c65a:silver,sat((bow-q)*6)*sat((q+.18+2.7*abs(a1))*8));
   return mix(c,0xfffaea,(-.65-q+.05*cos(24*x))*10);
  }
  return mix(mix(dark,0x8a9fae,(.53-q-.12*sin(x*21))*8),light,(-.42-q)*10);
 };
 const f=blue?.86:bow?1.32:sperm?1.22:spinner?.82:white||risso?1.12:1;
 const profile=[[-.45,0,0],[-.418,.018,.019],[-.369,.022,.015],[-.288,.031,.022],[-.186,.045,.036],[-.093,.063,.052],[.023,.076,.068],[.113,.084,.073]].map(([x,y,z])=>[x,y*f,z*f]);
 if(sperm)profile.push([.184,.099,.088,.007],[.25,.088,.081,.022],[.418,.079,.077,.035],[.468,.067,.065,.037],[.49,.046,.042,.042],[.495,0,0,.045]);
 if(bow)profile.push([.224,.097,.088,.018],[.301,.081,.072,.045],[.379,.054,.053,.064],[.439,.039,.044,.063],[.485,.027,.026,.043],[.496,0,0,.037]);
 if(blue)profile.push([.215,.066,.062],[.324,.051,.061,-.003],[.404,.035,.052,-.01],[.471,.022,.034,-.013],[.502,0,0,-.009]);
 if(white||risso)profile.push([.227,.096,.083],[.323,.081,.071,-.002],[.383,.089,.073,.008],[.444,.073,.059,.001],[.467,.038,.039,-.015],[.485,0,0,-.023]);
 if(dolphin&&!risso)profile.push([.217,.077*f,.069*f],[.303,.068*f,.056*f],[.36,.058*f,.05*f],[.401,.035*f,.038*f,-.011],[.413,0,0,-.014]);
 h.loft(profile,marks,0,blue||risso?68:52,blue||risso?12:8);
 if(sperm||bow){
  const chin=bow?[[.15,.071,.077,-.031],[.221,.074,.094,-.044],[.33,.072,.103,-.034],[.422,.062,.084,-.022],[.476,.041,.046,-.008],[.487,0,0,.002]]:
   [[.162,.059,.077,-.038],[.219,.042,.067,-.05],[.344,.027,.032,-.055],[.43,.02,.02,-.051],[.453,0,0,-.046]];
  h.loft(chin,(x,y,z)=>mix(dark,bow?0xf2f0d9:0xb0aba1,sat((x-(bow?.356:.266))*14+sin(z*81)*.19)),0,48,7);
  if(sperm){
   h.ell(.449,.107,-.023,.017,.006,.009,0x242f37);
   for(let j=0;j<6;j++)h.ell(-.176-.033*j,.055-.0048*j,0,.024-j*.002,.014-j*.0014,.012,dark);
  }
  for(const s of [-1,1])h.tube(bow?[[.208,-.02,.089*s],[.267,.023,.069*s],[.358,.045,.056*s],[.439,.031,.043*s],[.478,.014,.021*s]]:[[.195,-.038,.076*s],[.239,-.046,.054*s],[.339,-.047,.032*s],[.432,-.04,.019*s]],.0031,0x18212d);
 }else if(blue){
  h.tube([[.245,.064,0],[.321,.05,0],[.414,.024,0],[.488,.005,0]],.0055,0x5e8492,8,27,.39);
  for(const s of [-1,1])for(let j=0;j<(low()?3:9);j++){
   const a=(j+.5)/(low()?3:9),X=[-.011,.121,.215,.324,.404,.471];
   const path=X.map((x,k)=>[x,[-.064,-.072,-.066,-.054,-.045,-.035][k]+[.032,.035,.031,.026,.019,.009][k]*(1-cos(a*1.3))*1.75,s*[.058,.063,.062,.061,.052,.034][k]*sin(a*1.3)]);
   h.tube(path,.0019,0x82a0ab,5,26,.64);
  }
 }else if(risso){
  h.tube([[.399,.094,0],[.442,.076,0],[.464,.043,0],[.473,.007,0],[.48,-.018,0]],.003,0x788998);
 }else{
  const tip=white?.504:pac?.453:spinner?.518:.497;
  h.loft([[.344,.033,.047,-.022],[.394,.028,.042,-.028],[tip-.017,.017,.019,-.026],[tip,0,0,-.026]],(x,y,z)=>white?0xf4f4ef:mix(dark,light,(-.029-y)*190));
  for(const s of [-1,1]){
   h.tube([[.358,-.027,.049*f*s],[.398,-.03,.041*s],[tip-.021,-.029,.021*s],[tip,-.026,0]],.0023,0x263a46);
   if(!white)h.tube([[.365,-.003,.049*f*s],[.311,.001,.057*f*s],[.251,-.018,.064*f*s],[.191,-.045,.064*f*s]],.0062,0x273340,7,20,.52);
  }
 }
 const eyes=sperm?[.191,-.029,.081,.005]:bow?[.203,-.03,.089,.005]:blue?[.26,-.019,.061,.0037]:white||risso?[.354,-.014,.071,.009]:[.323,-.004,.054*f,.008];
 h.eyes(...eyes,white?0xb6c4ca:0x435568);
 if(dolphin){
  const high=risso?.188:pac?.168:spinner?.145:.156;
  const curve=spinner?.018:pac||risso?.066:.052;
  dorsal(h,[[.057*f,.071,.019,-.018],[.103*f,.043,.012,-.016],[high*.88,.024,.007,-curve*.75],[high,0,0,-curve-.026]],(x,y,z)=>pac?mix(dark,silver,(-x-.014)*36):dark,24,8);
 }else if(blue)dorsal(h,[[.028,.041,.009,-.213],[.049,.015,.005,-.222],[.063,0,0,-.245]],dark);
 else if(sperm||white)h.loft([[-.289,0,0,.026],[-.137,.019,.014,.056],[sperm?-.098:-.031,sperm?.03:.017,.024,.072],[.064,0,0,.075]],dark);
 for(const s of [-1,1]){
  const reach=bow?.143:sperm?.135:blue?.128:white?.162:.171;
  const p=sperm?.126:bow?.127:blue?.18:.204;
  const round=bow||sperm||white;
  wing(h,s,[[.038,.043,.014,p,-.036*f],[.084,.043,.012,p-.052,-.067*f],[reach*.86,round?.039:.029,.009,p-(blue?.139:.101),-.092*f],[reach,0,0,p-(round?.135:.189),-.108*f]],(x,y,z,a,t)=>mix(dark,silver,sat(-cos(a))*(blue?.95:.38)+.25*t),24,6);
  const r=bow?.172:sperm?.163:white?.139:spinner?.105:.13;
  wing(h,s,[[0,.026,.016,-.412],[r*.19,.049,.013,-.421],[r*.48,.041,.011,-.431],[r*.86,.019,.006,-.467],[r,0,0,-.505]],(x,y,z,a)=>mix(dark,silver,.24+sat(-cos(a))*.51),26,6);
 }
 return swim(h.mesh(g,{shininess:white?22:15}),1,dolphin?2.97:white?1.87:sperm?1.16:.91,dolphin?.149:.101);
}

// Four phocids. Rear feet splay into five webbed toes on each side.
// The back and face markings are painted on the mesh, not image maps.
function seal(g,id){
 const h=new Skin(),harp=id==='harpSeal',ring=id==='ringSeal',beard=id==='beardSeal',wed=id==='weddellSeal';
 const end=harp?0x36414e:ring?0x566778:wed?0x5c6166:0x71615a;
 const dark=harp?0x9eaab8:ring?0x475760:wed?0x445166:0x6a655a;
 const pale=harp?0xf2f2ed:ring?0xbec5c4:wed?0xcac8c0:0xb4ab94;
 const muzzle=harp?0x38404b:beard?0xc7ab90:0xded9c9;
 const f=harp?.89:beard?1.17:ring?1.09:1.13;
 const coat=(x,y,z,a,t)=>{
  const q=sin(a);
  let c=mix(dark,pale,.47-.54*q+.04*sin(68*x+44*z));
  if(harp){
   const stripe=.37+1.88*x+exp(-sq((x-.117)/.059));
   const band=sat((.38-abs(q-stripe))*11)*sat((x+.301)*21)*sat((.19-x)*43);
   c=mix(c,0x172431,max(band,sat((x-.319-y*.26)*19)));
  }
  if(beard)return mix(c,0x957563,sat((x-.186)*6));
  if(ring||wed){
   const d=honey((ring?13:19)*x+.1*sin(76*y),a*((ring?14:32)/PI)+.09*cos(63*x+a*2));
   const r=.246+.049*cos(x*46+a*7);
   const amt=wed?sat((r+.039-d)*8)*(.41+.23*cos(x*83+9*a)):sat((.109-abs(r-d))*15)*.86;
   c=mix(c,0xeee7d6,amt*sat((.24-x)*17)*sat((q+.61)*3));
  }
  return c;
 };
 h.loft([[-.346,0,0,-.009],[-.318,.038,.041],[-.235,.07*f,.073*f],[-.07,.099*f,.103*f],[.061,.105*f,.102*f],[.17,.094*f,.091*f],[.242,.081,.083,.009],[.304,.071,.072,.026],[.365,.08,.079,.041],[.408,.068,.064,.035],[.442,.043,.041,.018],[.459,0,0,.009]],coat,0,110,12);
 h.eyes(.407,.056,.062,wed?.014:harp?.016:.019,harp?0x56636f:0x62513c);
 for(const s of [-1,1]){
  const tip=ring?.438:harp?.462:.451;
  const cz=beard?.037:.026;
  h.ell(tip,.01,s*cz,.045,.031,beard?.042:.032,muzzle,22);
  h.ell(tip+.036,.031,s*.009,.011,.006,.006,0x17222b);
  h.ell(.308,.049,s*.071,.011,.008,.005,end);
  const count=low()?4:beard?13:8;
  for(let j=0;j<count;j++){
   const u=j/count,l=(beard?.098:.059)*(.86+.23*cos(j*3.7));
   h.tube([[tip+.015,.02-.035*u,s*(cz+.021)],[tip+.016+l*.28,.014-.038*u,s*(cz+l*.61)],[tip+.022+l*(beard?.18:.065),.035-.061*u-l*(beard?.92:.22),s*(cz+l*1.08)]],beard?.0019:.0012,0xfff7dc,5,10,.16);
  }
  wing(h,s,[[.067,.049,.024,.145,-.031],[.102,.049,.02,.128,-.06],[.128,.032,.015,.083,-.093],[.154,.057,.011,.025,-.112],[.171,beard?.052:.031,.008,-.013,-.11],[.179,0,0,-.025,-.11]],(x,y,z)=>mix(end,dark,.58-x*3),24,5);
  for(let j=0;j<5;j++){
   const u=j/4,X=-.307,Z=.034*s;
   const dx=.168+.017*cos(2*PI*u),Y=(u-.5)*.143;
   const far=s*(.083+.016*cos(PI*u));
   h.loft([[X-dx,0,0,Y,far],[X-dx+.013,.019,.01,Y,far],[X-.088,.022,.014,Y*.5,.067*s],[X,.018,.021,Y*.19,Z]],(x,y,z)=>mix(dark,end,sat((-x-.308)*6)),0,12,4);
   if(!low())h.tube([[X-.056,Y*.28,.075*s],[X-.113,Y*.66,.084*s],[X-dx+.008,Y,far+.009*s]],.0034,pale,5,12,.19);
  }
 }
 h.ell(.456,-.009,0,.032,.015,.044,muzzle);
 const m=h.mesh(g,{shininess:14});
 const beat=swim(m,2,ring?2.23:1.65,.13);
 return t=>{beat(t);m.rotation.x=.17*sin(t*.8)};
}
});
