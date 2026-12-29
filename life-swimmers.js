// Field notes and original parametric meshes. See LIFE-SWIMMERS.md for sources and limits.
'use strict';
(window.PukaLifePacks??=[]).push(({add,Skin,wing,dorsal,flex,mix,honey,low})=>{
const {sin,cos,abs,min,max,sqrt,PI}=Math,sat=x=>min(1,max(0,x)),ink=0x202d40,pale=0xf6f3db;
const collection='https://www.floridamuseum.ufl.edu/discover-fish/species-profiles/';
const mammals='https://marinemammalscience.org/science-and-publications/list-marine-mammal-species-subspecies/';
const refs={
'Natator depressus':'https://www.dcceew.gov.au/environment/marine/marine-species/marine-turtles/flatback',
'Lepidochelys kempii':'https://www.fisheries.noaa.gov/species/kemps-ridley-turtle',
'Mobula alfredi':'https://australian.museum/learn/animals/fishes/alfred-manta-manta-alfredi/',
'Eschrichtius robustus':'https://www.fisheries.noaa.gov/species/gray-whale',
'Balaenoptera physalus':'https://www.fisheries.noaa.gov/species/fin-whale',
'Phoca vitulina':'https://www.fisheries.noaa.gov/species/harbor-seal',
'Mirounga angustirostris':'https://www.fisheries.noaa.gov/species/northern-elephant-seal',
'Halichoerus grypus':'https://www.fisheries.noaa.gov/species/gray-seal',
'Zalophus californianus':'https://www.fisheries.noaa.gov/species/california-sea-lion'
};
const links={
 "Alopias superciliosus": "alopias-superciliosus",
 "Carcharhinus longimanus": "oceanic-whitetip-shark",
 "Triaenodon obesus": "whitetip-reef-shark",
 "Chiloscyllium punctatum": "brownbanded-bambooshark",
 "Hemiscyllium ocellatum": "epaulette-shark",
 "Hexanchus griseus": "bluntnose-sixgill-shark",
 "Megachasma pelagios": "megamouth-shark",
 "Orectolobus maculatus": "spotted-wobbegong",
 "Myliobatis aquila": "common-eagle-ray",
 "Narcine bancroftii": "lesser-electric-ray",
 "Sphyrna mokarran": "great-hammerhead",
 "Torpedo marmorata": "marbled-electric-ray",
 "Urobatis jamaicensis": "yellow-stingray",
 "Squatina californica": "pacific-angelshark",
 "Poroderma africanum": "striped-catshark",
 "Alopias pelagicus": "pelagic-thresher",
 "Carcharhinus albimarginatus": "silvertip-shark",
 "Carcharhinus leucas": "bull-shark",
 "Carcharhinus plumbeus": "sandbar-shark",
 "Bathytoshia brevicaudata": "short-tail-stingray",
 "Pteroplatytrygon violacea": "pelagic-stingray",
 "Gymnura altavela": "spiny-butterfly-ray",
 "Myliobatis californica": "bat-ray",
 "Ginglymostoma cirratum": "nurse-shark",
 "Alopias vulpinus": "thresher-shark",
 "Sphyrna tiburo": "bonnethead"
};
const palette={gold:0xae934c,coal:0x293644,copper:0x916644,olive:0x71794c,sand:0xa58963,blue:0x194f82,rust:0x956547,whitedot:0x715744,collar:0x594137,epaulette:0xc39d65,bars:0xdbb679,pale:0xb2b4ac,saddles:0x95704c,pink:0xe8aaa8,lace:0xab915b,rings:0x806648,violet:0x4e4568,dot:0xc4b896,spots:0x546878,lines:0xa3957a,shadow:0x4a5560,mask:0x8796a6,blacknose:0xa38d70,silver:0x728896,ribbon:0x3a3c40,lightnose:0x465a6c,panda:ink,split:ink,hourglass:ink,side:ink};
// Scientific name, local names, morphology, skin, size, game depths, encounter regions,
// three independent anatomical measurements, observation cues.
function register(group,build,data){
 for(const line of data.trim().split('\n')){
  const [latin,local,en,f,k,L,range,sites,params,j,e]=line.trim().split('|');
  const cat=({lion:'アシカ',fur:'オットセイ',walrus:'セイウチ'})[f]||group;
  const id='sw'+latin.replace(' ',''), [min,max,depth]=range.split(' ').map(Number);
  const size=Number(L),args=params.split(' ').map(Number),ja=local==='-'?latin:local;
  const url=refs[latin]||(links[latin]?collection+links[latin]+'/':(build===shark||build===ray)?collection:mammals);
  const months=({Eschrichtius:[12,1,2,3],Balaenoptera:sites.startsWith('ross')?[12,1,2]:[6,7,8],Odobenus:[7,8,9]})[latin.split(' ')[0]]||[];
  add({id,ja,en,latin,size,min,max,depth,cat,sites,url,months,
    jaText:j+'を見てみよう。',enText:'Look for the '+e+'.',build:g=>(f==='saw'?shark:build)(g,f,k,...args,size,latin)});
 }
}
register('サメ',shark,`
Alopias vulpinus|マオナガ|Common thresher|thresher|belt|5|1 210 35|monterey kumano med azores|107 90 26|上のほうに長くのびる尾びれ|very long upper tail
Alopias pelagicus|ニタリ|Pelagic thresher|thresher|silver|3.1|1 160 30|habitat_squid hawaii sri galapagos|90 78 23|ほそい体に長い尾|slim body and long tail
Alopias superciliosus|ハチワレ|Bigeye thresher|thresher|bigeye|3.9|35 550 265|kumano hawaii azores peru|111 78 27|上のほうについた大きな目と長い尾|large high-set eyes and long tail
Isurus oxyrinchus|アオザメ|Shortfin mako|mako|blue|2.7|1 220 27|kumano monterey med azores nz cape|99 97 17|とがったはなと短いむなびれ|pointed nose and short side fins
Isurus paucus|バケアオザメ|Longfin mako|mako|coal|3.1|30 220 85|carib hawaii habitat_squid|98 85 28|とても長いむなびれ|extra-long side fins
Lamna nasus|ニシネズミザメ|Porbeagle|mako|whitecap|2.4|2 240 35|iceland sea-bank falkland nz|119 100 19|ふとい体に三日月のような尾|thick body and crescent tail
Lamna ditropis|ネズミザメ|Salmon shark|mako|freckle|2.3|1 240 28|sea-japan monterey sea-axial|126 97 21|おなかの黒い点とふっくらした体|dark flecks on a plump belly
Megachasma pelagios|メガマウスザメ|Megamouth shark|wide|coal|5|80 650 250|habitat_oarfish kumano hawaii|144 62 25|大きな頭とよこに広い口|large head and wide mouth
Carcharias taurus|シロワニ|Sand tiger shark|twin|rust|2.6|3 95 15|habitat_squid cape carib|115 80 20|同じくらいの大きさの二つのせびれ|two similar-sized dorsal fins
Carcharhinus longimanus|ヨゴレ|Oceanic whitetip shark|paddle|whitecap|2.4|2 130 19|hawaii habitat_squid carib sri red|111 92 32|大きくて先が白いむなびれ|long paddle fins with white tips
Carcharhinus albimarginatus|ツマジロ|Silvertip shark|reef|trim|2.1|4 180 21|okinawa maldives gbr seychelles|103 92 25|ひれのふちの白い線|white fin edges
Carcharhinus amblyrhynchos|オグロメジロザメ|Grey reef shark|reef|edgetail|1.55|2 95 14|maldives okinawa gbr fiji hawaii|99 93 21|尾のふちの黒い線|black border on the tail
Carcharhinus brachyurus|クロヘリメジロザメ|Copper shark|reef|copper|2.3|1 90 14|nz cape med peru|102 84 22|どう色の体とやや長いはな|copper sides and a longish nose
Carcharhinus brevipinna|ハナザメ|Spinner shark|slim|blacktip|2|2 70 15|sea-shelf carib red|89 83 19|ほっそりした体と黒いひれ先|slender shape and dark fin tips
Carcharhinus falciformis|クロトガリザメ|Silky shark|slim|silver|2.4|1 145 22|hawaii sri red galapagos habitat_squid|93 78 26|後ろにそったむなびれ|swept-back side fins
Carcharhinus galapagensis|ガラパゴスザメ|Galapagos shark|reef|slate|2.5|3 100 19|habitat_hammerhead galapagos hawaii|115 104 21|まっすぐに立つ大きなせびれ|large upright dorsal fin
Carcharhinus leucas|オオメジロザメ|Bull shark|blunt|slate|2.5|1 62 7|fiji carib gbr seychelles|132 97 23|丸く短いはなとがっしりした体|short round snout and stout body
Carcharhinus limbatus|カマストガリザメ|Blacktip shark|reef|blacktip|1.55|1 55 10|carib gbr red|96 103 20|黒いひれ先と高いせびれ|dark fin tips and tall dorsal fin
Carcharhinus obscurus|ドタブカ|Dusky shark|reef|shadow|3.1|4 160 32|cape sea-stream kumano|109 87 27|大きくそったむなびれと暗いひれ先|long swept fins with dusky tips
Carcharhinus plumbeus|メジロザメ|Sandbar shark|reef|sand|1.75|3 130 10|med uraga sea-shelf hawaii|111 149 21|とくに高い三角のせびれ|especially tall triangular fin
Carcharhinus acronotus|ハナグロザメ|Blacknose shark|slim|blacknose|1.15|2 45 12|carib sea-gulf|86 76 17|はなの先の黒い点|dark mark on the snout
Carcharhinus perezii|ペレスメジロザメ|Caribbean reef shark|reef|shadow|2|3 80 12|carib bermuda|117 95 22|ふとい体と先の暗いひれ|strong body with shaded fin tips
Carcharhinus altimus|ハビレ|Bignose shark|reef|slate|2.3|70 370 180|azores hawaii kumano|113 96 23|長く前に出たはな|prominent projecting snout
Negaprion brevirostris|ニシレモンザメ|Lemon shark|twin|gold|2.7|1 35 5|carib bermuda|115 91 23|きいろみのある体と二つの大きなせびれ|yellow-brown sides and two large fins
Negaprion acutidens|レモンザメ|Sicklefin lemon shark|twin|sand|2.6|1 52 7|okinawa gbr red fiji seychelles|118 97 21|うしろにまがった二つのせびれ|two large curved dorsal fins
Triaenodon obesus|ネムリブカ|Whitetip reef shark|blunt|whitecap|1.55|2 75 8|okinawa gbr maldives fiji hawaii galapagos|83 70 18|ほそい体と先の白いせびれ|slim body and white-tipped dorsal fin
Sphyrna mokarran|ヒラシュモクザメ|Great hammerhead|hammer|sand|4|2 85 13|carib red gbr maldives|105 169 22|よこに広い頭と高くそったせびれ|wide head and tall curved dorsal fin
Sphyrna zygaena|シロシュモクザメ|Smooth hammerhead|hammer|slate|3|1 135 12|cape nz kumano peru|98 110 21|両わきに出た頭のなめらかなふち|smooth curved front of the T-shaped head
Sphyrna tiburo|ウチワシュモクザメ|Bonnethead|bonnet|freckle|1|1 25 6|sea-gulf carib|92 83 17|うちわのような小さな頭|small shovel-shaped head
Ginglymostoma cirratum|コモリザメ|Nurse shark|nurse|rust|2.45|1 55 8|carib bermuda|116 80 21|口の前の二本のひげと丸いひれ|two barbels and rounded fins
Nebrius ferrugineus|オオテンジクザメ|Tawny nurse shark|nurse|sand|2.75|1 62 8|gbr maldives okinawa red fiji|112 88 23|小さなひげと長い尾|two small barbels and long tail
Chiloscyllium punctatum|イヌザメ|Brownbanded bamboo shark|bamboo|bars|.48|1 45 5|gbr sea-shelf|85 72 15|子どもの体に出るしましま|broad bands on this juvenile
Chiloscyllium plagiosum|テンジクザメ|Whitespotted bamboo shark|bamboo|whitedot|.81|1 55 9|sea-shelf okinawa|89 78 13|白い水玉と長い尾|white spots and long tail
Hemiscyllium ocellatum|マモンツキテンジクザメ|Epaulette shark|bamboo|epaulette|.75|1 20 4|gbr habitat_puffer|88 67 14|むなびれの近くにある大きな黒い丸|large dark eye spot near the side fin
Orectolobus maculatus|クモハダオオセ|Spotted wobbegong|carpet|rings|1.65|1 78 9|gbr|119 70 26|ひらたい頭とわっかもよう|flattened head and pale rings
Orectolobus ornatus|-|Ornate wobbegong|carpet|saddles|1.05|1 60 7|gbr|108 73 23|口のふちのふさとせなかのまだら|fringed mouth and saddle markings
Eucrossorhinus dasypogon|アラフラオオセ|Tasselled wobbegong|carpet|lace|1.2|1 36 8|gbr|130 60 27|顔のまわりのたくさんのふさ|branched fringe around the face
Heterodontus francisci|カリフォルニアネコザメ|Horn shark|horn|dot|.88|2 120 11|habitat_octopus monterey|123 95 22|目の上の山と黒い水玉|ridges over the eyes and small dark spots
Hexanchus griseus|カグラザメ|Bluntnose sixgill shark|six|coal|4|90 850 290|habitat_goblin monterey azores med|126 61 19|六つのえらと尾に近いせびれ|six gill slits and one rear dorsal fin
Hexanchus nakamurai|シロカグラ|Bigeye sixgill shark|six|bigeye|1.57|100 540 220|kumano sea-sagami|98 72 16|六つのえらと大きな目|six gill slits and large eyes
Heptranchias perlo|エドアブラザメ|Sharpnose sevengill shark|seven|blacktip|1.13|65 490 135|med habitat_goblin cape|82 60 15|ななつのえらととがったはな|seven gill slits and sharp nose
Somniosus microcephalus|ニシオンデンザメ|Greenland shark|sleeper|coal|4.1|20 950 182|baffin iceland barents|141 47 16|ずんぐりした体と小さなひれ|thick body with low fins
Dalatias licha|ヨロイザメ|Kitefin shark|sleeper|shadow|1.3|180 920 275|habitat_oarfish azores med|103 66 16|二つの小さなせびれと丸いはな|two short fins and blunt snout
Isistius brasiliensis|ダルマザメ|Cookiecutter shark|sleeper|collar|.46|120 920 420|hawaii kumano azores sri|87 41 11|首のように見える黒いおび|dark collar around the throat
Echinorhinus brucus|キクザメ|Bramble shark|sleeper|thorn|2.4|180 800 320|cape habitat_goblin|130 51 17|せなかにならぶ小さなでこぼこ|tiny raised bumps on the back
Poroderma africanum|-|Pyjama shark|cat|lines|.91|2 85 15|cape|103 60 18|体をたてにはしる黒い線|long dark stripes along the body
Poroderma pantherinum|-|Leopard catshark|cat|rings|.7|2 150 24|cape|92 65 17|丸いまだらと小さなひげ|ring markings and small barbels
Scyliorhinus canicula|-|Small-spotted catshark|cat|dot|.68|15 240 35|med|84 54 15|小さな点と尾に近いひれ|fine spots and rear-set fins
Cephaloscyllium ventriosum|-|Swell shark|cat|saddles|.93|5 180 18|habitat_octopus monterey|135 61 18|丸いおなかとうす茶色のまだら|rounded belly and broad saddles
Squatina californica|カリフォルニアカスザメ|Pacific angelshark|angel|rust|1.23|5 110 15|habitat_octopus monterey|93 70 29|エイのような体と二つのせびれ|broad ray-like body with two fins
Squatina dumeril|カリブカスザメ|Atlantic angelshark|angel|freckle|1.15|18 230 52|sea-gulf sea-stream|100 62 27|はばの広いむなびれと小さな点|wide side fins with speckled skin`);
register('エイ',ray,`
Mobula alfredi|ナンヨウマンタ|Reef manta ray|manta|patch|3.5|1 95 10|maldives okinawa gbr fiji hawaii seychelles red|26 20 64|顔の横のくるんとしたひれ|two curled fins by the mouth
Myliobatis aquila|-|Common eagle ray|eagle|slate|.92|3 115 18|med goree|30 22 97|とがったつばさと出っぱった頭|pointed wings and prominent head
Myliobatis tenuicaudatus|-|Australian bull ray|eagle|copper|1.18|2 92 13|nz habitat_little|33 18 88|まるい頭と長いひれ|rounded forehead and long wings
Myliobatis californica|-|Bat ray|eagle|coal|1.13|1 85 9|habitat_octopus monterey|29 29 106|コウモリのようなつばさ|long swept bat-like wings
Bathytoshia brevicaudata|-|Short-tail stingray|disc|slate|1.61|5 140 21|nz cape|44 11 54|丸みのあるひしがたとみじかい尾|rounded disc with a short tail
Bathytoshia centroura|-|Roughtail stingray|disc|thorn|1.1|5 150 33|sea-stream sea-bank|40 16 105|尾のふもとのでこぼこ|rough bumps along the tail base
Hypanus sabinus|-|Atlantic stingray|disc|gold|.32|1 29 6|sea-gulf|47 7 105|先のとがった小さな体|small pointed disc
Pteroplatytrygon violacea|-|Pelagic stingray|disc|violet|.61|2 170 25|azores kumano med hawaii|36 19 127|むらさき色の広いひれ|wide violet fins
Taeniurops meyeni|マダラエイ|Blotched fantail ray|round|saddles|1.37|1 75 15|okinawa maldives gbr red|45 8 77|せなかの大きなまだら|large brown blotches on a round back
Gymnura altavela|-|Spiny butterfly ray|butterfly|rust|1.56|2 75 25|med goree|23 7 34|大きく広がったひれと小さな尾|broad wings with a tiny tail
Gymnura micrura|-|Smooth butterfly ray|butterfly|sand|.8|2 52 15|sea-gulf|26 5 29|よこ長のうすい体|very wide and thin disc
Narcine bancroftii|-|Lesser electric ray|electric|rings|.42|1 40 6|carib sea-gulf|44 9 62|丸い体にくっきりした丸もよう|round body covered in rings
Tetronarce californica|-|Pacific electric ray|electric|dot|1|3 170 13|habitat_octopus monterey|48 11 70|大きな尾びれと黒い点|strong tail fin and dark freckles
Torpedo marmorata|-|Marbled electric ray|electric|lace|.53|5 150 20|med|48 6 60|石のようなまだら|marble-like patches
Urobatis halleri|-|Round stingray|round|rust|.24|1 48 10|habitat_octopus monterey|49 8 54|おさらのような体とみじかい尾|saucer-shaped disc with a short tail
Urobatis jamaicensis|-|Yellow stingray|round|lace|.28|1 27 8|carib|48 6 51|きいろいあみ目と小さな尾びれ|yellow net pattern and little tail fin
Pristis pectinata|-|Smalltooth sawfish|saw|sand|3.2|1 22 6|sea-gulf|97 96 22|のこぎりのような長いはな|long saw-shaped snout
Pristis zijsron|-|Green sawfish|saw|olive|4.5|1 34 8|gbr|90 88 21|せなかの緑がかった色と長いはな|greenish back and an extra-long saw`);
register('ウミガメ',turtle,`
Natator depressus|ヒラタウミガメ|Flatback turtle|flat|olive|.92|1 42 7|gbr|34 11 48|ひらたいこうらのそりかえったふち|raised rim on a flattened shell
Lepidochelys kempii|ケンプヒメウミガメ|Kemp's ridley turtle|ridley|slate|.63|1 46 8|sea-gulf|31 15 44|はばが広くて丸いこうら|wide and nearly round shell`);
register('クジラ',whale,`
Eubalaena australis|ミナミセミクジラ|Southern right whale|right|coal|14|1 160 12|cape nz falkland habitat_king|132 0 17|上へまがった口と頭のでこぼこ|upturned mouth and rough head patches
Eubalaena glacialis|タイセイヨウセミクジラ|North Atlantic right whale|right|chin|14.5|1 180 15|sea-fundy sea-bank|137 0 16|せびれのない丸いせなか|rounded back without a dorsal fin
Eubalaena japonica|セミクジラ|North Pacific right whale|right|patch|15|2 155 17|sea-japan|143 0 18|大きな頭の白っぽいでこぼこ|pale raised patches on the head
Eschrichtius robustus|コククジラ|Gray whale|gray|mottle|13|1 100 12|monterey chukchi beaufort|112 0 15|尾の近くにならぶ小さな山|line of small humps towards the tail
Balaenoptera acutorostrata|ミンククジラ|Common minke whale|rorqual|armband|8|2 165 14|iceland barents sea-bank kumano med sea-japan|95 65 14|むなびれをよこぎる白いおび|white band across the flipper
Balaenoptera bonaerensis|クロミンククジラ|Antarctic minke whale|rorqual|shadow|8.8|2 170 15|ross antarctic weddell bell davis|97 64 15|すっととがった頭と黒いむなびれ|pointed head and dark flippers
Balaenoptera borealis|イワシクジラ|Sei whale|rorqual|coal|14.5|2 220 20|azores iceland sea-bank kumano cape falkland|90 79 14|すらりとした体と高いせびれ|long body and tall swept dorsal fin
Balaenoptera edeni|ニタリクジラ|Bryde's whale|rorqual|ridge|12|2 180 24|kumano hawaii sri cape|97 73 15|はなからつづく三本のすじ|three raised lines along the snout
Balaenoptera physalus|ナガスクジラ|Fin whale|rorqual|jaw|20|2 285 28|iceland azores med sea-bank monterey peru nz drake|89 59 13|右のあごの白いところ|white patch on the right lower jaw
Kogia breviceps|コマッコウ|Pygmy sperm whale|kogia|gill|3.1|2 440 65|kumano hawaii carib azores|123 46 13|四角い頭と目のうしろのしるし|blocky head and crescent behind the eye
Kogia sima|オガワコマッコウ|Dwarf sperm whale|kogia|gill|2.3|1 460 50|hawaii habitat_squid carib sri|122 81 14|小さな体と目立つせびれ|small body with a conspicuous dorsal fin
Berardius bairdii|ツチクジラ|Baird's beaked whale|beaked|slate|10.3|2 1000 320|sea-japan kumano monterey|94 50 11|長くのびた口と小さなせびれ|long beak and small rear dorsal fin
Berardius arnuxii|ミナミツチクジラ|Arnoux's beaked whale|beaked|mottle|8.7|2 850 110|antarctic drake nz|99 54 12|丸いおでことのびた口|rounded forehead and protruding beak
Hyperoodon ampullatus|キタトックリクジラ|Northern bottlenose whale|bottle|pale|8|2 980 180|iceland azores baffin|122 70 12|白っぽくふくらんだおでこ|bulging pale forehead
Hyperoodon planifrons|ミナミトックリクジラ|Southern bottlenose whale|bottle|slate|7.3|1 990 170|drake habitat_king nz|115 68 13|みじかい口とふくらんだ頭|short beak and domed head
Ziphius cavirostris|アカボウクジラ|Cuvier's beaked whale|bottle|pale|6.2|2 1200 225|habitat_squid med hawaii azores galapagos|105 60 12|白っぽい顔とみじかい口|pale face and short beak
Mesoplodon densirostris|コブハクジラ|Blainville's beaked whale|beaked|bump|4.6|5 900 215|hawaii habitat_squid azores|103 61 13|まがった下あごと小さなむなびれ|arched lower jaw and short flippers
Mesoplodon grayi|ミナミオウギハクジラ|Gray's beaked whale|beaked|lightnose|5.1|4 655 190|nz habitat_fiordland|92 62 14|ほっそりした明るい色の口|slender pale beak
Mesoplodon ginkgodens|イチョウハクジラ|Ginkgo-toothed beaked whale|beaked|shadow|4.9|2 780 180|kumano habitat_squid|109 58 12|ふっくらした体とほそい口|full body and narrow beak`);
register('イルカ',whale,`
Stenella attenuata|マダライルカ|Pantropical spotted dolphin|dolphin|spots|2|1 115 9|hawaii okinawa carib sri galapagos|88 101 15|長い口と体の水玉|long beak and speckled sides
Stenella frontalis|タイセイヨウマダライルカ|Atlantic spotted dolphin|dolphin|spots|2.15|1 102 11|azores bermuda carib|103 98 17|おとなの体のこまかな水玉|fine spots on this adult
Stenella coeruleoalba|スジイルカ|Striped dolphin|dolphin|stripe|2.25|1 210 18|kumano med azores hawaii monterey|98 117 16|目からうしろへのびる線|narrow stripe running back from the eye
Stenella clymene|クライメンイルカ|Clymene dolphin|dolphin|mask|1.81|1 148 16|carib sea-gulf brazil|92 93 14|目のまわりの黒いおび|dark marking around the eye
Steno bredanensis|シワハイルカ|Rough-toothed dolphin|slope|pale|2.4|1 125 19|hawaii okinawa azores carib sri|98 119 19|おでこから口までつづくななめの線|smooth slope from forehead to beak
Tursiops aduncus|ミナミハンドウイルカ|Indo-Pacific bottlenose dolphin|dolphin|belly|2.45|1 95 10|okinawa gbr red seychelles|108 102 17|長めの口とおなかの点|longish beak and spotted belly
Lagenodelphis hosei|サラワクイルカ|Fraser's dolphin|snub|stripe|2.4|1 380 28|hawaii habitat_squid sri|112 79 13|小さなひれと太いおび|short flippers and broad stripe
Lagenorhynchus albirostris|ハナジロカマイルカ|White-beaked dolphin|snub|lightnose|2.65|1 120 16|iceland barents|123 128 18|白い口と大きくそったせびれ|pale beak and large curved fin
Leucopleurus acutus|タイセイヨウカマイルカ|Atlantic white-sided dolphin|snub|goldbar|2.5|1 105 11|sea-bank sea-fundy iceland|112 120 16|わきの白ときいろのもよう|white and yellow patches on the sides
Lissodelphis borealis|セミイルカ|Northern right whale dolphin|snub|coal|2.45|1 125 18|monterey sea-japan|73 0 12|せびれのないほそい体|thin dark body without a dorsal fin
Lissodelphis peronii|シロハラセミイルカ|Southern right whale dolphin|snub|split|2.23|1 126 15|nz peru habitat_fiordland|79 0 13|まっ白なおなかとなめらかなせなか|white lower half and finless back
Globicephala macrorhynchus|コビレゴンドウ|Short-finned pilot whale|pilot|coal|4.8|1 590 28|kumano hawaii sri carib azores|125 100 17|丸い頭と前のほうにあるせびれ|bulbous head and forward dorsal fin
Globicephala melas|ヒレナガゴンドウ|Long-finned pilot whale|pilot|chin|5.6|1 550 41|iceland nz med falkland|120 91 23|長いむなびれと丸いおでこ|long flippers and round forehead
Pseudorca crassidens|オキゴンドウ|False killer whale|melon|coal|4.7|1 440 32|hawaii habitat_squid azores maldives|91 115 16|黒い体と丸いはな|black body and rounded nose
Peponocephala electra|カズハゴンドウ|Melon-headed whale|melon|mask|2.54|1 335 23|hawaii habitat_squid maldives|101 126 18|口の先がとび出ていない頭|rounded outline with almost no beak
Feresa attenuata|ユメゴンドウ|Pygmy killer whale|melon|chin|2.25|1 225 17|hawaii sri|112 115 16|丸いむなびれと白いあご|rounded flippers and pale chin
Cephalorhynchus commersonii|イロワケイルカ|Commerson's dolphin|roundfin|panda|1.42|1 75 12|falkland habitat_macaroni|109 90 17|白い体と黒い頭|white body with a black head
Cephalorhynchus hectori|セッパリイルカ|Hector's dolphin|roundfin|mask|1.34|1 70 8|habitat_little nz|102 81 15|丸いせびれと黒い顔|rounded dorsal fin and dark face
Cephalorhynchus heavisidii|コシャチイルカ|Heaviside's dolphin|roundfin|patch|1.6|1 74 12|benguela cape|110 93 14|せなかの黒いもようと小さな頭|dark saddle over a compact body
Cephalorhynchus cruciger|ダンダラカマイルカ|Hourglass dolphin|snub|hourglass|1.67|1 155 14|drake habitat_king antarctic|98 127 18|すなどけいのような白いもよう|white hourglass markings
Cephalorhynchus australis|ミナミカマイルカ|Peale's dolphin|snub|side|1.98|1 85 15|falkland habitat_magellan|106 121 16|尾に向かってのびる白いもよう|bright streak leading towards the tail
Sotalia fluviatilis|コビトイルカ|Tucuxi|dolphin|pale|1.47|1 24 4|amazon|95 85 14|小さな体とほそい口|small body and fine beak
Sousa chinensis|シナウスイロイルカ|Indo-Pacific humpback dolphin|dolphin|pink|2.45|1 36 9|sea-shelf|111 75 17|うすいピンク色と長い口|pinkish adult skin and long beak
Neophocaena asiaeorientalis|スナメリ|Narrow-ridged finless porpoise|porpoise|silver|1.62|1 65 7|uraga sea-shelf|116 0 17|せびれのかわりのほそいすじ|low ridge instead of a dorsal fin
Phocoena phocoena|ネズミイルカ|Harbour porpoise|porpoise|shadow|1.53|1 111 9|sea-fundy iceland sea-bank monterey|124 86 15|小さくて三角のせびれ|small triangular dorsal fin
Phocoenoides dalli|イシイルカ|Dall's porpoise|porpoise|side|1.94|1 164 12|monterey sea-japan|135 94 16|がっしりした体と横の白いもよう|broad white flank patch on a stout body`);
register('アザラシ',pinniped,`
Odobenus rosmarus|セイウチ|Walrus|walrus|copper|3.2|1 105 16|chukchi laptev barents baffin|150 25 21|長いきばとたくさんのひげ|twin tusks and thick whiskers
Mirounga angustirostris|キタゾウアザラシ|Northern elephant seal|trunk|sand|4.1|1 680 65|monterey sea-axial|142 21 15|おすの長くたれたはな|drooping nose on this male
Mirounga leonina|ミナミゾウアザラシ|Southern elephant seal|trunk|copper|5.2|1 790 75|habitat_king habitat_royal falkland antarctic|156 17 18|大きな体とふくらんだはな|huge body and swollen nose
Hydrurga leptonyx|ヒョウアザラシ|Leopard seal|seal|belly|3|1 135 15|antarctic ross weddell habitat_king|91 18 21|長い首とおなかの黒い点|long neck and spotted belly
Lobodon carcinophaga|カニクイアザラシ|Crabeater seal|seal|pale|2.32|1 170 14|weddell ross antarctic bell davis|100 16 16|白っぽい体ととがったはな|pale body and projecting snout
Ommatophoca rossii|ロスアザラシ|Ross seal|seal|bigeye|2.09|1 180 13|ross weddell amundsen|116 12 15|大きな目と小さな口|large eyes and small muzzle
Phoca vitulina|ゼニガタアザラシ|Harbour seal|seal|mottle|1.64|1 95 9|monterey sea-bank sea-fundy iceland|113 11 14|丸い顔とこまかなまだら|rounded face with mottled coat
Phoca largha|ゴマフアザラシ|Spotted seal|seal|dot|1.72|1 123 12|chukchi beaufort|106 13 16|白っぽい体の黒い水玉|dark spots on light fur
Histriophoca fasciata|クラカケアザラシ|Ribbon seal|seal|ribbon|1.65|1 180 12|chukchi|101 14 15|体をまく白いリボン|white ribbons around the body
Cystophora cristata|ズキンアザラシ|Hooded seal|hood|spots|2.37|1 380 27|baffin iceland|125 16 17|はなの上のふくらみ|bulging hood above the male's nose
Halichoerus grypus|ハイイロアザラシ|Grey seal|seal|rust|2.18|1 150 11|iceland sea-bank sea-fundy|118 19 16|長い顔とまだらの毛|long muzzle and mottled coat
Monachus monachus|チチュウカイモンクアザラシ|Mediterranean monk seal|seal|chin|2.46|1 145 13|med|112 13 16|丸い頭と白っぽいおなか|broad head and pale belly
Neomonachus schauinslandi|ハワイモンクアザラシ|Hawaiian monk seal|seal|slate|2.15|1 220 14|hawaii|105 14 15|みじかいはなと灰色のせなか|short muzzle and grey back
Zalophus californianus|カリフォルニアアシカ|California sea lion|lion|copper|2.15|1 160 11|monterey habitat_octopus|109 16 29|小さな耳と長い前あし|little outer ears and long foreflippers
Zalophus wollebaeki|ガラパゴスアシカ|Galapagos sea lion|lion|sand|1.8|1 132 12|galapagos habitat_hammerhead|104 14 27|先の細い顔と黒い前あし|tapered face and dark foreflippers
Eumetopias jubatus|トド|Steller sea lion|lion|gold|2.9|1 212 27|sea-axial monterey sea-japan|132 19 30|太い首と明るい茶色の体|powerful neck with golden fur
Otaria byronia|オタリア|South American sea lion|lion|copper|2.45|1 155 20|peru falkland|138 14 28|太い首と丸くて大きな頭|thick neck and broad rounded head
Phocarctos hookeri|ニュージーランドアシカ|New Zealand sea lion|lion|coal|2.2|1 245 23|nz habitat_erect|125 15 31|大きな前あしとこい色の毛|dark fur and big foreflippers
Callorhinus ursinus|キタオットセイ|Northern fur seal|fur|coal|1.64|1 156 13|sea-japan monterey sea-axial|105 12 26|小さな頭と長い後ろあし|small head and long hind flippers
Arctocephalus forsteri|ニュージーランドオットセイ|New Zealand fur seal|fur|sand|1.78|1 180 14|nz habitat_little habitat_fiordland|103 20 25|細長いはなと長いひげ|narrow muzzle and long whiskers
Arctocephalus galapagoensis|ガラパゴスオットセイ|Galapagos fur seal|fur|bigeye|1.28|1 86 15|galapagos|101 12 23|大きな目とみじかいはな|large eyes and short muzzle
Arctocephalus gazella|ナンキョクオットセイ|Antarctic fur seal|fur|slate|1.63|1 158 12|habitat_king habitat_macaroni antarctic|111 14 24|太い首と小さな耳|full neck and small ears
Arctocephalus pusillus|ミナミアフリカオットセイ|Cape fur seal|fur|rust|1.95|1 164 20|cape benguela|121 17 26|大きくてうすい前あしと茶色の毛|broad flat foreflippers and brown fur`);
function paint(k){
 const dark=palette[k]||0x536878;
 return (x,y,z,a,t)=>{
  const u=sin(a),P=sin(69*x+2*cos(22*z)),d=honey(x*18,a*3.86+.15*P);
  let c=mix(dark,pale,sat(.4-u*.58)*.67);
  switch(k){
   case 'dot':case 'spots':case 'belly':case 'freckle':case 'whitedot':case 'rust':
    if((!['belly','freckle'].includes(k)||u<-.18)&&d<(k==='rust'?.22:.159)+.062*P)c=mix(c,k==='whitedot'||(k==='spots'&&u>.1)?pale:ink,.83);break;
   case 'saddles':case 'bars':if(sin(38*x+1.45*sin(a*2))>-.1)c=mix(c,ink,.67);break;
   case 'rings':case 'lace':if(abs(d-.36)<.075)c=mix(c,pale,.77);break;
   case 'lines':if(cos(a*11+1.5*x)>.35)c=ink;break;
   case 'collar':if(abs(x-.246)<.045&&u<.2)c=ink;break;
   case 'blacknose':if(x>.457)c=ink;break;
   case 'panda':if(x<.25&&x>-.24)c=pale;break;
   case 'ribbon':if(abs(x-.22)<.039||abs(x+.20)<.042||abs(Math.hypot((x-.058)*7,u+.17)-.59)<.17)c=pale;break;
   case 'mask':if(abs(u-.14)<.23&&x>.21)c=ink;break;
   case 'stripe':if(abs(u-.23*x-.20*sin(x*8))<.15)c=ink;break;
   case 'jaw':if(x>.22&&z>0&&u<-.09)c=pale;break;
   case 'hourglass':if(abs(u-.1)<abs(x)*2.4&&x<.32)c=pale;break;
   case 'goldbar':case 'side':if(u<.13&&u>-.58&&x<.12&&x>-.33)c=k==='goldbar'&&x<-.14?0xe4ae5b:pale;break;
   case 'lightnose':if(x>.393)c=pale;break;
   case 'patch':if(u>.4&&x<.14&&x>-.18)c=ink;break;
   case 'mottle':c=mix(c,pale,.32*P*sin(a*7+x*14)+.21);break;
   case 'split':if(u<0||x>.335)c=pale;break;
   case 'chin':if(u<-.58)c=pale;break;
  }
  return c;
 };
}
function stroke(mesh,axis,rate,amp){
 const wave=flex(mesh,axis,(x,y,z)=>[amp*sat((.17-x)/.67)**2,5*x+.41*y-.3*z],rate);
 return t=>{wave(t);mesh.rotation.z=.015*sin(rate*t*.4);mesh.rotation.x=.035*sin(.6*rate*t)};
}
function shark(g,f,k,mass,high,span,L,latin){
 const h=new Skin(),c=palette[k]||0x546977;
 const flat=['carpet','angel','saw'].includes(f),tiny=['cat','bamboo','nurse','horn'].includes(f),
 hammer=f==='hammer'||f==='bonnet',six=f==='six'||f==='seven',long=f==='thresher',mako=f==='mako',
 rear=flat||tiny||six||f==='sleeper',stub=['blunt','wide','nurse','six','sleeper','horn'].includes(f)||flat,
 r=mass*.00072*(flat?.57:1),w=mass*.00064*(flat?1.56:1),ay=high*.001,reach=span*.01;
 const sh=long?.64:f==='saw'?.74:1, dx=long?.18:f==='saw'?-.12:0;
 const fin=(x,y,z,a,t)=>k==='trim'||k==='edgetail'&&x<-.34?(t>.86||abs(cos(a))>.89)?k==='trim'?pale:ink:c:k==='whitecap'&&t>.72?pale:(k==='blacktip'||k==='shadow')&&t>.7?ink:mix(c,pale,.18*t);
 h.loft([[-.36,0,0],[-.305,.018,.014],[-.16,r*.52,w*.59],[.08,r,w],[.234,r,w*1.02],[.345,r*.88,w*.92],[.424,r*(stub?.71:.5),w*(stub?.83:.58)],[.474,r*(stub?.46:.18),w*(stub?.56:.26),.007],[.5,0,0,.012]],paint(k),0,56,12);
 if(!six){
  const X=rear?-.066:f==='twin'?-.005:.055;
  dorsal(h,[[r*.54,.081,.018,X],[r+.028,.051,.012,X-.015],[r+.73*ay,.028,.008,X-.036],[r+ay,0,0,X-(hammer?.093:.071)]],fin,20,6);
 }
 const y2=six?.094:f==='twin'||rear?.029+ay*.86:.054;
 dorsal(h,[[r*.21,.041,.012,-.215],[y2*.76,.031,.008,-.232],[y2,0,0,-.269]],fin,18,6);
 for(const s of [-1,1]){
  const len=long&&s>0?.39:mako?.16:s>0?.14:rear?.045:.094;
  const end=long&&s>0?-1.03:mako?-.47:s>0?-.51:-.409;
  dorsal(h,[[.002*s,.046,.014,-.345],[.32*len*s,.038,.01,-.37+(end+.47)*.23],[.76*len*s,.02,.005,end+.048],[len*s,0,0,end]],fin,20,6);
  const width=flat?.106:f==='paddle'||tiny?.074:.055;
  wing(h,s,[[.024,width,.019,.17,-r*.44],[reach*.57,width,.013,.105,-r*.62],[reach*.87,width*(f==='paddle'?.82:.54),.008,.043,-r*.8],[reach,0,0,flat?.008:-.062,-r*.9]],fin,20,6);
  wing(h,s,[[.012,.033,.012,-.128,-r*.41],[flat?.126:.08,.022,.007,-.156,-r*.54],[flat?.15:.093,0,0,-.188,-r*.62]],c);
  if(f!=='saw')for(let j=0;j<(six?f==='six'?6:7:5);j++){
   const x=.185+j*.015;
   h.tube([[x,r*.41,w*.92*s],[x-.006,0,w*1.023*s],[x,-.39*r,w*.947*s]],.0026,ink,5,7,.41);
  }
  h.tube([[.367,-r*.33,.8*w*s],[.419,-r*.41,.62*w*s],[.484,-r*.117,.23*w*s],[.49,-r*.113,0]],.0025,ink,5,11,.55);
  if(tiny||f==='carpet'){
   const n=f==='carpet'?k==='lace'?15:9:1;
   for(let j=0;j<n;j++){
    const u=j/n,x=.464-.112*u,z=w*(.55+.35*u)*s;
    h.tube([[x,-.009,z],[x+.014,-.02,z*1.2],[x+.027,-.041-.01*cos(j),z*1.31]],.005,c);
   }
  }
  if(f==='horn')h.ell(.371,r*.67,s*w*.61,.06,.024,.013,c);
  if(k==='epaulette'){h.ell(.16,.015,s*w,.048,.045,.005,pale);h.ell(.16,.015,s*(w+.005),.035,.033,.005,ink)}
  if(f==='saw'){
   const count=k==='olive'?29:24;
   for(let j=0;j<count;j++){
    const x=.51+j*(.32/count);
    wing(h,s,[[.014,.004,.004,x,.007],[.042,0,0,x+.004,.007]],pale,6,2);
   }
  }
 }
 if(hammer){
  const z=f==='bonnet'?.105:.192;
  for(const s of [-1,1])wing(h,s,[[0,.056,.032,.433],[.44*z,.042,.031,.434],[.88*z,.048,.023,f==='bonnet'?.396:.422],[z,0,0,.415]],c,22,6);
  h.eyes(.426,.006,z-.009,.012);
 }else h.eyes(.384,(flat?.64:.23)*r,w*(flat?.65:.78),k==='bigeye'?.026:f==='sleeper'?.008:.013);
 if(k==='thorn')for(let i=0;i<16;i++)h.ell(.26-i*.016,r,.01*sin(i*14),.005,.006,.005,pale,8);
 if(f==='saw')h.loft([[.395,.016,.037,.008],[.48,.013,.024,.008],[.821,.009,.016,.008],[.85,0,0,.008]],c);
 const mesh=h.mesh(g);
 mesh.scale.setScalar(sh);mesh.position.x=dx;
 return stroke(mesh,2,f==='sleeper'?1.16:mako?3.65:2.13+1.05/L,long?.106:.149);
}
function ray(g,f,k,chord,sweep,tail,L,latin){
 const h=new Skin(),b=chord/100,r=sweep/100,l=tail/100,disc=f==='round'||f==='electric',point=f==='manta'||f==='eagle',c=palette[k]||0x405465;
 const mark=paint(k);
 for(const s of [-1,1]){
  const taper=disc?.48:point?1.44:.94;
  h.patch(low()?18:64,low()?14:50,(t,a)=>{
    const u=sqrt(max(0,1-t*t))**(taper*2);
    return [cos(a)*b*u-r*t*t,sin(a)*(.024*u+.049*u**7),s*t*.5];
  },(x,y,z,a,t)=>y<0&&k!=='violet'?0xeadfcf:k==='patch'&&x>.02&&abs(z)>.055&&abs(z)<.18?pale:mark(x,y,z,a+t*3,t),s>0);
  if(f==='manta')h.tube([[b*.67,.01,s*.064],[b+.05,.006,s*.069],[b+.108,.056,s*.065]],.027,c,16,15,.63);
  if(point)h.ell(b-.03,.025,.04*s,.095,.048,.056,c);
 }
 const start=-b*.58, end=start-l, thick=f==='electric'||f==='round';
 h.loft([[end,0,0],[end+.026,.006,.005],[end+l*.52,thick?.031:.009,thick?.039:.008],[start,.044,.055]],c);
 if(thick)dorsal(h,[[-.043,0,0,end],[-.01,.04,.004,end+.028],[.041,.028,.005,end+.036],[.071,0,0,end+.004]],c);
 if(f==='electric')for(const x of [end+.15,end+.24])dorsal(h,[[.02,.036,.009,x],[.073,0,0,x-.04]],c);
 if(k==='thorn')for(let i=0;i<8;i++)h.ell(start-.08-.034*i,.032,0,.011,.015,.009,pale);
 h.eyes(point?b:b*.62,point?.044:.061,point?.086:.055,.017);
 const mesh=h.mesh(g),wave=flex(mesh,1,(x,y,z)=>[(point?.215:.071)*sat(abs(z)*2)**1.77,point?abs(z)*3:x*9],point?2.33:4.1);
 const swish=flex(mesh,2,(x,y,z)=>[.076*sat((-x-b)/l)**2,x*4],1.82);
 return t=>{wave(t);swish(t);mesh.rotation.x=.05*sin(1.31*t)};
}
function whale(g,f,k,mass,high,span,L,latin){
 const h=new Skin(),r=.00081*mass,w=.89*r,d=.00086*high,z=.01*span,c=palette[k]||0x45596c;
 const large=['rorqual','right','gray'].includes(f),beak=['beaked','dolphin','slope','snub','bottle'].includes(f),round=f==='pilot'||f==='roundfin';
 const rr=large?.16:.12,ex=large?.257:.336;
 const shape=[[-.461,0,0],[-.4,.021,.017],[-.296,.032,.024],[-.154,.63*r,.56*w],[.04,r,w],[.181,r,w],[.268,r*.86,w*.9]];
 if(large)shape.push([.401,r*.59,w*.68,.006],[.483,r*.24,w*.32,f==='right'?.05:0],[.502,0,0,f==='right'?.05:0]);
 else if(beak)shape.push([.354,r*.68,w*.76],[.396,r*(f==='slope'?.37:.51),w*.49],[.415,0,0,-.01]);
 else shape.push([.372,r*.87,w*.82,.005],[.448,r*.6,w*.55,.005],[.471,0,0]);
 h.loft(shape,paint(k),0,64,12);
 if(beak){
  const end=f==='beaked'?.521:f==='snub'?.443:f==='bottle'?.458:.501;
  h.loft([[.324,.04,.05,-.023],[.404,.024,.037,-.025],[end-.02,.017,.023,-.026],[end,0,0,-.026]],k==='lightnose'||k==='pale'?pale:c);
  for(const s of [-1,1])h.tube([[.36,-.033,w*.62*s],[.407,-.028,.035*s],[end-.019,-.026,.021*s],[end,-.023,0]],.0024,ink);
  if(k==='bump')h.ell(.429,-.046,0,.025,.016,.035,c);
 }else for(const s of [-1,1])h.tube([[ex,-.027,w*.84*s],[.386,-.023,w*.66*s],[.446,-.009,w*.41*s],[large?.494:.462,f==='right'?.04:-.01,0]],.0029,ink);
 const x=f==='pilot'?.096:large||f==='beaked'||f==='bottle'?-.203:f==='kogia'?-.127:-.027;
 const off=r*(x<-.16?.46:.79);
 if(high)dorsal(h,[[off,round?.093:.063,.019,x],[off+d*.66,round?.055:.039,.011,x-.013],[off+d*.99,round?.027:.009,.007,x-(f==='porpoise'?.003:.051)],[off+d*1.08,0,0,x-(round?.042:.064)]],c,24,6);
 if(f==='gray')for(let i=0;i<8;i++)h.ell(-.156-.027*i,r*(.62-.051*i),0,.024,.014,.013,c);
 if(f==='right')for(let i=0;i<8;i++)h.ell(.457+.011*cos(7*i),.073+.009*sin(i),.027*sin(i*2),.013,.012,.013,0xbcb1a1);
 if(f==='porpoise'&&!high)h.ell(0,r*.925,0,.12,.012,.008,c);
 if(f==='rorqual'){
  for(const s of (k==='ridge'?[-1,0,1]:[0]))h.tube([[.26,r*.85,s*.026],[.402,r*.59,s*.018],[.482,r*.23,s*.006]],.004,c);
  for(let i=-4;i<=4;i++)h.tube([[.066,-r*(.97-.012*i*i),i*.011],[.26,-r*(.88-.01*i*i),i*.01],[.419,-r*(.45-.006*i*i),i*.007]],.0019,0x8696a0);
 }
 h.eyes(ex,-.004,w*(large?.911:beak?.777:.869),large?.006:.01,0x8c8873);
 for(const s of [-1,1]){
  if(k==='gill')h.tube([[.251,.034,.87*w*s],[.233,0,.96*w*s],[.22,-.029,.9*w*s]],.006,pale);
  wing(h,s,[[.04,.047,.016,.181,-.45*r],[z*.68,.04,.009,.144,-.82*r],[z*.89,.024,.007,.072,-1.12*r],[z,0,0,.021,-1.34*r]],(x,y,z,a,t)=>k==='armband'&&t>.38&&t<.72?pale:c,24,10);
  wing(h,s,[[0,.027,.017,-.418],[rr*.34,.051,.013,-.425],[rr*.75,.033,.008,-.451],[rr,0,0,-.501]],c,20,6);
 }
 return stroke(h.mesh(g),1,.88+3.35/sqrt(L),large?.098:.147);
}
function pinniped(g,f,k,mass,nose,span,L){
 const h=new Skin(),r=mass*.001,c=palette[k]||0x786c62,b=f==='lion'||f==='fur',wx=f==='walrus',ww=wx?.065:.032;
 const sx=.348+nose*.005,sy=b?.068:.038,z=.01*span;
 h.loft([[-.345,0,0],[-.312,.048,.04],[-.219,r*.69,r*.74],[-.03,r,r],[.117,r,r*.94],[.239,r*(b?.81:.67),r*.67,.013],[.305,.074,.072,sy-.01],[.37,.071,.068,sy],[sx+.02,0,0,sy-.021]],paint(k),0,62,14);
 h.eyes(.367,sy+.016,.064,k==='bigeye'?.022:.016,0x685749);
 for(const s of [-1,1]){
  h.ell(sx-.018,sy-.023,s*ww*.56,.055,.036,ww,wx?0xb6956e:0xc0ae90);
  h.ell(sx+.03,sy-.012,s*.009,.009,.006,.007,ink);
  if(b)h.ell(.295,sy+.017,s*.071,.016,.019,.011,c);
  if(wx)h.tube([[sx+.013,sy-.035,.039*s],[sx+.023,-.067,.042*s],[sx-.014,-.174,.049*s]],.014,pale,10,20,.24);
  for(let i=0;i<(low()?3:wx?14:7);i++)h.tube([[sx+.017,sy-.022-.003*i,s*.034],[sx+.039,sy-.022-.005*i,s*.064],[sx+.043,sy-.014-.008*i,s*.109]],.0016,pale,5,8,.2);
  wing(h,s,[[.062,.046,.026,.125,-.048],[z*.73,.041,.015,.055,-.109],[z*.92,.036,.01,-.036,-.127],[z,0,0,-.078,-.135]],mix(c,ink,.5),20,6);
  for(let j=-2;j<=2;j++){
   const x=-.466-.011*abs(j)-(f==='fur'?.023:0);
   h.loft([[x,0,0,.029*j,.095*s],[x+.021,.019,.009,.027*j,.095*s],[-.363,.014,.014,.016*j,.051*s],[-.298,.012,.01,.011*j,.023*s]],c,0,10,4);
  }
 }
 if(f==='trunk')h.tube([[.355,sy+.034,0],[sx+.015,sy+.019,0],[sx+.068,sy-.065,0]],.042,c,16,18,.72);
 if(f==='hood')h.ell(sx-.021,sy+.032,0,.054,.059,.05,ink);
 const mesh=h.mesh(g),wave=stroke(mesh,2,b?1.78:2.36,b?.06:.13);
 const flap=flex(mesh,1,(x,y,z)=>[b?.105*sat((abs(z)-.12)/(span*.01-.12)):0,z*.21],2.41);
 return t=>{wave(t);flap(t);mesh.rotation.x=.2*sin(t*.88)};
}
function turtle(g,f,k,chord,height,span){
 const h=new Skin(),r=chord*.01,y=height*.01,z=span*.01,flat=f==='flat',c=flat?0x7c825f:0x657673;
 h.ell(-.056,0,0,.353,y,r,(x,v,u,a)=>v<0?0xe2cd9a:abs(v)<.017?pale:honey(5.5*x,5.1*u)<.42?c:0x414f43,72,46);
 if(flat)for(const s of [-1,1])h.tube([[-.381,.008,s*.124],[-.205,.018,.309*s],[-.066,.028,.337*s],[.17,.021,.261*s],[.261,.008,.149*s]],.013,0xcdb881);
 h.ell(.332,-.005,0,.147,.061,.071,c);h.ell(.419,-.01,0,.088,.067,.078,c);
 h.eyes(.448,.007,.07,.018);h.ell(.482,-.04,0,.03,.019,.052,pale);
 for(const s of [-1,1]){
  wing(h,s,[[.123,.066,.031,.184,-.034],[.289,.083,.019,.161,-.051],[.393,.046,.014,.084,-.081],[z,0,0,-.028,-.119]],(x,y,z)=>honey(x*19,z*19)<.37?c:0xbbad81,28,14);
  wing(h,s,[[.133,.052,.018,-.294,-.031],[.25,.06,.016,-.36,-.047],[.289,0,0,-.403,-.069]],c);
 }
 return flex(h.mesh(g),1,(x,y,u)=>[x>-.12?.126*sat((abs(u)-.25)/.23):.0,u*.02+x],2.34);
}
});
