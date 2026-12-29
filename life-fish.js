/* Puka | bony fishes. Original procedural skins, lengths in metres. See LIFE-FISH.md. */
(window.PukaLifePacks??=[]).push(({add,Skin,wing,dorsal,flex,mix,tau,honey,low})=>{
const {sin,cos,abs,max,min,sqrt,pow,floor}=Math;
const fish=[
  ["arapaima","ピラルク","Arapaima","Arapaima gigas",2,1,16,"amazon",5,"大きなうろこに注目。尾に近づくほど赤いふちが目立つよ。空気を吸うこともできるんだ。","Look at the large scales with red edges near the tail. This fish also breathes air.","https://nationalzoo.si.edu/animals/arapaima"],
  ["arowana","シルバーアロワナ","Silver arowana","Osteoglossum bicirrhosum",0.67,1,7,"amazon",2,"口は上向きで、下あごの先にひげが２本あるよ。背びれとおしりのひれは尾のすぐ近くまで続くよ。","Look for two whiskers on the upturned jaw and long fins reaching almost to the tail.","https://www.fishbase.se/Fieldguide/FieldGuideSummary.php?c_code=076&genusname=Osteoglossum&speciesname=bicirrhosum"],
  ["angelFish","エンゼルフィッシュ","Freshwater angelfish","Pterophyllum scalare",0.1,1,8,"amazon",3,"横から見ると三角のひれが上下にのびるよ。前から見ると体はうすいんだ。","Tall pointed fins frame a body that looks very thin when seen head-on.","https://www.fishbase.se/Fieldguide/FieldGuideSummary.php?c_code=170&genusname=Pterophyllum&speciesname=scalare"],
  ["discus","ヘッケルディスカス","Heckel discus","Symphysodon discus",0.14,1,10,"amazon",4,"丸い体はお皿みたい。いくつもある黒いしまの中で、中央の太いしまを探してね。","Look for the broad middle bar among the stripes on its round body.","https://www.fishbase.se/Fieldguide/FieldGuideSummary.php?c_code=076&genusname=Symphysodon&speciesname=discus"],
  ["tilapia","ナイルティラピア","Nile tilapia","Oreochromis niloticus",0.31,1,17,"nile victoria",4,"背中にひと続きの長いひれがあるよ。尾びれにもしま模様が見えるね。","One long fin follows the back. See the stripes crossing the tail fin.","https://www.fishbase.se/Fieldguide/FieldGuideSummary.php?c_code=834&genusname=Oreochromis&speciesname=niloticus"],
  ["sharptooth","アフリカナマズ","North African catfish","Clarias gariepinus",0.82,1,22,"victoria nile",7,"平たい頭のまわりにひげが広がるよ。長い背びれがどこまで続くか見てね。","Long whiskers spread around a flat head. Follow the dorsal fin along its back.","https://www.fishbase.se/Country/CountrySpeciesSummary.php?c_code=800&id=1934"],
  ["dagaa","ダガー（ビクトリア湖の小魚）","Silver cyprinid","Rastrineobola argentea",0.065,1,24,"victoria",4,"小さな銀色の魚だよ。体の横の線が、尾のつけ根でくっきりするよ。","A tiny silvery fish. The stripe on its side grows stronger just before the tail.","https://www.fishbase.se/Fieldguide/FieldGuideSummary.php?c_code=800&genusname=Rastrineobola&speciesname=argentea"],
  ["tigerFish","ナイルのタイガーフィッシュ","Elongate tigerfish","Hydrocynus forskahlii",0.46,1,9,"nile",3,"頭から尾へ向かう細い線が何本もあるよ。背びれの後ろには小さなあぶらびれもあるんだ。","Fine dark lines run lengthwise. Spot the small adipose fin behind the dorsal fin.","https://www.fishbase.se/Fieldguide/FieldGuideSummary.php?c_code=148&genusname=Hydrocynus&speciesname=forskahlii"],
  ["omul","バイカルオームリ","Baikal omul","Coregonus migratorius",0.34,3,130,"baikal",17,"バイカル湖にすむサケの仲間。銀色のほっそりした体と、二つに分かれた尾びれが目印だよ。","A slender silvery relative of salmon with a forked tail, from Lake Baikal.","https://www.fishbase.se/Fieldguide/FieldGuideSummary.php?c_code=643&genusname=Coregonus&speciesname=migratorius"],
  ["oilfish","ゴロミャンカ","Big Baikal oilfish","Comephorus baikalensis",0.16,90,250,"baikal",110,"色のうすい体に、うちわみたいに大きな胸びれ。バイカル湖の深い所で見られるよ。","Pale body and wide fan-like pectoral fins. Look in deeper parts of Lake Baikal.","https://www.fishbase.se/FieldGuide/FieldGuideSummary.php?c_code=156&genusname=Comephorus&speciesname=baikalensis"],
  ["barreleye","デメニギス","Barreleye","Macropinna microstoma",0.14,460,800,"monterey",610,"すきとおった頭の中に、緑色の目が二つ。上を見たり、前を見たりできるよ。","The green eyes inside its clear dome can turn from looking up to looking ahead.","https://www.mbari.org/animal/barreleye-fish/"],
  ["hatchet","ムネエソの一種","Half-naked hatchetfish","Argyropelecus hemigymnus",0.047,250,650,"azores sargasso brazil kumano hawaii maldives seychelles sri tonga",490,"前は分厚い手おののような形で、後ろは細いよ。おなかに並んだ光の点を見つけよう。","The tall silver front tapers to a narrow tail. Look for glowing dots beneath the belly.","https://www.fishbase.se/FieldGuide/FieldGuideSummary.php?GenusName=Argyropelecus&SpeciesName=hemigymnus&pda=1&sps="],
  ["viperFish","ヒガシホウライエソ","Pacific viperfish","Chauliodus macouni",0.24,200,1350,"kumano monterey",510,"細長い銀色の体。おなかに光る点が並んでいるよ。","Find the rows of light organs under the slender silver body.","https://www.mbari.org/animal/pacific-viperfish/"],
  ["dragonFish","ミツマタヤリウオ","Pacific blackdragon","Idiacanthus antrostomus",0.34,250,930,"peru monterey galapagos rise",510,"黒いリボンみたいな体。メスはあごからのびたひげの先が光るよ。","A dark ribbon-like fish. A glowing tip hangs from the chin of the female.","https://www.fishbase.se/Fieldguide/FieldGuideSummary.php?c_code=840&genusname=Idiacanthus&speciesname=antrostomus"],
  ["lancet","ミズウオ","Longnose lancetfish","Alepisaurus ferox",1.35,240,1120,"brazil kumano azores hawaii galapagos maldives sargasso ascension",530,"細長い体に高い背びれがあるよ。ひれの前の方で長くのびた部分を探してね。","A very high dorsal fin rises above its slender body. Find the extra-long rays near the front.","https://www.fishbase.se/Fieldguide/FieldGuideSummary.php?c_code=156&genusname=Alepisaurus&speciesname=ferox"],
  ["roughy","オレンジラフィー","Orange roughy","Hoplostethus atlanticus",0.4,600,1300,"azores southridge",700,"大きな頭と赤みをおびた体。深い海の山や斜面で、ゆっくり育つ魚だよ。","A large head and orange-red body. It grows slowly near deep slopes and seamounts.","https://www.fishbase.se/Fieldguide/FieldGuideSummary.php?c_code=036&genusname=Hoplostethus&speciesname=atlanticus"],
  ["polarCod","ホッキョクダラ","Polar cod","Boreogadus saida",0.22,2,145,"beaufort baffin barents kara laptev chukchi north",12,"氷のある海でくらすよ。背びれは三つ。尾びれは二つに分かれているよ。","Look for three fins on the back and a forked tail in the icy Arctic.","https://www.fishbase.se/Fieldguide/FieldGuideSummary.php?c_code=124&genusname=Boreogadus&speciesname=saida"],
  ["toothfish","ライギョダマシ","Antarctic toothfish","Dissostichus mawsoni",1.2,12,800,"ross weddell antarctic amundsen davis bell",46,"南極の大きな魚。茶色の体にある、太くて形のちがうしまを数えてみよう。","A large Antarctic fish. Count the irregular bars on its brown sides.","https://www.fishbase.se/FieldGuide/FieldGuideSummary.php?c_code=I12&genusname=Dissostichus&speciesname=mawsoni"],
  ["idol","ツノダシ","Moorish idol","Zanclus cornutus",0.21,1,44,"okinawa gbr hawaii maldives fiji sri seychelles",8,"背びれの白い先がリボンみたい。小さくとがった口と黒い尾も目印だよ。","A long white ribbon trails from the back. Look for the pointed snout and dark tail.","https://australian.museum/learn/animals/fishes/moorish-idol-zanclus-cornutus-linnaeus-1758/"],
  ["copperband","ハシナガチョウチョウウオ","Copperband butterflyfish","Chelmon rostratus",0.17,1,23,"gbr",8,"長くつき出た細い口があるよ。背びれの後ろにも目のような黒い模様があるんだ。","A narrow snout reaches forward. There is a dark false eye high near the tail.","https://australian.museum/learn/animals/fishes/beaked-coralfish-chelmon-rostratus/"],
  ["regal","ニシキヤッコ","Regal angelfish","Pygoplites diacanthus",0.2,2,38,"maldives okinawa gbr fiji red seychelles",12,"黄色い体に白いしま。しまの両側には、暗い色の細いふちがあるよ。","Pale stripes with thin dark edges stand out on a yellow body.","https://australian.museum/learn/animals/fishes/regal-angelfish-pygoplites-diacanthus-boddaert-1772/"],
  ["cowfish","コンゴウフグ","Longhorn cowfish","Lactoria cornuta",0.29,1,40,"okinawa gbr fiji maldives red seychelles",8,"目の上に一対のつのがあるよ。かたい箱のような体の後ろにも、とげがあるんだ。","Two horns project above the eyes. Check the back of the boxy body for another pair.","https://www.fishbase.se/Fieldguide/FieldGuideSummary.php?c_code=344&genusname=Lactoria&speciesname=cornuta"],
  ["mahi","シイラ","Mahi-mahi","Coryphaena hippurus",1.1,1,68,"sargasso bermuda brazil goree ascension carib hawaii sri maldives seychelles sea-shelf okinawa fiji",7,"青緑の背中と金色に光る横腹。おでこの高いオスの姿だよ。","Look for a blue-green back and golden flanks. This is a male with a high forehead.","https://www.fisheries.noaa.gov/species/atlantic-mahi-mahi"],
  ["tuna","クロマグロ","Pacific bluefin tuna","Thunnus orientalis",1.65,3,160,"sea-shelf kumano okinawa monterey uraga",32,"力強い尾びれが三日月みたい。尾の少し手前には小さなひれが並んでいるよ。","Look for little finlets just before the strong crescent-shaped tail.","https://www.fisheries.noaa.gov/species/pacific-bluefin-tuna"],
  ["sailfish","バショウカジキ","Indo-Pacific sailfish","Istiophorus platypterus",2.25,1,100,"sri seychelles maldives hawaii okinawa fiji gbr sea-shelf",13,"長くのびた上あごと、船の帆みたいに高い背びれ。大きな帆はたたむこともできるよ。","Its upper jaw forms a long bill. The tall sail on the back can fold down.","https://www.fishbase.se/FieldGuide/FieldGuideSummary.php?c_code=608&genusname=Istiophorus&print=1&speciesname=platypterus"],
  ["bream","マダイ","Red seabream","Pagrus major",0.44,10,95,"uraga sea-shelf kumano",15,"赤みのある体に、小さな青い点がきらり。尾びれのふちも見てみよう。","Look for small blue speckles on its pink side and a dark margin on the tail.","https://fishbase.se/Fieldguide/FieldGuideSummary.php?c_code=344&genusname=Pagrus&speciesname=major"],
  ["flyingFish","トビウオ","Japanese flyingfish","Cheilopogon agoo",0.26,1,8,"sea-shelf uraga kumano",2,"つばさのように大きいのは胸びれだよ。尾びれは下の方が長いんだ。","Those wings are large pectoral fins. The lower tail lobe is longer than the upper one.","https://www.fishbase.se/Fieldguide/FieldGuideSummary.php?c_code=392&genusname=Cheilopogon&speciesname=agoo"],
  ["lionfish","ハナミノカサゴ","Red lionfish","Pterois volitans",0.3,2,45,"okinawa gbr fiji carib",11,"赤と白のしま模様に、うちわみたいな胸びれ。背中の長いとげは離れて観察しよう。","Red and pale bands, broad fan fins and long dorsal spines. Watch from a distance.","https://australian.museum/learn/animals/fishes/common-lionfish-pterois-volitans/"],
  ["rainbowWrasse","地中海のニシキベラの仲間","Mediterranean rainbow wrasse","Coris julis",0.18,1,42,"med",9,"細長い体に曲がりくねったオレンジ色の線が見えるよ。成長したオスの色だよ。","A wavy orange stripe winds along the slender body of this adult male.","https://fishbase.se/Fieldguide/FieldGuideSummary.php?c_code=499&genusname=Coris&speciesname=julis"],
  ["cod","タイセイヨウダラ","Atlantic cod","Gadus morhua",0.87,8,170,"iceland barents kara",42,"あごにひげが一本。体の横を走る、白っぽい線のカーブも探してね。","A single chin barbel and a pale curving line down the side are clues.","https://www.fishbase.se/Fieldguide/FieldGuideSummary.php?c_code=352&genusname=Gadus&speciesname=morhua"],
  ["sardine","ヨーロッパマイワシ","European pilchard","Sardina pilchardus",0.2,10,82,"med goree",14,"銀色に光るうすい体。青みのある背中との境目が見えるかな。","Notice where the blue back of this slender fish meets its silvery sides.","https://www.fishbase.se/FieldGuide/FieldGuideSummary.php?c_code=478&genusname=Sardina&speciesname=pilchardus"],
  ["mackerel","マサバ","Pacific chub mackerel","Scomber japonicus",0.34,3,125,"sea-shelf uraga kumano monterey peru cape",17,"背中に波のような模様が連なるよ。尾に近い小さなひれも目印だね。","There are wavy marks on the back and tiny fins near the tail.","https://www.fishbase.se/FieldGuide/FieldGuideSummary.php?c_code=380&genusname=Scomber&speciesname=japonicus"],
  ["johnDory","マトウダイ","John dory","Zeus faber",0.4,6,120,"med goree cape uraga sea-shelf kumano",14,"体の中央に、的のような黒い丸があるよ。背びれの長い糸も見てね。","A large dark spot sits in the middle of each side. Look for long threads on the dorsal fin.","https://www.fishbase.se/Fieldguide/FieldGuideSummary.php?c_code=300&genusname=Zeus&speciesname=faber"],
  ["salema","サレマ（タイの仲間）","Salema","Sarpa salpa",0.26,5,42,"med goree cape",10,"銀色の体に金色の線が何本もあるよ。おとなは海藻や海草を食べるよ。","Several fine gold lines run along its silver sides. Adults graze on algae and seagrass.","https://www.fishbase.se/FieldGuide/FieldGuideSummary.php?c_code=300&genusname=Sarpa&speciesname=salpa"]
];
// Half depth and beam, tail height, tail fork, iris radius, dorsal/ventral/fin colours and beat frequency.
const form={
  arapaima:[.107,.076,.106,0,.016,0x3d665b,0xc3b986,0xb44537,2.7],
  arowana:[.106,.048,.091,0,.025,0x5f98a4,0xf1ead0,0xcd8b65,3.8],
  angelFish:[.262,.068,.142,.09,.044,0x8496b5,0xffecd1,0xe29857,4.4],
  discus:[.324,.076,.122,.05,.039,0x5379a8,0xf58c56,0xd2523f,3.7],
  tilapia:[.183,.081,.127,.03,.033,0x546454,0xe2d9ae,0xac6957,5.8],
  sharptooth:[.083,.086,.086,0,.014,0x413841,0xceb99a,0x594948,3],
  dagaa:[.079,.041,.104,.57,.029,0x447699,0xebfafa,0xd7bb85,8.6],
  tigerFish:[.109,.066,.133,.66,.024,0x3d7080,0xf5e5b1,0xe85c37,6.8],
  omul:[.096,.061,.114,.54,.026,0x365272,0xe8ece0,0x6a8391,5.4],
  oilfish:[.071,.055,.065,.02,.022,0xc8a7a9,0xfbe5d3,0xe5c6bd,3.4],
  barreleye:[.119,.071,.114,.31,.019,0x29444b,0x253449,0x59858d,2.6],
  hatchet:[.186,.045,.135,.54,.049,0x1e425d,0xc0edff,0x528292,4.4],
  viperFish:[.057,.043,.076,.56,.026,0x304866,0xc8e8ed,0x376879,3.1],
  dragonFish:[.035,.029,.047,.34,.015,0x27243b,0x22324b,0x473751,2.8],
  lancet:[.051,.029,.094,.64,.019,0x445d95,0xeeedde,0x455384,3.8],
  roughy:[.171,.087,.133,.48,.048,0xb63225,0xff9669,0xf06741,3.5],
  polarCod:[.104,.055,.112,.43,.032,0x697b89,0xf5f5e8,0x879cb2,5.7],
  toothfish:[.128,.098,.122,.14,.029,0x4f3c37,0xc2ac92,0x6b5451,3.2],
  idol:[.263,.065,.126,.16,.029,0xffdd4e,0xfff6c2,0x19213d,3.9],
  copperband:[.249,.058,.109,.08,.031,0xffedb3,0xfffbdf,0xffae38,4.5],
  regal:[.229,.071,.127,.06,.029,0xffb218,0xffda3c,0xffbb13,4.7],
  cowfish:[.142,.103,.119,.03,.033,0xe89715,0xffeb6c,0xf29b36,4.1],
  mahi:[.133,.073,.162,.74,.023,0x12879d,0xffdf3c,0x16799f,5.5],
  tuna:[.134,.098,.159,.77,.021,0x123a69,0xdce8ed,0x35567f,6.3],
  sailfish:[.079,.057,.147,.73,.017,0x0f2b62,0xd6e8ef,0x264986,5.2],
  bream:[.184,.089,.167,.48,.033,0xc45550,0xffdbbe,0xed8670,4.6],
  flyingFish:[.071,.059,.121,.65,.023,0x1f5081,0xe2f8ff,0x477aa7,7.1],
  lionfish:[.169,.092,.125,.03,.035,0x702d28,0xffd4aa,0xba4d32,3.4],
  rainbowWrasse:[.102,.051,.086,.03,.023,0x179798,0xffedca,0x30babe,6.7],
  cod:[.114,.079,.125,.06,.026,0x716045,0xf0dbac,0x907d55,4.2],
  sardine:[.084,.042,.114,.56,.027,0x15678c,0xedfffe,0x6086a4,7.3],
  mackerel:[.103,.061,.132,.64,.023,0x189a9a,0xeef5ee,0x397397,7.9],
  johnDory:[.251,.071,.109,.02,.043,0x888456,0xe8dd92,0xae995f,3.3],
  salema:[.164,.072,.134,.45,.026,0x648ea1,0xf7f5de,0xeac759,6.3]
};
function build(g,id){
  const [H,W,L,F,R,back,belly,fin,freq]=form[id], h=new Skin(), lite=low();
  const inSet=(...ids)=>ids.includes(id), beak=inSet('copperband','idol'), disc=inSet('discus','angelFish','johnDory','idol','regal','copperband');
  const slim=inSet('viperFish','lancet','dragonFish','sharptooth','oilfish'), fast=inSet('mahi','sailfish','tuna','mackerel','flyingFish');
  const nose=beak?.331:id==='sailfish'?.26:.455, tail=-.335, dark=0x17243b, ivory=0xfff8dc;
  // Cross-sections from caudal peduncle to jaw. Sample the same skin when anchoring eyes, gills and lights.
  function shape(x){
    const u=min(1,max(0,(x-tail)/(nose-tail))), v=1-u, c=sqrt(max(0,1-(2*u-1)**2));
    let a=(disc?c**1.55:c**(slim?.93:1.29))*(.48+.86*u)+.18*v**4,b=a,off=0;
    if(id==='hatchet'){a*=.24+.81/(1+Math.exp(40*(.48-u)));off=.069-.13*a;}
    if(id==='mahi'){a*=.75+.52*u;off=(.047*u-.031)*a;}
    if(id==='cowfish'){a=c**.71+.23*v**4;b=a;}
    if(id==='sharptooth'){b*=.68+.81*u;a*=1.1-.42*u;}
    if(id==='arowana')off=.061*u**5;
    if(id==='barreleye')off=-.063*u**3;
    if(id==='oilfish'||id==='roughy')a*=.59+.84*u;
    if(id==='dragonFish'||id==='viperFish'){a+=.48*sin(u**7*tau/2);b=a;}
    if(id==='mahi'){a+=.36*sin(u**12*tau/2);off+=.038*sin(u**12*tau/2);}
    return [H*a,W*b,off];
  }
  function point(x,q,s=1){
    const [a,b,off]=shape(x);
    return [x,off+a*q,s*b*sqrt(max(0,1-q*q))];
  }
  const stipple=(x,y,scale=24)=>honey(x*scale,y*scale);
  function paint(x,y,z,a,u){
    const v=sin(a),p=x-.028*cos(y*10), value=(v+1)/2;
    let c=mix(belly,back,pow(value,1.55));
    switch(id){
    case 'arapaima':case 'arowana':{
      const edge=stipple(x,y,23)>.405;
      if(edge)c=id==='arapaima'?mix(0xf54a38,0x284934,(x+.27)*1.95):0x607c87;
      else c=mix(c,ivory,stipple(x,y,23)*.62);break;}
    case 'angelFish':if(abs(sin(15*p+.35))<.43)c=dark;break;
    case 'discus':
      if(abs(sin(87*y+sin(36*x)+1.6*cos(13*x)))<.48)c=0x76e6e0;
      if(abs(sin(33*(p-.04)))<.27||abs(p-.04)<.027)c=0x243448;break;
    case 'tilapia':if(cos(p*62)>.24)c=mix(c,dark,.25);break;
    case 'sharptooth':case 'toothfish':case 'cod':{
      const m=sin(76*x+2*cos(61*y))+sin(92*y+sin(x*94));
      if(id==='toothfish'?sin(36*x+sin(15*y)+.46*m)>.03:m>.76)c=mix(c,0x322432,.53*value);
      if(id==='cod'&&abs(y-.022*sin(7*x)-.009)<.006)c=ivory;break;}
    case 'dagaa':case 'sardine':case 'omul':
      if(abs(v-.18)<.151)c=id==='dagaa'&&x<-.14?dark:0xe6fcff;
      if(id==='sardine'&&abs(v-.42)<.1&&cos(76*x)>.62&&x<.19)c=dark;
      break;
    case 'tigerFish':if(x<.258)c=mix(c,dark,1.14-1.41*abs(sin(113*y+sin(9*x))));break;
    case 'idol':
      c=x<-.04?0xffd327:ivory;
      if(abs(x-.19+.24*y)<.057||abs(x+.074+.32*y)<.081)c=0x142134;
      if(x>.233&&y<.067)c=0xffcb07;break;
    case 'copperband':{
      let k=abs(sin(18*(p-.032)+.31*y));
      c=k<.56?0xf08717:k<.68?0x673c20:ivory;break;}
    case 'regal':{
      let k=abs(sin(28*(x+.05*sin(y*9))));
      c=x<.221?k<.41?0xc4e9ff:k<.7?0x183974:0xffc419:v<-.2?0xffce4b:0x4165aa;break;}
    case 'cowfish':if(stipple(x,y,13)<.19)c=0xe4ffed;break;
    case 'mahi':
      c=mix(belly,back,(v+.08)*2.6);
      if(stipple(x,y,18)<.107&&v>-.5)c=0x1558a8;break;
    case 'tuna':case 'mackerel':case 'sailfish':
      c=mix(belly,back,.5+2*v);
      if(id==='mackerel'&&sin(112*x+1.5*cos(y*87))>.05&&v>.24&&x<.26)c=0x113956;
      if(id==='sailfish'&&sin(126*x)>.56&&v>-.25)c=0x4ca7de;
      break;
    case 'bream':if(v>.04&&x<.254&&stipple(x,y,17)<.139)c=0x33b6ed;break;
    case 'lionfish':c=sin(61*x+2*sin(y*17))<.23?0x932c18:cos(122*x+4*sin(y*17))>.16?0xd17042:ivory;break;
    case 'rainbowWrasse':if(abs(y-.027*sin(48*x))<.023)c=0xf36825;else if(v<-.21)c=ivory;break;
    case 'johnDory':if(stipple(x,y,11)<.27)c=mix(c,0x735b38,.32);break;
    case 'salema':if(x<.27)c=mix(c,0xe4ae21,.36+.87*sin(201*y-1.6*sin(6*x)));break;
    }
    return !lite&&!inSet('barreleye','dragonFish','sharptooth')&&stipple(x,y,44)>.45?mix(c,0xb4ced1,.14):c;
  }
  const fine=inSet('arowana','arapaima','tigerFish','salema','lionfish','discus','cod','cowfish','regal');
  h.patch(lite?18:fine?96:64,lite?36:fine?161:130,(u,a)=>{
    const x=tail+(nose-tail)*u, [ry,rz,y]=shape(x), power=id==='cowfish'?.58:1;
    const edge=k=>Math.sign(k)*pow(abs(k),power);
    return [x,y+ry*edge(sin(a)),rz*edge(cos(a))];
  },paint);

  // The two lobes share one root. A narrow fork for cruisers and an extended lower lobe on the flying fish.
  const baseY=shape(tail)[2];
  // Close the caudal peduncle inside the tail. Its core overlaps both lobes even at an oblique angle.
  const [rootHeight,rootWidth]=shape(tail);
  h.loft([[tail-.063,0,0,baseY],[tail-.035,.7*rootHeight,.76*rootWidth,baseY],
    [tail-.005,rootHeight,rootWidth,baseY],[tail+.038,.56*rootHeight,.63*rootWidth,baseY]],
    (x,y,z,a)=>paint(x,y,z,a,0),0,22,4);
  const ray=(x,y,z,a,t)=>{
    if(id==='tilapia')return cos(145*x+63*y*y)>.06?0x633e37:0xc69472;
    if(id==='lionfish')return stipple(x,y,37)<.22?0x803122:0xffceac;
    if(id==='bream'&&x<-.459+.032*cos(29*y))return 0x5f3037;
    if(id==='idol')return x<-.473?ivory:dark;
    return mix(fin,ivory,.08+.12*cos(t*53));
  };
  for(const s of [-1,1]){
    const dl=L*(id==='flyingFish'?(s===1?.66:1.41):1),d=s*dl, split=F*.121;
    dorsal(h,[
      [baseY,.098-split/2,.013,-.394+split/2],
      [baseY+.205*d,.086-.41*split,.011,-.405+.37*split],
      [baseY+.56*d,.074-.21*split,.008,-.416+.037*(1-F)],
      [baseY+.89*d,.039,.004,-.381-F*.091],
      [baseY+d,0,0,-.374-F*.146]
    ],ray,id==='tilapia'?42:14,5);
  }
  // Fins follow the back and belly. Heights are measured from the actual skin.
  function blade(start,end,rise,s=1,col=fin,sweep=.055,corner=.73){
    const profile=t=>{
      const x=start+(end-start)*t, [a,,y]=shape(x);
      return [x,y+s*(a-.009*min(1,a/.051))];
    };
    const patterned=inSet('sailfish','regal','lionfish','discus');
    h.patch(lite?6:patterned?42:12,lite?8:patterned?53:36,(t,a)=>{
      const [x,y]=profile(t), scale=min(1,t/.13,(1-t)/.2),
        size=rise*pow(max(0,scale),.48)*(1-(1-corner)*t),
        f=.5+.5*sin(a);
      return [x-sweep*f*(1-t*.3),y+s*f*size,.0075*sqrt(max(0,scale))*cos(a)];
    },typeof col==='function'?col:(x,y,z,a,t)=>mix(col,ivory,.095*(1+cos(t*49))),s>0);
  }
  function pennant(x,dir,tip,y,span,col){
    const [,root]=point(x,.77*dir),tailY=y*dir;
    dorsal(h,[[root,span,.014,x],[dir*(.63*H+.37*y),span*.72,.01,.66*x+.34*tip],
      [tailY*.83,span*.28,.005,.15*x+.85*tip],[tailY,0,0,tip]],col,14,5);
  }
  const spot=(x,y,z,r,col,border)=>{
    for(const s of [-1,1]){
      h.ell(x,y,z*s,r*1.07,r*1.07,.006,border);
      h.ell(x,y,(z+.004)*s,r*.87,r*.87,.005,col);
    }
  };
  switch(id){
  case 'angelFish':
    for(const s of [-1,1]){
      pennant(.043,s,-.294,.493,.168,(x,y)=>mix(0x203552,0xd7c3aa,.34+.34*cos(64*x+47*abs(y))));
      h.tube([[.18,-.164,s*.03],[.142,-.287,s*.038],[.04,-.353,s*.043],[-.134,-.437,s*.037]],.008,ivory);
    }break;
  case 'discus':case 'regal':case 'tilapia':case 'rainbowWrasse':case 'salema':
    for(const s of [-1,1]){
      const col=id==='regal'?(x,y)=>stipple(x,y,25)<.179?0x85c6ff:0x18337e:
        id==='discus'?(x,y)=>abs(cos(x*94+y*40))>.69?0x5be1e3:0xcd5633:fin;
      blade(s===1?.222:.03,-.29,disc?.085:.051,s,col,.047,1.47);
    }break;
  case 'arapaima':case 'arowana':case 'sharptooth':case 'oilfish':case 'dragonFish':
    blade(inSet('arowana','arapaima')?-.012:.211,-.331,id==='dragonFish'?.021:.056,1,fin,.04,1.12);
    blade(id==='arowana'?.128:-.045,-.323,id==='dragonFish'?.018:.048,-1,fin,.04,1.16);break;
  case 'cod':case 'polarCod':
    blade(.231,.066,.083);blade(.048,-.097,.066);blade(-.116,-.26,.057);
    blade(.059,-.097,.056,-1);blade(-.119,-.267,.051,-1);
    if(id==='cod')h.tube([[.424,-.046,0],[.42,-.088,0],[.387,-.121,0]],.006,ivory);
    break;
  case 'idol':
    blade(.162,-.235,.114,1,ivory,.036,1.12);blade(.043,-.248,.097,-1,0xffcd1a,.019,1.22);
    dorsal(h,[[.175,.115,.014,.061],[.303,.079,.011,.018],[.384,.053,.008,-.053],
      [.426,.032,.008,-.11],[.457,.024,.008,-.154],[.479,.019,.006,-.192],
      [.49,0,0,-.221]],ivory,18,6);
    h.tube([[-.11,.426,0],[-.154,.457,0],[-.192,.479,0],[-.254,.497,0],
      [-.34,.501,0],[-.44,.486,0],[-.563,.419,0]],.013,ivory,12,32,.18);
    break;
  case 'copperband':
    for(const s of [-1,1])blade(.165,-.243,.089,s,(x,y)=>x<-.14?0xf28320:ivory,.025,1.17);
    spot(-.165,.198,.014,.043,dark,ivory);break;
  case 'cowfish':
    blade(-.116,-.273,.072);blade(-.127,-.242,.055,-1);break;
  case 'lionfish':{
    for(let j=0;j<13;j++){
      const p=j/12,x=.272-.383*p, [,y]=point(x,.89);
      const z=.013*sin(j*2.1), len=.292-.146*p;
      h.tube([[x,y,0],[x-.046-.087*p,y+.6*len,z],[x-.082-.16*p,y+len,z*.89]],
        .0115,(a,b)=>sin(b*91+a*18)>.28?ivory:0x973823,7,14,.09);
    }
    blade(.276,-.142,.167,1,ray,.097,.57);blade(-.113,-.26,.093,1,ray);
    blade(-.023,-.246,.116,-1,ray);break;}
  case 'tuna':case 'mackerel':{
    pennant(.104,1,-.026,H+.09,.087,fin);
    blade(-.047,-.123,.064,1);blade(-.053,-.128,.047,-1);
    const count=id==='tuna'?8:5;
    for(const s of [-1,1])for(let i=0;i<count;i++){
      let x=-.14-i*.162/count;
      blade(x,x-.021,.032-i*.001,s,id==='tuna'?0xffc932:0x7894a1,.024,.76);
    }break;}
  case 'lancet':case 'sailfish':{
    const big=id==='sailfish', col=big?(x,y)=>stipple(x,y,17)<.19?0x56b9ec:0x243e83:fin;
    const start=big?.14:.216, rise=big?.227:.14;
    blade(start,-.211,rise,1,col,.077,.68);
    blade(-.11,-.231,.045,-1);
    for(let j=0;j<(big?14:6);j++){
      const x=start-.024*j,[,y]=point(x,.85);
      h.tube([[x,y,0],[x-.046,y+.096,0],[x-.086,y+rise*(1.16-j*(big?.028:.099)),0]],.0046,big?0x135790:0x5485b6);
    }
    if(big){
      h.loft([[.198,.024,.023,0],[.248,.017,.014,.002],[.363,.009,.008,.011],[.547,.001,.001,.023]],0x283d6b);
      blade(-.24,-.286,.041);blade(-.238,-.284,.038,-1);
    }break;}
  case 'mahi':
    blade(.366,-.267,.084,1,(x,y)=>mix(0x124699,0x44cbe7,.31+.3*cos(221*x+64*y)),.04,.66);
    blade(-.063,-.26,.048,-1,0x17828f);break;
  case 'johnDory':case 'bream':{
    const long=id==='johnDory';
    blade(.228,-.241,.084);blade(.022,-.214,.067,-1);
    for(let i=0;i<(long?9:12);i++){
      const x=.208-.024*i, [,y]=point(x,.895), len=(long?.238:.11)*(1-.047*i);
      h.tube([[x,y,0],[x-.05,y+len*.65,0],[x-(long?.226:.068),y+len,0]],.007,fin);
    }
    if(long)spot(.037,-.006,W,.069,0x232e32,0xffeca1);break;}
  case 'viperFish':case 'hatchet':
    blade(.179,.027,.064);
    if(id==='viperFish')h.tube([[.157,.04,0],[.161,.159,0],[.029,.19,0],[-.146,.159,0]],.005,0x88afce);
    blade(-.116,-.204,.042,-1);break;
  case 'toothfish':case 'roughy':
    blade(.216,.056,.067);blade(.053,-.253,.061);blade(-.026,-.253,.051,-1);break;
  default:{
    const f=inSet('barreleye','flyingFish','dagaa');
    blade(f?-.029:.14,f?-.178:-.034,.068);
    blade(-.07,-.208,.044,-1);
    if(inSet('tigerFish','omul'))blade(-.176,-.246,.036);
  }}
  // Head and fins are part of one deforming mesh. Only the transparent dome and eye barrels are separate.
  const eyeX=nose*(beak?.684:id==='mahi'?.78:.752),[,eyeY,eyeZ]=point(eyeX,id==='hatchet'?.68:id==='cowfish'?.64:.35);
  let eyes;
  if(id==='barreleye'){
    const dome=new Skin(), barrels=new Skin();eyes=new THREE.Group();g.add(eyes);eyes.position.set(.324,.012,0);
    for(const s of [-1,1]){
      const z=s*.038;
      dorsal(barrels,[[-.052,.034,.029,0,z],[.017,.034,.029,0,z],[.039,.023,.024,.002,z]],0x306d59);
      barrels.ell(0,.039,z,.034,.028,.029,0x99ed54);
      barrels.ell(.004,.061,z,.018,.01,.016,0x173f31);
      barrels.ell(.007,.068,z+.005*s,.006,.004,.005,0xf9ffdb,8);
      h.ell(.427,-.022,.032*s,.018,.015,.012,0x0a2433);
    }
    barrels.mesh(eyes);
    dome.ell(.307,.031,0,.145,.103,.098,0x96eafc,36);
    dome.mesh(g,{transparent:true,opacity:.32,depthWrite:false,shininess:79});
  }else h.eyes(eyeX,eyeY,eyeZ+(id==='cowfish'?.015:0),R,id==='discus'?0xf8683b:id==='tuna'?0xaec3d6:0xe9b760);
  if(beak){
    const y=id==='copperband'?-.039:-.023;
    h.loft([[nose-.066,.076,.046,0],[nose-.016,.048,.039,y],[.389,.022,.019,y-.011],
      [.457,.021,.013,y-.013],[.467,.003,.007,y-.011]],(x,Y)=>x>.437?dark:x>.35?ivory:0xffb528);
  }
  if(id==='dragonFish'){
    h.tube([[.423,-.032,0],[.405,-.115,0],[.334,-.156,0],[.308,-.141,0]],.004,0x586a99,8,17,.78);
    h.ell(.308,-.141,0,.013,.011,.012,0x96fff0);
  }
  for(const s of [-1,1]){
    // Pectoral fins with rays and a web between them. The flying fish glides here with both fins open.
    const wide=id==='lionfish', flight=id==='flyingFish',fan=id==='oilfish';
    const reach=flight?.493:wide?.36:fan?.243:W*1.91;
    const anchor=id==='sailfish'?.102:beak?.092:.194;
    if(id!=='dragonFish'){
      const trail=flight?.424:wide?.303:fan?.264:id==='tuna'?.226:.149;
      const down=wide?-.151:flight?.043:fan?-.064:-H*.59;
      const finCol=wide?ray:(x,y,z,a,t)=>mix(fin,ivory,.21+.135*cos(x*174+abs(z)*115));
      wing(h,s,[
        [W*.67,.027,H*.173,anchor,0],[W,.041,H*.152,anchor-.037,-.011],
        [reach*.8,wide||flight||fan?.141:.058,wide?.061:.014,anchor-trail*.74,down*.65],
        [reach,.002,.002,anchor-trail,down]
      ],finCol,22,6);
      if(wide||flight||fan)for(let j=0;j<(wide?13:9);j++){
        const q=j/(wide?12:8),z=reach*(.92+.18*sin(q*tau*.5)),x=anchor-trail+(q-.42)*.353;
        const endY=down+(q-.5)*(wide?.375:.08);
        h.tube([[anchor,-.009,W*.81*s],[.75*anchor+.25*x,endY*.32,z*.49*s],[x,endY,z*s]],wide?.009:.0037,wide?(X,Y,Z)=>sin(Z*97+X*21)>.05?0x992f21:ivory:0xbbd4ea,6,12);
      }
    }
    if(id==='cowfish'){
      h.tube([[eyeX,.111,.048*s],[.383,.155,.09*s],[.476,.19,.169*s]],.025,0xf8d45b);
      h.tube([[-.124,-.071,.049*s],[-.194,-.123,.098*s],[-.301,-.147,.138*s]],.022,0xfece59);
    }
    if(id==='arowana')h.tube([[.431,.051,s*.009],[.464,.08,.013*s],[.525,.099,.028*s]],.005,0xd4af91);
    if(id==='sharptooth')for(let i=0;i<4;i++){
      h.tube([[.413,-.011,s*.025],[.48-i*.029,-.029,s*(.047+i*.023)],[.51-i*.139,-.11+.041*i,s*(.081+.064*i)]],.004,0x957158);
    }
    if(id==='lionfish')h.tube([[eyeX,eyeY,eyeZ*s],[eyeX-.024,.17,s*.088],[eyeX-.061,.232,s*.093]],.013,0xca6b48);
    if(inSet('hatchet','dragonFish','viperFish')){
      const count=id==='hatchet'?11:19;
      for(let j=0;j<count;j++){
        const x=.271-j*.525/count,pt=point(x,-.711,s);
        h.ell(...pt,.008,.007,.005,0x93ffec,8);
      }
    }
    if(!lite){
      const edge=beak?.14:id==='sailfish'?.131:.245, p=[];
      for(let i=0;i<7;i++){
        const a=i/6;p.push(point(edge-.021*sin(a*tau*.5),.55-1.25*a,s));
      }
      h.tube(p,.0036,mix(back,dark,.36),5,16,.41);
      if(!beak){
        const lip=[0,.019,.045,.079].map((v,i)=>point(nose-v,-.33+.081*i,s));
        h.tube(lip,.0037,mix(back,dark,.53),6,10,.25);
      }
    }
  }
  const mesh=h.mesh(g,{shininess:fast?53:26});
  const sway=flex(mesh,2,(x,y,z)=>{
    const a=max(0,(.217-x)/.735), finMove=max(0,abs(z)-W);
    return [(slim?.144:fast?.111:disc?.063:.089)*a*a+finMove*(id==='flyingFish'?.04:.097),x*(slim?9:4.6)+y*.73];
  },freq);
  const flap=flex(mesh,1,(x,y,z)=>[max(0,abs(z)-W*1.13)*(id==='flyingFish'?.085:.19),x*4],freq*.79);
  return t=>{
    sway(t);flap(t);
    g.rotation.z=.024*sin(t*1.44);
    if(eyes)eyes.rotation.z=-.48-.48*sin(t*.72);
  };
}
for(const [i,row] of fish.entries()){
  const [id,ja,en,latin,size,min,max,sites,depth,jaText,enText,url]=row;
  add({id,ja,en,latin,size,min,max,sites,depth,cat:i>=10&&i<=15?'深海魚':'魚',jaText,enText,url,build,months:id==='tuna'?[4,5,6]:[]});
}
});

