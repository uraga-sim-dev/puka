// Compact bodies authored for Puka. Heights and markings describe the art, not diagnoses.
(window.PukaLifePacks??=[]).push(({add,Skin,mix,wing,dorsal,low,honey,flex,tau})=>{
const sites={K:'kumano',A:'habitat_lantern',F:'habitat_frilled',J:'sea-japan',S:'habitat_oarfish',T:'tonga',M:'mariana',H:'hawaii',P:'habitat_angler',N:'monterey',X:'sea-axial',G:'galapagos',L:'peru',Y:'habitat_fiordland',B:'sargasso',C:'carib',Z:'azores',D:'southridge',Q:'brazil',W:'sea-gulf',V:'sea-stream',I:'iceland',O:'baffin',E:'weddell',d:'drake',j:'java',s:'sri',n:'nz',a:'antarctic',f:'habitat_goblin',g:'sea-sagami',x:'ascension',o:'habitat_squid'};
const paint={
 silver:[0x273544,0xeffafa,0x60839d],coal:[0x211f32,0x535767,0x313d50],blue:[0x1b365d,0x8fbdde,0x4478aa],bronze:[0x553d3b,0xb98764,0x634538],violet:[0x382345,0x976988,0x513957],black:[0x131529,0x383e5a,0x252338],
 pink:[0xde817f,0xfffcf3,0xf4b5a1],white:[0xd5d2d0,0xffeee3,0xc1c2d4],red:[0x983743,0xe69772,0xc74b43],ruby:[0xb62847,0xffc7a5,0xe74348],rust:[0x7e372c,0xcd7b54,0x9f644a],earth:[0x644a41,0xb69981,0x755e4c],grey:[0x394655,0xa4afb5,0x51656c],ink:[0x182333,0x525581,0x23334a]};
const traits={
 fang:['頭が 大きくて、ごつごつした 形だよ。','Look for ridges on the large head.'],
 needle:['せびれから ほそい いとが のびているよ。','Follow the long first ray of the dorsal fin.'],
 beard:['あごの 下の ひげには、光るところが あるよ。','A light hangs from a barbel under the chin.'],
 cheek:['目の そばの 赤い光に ちゅうもく。','Look for red light next to the eye.'],
 chin:['下あごが 頭の うしろのほうまで のびているね。','Follow the long lower jaw towards the gills.'],
 glow:['おなかに 小さな光が ならんでいるよ。','Find the string of lights below the belly.'],
 axe:['前が はばひろくて うしろは ほそいよ。','Compare the tall front with the slender tail.'],
 pearl:['おなかの ひかりが つぶつぶに 見えるよ。','Look for little beads of light under the body.'],
 lamp:['よこから 光の つぶを さがそう。','Look from the side to find tiny lights.'],
 tripod:['ひれの 長い すじを つかって 海底に 立つよ。','Long fin rays act as stilts on the bottom.'],
 lizard:['頭が ひらたくて、口が よこに ひろいよ。','A broad mouth spans the flat head.'],
 scope:['つつのような 目が 前を 向いているよ。','Notice the pair of tubular eyes facing forward.'],
 tube:['上を 見るのに べんりな 目をしているよ。','These eyes can look directly upward.'],
 scoop:['ふくろのような 口から ほそい尾へ、ぐんと 形が かわるよ。','A pouch-like mouth gives way to a thin tail.'],
 snipe:['くちばしのような あごの すきまを 見てね。','Notice the space between the long jaws.'],
 bob:['ほそい あごと みじかい 尾の くみあわせだよ。','Notice the narrow jaws and short tail.'],
 sleek:['せびれが ふたつあるよ。','Can you find both dorsal fins?'],
 rock:['大きな目と ぎざぎざの せびれが あるよ。','Find the big eyes and the spiny back fin.'],
 bigeye:['大きく まるい目で、わずかな 光も あつめるよ。','Big round eyes collect faint light.'],
 disc:['うすくて おさらのような 体だよ。','See the thin, plate-like body.'],
 snail:['むなびれを うちわのように ひろげるよ。','The wide pectoral fins spread like fans.'],
 taper:['尾の先に むかって だんだん ほそくなるよ。','Follow the body as it tapers to a point.'],
 cod:['あごの 下に 小さなひげが あるよ。','Find the little barbel below the chin.'],
 bottom:['ひらたい 頭に つりざおが ついているよ。','A fishing rod rises from the flattened head.'],
 walk:['むなびれの 形が 手のように 見えるよ。','Its fins look a little like hands.'],
 lure:['頭の 上に つりざおのような かざりが あるよ。','A little rod with a light rises above the head.'],
 upside:['口の 上の ほうに かざりが あるよ。','Look for a lure near the roof of the mouth.']
};
const details={
 dots:['せなかの てんてんも 見てね。','Look for dots on the back.'],
 bars:['体を よこぎる しまもようだよ。','Spot the bars across the body.'],
 bands:['せなかに こい色の まだらもようが あるね。','Look for darker patches along the back.'],
 scale:['うろこの ふちも 見てみよう。','Look for the outlines of scales.'],
 fork:['おびれの わかれめにも ちゅうもく。','Check the notch in the tail.'],
 side:['よこの光は ふたつの れつに 見えるかな。','Can you see two rows of lights?'],
 row:['下から 光の ならびかたも 見てね。','Look up from below at the lights.'],
 wing:['体の よこの 大きな ひれにも ちゅうもく。','Look for the large side fins.'],
 eyes:['大きな目も 見てね。','Compare the eyes with the size of the head.'],
 plume:['せびれの 先が すっと のびているね。','Look at the long dorsal rays.'],
 ray:['せびれの すじが とても 長いよ。','Trace the long rays in its fins.'],
 stalk:['下あごの 先の かざりにも ちゅうもく。','See the decoration below the jaw.'],
 tail:['尾の先の 小さな光を 見つけよう。','Look for a light at the tail tip.'],
 thin:['ひものように 長い体だね。','See the ribbon-like body.'],
 round:['体が まるく ふくらんで 見えるね。','See how rounded the body is.'],
 rod:['長い つりざおの 先を 見てね。','Look at the tip of the long lure.'],
 knobs:['せなかの ふくらみを さがそう。','Look for bumps along the back.'],
 translucent:['うすい色の ひれにも ちゅうもく。','Notice the pale fins.']
};
// Latin | Japanese | English | visual length in cm, encounter depths and guide depth in m,
// regions, shape, detail, palette and half-height in percent | species reference.
const data=`
Anoplogaster cornuta|オニキンメ|Common fangtooth|14 550 1800 830 KHPGBj fang scale coal 18|https://www.fishbase.se/Fieldguide/FieldGuideSummary.php?c_code=152&genusname=Anoplogaster&speciesname=cornuta
Chauliodus sloani|ホウライエソ|Sloane's viperfish|24 300 1080 610 SAHBZs needle side ink 7|https://www.fishbase.org/summary/Chauliodus_sloani.html
Stomias boa|-|Boa dragonfish|23 300 1110 473 ZB beard scale blue 6|https://www.fishbase.org/FieldGuide/FieldGuideSummary.php?GenusName=Stomias&SpeciesName=boa&print=&sps=
Malacosteus niger|オオクチホウキエソ|Stoplight loosejaw|17 580 1600 955 BZHs cheek thin black 7|https://www.fishbase.org/summary/Malacosteus_niger.html
Aristostomias scintillans|-|Shiny loosejaw|19 300 1150 600 NP cheek side violet 8|https://www.fishbase.org/FieldGuide/FieldGuideSummary.php?GenusName=Aristostomias&SpeciesName=scintillans&print=&sps=
Pachystomias microdon|-|Smalltooth dragonfish|17 740 2100 903 xB cheek eyes ink 6|https://fishbase.se/Fieldguide/FieldGuideSummary.php?c_code=132&genusname=Pachystomias&speciesname=microdon
Idiacanthus fasciola|-|Ribbon sawtail fish|29 400 1350 880 B beard thin black 4|https://fishbase.se/Fieldguide/FieldGuideSummary.php?c_code=032&genusname=Idiacanthus&speciesname=fasciola
Idiacanthus atlanticus|-|Black dragonfish|36 1250 1830 1480 Y beard row ink 4.5|https://www.fishbase.se/FieldGuide/FieldGuideSummary.php?GenusName=Idiacanthus&SpeciesName=atlanticus&pda=1&sps=
Photostomias guernei|-|-|9 1200 2000 1505 WCB chin side violet 9|https://www.fishbase.se/FieldGuide/FieldGuideSummary.php?GenusName=Photostomias&SpeciesName=guernei&pda=1&sps=
Astronesthes niger|-|Snaggletooth|7 420 900 640 sB beard row grey 11|https://fishesofaustralia.net.au/home/species/4881
Eustomias obscurus|-|-|17 340 1220 590 Zx beard stalk black 5|https://www.fishbase.org/summary/11755
Sigmops elongatus|オオヨコエソ|Elongated bristlemouth|19 490 1170 631 ZB glow row bronze 8|https://www.fishbase.se/summary/Gonostoma_elongatum.html
Cyclothone signata|-|Showy bristlemouth|5 400 880 525 PN glow thin grey 7|https://www.fishbase.se/FieldGuide/FieldGuideSummary.php?c_code=356&genusname=Cyclothone&speciesname=signata
Cyclothone braueri|-|Garrick|4 350 920 513 BQs glow row silver 9|https://www.fishbase.org/FieldGuide/FieldGuideSummary.php?GenusName=Cyclothone&SpeciesName=braueri&print=&sps=
Sternoptyx diaphana|ムネエソ|Diaphanous hatchetfish|4.8 410 1070 580 HxBCsG axe side silver 27|https://fishbase.se/Fieldguide/FieldGuideSummary.php?c_code=826&genusname=Sternoptyx&speciesname=diaphana
Argyropelecus aculeatus|トガリムネエソ|Lovely hatchetfish|6.5 240 690 471 ZB axe row silver 23|https://www.fishbase.se/Fieldguide/FieldGuideSummary.php?c_code=076&genusname=Argyropelecus&speciesname=aculeatus
Argyropelecus affinis|-|Pacific hatchetfish|7 270 750 487 HZGM axe eyes blue 26|https://fishbase.org/Fieldguide/FieldGuideSummary.php?c_code=598&genusname=Argyropelecus&speciesname=affinis
Argyropelecus sladeni|テオノエソ|Sladen's hatchetfish|6 260 710 446 sGHMC axe side blue 22|https://www.fishbase.se/FieldGuide/FieldGuideSummary.php?c_code=036&genusname=Argyropelecus&speciesname=sladeni
Maurolicus japonicus|キュウリエソ|North Pacific lightfish|4 120 358 240 ASKF pearl row silver 11|https://www.fishbase.org/summary/60992
Maurolicus muelleri|-|Silvery lightfish|5.5 280 620 355 IZ pearl side blue 10|https://fishbase.se/Fieldguide/FieldGuideSummary.php?c_code=036&genusname=Maurolicus&speciesname=muelleri
Benthosema glaciale|-|Glacier lanternfish|8 180 700 349 IZO lamp eyes bronze 13|https://www.fishbase.org/FieldGuide/FieldGuideSummary.php?GenusName=Benthosema&SpeciesName=glaciale&print=&sps=
Benthosema pterotum|イワハダカ|Skinnycheek lanternfish|5.4 120 295 227 s lamp row silver 11|https://www.fishbase.se/FieldGuide/FieldGuideSummary.php?c_code=508&genusname=Benthosema&speciesname=pterotum
Diaphus theta|トドハダカ|California headlightfish|9 215 630 370 PNHA lamp side grey 15|https://www.fishbase.se/Fieldguide/FieldGuideSummary.php?c_code=840A&genusname=Diaphus&speciesname=theta
Diaphus watasei|ハダカイワシ|Watase's lanternfish|13 250 640 430 KAs lamp eyes blue 14|https://www.fishbase.org/FieldGuide/FieldGuideSummary.php?c_code=608&genusname=Diaphus&pda=1&print=&speciesname=watasei
Myctophum punctatum|-|Spotted lanternfish|8.5 240 745 403 ZB lamp side bronze 13|https://www.fishbase.se/Fieldguide/FieldGuideSummary.php?c_code=352&genusname=Myctophum&speciesname=punctatum
Symbolophorus californiensis|ナガハダカ|Bigfin lanternfish|10 560 910 665 PNA lamp wing silver 12|https://fishbase.se/FieldGuide/FieldGuideSummary.php?GenusName=Symbolophorus&SpeciesName=californiensis&print=&sps=
Stenobrachius leucopsarus|コヒレハダカ|Northern lampfish|10.5 210 700 433 XPNJ lamp row grey 10|https://www.fishbase.se/Fieldguide/FieldGuideSummary.php?c_code=840A&genusname=Stenobrachius&speciesname=leucopsarus
Lampanyctus crocodilus|-|Jewel lanternfish|20 310 910 511 ZB lamp wing bronze 11|https://www.fishbase.org/summary/617
Lepidophanes guentheri|-|Günther's lanternfish|7 310 730 483 QBCZ lamp side silver 12|https://www.fishbase.se/FieldGuide/FieldGuideSummary.php?GenusName=Lepidophanes&SpeciesName=guentheri&pda=1&sps=
Ceratoscopelus warmingii|-|-|6 395 840 562 BZQx lamp row blue 14|https://fishbase.se/FieldGuide/FieldGuideSummary.php?GenusName=Ceratoscopelus&SpeciesName=warmingii&pda=1&sps=
Electrona antarctica|ナンキョクダルマハダカ|Antarctic lanternfish|9 190 730 451 Ead lamp eyes silver 16|https://www.fishbase.org/FieldGuide/FieldGuideSummary.php?GenusName=Electrona&SpeciesName=antarctica&pda=1&sps=
Gymnoscopelus nicholsi|-|-|15 310 705 495 dE lamp side ink 12|https://www.fishbase.org/summary/6990
Notoscopelus japonicus|オオクチイワシ|-|10.5 420 755 518 AKS lamp wing grey 10.7|https://www.fishbase.org/FieldGuide/FieldGuideSummary.php?GenusName=Notoscopelus&SpeciesName=japonicus&print=&sps=
Bathypterois grallator|オオイトヒキイワシ|Tripodfish|33 1150 3600 1679 WC tripod wing grey 7|https://www.fishbase.org/summary/Bathypterois-grallator.html
Bathysaurus ferox|-|Deepsea lizardfish|48 890 3200 1853 KHDP lizard scale grey 8|https://www.fishbase.se/FieldGuide/FieldGuideSummary.php?c_code=840&genusname=Bathysaurus&speciesname=ferox
Bathysaurus mollis|-|Highfin lizardfish|62 2040 4880 2746 HQ lizard plume silver 7|https://www.fishbase.org/summary/11843
Gigantura chuni|-|-|13 590 1190 783 GHBs scope thin silver 8|https://fishbase.org/FieldGuide/FieldGuideSummary.php?GenusName=Gigantura&SpeciesName=chuni&print=&sps=
Opisthoproctus soleatus|-|Barreleye|9 330 790 515 BZHM tube eyes bronze 17|https://www.fishbase.se/FieldGuide/FieldGuideSummary.php?c_code=156&genusname=Opisthoproctus&speciesname=soleatus
Dolichopteryx longipes|-|Brownsnout spookfish|14 530 1120 713 BZHP tube wing silver 12|https://fishbase.org/FieldGuide/FieldGuideSummary.php?GenusName=Dolichopteryx&SpeciesName=longipes&print=&sps=
Eurypharynx pelecanoides|フクロウナギ|Pelican eel|66 670 1740 1055 HPKGBjs scoop tail black 12|https://www.fishbase.se/Fieldguide/FieldGuideSummary.php?c_code=840B&genusname=Eurypharynx&speciesname=pelecanoides
Saccopharynx ampullaceus|フウセンウナギ|-|110 820 2150 1170 B scoop thin grey 8|https://www.fishbase.se/FieldGuide/FieldGuideSummary.php?c_code=124&genusname=Saccopharynx&speciesname=ampullaceus
Nemichthys scolopaceus|シギウナギ|Slender snipe eel|82 340 1320 567 AKHPGsB snipe thin bronze 2.7|https://www.fishbase.org/summary/2660
Cyema atrum|-|Bobtail eel|12 820 2770 1427 BQH bob round black 10|https://www.fishbase.se/Fieldguide/FieldGuideSummary.php?c_code=840&genusname=Cyema&speciesname=atrum
Anoplopoma fimbria|ギンダラ|Sablefish|66 255 1250 744 NPX sleek fork grey 11|https://www.fishbase.org/summary/512
Sebastolobus alascanus|アラスカキチジ|Shortspine thornyhead|38 210 770 744 NP rock bands red 17|https://fishbase.se/Fieldguide/FieldGuideSummary.php?c_code=840A&genusname=Sebastolobus&speciesname=alascanus
Sebastolobus altivelis|-|Longspine thornyhead|29 580 1410 1346 PN rock plume red 16|https://fishbase.se/FieldGuide/FieldGuideSummary.php?GenusName=Sebastolobus&SpeciesName=altivelis&print=&sps=
Sebastes matsubarae|アコウダイ|-|43 312 380 354 A rock eyes ruby 19|https://www.godac.jamstec.go.jp/bismal/j/view/9001588
Helicolenus hilgendorfii|ユメカサゴ|Hilgendorf's saucord|21 190 495 469 fF rock bars rust 18|https://www.fishbase.se/Fieldguide/FieldGuideSummary.php?c_code=410&genusname=Helicolenus&speciesname=hilgendorfii
Beryx splendens|キンメダイ|Splendid alfonsino|36 230 760 480 KSAZHn bigeye fork ruby 16|https://www.fishbase.org/summary/1320
Beryx decadactylus|ナンヨウキンメ|Alfonsino|43 260 890 523 ZBHKn bigeye eyes red 21|https://fishbase.org/FieldGuide/FieldGuideSummary.php?GenusName=Beryx&SpeciesName=decadactylus&pda=1&sps=
Allocyttus niger|-|Black oreo|33 570 1260 864 nY disc scale coal 25|https://www.fishbase.org/FieldGuide/FieldGuideSummary.php?GenusName=Allocyttus&SpeciesName=niger&print=&sps=
Pseudoliparis belyaevi|チヒロクサウオ|-|10 6390 8150 7164 J snail translucent white 12|https://www.fishbase.se/FieldGuide/FieldGuideSummary.php?GenusName=Pseudoliparis&SpeciesName=belyaevi&pda=1&sps=
Pseudoliparis amblystomopsis|シンカイクサウオ|-|19 6190 7450 7164 J snail wing pink 10|https://www.fishbase.org/summary/Pseudoliparis-amblystomopsis.html
Coryphaenoides armatus|ヨロイダラ|Abyssal grenadier|72 2230 4740 2835 DQHY taper scale bronze 9|https://www.fishbase.se/Fieldguide/FieldGuideSummary.php?c_code=044&genusname=Coryphaenoides&speciesname=armatus
Coryphaenoides yaquinae|シンカイヨロイダラ|-|48 3520 5540 4670 J taper eyes grey 8|https://www.fishbase.se/Fieldguide/FieldGuideSummary.php?c_code=392&genusname=Coryphaenoides&speciesname=yaquinae
Coryphaenoides acrolepis|イバラヒゲ|Pacific grenadier|68 710 2050 1346 PNXJ taper bands grey 10|https://www.fishbase.org/summary/8467
Coryphaenoides rupestris|-|Roundnose grenadier|74 650 1850 1376 OB taper round bronze 11|https://www.fishbase.se/FieldGuide/FieldGuideSummary.php?c_code=124&genusname=Coryphaenoides&speciesname=rupestris
Macrourus berglax|-|Roughhead grenadier|78 290 930 398 IO taper scale grey 8|https://www.fishbase.org/summary/Macrourus-berglax.html
Coelorinchus japonicus|トウジン|Japanese grenadier|45 320 995 530 FfKS taper eyes silver 9|https://www.fishbase.se/FieldGuide/FieldGuideSummary.php?GenusName=Coelorinchus&SpeciesName=japonicus&print=&sps=
Physiculus japonicus|チゴダラ|-|26 175 830 469 fFAK cod scale bronze 13|https://www.godac.jamstec.go.jp/bismal/e/view/9000349
Lophius litulon|キアンコウ|Yellow goosefish|71 160 540 530 Ff bottom bands earth 13|https://www.fishbase.org/summary/23247
Lophiomus setigerus|アンコウ|Blackmouth angler|22 120 515 469 f bottom dots bronze 14|https://www.fishbase.se/Fieldguide/FieldGuideSummary.php?c_code=036&genusname=Lophiomus&speciesname=setigerus
Chaunax abei|ミドリフサアンコウ|-|20 170 495 469 f walk dots rust 20|https://www.fishbase.org/FieldGuide/FieldGuideSummary.php?GenusName=Chaunax&SpeciesName=abei&print=&sps=
Ceratias holboelli|ビワアンコウ|Northern seadevil|55 550 1850 945 BZHPK lure rod coal 21|https://www.fishbase.se/FieldGuide/FieldGuideSummary.php?GenusName=Ceratias&SpeciesName=holboelli&pda=1&sps=
Cryptopsaras couesii|ミツクリエナガチョウチンアンコウ|Triplewart seadevil|22 470 1490 887 BHCPs lure knobs ink 24|https://www.fishbase.se/Fieldguide/FieldGuideSummary.php?c_code=036&genusname=Cryptopsaras&speciesname=couesii
Linophryne arborifera|-|-|16 420 915 672 BC lure stalk black 23|https://fishbase.org/FieldGuide/FieldGuideSummary.php?GenusName=Linophryne&SpeciesName=arborifera&print=&sps=
Himantolophus groenlandicus|-|Atlantic footballfish|37 490 1550 965 BZQ lure round bronze 29|https://www.fishbase.se/Fieldguide/FieldGuideSummary.php?c_code=156A&genusname=Himantolophus&speciesname=groenlandicus
Oneirodes thompsoni|-|-|12 415 1360 621 JAP lure rod grey 25|https://www.fishbase.org/summary/23257
Thaumatichthys binghami|-|-|20 1150 2980 1580 C upside round earth 16|https://www.fishbase.org/summary/52840
Caulophryne jordani|ジョルダンヒレナガチョウチンアンコウ|Fanfin angler|14 370 1310 745 BHsP lure ray black 21|https://fishbase.se/Fieldguide/FieldGuideSummary.php?c_code=304&genusname=Caulophryne&speciesname=jordani
Melanocetus murrayi|ペリカンアンコウモドキ|Murray's abyssal anglerfish|9 550 1490 795 sBj lure round black 26|https://fishbase.se/FieldGuide/FieldGuideSummary.php?GenusName=Melanocetus&SpeciesName=murrayi&print=&sps=
`;
const {sin,cos,min,max,abs,PI,sqrt}=Math;
for(const row of data.trim().split('\n')){
 const [latin,jp,eng,props,url]=row.split('|');
 const [cm,lo,hi,home,range,body,trait,hue,pct]=props.split(' ');
 const id='ab'+latin.replace(' ','_');
 const one=(...a)=>a.includes(body),is=(...a)=>a.includes(trait);
 const bed=one('bottom','tripod','walk','lizard');
 const f={id,latin,ja:jp==='-'?latin:jp,en:eng==='-'?latin:eng,size:cm*.01,min:+lo,max:+hi,depth:+home,cat:'深海魚',url,sites:[...range].map(c=>sites[c]).join(' '),bed,build};
 add({...f,jaText:traits[body][0]+details[trait][0],enText:traits[body][1]+' '+details[trait][1]});
 function build(g){
  const h=new Skin(),lights=new Skin(),small=low(),[back,belly,fin]=paint[hue],H=pct/100;
  const lum=0x8bffef,cream=0xffdf87;
  const eel=one('snipe','scoop','bob'),taper=eel||one('taper','snail');
  const disk=one('axe','disc','bigeye'),light=one('needle','beard','cheek','glow','lamp','pearl','axe','chin');
  const round=one('lure','walk','upside','fang'),wide=one('bottom','lizard','tripod','snail');
  const W=min(.178,H*(wide?1.22:disk?.29:round?.69:eel?.58:.63));
  const nose=one('snipe','bob')?.282:one('scope')?.395:.472,tail=taper?-.485:-.335,span=nose-tail;
  const clamp=v=>min(1,max(0,v)), unit=x=>clamp((x-tail)/span);
  function profile(x){
    const u=unit(x),v=1-u,s=4*u*v;
    let a=(.43+.97*u)*s**(round?.48:.71)+(taper?0:.17*v**3);
    if(taper)a=1.53*u**(eel?3.2:1.87)*s**.45+.12*u*v+.045*u;
    if(one('axe'))a*=.29+.88/(1+Math.exp(46*(.466-u)));
    if(one('bottom','lizard','snail','walk','lure','mouth'))a*=.42+1.05*u;
    if(one('tube','scope'))a*=.71+.63*u;
    return [a*H,a*W,one('axe')?.093*(1-a):one('scoop')?-.045*a:0];
  }
  const point=(x,q,s=1)=>{const [a,b,y]=profile(x);return [x,y+q*a,s*b*sqrt(max(0,1-q*q))]};
  const pigment=(x,y,z,a,t)=>{
    const q=sin(a),u=(q+1)*.5;
    let c=mix(belly,back,u**.87);
    if(is('scale')&&honey(x*27,y*27)>.423)c=mix(c,back,.67);
    if(is('dots')&&honey(x*19,y*19)<.19)c=cream;
    if(is('bars')&&sin(x*41+y*8)>.37)c=mix(c,0x69293b,.46);
    if(is('bands')&&sin(33*x+sin(24*y))+cos(y*49)>.42)c=mix(c,0x322133,.43);
    if(one('snail'))c=mix(c,0xfffaf3,.17+.16*sin(x*38));
    if(one('scoop')&&q<-.16)c=mix(c,0xa17e91,.22+.18*cos(x*89));
    if(one('axe')&&q<.11)c=mix(c,0xddeffd,.35+.16*sin(x*117));
    return c;
  };
  h.patch(small?14:42,small?32:86,(u,a)=>{const x=tail+span*u,[ry,rz,y]=profile(x);return [x,y+ry*sin(a),rz*cos(a)]},pigment);
  function blade(from,to,size,dir=1,spines=0){
    h.patch(small?6:12,small?13:46,(t,a)=>{
      const x=from+(to-from)*t,limit=min(1,t*8,(1-t)*5),scale=(1+sin(a))*.5;
      const ht=size*sqrt(limit)*(1-.31*t)*(spines?1-.45*abs(sin(t*spines*PI)):1);
      return [x-scale*.063,point(x,.92*dir)[1]+dir*ht*scale,.006*cos(a)*limit];
    },(x,y,z,a,t)=>mix(fin,0xe5fafa,.1+.08*cos(87*t)),dir===1);
  }
  if(!taper){
    const r=min(.169,H*.48+.044),notch=(is('fork')||one('lamp','pearl','bigeye','glow'))?.89:one('needle','beard','scope')?.48:.08;
    for(const s of [-1,1]){
      const y=r*s*(one('scope')&&s<0?1.86:1);
      dorsal(h,[[0,.1-.063*notch,.012,-.39+.056*notch],[y*.36,.093-.035*notch,.009,-.396+.018*notch],[y*.78,.064-.014*notch,.006,-.4-.04*notch],[y,0,0,-.391-.107*notch]],(x,y)=>mix(fin,0xe3fcff,.12+.12*sin(y*143)));
    }
  }
  if(one('fang')){
    for(let i=0;i<3;i++){
      const x=.245+i*.041;
      h.tube([point(x,.64,1),point(x-.026,.91,1),point(x-.012,1.04,1)],.013,back);
      h.tube([point(x,.64,-1),point(x-.026,.91,-1),point(x-.012,1.04,-1)],.013,back);
    }
    blade(.112,-.2,.06);blade(-.06,-.236,.055,-1);
  }else if(one('rock','bigeye','disc')){
    blade(.21,-.247,.11+(is('plume')?.045:0),1,one('rock')?13:6);blade(-.017,-.216,.071,-1);
  }else if(one('snail','taper','cod')){
    blade(.145,tail+.035,.048);blade(-.03,tail+.026,.036,-1);
    if(!one('snail'))blade(.224,.091,.097);
  }else if(eel){
    blade(.12,tail+.041,.019);blade(.036,tail+.045,.015,-1);
  }else{
    const lead=one('lamp','pearl','sleek','tripod','lizard','axe')?.078:-.054;
    blade(lead,lead-.177,is('plume')?.105:.065);blade(-.053,-.251,.039,-1);
    if(light||one('sleek','lizard','tripod'))blade(-.172,-.249,.033);
  }
  const eyeX=nose-(one('needle','beard','scoop','snipe','chin','taper')?.087:round?.124:.14);
  const er=min(H*.49,(is('eyes')?.057:one('lamp','axe','bigeye','rock','tube')?.047:one('fang','snail')?.018:eel?.013:.029)*(.89+.18/(1+cm/20)));
  const [ex,ey,ez]=point(eyeX,.427),pupil=one('scope','tube')?.039:er;
  if(one('scope','tube')){
    for(const s of [-1,1]){
      const up=one('tube');
      const x=up?ex:ex+.14,y=up?ey+.102:ey,z=s*.044;
      h.tube([[ex-.058,.003,z],[ex,ey,z],[x,y,z]],.043,0x45666a,14,13,.82);
      h.ell(x,y,z,.036,.036,.036,0x79d9a6);h.ell(x+(up?0:.019),y+(up?.019:0),z,.023,.023,.023,0x10253b);
    }
  }else h.eyes(ex,ey,ez,pupil,one('bigeye')?0xffbf56:0x9ccbd6);
  for(const s of [-1,1]){
    if(one('snipe','bob')){
      h.tube([[nose-.083,0,0],[nose,.006*s,0],[nose+.094,.013*s,0],[.497,.031*s,0]],.009,fin,8,13,.44);
    }else{
      const lip=one('scoop','chin','upside','bottom','lizard')?.265:one('beard','needle','fang')?.178:.09;
      h.tube([0,.33,.7,1].map(t=>point(nose-.009-t*lip,-.11-.27*sin(t*PI),s)),.004,0x201b30);
    }
    const reach=W+(is('wing')?.179:one('snail','walk','bottom')?.133:eel?.032:.088);
    const mid=one('axe','tripod')?.139:.184;
    const rise=one('walk','bottom')?-.093:one('snail')?-.069:-.023;
    if(!eel&&!one('beard','scope')){
      wing(h,s,[[W*.57,.043,.017,mid,0],[W+.027,.084,.014,mid-.065,rise*.42],[reach*.91,.074,.01,mid-.147,rise*.83],[reach,0,0,mid-.172,rise]],(x,y,z)=>mix(fin,0xdce9ef,.16+.13*cos(abs(z)*49)));
    }
    if(light){
      const cuts=is('side')?2:1, count=one('axe')?8:one('lamp')?10:14;
      for(let j=0;j<cuts;j++)for(let k=0;k<count-j*3;k++){
       const x=.234-k*(one('axe')?.042:.037),p=point(x,j?-.198:-.729,s),r=one('axe','lamp','pearl')?.009:.006;
       if(j&&(k===3||k===5))continue;
       h.ell(...p,r*1.47,r*1.47,r*1.43,0x162842,7);
       p[2]+=r*s;lights.ell(...p,r,r,r,lum,7);
      }
      if(one('cheek'))lights.ell(...point(ex-.051,.093,s),.023,.009,.008,0xff5b46);
    }
    if(one('tripod')){
      h.tube([[.043,-.023,0],[.022,-.168,.043*s],[.07,-.341,.105*s],[.208,-.557,.179*s]],.007,0xffe6c5,6,18,.33);
      h.tube([[.158,.027,0],[.133,.171,s*.084],[.049,.268,s*.143],[-.115,.314,s*.19]],.006,cream);
    }
  }
  if(one('tripod'))h.tube([[-.341,0,0],[-.466,-.082,0],[-.524,-.239,0],[-.612,-.557,0]],.008,0xe8dfcf,6,16,.42);
  if(one('cod','taper'))h.tube([[.407,-H*.37,0],[.382,-H*.76,0],[.346,-H*.97,0]],.006,belly);
  if(one('needle'))h.tube([[.129,.027,0],[.085,.111,0],[-.055,.162,0],[-.267,.186,0]],.006,fin);
  if(is('knobs'))for(let i=0;i<3;i++)h.ell(.022+i*.041,point(.022+i*.041,.98)[1],0,.024,.034,.024,fin);
  if(is('ray','plume'))for(let j=0;j<(is('ray')?12:5);j++)for(const s of is('ray')?[-1,1]:[1]){
   const x=.094-.026*j,y=point(x,.85*s)[1],len=is('ray')?.244:.091,dx=.012*j;
   h.tube([[x,y,0],[x-dx*.59,y+.65*len*s,.018],[x-dx*1.41,y+len*s,0]],.005,mix(fin,cream,.47));
  }
  if(is('tail'))lights.ell(-.478,0,0,.019,.013,.013,0xffb1aa);
  if(one('lure','walk','bottom','upside')){
    const height=one('upside')?.011:H*(is('rod')?1.85:1.33);
    const lure=one('upside')?[.518,-.027,0]:[.483,height-.038,0];
    h.tube([[.244,H*.68,0],[.292,height+.037,0],[.428,height+.032,0],lure],.009,mix(fin,0xb7c5ba,.38),8,18,.58);
    (bed||is('ray')?h:lights).ell(...lure,.021,.029,.021,is('ray')||bed?cream:lum);
  }
  if(one('beard')||is('stalk')){
    const reach=is('stalk')?.24:.124;
    h.tube([[.393,-H*.56,0],[.376,-H-reach*.43,0],[.306,-H-reach,0]],.006,0xc8b390);
    lights.ell(.306,-H-reach,0,.014,.012,.012,lum);
    if(is('stalk'))for(const s of [-1,1])h.tube([[.358,-H-.08,0],[.38,-H-.13,.038*s],[.399,-H-.205,.073*s]],.005,cream);
  }
  const solid=h.mesh(g,{shininess:disk?62:24}),glow=lights.v.length?lights.mesh(g,{emissive:0x21413c}):null;
  const speed=bed?1.15:1.86+1.72/(.5+.012*cm);
  function motion(mesh){
   return flex(mesh,2,(x,y,z)=>{
    const bend=clamp((.201-x)/.707);
    return [(bed?.013:eel?.137:one('beard','snail','taper')?.097:.065)*bend*bend+max(0,abs(z)-W)*(bed?.012:.171),x*(taper?8.7:5.3)+y*.38];
   },speed);
  }
  const a=motion(solid),b=glow?motion(glow):null;
  return t=>{a(t);b?.(t);if(!bed)g.rotation.z=.024*sin(t*1.1)+(one('axe')?.055:0);if(glow)glow.material.emissiveIntensity=.83+.17*sin(2.15*t)};
 }
}
});
