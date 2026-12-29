// Original descriptions and animated anatomy for crustaceans, cephalopods and jellies.
// Local observation windows, not survey records. Sources and simplifications in LIFE-INVERTS.md.
(window.PukaLifePacks??=[]).push(({add,Skin,flex,mix,tau,low})=>{
const {PI,abs,sin,cos,min,max,sqrt,pow}=Math,ink=0x142037,white=0xfffaea;
const waters={u:'uraga sea-shelf',w:'kumano uraga',o:'okinawa',t:'okinawa gbr fiji maldives seychelles sea-savo',ar:'iceland barents baffin',p:'monterey',g:'gbr okinawa fiji sea-savo'};
const ref='https://www.rimi.or.jp/dobutumenu/c/',mba='https://www.montereybayaquarium.org/animals-the-ocean/animals-a-to-z/';
const source={ka:ref+'arthropoda/',jm:ref+'mollusca/',jc:ref+'cnidaria/',
 wc1:'https://wildlife.ca.gov/Fishing/Ocean/Dungeness-Crab',wc2:'https://caseagrant.ucsd.edu/seafood-profiles/rock-crab',wc3:'https://www.seeurchins.com/in-the-field/id-guides/california-id-guide',wc4:'https://www.fisheries.noaa.gov/species/red-king-crab',
 ws1:'https://caseagrant.ucsd.edu/seafood-profiles/spot-prawn',ka106:'https://www.fisheries.noaa.gov/species/american-lobster',ka117:'https://churaumi.okinawa/sp/fishbook/00000280/',ka114:'https://churaumi.okinawa/sp/fishbook/00000416/',ka229:'https://www.surg.org.au/species/lybia-tessellata-latreille-1812/',
 wo1:'https://www.godac.jamstec.go.jp/bismal/j/view/9060818',wo2:mba+'red-octopus',wo3:'https://www.fws.gov/species/caribbean-reef-octopus-octopus-briareus',wo4:'https://www.mbari.org/animal/pearl-octopus/',
 wq1:mba+'common-market-squid',wq2:'https://biodiversidadacuatica.imarpe.gob.pe/Catalogo/Especie/47',
 jc40:mba+'purple-striped-jelly',jc39:'https://www.aquamarine.or.jp/animals/lionsmanejellyfish/',wj1:'https://aquarium.co.jp/picturebook/chrysaora-pacifica.html',
 wj2:'https://www.mdpi.com/1660-3397/8/4/1122/',wj3:'https://seadria.hr/en/enciklopedija/reznjaci/chrysaora-hysoscella',wj4:'https://www.mdpi.com/1660-3397/8/4/1122/'};
const pigment={olive:[0x344c38,0xe2b466],green:[0x157e71,0xf6ffa5],red:[0x952832,0xff8061],scarlet:[0xcf3b28,0xffb254],bone:[0xffd99d,0x972831],sand:[0xdeab6b,0x613537],tan:[0xa76b3b,0xffedb6],ink:[0x262138,0xffd230],sky:[0x2b9bac,0xb9efff],pink:[0xffb5a5,0xa23150],lilac:[0x774799,0xe8cbfc],gold:[0xf8b132,0x81352e],earth:[0x593136,0xe49273]};
const catNames={c:'カニ',s:'エビ',o:'タコ',q:'イカ',j:'クラゲ'};
// Stable key, family, Japanese and English labels, binomial, cm, home group, visit, min/max depth, profile, pigment, width, height, markings.
const rows=[
["ka178","c","アサヒガニ","Spanner crab","Ranina ranina",13,"t",9,4,45,"shovel","scarlet",17,23,9],
["ka180","c","ヤマトカラッパ","Calappa japonica","Calappa japonica",11,"w",57,28,110,"shield","red",22,19,5],
["ka181","c","トラフカラッパ","Calappa lophos","Calappa lophos",9,"o",8,3,38,"shield","sand",23,17,8],
["ka182","c","メガネカラッパ","Spectacled box crab","Calappa philargius",13,"t",8,2,35,"shield","bone",25,18,6],
["ka185","c","アカモンガニ","Spotted reef crab","Carpilius maculatus",14,"t",6,1,20,"eleven","bone",24,17,11],
["ka187","c","トゲクリガニ","Telmessus acutidens","Telmessus acutidens",7,"u",9,1,22,"spiny","olive",19,17,5],
["ka189","c","カノコオウギガニ","Daira perlata","Daira perlata",7,"o",5,1,20,"bumpy","tan",21,16,9],
["ka193","c","エンコウガニ","Carcinoplax longimana","Carcinoplax longimana",10,"w",64,33,320,"long","red",15,14,6],
["ka195","c","ジュウイチトゲコブシガニ","Arcania undecimspinosa","Arcania undecimspinosa",3,"w",31,10,83,"sphere","bone",17,17,11],
["ka198","c","テナガコブシ","Myra fugax","Myra fugax",5,"u",14,5,40,"long","sand",14,15,3],
["ka200","c","マメコブシガニ","Pylhila pisum","Pylhila pisum",2,"u",3,1,8,"sphere","tan",20,19,0],
["ka202","c","コツノガニ","Chorilia japonica","Chorilia japonica",5,"kumano",290,180,550,"spider","scarlet",9,14,3],
["ka204","c","ツノガニ","Hyastenus diacanthus","Hyastenus diacanthus",6,"w",22,8,53,"spider","sand",11,15,2],
["ka206","c","ヨツハモガニ","Pugettia quadridens","Pugettia quadridens",4,"u",4,1,20,"spider","olive",14,17,4],
["ka207","c","モクズショイ","Decorator crab","Camposcia retusa",4,"t",4,1,20,"decorator","olive",11,16,8],
["ka218","c","チチュウカイミドリガニ","Mediterranean green crab","Carcinus aestuarii",6,"med",6,1,17,"green","olive",21,16,5],
["ka220","c","フタバベニツケガニモドキ","Thalamita admete","Thalamita admete",5,"t",7,2,20,"paddle","bone",22,14,5],
["ka221","c","フタバベニツケガニ","Thalamita sima","Thalamita sima",6,"w",9,1,35,"paddle","red",21,15,6],
["ka223","c","スベスベマンジュウガニ","Floral egg crab","Atergatis floridus",8,"o",5,1,20,"smooth","sand",24,15,4],
["ka229","c","キンチャクガニ","Boxer crab","Lybia tessellata",2,"t",6,2,16,"boxing","pink",15,15,8],
["ka238","c","イワガニ","Striped shore crab","Pachygrapsus crassipes",4,"u",2,1,5,"square","olive",19,18,12],
["ka240","c","ショウジンガニ","Guinusia dentipes","Guinusia dentipes",6,"w",3,1,7,"square","tan",16,18,7],
["ka251","c","イソガニ","Asian shore crab","Hemigrapsus sanguineus",4,"u",3,1,7,"square","sand",20,17,8],
["wc1","c","Metacarcinus magister","Dungeness crab","Metacarcinus magister",17,"p",14,4,85,"wide","tan",24,18,10],
["wc2","c","Cancer productus","Red rock crab","Cancer productus",14,"p",8,1,50,"wide","red",23,16,10],
["wc3","c","Pugettia producta","Northern kelp crab","Pugettia producta",9,"p",7,1,20,"spider","olive",13,19,2],
["wc4","c","タラバガニ","Red king crab","Paralithodes camtschaticus",18,"barents",73,16,165,"king","scarlet",15,16,13],
["ka67","s","クルマエビ","Kuruma prawn","Marsupenaeus japonicus",18,"u",8,2,36,"tiger","sand",7,20,9],
["ka71","s","ニシキテッポウエビ","Tiger pistol shrimp","Alpheus bellulus",5,"t",5,2,21,"snap","bone",7,18,6],
["ka72","s","テッポウエビ","Alpheus brevicristatus","Alpheus brevicristatus",6,"u",3,1,15,"snap","olive",6,17,3],
["ka73","s","イソテッポウエビ","Alpheus lobidens","Alpheus lobidens",4,"w",4,1,12,"snap","tan",8,15,5],
["ka76","s","コシマガリモエビ","Heptacarpus geniculatus","Heptacarpus geniculatus",5,"u",4,1,16,"arch","green",6,25,8],
["ka78","s","イバラモエビ","Lebbeus groenlandicus","Lebbeus groenlandicus",7,"ar",78,30,200,"thorn","red",8,24,6],
["ka80","s","シロボシアカモエビ","Blood shrimp","Lysmata debelius",5,"t",13,6,29,"dot","red",6,23,6],
["ka81","s","イソギンチャクモエビ","Squat anemone shrimp","Thor amboinensis",2,"t",6,1,19,"arch","tan",8,32,5],
["ka83","s","キタザコエビ","Sculptured shrimp","Sclerocrangon boreas",7,"ar",57,10,188,"thorn","olive",10,17,8],
["ka85","s","サラサエビ","Rhynchocinetes uritai","Rhynchocinetes uritai",5,"w",7,2,21,"tiger","scarlet",6,26,16],
["ka86","s","ヨコシマエビ","Striped bumblebee shrimp","Gnathophyllum americanum",4,"t",4,1,21,"tiger","ink",10,17,15],
["ka87","s","フリソデエビ","Harlequin shrimp","Hymenocera picta",5,"t",6,2,22,"fan","pink",9,23,8],
["ka88","s","オドリカクレエビ","Ancylomenes magnificus","Ancylomenes magnificus",4,"t",7,1,27,"arch","lilac",5,23,3],
["ka89","s","アカホシカクレエビ","Ancylomenes speciosus","Ancylomenes speciosus",3,"w",11,4,36,"dot","pink",5,21,5],
["ka92","s","イソスジエビ","Palaemon pacificus","Palaemon pacificus",5,"u",3,1,9,"tiger","green",5,18,11],
["ka98","s","トヤマエビ","Pandalus hypsinotus","Pandalus hypsinotus",14,"sea-japan",244,95,440,"arch","red",7,26,5],
["ka100","s","ボタンエビ","Pandalus nipponensis","Pandalus nipponensis",16,"kumano",305,170,520,"dot","scarlet",7,23,4],
["ka105","s","ショウグンエビ","Hawaiian reef lobster","Enoplometopus occidentalis",12,"hawaii",9,4,34,"claw","red",9,21,10],
["ka106","s","アメリカンロブスター","American lobster","Homarus americanus",40,"sea-fundy",27,3,76,"claw","olive",13,18,6],
["ka107","s","アカザエビ","Metanephrops japonicus","Metanephrops japonicus",17,"kumano",285,120,500,"claw","pink",8,19,7],
["ka108","s","サガミアカザエビ","Metanephrops sagamiensis","Metanephrops sagamiensis",13,"sea-sagami",330,225,550,"claw","scarlet",7,15,8],
["ka114","s","ケブカイセエビ","Scalloped spiny lobster","Panulirus homarus",23,"t",6,2,22,"spine","olive",12,20,7],
["ka115","s","イセエビ","Japanese spiny lobster","Panulirus japonicus",28,"w",10,3,27,"spine","red",13,21,6],
["ka116","s","ニシキエビ","Ornate spiny lobster","Panulirus ornatus",33,"g",8,1,25,"spine","sky",11,21,10],
["ka117","s","ゴシキエビ","Painted spiny lobster","Panulirus versicolor",26,"g",7,1,22,"spine","green",11,19,8],
["ka119","s","ウチワエビ","Ibacus ciliatus","Ibacus ciliatus",16,"kumano",95,52,155,"slipper","pink",18,12,12],
["ka120","s","オオバウチワエビ","Ibacus novemdentatus","Ibacus novemdentatus",18,"kumano",172,80,238,"slipper","tan",19,11,9],
["ka121","s","ゾウリエビ","Parribacus japonicus","Parribacus japonicus",15,"o",8,2,25,"slipper","sand",20,12,7],
["ka122","s","コブセミエビ","Scyllarides haanii","Scyllarides haanii",22,"t",14,6,64,"slipper","scarlet",15,13,5],
["ka123","s","セミエビ","Scyllarides squamosus","Scyllarides squamosus",23,"t",9,5,48,"slipper","tan",14,14,6],
["ws1","s","Pandalus platyceros","Spot prawn","Pandalus platyceros",16,"p",92,49,220,"dot","red",7,24,2],
["jm106","o","イイダコ","Webfoot octopus","Amphioctopus fangsiao",23,"u",7,2,31,"eyes","sand",14,17,7],
["jm107","o","スナダコ","Amphioctopus kagoshimensis","Amphioctopus kagoshimensis",25,"w",10,3,40,"plain","tan",15,16,9],
["jm108","o","サメハダテナガダコ","Callistoctopus luteus","Callistoctopus luteus",68,"o",7,2,22,"night","red",10,15,8],
["jm110","o","ヒョウモンダコ","Hapalochlaena fasciata","Hapalochlaena fasciata",9,"w",4,1,14,"rings","gold",12,15,5],
["wo1","o","マダコ","East Asian common octopus","Octopus sinensis",71,"u",9,2,40,"plain","earth",15,19,6],
["wo2","o","Octopus rubescens","East Pacific red octopus","Octopus rubescens",38,"p",22,4,110,"plain","scarlet",14,16,6],
["wo3","o","Octopus briareus","Caribbean reef octopus","Octopus briareus",70,"carib",9,2,23,"plain","sky",12,16,5],
["wo4","o","Muusoctopus robustus","Pearl octopus","Muusoctopus robustus",28,"sea-fall",2799,2400,3250,"pearl","lilac",12,19,4],
["jm95","q","スルメイカ","Japanese flying squid","Todarodes pacificus",29,"u",33,8,220,"spear","tan",7,13,11],
["jm96","q","ハナイカ","Metasepia tullbergi","Metasepia tullbergi",7,"w",12,4,41,"cut","pink",14,11,6],
["jm98","q","コウイカ","Golden cuttlefish","Sepia esculenta",18,"u",12,2,46,"cut","sand",13,10,13],
["jm100","q","コブシメ","Broadclub cuttlefish","Sepia latimanus",39,"t",9,2,26,"cut","olive",16,12,8],
["jm101","q","カミナリイカ","Kisslip cuttlefish","Sepia lycidas",27,"u",26,6,65,"kiss","tan",13,11,7],
["jm102","q","シリヤケイカ","Sepiella japonica","Sepiella japonica",15,"u",12,2,43,"cut","earth",12,11,5],
["jm103","q","ヒメイカ","Japanese pygmy squid","Idiosepius paradoxus",2,"u",3,1,7,"pygmy","sand",8,8,5],
["jm104","q","ミミイカ","Euprymna morsei","Euprymna morsei",4,"w",21,5,73,"bob","gold",14,13,9],
["wq1","q","Doryteuthis opalescens","Market squid","Doryteuthis opalescens",19,"p",65,9,192,"spear","pink",5,16,8],
["wq2","q","アメリカオオアカイカ","Humboldt squid","Dosidicus gigas",110,"peru",158,28,641,"spear","scarlet",8,17,18],
["jc17","j","オワンクラゲ","Aequorea coerulescens","Aequorea coerulescens",10,"u",6,2,25,"spokes","sky",40,12,28],
["jc32","j","ハナガサクラゲ","Flower hat jelly","Olindias formosus",8,"w",8,2,25,"flower","green",32,23,36],
["jc39","j","キタユウレイクラゲ","Lion's mane jelly","Cyanea capillata",62,"ar",12,2,64,"mane","red",48,21,8],
["jc40","j","パープルストライプジェリーフィッシュ","Purple-striped jelly","Chrysaora colorata",48,"p",11,2,41,"stripe","lilac",8,29,16],
["jc55","j","タコクラゲ","Spotted jelly","Mastigias papua",14,"o",5,1,16,"club","gold",8,28,33],
["jc58","j","エチゼンクラゲ","Nomura's jellyfish","Nemopilema nomurai",113,"sea-shelf",19,4,55,"club","tan",8,22,14],
["wj1","j","アカクラゲ","Japanese sea nettle","Chrysaora pacifica",18,"u",8,2,24,"stripe","red",40,16,16],
["wj2","j","オキクラゲ","Mauve stinger","Pelagia noctiluca",14,"med",9,1,29,"freckle","pink",8,23,23],
["wj3","j","Chrysaora hysoscella","Compass jellyfish","Chrysaora hysoscella",24,"med",14,4,46,"compass","tan",24,18,16],
["wj4","j","Rhizostoma pulmo","Barrel jellyfish","Rhizostoma pulmo",40,"med",10,3,30,"club","sky",8,31,8]
];
const look={
shovel:['うしろのあしがスコップみたいだよ。','Find the spade-shaped back legs.'],
shield:['顔の前に大きなはさみをたたむよ。','Look at the large claws folded in front of its face.'],
eleven:['こうらの赤い点を数えてみよう。','Count the red spots on its shell.'],
spiny:['こうらのふちに小さなとげがあるよ。','Find the spiny rim of its shell.'],
bumpy:['こうらをおおう、つぶつぶが見えるかな。','See the bumps covering its back.'],
long:['こうらのはばと、はさみの長さをくらべてね。','Compare the long claws with its shell width.'],
sphere:['まるいこうらのまわりに細いあしがあるよ。','Look at the thin legs around a round body.'],
spider:['前につき出たつのと細いあしを見てね。','Look at the paired horns and slim legs.'],
decorator:['海藻などを体につけて、すがたをかくすよ。','It can wear seaweed as camouflage.'],
green:['こうらの左右のふちにとげがあるよ。','See the points at both sides of the shell.'],
paddle:['いちばんうしろのあしが水をかくオールみたい。','A flat paddle on each hind leg helps it swim.'],
smooth:['丸くてなめらかなこうらを見てね。','See its rounded, smooth shell.'],
boxing:['はさみに小さなイソギンチャクをつけるよ。','It can carry a small anemone in each claw.'],
square:['四角いこうらの前のほうに目があるよ。','Find the eyes near the front of the squared shell.'],
wide:['はばの広いこうらと、太いはさみを見てね。','Look for broad shoulders and thick claws.'],
king:['歩くあしが左右に3本ずつ見えるよ。ヤドカリのなかまだよ。','Count three visible pairs of walking legs. It is related to hermit crabs.'],
tiger:['体のせつをたどってしまをさがそう。','Look for bands crossing the jointed body.'],
snap:['左右ではさみの大きさがちがうんだ。','Compare the large claw with the small one.'],
arch:['おなかをぐっとまげた形をよこから見よう。','See the bend in its abdomen in side view.'],
thorn:['せなかのとんがりが目じるしだよ。','Look for the raised points on its back.'],
dot:['体のよこにある点をさがそう。','Find the spots along its sides.'],
fan:['はさみがうちわのように広いよ。','Look for the broad, leaf-like claws.'],
claw:['前にのびる大きなはさみを見てね。','Find the large pincers reaching forwards.'],
spine:['長いひげと、そのつけねを見てね。','Follow the long antennae all the way to their bases.'],
slipper:['顔の前の平たいいたも、ひげのなかまだよ。','The flat plates in front are modified antennae.'],
eyes:['うでのつけねの目のようなもようを見てね。','Spot the eye-shaped marks near the arms.'],
night:['長いうでに白い点があるよ。','Look for the white spots along its arms.'],
plain:['うでのまがり方と、すいつくところを見てね。','Study the curving arms and their suckers.'],
rings:['青いわやすじをさがそう。本物には近づかずに見よう。','Look for blue marks. Always keep away from real ones.'],
pearl:['海の底のあたたかい水が出るところで、たまごをまもるよ。','It broods eggs near warm springs on the deep seafloor.'],
spear:['とがったほうに、左右のひれがあるよ。','Find a pair of fins at the pointed end.'],
cut:['体のふちについた、ひらひらのひれを見てね。','Follow the rippling fin around its body.'],
kiss:['せなかにくちびるのようなもようがあるよ。','Look for lip-shaped markings on its back.'],
pygmy:['小さなイカ。うしろの小さなひれをさがそう。','Find the little fins on this tiny squid.'],
bob:['体のよこに耳のようなひれがあるよ。','The round fins look like little ears.'],
spokes:['かさにある、車のわのようなすじを見てね。','Find the spokes radiating across its bell.'],
flower:['花のように、しょくしゅがあちこちにのびるよ。','See the tentacles spreading like a flower.'],
mane:['かさの下に、細いしょくしゅがたくさんあるよ。','Find the many fine tentacles beneath its bell.'],
stripe:['かさのまん中からふちまで、しまをたどろう。','Follow a stripe from the centre to the edge.'],
club:['かさの下の太いうでを数えてみよう。','Count the broad arms beneath its bell.'],
freckle:['かさのつぶつぶを見つけよう。','Spot the little bumps across its bell.'],
compass:['かさにある、Vのようなもようを見てね。','Find the V shapes on the bell.']
};
for(const [key,family,ja,en,latin,cm,where,depth,min,max,type,col,w,h,n] of rows){
 const [jaText,enText]=look[type];
 const build=g=>make(g,key,family,type,w*.01,h*.01,n,...pigment[col]);
 add({id:'iv'+key,ja,en,latin,size:cm*.01,min,max,depth,sites:waters[where]||where,bed:'cso'.includes(family),
   cat:catNames[family],jaText,enText,url:source[key]||source[key.slice(0,2)],build});
}
function make(g,key,family,type,w,h,n,base,tip) {
 const body=new Skin(),limbs=new Skin(),L=low(),sides=[-1,1],v=L?18:54;
 const mottled=(x,y,z)=>mix(base,tip,.34+.18*sin(43*x-3*cos(77*z))*sin(66*y+8*z)+.15*cos(106*z+23*y));
 const rings=(x,y,z,a,t)=>mix(base,tip,.18+.71*pow(abs(sin(t*PI*n)),4));
 const band=(x,y,z,a,t)=>mix(base,tip,.12+.8*abs(cos(t*PI*6))**4);
 const blaze=(x,y,z,a,t)=>mix(base,tip,.14+.61*t+.11*sin(5*a+16*t));
 const vessel=(s,g,t=1)=>s.mesh(g,{side:THREE.DoubleSide,shininess:26,opacity:t,transparent:t<1,depthWrite:t===1});
 const ell=(s,p,a,b,c,paint,z=11)=>s.ell(...p,a,b,c,paint,z);
 const tube=(s,ps,r,col,taper=.12,m=8,steps=ps.length*2)=>s.tube(ps,r,col,m,steps,taper);
 const seg=(a,b,r,c,tip=.7)=>tube(limbs,[a,b],r,c,tip,8,4);
 const at=(a,b,t)=>a.map((x,i)=>x+(b[i]-x)*t);
 function dot(s,p,d,c){
  ell(s,p,d,d*.86,d,c,8);
 }
 function limb(a,b,c,d,r,paint){
  seg(a,b,r,paint,.88);dot(limbs,b,r*.97,tip);seg(b,c,r*.79,paint,.77);
  tube(limbs,[c,at(c,d,.63),d],r*.71,tip,.07,7);
 }
 function claw(p,q,r,side,paint){
  const d=r*.78;
  ell(limbs,p,r*1.24,r,d,paint,18);
  for(const k of sides){
   const a=[p[0]+r*.52,p[1]+k*r*.58,p[2]-r*.23*side];
   const b=at(a,q,.55);b[1]+=r*k*.21;b[2]-=side*.17*r;
   tube(limbs,[a,b,q],r*.48,(_,y,z,o,t)=>mix(tip,key==='wc2'?ink:base,t*t),.09,9);
  }
 }
 if(family==='c'){
  const slim=['spider','decorator','king','long'].includes(type),round=['sphere','shield','eleven','smooth'].includes(type);
  const y=slim?.206:round?.136:.126,D=round?.103:slim?.064:.075;
  const Lx=type==='spider'?h*1.09:h;
  const outline=(t,a)=>{
   const u=sin(t*PI),x=u*cos(a),z=u*sin(a),k=type==='square'?1.22-.18*(x**4+z**4):type==='shovel'?1+.39*x:slim?1-.31*x:1;
   return [Lx*x*k,y-D*cos(PI*t),w*z*k];
  };
  body.patch(v,L?11:32,outline,type==='square'?rings:type==='boxing'?
   (x,y,z)=>mix(base,0x602546,.11+.83*max(0,1-3.2*abs(cos(57*x+.64*cos(34*z))*.64+cos(51*z)))):mottled);
  if(!L||type==='eleven')for(let i=0;i<(type==='bumpy'?83:n);i++){
   const a=i*2.399963,x=sqrt((i+.2)/(type==='bumpy'?83:max(1,n)))*.84;
   const p=outline(1-Math.asin(x)/PI,a);let d=type==='eleven'?.023:type==='bumpy'?.014:.009;
   if(type==='king')tube(body,[p,[p[0],p[1]+.034,p[2]]],.017,tip);
   else ell(body,p,d,d*(type==='bumpy'?1:.45),d,type==='eleven'?0xac2039:tip);
  }
  for(const k of sides){
   const eyes=[Lx*.93,y+.038,k*w*.48];
   tube(body,[[Lx*.6,y+.017,k*w*.45],eyes],.017,base,.77);
   dot(body,eyes,.018,ink);dot(body,[eyes[0]+.01,y+.046,k*(w*.48+.01)],.005,white);
   if(slim)tube(body,[[Lx*.63,y+.035,k*.026],[Lx*1.57,y+.078,k*.063]],.018,base);
   if(['wide','paddle','spiny','green','shovel'].includes(type))for(let i=0;i<min(10,n);i++){
    const x=.77-i*.98/min(10,n),a=[x*Lx,y+.016,k*w*sqrt(1-x*x)];
    tube(body,[a,[a[0]+.022,y+.027,a[2]+.036*k]],.013,tip,.05);
   }
   const count=type==='king'?3:4;
   for(let i=0;i<count;i++){
    const t=(1.25-i)*.58,x=t*Lx;
    const a=[x*.72,y,k*w*.51],b=[x+.065*t,y+(slim?.12:.042),k*(w+.094)],c=[x+.159*t,.063,k*(slim?.406:.381)],d=[x+.202*t,.005,k*(.491-.05*t*t)];
    const r=slim?.015:type==='square'?.017:.021;
    limb(a,b,c,d,r,type==='square'?band:mottled);
    if(i===count-1&&['shovel','paddle'].includes(type))ell(limbs,at(c,d,.72),.057,.015,.062,band,18);
    if(type==='decorator'&&!L)for(let j=0;j<7;j++){
     const p=at(a,b,j/7);
     tube(limbs,[p,[p[0]+.022*sin(j),p[1]+.04+.014*cos(j),p[2]-.02]],.008,0x87ab56);
    }
   }
   const shield=type==='shield',narrow=type==='long',box=type==='boxing';
   const shoulder=[.046,y,k*w*.36],elbow=[.14,y-.042,k*(w+.079)],hand=[shield?.205:narrow?.35:.25,y+(box?.075:.028),k*(shield?.076:box?.209:.169)];
   const radius=shield?.093:box?.023:slim?.04:.062;
   seg(shoulder,elbow,radius*.55,mottled);seg(elbow,hand,radius*.49,blaze);
   claw(hand,[hand[0]+(shield?.051:.123),hand[1]+.024,hand[2]-k*(shield?.068:.059)],radius,k,mottled);
   if(shield&&key==='ka182')dot(limbs,[hand[0]+.102,hand[1]+.017,hand[2]],.024,ink);
   if(box)for(let j=0;j<17;j++){
    const a=j*2.4,p=[.363,hand[1]+.031,hand[2]-.058*k];
    tube(limbs,[p,[.392+.021*sin(3*j),p[1]+.063*sin(a),p[2]+.066*cos(a)]],.011,0xffc0a8,.28);
   }
  }
  vessel(body,g);
  const step=flex(vessel(limbs,g),1,(x,y,z)=>[.052*max(0,abs(z)-.17),14*x+9*z],1.96);
  return step;
 }
 if(family==='s'){
  const clawed=['claw','snap','fan'].includes(type),flat=type==='slipper',spiny=type==='spine';
  const y=h*.8,R=w*(flat?.53:.97),x0=flat?.014:.047;
  body.ell(x0,y,0,.207,R,w,type==='tiger'?rings:mottled,48);
  const path=t=>[-.097-.31*t,y+.047*sin(PI*t)+(type==='arch'?1.7*t*t:-.47*t*t)*h,0];
  for(let i=0;i<6;i++){
   const t=i/5,p=path(t),r=R*(1-.48*t);
   ell(body,p,.074,r,w*(1-.35*t),type==='tiger'?rings:mottled,22);
   if(type==='tiger'||spiny)ell(body,[p[0]-.031,p[1],0],.014,r*1.016,w*(1.02-.35*t),key==='ka117'?white:tip,17);
   if(type==='thorn')tube(body,[p,[p[0]-.043,p[1]+r+.052,0]],.017,tip);
   if(i<5&&!flat)for(let k of sides){
    const a=[p[0],p[1]-r*.59,k*w*.29];
    tube(limbs,[a,[a[0]-.035,a[1]-.04,a[2]],[a[0]-.035,a[1]-.079,a[2]+k*.014]],.009,blaze);
   }
  }
  for(let k=-2;k<=2;k++){
   const p=path(1),q=[p[0]-.115+.013*k*k,p[1]+(type==='arch'?.041:-.031),k*w*.65];
   tube(limbs,[p,q],w*.35,blaze,.32,9);
  }
  if(!flat)tube(body,[[.142,y+.03,0],[.316,y+R*.94,0]],.03,blaze,.04);
  for(let k of sides){
   const eye=[.205,y+R*.51,k*w*.59];
   dot(body,eye,.022,ink);dot(body,[eye[0]+.012,eye[1]+.011,eye[2]+k*.01],.006,white);
   for(let j=0;j<n;j++){
    const a=.55+j*2.4,u=.16-.51*j/n;
    const p=u>-.12?[u,y+.62*R*cos(a),k*w*.76]:path((-u-.097)/.31);
    if(u<-.12)p[2]=k*w*(1-.31*(-u-.097)/.31);
    const d=type==='fan'?.032:type==='dot'?.015:.009;
    ell(body,p,d,d,d*.61,type==='dot'?white:tip,11);
   }
   if(flat){
    ell(body,[.245,y-.012,k*w*.56],.12,.024,w*.58,mottled,22);
    for(let j=0;j<n;j++)tube(body,[[.24+.108*sin(j*.281),y,k*w*(.62+.4*cos(j*.281))],[.27+.112*sin(j*.281),y,k*w*(.67+.5*cos(j*.281))]],.011,tip);
   }else{
    tube(limbs,[[.15,y,k*.04],[.24,y+.065,k*.08],[.399,y+h*.62,k*.14],[.568,y+h*.87,k*.232]],spiny?.025:.007,key==='ka80'?white:band,.06,9,18);
    tube(limbs,[[.227,y,k*w*.4],[.373,y+.028,k*.042],[.483,y+.07,k*.064]],.004,white,.07);
   }
   for(let j=0;j<5;j++){
    const x=.138-j*.056,leg=w*(flat?.052:.1);
    if(!j&&clawed){
     const a=[x,y,k*w*.61],b=[.227,y-.047,k*(w+.12)],c=[.364,y+.019,k*(w+.096)];
     const d=type==='snap'?(k===1?.074:.021):type==='fan'?.078:key==='ka106'?(k===1?.081:.055):.046;
     seg(a,b,.022,mottled);seg(b,c,.02,blaze);claw(c,[.489,y+.029,c[2]-.037*k],d,k,mottled);
     if(type==='fan')dot(limbs,[c[0],c[1]+.046,c[2]+k*.04],.031,tip);
     continue;
    }
    const lateral=w*(flat?1.61:1.32)+.065;
    limb([x,y*.93,k*w*.31],[x+.038,y*.94,k*lateral*.78],[x+.033*(1.7-j),y*.52,k*lateral],[x+.046*(1.7-j),.004,k*lateral*1.23],leg+.006,spiny?band:blaze);
   }
  }
  vessel(body,g);return flex(vessel(limbs,g),2,(x,y,z)=>[.036*max(0,x-.18)+.015*max(0,.15-y),10*x+3*z],2.32);
 }
 if(family==='o'){
  const R=type==='rings',pale=type==='pearl',eyes=type==='eyes',long=type==='night';
  const y=h+.054;
  body.ell(-.051,y,0,w*1.17,h,w,mottled,48);
  body.ell(.05,y*.67,0,w,.102,w,mottled,36);
  for(const k of sides){
   ell(body,[.117,y*.86,k*w*.71],.046,.053,.043,pale?tip:0xf8ab4b,19);
   ell(body,[.139,y*.87,k*(w*.71+.027)],.031,.011,.019,ink,14);
   dot(body,[.146,y*.9,k*(w*.71+.038)],.007,white);
   if(eyes){
    const p=[.09,.109,k*w];
    dot(body,p,.041,0xf7bc44);dot(body,[p[0],p[1],p[2]+k*.017],.031,ink);
   }
   if(R)for(let i=0;i<5;i++){
    const angle=i*tau/5;
    body.patch(20,7,(t,a)=>{
     const u=.56*cos(angle)+(.165+.038*sin(t*tau))*cos(a),v=.56*sin(angle)+(.165+.038*sin(t*tau))*sin(a);
     return [-.051+w*1.17*u,y+h*v,k*(w*sqrt(max(.01,1-u*u-v*v))+.002+.004*cos(t*tau))];
    },0x3158ff);
   }
  }
  for(let i=0;i<8;i++){
   const a=(i+.42)*tau/8,L=.42+.065*sin(i*n+.13)+(long?.08:0);
   const point=t=>{
    const d=.028+L*t-.061*t**4,b=a+.39*t*t*sin(i*n+.41)+.365*t**6;
    return [d*cos(b),.026+.129*(1-t)**4+.036*t**6+.014*sin(PI*t*3)**2,d*sin(b)];
   };
   const path=Array.from({length:11},(_,j)=>point(j/10));
   limbs.tube(path,w*.327,mottled,13,25,.12);
   for(let j=1;j<10;j++){
    const t=j/11,p=point(t),r=w*.327*(1-.95*t*t);
    if(!low())for(const k of sides)dot(limbs,[p[0]+k*.43*r*sin(a),p[1]-.71*r,p[2]-k*.43*r*cos(a)],r*.32,0xf3d1be);
    if(R||long)dot(limbs,[p[0],p[1]+r,p[2]],r*.29,R?0x385eff:white);
   }
  }
  const skin=vessel(body,g),arms=vessel(limbs,g);
  const pulse=flex(skin,1,(x,y,z)=>[.038*max(0,y-.19),x],1.7);
  const drift=flex(arms,2,(x,y,z)=>[.11*max(0,sqrt(x*x+z*z)-.14),9*x-4*z],1.25);
  return t=>{pulse(t);drift(t)};
 }
 if(family==='q'){
  const bob=type==='bob',spear=type==='spear',cut=type==='cut'||type==='kiss',pygmy=type==='pygmy';
  const tail=bob?-.28:-.47,B=bob?.216:.303;
  const barrel=t=>spear?pow(t,.73)*min(1,sqrt(7*(1-t))):min(1,sqrt(4*t*(1-t))*(cut?1.13:1));
  body.patch(v,L?14:39,(t,a)=>[tail+(B-tail)*t,barrel(t)*w*(spear?.91:.72)*sin(a),barrel(t)*w*cos(a)],
    (x,y,z,a,t)=>mix(base,tip,.21+.12*sin(81*x-59*z)+.12*cos(155*x+85*z)+(cut?.39:0)*sin(n*t*PI+1.9*cos(22*z))));
  body.ell(B-.009,0,0,.089,w*.71,w*.93,mottled,25);
  for(const k of sides){
   const eye=[B+.024,.009,k*w*.76];
   dot(body,eye,.033,0xdac982);dot(body,[B+.035,.013,eye[2]+.019*k],.027,ink);dot(body,[B+.052,.022,eye[2]+.03*k],.008,white);
   limbs.patch(L?6:12,L?13:39,(t,b)=>{
    const u=t*(spear?.44:pygmy?.32:bob?.63:.91),d=barrel(u);
    const fin=spear?min(1,t*3.2,(1-t)*2):sin(t*PI)**.69;
    return [tail+(B-tail)*u,.006*sin(b)+.009*cos(15*t),k*(w*d*.81+h*fin*(cut?.46:.83)*(1+cos(b))*.64)];
   },blaze);
   if(type==='kiss')for(let j=0;j<3;j++){
    const p=[-.225+.147*j,.094,k*.061];
    body.patch(21,6,(t,a)=>[p[0]+(.046+.006*cos(t*tau))*cos(a),p[1]+.006*sin(t*tau),p[2]+(.019+.006*cos(t*tau))*sin(a)],ink);
   }
   for(let i=0;i<5;i++){
    const arm=i===4,dy=(i-2)*.018,length=(arm&&!cut?.37:.214)+.032*sin(n*.74+i);
    const end=[B+length,dy+.016*sin(i),k*(.016+.013*i)];
    tube(limbs,[[B+.015,dy,k*.028],[B+.098,dy*1.5,k*(.04+i*.01)],end],arm?.011:.016,wallPaint,.18,8,12);
    if(arm)ell(limbs,end,.043,.011,.011,mottled,13);
   }
  }
  function wallPaint(x,y,z,a,t){return mix(base,tip,.34+.4*t+.13*sin(69*x));}
  vessel(body,g);
  return flex(vessel(limbs,g),1,(x,y,z)=>[.019*min(1,abs(z)*6)+.045*max(0,x-.35),x*16+z*2],2.91);
 }
 const club=type==='club',stripes=['stripe','compass','spokes'].includes(type),mane=type==='mane';
 const R=club?.383:.33,Y=.126;
 body.patch(L?40:132,L?11:27,(t,a)=>{
  const u=t*PI*.54,d=R*sin(u)*(1+.037*cos(8*a)*t*t);
  return [d*cos(a),Y+h*cos(u)+.014*cos(16*a)*t**7,d*sin(a)];
 },(x,y,z,a,t)=>{
  const v=type==='compass'?cos(n*a)*.7+.8*sin(PI*t*2):cos(n*a);
  return mix(type==='club'?0xf2dcc6:0xe8faff,base,stripes?(.13+.84*max(0,v)**3):(.29+.18*cos(n*a)+.35*t**3));
 });
 for(let i=0;i<(club?8:4);i++){
  const a=i*tau/(club?8:4);
  const pt=t=>[cos(a)*(.046+.094*t)+.017*sin(13*t+a),Y+.023-t*(club?.44:.534),sin(a)*(.046+.082*t)+.021*cos(8*t+a)];
  tube(limbs,Array.from({length:9},(_,j)=>pt(j/8)),club?.046:.033,blaze,club?.9:.36,12,19);
  for(let j=0;j<14;j++){
   const p=pt((j+.4)/14),d=club?.037:.021;
   ell(limbs,[p[0]+d*sin(j*2.4),p[1],p[2]+d*cos(j*2.4)],d,d*.85,d,mix(tip,white,.31),8);
  }
 }
 if(!club)for(let i=0;i<Math.round(w*100);i++){
  const a=i*tau/(w*100),length=type==='flower'?.35:manelike(i),tendril=[];
  for(let j=0;j<=9;j++){
   const t=j/9,d=R*.89+t*(type==='flower'?.146:-.052)+.027*sin(j+i*.86);
   tendril.push([d*cos(a),Y-.012-length*t,d*sin(a)]);
  }
  tube(limbs,tendril,mane?.005:.007,i%3===0?base:tip,.26,6,18);
  if(type==='flower')dot(limbs,tendril.at(-1),.014,0xef4290);
 }
 function manelike(i){return (mane?.85:type==='spokes'?.297:.614)*(.85+.16*sin(i*3.2));}
 if(type==='freckle'||key==='jc55'||type==='flower')for(let i=0;i<n*2;i++){
  const a=i*2.399,u=sqrt((i+.4)/(2*n))*1.53,d=R*sin(u);
  const p=[d*cos(a),Y+h*cos(u),d*sin(a)];
  if(type==='flower')tube(body,[p,[p[0]*1.13,p[1]+.058,p[2]*1.13]],.006,0xff6caf);
  else dot(body,p,.016,key==='jc55'?white:base);
 }
 const bell=vessel(body,g,.75),frill=vessel(limbs,g,.91);
 const swim=flex(frill,0,(x,y,z)=>[.089*max(0,.13-y),y*6+4*z],1.6);
 return t=>{const a=sin(t*2.27);bell.scale.set(1+.092*a,1-.13*a,1+.092*a);frill.scale.set(1+.061*a,1-.04*a,1+.061*a);swim(t)};
}
});
