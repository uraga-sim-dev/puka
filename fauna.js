/* Puka • original procedural natural history models. See FAUNA.md for scope & sources. */
(function () {
'use strict';
const fish='https://www.fisheries.noaa.gov/species/', mba='https://www.montereybayaquarium.org/animals-the-ocean/animals-a-to-z/',
      au='https://australian.museum/learn/animals/fishes/', adw='https://animaldiversity.org/accounts/';
const list=[];
function species(id,ja,en,latin,size,min,max,areas,jaText,enText,url) {
  list.push({id,ja,en,latin,size,min,max,areas:areas.split(' '),note:[jaText,enText],url});
}
// size is an indicative length (ray span, jelly bell diameter). min/max are game encounter depths.
species('turtle','アカウミガメ','Loggerhead turtle','Caretta caretta',1,0,80,'uraga reef med ocean atlantic',
 '赤茶色のこうらと大きな頭が目印。じょうぶなあごで、カニや貝のかたい殻もくだくよ。',
 'Look for a reddish shell and a broad head. Strong jaws can crush crab and mollusk shells.',fish+'loggerhead-turtle');
species('whaleShark','ジンベエザメ','Whale shark','Rhincodon typus',8,0,150,'reef ocean atlantic',
 '世界でいちばん大きな魚。星空のような白い点のならびは、一匹ずつちがうよ。',
 'The largest fish in the world. Each one has its own pattern of star-like white spots.',
 'https://www.georgiaaquarium.org/resource-center/deep-dive/whale-sharks/');
species('manta','オニイトマキエイ','Giant manta ray','Mobula birostris',5,0,150,'reef ocean atlantic',
 '口の両わきにある二つのひれを広げて、小さなプランクトンを口に集めるよ。大きさは左右のひれの先までの幅。',
 'Two fins beside the mouth guide tiny plankton in. Size here is the full wingspan.',fish+'giant-manta-ray');
species('dolphin','ハンドウイルカ','Common bottlenose dolphin','Tursiops truncatus',2.7,0,140,'uraga reef ocean med atlantic kelp',
 '音を出して、はね返ってきた音を聞く。にごった水の中でも、まわりの様子を知ることができるよ。',
 'It sends out clicks and listens for echoes to find its way, even in cloudy water.',fish+'common-bottlenose-dolphin');
species('jelly','ミズクラゲの仲間','Moon jellies','Aurelia spp.',0.3,0,40,'uraga med kelp atlantic',
 'すき通ったかさに、花びらみたいな輪がふつう四つ見えるよ。かさを閉じたり開いたりして泳ぐんだ。',
 'Look for four petal-like rings through the bell. Gentle pulses of the bell propel it through the water.',mba+'moon-jelly');
species('orca','シャチ','Killer whale','Orcinus orca',6.5,0,180,'kelp ocean polarN polarS atlantic',
 '白いもようの前に小さな目があるよ。背びれの後ろにある灰色のもようも、一頭ずつちがうんだ。',
 'Find the small eye ahead of the white patch. The gray saddle behind the dorsal fin varies from one orca to the next.',fish+'killer-whale');
species('penguin','コウテイペンギン','Emperor penguin','Aptenodytes forsteri',1.15,0,450,'polarS',
 'ペンギンの中でいちばん大きいよ。つばさで水をかいて、空を飛ぶように氷の下を泳ぐんだ。',
 'The largest penguin uses its wings like flippers to fly through the water beneath Antarctic ice.',
 'https://www.antarctica.gov.au/about-antarctica/animals/penguins/emperor-penguin/');
species('clione','クリオネの仲間','Sea angels','Clione spp.',0.02,0,250,'polarN',
 'つばさのように見えるのは、巻き貝の足が変わったもの。大人になると、貝がらはないよ。',
 'A swimming snail with no adult shell. Its fluttering wings are a modified snail foot.',mba+'sea-angel');
species('humpback','ザトウクジラ','Humpback whale','Megaptera novaeangliae',13,0,170,'ocean polarS kelp atlantic reef vent',
 'とても長い胸びれが目印。尾びれのうらの白と黒のもようを見くらべると、どのクジラかわかるよ。',
 'Look for long flippers. Researchers can recognize individuals by the markings under their tail flukes.',fish+'humpback-whale');
species('shark','ホホジロザメ','White shark','Carcharodon carcharias',4.2,0,200,'ocean kelp med atlantic',
 '背中は灰色で、おなかは白。大きな三日月形の尾びれを左右にふって進むよ。',
 'Gray above and white below, this shark propels itself with powerful side-to-side sweeps of a crescent tail.',
 au+'white-shark-carcharodon-carcharias-linnaeus-1758/');
species('squid','ダイオウイカ','Giant squid','Architeuthis dux',8,500,1000,'deep',
 '八本のうでの間から、長い「触腕」が二本のびているよ。先のふくらみに並んだ吸盤を見てみよう。大きな目で深海のかすかな光をとらえるんだ。',
 'Two long tentacles reach past eight shorter arms. Look for the suckers on their wide tips. Huge eyes gather the faint light of the deep sea.',
 'https://ocean.si.edu/ocean-life/invertebrates/giant-squid');
species('angler','ペリカンアンコウ','Black seadevil','Melanocetus johnsonii',0.12,500,1200,'deep',
 'メスの頭の上には、先が光るつりざおのようなものがあるよ。もとは背びれの一部なんだ。',
 'The female carries a glowing lure on her head. The little fishing rod developed from part of the dorsal fin.',
 'https://www.mbari.org/news/amazing-black-sea-devil-anglerfish-observed-in-monterey-bay/');
species('goblin','ミツクリザメ','Goblin shark','Mitsukurina owstoni',3.2,200,1150,'deep',
 '横から見ると細長い鼻先。上から見ると、平たいシャベルの形だよ。小さな目は鼻先のずっとうしろにあるんだ。',
 'The snout looks narrow from the side. From above it looks like a flat shovel. Can you find the tiny eyes far back from its tip?',au+'goblin-shark-mitsukurina-owstoni/');
species('lantern','チョウチンアンコウ','Pacific footballfish','Himantolophus sagamius',.32,400,1000,'deep',
 '丸い体からのびた、光るちょうちん。よく見ると、小枝のような糸がたくさんついているよ。こんなちょうちんを持っているのはメスなんだ。',
 'Look for branching threads around the little lantern on this round fish. Only the female carries a glowing lure like this.',
 'https://www.calacademy.org/learn-explore/specimens-in-focus/pacific-footballfish');
species('oarfish','リュウグウノツカイ','Russell’s oarfish','Regalecus russelii',5,200,1000,'deep',
 '銀色の体の上を、赤い背びれがリボンのように波打つよ。長い腹びれの先は、ボートをこぐオールのように広がっているんだ。',
 'A red fin ripples like a ribbon along its silver back. Look underneath for the two long pelvic fins, each with a paddle-shaped tip.',
 'https://www.ecochil.net/article/30093/');
species('frilled','ラブカ','Frilled shark','Chlamydoselachus anguineus',1.7,500,1000,'deep',
 'ウナギのように細長いけれど、サメの仲間だよ。頭のすぐうしろに、ひだのついたえらの穴が左右に六つずつあるんだ。',
 'It has the long body of an eel, but it’s a shark. Can you count the six frilly gill openings on each side just behind the head?',
 'https://www.aquamarine.or.jp/new-animals/rabuka/');
species('octopus','ミズダコ','Giant Pacific octopus','Enteroctopus dofleini',2.5,3,100,'kelp',
 '八本の腕をよく見てね。表は赤茶色の細かいまだら模様、裏には白っぽい吸盤が並んでいるよ。大きさは腕を広げた幅だよ。',
 'Look at the eight arms. Reddish patterns cover one side and pale suckers line the other. Size here means the span of the arms.',
 mba+'giant-pacific-octopus');
species('seahorse','クロウミウマ（タツノオトシゴの仲間）','Spotted seahorse','Hippocampus kuda',.14,1,18,'reef',
 'くるりと巻いたしっぽで海藻につかまるよ。背中の小さなひれが動くところも見てみよう。名前はクロウミウマだけど、黄色っぽい仲間もいるんだ。',
 'The curled tail can grip seaweed. Watch the tiny fin flutter on the back. Some spotted seahorses are dark and others pale yellow.',
 'https://www.churaumi.okinawa/fishbook/00000350/');
species('puffer','コクテンフグ','Blackspotted pufferfish','Arothron nigropunctatus',.23,1,35,'reef',
 '丸みのある鼻先を横切る白い帯を見つけられるかな。背中には黒い点がぽつぽつ。おなかは白や黄色だよ。',
 'Look for a pale band across the short snout. Black spots dot the back, above a white or yellow belly.',
 au+'blackspotted-pufferfish-arothron-nigropunctatus-bloch-schneider-1801/');
species('hammerhead','アカシュモクザメ','Scalloped hammerhead','Sphyrna lewini',2.6,5,150,'ocean reef',
 '上から見ると、頭が横に広がっているね。前のふちには真ん中のくぼみと、その両わきに小さなくぼみがあるんだ。',
 'From above, look for the wide head with a notch in the middle of its front edge. Smaller notches give the edge its scalloped shape.',
 'https://www.floridamuseum.ufl.edu/discover-fish/species-profiles/scalloped-hammerhead/');
// Offshore teaching sites, not sighting coordinates. Depth in metres below sea level.
for(const [id,home,homeDepth,origin] of [
  ['octopus',[36.635,-121.92],19,['モントレー湾の岸近く','Nearshore Monterey Bay']],
  ['seahorse',[26.219,127.302],5,['沖縄・慶良間の浅瀬','Kerama shallows, Okinawa']],
  ['puffer',[-16.575,146.058],11,['グレートバリアリーフの斜面','Great Barrier Reef slope']],
  ['hammerhead',[1.38,-91.81],21,['ガラパゴス諸島北部','Northern Galápagos Islands']],
  ['squid',[27.25,142.42],700,['小笠原諸島沖','Off the Ogasawara Islands']],
  ['lantern',[34.9,139.4],650,['相模湾沖の中深層','Midwater off Sagami Bay']],
  ['angler',[36.75,-122.1],580,['モントレー湾','Monterey Bay']],
  ['oarfish',[35,138.64],320,['駿河湾の中深層','Midwater in Suruga Bay']],
  ['frilled',[34.86,138.51],510,['駿河湾の斜面','Suruga Bay slope']],
  ['goblin',[35.05,139.48],450,['相模湾の斜面','Sagami Bay slope']]
])Object.assign(list.find(f=>f.id===id),{home,homeDepth,origin});
species('crown','ヒラタカムリクラゲの仲間','Deep-sea crown jellies','Atolla spp.',0.12,500,5000,'deep vent',
 '暗い深海では、赤いかさは黒っぽく見えるよ。一本だけとても長い触手を持つ仲間もいるんだ。',
 'The red bell appears nearly black at depth. Many have one exceptionally long trailing tentacle.',
 'https://www.mbari.org/animal/deep-sea-crown-jelly/');
species('amphipod','カイコウオオソコエビ','Hirondellea gigas','Hirondellea gigas',0.04,8000,10950,'trench',
 'エビのように見えるヨコエビの仲間。マリアナ海溝のいちばん深いところでも見つかったよ。',
 'This shrimp-like crustacean is an amphipod. Scientists found it even in Challenger Deep, the deepest part of the Mariana Trench.',
 'https://journals.plos.org/plosone/article?id=10.1371%2Fjournal.pone.0206710');
species('seal','バイカルアザラシ','Baikal seal','Pusa sibirica',1.3,0,160,'lake',
 'バイカル湖にすむアザラシ。冬はこおった湖に息つぎの穴をあけておくよ。',
 'This freshwater seal lives in Lake Baikal. It maintains breathing holes in the lake ice in winter.',adw+'Pusa_sibirica/');
species('boto','アマゾンカワイルカ','Amazon river dolphin','Inia geoffrensis',2.3,0,20,'river',
 '長い口と、もり上がったおでこが目印。雨で水がふえると、水につかった森の中にも泳ぎこむよ。',
 'Look for a long snout and a rounded forehead. When rivers rise, it can swim among the trees of flooded forests.',adw+'Inia_geoffrensis/');
species('perch','ナイルパーチ','Nile perch','Lates niloticus',1,0,45,'river lake',
 '銀色の大きな魚。ナイル川などにすみ、ビクトリア湖には人が持ちこんだんだ。',
 'A large silvery fish native to the Nile and other African rivers. People introduced it into Lake Victoria.',adw+'Lates_niloticus/');
species('clownfish','カクレクマノミ','Clown anemonefish','Amphiprion ocellaris',0.09,0,12,'reef',
 'オレンジ色の体に三本の白い帯。イソギンチャクの触手の間がかくれ家になるよ。',
 'Look for three white bands on an orange body. The tentacles of a sea anemone offer this fish shelter.',
 'https://www.aquariumofpacific.org/onlinelearningcenter/species/clown_anemonefish');
species('tang','ナンヨウハギ','Blue tang','Paracanthurus hepatus',0.25,1,30,'reef',
 '青い体に黒い線、尾びれは黄色。尾びれのつけ根には小さなとげがあるよ。',
 'A black pattern runs across its brilliant blue sides. Near the yellow tail is a small sharp spine.',au+'blue-tang-paracanthurus-hepatus/');
species('moray','ドクウツボ','Giant moray','Gymnothorax javanicus',1.8,1,45,'reef',
 '岩やサンゴのすきまがかくれ家。ウツボの仲間は口のおく、のどにも食べ物を送るあごがあるよ。',
 'A reef dweller that shelters in crevices. Morays have a second set of jaws in the throat to help them swallow.',au+'giant-moray-gymnothorax-javanicus-bleeker-1859/');
species('sunfish','マンボウ','Ocean sunfish','Mola mola',1.7,0,180,'uraga ocean med atlantic',
 '後ろが平らで、円盤のような体。背びれとおなか側のひれを動かして泳ぐよ。',
 'Its body is shaped like a disk with a flat back edge. Watch the tall fins above and below as it swims.',mba+'ocean-sunfish');
species('yellow','キイロハギ','Yellow tang','Zebrasoma flavescens',0.17,1,35,'reef',
 'うすく平たい、レモン色の体。つき出た口で岩などに生えた藻を食べるよ。',
 'Look for a thin lemon-yellow body and a pointed mouth used to graze on algae.',
 'https://www.georgiaaquarium.org/animal/yellow-tang/');
species('narwhal','イッカク','Narwhal','Monodon monoceros',4.6,0,500,'polarN',
 '長くのびた角のようなものは、じつは歯。ふつうはオスの左側の歯がらせん状にのびるよ。',
 'The long tusk is actually a tooth. Usually it grows from the left side of the upper jaw of a male.',fish+'narwhal');
species('snailfish','マリアナスネイルフィッシュ','Mariana snailfish','Pseudoliparis swirei',0.2,6300,8000,'trench',
 'やわらかく半透明の体と大きな胸びれが目印。マリアナ海溝のとても深いところを泳ぐ魚だよ。',
 'Its soft body is nearly transparent. Large pectoral fins help it swim far down in the Mariana Trench.',
 'https://www.deepoceanomics.org/speciesinfo.php?species=Psw1');
species('dubia','Hirondellea dubia','Hirondellea dubia','Hirondellea dubia',0.019,7000,10800,'trench',
 'トンガ海溝で調べられたヨコエビ。深さによって、見つかる体の大きさにも違いがあったよ。',
 'In the Tonga Trench, scientists found that the size of these amphipods varied with depth.',
 'https://pmc.ncbi.nlm.nih.gov/articles/PMC6287581/');
species('javaPod','ヨコエビの仲間（ジャワ海溝）','Java Trench amphipod','aff. Princaxelia sp.',0.05,5760,6957,'trench',
 'ジャワ海溝で、海底におろしたカメラに写ったヨコエビの仲間。くわしい種類はわかっていないよ。',
 'A lander camera recorded this amphipod deep in the Java Trench. Its exact species is still uncertain.',
 'https://www.frontiersin.org/journals/marine-science/articles/10.3389/fmars.2022.856992/full');
// The 18-species convention follows Penguins International. Each home is an
// illustrative offshore encounter point, never a nesting or tracking record.
const birds=new Map();
function bird(id,ja,en,latin,size,area,home,origin,jaText,enText,slug){
  species(id,ja,en+' penguin',latin,size,0,30,area,jaText,enText,
    'https://www.penguinsinternational.org/'+slug+'/');
  birds.set(id,Object.assign(list[list.length-1],{family:'penguin',home,origin}));
}
bird('adelie','アデリーペンギン','Adélie','Pygoscelis adeliae',0.7,'polarS',[-74,177],['ロス海','Ross Sea'],
  '黒い顔に白いアイリング。南極の岩場で、小石を集めて巣をつくるよ。','Look for a white ring around each eye. It collects pebbles to build a nest on rocky ground.','adelie-penguins');
bird('chinstrap','ヒゲペンギン','Chinstrap','Pygoscelis antarcticus',0.71,'polarS',[-61.8,-58.1],['サウスシェトランド諸島','South Shetland Islands'],
  '白い顔の下を左右に走る、あごひものような黒い線が名前の由来だよ。','A thin black line runs from cheek to cheek like the strap of a helmet.','chinstrap-penguins');
bird('gentoo','ジェンツーペンギン','Gentoo','Pygoscelis papua',0.77,'polarS',[-64.3,-63.89],['南極半島西岸','Western Antarctic Peninsula'],
  '目の上の白いもようは、頭の上でつながっているよ。オレンジ色のくちばしも目印。','Two white patches meet over the top of the head. Look for an orange bill, too.','gentoo-penguins');
bird('king','キングペンギン','King','Aptenodytes patagonicus',0.9,'ocean',[-54.17,-36.02],['サウスジョージア島沖','South Georgia'],
  '耳のそばのオレンジ色が、のどから胸にかけて明るい黄色に変わるよ。','Orange ear patches lead down to a golden wash across the upper breast.','king-penguins');
bird('african','ケープペンギン','African','Spheniscus demersus',0.6,'kelp',[-34.57,18.32],['喜望峰沖','Cape of Good Hope'],
  '南アフリカやナミビアにすむよ。目の上のピンク色の部分を見つけてね。','Found off South Africa and Namibia. Can you spot the pink skin above the eyes?','african-penguins');
bird('humboldt','フンボルトペンギン','Humboldt','Spheniscus humboldti',0.68,'ocean',[-13.3,-77.65],['ペルー沖','Peruvian coast'],
  '南米の太平洋側にすむよ。くちばしのつけ根のピンク色と、胸の黒い帯に注目。','A Pacific coast bird of South America. Look for pink skin around the bill and a dark band across the chest.','humboldt-penguins');
bird('galapagosBird','ガラパゴスペンギン','Galápagos','Spheniscus mendiculus',0.5,'ocean',[-0.72,-91.72],['ガラパゴス諸島','Galápagos Islands'],
  '赤道の近くの島々にすむ小さなペンギン。顔の白い線は目のうしろへ続くよ。','A small penguin living near the equator. Follow the white facial stripe around the back of the eye.','galapagos-penguins');
bird('magellan','マゼランペンギン','Magellanic','Spheniscus magellanicus',0.65,'ocean',[-51.97,-58.22],['フォークランド諸島沖','Falkland Islands'],
  'のどと胸に一本ずつ、二本の黒い帯があるよ。南米の南のほうで子育てをするんだ。','Two dark bands cross the front of the body. Breeding areas include the southern tip of South America.','magellanic-penguins');
bird('little','コガタペンギン','Little','Eudyptula minor',0.33,'kelp',[-43.75,173.42],['バンクス半島沖','Banks Peninsula'],
  '背中が青っぽい、世界でいちばん小さなペンギンだよ。','Blue feathers across its back help identify the smallest of the penguins.','little-penguins');
bird('fiordland','フィヨルドランドペンギン','Fiordland','Eudyptes pachyrhynchus',0.55,'kelp',[-45.11,166.5],['フィヨルドランド沖','Fiordland'],
  '黄色いかざり羽が目の上に広がるよ。ほおに細い白い線が見えることもあるんだ。','A wide yellow eyebrow tapers towards the bill. Some birds also have narrow white streaks on their cheeks.','fiordland-penguins');
bird('royal','ロイヤルペンギン','Royal','Eudyptes schlegeli',0.69,'ocean',[-54.48,159.25],['マッコーリー島沖','Macquarie Island'],
  '金色のかざり羽と、白っぽい顔が目印。マカロニペンギンと顔の色をくらべてみよう。','Golden plumes frame a pale face. Compare the face with that of the Macaroni penguin.','royal-penguins');
bird('snares','スネアーズペンギン','Snares','Eudyptes robustus',0.56,'kelp',[-48.12,166.87],['スネアーズ諸島沖','Snares Islands'],
  '太いくちばしのつけ根に、ピンク色の部分があるよ。子育てをするのはスネアーズ諸島だけ。','Look for pink skin at the base of a thick bill. This bird breeds only on the Snares Islands.','snares-penguins');
bird('erect','シュレーターペンギン','Erect-crested','Eudyptes sclateri',0.67,'ocean',[-49.72,178.29],['アンティポデス諸島沖','Antipodes Islands'],
  'まゆ毛のような黄色いかざり羽が、頭の上にぴんと立っているよ。','Bright yellow eyebrow feathers rise into stiff, upright plumes.','erect-crested-penguins');
bird('yellowEye','キガシラペンギン','Yellow-eyed','Megadyptes antipodes',0.65,'kelp',[-45.6,171.3],['ニュージーランド南島沖','South Island'],
  'ニュージーランドでくらすよ。黄色い目と、目から後頭部に続く黄色の帯が目印。','Resident of New Zealand. A yellow band curves from the pale eyes around the back of the head.','yellow-eyed-penguins');
bird('northRock','キタイワトビペンギン','Northern rockhopper','Eudyptes moseleyi',0.54,'atlantic',[-37.16,-12.48],['トリスタンダクーニャ島沖','Tristan da Cunha'],
  '目の上から長くのびる黄色いかざり羽。ミナミイワトビペンギンよりも長いよ。','The long yellow tassels extend farther than those of the southern rockhopper.','northern-rockhopper-penguins');
bird('southRock','ミナミイワトビペンギン','Southern rockhopper','Eudyptes chrysocome',0.51,'ocean',[-51.94,-61.4],['西フォークランド島沖','West Falkland'],
  '赤い目と、横に広がる短めの黄色いかざり羽が目印だよ。','Look for red eyes and short yellow plumes that flare out to the sides.','southern-rockhopper-penguin');
bird('macaroni','マカロニペンギン','Macaroni','Eudyptes chrysolophus',0.71,'ocean',[-49.48,70.82],['ケルゲレン諸島沖','Kerguelen Islands'],
  '黒い顔の上で、オレンジ色に近いかざり羽が真ん中から左右に分かれるよ。','Long golden-orange feathers part at the center of the forehead above a black face.','macaroni-penguins');
Object.assign(list.find(f=>f.id==='penguin'),{family:'penguin',home:[-64.7,-64.59],origin:['南極半島','Antarctic Peninsula']});
// Broad regional filters, not population maps. Coordinates in decimal degrees, longitude −180…180.
function native(id,lat,lon) {
  const bird=birds.get(id);
  if(bird) {
    const [u,v]=bird.home;
    const delta=Math.abs(((lon-v+540)%360)-180)*Math.cos(u*Math.PI/180);
    return (lat-u)**2+delta**2<2.25;
  }
  const a=Math.abs(lat);
  switch(id) {
    case 'boto':return lon>=-81 && lon<=-48 && lat<8 && lat>-17;
    case 'perch':return lon>=26 && lon<=37 && lat>-5 && lat<33;
    case 'seal':return lon>=103 && lon<111 && lat>=51 && lat<=56;
    case 'yellow':return lat>=3 && lat<=34 && (lon>118 || lon<-152);
    case 'tang':return a<=32 && (lon>40 || lon<-133) && !(lon<-150 && lat>13);
    case 'octopus':return lat>=33&&lat<=60&&(lon>=135||lon< -117);
    case 'seahorse':return a<33&&(lon>42||lon< -139);
    case 'puffer':return a<=31&&(lon>44||lon< -136)&&!(lon< -150&&lat>12);
    case 'hammerhead':return a<=36;
    case 'moray':return a<=32 && (lon>32 || lon<-123) && !(lon<-150 && lat>13);
    case 'clownfish':return lat>=-22 && lat<30 && lon>=89 && lon<140;
    case 'penguin':return lat<-60;
    case 'narwhal':return lat>=61 && lat<88 && lon>-110 && lon<70;
    case 'clione':return lat>50;
    case 'amphipod':return lon>=125 && lon<=152 && lat>=3 && lat<=45;
    case 'snailfish':return lon>=140 && lon<=150 && lat>=10 && lat<=24;
    case 'dubia':return lat< -10 && lat> -40 && abs(lon)>165;
    case 'javaPod':return lat< -5 && lat> -15 && lon>=100 && lon<=121;
    case 'whaleShark': case 'manta':return a<=34;
    case 'turtle':case 'dolphin':return a<=46;
    case 'orca':case 'humpback':return a<83;
    case 'lantern':return lat>5&&lat<52&&(lon>=124||lon< -112);
    case 'oarfish':return a<46&&(lon>39||lon< -95);
    case 'frilled':return a<54&&(lon>118||lon< -111||lon> -83&&lon<10);
    case 'shark':case 'sunfish':case 'squid':case 'goblin':case 'angler':return a<58;
    default:return true;
  }
}

// A tiny loft modeller. Each continuously moving part is a single indexed mesh,
// with linear-light vertex colours. Nothing is downloaded or fetched at runtime.
const tau=2*Math.PI, {sin,cos,abs,pow,sqrt,exp,min,max}=Math;
const sat=x=>Math.min(1,Math.max(0,x)), sq=x=>x*x;
function mix(a,b,x) {
  x=sat(x);
  return (Math.round((a>>16)*(1-x)+(b>>16)*x)<<16) |
    (Math.round(((a>>8)&255)*(1-x)+((b>>8)&255)*x)<<8) |
    Math.round((a&255)*(1-x)+(b&255)*x);
}
const lum=Array.from({length:256},(_,i)=>i<=10?i/3294.6:pow((i/255+.055)/1.055,2.4));
// Synchronous build flag. Coarse profiles use the same knots and pose as the
// close version so a fin tip never disappears when changing distance.
let distant=false;
const radial=n=>distant?max(6,Math.ceil(n*.2)*2):n;
function curve(a,b,c,d,t) {
  // Limit tangents at changes in slope to keep narrow fins from folding over.
  const m=(b-a)*(c-b)>0?2*(b-a)*(c-b)/(c-a):0;
  const n=(c-b)*(d-c)>0?2*(c-b)*(d-c)/(d-b):0;
  return b+(c-b)*t*t*(3-2*t)+t*(1-t)*(m*(1-t)-n*t);
}
class Skin {
  constructor(){ this.v=[]; this.c=[]; this.i=[]; }
  patch(n,k,point,paint,flip=false) {
    const off=this.v.length/3, procedural=typeof paint==='function';
    for(let i=0;i<=k;i++){
      for(let j=0;j<n;j++){
        const a=j*tau/n, [x,y,z]=point(i/k,a,i), c=procedural?paint(x,y,z,a,i/k):paint;
        this.v.push(x,y,z); this.c.push(lum[c>>16],lum[(c>>8)&255],lum[c&255]);
        if(i===k) continue;
        const p=off+i*n+j,q=off+i*n+(j+1)%n;
        if(flip)this.i.push(p,q+n,p+n, p,q,q+n);
        else this.i.push(p,p+n,q+n, p,q+n,q);
      }
    }
  }
  // Profile columns: axial station, first & second radii, first & second offsets.
  loft(rows,paint,axis=0,n=24,sub=4){
    if(distant){n=radial(n);sub=max(1,Math.round(sub*.37));}
    const last=rows.length-1;
    let s,a,b,u,v;
    this.patch(n,last*sub,(t,o,index)=>{
      if(o===0){
        const j=min(last-1,Math.floor(index/sub)),f=index/sub-j;
        const A=rows[max(0,j-1)],B=rows[j],C=rows[j+1],D=rows[min(last,j+2)];
        s=B[0]+(C[0]-B[0])*f;
        const val=l=>curve(A[l]||0,B[l]||0,C[l]||0,D[l]||0,f);
        a=val(1);b=val(2);u=val(3);v=val(4);
      }
      const r=a*sin(o)+u, p=b*cos(o)+v;
      return axis===0?[s,r,p]:axis===1?[r,s,p]:[r,p,s];
    },paint,(rows[last][0]<rows[0][0])!==(axis===1));
  }
  ell(x,y,z,a,b,c,col,n=16,k=Math.ceil(n*.62)){
    if(distant){n=radial(n);k=max(3,Math.round(k*.41));}
    this.patch(n,k,(t,o)=>[x-a*cos(t*Math.PI),y+b*sin(t*Math.PI)*sin(o),z+c*sin(t*Math.PI)*cos(o)],col);
  }
  tube(path,r,col,n=6,m=path.length*3,taper=.1){
    if(distant){n=max(4,Math.round(n*.52));m=max(3,Math.ceil(m*.43));}
    const q=new THREE.CatmullRomCurve3(path.map(a=>new THREE.Vector3(...a)));
    const f=q.computeFrenetFrames(m,false),p=q.getPoints(m);
    this.patch(n,m,(t,o,i)=>{
      const R=r*(1+(taper-1)*t*t);
      return p[i].clone().addScaledVector(f.normals[i],R*sin(o)).addScaledVector(f.binormals[i],R*cos(o)).toArray();
    },col);
  }
  eyes(x,y,z,r,ring=0xe3b26b,glint=true) {
    for(const s of [-1,1]){
      this.ell(x,y,z*s,r*1.16,r,r*.52,ring);
      this.ell(x+r*.07,y,(z+r*.29)*s,r*.88,r*.85,r*.38,0x091726);
      if(glint) this.ell(x+r*.34,y+r*.34,(z+r*.625)*s,r*.175,r*.175,r*.085,0xf5ffff,8);
    }
  }
  mesh(g,options={}) {
    const geo=new THREE.BufferGeometry();
    geo.setAttribute('position',new THREE.Float32BufferAttribute(this.v,3));
    geo.setAttribute('color',new THREE.Float32BufferAttribute(this.c,3));
    geo.setIndex(this.i);geo.computeVertexNormals();
    const mat=new THREE.MeshPhongMaterial({vertexColors:true,shininess:19,specular:0x242126,emissive:0x050709,...options});
    const m=new THREE.Mesh(geo,mat);
    g.add(m);
    return m;
  }
}
// Sparse deformation in local space. Per-vertex amplitudes only need calculating once.
function flex(mesh,axis,weight,omega) {
  const pos=mesh.geometry.attributes.position, a=pos.array, records=[];
  for(let i=0;i<a.length;i+=3) {
    const [amp,phase]=weight(a[i],a[i+1],a[i+2]);
    if(abs(amp)>.00001) records.push(i+axis,a[i+axis],amp*cos(phase),amp*sin(phase));
  }
  const v=new Float32Array(records);
  pos.setUsage(THREE.DynamicDrawUsage);
  return t=>{
    const s=sin(omega*t),c=cos(omega*t);
    for(let i=0;i<v.length;i+=4)a[v[i]]=v[i+1]+s*v[i+2]+c*v[i+3];
    pos.needsUpdate=true;
  };
}
function wing(h,s,rows,col,n=12,sub=3){h.loft(rows.map(([z,...r])=>[z*s,...r]),col,2,n,sub);}
function dorsal(h,rows,col,n=12,sub=3){h.loft(rows,col,1,n,sub);}
function honey(x,y) {
  y+=sin(3*x)*.04; x+=sin(5*y)*.042;
  const v=Math.round(y/.866),u=Math.round(x-.5*v)+.5*v;
  let d=1;
  for(let j=-1;j<=1;j++){
    const a=y-(v+j)*.866,b=x-u-j*.5;
    d=min(d,sq(a)+sq(b-Math.round(b)));
  }
  return sqrt(d);
}
function turtle(g) {
  const h=new Skin();
  // Irregular scutes arranged around a central vertebral row and marginal rim.
  const plates=[];
  for(let i=-2;i<=2;i++){
    plates.push([i*.38,0,.84+i*.01,1]);
    for(const side of [-1,1])plates.push([i*.317,side*(.55-.048*i*i),1,.78]);
  }
  for(let j=0;j<24;j++)plates.push([1.05*cos(j*tau/24),1.01*sin(j*tau/24),1,1]);
  const shell=(x,y,z)=>{
    const X=(x+.067)/.381,Z=z/(.296*(1+.13*X)), d=sqrt(X*X+Z*Z);
    if(d>.963)return mix(0xcb8135,0xffdb83,(d-.963)*35);
    let one=9,two=9,index=0;
    for(let i=0;i<plates.length;i++){
      const p=plates[i],dist=sq((X-p[0])*p[2])+sq((Z-p[1])*p[3]);
      if(dist<one){two=one;one=dist;index=i;}else two=min(two,dist);
    }
    const seam=(sqrt(two)-sqrt(one))*26;
    const fibre=sin(30*X+22*Z+index)*.11+sin(91*X+61*Z)*.08;
    let amber=mix(0x763418,0xe9a548,.44+.21*cos(index*13)+fibre+.26*sin(29*sqrt(one)+sin(18*X)*.7));
    amber=mix(amber,0x5a2715,1.5-seam*.6);
    return mix(0xffcf76,amber,seam*1.5);
  };
  h.patch(distant?48:160,distant?19:72,(t,o)=>{
    const r=sin(t*Math.PI/2),X=r*sin(o);
    return [-.067+.381*X,-.018+.171*cos(t*Math.PI/2)*(1-.1*X),.296*r*cos(o)*(1+.13*X)];
  },shell);
  h.ell(-.06,-.026,0,.375,.078,.293,(x,y)=>mix(0xb96925,0xffebac,(-y-.022)*76),40);
  const skin=(x,y,z,o)=>{
    const d=honey(x*24,o*2.35+sin(x*22)*.4);
    return mix(mix(0x9c5223,0xd77d38,.47+.45*sin(72*x+o*13)),0xffdb91,(d-.33)*7+max(0,-sin(o)-.2)*1.5);
  };
  h.ell(.266,-.011,0,.127,.071,.087,skin,40,24);
  h.loft([[.299,.02,.014],[.31,.061,.074],[.352,.089,.093,.016],[.405,.087,.092,.018],[.47,.061,.067,.014],[.5,.032,.03,.004],[.506,0,0,.003]],skin,0,56,6);
  h.ell(.42,-.028,0,.084,.037,.074,0xeeb15e,24);
  for(const s of [-1,1]){
    h.tube([[.502,-.012,.021*s],[.48,-.017,.054*s],[.443,-.029,.076*s],[.401,-.021,.087*s]],.0034,0x572f1a);
    h.ell(.491,.032,.025*s,.0065,.0038,.004,0x492815,10);
  }
  h.eyes(.418,.031,.087,.022,0xe3af60);
  for(const s of [-1,1]){
    const finPaint=(x,y,z)=>mix(mix(0x855126,0xd98f44,.55+sin(z*34+x*24)*.4),0xffde91,(honey(x*23,z*25)-.32)*6);
    wing(h,s,[[.089,.07,.039,.162,-.017],[.211,.104,.04,.163,-.027],[.302,.104,.03,.128,-.056],[.413,.076,.02,.069,-.103],[.524,.042,.012,-.037,-.144],[.56,0,0,-.105,-.158]],finPaint,44,8);
    wing(h,s,[[.066,.056,.025,-.291,-.04],[.15,.102,.024,-.371,-.067],[.216,.065,.019,-.398,-.103],[.24,0,0,-.421,-.116]],finPaint,32,5);
  }
  h.ell(-.424,-.025,0,.063,.018,.013,0xaf652f);
  // Pale shields on the plastron. Their joints follow the curve of the belly.
  for(const s of [-1,1]){
    const b=(x,z)=>[x,-.026-.078*sqrt(max(0,1-sq((x+.06)/.375)-sq(z/.293))),z*s];
    for(let i=0;i<5;i++){
      const x=-.296+.113*i;
      h.tube([b(x,0),b(x+.003,.063),b(x+.009,.122),b(x+.015,.164)],.0023,0xd49958,6,12,.42);
    }
    if(s>0)h.tube([-.365,-.295,-.175,-.065,.055,.17,.246].map(x=>b(x,0)),.0027,0xba8551,6,22,.63);
  }
  const m=h.mesh(g,{shininess:24,specular:0x413523});
  pigment(m,h.v.length/3,'diffuseColor.rgb*=1.+.039*sin(460.*x+88.*z+sin(87.*y));');
  return flex(m,1,(x,y,z)=>[.79*max(0,abs(z)-.292),-abs(z)*2.7+x*2.1],1.84);
}

function cetacean(g,id) {
  const h=new Skin(),D=id==='dolphin',B=id==='boto',O=id==='orca',N=id==='narwhal',H=id==='humpback';
  const back=D?0x6486a2:B?0xcd8790:O?0x0c2234:N?0x738797:0x26405a,
        belly=D?0xd8f0f1:B?0xffdfc5:O?0xf8fdf2:N?0xe5eff1:0xc5d2d3;
  const paint=(x,y,z,a)=>{
    const v=sin(a);
    if(O){
      const eye=sq((x-.291)/.061)+sq((y-.026-.28*(x-.291))/.023);
      const flank=sq((x+.179)/.083)+sq((y+.026-.34*(x+.179))/.017);
      const chin=min((-.62-.22*sin(9*x)-v)*13,(x+.37)*34);
      const saddle=min((-.045-x)*48,(x+.158-.06*v)*48,(v-.25-abs(x+.1)*3.6)*10);
      return mix(mix(back,0x8697aa,saddle+.5),belly,.5+max(chin,1.4*(1-eye),1.2*(1-flank)));
    }
    if(N) return mix(belly,back,v*.49+.39+.35*sin(x*195+cos(11*a))*sin(a*23+12*x)+x*.32);
    if(H) return mix(back,belly,(-v-.59)*2.4+.14*sin(x*60)*sin(a*10));
    return mix(back,belly,(-v+.15)*.87+.07*sin(17*x));
  };
  let rows=[[-.43,0,0],[-.405,.017,.048],[-.35,.028,.022],[-.255,.047,.041],[-.10,.078,.068],[.055,.091,.084],[.209,.082,.076]];
  if(O||H||N)rows=[[-.43,0,0],[-.4,.023,.041],[-.33,.033,.028],[-.19,.055,.051],[-.07,.081,.074],[.073,.104,.098],[.207,.107,.098]];
  const head=H?[[.335,.09,.088,-.005],[.438,.061,.059,-.01],[.49,.028,.026,.002],[.5,0,0,.009]]:
    O||N?[[.34,.093,.085,.004],[.433,.066,.068,-.004],[.483,.037,.046,-.014],[.5,0,0,-.021]]:
    B?[[.265,.067,.062,.004],[.315,.056,.058,.005],[.344,.029,.029,-.018],[.472,.012,.014,-.004],[.5,0,0,0]]:
    [[.311,.074,.069],[.372,.056,.052,-.001],[.401,.027,.033,-.02],[.483,.017,.021,-.018],[.5,0,0,-.014]];
  h.loft(rows.concat(head),paint,0,N?54:O?60:D?48:44,O?12:N||D?9:4);
  const bodyCount=h.v.length/3;
  if(D||O){
    const x=O?.27:.272,y=O?.103:.078;
    h.ell(x,y-.003,0,.011,.0037,.02,back);
    h.tube([[x-.002,y-.003,-.012],[x+.002,y,0],[x-.002,y-.003,.012]],.0021,0x122631,7,11,.88);
  }
  if(N){
    h.loft([[.464,.016,.016,-.01,.02],[.635,.012,.012,-.006,.02],[.924,0,0,.002,.02]],
      (x,y,z,a)=>mix(0xfff2cb,0xa39167,.42+.38*sin(201*x+2*a)),0,14,48);
  }else if(O){
    dorsal(h,[[.068,.088,.021,.03],[.127,.049,.012,.017],[.221,.022,.005,-.008],[.26,0,0,-.035]],back);
  }else if(B||H){
    dorsal(h,[[.06,.141,.022,-.055],[.095,.054,.011,-.098],[.112,0,0,-.134]],back);
  }else {
    dorsal(h,[[.064,.095,.022,.023],[.114,.037,.012,.006],[.148,.016,.005,-.019],[.159,0,0,-.054]],back);
  }
  const eye=B?.297:O?.36:H?.265:N?.366:.336;
  h.eyes(eye,-.01,B?.062:O?.082:H?.096:N?.081:.064,B?.0066:H?.005:.0082,0x263340);
  for(const s of [-1,1]){
    wing(h,s,[[0,.031,.01,-.407],[.036,.054,.012,-.42],[.099,.039,.007,-.434],[.139,.022,.004,-.458],[.17,0,0,-.5]],back);
    if(H){
      wing(h,s,[[.07,.047,.018,.198,-.038],[.152,.046,.014,.152,-.064],[.227,.04,.011,.094,-.082],[.309,.026,.007,.028,-.095],[.35,0,0,-.018,-.101]],
        (x,y,z)=>mix(0x365369,0xe5f5ee,abs(z)*6-.41));
      for(let i=0;i<8;i++) {
        const f=i/8;
        h.ell(.23-.169*f,-.05-.05*f,s*(.12+.2*f),.009,.008,.009,0xa8c4d0,8);
        h.ell(.255+.235*f,.097-.056*f,s*.036*(1-f),.006,.006,.006,back,8);
      }
      for(let i=1;i<7;i++)h.tube([[.467,-.024,.004*i*s],[.35,-.092+.0012*i*i,.01*i*s],[.23,-.107+.0012*i*i,.011*i*s],[.08,-.103+.00085*i*i,.01*i*s]],.0014,0x577086);
    }else{
      wing(h,s,O?[[.048,.04,.019,.216,-.028],[.097,.063,.016,.204,-.048],
        [.149,.072,.012,.177,-.072],[.184,.056,.008,.142,-.087],[.206,.031,.005,.121,-.094],[.214,0,0,.112,-.097]]:
        [[.047,.035,.015,.219,-.041],[.096,.054,.013,.186,-.058],[.154,.03,.009,.131,-.091],[.191,0,0,.082,-.11]],
        B?0xd48e8d:(x,y,z,o,t)=>mix(back,O?0x243a49:0xabbec7,.47*sat(.8-cos(o))+.06*sin(11*t)),20,5);
    }
    const path=B?[[.306,-.02,.058],[.348,-.018,.029],[.45,-.008,.0172],[.496,-.003,.006]]:
      O||N?[[.35,-.025,.08],[.435,-.028,.066],[.477,-.025,.049],[.495,-.022,.023]]:
      H?[[.26,-.002,.098],[.35,.006,.085],[.446,.01,.056],[.493,.012,.022]]:
      [[.342,-.02,.061],[.385,-.027,.042],[.425,-.025,.029],[.484,-.019,.021]];
    h.tube(path.map(([x,y,z])=>[x,y,z*s]),.0024,0x17263b,6,16,.42);
  }
  const m=h.mesh(g,{shininess:44,specular:0x3b464c});
  if(O)pigment(m,bodyCount,`
    float v=y/max(.001,length(vec2(y,z)));
    float eye=length(vec2((x-.29)/.064,(y-.026-.28*(x-.29))/.023));
    float flank=length(vec2((x+.165)/.081,(y+.028-.347*(x+.165))/.015));
    float saddle=smoothstep(.25,.41,v-abs(x+.085)*4.)*smoothstep(-.126,-.076,x-.015*v)*(1.-smoothstep(-.057,-.023,x));
    float white=max(1.-smoothstep(.945,1.046,min(eye,flank)),smoothstep(-.036,.036,-.62-.203*sin(9.*x)-v)*smoothstep(-.385,-.347,x));
    vec3 dark=mix(vec3(.004,.011,.023),vec3(.013,.03,.051),.53+.45*v);
    diffuseColor.rgb=mix(mix(dark,vec3(.22,.33,.417),saddle),vec3(.94,.969,.884),white);
  `,true);
  if(D)pigment(m,bodyCount,`
    float v=y/max(.012,length(vec2(y,z)));
    float stripe=y-.006+.026*sin(10.*x-.5);
    float side=exp(-pow(abs(stripe*41.),2.))*smoothstep(-.33,-.09,x)*(1.-smoothstep(.121,.237,x));
    diffuseColor.rgb*=1.-.23*side-.087*smoothstep(.03,.75,v);
  `);
  return flex(m,1,(x,y,z)=>[.095*sq(sat((.05-x)*1.9))+.12*max(0,abs(z)-.11),x*4],H?1.35:O?1.92:2.9);
}
// Deep-water sharks keep their jaws closed. The tail sweep is a slow travelling
// wave, with the most pronounced displacement at the tip of the upper lobe.
function deepShark(g,id){
  const F=id==='frilled',h=new Skin();
  const top=F?0x3f303a:0x9e506b,base=F?0x86604d:0xd58c90,belly=F?0xd3a983:0xffdcc0;
  const back=(x,y,z,a)=>{
    const marks=.045*sin(78*x+6*a)*cos(27*a+28*x)+.025*cos(a*36+x*155);
    const tint=mix(top,base,.82-.78*sin(a)+marks);
    return mix(tint,belly,.26-.44*sin(a)+marks+.14*exp(-sq(sin(a)*12)));
  };
  const fin=(x,y,z,a,t)=>mix(mix(top,base,.55+.19*sin(x*172+46*z+27*y)),belly,t*t*.3);
  // The caudal fin runs into the body. Neither model has the crescent
  // outline used for the great white shark.
  const rows=F?
    [[-.50,0,0,.076],[-.468,.01,.003,.062],[-.438,.019,.005,.048],[-.36,.031,.009,.024],
     [-.31,.024,.012,.009],[-.22,.028,.023,0],[-.114,.042,.031,-.005],[.05,.054,.042,-.005],
     [.166,.054,.044],[.254,.05,.044],[.32,.051,.046],[.391,.051,.045],[.455,.041,.036,.002],[.489,.024,.022,.004],[.501,0,0,.001]]:
    [[-.501,0,0,.092],[-.47,.015,.003,.076],[-.45,.012,.004,.069],[-.436,.021,.005,.057],[-.342,.041,.015,.021],
     [-.309,.028,.019,.014],[-.212,.03,.025,.004],[-.094,.05,.04],[.047,.07,.056,-.005],
     [.165,.079,.065,-.004],[.234,.072,.061,.002],[.289,.054,.054,.011],[.324,.032,.043,.022],
     [.381,.019,.032,.029],[.473,.008,.016,.039],[.499,.003,.008,.042],[.506,0,0,.043]];
  h.loft(rows,(x,y,z,a)=>{
    let c=back(x,y,z,a);
    if(!F&&x>.324)c=mix(c,0xf9afa7,.49-.24*sin(a));
    if(x<-.32)c=mix(c,top,.26+.11*sin(185*x+88*y));
    return c;
  },0,42,5);
  if(F){
    dorsal(h,[[.022,.057,.009,-.184],[.047,.045,.007,-.191],[.061,.017,.004,-.219],[.064,0,0,-.234]],fin);
    dorsal(h,[[-.017,.062,.009,-.225],[-.049,.047,.006,-.23],[-.06,.019,.004,-.245],[-.062,0,0,-.259]],fin);
  }else{
    for(const [x,y] of [[.001,.049],[-.183,.022]]){
      dorsal(h,[[y,.046,.012,x],[y+.03,.032,.008,x-.011],[y+.049,.016,.004,x-.023],[y+.05,0,0,x-.031]],fin);
    }
    dorsal(h,[[-.018,.049,.013,-.189],[-.048,.04,.006,-.209],[-.065,.018,.003,-.224],[-.067,0,0,-.236]],fin);
    h.loft([[.227,0,0,-.021],[.26,.036,.047,-.018],[.302,.025,.042,-.021],[.328,.017,.035,-.018],
      [.349,.01,.026,-.017],[.352,0,0,-.017]],(x,y,z,a)=>mix(0xa74555,belly,.51-.38*sin(a)),0,28,4);
  }
  for(const s of [-1,1]){
    wing(h,s,F?[[.027,.038,.013,.193,-.014],[.053,.041,.01,.175,-.024],[.084,.037,.007,.144,-.042],
       [.103,.015,.004,.122,-.053],[.105,0,0,.111,-.055]]:
      [[.038,.044,.021,.134,-.021],[.073,.045,.014,.112,-.037],[.114,.028,.009,.083,-.058],
       [.122,.017,.005,.078,-.063],[.126,0,0,.075,-.064]],fin,18,4);
    const px=F?-.098:-.084;
    wing(h,s,[[.014,.048,.012,px,-.024],[.046,.033,.007,px-.019,-.039],[.062,.015,.004,px-.033,-.047],[.065,0,0,px-.039,-.048]],fin);
    if(F){
      // Six openings on each flank. Narrow russet fringes wrap around the throat.
      for(let i=0;i<6;i++){
        const x=.322-i*.0178;
        const fold=[[x,.025,.04*s],[x+.006,.009,.046*s],[x+.005,-.012,.045*s],[x,-.034,.035*s],[x-.01,-.048,.015*s]];
        if(i===0)fold.push([x-.012,-.052,0]);
        h.tube(fold,.0049,0x48222b,8,15,.6);
        h.tube(fold.map(([x,y,z])=>[x-.004,y,z*1.035]),.004,0xcd705b,7,16,.73);
        h.tube(fold.map(([x,y,z])=>[x-.006,y+.001,z*1.064]),.002,0xf5b385,7,16,.75);
      }
      h.tube([[.405,-.011,.044*s],[.432,-.014,.04*s],[.466,-.013,.032*s],[.49,-.006,.02*s],[.501,.002,0]],.003,0x382235,7,18,.86);
      h.ell(.474,.013,s*.029,.006,.003,.0026,0x633339,9,6);
      h.tube([[.21,.001,s*.044],[.13,-.008,s*.044],[.007,-.011,s*.041],[-.094,-.009,s*.034]],.0027,0x674344);
    }else{
      for(let i=0;i<5;i++){
        const x=.163+i*.014;
        h.tube([[x,.027,.058*s],[x+.005,.01,.065*s],[x+.003,-.014,.064*s],[x-.007,-.037,.056*s]],.0029,0x884052,7,12,.54);
      }
      h.tube([[.248,-.026,.054*s],[.279,-.025,.049*s],[.318,-.02,.039*s],[.344,-.014,.03*s],[.352,-.011,0]],.0032,0x6e3248,8,17,.96);
      h.tube([[.277,-.037,.043*s],[.306,-.03,.038*s],[.33,-.024,.033*s],[.345,-.021,.025*s]],.0025,0xffc5ac);
      h.ell(.336,.002,.032*s,.005,.0035,.003,0x844453,9);
      h.tube([[.324,.026,s*.042],[.374,.035,s*.031],[.445,.039,s*.02],[.495,.043,s*.01]],.0014,0xffdfc2,6,16,.68);
      for(let i=0;i<8;i++)h.ell(.362+i*.014,.022+i*.002,s*(.032-i*.0024),.0014,.0013,.0012,0x98545a,6,4);
    }
  }
  if(F)h.eyes(.414,.015,.042,.0115,0xd49b62);
  else h.eyes(.289,.02,.054,.0079,0xbfb8a4);
  const model=h.mesh(g,{shininess:F?18:27,specular:0x343035});
  return flex(model,2,x=>[(F?.159:.125)*pow(sat((.32-x)*1.22),F?1.48:1.81),x*(F?8.7:5.1)],F?1.44:1.24);
}

function footballfish(g,id){
  const globe=id==='lantern',h=new Skin(),rod=new Skin(),glow=new Skin();
  const dark=globe?0x23172d:0x1b1837,rust=globe?0xa45243:0x735171;
  const hue=(x,y,z,a)=>{
    const w=.36+.2*cos(a*3+8*x)+.15*sin(x*42+11*a)*sin(a*6-17*x)+.05*sin(x*128+25*a);
    return mix(mix(dark,rust,w),0xedaf75,max(0,-sin(a))*.15);
  };
  const fin=(x,y,z,a)=>mix(0x3a213b,globe?0xcc7454:0x98727d,.5+.24*cos(75*y+abs(z)*45+13*x)+.13*cos(a));
  const rows=globe?
    [[-.36,.006,.004],[-.293,.064,.048],[-.235,.126,.11],[-.131,.236,.184,-.01],[-.012,.306,.236,-.01],
      [.148,.338,.275,-.014],[.265,.313,.26,-.009],[.365,.257,.221,-.009],[.452,.154,.152,-.02],[.492,.082,.077,-.02],[.498,0,0,-.017]]:
    [[-.36,.007,.004],[-.293,.045,.05],[-.221,.092,.084],[-.09,.184,.16],[.08,.236,.211],[.259,.225,.178],
     [.383,.182,.14],[.46,.116,.098],[.493,.063,.058],[.5,0,0]];
  h.loft(rows,hue,0,56,7);
  const r=globe?1:.78;
  if(globe){
    // Dermal plates with small central points, distributed along the skin.
    for(let j=2;j<=7;j++){
      const [x,ry,rz,y=0]=rows[j];
      const n=[0,0,5,9,11,13,10,7][j];
      for(let k=0;k<n;k++){
        const a=tau*(k+.31*j+.08*sin(k))/n,c=cos(a),v=sin(a);
        const p=x+.016*sin(k*1.7+j),q=y+ry*v,z=rz*c;
        const R=.014+.005*sin(11*k+j);
        h.ell(p,q,z,R*1.32,R,R,0x865148,9,6);
        h.tube([[p,q,z],[p-.006,q+.014*v,z+.014*c],[p-.016,q+.024*v,z+.024*c]],R*.67,0xb27a5e,6,4,.04);
      }
    }
  }
  h.loft([[-.53,.025,.004],[-.522,.11,.006],[-.493,.138,.012],[-.433,.104,.018],[-.331,.047,.019],[-.255,.027,.012]],fin,0,20,5);
  for(const s of [-1,1]){
    dorsal(h,[[.04*s,.075,.012,-.232],[.115*s,.075,.008,-.246],[.153*s,.035,.005,-.279],[.16*s,0,0,-.289]],fin);
    wing(h,s,[[.17*r,.054,.056,-.027,-.029],[.222*r,.079,.076,-.076,-.049],[.266*r,.065,.071,-.142,-.063],[.284*r,0,0,-.18,-.078]],fin,20,4);
    const lip=globe?[[.216,-.043,.273*s],[.294,-.078,.247*s],[.388,-.059,.21*s],[.46,-.023,.147*s],[.497,.016,.06*s],[.496,.019,0]]:
      [[.21,-.023,.192*s],[.298,-.051,.175*s],[.395,-.025,.134*s],[.461,.011,.097*s],[.494,.032,.054*s],[.494,.039,0]];
    h.tube(lip,.013,0x241321,9,24,.91);
    h.tube(lip.map(([x,y,z])=>[x,y-.016,z*.989]),.011,globe?0xc57759:0x9c6573,8,24,.94);
    const x=globe?.303:.299,y=globe?.113:.096,z=globe?.231:.152;
    h.ell(x-.008,y+.02,s*(z-.007),.065,.039,.021,globe?0x65332f:0x352042,18);
  }
  if(globe)h.eyes(.305,.104,.234,.033,0xe8a957);
  else h.eyes(.307,.091,.158,.035,0xe9ab54);
  // Female lure. Branching filaments distinguish a footballfish from a black seadevil.
  const start=globe?.296:.207;
  rod.tube([[.17,start,0],[.216,start+.123,.01],[.347,start+.194,.016],[.494,start+.159,.011],[.548,start+.057,0]],globe?.022:.013,globe?0xae725c:0xb99685,12,32,.69);
  const x=.55,y=start+.033,R=globe?.058:.048;
  rod.ell(x,y+.026,0,R*.9,R*.77,R*.84,0x759c89);
  if(globe)for(let j=0;j<10;j++){
    const a=j*tau/10,b=cos(a),c=sin(a),s=.087+.036*sin(j*8.21);
    const tip=[x+b*s,y-.068+.029*sin(11*j),s*c];
    rod.tube([[x+b*.021,y+.025,c*.021],[x+b*s*.79,y+.032,c*s*.79],[x+b*s*1.12,y-.008,c*s*1.12],tip],.0056,0x88d7c1,7,15,.24);
    rod.tube([[x+b*s*1.12,y-.008,c*s*1.12],[tip[0]+b*.03,tip[1]+.021,tip[2]+c*.03]],.0029,0x94f3cf,5,7,.24);
    glow.ell(...tip,.0065,.0071,.0065,0x93ffec,8,5);
  }
  glow.ell(x,y,0,R,R*1.08,R,0xc2fff3,22);
  const lure=new THREE.Group();g.add(lure);
  rod.mesh(lure);const bulb=glow.mesh(lure,{emissive:0x81fff4,shininess:7});
  // A soft additive falloff for the luminous tip. No flashing or scene-wide light.
  const halo=new THREE.Mesh(new THREE.PlaneGeometry(R*6.6,R*6.6),new THREE.ShaderMaterial({
    transparent:true,depthWrite:false,blending:THREE.AdditiveBlending,
    vertexShader:'varying vec2 v;void main(){v=uv*2.0-1.0;vec4 c=modelViewMatrix*vec4(0.,0.,0.,1.);c.xy+=position.xy*length(modelViewMatrix[0].xyz);gl_Position=projectionMatrix*c;}',
    fragmentShader:'varying vec2 v;void main(){float q=max(0.,1.-length(v));gl_FragColor=vec4(.18,.91,1.,q*q*.85);}'
  }));
  halo.position.set(x,y,0);lure.add(halo);
  const paddle=flex(h.mesh(g,{shininess:14,specular:0x282032}),2,x=>[.082*sq(sat((.02-x)*1.8)),x*5.7],2.18);
  return t=>{
    const a=.075*sin(t*1.13),b=.078*cos(t*.72);
    lure.rotation.set(b,0,a);
    lure.position.set(.17-.17*cos(a)+start*sin(a),start-(.17*sin(a)+start*cos(a))*cos(b),-(.17*sin(a)+start*cos(a))*sin(b));
    bulb.material.emissiveIntensity=.92+.08*sin(t*.83);
    paddle(t);
  };
}

function oarfish(g) {
  const h=new Skin();
  const profile=[[-.5,.0001,.0001,.003],[-.46,.008,.002,.004],[-.38,.014,.004,.003],[-.27,.020,.006,.003],[-.16,.024,.008],[-.04,.031,.011],[.08,.035,.013],[.2,.039,.016],[.30,.044,.018],[.376,.045,.018],[.427,.042,.019,.002],[.466,.032,.017,0],[.49,.019,.012,.003],[.495,.001,.0001,.004]];
  h.loft(profile,(x,y,z,a)=>{
    const v=sin(a), u=x+.003*sin(y*125+12*x);
    let col=mix(0xc4d9e5,0x3b6682,sq(sat(v+.09)));
    col=mix(col,0xf5ffff,.22+.18*sin(v*16+x*3)+.08*cos(260*x+v*25));
    if(x>.37)return mix(0x658a9d,0xf3fbfb,.55-.4*v+.11*sin(x*84+y*155));
    const bars=sat(.62*cos(u*119+.8*sin(x*80))+.5*cos(u*201)-.12);
    const spot=sat(1.3-27*(sq(u*22-Math.round(u*22))+sq(v-.36-.22*cos(x*90))));
    return mix(col,0x223c56,.27*bars+.52*spot);
  },0,36,16);
  h.loft(profile.slice(0,-2).map(([x,r,z,y=0],i)=>{
    const f=i===0?.0001:i===11?.002:.005+.007*(x+.5);
    return [x,f,i===0?.0001:.0015,y+r+f*.68];
  }),(x,y,z,a)=>mix(0xb31139,0xff6553,.48+.28*sin(482*x)+.22*sin(a)),0,10,25);
  // Long leading dorsal rays wave independently of the shorter red membrane.
  for(let j=0;j<6;j++){
    const x=.46-j*.011,y=.178-j*.017,z=.007*sin(j*2);
    h.tube([[x,.023,0],[x-.013,.066,z],[x-.051,y*.84,z*2],[x-.101,y,z],[x-.148,y+.012*cos(j),-.008]],.0025,j%2?0xdc153b:0xff543d,7,20,.35);
  }
  for(const s of [-1,1]){
    wing(h,s,[[.013,.009,.007,.361,-.006],[.026,.028,.004,.337,-.006],[.044,.001,.0001,.309,-.008]],0xec9189);
    h.tube([[.344,-.039,.007*s],[.273,-.084,.032*s],[.162,-.102,.04*s],[.076,-.094,.044*s]],.00165,0xea2430,6,24,.68);
    h.loft([[.037,.0001,.0001,-.091,.045*s],[.059,.005,.001,-.093,.044*s],[.084,.001,.001,-.094,.044*s]],0xea2839,0,10);
    h.tube([[.408,.034,.009*s],[.386,.004,.018*s],[.391,-.019,.017*s],[.419,-.035,.011*s]],.0016,0x43607b,7,13,.74);
    h.tube([[.492,.007,.008*s],[.476,-.003,.016*s],[.465,-.006,.017*s]],.0016,0x344560,7,8,.8);
  }
  h.eyes(.443,.008,.017,.0125,0xffd891);
  const m=h.mesh(g,{shininess:48,specular:0x738899});
  const wave=flex(m,2,(x,y,z)=>[.033*sq(sat(.42-x))+.017*sat((y-.041)*12)+.012*sat((-y-.05)*16),x*18+y*12],2.26);
  return t=>{wave(t);m.rotation.z=.14+.049*sin(t*.62);};
}
function shark(g,id) {
  const h=new Skin(),W=id==='whaleShark',top=W?0x24526b:0x527384;
  function paint(x,y,z,o) {
    const v=sin(o);
    if(v<-.56+.06*sin(30*x)+.03*sin(69*x))return 0xf4f9ed;
    return mix(top,W?0x548496:0x99b5c1,.45-.41*v);
  }
  const base=[[-.398,0,0],[-.35,.023,.019],[-.26,.038,.031],[-.123,.068,.056],[.024,.085,.079],[.183,.09,.086]];
  const head=W?[[.329,.079,.101],[.419,.063,.104],[.482,.036,.087],[.499,.015,.057],[.5,0,0]]:
    [[.306,.077,.071],[.425,.045,.046],[.49,.014,.018],[.504,0,0]];
  h.loft(base.concat(head),paint,0,W?64:48,W?9:8);
  const bodyCount=h.v.length/3;
  // Coordinates stay attached to the animal as its tail bends.
  const patterns=[];
  if(W)for(let i=0;i<h.v.length;i+=3) {
    const x=h.v[i],n=radial(64),a=(i/3%n)*tau/n, v=Math.asin(sin(a));
    const taper=sat((x+.35)*6)*sat((.26-x)*9);
    const ridge=(u)=>exp(-sq((v-u)*18));
    h.v[i+2]+=(ridge(.03)+ridge(.41)+ridge(.78))*.0034*taper*cos(a);
    patterns.push(x,v,sat((sin(a)+.56)*12)*sat((.492-x)*26)*sat((x+.386)*22));
  }
  dorsal(h,[[.047,.097,.021,.034],[.103,.052,.014,.017],[.174,.013,.005,-.023],[.188,0,0,-.043]],top);
  dorsal(h,[[.029,.045,.012,-.221],[.059,.022,.007,-.239],[.078,0,0,-.269]],top);
  dorsal(h,[[-.031,.037,.01,-.208],[-.051,.021,.005,-.226],[-.063,0,0,-.247]],0xb6d1d2);
  for(const s of [-1,1]){
    const end=s<0?.13:.191;
    dorsal(h,[[0,.052,.014,-.369],[s*end*.4,.034,.012,-.419],[s*end*.83,.018,.005,-.47],[s*end,0,0,-.503]],top);
    wing(h,s,[[.047,.072,.018,.162,-.036],[.1,.061,.011,.136,-.043],[.185,.032,.007,.068,-.064],[.226,0,0,.007,-.077]],
      (x,y,z,o)=>cos(o)>0?top:0xa8d4d8);
    wing(h,s,[[.03,.035,.011,-.122,-.032],[.065,.028,.006,-.148,-.046],[.09,0,0,-.193,-.059]],top);
  }
  if(W)for(let i=patterns.length;i<h.v.length;i+=3)patterns.push(h.v[i],h.v[i+1]+abs(h.v[i+2]),-1);
  for(const s of [-1,1]){
    for(let i=0;i<5;i++){
      const x=.179+i*(W?.025:.014),a=W?.088+i*.0027:.087-i*.0014;
      h.tube([[x,.038,a*.9*s],[x-.007,.008,a*s],[x-.003,-.022,a*.99*s],[x+.012,-.046,a*.86*s]],W?.0039:.0025,0x203a49,6,8,.58);
    }
    if(W){
      h.tube([[.438,-.011,.104*s],[.481,-.009,.089*s],[.498,-.005,.067*s],[.501,-.002,0]],.004,0x092337,6,12,.96);
      h.tube([[.448,-.016,.101*s],[.481,-.014,.086*s],[.497,-.01,.062*s],[.5,-.008,0]],.0037,0xc8dcdc,6,12,.95);
    } else {
      h.tube([[.329,-.029,.063*s],[.376,-.038,.045*s],[.407,-.044,.024*s],[.421,-.047,0]],.0027,0x203746,7,20,.81);
      h.ell(.454,-.011,.032*s,.008,.003,.004,0x182939,10);
      h.tube([[-.362,.004,.016*s],[-.326,.005,.025*s],[-.291,.009,.029*s]],.0043,0x657f8a,6,9,.48);
    }
  }
  h.eyes(W?.416:.38,.005,W?.103:.056,.0087,0x163240);
  const m=h.mesh(g);
  if(!W)pigment(m,bodyCount,`
    float v=y/max(.003,length(vec2(y,z)));
    float flank=sin(34.*x)*.051+sin(79.*x)*.03+sin(177.*x)*.018;
    float band=smoothstep(-.58,-.54,v-flank-.008*grain);
    diffuseColor.rgb=mix(vec3(.86,.92,.883),mix(vec3(.28,.398,.437),vec3(.064,.111,.153),smoothstep(-.7,1.,v)),band);
  `);
  if(W){
    while(patterns.length<h.v.length)patterns.push(0,0,0);
    m.geometry.setAttribute('markings',new THREE.Float32BufferAttribute(patterns,3));
    m.material.onBeforeCompile=shader=>{
      shader.vertexShader='attribute vec3 markings; varying vec3 skinUV;\n'+shader.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\nskinUV=markings;');
      shader.fragmentShader='varying vec3 skinUV;\n'+shader.fragmentShader.replace('#include <color_fragment>',`
        #include <color_fragment>
        bool fin=skinUV.z<0.;
        vec2 p=skinUV.xy*(fin?vec2(33.,35.):vec2(29.,2.84));
        p+=.099*sin(1.68*p.yx+2.12*p.xy)+.065*cos(3.28*p.yx-1.97*p.xy);
        float d=length(fract(p+.5)-.5);
        float dots=1.-smoothstep(.135,.228,d);
        float stripe=1.-smoothstep(.014,.044,abs(fract((p.x+.5)/3.+.5)-.5));
        float band=fin?0.:stripe*.29;
        float weight=max(band,dots*(fin?.55:.84))*abs(skinUV.z);
        diffuseColor.rgb*=1.+.05*sin(24.*p.x+11.*p.y)*cos(19.*p.y-14.*p.x);
        diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.78,.9,.79),weight);
      `);
    };
  }
  return flex(m,2,(x)=>[.125*sq(sat((.08-x)*1.86)),x*4],W?1.6:2.4);
}
function manta(g){
  const h=new Skin();
  const paint=(x,y,z,o)=>{
    if(cos(o)<0)return mix(0xeff6f0,0x28465b,sat((abs(z)-.312)*5.4));
    const d=abs(z);
    const spot=min(x-.08,.13-x,d+x*.8-.143,.188-d);
    return mix(mix(0x0d223c,0x326581,.22+d*1.1),0xf2f6ed,.5+spot*40);
  };
  for(const s of [-1,1]){
    wing(h,s,[[0,.168,.063,.032],[.071,.17,.057,.031],[.101,.164,.041,.023],[.158,.138,.022,.016],[.269,.101,.013,.005],[.403,.048,.006,-.041],[.502,0,0,-.12]],paint,64,9);
    h.tube([[.179,.017,.095*s],[.212,.011,.079*s],[.246,-.006,.059*s],[.269,-.026,.035*s]],.0056,0x859ea6,8,16,.21);
    wing(h,s,[[.01,.061,.008,-.122],[.029,.046,.006,-.126],[.049,0,0,-.165]],0x25405a);
    h.loft([[.161,.025,.021,0,.078*s],[.207,.023,.018,-.008,.067*s],[.247,.019,.015,-.02,.045*s],[.277,0,0,-.036,.034*s]],
      (x,y)=>y<-.01?0xd8f2f0:0x24486c);
    for(let i=0;i<5;i++){
      const x=.012+.024*i,y=-.063+.0012*i*i*.33;
      h.tube([[x,y,.018*s],[x-.003,y+.001,.042*s],[x-.007,y+.004,.064*s],[x-.008,y+.008,.077*s]],.0029,0x334655,6,12,.6);
    }
    for(let i=0;i<9;i++){
      const x=-.017-.069*(.5+.47*cos(i*7.12+s)),z=.024+.056*(.51+.48*sin(i*8.17+s));
      const y=-.063*sqrt(max(.016,1-sq((x-.029)/.167)))+.004*sq(z/.066);
      h.ell(x,y,z*s,.004+.003*sin(i*5),.002,.005,0x323f50,8);
    }
  }
  h.eyes(.168,.009,.093,.01,0x80b6bf);
  h.ell(.199,0,0,.008,.013,.063,0x071a2d);
  h.tube([[-.097,0,0],[-.208,0,0],[-.33,-.02,0],[-.473,-.032,.016]],.0057,0x13273a);
  dorsal(h,[[.01,.037,.008,-.091],[.044,.011,.003,-.127],[.049,0,0,-.143]],0x15304c);
  const m=h.mesh(g,{specular:0x364151,shininess:33});
  const ripple=flex(m,1,(x,y,z)=>[.202*sq(sat((abs(z)-.076)*2.39)),-3.35*abs(z)+x*3.5],1.45);
  return t=>{ripple(t);m.rotation.x=.068*sin(t*.86);};
}

// Body coordinates are fixed to the resting surface. Pigment moves with the
// skin and retains its curved edges at long lens settings. No bitmap textures.
function pigment(m,bodyCount,pattern,keepMarks=false) {
  if(distant&&!keepMarks)return;
  const pos=m.geometry.getAttribute('position'),data=new Float32Array(4*pos.count);
  for(let i=0;i<pos.count;i++){
    data[i*4]=pos.getX(i);data[i*4+1]=pos.getY(i);
    data[i*4+2]=pos.getZ(i);data[i*4+3]=i<bodyCount?1:0;
  }
  m.geometry.setAttribute('restSkin',new THREE.BufferAttribute(data,4));
  m.material.customProgramCacheKey=()=>pattern;
  m.material.onBeforeCompile=shader=>{
    shader.vertexShader='attribute vec4 restSkin; varying vec4 animalUV;\n'+shader.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\nanimalUV=restSkin;');
    shader.fragmentShader='varying vec4 animalUV;\n'+shader.fragmentShader.replace('#include <color_fragment>',`
      #include <color_fragment>
      if(animalUV.w>.5){
        float x=animalUV.x,y=animalUV.y,z=abs(animalUV.z);
        float grain=sin(243.*x+151.*z+1.3*sin(150.*y))*sin(241.*y-183.*z-59.*x);
        ${pattern}
        diffuseColor.rgb*=1.+.053*grain;
      }`);
  };
}

function hammerhead(g) {
  const h=new Skin();
  const back=0x527789,paint=(x,y,z)=>mix(mix(0x385668,0x8299a0,.7-y*9+.048*cos(63*x+51*z)),0xf4f5ea,.1-33*y);
  h.loft([[-.383,0,0],[-.339,.017,.015],[-.243,.025,.022],[-.103,.049,.043],[.054,.067,.059],
    [.19,.069,.06],[.282,.058,.049],[.365,.044,.048],[.433,.029,.044],[.47,0,0]],paint,0,40,8);
  // Broad cephalofoil. Local minima at centre and on either side of the arch.
  for(const s of [-1,1]){
    wing(h,s,[[0,.068,.033,.417],[.035,.074,.031,.424],[.072,.053,.025,.428],[.092,.055,.023,.431],
      [.125,.048,.021,.422],[.141,.044,.021,.414],[.15,.041,.019,.418],[.165,.023,.017,.425],[.171,0,0,.43]],paint,32,5);
    h.tube([[.46,.003,.148*s],[.452,.001,.156*s],[.445,0,.163*s]],.0043,0x253742);
    h.tube([[.332,-.043,.028*s],[.349,-.047,.019*s],[.357,-.047,0]],.0024,0x1c2638,7,12,.88);
    for(let i=0;i<5;i++){
      const x=.173+i*.016,z=(.06-.001*i)*s;
      h.tube([[x,.025,z*.917],[x-.004,0,z*1.016],[x+.004,-.024,z*.943]],.0021,0x283d46,6,8,.8);
    }
    wing(h,s,[[.027,.054,.013,.163,-.021],[.075,.051,.01,.127,-.029],[.119,.036,.005,.079,-.047],[.154,.019,.003,.032,-.054],[.161,0,0,.006,-.06]],
      (x,y,z,o,t)=>mix(cos(o)<0?0xe8efec:back,0x253246,sat(t*3-2.35)),20,4);
    wing(h,s,[[.029,.037,.008,-.079,-.029],[.051,.023,.005,-.092,-.036],[.073,0,0,-.127,-.039]],back);
  }
  h.eyes(.424,.002,.168,.0093,0xe5bf83);
  dorsal(h,[[.043,.089,.019,.074],[.097,.049,.013,.058],[.146,.021,.006,.022],[.168,.006,.002,-.008],[.17,0,0,-.017]],back,22,5);
  dorsal(h,[[.019,.055,.009,-.239],[.042,.021,.005,-.234],[.053,0,0,-.253]],back);
  dorsal(h,[[-.017,.046,.008,-.218],[-.047,.018,.005,-.214],[-.061,0,0,-.24]],0xa0bbbf);
  dorsal(h,[[0,.046,.014,-.365],[.048,.035,.011,-.398],[.103,.022,.007,-.447],[.118,.012,.006,-.46],[.137,.013,.004,-.477],[.152,0,0,-.507]],back);
  dorsal(h,[[0,.039,.014,-.366],[-.036,.023,.009,-.395],[-.074,.011,.004,-.42],[-.086,0,0,-.439]],0x577c90);
  const m=h.mesh(g,{specular:0x3b434b,shininess:36});
  pigment(m,h.v.length/3,'diffuseColor.rgb*=.99+.027*sin(89.*x+13.*y);');
  return flex(m,2,x=>[.128*sq(sat((.073-x)*1.71))+.009*sat(x*4),5.3*x],2.16);
}

function puffer(g) {
  const h=new Skin(),f=new Skin();
  h.loft([[-.322,0,0],[-.267,.051,.046,.016],[-.187,.089,.071,.01],[-.078,.151,.115],
    [.072,.184,.161,-.007],[.211,.186,.158,-.017],[.315,.156,.134,-.038],
    [.39,.105,.087,-.051],[.455,.066,.049,-.04],[.482,.048,.033,-.035],[.49,0,0,-.034]],(x,y,z,a)=>{
      const v=sin(a),q=.44+.17*sin(25*x+6*a)+.12*cos(52*x-6*a);
      let c=mix(mix(0x778387,0xc2b799,q),0xffcc4e,.55-2*v);
      c=mix(c,0xfff7d6,(-v-.32)*2.41);
      c=mix(c,0x383039,(x-.42)*26);
      c=mix(c,0xfff4d7,1.5-abs(x-.405)*90);
      c=mix(c,0x393131,1.2-(sq((x-.317)*13)+sq((y-.044)*14)));
      if(distant)c=mix(c,0x1b2429,(.214-honey(9*x+sin(3*a)*.32,1.7*a))*12*sat(v+.81));
      return c;
    },0,52,8);
  const count=h.v.length/3;
  // Short muzzle, lip folds and dark skin around a large eye.
  h.ell(.476,-.037,0,.03,.024,.057,0x44383a,20);
  for(const s of [-1,1]){
    h.ell(.308,.042,.116*s,.047,.047,.021,0x343136,22);
    h.ell(.382,.033,.067*s,.012,.011,.006,0x3e3738);
    h.tube([[.399,-.043,.091*s],[.462,-.045,.053*s],[.504,-.038,0]],.0051,0x251e29,8,11,.87);
    h.tube([[.19,.056,.144*s],[.163,.021,.163*s],[.172,-.022,.163*s]],.0042,0x53453f,7,13,.31);
  }
  h.eyes(.31,.043,.128,.037,0xce9b45);
  const ray=(x,y,z,a,t)=>mix(mix(0xd68c26,0xffdb69,.46+.24*sin(150*x+66*y+44*z)),0xfff0b0,t*.48);
  h.loft([[-.499,.009,.005,.024],[-.478,.102,.013,.021],[-.434,.126,.014,.019],[-.391,.111,.015,.021],[-.301,.056,.013,.015],[-.258,.033,.008,.013]],
    (x,y,z,a,t)=>mix(0x544636,0xe8c26a,.31+.18*cos(106*y/(.3+t))+.32*t),0,34,7);
  for(const s of [-1,1]){
    dorsal(f,[[s*.055,.048,.017,-.19],[s*.113,.055,.012,-.216],[s*.147,.043,.006,-.249],[s*.163,0,0,-.243]],ray,24,5);
    wing(f,s,[[.136,.027,.051,.13,-.008],[.181,.035,.067,.086,-.012],[.225,.019,.056,.047,.002],[.237,0,0,.03,.009]],ray,28,6);
  }
  const m=h.mesh(g,{specular:0x3c3c38,shininess:29});
  pigment(m,count,`
    vec2 q=vec2(x,atan(y,z)*.14)*10.5;
    q+=.081*vec2(sin(44.*y),cos(35.*x));
    vec2 i=floor(q);
    vec2 jitter=fract(sin(vec2(dot(i,vec2(21.3,8.1)),dot(i,vec2(9.8,18.7))))*1473.);
    float rad=.113+.114*jitter.x;
    float d=length(fract(q)-.29-.42*jitter);
    float mask=(1.-smoothstep(rad-.016,rad+.022,d))*smoothstep(-.113,-.038,y)*(1.-smoothstep(.314,.39,x));
    diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.011,.013,.018),mask);
  `,true);
  const fins=f.mesh(g,{transparent:true,depthWrite:false,opacity:.81,shininess:27});
  const pulse=flex(fins,2,(x,y,z)=>[abs(z)<.081?.024*sat((abs(y)-.084)*14):Math.sign(z)*.052*sat((abs(z)-.154)*13),14*y+18*x],9.42);
  const sway=flex(m,2,x=>[.076*sq(sat((.09-x)*1.82)),x*7],3.26);
  return t=>{pulse(t);sway(t);};
}

function seahorse(g) {
  const h=new Skin(),sail=new Skin();
  // Trunk and grasping tail bend in the sagittal plane. Alternating ridges
  // follow the rings of bony armour all the way into the coil.
  function spine(knots,nr,tail){
    const path=new THREE.CatmullRomCurve3(knots.map(p=>new THREE.Vector3(p[0],p[1],0)));
    let p,d,r;
    h.patch(distant?14:30,nr*(distant?2:5),(t,a)=>{
      if(!a){
        p=path.getPoint(t);d=path.getTangent(t);
        const j=min(knots.length-2,Math.floor(t*(knots.length-1))),u=t*(knots.length-1)-j;
        r=knots[j][2]*(1-u)+knots[j+1][2]*u;
      }
      const raised=pow(.5+.5*cos(nr*t*tau),3),ridge=pow(.5+.5*cos(6*a),4);
      const w=r*(1+.047*raised+.062*ridge);
      return [p.x-d.y*w*sin(a),p.y+d.x*w*sin(a),w*cos(a)*(tail?.95:.69)];
    },(x,y,z,a,t)=>{
      const ridge=pow(.5+.5*cos(6*a),4),raised=pow(.5+.5*cos(nr*t*tau),3);
      const spot=honey(17*y+sin(2*a)*.25,1.52*a+2*x);
      let c=mix(0xb35919,0xffcc41,.59+.22*sin(59*y-7*a)+.16*cos(37*x+5*a)+.27*ridge);
      c=mix(c,0x693315,(.18-spot)*9);
      return mix(c,0xffe690,.35*raised+.2*ridge);
    });
  }
  spine([[-.084,-.188,.047],[-.043,-.137,.079],[.002,-.039,.108],[.015,.047,.096],[-.027,.131,.066],[-.077,.19,.049],[-.082,.248,.062],[-.034,.293,.059]],11,false);
  spine([[-.062,-.146,.058],[-.102,-.24,.043],[-.109,-.361,.036],[-.043,-.445,.031],[.06,-.464,.026],[.135,-.408,.021],[.125,-.322,.018],[.045,-.284,.015],[-.011,-.335,.012],[.021,-.385,.01],[.074,-.366,.006],[.061,-.331,0]],35,true);
  const skin=(x,y,z,a)=>mix(mix(0xbf5d1d,0xffd448,.63+.21*sin(91*x+6*a)),0xffe197,sat(1.37-abs(sin(51*x-y*7))*2.45)*.43);
  h.loft([[-.143,.001,.001,.281],[-.117,.067,.047,.303],[-.067,.082,.071,.317],[.011,.078,.062,.291],[.08,.041,.037,.244],[.169,.026,.027,.195],[.217,.034,.031,.176],[.227,.008,.009,.175]],skin,0,36,6);
  dorsal(h,[[.342,.049,.042,-.079],[.406,.027,.027,-.089],[.442,.045,.044,-.103],[.454,.034,.031,-.106],[.449,0,0,-.106]],skin,26,4);
  h.ell(.224,.178,0,.004,.019,.022,0x84401d,18);
  for(const s of [-1,1]){
    h.ell(.012,.313,.059*s,.039,.039,.024,0xcd7226,22);
    h.tube([[-.101,.385,.021*s],[-.087,.33,.065*s],[-.05,.284,.066*s],[-.011,.249,.05*s]],.0058,0xffda65,8,20,.51);
    h.tube([[.027,.271,.051*s],[.101,.229,.033*s],[.183,.19,.029*s],[.217,.177,.029*s]],.0035,0xf3c356);
    wing(sail,s,[[.053,.018,.012,-.092,.285],[.089,.029,.006,-.124,.293],[.118,0,0,-.155,.307]],0xffe799);
  }
  h.eyes(.014,.314,.074,.03,0xffdb65);
  sail.loft([[-.206,.01,.002,.058],[-.187,.069,.005,.036],[-.16,.094,.004,.006],[-.102,.08,.008,-.022],[-.071,0,0,-.05]],
    (x,y,z,a)=>mix(0xe6a944,0xfffac1,.59+.35*cos(384*y-171*x)),0,40,6);
  const m=h.mesh(g,{shininess:25,specular:0x523415});
  const fin=sail.mesh(g,{transparent:true,depthWrite:false,opacity:.69,side:THREE.DoubleSide});
  const ripple=flex(fin,2,(x,y,z)=>[.023*sat((-x-.116)*14),y*57+x*13],19.6);
  const sway=flex(m,2,(x,y,z)=>[.033*sq(sat(-y*2.32)),y*7+x*5],1.5);
  return t=>{ripple(t);sway(t);g.rotation.z=.034*sin(t*1.3);};
}
function octopus(g) {
  const T=THREE, h=new Skin(), arms=new Skin();
  // The mottled mantle sits behind the eye line. Papillae and concentric
  // folds around the eye stay dark against the lighter membranes below.
  const rust=(x,y,z,a)=>{
    const vein=abs(sin(32*x+sin(53*z)+17*y)*cos(36*y+sin(44*x)+25*z));
    const c=mix(0x912d2c,0xed682a,.47+.21*sin(103*x+53*y)*sin(88*y+66*z)+.16*sin(161*z+108*y));
    return mix(c,0xffb582,.36*sat(1.18-vein*6)+.077*cos(141*x-117*z+5*a));
  };
  h.loft([[-.05,.028,.028,-.018],[.013,.124,.119,-.046],[.102,.163,.137,-.076],
    [.197,.16,.159,-.129],[.285,.127,.125,-.165],[.351,.042,.039,-.192],[.36,0,0,-.193]],rust,1,48,7);
  h.loft([[-.092,.07,.08,.035],[-.033,.128,.129,.043],[.058,.122,.12,.037],
    [.136,.093,.097,.048],[.175,0,0,.054]],rust,1,36,7);
  for(const s of [-1,1]){
    h.ell(.069,.108,.093*s,.073,.073,.055,rust,26);
    h.ell(.074,.109,.129*s,.055,.054,.028,0x80301e,24);
    h.ell(.076,.11,.14*s,.048,.043,.027,(x,y,z,o)=>mix(0xa5471a,0xffdb87,.61+.21*cos(o*21)+.13*sin(o*43)),28);
    h.ell(.079,.111,.156*s,.043,.012,.015,0x1e1025,24);
    h.ell(.067,.121,.167*s,.01,.005,.003,0xffedc2,12);
    h.tube([[.134,.104,.112*s],[.101,.147,.137*s],[.049,.161,.132*s],[.002,.123,.117*s]],.012,rust,8,15,.38);
    h.tube([[.049,.138,.109*s],[.013,.193,.124*s],[.021,.205,.132*s]],.023,rust,9,9,.09);
    h.tube([[.005,.123,.119*s],[-.019,.163,.133*s],[-.028,.17,.129*s]],.016,rust,7,9,.08);
    h.tube([[-.031,.022,.12*s],[-.081,.046,.121*s],[-.124,.092,.135*s]],.011,0xe08256);
  }
  h.loft([[.059,.032,.022,-.047,-.082],[.148,.021,.026,-.048,-.096],[.178,.015,.017,-.038,-.098]],0xec8a5d,0,13,5);
  h.ell(.178,-.038,-.098,.003,.011,.013,0x7a392f);
  const body=h.mesh(g,{shininess:39,specular:0x523426});
  pigment(body,h.v.length/3,`
    float pores=sin(217.*x+122.*y-91.*z+cos(191.*z))*sin(209.*z-221.*y+cos(96.*x));
    diffuseColor.rgb*=1.+.11*pores;
  `);
  const links=[];
  for(let j=0;j<8;j++){
    const a=tau*(j+.48)/8,dx=cos(a),dz=sin(a),side=j%2?1:-1;
    const reach=.462+.041*sin(j*4.28),curl=side*.053,up=.076*cos(j*2.24);
    const pt=(r,y,k=0)=>new T.Vector3(dx*r+dz*k,y,dz*r-dx*k);
    const path=new T.CatmullRomCurve3([pt(.095,.003),pt(.14,-.091),pt(.229,-.157,.51*curl),
       pt(.336,-.189+up,.94*curl),pt(reach-.035,-.174+up,curl),pt(reach,-.208+up,curl*.76),
       pt(reach-.008,-.244+up,curl*.21),pt(reach-.051,-.249+up,-curl*.16),pt(reach-.064,-.232+up,-curl*.32)]);
    const span=path.getLength();
    function frame(t){
      const p=path.getPointAt(t),d=path.getTangentAt(t);
      const lateral=new T.Vector3(-dz,0,dx);
      const n=d.clone().cross(lateral).normalize();
      const b=n.clone().cross(d);
      const r=.055*pow(1-t,.94)*(.947+.113*sin(7*t));
      return {r,at:(u,v,w=0)=>[p.x+n.x*u+b.x*v+d.x*w,p.y+n.y*u+b.y*v+d.y*w,p.z+n.z*u+b.z*v+d.z*w]};
    }
    const start=arms.v.length/3;
    let f;
    arms.patch(distant?7:16,distant?16:45,(t,o)=>{
      if(!o)f=frame(t);
      return f.at(cos(o)*f.r,1.1*sin(o)*f.r);
    },(x,y,z,a,t)=>mix(rust(x,y,z,a),0xffdfb7,sat((cos(a)-.21)*1.7)*.86));
    // Interbrachial web. The outer edge ends in a shallow scallop.
    const webN=distant?40:96;
    if(!j)arms.patch(webN,distant?4:11,(t,o)=>{
      const peak=.5+.5*cos(8*o-tau*.48),u=t*(.75+.25*peak);
      const r=.084+.121*u;
      return [r*cos(o),-.02-.135*u-.011*sin(3*o+t),r*sin(o)];
    },rust);
    if(!distant)for(let k=0;k<15;k++)for(const s of [-1,1]){
      const u=.163+.685*(k+.23*s)/15;
      const {r,at}=frame(u),size=min(.419*r,.023*span);
      arms.patch(8,4,(_,o,i)=>{
        const radius=size*[.65,1,.98,.68,.065][i];
        return at(r*.788+size*[0,.43,.66,.67,.29][i],r*.458*s+cos(o)*radius,sin(o)*radius);
      },(x,y,z,o,t)=>t<.28?0xcf7d5a:t<.6?0xffcc9e:t<.82?0xffefd0:0x9c4533);
    }
    links.push({start,end:arms.v.length/3,j,dx,dz});
  }
  const m=arms.mesh(g,{shininess:30,specular:0x4c2f2b,side:T.DoubleSide});
  const pos=m.geometry.attributes.position,arr=pos.array,base=arr.slice(),info=new Float32Array(2*pos.count);
  pos.setUsage(T.DynamicDrawUsage);
  for(const arm of links)for(let i=arm.start;i<arm.end;i++){
    const radius=Math.hypot(arr[3*i],arr[3*i+2]),w=sq(sat((radius-.155)*3.09))*.067;
    const k=arm.j*2.41-radius*13;
    info[2*i]=w*cos(k);info[2*i+1]=w*sin(k);
  }
  return t=>{
    const a=sin(t*1.77),b=cos(t*1.77);
    for(const arm of links)for(let i=arm.start;i<arm.end;i++){
      const u=info[2*i],v=info[2*i+1],wave=u*a+v*b,twist=(v*a-u*b)*.54;
      arr[3*i]=base[3*i]+arm.dz*twist;
      arr[3*i+1]=base[3*i+1]+wave;
      arr[3*i+2]=base[3*i+2]-arm.dx*twist;
    }
    pos.needsUpdate=true;
    body.scale.set(1+.015*a,1-.023*a,1+.02*a);
  };
}
function teleost(g,id) {
  const h=new Skin(), C=id==='clownfish', Y=id==='yellow', P=id==='perch', T=id==='tang';
  const dark=0x182848, sunny=0xffcf24, orange=0xfa7513, blue=0x1684ea;
  const body=P?0x7099a2:Y?sunny:T?blue:orange;
  const paint=(x,y,z,a)=>{
    const v=sin(a);
    if(P){
      const d=honey(x*41,a*5);
      return mix(mix(0x4a7164,0xe8f3da,.48-.48*v),0x345964,.48*max(0,d-.21)+.51*sat(2.4-abs(v-.09)*36));
    }
    if(C){
      const d=min(abs(x+.248-.034*y),abs(x-.018-.24*max(0,.135-abs(y)))-.012,abs(x-.233+.14*y));
      const base=mix(0xf95705,0xffac2e,.41-.39*v);
      return mix(mix(0xfffde9,0x161a2c,(d-.033)*65),base,(d-.051)*65);
    }
    if(T){
      const d=sq((x+.01)/.145)+sq((y-.016)/.067);
      const top=min(v-.12+.5*x,(.3-x)*6,.73+.32*x-v);
      const tail=min((-.056-x)*7,v+.42,.45-v);
      return mix(mix(0x2245bd,0x27b3fe,.41-.5*v),dark,.5+min((d-1)*1.6,max(top,tail)*9));
    }
    return mix(0xedac05,0xfff439,.62-.25*v+.24*sin(x*132)*cos(4*a));
  };
  const r=P?.148:C?.192:Y?.275:.238;
  h.loft([[-.34,0,0],[-.297,.053,.024],[-.229,.087,.039],[-.108,r*.9,.069],[.064,r,.092],[.208,r*.9,.086],
    [.308,r*.58,.072],[.37,Y?.046:.071,.045,Y?-.041:0],[.425,.028,.024,Y?-.06:-.004],[.438,0,0,Y?-.06:0]],paint,0,T?56:44,T?13:10);
  const bodyCount=h.v.length/3;
  const fin=(x,y,z,a,t)=> {
    if(C){
      const shading=sin(182*x+103*y+11*z);
      const bright=mix(0xed530c,0xff9f24,.5+.29*shading);
      return mix(mix(bright,0x131528,(t-.62)*17),0xffecbb,(t-.88)*16);
    }
    if(T)return mix(blue,dark,t*1.42);
    return mix(body,P?0xa59a67:0xfffa71,.43+.33*sin(x*114));
  };
  for(const s of [-1,1]){
    if(C){
      if(s>0)dorsal(h,[[.114,.141,.015,.079],[.18,.112,.013,.077],[.213,.084,.008,.07],[.238,.048,.005,.055],[.244,0,0,.04]],fin,32,7);
      dorsal(h,[[s*.09,.107,.014,-.139],[s*.147,.1,.012,-.131],[s*.187,.073,.008,-.132],[s*.208,.041,.005,-.145],[s*.215,0,0,-.153]],fin,32,7);
      wing(h,s,[[.071,.043,.038,.129,-.017],[.111,.065,.062,.075,-.039],[.132,.052,.062,.03,-.053],[.146,.024,.037,-.004,-.055],[.148,0,0,-.017,-.056]],fin,32,7);
      wing(h,s,[[.012,.049,.022,.097,-.164],[.031,.051,.014,.071,-.201],[.04,.031,.007,.033,-.229],[.043,0,0,.004,-.237]],fin,20,5);
      h.tube([[.191,.084,.078*s],[.165,.036,.089*s],[.169,-.041,.088*s],[.203,-.094,.072*s]],.0025,0xc74e1d,7,13);
    }else{
      dorsal(h,[[s*r*.31,.221,.018,.004],[s*r*.73,.19,.014,.015],[s*r*.96,.142,.009,.062],[s*r*1.22,.109,.006,.041],[s*r*1.32,0,0,-.039]],fin,18,5);
      if(!Y||s<0)dorsal(h,[[s*r*.39,.095,.014,-.141],[s*r*.86,.086,.01,-.122],[s*r*1.04,.052,.005,-.143],[s*r*1.08,0,0,-.176]],fin,14,4);
      wing(h,s,[[.075,.039,.012,.131,-.009],[.12,.064,.018,.089,-.034],[.162,.057,.026,.037,-.056],[.181,0,0,.011,-.067]],
         T?(x,y,z)=>abs(z)>.128?sunny:blue:fin,16,4);
    }
    if(T||Y)h.ell(-.267,.006,.036*s,.031,.007,.005,0xfff5ab,10);
    h.tube([[.314,-.008,.068*s],[.396,Y?-.057:-.012,.035*s],[.434,Y?-.062:-.005,0]],.003,0x763820);
    if(P)h.tube([[.19,.084,.071*s],[.133,0,.094*s],[.15,-.078,.079*s],[.19,-.107,.054*s]],.004,0x4b6d60);
  }
  h.loft([[-.579,0,0],[-.57,.061,.006],[-.54,.108,.009],[-.495,.13,.013],[-.412,.113,.018],[-.303,.038,.013],[-.273,0,0]],
    (x,y,z,a,t)=>C?fin(x,y,z,a,sqrt(sq((x+.35)/.229)+sq(y/.178))):T?(abs(sin(a))>.86?dark:sunny):fin(x,y,z,a,t),0,C?36:24,C?9:6);
  h.eyes(.27,Y?.074:.051,.078,P?.022:.029,P?0xe19a40:0xffbc4f);
  const m=h.mesh(g,{shininess:37,specular:0x483824});
  if(C)pigment(m,bodyCount,`
    float d=min(min(abs(x+.245-.033*y)-.026,abs(x-.015-.034*exp(-240.*y*y))-.044),abs(x-.224+.143*y)-.032);
    float pattern=d+.0017*sin(100.*y)+.001*grain;
    vec3 orange=mix(vec3(.92,.073,.003),vec3(1.,.371,.016),clamp(.31-y*2.16,0.,1.));
    vec3 ink=mix(vec3(1.,.97,.84),vec3(.009,.008,.015),smoothstep(-.003,.003,pattern));
    diffuseColor.rgb=mix(ink,orange,smoothstep(.011,.018,pattern));
  `,true);
  return flex(m,2,(x,y,z)=>[.106*sq(sat((.064-x)*1.62))+(C?.024*sat((abs(z)-.094)*19):0),x*5+z*6],P?4.6:5.47);
}
function strangeFish(g,id) {
  const h=new Skin(), M=id==='moray', S=id==='snailfish';
  if(M){
    const skin=(x,y,z,a)=>{
      const d=honey(x*32+sin(a*7),a*1.74+1.4*cos(23*x));
      return mix(0x392b23,0xaf8954,(d-.152)*12);
    };
    h.loft([[-.5,0,0],[-.418,.028,.013],[-.239,.049,.026],[-.026,.053,.038],[.17,.059,.045],[.338,.057,.047],[.407,.048,.039],[.495,.025,.019],[.507,0,0]],skin,0,26,14);
    h.loft([[-.499,0,0],[-.422,.018,.002,.02],[-.258,.024,.004,.051],[.079,.017,.005,.05],[.291,0,0,.051]],skin,0,8,14);
    h.eyes(.427,.016,.035,.0098,0xffd079);
    for(const s of [-1,1]){
      h.tube([[.381,-.016,.042*s],[.415,-.021,.034*s],[.463,-.013,.027*s],[.502,-.006,.014*s]],.003,0x321f1c);
      h.tube([[.486,.009,.02*s],[.501,.019,.025*s],[.514,.019,.029*s]],.0023,0xd6af72);
    }
    return flex(h.mesh(g),2,x=>[.112*sat(.55-x),x*8],3);
  }
  if(S){
    const rose=0xffc8b7;
    h.loft([[-.5,0,0],[-.411,.058,.009],[-.21,.083,.024],[0,.116,.069],[.16,.131,.116],[.32,.136,.135],[.448,.081,.08],[.5,0,0]],
      (x,y,z)=>mix(0xffd5bd,0xf7f2d7,abs(y)*7+max(0,-x)));
    for(const s of [-1,1]){
      wing(h,s,[[.072,.039,.074,.23,-.007],[.129,.099,.109,.145,-.038],[.211,.091,.084,.05,-.044],[.242,0,0,-.041,-.064]],rose);
      h.tube([[.399,-.027,.111*s],[.452,-.038,.078*s],[.489,-.021,.025*s]],.004,0x955760);
    }
    h.eyes(.382,.047,.103,.018,0x7c6270);
  }else{ // Mola mola
    const paint=(x,y,z,o)=>mix(0x4a778a,0xd2ddda,.49-.47*sin(o)+.13*sin(56*x+cos(19*o)));
    h.loft([[-.471,0,0],[-.433,.237,.026],[-.281,.34,.103],[-.027,.39,.156],[.243,.32,.13],[.423,.197,.087],[.503,.05,.029],[.515,0,0]],paint,0,40,8);
    for(const s of [-1,1]){
      dorsal(h,[[s*.135,.148,.042,-.162],[s*.327,.118,.029,-.19],[s*.602,.066,.018,-.264],[s*.69,0,0,-.31]],0x447086);
      wing(h,s,[[.148,.022,.036,.083],[.207,.067,.043,.031],[.256,0,0,-.065]],0x6f8f9b);
      h.tube([[.165,.03,.139*s],[.141,.001,.151*s],[.159,-.053,.142*s]],.008,0x2f4d5d);
    }
    for(let u=-4;u<=4;u++)h.ell(-.457+.0025*u*u,u*.057,0,.041,.043,.018,0x7596a4);
    h.eyes(.349,.099,.092,.031,0xd3ab6c);
    h.ell(.503,-.014,0,.017,.023,.019,0x364659);
    return flex(h.mesh(g),2,(x,y)=>[.41*max(0,abs(y)-.327),y<0?Math.PI:0],2.8);
  }
  return flex(h.mesh(g),2,x=>[.113*sq(sat((.16-x)*1.6)),x*4],3.5);
}

function seal(g){
  const h=new Skin();
  const paint=(x,y,z,a)=>mix(0x515965,0xe5e4d7,.45-.46*sin(a)+.08*cos(83*x)*sin(14*a));
  h.loft([[-.358,0,0],[-.298,.057,.059],[-.153,.102,.105],[.041,.124,.123],[.186,.108,.096],
    [.283,.082,.08,.023],[.361,.087,.085,.04],[.432,.067,.071,.039],[.487,.043,.049,.023],[.501,0,0,.024]],paint,0,40,5);
  for(const s of [-1,1]){
    wing(h,s,[[.091,.039,.021,.207,-.031],[.139,.052,.017,.169,-.054],[.181,.05,.014,.11,-.067],[.198,0,0,.056,-.069]],0x556673);
    for(let i=-2;i<=2;i++)h.loft([[-.49+abs(i)*.009,0,0,i*.032,.102*s],[-.457,.019,.01,i*.027,.091*s],[-.355,.018,.016,i*.016,.048*s],[-.277,.016,.017,0,.024*s]],0x526273,0,8,2);
    h.ell(.462,.025,.028*s,.041,.032,.033,0xb8a79b);
    for(let i=0;i<6;i++)h.tube([[.483,.009+.005*i,.049*s],[.511,.008+.006*i,.078*s],[.546,-.023+.011*i,.122*s]],.00155,0xeee6d7,5,8);
  }
  h.ell(.497,.043,0,.013,.013,.023,0x1a252a);
  h.eyes(.417,.063,.066,.018,0x44352a);
  return flex(h.mesh(g),2,x=>[.091*sq(sat((.11-x)*1.74)),x*4],2.9);
}
function penguin(g,id) {
  const h=new Skin(), emperor=id==='penguin',king=id==='king',broad=king||emperor;
  const navy=0x122232,white=0xfffce9,amber=0xffad21, red=0xe96e23;
  const banded=['humboldt','galapagosBird','magellan','african'].includes(id);
  const rock=id==='southRock'||id==='northRock';
  const crowned=rock||['fiordland','snares','royal','macaroni','erect'].includes(id);
  const yellowEye=id==='yellowEye',brow=yellowEye?0xfbe275:0xffca20;
  const back=id==='little'?0x325575:king?0x5e7180:yellowEye?0x435767:0x183045;
  const pattern=(x,y,z,a)=>{
    const v=sin(a);
    if(x>.232) {
      if(broad){
        const ear=sq((x-.288)/(king?.047:.044))+sq((y-.004)/(king?.072:.054));
        return mix(navy,mix(king?0xff7215:amber,king?0xffbb21:0xfce297,.55-y*12),.5+1.7*(1-ear));
      }
      if(id==='gentoo' && abs(x-.307-y*.2)<.029 && y>.05)return white;
      if(id==='chinstrap' && y<.066-.06*x && abs(x-.307-.23*y)>.006)return white;
      if(id==='little' && y<.029)return white;
      if(id==='royal' && y<.069)return white;
      if(yellowEye && x<.351 && abs(y-.142+.294*x)<.016)return brow;
      if(yellowEye)return mix(0x645949,0xdac999,.48+.26*sin(a*29)*sin(x*149));
      if(banded && y<.082 && (abs(x-.291-.47*y)<(id==='galapagosBird'?.011:.019)||y<-.023))return white;
      return navy;
    }
    if(banded && v<-.05 && abs(x-.141-y*.45)<(id==='galapagosBird'?.011:.019))return navy;
    if(id==='magellan' && abs(x-.199-y*.18)<.019)return navy;
    if(x>.115 && broad && v<-.29)return mix(white,amber,(x-.115)*(king?9.2:4.3));
    return v<-.21?white:back;
  };
  // The emperor's original cage also drives its sculpted mesh. Preserve its vertex order.
  // ASOC, King Penguins: a longer, slimmer bill. NZ Birds Online, Hoiho: long
  // straight bill and a yellow band joining the eyes across the back of the head.
  // Boersma et al., Galápagos Penguin: less bill depth at comparable length.
  const galapagos=id==='galapagosBird',magellan=id==='magellan',macaroni=id==='macaroni';
  const beak=king?.537:emperor?.5:yellowEye?.506:galapagos?.492:magellan?.481:id==='little'?.451:.475;
  const thick=king?.019:yellowEye?.02:galapagos?.019:magellan?.026:id==='snares'?.038:crowned?.032:id==='little'?.017:.024;
  const neck=king?.92:yellowEye?1.10:1;
  h.loft([[-.442,0,0],[-.349,.054,.051],[-.143,.109*neck,.108*neck],[.041,.126*neck,.119*neck],[.182,.099,.089],
    [.244,.063,.059,.009],[.308,.081,.078,.032],[.381,.058,.053,.027],[.405,0,0,.021]],pattern,0,44,10);
  const narrow=king||galapagos||yellowEye;
  h.loft([[.358,thick,.032,.02],[.406,thick*.92,narrow?.022:.028,.017],[beak-.018,.012,narrow?.009:.012,yellowEye?.016:.009],[beak,0,0,yellowEye?.014:magellan?-.01:0]],
    (x,y)=>yellowEye?(y<.015?0xffddad:0xb65e3c):crowned||id==='gentoo'?red:y<.014&&(broad||galapagos)?0xf39452:0x2b3037,0,18,4);
  for(const s of [-1,1]){
    if(crowned){
      const upright=id==='erect', crest=id==='royal'||id==='macaroni';
      // Australian Antarctic Program, Macaroni penguin: long, spiky crest that
      // parts at the forehead. Spread these feathers more than the royal's.
      const length=id==='northRock'?.16:rock?.082:upright?.042:macaroni?.109:.087;
      const color=crest?0xffad1a:brow;
      for(let i=0;i<(rock?5:8);i++){
        const k=i/7;
        h.tube([[.389,.053,s*(macaroni?.011+.012*k:.046)],[.339,.072+k*.025,s*(crest?.02+.041*k:.068-.018*k)],
          [.293,.083+.026*k,s*(.072+.008*k)],
          [.281-length*(1+k*(macaroni?.32:.14)),.08+(upright?.106:rock?.004:crest?.03:.018)+k*.043,s*(.069+(rock?.076:macaroni?.055:.036)+k*.022)]],
          rock?.0036:.0063,color,5,12,.16);
      }
      if(id==='fiordland')for(let j=0;j<3;j++)h.tube([[.311,.02-.007*j,.078*s],[.29,.017-.007*j,.077*s],[.256,.02-.006*j,.064*s]],.0022,0xe2efe9,5,6);
      if(id==='snares'||crest)h.ell(.384,.018,.052*s,.028,.018,.007,0xff9a83);
    }
    if(yellowEye)h.tube([[.346,.052,.07*s],[.317,.066,.071*s],[.286,.076,.055*s],[.267,.081,.029*s],[.26,.082,0]],.0065,brow,6,14,.91);
    if(galapagos)h.ell(.383,.019,.051*s,.021,.014,.006,0xf49e91);
    if(magellan)h.ell(.354,.048,.064*s,.027,.019,.006,0xe8998d);
    if(id==='african')h.ell(.349,.065,.063*s,.026,.011,.009,0xebaa9d);
    if(id==='humboldt')h.ell(.378,.028,.056*s,.025,.028,.009,0xf1b0aa);
    if(id==='gentoo')h.ell(-.433,.003,.016*s,.091,.011,.012,navy,12);
    if(banded)for(let i=0;i<9;i++){
      const x=-.168+.024*i, a=-.66-.27*cos(i*7.73);
      const radius=.108+.017*(x+.168)/.21;
      h.ell(x,radius*sin(a),radius*cos(a)*s,.006,.007,.006,navy,8);
    }
    wing(h,s,[[.079,.064,.026,.156,-.029],[.152,.043,.018,.131,-.038],[.261,.03,.012,.062,-.051],[.342,.017,.006,.004,-.054],[.36,0,0,-.032,-.057]],
      (x,y,z,a)=>cos(a)<0?white:back,16,4);
    const foot=id==='gentoo'?red:crowned||yellowEye||id==='chinstrap'?0xd58f81:navy;
    h.ell(-.387,-.033,.048*s,.087,.014,.034,foot);
    for(let i=-1;i<=1;i++)h.ell(-.442,-.029,(.051+.018*i)*s,.054,.009,.011,foot,8);
  }
  if(id==='adelie')for(const s of [-1,1])h.ell(.344,.044,.069*s,.015,.015,.003,white);
  h.eyes(.344,.044,.071,.011,id==='adelie'?white:yellowEye?brow:crowned?0xd44724:0x596064);
  if(broad)for(const s of [-1,1]){
    h.tube([[.377,.021,s*.032],[.406,.015,s*.028],[beak-.018,.006,s*.012],[beak,0,0]],.0028,0x171e28,6,14,.53);
    h.ell(.414,.027,.022*s,.009,.0025,.002,0x0f192a,10);
  }
  const m=h.mesh(g,{shininess:27,specular:0x323842});
  if(broad)pigment(m,h.v.length/3,`
    float flicker=sin(441.*z+69.*x-77.*y+1.3*sin(134.*x));
    diffuseColor.rgb*=1.+.05*flicker;
  `);
  return flex(m,1,(x,y,z)=>[.67*max(0,abs(z)-.107),x*5-abs(z)*1.83],4.22);
}
function squid(g) {
  // Jet-first travelling pose. The mantle leads in +X, and the two long
  // tentacles stream beyond an open crown of eight individually tapered arms.
  const T=THREE,body=new Skin(),fins=new Skin(),arms=new Skin(),head=new Skin();
  const freckles=(x,y,z,a)=>{
    const u=sin(246*x+27*a+1.4*cos(13*a)),v=cos(78*a+64*x+sin(168*x));
    const rust=.51+.22*cos(6*a+11*x)+.17*sin(137*x+18*a)+.09*cos(97*x-11*a);
    return mix(mix(0xa12c3c,0xf9773b,rust),0xffcf88,.27-.24*sin(a)+.23*max(0,u*v)+.22*sq(cos(a*3.5)));
  };
  body.loft([[.186,0,0],[.188,.058,.06],[.193,.064,.062],[.203,.059,.057],[.276,.054,.052],[.354,.043,.042],
    [.423,.028,.027],[.47,.013,.012],[.491,.004,.004],[.5,0,0]],(x,y,z,a)=>{
      const rim=max(0,1-abs(x-.192)*400);
      const line=exp(-sq((y-.012+sin(19*x)*.002)*375));
      return mix(freckles(x,y,z,a),0xffdf9c,.65*rim+.27*line);
    },0,52,8);
  // Soft posterior fins, with a visible, warmer midrib.
  for(const s of [-1,1]){
    wing(fins,s,[[.001,.076,.007,.419,.003],[.019,.082,.009,.408,.005],
      [.054,.066,.007,.398,.009],[.083,.037,.004,.383,.012],[.094,.013,.002,.379,.013],[.097,0,0,.378,.014]],
      (x,y,z,a,t)=>mix(freckles(x,y,z,a),0xffc07a,.12+.53*t+.11*sin(x*260+abs(z)*80)),26,5);
    fins.tube([[.484,.005,s*.009],[.447,.011,s*.035],[.396,.017,s*.064],[.377,.014,s*.097]],.0027,0xe36543,7,18);
  }
  head.loft([[.107,0,0],[.119,.038,.038],[.135,.047,.047],[.156,.049,.054],[.177,.039,.043],[.19,.043,.045],[.2,0,0]],
    (x,y,z,a)=>mix(freckles(x,y,z,a),0x8f2831,.22+.3*sq(cos(a))),0,38,5);
  // Funnel on the underside and a narrow band of pale collar tissue.
  head.loft([[.144,.007,.009,-.046],[.156,.011,.014,-.046],[.18,.013,.02,-.043],[.202,.004,.018,-.041]],0xfdb575,0,16,3);
  head.ell(.143,-.046,0,.002,.006,.007,0x843445,10);
  for(const s of [-1,1]){
    head.tube([[.185,.039,0],[.185,.025,.038*s],[.183,.001,.046*s],[.177,-.03,.032*s],[.165,-.044,.015*s]],.0036,0xfda257,8,18,.6);
    // Rings of pigment, amber iris, blue-black pupil and two wet highlights.
    const x=.148,y=.004;
    const lens=(z,w,h,d,c,n=26)=>head.ell(x,y,s*z,w,h,d,c,n);
    lens(.044,.034,.033,.017,0x943d39);
    lens(.05,.029,.029,.015,0xffc06b);
    lens(.054,.0265,.0265,.014,0x542f37);
    lens(.057,.0247,.0247,.013,(x,y,z,o)=>mix(0xfeca78,0x985125,.43+.34*sin(o)+.14*sin(37*o)));
    lens(.062,.021,.021,.012,(x,y,z)=>mix(0x100e1f,0x205377,.12+max(0,-y)*19));
    head.ell(x-.008,y+.01,s*.072,.006,.0041,.0024,0xfff8cd,12);
    head.ell(x+.004,y+.015,s*.071,.0022,.0021,.0013,0xc0f8ff,8);
  }
  // A transverse frame follows each arm so the cup rows stay on its inward face.
  const bindings=[];
  function limb(path,angle,index,long){
    const start=arms.v.length/3,curve=new T.CatmullRomCurve3(path.map(p=>new T.Vector3(...p)));
    const v=new T.Vector3(0,-sin(angle),-cos(angle)),length=curve.getLength();
    const frame=t=>{
      const p=curve.getPointAt(t),a=curve.getTangentAt(t);
      const n=v.clone().addScaledVector(a,-a.dot(v)).normalize(),b=n.clone().cross(a);
      const club=long?exp(-sq((t-.897)*16)):0;
      const r=long?(.0049+.0023*exp(-t*10)+.0067*club)*min(1,(1-t)*27):
        .015*pow(1-t,.77)*(.99+.12*sin(5*t));
      return {r,club,point:(u,w,q=0)=>[
        p.x+u*n.x+w*b.x+q*a.x,p.y+u*n.y+w*b.y+q*a.y,p.z+u*n.z+w*b.z+q*a.z]};
    };
    let f;
    arms.patch(distant?6:12,distant?(long?21:16):(long?58:38),(t,o)=>{
      if(!o)f=frame(t);
      return f.point(cos(o)*f.r,sin(o)*f.r*(1+.24*f.club));
    },(x,y,z,a,t)=>{
      const pigment=mix(0xa52b43,0xff8754,.6+.18*cos(31*t+index)+.16*sin(66*t-5*a));
      return mix(pigment,0xffd696,sat((cos(a)-.06)*1.45)*.79+.13*cos(3*a));
    });
    const N=distant?0:long?13:16;
    for(let i=0;i<N;i++)for(const row of [-1,1]){
      const t=long?.81+.159*(i+.16*row)/N:.087+.726*(i+.18*row)/N;
      const {r,point}=frame(t),cup=min(r*.37,length*(long?.0043:.016));
      // Small flared rims with a recessed centre. Fewer cups than a real animal.
      arms.patch(7,3,(_,o,j)=>point(r*.80+cup*[0,.48,.55,.26][j],
        row*r*.4+cup*[.52,1,.65,0][j]*cos(o),cup*[.52,1,.65,0][j]*sin(o)),
        (x,y,z,a,t)=>t<.28?0xd27447:t<.59?0xffedbb:t<.89?0xf2b06e:0x853336);
    }
    bindings.push({start,end:arms.v.length/3,angle,index,long});
  }
  for(let i=0;i<8;i++){
    const a=tau*(i+.35)/8,y=sin(a),z=cos(a),w=sin(i*4.31),reach=.32+.04*w;
    const at=(u,r,bend,j=0)=>[.132-reach*u, y*r+z*bend+j,z*r-y*bend];
    const dir=i%2?1:-1;
    limb([at(0,.03,0),at(.22,.049,.002),at(.48,.062+.023*w,.011*dir),
      at(.74,.094+.022*w,.026*dir),at(.91,.084-.018*w,.019*dir,.012*w),
      at(1,.098-.024*w,.006*dir,.02*w),at(1.03,.119-.021*w,.003*dir,.019*w),
      at(1.005,.13-.027*w,-.003*dir,.016*w)],a,i,false);
  }
  for(const s of [-1,1]){
    const y=s>0?.062:-.072;
    limb([[.13,-.009,s*.032],[.032,-.017,s*.05],[-.104,.009+s*.021,s*.059],
      [-.225,y*.85,s*.077],[-.318,y*1.07,s*.069],[-.405,y*.57,s*.052],
      [s>0?-.51:-.476,y*.65,s*.063]],s>0?.53:Math.PI+.56,s,true);
  }
  const mantle=body.mesh(g,{shininess:32,specular:0x544033});
  head.mesh(g,{shininess:44,specular:0x453733});
  const ripple=flex(fins.mesh(g,{shininess:23}),1,(x,y,z)=>[.017*sq(abs(z)/.098),16*x+z*4],1.46);
  // Independent travelling waves. All vertices of each cross-section, including
  // its cups, move together. Phase terms are calculated once, outside the tick.
  const armMesh=arms.mesh(g,{shininess:23,specular:0x3e231e});
  const pos=armMesh.geometry.attributes.position,arr=pos.array,terms=new Float32Array(pos.count*4);
  pos.setUsage(T.DynamicDrawUsage);
  for(const part of bindings)for(let i=part.start;i<part.end;i++){
    const x=arr[3*i],t=sat((.132-x)/(part.long?.57:.335)),mag=t*t*(part.long?.053:.037);
    const k=part.angle*2.23+part.index*.2-t*(part.long?7.4:5.2);
    terms[i*4]=arr[3*i+1];terms[i*4+1]=arr[3*i+2];
    terms[i*4+2]=mag*cos(k);terms[i*4+3]=mag*sin(k);
  }
  return t=>{
    const a=t*1.13,b=t*.86,sy=sin(a),cy=cos(a),sz=.72*sin(b),cz=.72*cos(b);
    for(let j=0,i=0;i<terms.length;i+=4,j+=3){
      arr[j+1]=terms[i]+terms[i+2]*sy+terms[i+3]*cy;
      arr[j+2]=terms[i+1]+terms[i+3]*sz-terms[i+2]*cz;
    }
    pos.needsUpdate=true;
    mantle.scale.y=mantle.scale.z=1+.032*sin(t*1.46);
    ripple(t);
  };
}
function amphipod(g,id) {
  const h=new Skin(), java=id==='javaPod',tonga=id==='dubia';
  const paint=(x,y,z,a)=>mix(java?0xae775a:0xd59170,0xffefd1,.53+.4*sin(a));
  for(let i=0;i<11;i++){
    const x=.31-.071*i,y=.105-1.01*sq(x)-.6*sq(min(0,x)),r=(tonga?.128:.155)*min(1,1.8-i*.122);
    h.ell(x,y,0,.093,r,r*.55,paint,14,8);
  }
  for(const s of [-1,1]){
    for(let i=0;i<7;i++){
      const x=.253-.077*i,f=i*.04,a=i<3?.048:-.066;
      h.tube([[x,-.01,.039*s],[x+.014,-.104,.088*s],[x+a,-.149,.096*s],[x+1.67*a,-.221+.1*f,.077*s]],.0098,0xf6c69e,6,9,.13);
      if(java && i>4)h.ell(x+a,-.116,.091*s,.043,.029,.007,0xc08f78,10);
    }
    h.tube([[.331,.083,.043*s],[.422,.121,.059*s],[.557,.096,.085*s]],.006,0xffd6ac,6,12);
    h.tube([[.334,.008,.062*s],[.415,-.064,.071*s],[.519,-.114,.093*s]],.0058,0xe1b595,6,12);
    h.tube([[-.334,-.063,.021*s],[-.394,-.177,.029*s],[-.461,-.247,.083*s]],.016,0xefa26c,6,12);
  }
  return flex(h.mesh(g),2,(x,y)=>[max(0,-y-.095)*.22,x*21],7);
}

function jelly(g,id) {
  const crown=id==='crown', angel=id==='clione', h=new Skin(), f=new Skin();
  if(angel){
    h.loft([[-.51,0,0],[-.3,.077,.081],[.01,.116,.126],[.14,.146,.138],[.28,.122,.111],[.37,0,0]],
      (x,y,z)=>mix(0x69beed,0xfffbee,y+.65),1,32,7);
    for(const s of [-1,1]){
      wing(h,s,[[.078,.076,.091,.016,.052],[.189,.054,.105,.005,.047],[.284,.025,.096,0,.083],[.352,.012,.058,-.027,.117],[.382,0,0,-.045,.141]],
        (x,y,z,a,t)=>mix(0x84cef4,0xeaffff,.42+.33*t+.19*sin(122*y-41*abs(z))),36,6);
      h.tube([[.054,.091,.094*s],[.037,.117,.186*s],[.018,.134,.259*s],[-.036,.146,.376*s]],.0059,0xf6ffff,6,16,.2);
      h.tube([[0,.271,.066*s],[.007,.342,.115*s],[.017,.465,.131*s]],.041,0xffdae2,8,13,.27);
      f.ell(.017,.445,.129*s,.021,.029,.026,0xff7264);
      f.ell(.026,.222,.077*s,.05,.065,.049,0xff5e3d);
    }
    f.loft([[-.31,0,0],[-.082,.054,.059],[.07,.074,.073],[.151,.014,.021],[.174,0,0]],
      (x,y)=>mix(0xff4835,0xffae41,y*7+.4),1,20,5);
    f.mesh(g,{emissive:0x872509});
    const bell=h.mesh(g,{transparent:true,depthWrite:false,opacity:.58,emissive:0x4a788e,side:THREE.DoubleSide});
    // Sea angels are vertical in the water, canted slightly so both wings are legible.
    for(const part of g.children)part.rotation.y=-1.53;
    return flex(bell,1,(x,y,z)=>[1.1*max(0,abs(z)-.12),-4*abs(z)],4.55);
  }
  const color=crown?0xea4f48:0xb5fcff;
  h.loft([[-.016,0,0],[.052,.43,.43],[.029,.49,.49],[.119,.483,.483],[.237,.331,.331],[.286,0,0]],
    (x,y,z,a)=>crown?mix(0x901442,0xff8c3a,.6-.4*cos(14*a)):mix(0x68cdff,0xfff4ff,.54+.31*cos(18*a)),1,64,5);
  const count=distant?20:40;
  for(let i=0;i<count;i++) {
    const a=i*tau/count, x=sin(a),z=cos(a);
    const len=crown&&i===10?1.05:crown?.31+.18*cos(12*a):.105+.077*sin(8*a);
    f.tube([[.49*x,.058,.49*z],[.49*x,-len*.3,.49*z],[.45*x,-len*.64,.45*z],[.488*x,-len,.488*z]],crown?.007:.004,color,5,8);
    f.ell(.489*x,.048,.489*z,.036,crown?.015:.009,.036,crown?0xff8b3e:0xbde5ff,8,5);
  }
  for(let i=0;i<4;i++){
    const a=i*tau/4, x=sin(a),z=cos(a), path=[];
    for(let j=0;j<15;j++){
      const b=tau*(.09+.82*j/14), r=.177-.103*cos(b);
      path.push([x*r+z*.09*sin(b),.193+.022*cos(b),z*r-x*.09*sin(b)]);
    }
    f.tube(path,.022,crown?0xff7542:0xfec0fb,6,19,.8);
    if(!crown)f.patch(distant?8:18,distant?10:42,(t,o)=>{
      const width=(.052+.007*sin(45*t))*(1-.74*t*t);
      const centre=.094+.062*t+.017*sin(t*10+i);
      const ang=a+.54*t+.175*sin(t*9+a);
      const u=.014*cos(o)+.009*sin(44*t)*sq(sin(o)),v=width*sin(o);
      return [x*centre+u*sin(ang)+v*cos(ang),.142-.498*t+.006*cos(49*t)*sin(o),z*centre+u*cos(ang)-v*sin(ang)];
    },(x,y,z,a)=>mix(0xea96de,0xffe6ff,.36+.44*abs(sin(a))+.18*cos(105*y)));
  }
  if(!crown&&!distant)for(let i=0;i<16;i++){
    const path=(r,t,y)=>[r*sin(t),y,r*cos(t)],a=i*tau/16;
    h.tube([path(.109,a,.267),path(.253,a,.249),path(.361,a,.211),path(.436,a,.159),path(.48,a,.077)],.0036,0xffecff,5,17,.76);
    if(i%2)for(const s of [-1,1]){
      h.tube([path(.254,a,.25),path(.329,a+.052*s,.227),path(.397,a+.121*s,.19),path(.479,a+.144*s,.084)],.0028,0xa8f2ff,5,12,.6);
    }
  }
  const bell=h.mesh(g,{opacity:crown?.76:.43,transparent:true,depthWrite:false,emissive:crown?0x6a140e:0x295677,side:THREE.DoubleSide});
  const arms=f.mesh(g,{opacity:crown?.85:.72,transparent:true,depthWrite:false,emissive:crown?0x852309:0x4c6a88,side:THREE.DoubleSide});
  const drift=flex(arms,2,(x,y,z)=>[.21*max(0,-y),y*11+x*4],2.55);
  return t=>{const q=sin(t*2.55);bell.scale.set(1+.083*q,1-.19*q,1+.083*q);arms.scale.set(1+.083*q,1-.1*q,1+.083*q);drift(t);};
}
const builders=new Map();
const groups={魚:'seahorse puffer perch clownfish tang moray sunfish yellow',深海魚:'angler lantern oarfish snailfish',サメ:'whaleShark shark goblin frilled hammerhead',エイ:'manta',ウミガメ:'turtle',クジラ:'humpback narwhal',イルカ:'orca dolphin boto',アザラシ:'seal',タコ:'octopus',イカ:'squid',クラゲ:'jelly crown',クリオネ:'clione',ヨコエビ:'amphipod dubia javaPod'};
for(const f of list)f.cat=f.family==='penguin'?'ペンギン':Object.keys(groups).find(k=>groups[k].split(' ').includes(f.id));
const speciesKeys=new Set(list.map(x=>x.latin)), idKeys=new Set(list.map(x=>x.id));
const studyAreas=new Map([...(window.Inland?.list||[]),...(window.Atlas?.places||[])].map(p=>[p.id,p.area]));
function add({sites,jaText,enText,build,...f}){
 if(f.sample&&speciesKeys.has(f.latin))return;
 if(idKeys.has(f.id)||speciesKeys.has(f.latin))throw new Error('Duplicate entry '+f.id);
 speciesKeys.add(f.latin);idKeys.add(f.id);
 const ids=sites.trim().split(/\s+/);
 const areas=[...new Set(ids.map(id=>studyAreas.get(id)||'ocean'))];
 builders.set(f.id,build);
 list.push({...f,areas,note:[jaText,enText],sites:ids});
}
for(const pack of window.PukaLifePacks||[])pack({add,Skin,wing,dorsal,flex,mix,tau,honey,low:()=>distant,base:{cetacean,turtle,manta,shark,teleost,jelly,seal,squid,octopus}});
window.detailWest?.({list,builders,Skin,wing,dorsal,flex,mix,tau,honey,low:()=>distant});
for(const f of list){
 const name=window.PukaFishNames?.[f.latin];
 if(name&&f.ja===f.latin)f.ja=name;
}
function make(id) {
  const g=new THREE.Group();
  g.name=id;
  let build;
  switch(id){
    case 'turtle':build=turtle;break;
    case 'whaleShark':case 'shark':build=shark;break;
    case 'goblin':case 'frilled':build=deepShark;break;
    case 'lantern':case 'angler':build=footballfish;break;
    case 'oarfish':build=oarfish;break;
    case 'puffer':build=puffer;break;
    case 'hammerhead':build=hammerhead;break;
    case 'seahorse':build=seahorse;break;
    case 'octopus':build=octopus;break;
    case 'orca':case 'humpback':case 'dolphin':case 'boto':case 'narwhal':build=cetacean;break;
    case 'manta':build=manta;break;
    case 'clownfish':case 'tang':case 'yellow':case 'perch':build=teleost;break;
    case 'moray':case 'sunfish':case 'snailfish':build=strangeFish;break;
    case 'jelly':case 'clione':case 'crown':build=jelly;break;
    case 'seal':build=seal;break;
    case 'squid':build=squid;break;
    case 'amphipod':case 'dubia':case 'javaPod':build=amphipod;break;
    case 'penguin':build=penguin;break;
    default:
      if(builders.has(id)){build=builders.get(id);break;}
      if(!birds.has(id))throw new RangeError('Unknown fauna ID: '+id);
      build=penguin;
  }
  const near=new THREE.Group(),size=new THREE.Vector2(),world=new THREE.Vector3(),scale=new THREE.Vector3();
  const detail=build(near,id);
  near.name=id+'-near';g.add(near);
  let far=null,reduced,active=detail,lastTime=0;
  const info=g.userData;
  info.lod='near';
  window.LifeDetail?.attach(g,near);
  info.tick=t=>{lastTime=t;active(t);if(near.visible)info.follow?.()};
  info.updateLOD=(camera,renderer)=>{
    // Project one local unit in drawing-buffer pixels, including optical zoom.
    // Keep both meshes in the cache, but deform and render only the active one.
    g.updateWorldMatrix(true,false);
    world.setFromMatrixPosition(g.matrixWorld).applyMatrix4(camera.matrixWorldInverse);
    scale.setFromMatrixScale(g.matrixWorld);
    if(renderer?.getDrawingBufferSize)renderer.getDrawingBufferSize(size);
    else size.y=renderer?.domElement?.height||720;
    const density=camera.isOrthographicCamera?camera.zoom/(camera.top-camera.bottom):
      .5*camera.zoom/Math.tan(camera.fov*Math.PI/360)/max(.01,-world.z);
    const px=density*max(scale.x,scale.y,scale.z)*size.y;
    const low=px<(near.visible?134:178);
    if(low===!near.visible)return;
    if(!far){
      far=new THREE.Group();far.name=id+'-far';
      distant=true;
      try{reduced=build(far,id);}finally{distant=false;}
      g.add(far);
    }
    near.visible=!low;far.visible=low;active=low?reduced:detail;
    info.lod=low?'far':'near';
    active(lastTime);
  };
  return g;
}
window.Fauna={list,make,native,regular:list.filter(f=>!f.sample),specimens:list.filter(f=>f.sample)};
})();
