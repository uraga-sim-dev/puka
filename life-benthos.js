// Original interactive field models. Lengths, habitats and depths are display estimates.
// Each record specifies the structure independently of its surface colours. See LIFE-BENTHOS.md.
(window.PukaLifePacks??=[]).push(({add,Skin,flex,mix,tau,low})=>{
const {sin,cos,PI,abs,max,min,sqrt,atan2,hypot}=Math;
const sites={
 t:'okinawa gbr fiji sea-savo maldives seychelles',g:'gbr okinawa fiji sea-savo',
 o:'okinawa',u:'uraga sea-shelf',w:'kumano uraga',a:'carib',c:'carib bermuda',
 ar:'iceland barents sea-fundy',gh:'hawaii okinawa gbr',p:'monterey',md:'med uraga',s:'sea-shelf okinawa'
};
const rimi='https://www.rimi.or.jp/dobutumenu/c/',algae='https://soruipc2.bio.mie-u.ac.jp/sourui_photo/';
const ca='https://www.seeurchins.com/in-the-field/id-guides/california-id-guide',vi='https://www.snorkelstj.com/list-species.html';
const link={jc:rimi+'cnidaria/',je:rimi+'echinodermata/',jm:rimi+'mollusca/',cr:vi,cs:ca,cu:ca,cm:ca,ca,
 se:'https://www.seagrasswatch.org/idseagrass/',sj:algae+'seagrass/seagrass_index_text.html',
 sf:'https://www.floridamuseum.ufl.edu/southflorida/habitats/seagrasses/species/',
 sm:'https://seadria.hr/en/enciklopedija/morske-cvjetnice/cvorasta-morska-resa',
 al:'https://shikatani.net/wp/?page_id=11746',ag:'https://oki-churaumi.jp/fishbook/1704098222/',
 ak:algae+'phaeo/phaeo_index_thumb.html',am:'https://www.ampsecchedellameloria.it/en/flora/',
 ap:'https://wildlife.ca.gov/Conservation/Marine/Kelp/Aerial-KelpSurveys'};
const single={cs4:'https://caribbean-diving.linnaeus.naturalis.nl/linnaeus_ng/app/views/species/taxon.php?epi=7&id=6880',am2:'https://archipelago.gr/el/invasive-algae-caulerpa-cylindracea-factors-and-consequences-of-the-distribution-in-aegean-sea/',cr1:'https://www.fisheries.noaa.gov/species/staghorn-coral'};
const palette={lime:[0x5a9d45,0xe4f38a],lilac:[0x8b55ab,0xf7d7ff],rose:[0xd94375,0xffcacd],ruby:[0x9b2448,0xff8548],peach:[0xd76d51,0xffe19f],red:[0xdb4a2d,0xffc85a],caramel:[0x895038,0xfac676],mint:[0x3a9781,0xcafdaf],olive:[0x566431,0xd0c05c],sun:[0xeb7423,0xffed5e],gold:[0xb37b22,0xffe16d],earth:[0x67383c,0xcda075],cream:[0xddbe91,0x53302d],ice:[0xf4ede2,0x332345],teal:[0x226d6b,0x96e2b5],pink:[0xf0929e,0xffedcf],ink:[0x211738,0x74428a],violet:[0x5f3086,0xc490cb],sea:[0x2456ab,0xfec132],blue:[0x1457bb,0x66efff],green:[0x16854f,0xa9ea74]};
const family={サンゴ:'toad antler tree fan twig petals column cups bowl feeler hammer pearl dots cells maze disc flower',ヒトデ:'ray border cushion tiles knobs brittle',ウニ:'rod needle bloom dollar',ナマコ:'cuke spots spikes',イソギンチャク:'tentacle bubble carpet',貝:'chiton oyster mussel scallop clam limpet abalone',ウミウシ:'slug stripe edge knobslug',海草:'ribbon noodle'};
const category=Object.fromEntries(Object.entries(family).flatMap(([k,v])=>v.split(' ').map(s=>[s,k])));
// code, ja, en (scientific fallback), Latin, cm, shallow, deep, waters, view, type, count, width, height, pigment.
const rows=[
["jc71","オオウミキノコ","Toadstool leather coral","Sarcophyton glaucum",48,1,25,"t",5,"toad",34,37,54,"lime"],
["jc73","ヤナギカタトサカ","Flexible leather coral","Sinularia flexibilis",50,1,25,"t",5,"antler",9,3,77,"lilac"],
["jc76","オオトゲトサカ","Dendronephthya gigantea","Dendronephthya gigantea",36,1,25,"w",5,"tree",8,4,74,"rose"],
["jc83","イソバナ","Melithaea flabellifera","Melithaea flabellifera",65,1,25,"w",5,"fan",11,2,66,"ruby"],
["jc85","ウミウチワ","Anthogorgia bocki","Anthogorgia bocki",54,9,48,"u",22,"fan",8,1.5,77,"peach"],
["jc87","アカヤギ","Menella rigida","Menella rigida",42,5,38,"w",15,"fan",6,2.2,82,"red"],
["jc132","オヤユビミドリイシ","Acropora gemmifera","Acropora gemmifera",45,1,25,"t",5,"twig",15,5,43,"caramel"],
["jc134","チヂミウスコモンサンゴ","Montipora aequituberculata","Montipora aequituberculata",51,1,25,"t",9,"petals",8,35,34,"mint"],
["jc135","エダコモンサンゴ","Montipora digitata","Montipora digitata",40,1,25,"g",5,"antler",13,3.7,58,"peach"],
["jc136","コモンシコロサンゴ","Pavona clavus","Pavona clavus",84,1,25,"t",8,"column",7,10,64,"olive"],
["jc137","ジュウジキサンゴ","Dendrophyllia arbuscula","Dendrophyllia arbuscula",15,8,55,"w",22,"twig",8,3,48,"sun"],
["jc138","オノミチキサンゴ","Dendrophyllia cribrosa","Dendrophyllia cribrosa",28,5,35,"w",15,"tree",7,3,63,"sun"],
["jc142","イボヤギ","Orange cup coral","Tubastraea coccinea",11,1,32,"w",10,"cups",16,7,26,"sun"],
["jc143","ウネリスリバチサンゴ","Turbinaria frondens","Turbinaria frondens",60,1,25,"t",7,"petals",5,36,49,"gold"],
["jc144","オオスリバチサンゴ","Pagoda coral","Turbinaria peltata",93,1,25,"t",9,"bowl",38,42,41,"earth"],
["jc145","オオナガレハナサンゴ","Elegance coral","Catalaphyllia jardinei",30,1,25,"t",8,"feeler",56,1.2,28,"mint"],
["jc146","ナガレハナサンゴ","Hammer coral","Euphyllia ancora",42,1,25,"t",7,"hammer",63,2,36,"lime"],
["jc147","アザミサンゴ","Galaxy coral","Galaxea fascicularis",38,1,25,"t",6,"cups",55,4,31,"teal"],
["jc148","ミズタマサンゴ","Bubble coral","Plerogyra sinuosa",36,1,25,"t",9,"pearl",42,5,33,"ice"],
["jc150","キクメイシ","Favia speciosa","Favia speciosa",51,1,25,"t",6,"dots",57,4.5,32,"gold"],
["jc151","カメノコキクメイシ","Favites abdita","Favites abdita",66,1,25,"t",8,"cells",66,6,37,"lime"],
["jc152","キクメイシモドキ","Oulastrea crispata","Oulastrea crispata",21,1,25,"u",7,"dots",80,3,16,"ink"],
["jc153","リュウキュウノウサンゴ","Platygyra ryukyuensis","Platygyra ryukyuensis",53,1,25,"o",8,"maze",16,3,44,"olive"],
["jc154","コマルキクメイシ","Plesiastrea versipora","Plesiastrea versipora",52,1,25,"o",12,"cells",90,3,23,"teal"],
["jc155","ウチウラタコアシサンゴ","Rhizotrochus typus","Rhizotrochus typus",13,30,95,"w",46,"feeler",29,1.4,68,"rose"],
["jc156","ノコギリクサビライシ","Danafungia horrida","Danafungia horrida",19,1,25,"g",9,"disc",48,47,9,"caramel"],
["jc157","カブトサンゴ","Halomitra pileus","Halomitra pileus",39,1,25,"t",9,"disc",43,43,23,"earth"],
["jc158","パラオクサビライシ","Long tentacle plate coral","Heliofungia actiniformis",21,1,25,"t",7,"feeler",90,1.7,39,"pink"],
["jc160","キュウリイシ","Slipper coral","Herpolitha limax",35,1,25,"t",9,"disc",60,13,8,"olive"],
["jc162","クサビライシ","Lobactis scutaria","Lobactis scutaria",22,1,25,"t",7,"disc",56,32,12,"teal"],
["jc163","ヘルメットイシ","Sandalolitha robusta","Sandalolitha robusta",36,1,25,"t",6,"disc",35,35,18,"gold"],
["jc164","コハナガタサンゴ","Doughnut coral","Cynarina lacrymalis",10,1,25,"o",14,"pearl",12,12,22,"rose"],
["jc165","ダイノウサンゴ","Symphyllia radians","Symphyllia radians",64,1,25,"t",5,"maze",11,6,29,"mint"],
["jc168","イボハダハナヤサイサンゴ","Cauliflower coral","Pocillopora verrucosa",27,1,25,"g",7,"twig",16,4.3,49,"lilac"],
["jc169","ショウガサンゴ","Stylophora pistillata","Stylophora pistillata",31,1,25,"t",5,"antler",12,3,48,"pink"],
["jc170","ハナガササンゴ","Flowerpot coral","Goniopora lobata",44,1,25,"t",7,"flower",55,3.7,42,"mint"],
["jc171","コモチハナガササンゴ","Goniopora stokesi","Goniopora stokesi",21,1,25,"g",11,"flower",36,4.5,57,"olive"],
["jc172","ユビエダハマサンゴ","Porites cylindrica","Porites cylindrica",68,1,25,"t",4,"column",22,4,64,"caramel"],
["jc173","コブハマサンゴ","Porites lutea","Porites lutea",165,1,25,"t",8,"dots",128,1.8,49,"gold"],
["jc174","ヒユサンゴ","Open brain coral","Trachyphyllia geoffroyi",14,1,25,"o",15,"maze",5,7,21,"rose"],
["cr1","Acropora cervicornis","Staghorn coral","Acropora cervicornis",115,1,25,"a",7,"antler",7,2.5,69,"gold"],
["cr2","Dendrogyra cylindrus","Pillar coral","Dendrogyra cylindrus",220,1,25,"a",8,"column",8,6.5,84,"olive"],
["cr3","Diploria labyrinthiformis","Grooved brain coral","Diploria labyrinthiformis",100,1,25,"c",8,"maze",15,3,47,"caramel"],
["cr4","Pseudodiploria strigosa","Symmetrical brain coral","Pseudodiploria strigosa",86,1,25,"c",9,"maze",19,2,39,"gold"],
["cr5","Pseudodiploria clivosa","Knobby brain coral","Pseudodiploria clivosa",41,1,25,"a",7,"maze",10,5,28,"earth"],
["cr6","Montastraea cavernosa","Great star coral","Montastraea cavernosa",78,1,25,"c",15,"cells",82,4,41,"caramel"],
["cr7","Porites porites","Finger coral","Porites porites",32,1,25,"c",5,"twig",14,3,54,"gold"],
["cr8","Agaricia agaricites","Lettuce coral","Agaricia agaricites",54,1,25,"a",9,"petals",13,23,43,"lime"],
["cr9","Agaricia lamarcki","Thin leaf lettuce coral","Agaricia lamarcki",92,16,55,"a",32,"petals",4,42,22,"earth"],
["cr10","Porites astreoides","Mustard hill coral","Porites astreoides",32,1,25,"c",5,"dots",70,2.7,23,"gold"],
["cr11","Gorgonia ventalina","Common sea fan","Gorgonia ventalina",78,1,25,"c",8,"fan",13,1.3,81,"lilac"],
["cr12","Briareum asbestinum","Corky sea finger","Briareum asbestinum",28,1,25,"a",6,"column",9,3.5,70,"peach"],
["je7","マヒトデ","Northern Pacific seastar","Asterias amurensis",29,1,55,"u",9,"ray",5,10,11,"peach"],
["je8","ヤツデヒトデ","Coscinasterias acutispina","Coscinasterias acutispina",18,1,25,"u",6,"ray",8,5,7,"lilac"],
["je9","ニッポンヒトデ","Distolasterias nipon","Distolasterias nipon",38,1,68,"u",12,"ray",5,5.5,8,"ink"],
["je11","フサトゲニチリンヒトデ","Common sunstar","Crossaster papposus",26,9,185,"ar",40,"ray",11,7,12,"red"],
["je13","ルソンヒトデ","Luzon sea star","Echinaster luzonicus",18,1,25,"t",7,"ray",6,5,8,"ruby"],
["je16","トゲモミジガイ","Comb sea star","Astropecten polyacanthus",21,1,46,"o",8,"border",5,7,6,"earth"],
["je17","モミジガイ","Astropecten scoparius","Astropecten scoparius",15,1,33,"u",6,"border",5,9,5,"pink"],
["je18","ヤツデスナヒトデ","Luidia maculata","Luidia maculata",32,1,25,"o",7,"border",8,4,7,"caramel"],
["je19","スナヒトデ","Luidia quinaria","Luidia quinaria",22,1,36,"u",12,"border",5,4.5,5.4,"gold"],
["je20","アカモミジヒトデ","Pseudarchaster parelii","Pseudarchaster parelii",14,66,280,"ar",125,"border",5,13,8,"peach"],
["je26","イトマキヒトデ","Patiria pectinifera","Patiria pectinifera",16,1,25,"u",7,"cushion",5,32,10,"sea"],
["je28","ノコギリヒトデ","Asteropsis carinifera","Asteropsis carinifera",21,1,25,"t",6,"border",5,13,9,"olive"],
["je29","アミメジュズベリヒトデ","Indian sea star","Fromia indica",10,1,25,"t",8,"tiles",5,7,7,"ruby"],
["je31","ジュズベリヒトデ","Necklace sea star","Fromia monilis",15,1,25,"t",6,"tiles",5,5.5,9,"red"],
["je32","アカヒトデ","Certonardoa semiregularis","Certonardoa semiregularis",23,1,37,"w",12,"ray",5,4.5,8,"red"],
["je33","アライボヒトデ","Gomophia frianti","Gomophia frianti",14,1,25,"t",7,"tiles",5,4,10,"peach"],
["je37","イボヒトデ","Nardoa tuberculata","Nardoa tuberculata",19,1,25,"t",9,"tiles",5,6,12,"caramel"],
["je38","カワテブクロ","Granulated sea star","Choriaster granulatus",23,1,25,"g",6,"knobs",5,15,18,"pink"],
["je39","マンジュウヒトデ","Cushion star","Culcita novaeguineae",27,1,25,"t",5,"cushion",5,46,32,"gold"],
["je40","コブヒトデ","Horned sea star","Protoreaster nodosus",27,1,25,"t",6,"knobs",5,9,13,"cream"],
["je46","クロクモヒトデ","Ophiocoma erinaceus","Ophiocoma erinaceus",23,1,25,"t",7,"brittle",5,3,7,"ink"],
["je48","ウデナガクモヒトデ","Macrophiothrix longipeda","Macrophiothrix longipeda",31,1,25,"t",8,"brittle",5,1.4,4,"sea"],
["je50","ニホンクモヒトデ","Ophioplocus japonicus","Ophioplocus japonicus",15,1,25,"u",8,"brittle",5,3.5,9,"caramel"],
["cs1","Patiria miniata","Bat star","Patiria miniata",17,1,25,"p",7,"cushion",5,28,12,"rose"],
["cs2","Dermasterias imbricata","Leather star","Dermasterias imbricata",15,1,25,"p",9,"cushion",5,22,13,"peach"],
["cs3","Leptasterias hexactis","Six-rayed sea star","Leptasterias hexactis",10,1,16,"p",2,"ray",6,8,9,"earth"],
["cs4","Oreaster reticulatus","Red cushion sea star","Oreaster reticulatus",30,1,25,"c",5,"knobs",5,13,23,"sun"],
["je52","フシザオウニ","Plococidaris verticillata","Plococidaris verticillata",12,1,25,"o",7,"rod",52,3,26,"caramel"],
["je57","アカオニガゼ","Astropyga radiata","Astropyga radiata",33,1,25,"t",9,"needle",132,0.7,12,"ruby"],
["je59","アオスジガンガゼ","Diadema savignyi","Diadema savignyi",25,1,25,"t",8,"needle",108,0.6,17,"sea"],
["je60","ガンガゼ","Long-spined sea urchin","Diadema setosum",32,1,25,"t",8,"needle",145,0.5,14,"ink"],
["je63","ムラサキウニ","Heliocidaris crassispina","Heliocidaris crassispina",11,1,25,"u",5,"needle",168,1.25,29,"violet"],
["je64","パイプウニ","Slate pencil urchin","Heterocentrotus mamillatus",16,1,25,"gh",6,"rod",47,4.2,21,"ruby"],
["je65","バフンウニ","Hemicentrotus pulcherrimus","Hemicentrotus pulcherrimus",5,1,13,"u",4,"needle",187,1.4,33,"olive"],
["je66","アカウニ","Pseudocentrotus depressus","Pseudocentrotus depressus",13,1,25,"u",7,"needle",144,1.2,28,"red"],
["je68","ラッパウニ","Flower urchin","Toxopneustes pileolus",18,1,25,"t",7,"bloom",117,2.2,32,"lilac"],
["je69","シラヒゲウニ","Collector urchin","Tripneustes gratilla",14,1,25,"t",8,"needle",103,1.5,36,"ice"],
["je70","コシダカウニ","Tuxedo urchin","Mespilia globulus",7,1,25,"t",5,"needle",129,1.1,38,"blue"],
["je73","タコノマクラ","Clypeaster japonicus","Clypeaster japonicus",11,1,35,"u",7,"dollar",5,39,22,"caramel"],
["je74","ニホンマメウニ","Fibularia japonica","Fibularia japonica",1,1,34,"u",13,"dollar",5,35,34,"cream"],
["je77","ハスノハカシパン","Scaphechinus mirabilis","Scaphechinus mirabilis",7,1,34,"u",7,"dollar",5,48,7,"violet"],
["cu1","Strongylocentrotus purpuratus","Purple sea urchin","Strongylocentrotus purpuratus",8,1,25,"p",6,"needle",143,1.2,31,"violet"],
["cu2","Mesocentrotus franciscanus","Red sea urchin","Mesocentrotus franciscanus",16,1,25,"p",9,"needle",130,1.1,24,"red"],
["cu3","Dendraster excentricus","Pacific sand dollar","Dendraster excentricus",8,1,12,"p",4,"dollar",5,46,9,"lilac"],
["je82","キンコ","Orange-footed sea cucumber","Cucumaria frondosa",22,8,155,"ar",50,"cuke",12,22,19,"earth"],
["je92","クリイロナマコ","Surf redfish","Actinopyga mauritiana",26,1,14,"t",3,"cuke",9,16,11,"caramel"],
["je93","ジャノメナマコ","Leopard sea cucumber","Bohadschia argus",38,1,25,"t",6,"spots",8,15,16,"cream"],
["je96","マナマコ","Apostichopus armatus","Apostichopus armatus",27,1,40,"u",7,"spikes",7,12,11,"earth"],
["je98","シカクナマコ","Greenfish","Stichopus chloronotus",24,1,25,"t",6,"spikes",5,15,15,"teal"],
["je100","バイカナマコ","Prickly redfish","Thelenota ananas",46,1,25,"t",10,"spikes",11,17,16,"red"],
["je103","ムラサキクルマナマコ","Polycheira rufescens","Polycheira rufescens",13,1,10,"u",3,"cuke",14,7,7,"violet"],
["jc97","オヨギイソギンチャク","Boloceroides mcmurrichi","Boloceroides mcmurrichi",12,1,25,"o",4,"tentacle",48,0.8,24,"caramel"],
["jc101","タテジマイソギンチャク","Orange-striped anemone","Diadumene lineata",4,1,25,"u",3,"tentacle",39,0.7,44,"peach"],
["jc110","ミドリイソギンチャク","Anthopleura fuscoviridis","Anthopleura fuscoviridis",8,1,25,"u",3,"tentacle",56,1.1,34,"mint"],
["jc112","ヨロイイソギンチャク","Anthopleura uchidai","Anthopleura uchidai",7,1,25,"w",4,"tentacle",64,1.2,29,"olive"],
["jc116","スナイソギンチャク","Dofleinia armata","Dofleinia armata",24,1,25,"o",6,"tentacle",28,1.8,47,"peach"],
["jc117","サンゴイソギンチャク","Bubble-tip anemone","Entacmaea quadricolor",24,1,25,"t",8,"bubble",41,1.5,38,"pink"],
["jc123","シライトイソギンチャク","Leathery sea anemone","Heteractis crispa",33,1,25,"g",7,"tentacle",83,1.2,50,"lilac"],
["jc124","ハタゴイソギンチャク","Giant carpet anemone","Stichodactyla gigantea",50,1,25,"t",5,"carpet",124,1.1,18,"sea"],
["jc125","イボハタゴイソギンチャク","Haddon's carpet anemone","Stichodactyla haddoni",44,1,25,"t",6,"carpet",163,1.5,11,"olive"],
["ca1","Anthopleura xanthogrammica","Giant green anemone","Anthopleura xanthogrammica",15,1,14,"p",2,"tentacle",65,1.6,33,"green"],
["ca2","Anthopleura elegantissima","Aggregating anemone","Anthopleura elegantissima",8,1,12,"p",2,"tentacle",49,1.3,39,"mint"],
["ca3","Anthopleura sola","Sunburst anemone","Anthopleura sola",12,1,13,"p",3,"tentacle",84,1,27,"pink"],
["jm0","オニヒザラガイ","Acanthopleura gemmata","Acanthopleura gemmata",9,1,8,"o",2,"chiton",8,28,15,"earth"],
["jm2","ヒザラガイ","Liolophura japonica","Liolophura japonica",6,1,9,"u",2,"chiton",8,33,18,"caramel"],
["jm3","ニシキヒザラガイ","Onithochiton hirasei","Onithochiton hirasei",5,1,25,"w",5,"chiton",8,25,12,"red"],
["jm9","ケハダヒザラガイ","Acanthochitona defilippii","Acanthochitona defilippii",5,1,25,"u",3,"chiton",8,22,14,"ink"],
["jm10","ケムシヒザラガイ","Cryptoplax japonica","Cryptoplax japonica",10,1,25,"w",3,"chiton",8,12,10,"olive"],
["jm23","マガキ","Pacific oyster","Crassostrea gigas",13,1,25,"u",5,"oyster",9,23,18,"ice"],
["jm24","ケガキ","Saccostrea kegaki","Saccostrea kegaki",6,1,25,"w",2,"oyster",13,32,27,"caramel"],
["jm26","ホトトギスガイ","Asian date mussel","Arcuatula senhousia",4,1,25,"u",4,"mussel",11,21,17,"olive"],
["jm30","ムラサキイガイ","Mediterranean mussel","Mytilus galloprovincialis",7,1,25,"md",3,"mussel",18,27,20,"ink"],
["jm31","ミドリイガイ","Asian green mussel","Perna viridis",11,1,25,"s",5,"mussel",20,22,19,"green"],
["jm32","クジャクガイ","Septifer bilocularis","Septifer bilocularis",6,1,25,"o",5,"mussel",23,26,24,"teal"],
["jm33","ムラサキインコ","Septifer virgatus","Septifer virgatus",5,1,25,"u",3,"mussel",21,31,21,"violet"],
["jm37","ハボウキガイ","Bicolor pen shell","Pinna bicolor",35,1,25,"o",7,"mussel",12,18,8,"caramel"],
["jm39","ツキヒガイ","Amusium japonicum","Amusium japonicum",11,14,66,"w",28,"scallop",31,47,14,"rose"],
["jm40","ヒオウギガイ","Noble scallop","Mimachlamys nobilis",10,1,25,"w",11,"scallop",11,41,21,"sun"],
["jm42","ウミギク","Spondylus squamosus","Spondylus squamosus",12,1,25,"o",6,"oyster",17,44,29,"peach"],
["jm44","ウコンハネガイ","Disco clam","Ctenoides ales",8,1,25,"g",7,"oyster",24,38,24,"ruby"],
["jm52","シャゴウガイ","Bear paw clam","Hippopus hippopus",27,1,25,"g",6,"clam",8,29,43,"cream"],
["jm54","ヒレナシシャコガイ","Smooth giant clam","Tridacna derasa",45,1,25,"g",7,"clam",6,35,44,"gold"],
["jm55","オオシャコガイ","Giant clam","Tridacna gigas",95,1,25,"g",5,"clam",5,42,50,"mint"],
["jm56","シラナミガイ","Small giant clam","Tridacna maxima",23,1,25,"t",5,"clam",7,31,37,"blue"],
["jm57","ヒレジャコ","Fluted giant clam","Tridacna squamosa",36,1,25,"t",7,"clam",5,37,42,"sea"],
["jm62","バカガイ","Mactra chinensis","Mactra chinensis",7,1,25,"u",6,"scallop",24,34,21,"caramel"],
["jm72","サクラガイ","Nitidotellina hokkaidoensis","Nitidotellina hokkaidoensis",3,1,25,"u",5,"scallop",29,24,9,"pink"],
["jm74","ベニガイ","Pharaonella sieboldii","Pharaonella sieboldii",6,1,25,"w",6,"scallop",27,22,8,"rose"],
["jm77","カガミガイ","Dosinia japonica","Dosinia japonica",9,1,25,"u",7,"scallop",50,43,17,"ice"],
["jm86","アサリ","Manila clam","Ruditapes philippinarum",4,1,25,"u",3,"scallop",36,32,17,"cream"],
["jm92","マテガイ","Solen strictus","Solen strictus",11,1,25,"u",4,"scallop",9,8,9,"gold"],
["jm125","ウノアシ","Patelloida saccharina","Patelloida saccharina",4,1,7,"u",2,"limpet",8,35,28,"earth"],
["jm127","マツバガイ","Cellana nigrolineata","Cellana nigrolineata",5,1,7,"w",2,"limpet",18,39,35,"caramel"],
["jm136","トコブシ","Haliotis diversicolor","Haliotis diversicolor",8,1,25,"w",4,"abalone",7,33,20,"olive"],
["cm1","Mytilus californianus","California mussel","Mytilus californianus",13,1,14,"p",3,"mussel",29,28,21,"ink"],
["cm2","Haliotis cracherodii","Black abalone","Haliotis cracherodii",19,1,12,"p",3,"abalone",6,34,22,"ink"],
["cm3","Lottia gigantea","Owl limpet","Lottia gigantea",10,1,8,"p",2,"limpet",14,38,24,"earth"],
["cm4","Cryptochiton stelleri","Gumboot chiton","Cryptochiton stelleri",24,1,25,"p",5,"chiton",8,30,23,"red"],
["jm208","アンナウミウシ","Chromodoris annae","Chromodoris annae",5,1,25,"t",8,"slug",11,13,9,"blue"],
["jm209","シライトウミウシ","Chromodoris magnifica","Chromodoris magnifica",5,1,25,"t",7,"stripe",3,16,8,"sun"],
["jm210","シロウミウシ","Chromodoris orientalis","Chromodoris orientalis",4,1,25,"w",6,"slug",13,15,12,"ice"],
["jm212","キイロウミウシ","Doriprismatica atromarginata","Doriprismatica atromarginata",6,1,25,"t",8,"edge",7,17,13,"cream"],
["jm218","サラサウミウシ","Goniobranchus tinctorius","Goniobranchus tinctorius",5,1,25,"w",6,"slug",28,16,9,"peach"],
["jm220","シンデレラウミウシ","Hypselodoris apolegma","Hypselodoris apolegma",5,1,25,"o",7,"edge",4,19,13,"lilac"],
["jm221","アオウミウシ","Hypselodoris festiva","Hypselodoris festiva",4,1,25,"u",6,"slug",15,14,10,"sea"],
["jm222","ホシゾラウミウシ","Hypselodoris infucata","Hypselodoris infucata",5,1,25,"o",9,"slug",32,15,12,"teal"],
["jm231","コンペイトウウミウシ","Halgerda carlsoni","Halgerda carlsoni",5,1,25,"t",8,"knobslug",22,24,16,"pink"],
["jm234","ブチウミウシ","Jorunna funebris","Jorunna funebris",6,1,25,"t",6,"slug",8,22,13,"ice"],
["jm236","ゴマフビロードウミウシ","Sea bunny","Jorunna parva",2,1,25,"w",6,"slug",48,19,14,"cream"],
["jm250","ヒロウミウシ","Okenia hiroi","Okenia hiroi",1,1,25,"w",4,"knobslug",14,15,11,"rose"],
["jm258","キイロイボウミウシ","Phyllidia ocellata","Phyllidia ocellata",6,1,25,"t",7,"knobslug",11,21,14,"sun"],
["jm259","タテヒダイボウミウシ","Phyllidia varicosa","Phyllidia varicosa",7,1,25,"t",7,"stripe",5,18,15,"sea"],
["jm260","コイボウミウシ","Phyllidiella pustulosa","Phyllidiella pustulosa",5,1,25,"t",7,"knobslug",33,19,16,"lilac"],
["se1","リュウキュウスガモ","Pacific turtlegrass","Thalassia hemprichii",31,1,10,"t",4,"ribbon",12,2.7,73,"green"],
["se2","ウミショウブ","Enhalus acoroides","Enhalus acoroides",95,1,11,"o",4,"ribbon",8,2.2,93,"olive"],
["se3","ベニアマモ","Cymodocea rotundata","Cymodocea rotundata",26,1,12,"t",4,"ribbon",15,1.9,75,"lime"],
["se4","リュウキュウアマモ","Oceana serrulata","Oceana serrulata",36,1,13,"t",4,"ribbon",10,2.5,81,"mint"],
["se5","ウミジグサ","Halodule uninervis","Halodule uninervis",18,1,10,"t",4,"ribbon",23,1.2,76,"green"],
["se6","マツバウミジグサ","Halodule pinifolia","Halodule pinifolia",12,1,8,"o",3,"ribbon",27,0.9,68,"olive"],
["se7","ボウバアマモ","Syringodium isoetifolium","Syringodium isoetifolium",31,1,11,"t",5,"noodle",19,1.1,90,"green"],
["se8","Halophila spinulosa","Halophila spinulosa","Halophila spinulosa",11,1,21,"g",10,"feather",7,3.4,65,"olive"],
["se9","Halophila decipiens","Halophila decipiens","Halophila decipiens",9,1,20,"g",12,"oval",5,4,55,"lime"],
["se10","Halophila tricostata","Halophila tricostata","Halophila tricostata",16,1,20,"g",9,"feather",4,3,69,"green"],
["sj1","コアマモ","Dwarf eelgrass","Zostera japonica",16,1,5,"u",2,"ribbon",13,1.6,54,"olive"],
["sj2","スゲアマモ","Zostera caespitosa","Zostera caespitosa",86,1,15,"u",7,"ribbon",19,1.7,81,"lime"],
["sj3","エビアマモ","Phyllospadix japonicus","Phyllospadix japonicus",90,1,10,"w",3,"ribbon",11,1.2,95,"olive"],
["sf1","Syringodium filiforme","Manatee grass","Syringodium filiforme",40,1,10,"a",4,"noodle",14,1,78,"lime"],
["sf2","Halodule wrightii","Shoal grass","Halodule wrightii",21,1,8,"a",3,"ribbon",16,1.2,62,"green"],
["sm1","Cymodocea nodosa","Little Neptune grass","Cymodocea nodosa",35,1,18,"med",6,"ribbon",9,1.9,73,"olive"],
["al1","ウスユキウチワ","Padina minor","Padina minor",8,1,8,"o",3,"fanleaf",6,18,42,"gold"],
["al2","フクロノリ","Colpomenia sinuosa","Colpomenia sinuosa",10,1,10,"o",3,"ball",6,16,39,"caramel"],
["al3","ラッパモク","Turbinaria ornata","Turbinaria ornata",14,1,9,"o",2,"cone",11,8,65,"gold"],
["al4","ヤバネモク","Hormophysa cuneiformis","Hormophysa cuneiformis",41,1,9,"o",3,"feather",8,2.3,76,"caramel"],
["al5","コブクロモク","Sargassum crispifolium","Sargassum crispifolium",80,1,10,"o",3,"frond",7,3,81,"olive"],
["ag1","クビレズタ","Sea grapes","Caulerpa lentillifera",13,1,9,"o",3,"grape",9,2.7,62,"lime"],
["ak1","カジメ","Ecklonia cava","Ecklonia cava",130,1,17,"u",8,"frond",3,7,80,"olive"],
["ak2","ヒジキ","Hijiki","Sargassum fusiforme",65,1,6,"u",2,"frond",14,1.2,80,"gold"],
["ak3","アカモク","Sargassum horneri","Sargassum horneri",145,1,10,"u",4,"frond",9,2,88,"caramel"],
["am1","Caulerpa prolifera","Caulerpa prolifera","Caulerpa prolifera",24,1,19,"med",7,"oval",7,2.4,73,"green"],
["am2","Caulerpa cylindracea","Caulerpa cylindracea","Caulerpa cylindracea",15,1,17,"med",6,"grape",12,2,48,"olive"],
["ap1","Egregia menziesii","Feather boa kelp","Egregia menziesii",170,1,12,"p",4,"frond",5,4.2,72,"gold"]
];
const clues={
toad:['きのこのかさのように、上でもこもこ広がるよ。','Find the broad, wavy mushroom cap.'],
antler:['つののようにわかれるえだを見てね。','Follow a growing branch to its forks.'],
tree:['木のようなえだの先がふさふさだよ。','Small tufts grow at the ends of the boughs.'],
fan:['うちわのように広がるえだ。ま横からも見よう。','Turn the fan sideways to see how thin it is.'],
twig:['えだの先に、小さなえだがいくつもあるね。','Look for short offshoots on the larger branches.'],
petals:['うすいおさらをかさねたような形だよ。','Find the thin, overlapping shelves.'],
column:['上にむかってのびる、ゆびのような形が目じるし。','Look for columns with rounded tips.'],
cups:['小さなコップのような形がならんでいるよ。','See the cups side by side.'],
bowl:['大きなうつわみたい。ふちのカーブをたどろう。','Trace the sweeping rim of this bowl.'],
feeler:['たくさんのしょっかくのようなものは、しょくしゅだよ。','Follow the long, waving tentacles.'],
hammer:['しょくしゅの先が、ハンマーのように広がるよ。','Look for hammer shapes at the tips of the tentacles.'],
pearl:['まるくふくらんだところを見てね。','Look for soft, rounded bulges.'],
dots:['つぶつぶが、まるい山のような形をおおうよ。','Zoom in on the tiny dots on this mound.'],
cells:['小さなへやのようなもようを見つけよう。','Look for a pattern of small cells.'],
maze:['めいろのようなみぞをたどってみよう。','Trace the winding grooves like a maze.'],
disc:['まん中からふちへのびるすじを見てね。','Find lines radiating towards the rim.'],
flower:['花のように先が開くよ。サンゴはどうぶつだよ。','Find the flower-like tips. A coral is an animal.'],
ray:['うでの長さと太さをくらべてみてね。','Compare the length and thickness of the arms.'],
border:['うでのふちをかこむつぶつぶが見えるかな。','Look for the rim of beads along each arm.'],
cushion:['ふっくらして、うでのあいだも広いね。','Look at the wide web between the arms.'],
tiles:['タイルのようにうでをおおうもようが見えるよ。','Look for tile patterns on the arms.'],
knobs:['ふっくらしたうでの上に、こぶがあるよ。','Find the bumps on the thick arms.'],
brittle:['まん中がまるく、うではとても細いよ。','The slender arms meet at a round disk.'],
rod:['えんぴつのように太いとげにちゅうもく。','Look for thick pencil-like spines.'],
needle:['まるい体からのびるとげをくらべよう。','Compare the spines around this round body.'],
bloom:['小さな花みたいな形が、まわりをおおうよ。','Look for tiny flower shapes on the surface.'],
dollar:['上から見ると花びらのようなもようがあるよ。','Spot the petals on the top of the shell.'],
cuke:['やわらかそうな体。よこから見てみよう。','See its soft outline in side view.'],
spots:['目のように見えるまるいもようをさがそう。','Look for round eyespots.'],
spikes:['長い体に、いくつものとんがりがあるよ。','Find the points along the body.'],
tentacle:['まん中の口をかこむのは、しょくしゅだよ。','Look at the tentacles surrounding the mouth.'],
bubble:['しょくしゅの先が、ふくらむことがあるよ。','Tentacle tips can swell like bulbs.'],
carpet:['じゅうたんみたいなひだに短いしょくしゅがあるよ。','Look for short tentacles on the folded carpet.'],
chiton:['体の上に、8まいのかたいいたがあるよ。','Eight plates cover the back.'],
oyster:['ごつごつのかいがら。ふちをたどってみよう。','Follow the rough folds at the edge of the shell.'],
mussel:['かいがらの細いほうをさがそう。','Find the narrow end of the shell.'],
scallop:['上から見て、かいがらの長さと、はばをくらべよう。','Compare the length and width of the shell.'],
clam:['かいがらのふちが、なみのようにうねるよ。','Track the waves along the rim of this clam.'],
limpet:['ぼうしににた形のかいがらをよこから見よう。','See the cap-like shell from the side.'],
abalone:['かいがらにあながならんでいるよ。','Spot the row of holes in the shell.'],
slug:['せなかの点の大きさにちゅうもく。','Check the size of the spots on the back.'],
stripe:['頭からしっぽまで、しまもようをたどろう。','Follow the stripes from head to tail.'],
edge:['ひらひらしたふちをよく見てね。','Trace the ruffles around the edge.'],
knobslug:['せなかのこぶの形を見くらべよう。','Look at the bumps on the back.'],
ribbon:['リボンのように平たい葉がゆれるよ。','Follow the gently swaying ribbons.'],
noodle:['葉は平たくなくて、めんのようにまるいよ。','This grass has round noodle-like leaves.'],
feather:['はねのような形をさがそう。','Look for a feather shape.'],
oval:['まるみのある形がならんでいるよ。','Look for rounded blades.'],
fanleaf:['うちわのように先が広がるよ。','Find the fan-shaped tips.'],
ball:['ふくろのようにふくらむよ。','Spot the puffed-up, hollow sacs.'],
cone:['先がラッパのような形だよ。','Spot the trumpet-shaped tips.'],
frond:['先までのびるえだをたどろう。','Follow the blades out to their tips.'],
grape:['ぶどうのようなつぶつぶをさがそう。','Spot the tiny grape-like beads.']
};
for(const [key,ja,en,latin,cm,min,max,region,depth,kind,n,width,height,col] of rows){
 const code=key.slice(0,2),id='bn'+key;
 const cat=code[0]==='s'?'海草':category[kind]||'海藻';
 const [jaText,enText]=clues[kind];
 const build=g=>model(g,key,cat,kind,n,width/100,height/100,...palette[col]);
 add({id,cat,ja,en,latin,size:cm/100,min,max,sites:sites[region]||region,depth,jaText,enText,url:single[key]||link[code],build,bed:true});
}
function model(g,key,cat,type,n,w,h,base,tip) {
 const s=new Skin(),lite=low(),N=lite?24:64,S=lite?8:20,U=0xfaf0d8,dark=0x241a31;
 const {floor,round,pow}=Math;
 const r=(x,y,z)=>mix(base,tip,.27+.18*sin(x*69+y*83+z*31)+.11*sin(173*z-119*x)+.09*cos(x*84-z*40));
 const wall=(x,y,z,o,t)=>mix(base,tip,.12+.74*t*t+.1*sin(x*104-73*z)+.06*cos(12*o+48*t));
 const ell=(p,a,b,c,m,q=10)=>s.ell(...p,a,b,c,m,q);
 const tube=(p,a,c,f=.28,l=8)=>s.tube(p,a,c,l,p.length*2,f);
 const rad=(a,d,y)=>[cos(a)*d,y,sin(a)*d];
 const seed=i=>i*2.39996;
 let flexAmp=0;
 if(['twig','antler','tree','fan','column'].includes(type)){
  const fan=type==='fan',staff=type==='column',tree=type==='tree';
  s.patch(N,S,(t,a)=>{const radius=sin(t*PI)*(.91+.082*sin(9*a)+.043*cos(15*a));
   return [radius*cos(a)*(fan?.12:.36),.041-.056*cos(t*PI)+.01*cos(5*a)*sin(t*PI),radius*sin(a)*(fan?.11:.35)]},r);
  for(let j=0;j<n;j++){
   const a=seed(j),u=(j+.5)/n,d=sqrt(u)*.392;
   const H=h*(.93+.09*cos(j*2.5)-.32*u);
   const point=(t,b=0,z=0)=>fan?[(u-.5)*(.21*t+.77*pow(t,.6))+.017*sin(t*17+j)*t+b,t*H*(.9+.27*sin(PI*u)),z+.025*sin(j)*t]:
    [cos(a)*d*(staff?.84+.16*t:.31+.69*t)+b,t*H,z+sin(a)*d*(staff?.84+.16*t:.31+.69*t)];
   tube([point(0),point(.32),point(.68),point(1)],w,wall,staff?.87:.56);
   ell(point(1),w*.67,w*.81,w*.67,tip);
   if(!lite)for(let i=0;i<(fan?8:17);i++){
    const b=i*2.4,t=(i+.5)/(fan?8:17),R=w*(1-(staff?.14:.4)*t*t);
    const q=point(t,R*.9*cos(b),R*.91*sin(b));
    ell(q,w*.29,w*.29,w*.27,i%3===0?tip:mix(base,tip,.45),7);
   }
   if(staff)continue;
   for(let i=0;i<(fan?6:4);i++){
    const t=.36+i*(fan?.108:.14),k=i%2===0?-1:1;
    const u2=(fan?k*.112:k*(type==='twig'?.049:.117))*(.84+.23*cos(j*4+i));
    const v=fan?.005:.082*sin(a+i*1.71);
    const q=point(t+.17,u2,v);
    tube([point(t),point(t+.08,u2*.76,v*.7),q],w*.65,wall,.57);
    ell(q,w*.42,w*.49,w*.42,tip,8);
    if(fan||!lite)for(let b=1;b<=3;b++){
     const pt=point(t+.04*b,u2*.26*b,v*.26*b);
     const branch=[pt[0]+.034*sin(7*j+3*i+b),pt[1]+.043,pt[2]+(fan?0:.024*sin(4*b+j))];
     tube([pt,branch],w*.33,wall,.57,5);
     ell(branch,w*.23,w*.25,w*.24,tip,6);
    }
    if(tree)for(let b=0;b<5;b++)ell([q[0]+.023*cos(b*1.7),q[1]+.021*sin(b*1.7),q[2]+.018*sin(b)],.017,.027,.021,r,8);
   }
  }
  if(fan||tree||key==='jc73')flexAmp=.026;
 }else if(['dots','cells','maze','disc','dollar','limpet','abalone'].includes(type)){
  const dome=['dots','cells','maze'].includes(type),ab=type==='abalone',cap=type==='limpet',disc=type==='disc';
  const R=dome?.47:.49,W=dome?.432:w;
  s.patch(lite?42:128,lite?14:49,(t,a)=>{
   const d=cos(t*PI/2),Y=sin(t*PI/2),x=d*cos(a),z=d*sin(a);
   const ridges=type==='maze'?sin(n*x*2.2+2.6*sin(9*z+.84*cos(10*x))):disc||cap?cos(a*n+.51*d):sin(22*x)*sin(22*z);
   return [R*x+(cap?.11*t:0),.012+h*(cap?t:Y)+min(.014,h*.11)*ridges*d,W*z];
  },(x,y,z,a,t)=>{
   const v=x/R,b=z/W,d=hypot(v,b);
   if(type==='maze')return mix(base,tip,.4+.56*sin(n*v*2.2+2.6*sin(9*b+.84*cos(10*v))));
   if(disc||cap)return mix(base,tip,.48+.35*cos(n*a+.51*d)+.15*cos(d*32));
   if(type==='dollar')return mix(base,tip,.18+.79*max(0,1-abs(d-(.26+.23*cos(5*a)))*14));
   return r(x,y,z);
  });
  ell([0,.019,0],R,.023,W,base,32);
  if(type==='dots'||type==='cells'){
   for(let i=0;i<n;i++){
    const a=seed(i),d=sqrt(i/n)*.98,dy=sqrt(1-d*d);
    const p=[R*d*cos(a),.011+h*dy,W*d*sin(a)];
    ell(p,w,w*.55,w,tip,10);
    if(!lite)ell([p[0]*1.018,p[1]+.48*w,p[2]*1.018],w*.6,w*.26,w*.6,base,9);
   }
  }else if(ab)for(let j=0;j<n;j++){
   const a=.54+1.77*j/(n-1),p=[R*.78*cos(a),.016+h*.63,W*.78*sin(a)];
   ell(p,.034,.03,.034,tip);ell([p[0],p[1]+.018,p[2]],.024,.019,.023,dark);
  }
 }else if(['petals','bowl','toad'].includes(type)){
  const cap=type==='toad';
  tube([[0,0,0],[0,h*.71,0]],cap?.156:.082,r,.65);
  const count=type==='petals'?n:1;
  for(let i=0;i<count;i++){
   const a=seed(i),d=count>1?.2:0,H=h*(count>1?.06+.56*(i/count):cap?.9:.45);
   s.patch(N,S,(t,b)=>[d*cos(a)+w*cos(b)*t,H+h*(cap?-.15:.42)*t*t+.029*sin(8*b+2*a)*t*t,d*sin(a)+w*sin(b)*t],
    (x,y,z,o,t)=>mix(base,tip,.15+.22*t+.51*t**7+.09*sin(t*93)));
  }
  if(cap)for(let i=0;i<n;i++){
   const a=seed(i),d=sqrt(i/n),p=rad(a,w*d,h*(.9-.15*d*d)+.029*sin(8*a)*d*d);
   tube([p,rad(a,w*d,.096+p[1])],.014,wall,.8);
  }
  if(cap)flexAmp=.04;
 }else if(['ray','border','cushion','tiles','knobs','brittle'].includes(type)){
  const brittle=type==='brittle',broad=type==='cushion',bump=type==='knobs';
  const core=brittle?.071:broad?w*.88:min(.195,w+.061);
  ell([0,h*.49,0],core,h*.51,core,r,30);
  if(broad){
   s.patch(lite?36:100,S,(t,a)=>{const d=sin(t*PI);return rad(a,(.475-(.485-w)*.5*(1-cos(n*a)))*d,h*(.48-.48*cos(PI*t))+.01);},r);
  }
  for(let i=0;i<n;i++){
   const a=i*tau/n,pt=(x,z,y)=>[x*cos(a)-z*sin(a),y,x*sin(a)+z*cos(a)];
   const wave=t=>brittle?.036*sin(7*t+i)*t:.018*sin(3*t+i)*t;
   if(!broad)s.patch(lite?8:18,lite?9:32,(t,b)=>pt(.49*t,wave(t)+sin(b)*w*pow(1-t,.57),.01+h*(.41+.4*cos(b))*(1-.65*t)*min(1,sqrt((1-t)*18))),r);
   if(type==='border'||type==='tiles'||bump||type==='ray'&&!lite)for(let k=0;k<(bump?3:10);k++){
    const t=.23+k*(bump?.21:.067),y=h*.79*(1-.65*t);
    if(type==='border')for(let side of [-1,1])ell(pt(.49*t,wave(t)+side*w*pow(1-t,.57),y*.57),.018,.015,.018,tip,8);
    else {
     const d=(bump?.044:type==='tiles'?.021:.009)*(1-.44*t);
     if(key==='je40')tube([pt(.49*t,wave(t),y-.012),pt(.49*t,wave(t),y+d*1.7)],d,mix(dark,0x794132,.21),.03,12);
     else ell(pt(.49*t,wave(t),y+.008),d,bump?d*1.4:d*.65,d,tip,9);
    }
   }
  }
  if(brittle)flexAmp=.04;
 }else if(['rod','needle','bloom'].includes(type)){
  const rod=type==='rod',fl=type==='bloom',R=h*.91;
  ell([0,h+.01,0],R,h,R,(x,y,z)=>mix(base,tip,.35+.32*sin(10*atan2(z,x))),36);
  const count=lite?round(n*.54):n;
  for(let j=0;j<count;j++){
   const a=seed(j),v=(j+.3)/count,m=v*1.32-.32,b=sqrt(1-m*m);
   const p=d=>rad(a,b*d,h+.01+m*d),L=min(.46,h*1.55+.19)*(.90+.10*cos(3*j));
   tube([p(R*.94),p(L)],w,wall,rod?.91:.08,rod?10:6);
   if(rod||fl)ell(p(L),w,w,w,tip,8);
  }
 }else if(['spikes','spots','cuke'].includes(type)){
  ell([0,h,0],.49,h,w,r,46);
  for(let i=0;i<n;i++)for(let j=-2;j<=2;j++){
   const x=(i+.5)/n*1.76-.88,a=j*.59,r=sqrt(1-x*x),pt=d=>[x*.49,h+r*cos(a)*(h+d),r*sin(a)*(w+d)];
   if(type==='spikes')tube([pt(-.01),pt(.067)],.022,wall,.12);
   else {
    const dot=type==='spots'?.031:.013;
    ell(pt(0),dot,dot*.78,dot,tip,8);
    if(type==='spots')ell(pt(.014),.019,.015,.019,base,8);
   }
  }
  flexAmp=.01;
 }else if(cat==='貝'){
  const ch=type==='chiton',clam=type==='clam',irregular=type==='oyster',mu=type==='mussel';
  if(ch){
   ell([0,.42*h,0],.48,h*.48,w,r,40);
   for(let i=0;i<8;i++){
    const x=(i-3.5)*.106,y=sqrt(1-(x/.49)**2);
    ell([x,h*.63,0],.081,.41*h*y,w*.83*y,key==='cm4'?base:r,19);
   }
  }else if(clam){
   s.patch(lite?N:128,S,(t,a)=>{
    const R=sqrt(t)*(.93+.075*cos(n*a*2));
    return [R*.49*cos(a),.015+h*t*(.9+.15*cos(n*a*2)),R*w*sin(a)];
   },(x,y,z,a,t)=>mix(U,0x9d5d3d,.27+.25*cos(a*2*n)+.085*cos(32*t)));
   s.patch(lite?N:128,S,(t,a)=>[.49*t*cos(a),.015+h*(.91+.15*cos(n*a*2)*t*t),w*t*sin(a)],(x,y,z,a,t)=>mix(base,tip,.45+.24*cos(8*a)+.23*sin(38*t)));
   if(!lite)for(let j=0;j<120;j++){
    const a=seed(j),d=.47+.51*((j*31)%121)/121;
    ell([.49*d*cos(a),.017+h*(.91+.15*cos(n*a*2)*d*d),w*d*sin(a)],.008,.007,.009,j%2?0x1e547d:0xdaf6ed,7);
   }
   ell([.14,h*.94,0],.075,.023,.03,dark,18);
  }else {
   const radial=type==='scallop'&&['jm39','jm40'].includes(key);
   s.patch(lite?32:88,lite?22:52,(t,a)=>{
    const F=sin(PI*t),b=.98+((irregular?.116:radial?.06:.012)*sin(n*a+3*t)+(irregular?.046:.014)*cos(n*PI*t));
    const x=sin(a),z=cos(a);
    return [.47*F*x*b,h*(.99-.98*cos(PI*t))*b,w*F*z*b*(mu?.88+.43*x:radial?.92+.34*x:1)];
   },(x,y,z,a,t)=>mix(base,tip,.41+.22*sin(n*(radial?a:t*PI))+.1*cos(43*t)+.13*sin(14*a)));
   if(key==='jm44')for(let i=0;i<18;i++)tube([rad(seed(i),.34,h),rad(seed(i),.52,.13+.09*cos(i))],.011,wall);
  }
 }else if(cat==='ウミウシ'){
  const bump=type==='knobslug',stripe=type==='stripe',noGill=['jm258','jm259','jm260'].includes(key);
  const band=key==='jm221'?0xffca33:key==='jm208'?0x191d4a:tip;
  ell([0,h*.52,0],.472,h*.48,w*.85,0xdac7a0,28);
  s.patch(lite?32:90,lite?9:25,(t,a)=>{
   const d=sin(PI*t*.5),b=1+.054*sin(12*a)*t;
   return [.41*d*cos(a)*b,h*(.67+.92*cos(t*PI*.5)+.096*sin(14*a)*t),w*d*sin(a)*b];
  },(x,y,z,a,t)=>t>.91?band:stripe?mix(base,dark,.5+.48*cos(PI*z*n/w)):base);
  if(!stripe&&type!=='edge')for(let i=0;i<n;i++){
   const a=seed(i),d=.83*sqrt(i/n),X=.41*d*cos(a),Z=w*d*sin(a);
   const size=min(.041,.098/sqrt(n));
   ell([X,h*(.67+.92*sqrt(1-d*d)),Z],size,bump?size*2:size*.52,size,band,9);
  }
  const sensory=key==='jm221'?0xdf4923:mix(band,dark,.19);
  for(let i of [-1,1]){
   tube([[.252,h,.068*i],[.295,h+.142,i*.076]],.023,sensory,.52);
   ell([.295,h+.141,i*.076],.013,.016,.013,sensory);
   if(!lite)for(let j=0;j<7;j++)ell([.276+.0027*j,h+.084+j*.008,i*.074],.024-.001*j,.005,.023-.001*j,mix(sensory,U,.25),9);
  }
  if(!noGill)for(let i=0;i<7;i++){
   const a=tau*i/7;
   tube([[-.22,h*1.17,0],[-.22+.07*cos(a),h*1.36+.078,.06*sin(a)]],.019,sensory,.05);
   if(!lite)for(let j=0;j<5;j++)for(const side of [-1,1]){
    const t=.33+j*.113,y=h*1.17+t*(.19*h+.078),x=-.22+.07*cos(a)*t,z=.06*sin(a)*t;
    tube([[x,y,z],[x+.025*side*sin(a),y+.016,z-.025*side*cos(a)]],.005,sensory,.04,5);
   }
  }
  flexAmp=.028;
 }else if(cat==='海藻'||cat==='海草'){
  flexAmp=.089;
  if(type==='ball'){
   for(let i=0;i<n;i++)ell(rad(seed(i),.209+.098*sin(i),.14),w,.146+.041*cos(i),w*1.26,r,23);
  }else{
   for(let i=0;i<n;i++){
    const a=seed(i),H=h*(.86+.14*sin(i*4.36)),d=.07+.19*(i+.3)/n;
    const pt=(t,u=0,v=0)=>{
     const A=a+t*1.23,d1=d*(.48+.69*t*t)+.042*sin(i+3*t);
     return [cos(a)*d1+u*cos(A)-v*sin(A),.013+H*t-.043*t*t,sin(a)*d1+u*sin(A)+v*cos(A)];
    };
    if(type==='ribbon'||type==='fanleaf'){
     s.patch(lite?6:10,S,(t,b)=>{
      const R=w*(type==='fanleaf'?pow(t,.74)*min(1,sqrt((1-t)*11)):min(1,6*sqrt(1-t)));
      return pt(t,R*cos(b),.004*sin(b)+R*.17*cos(b)**2);
     },wall);
    }else if(type==='noodle'){
     tube([pt(0),pt(.33),pt(.67),pt(1)],w,wall,.58);
    }else{
     tube([pt(0),pt(.4),pt(.77),pt(1)],.008,wall,.38);
     const count=type==='oval'?3:type==='feather'?11:type==='frond'?8:7;
     for(let j=1;j<=count;j++){
      const t=.06+.89*j/count;
      if(type==='grape')for(let k=0;k<3;k++)ell(pt(t,cos(2*k+j)*w,sin(2*k+j)*w),w,w*1.15,w,r,9);
      else if(type==='cone')tube([pt(t),pt(t+.058,.058*cos(j*3),.041*sin(j))],.009,r,4.1);
      else for(let sign of [-1,1]){
       const L=type==='frond'?.134:type==='oval'?.094:.08;
       s.patch(lite?5:8,lite?5:9,(q,b)=>pt(t+q*.086,q*L*sign+.005*sin(b),cos(b)*w*sin(q*PI)),wall);
      }
     }
    }
   }
  }
 }else {
  const bead=type==='pearl',flower=type==='flower',cups=type==='cups',mat=type==='carpet';
  const cap=mat?.06:h*(bead?.49:cups?.61:.43);
  ell([0,cap*.49,0],.38,cap*.56,.38,r,30);
  const count=lite?round(n*.64):n;
  for(let j=0;j<count;j++){
   const a=seed(j),d=sqrt((j+.5)/count),y=cap*(.87-.21*d*d);
   const tipH=h*(.88+.11*sin(8*a))+.045*(1-d),p=rad(a,d*.4,tipH);
   if(bead)ell(rad(a,d*.37,tipH*.69),w*1.22,h*.27,w,wall,14);
   else {
    tube([rad(a,d*.31,y-.03),rad(a-.09,d*.36,(tipH+y)*.48),p],w*.85,wall,cups?1.03:.55);
    if(flower||cups){
     ell(p,w,.012,w,tip,9);
     ell([p[0],p[1]+.013,p[2]],w*.47,.007,w*.47,base,9);
     if(flower&&!lite)for(let i=0;i<7;i++)ell([p[0]+w*cos(i*tau/7),p[1]+.01,p[2]+w*sin(i*tau/7)],.011,.017,.011,tip,6);
    }else if(type==='bubble'||type==='hammer')ell(p,w*(type==='hammer'?2.1:1.44),w*1.15,w*1.17,tip,11);
   }
  }
  if(!cups)flexAmp=.07;
 }
 const m=s.mesh(g,{side:THREE.DoubleSide,shininess:cat==='貝'?31:9});
 if(flexAmp)return flex(m,0,(x,y,z)=>[flexAmp*max(0,y-.031),x*2+y*3.1+z*1.7],1.05);
 if(cat==='ヒトデ'){
  // Very slow, out-of-phase lifting at the tips. Keep the central disk fixed.
  return flex(m,1,(x,y,z)=>[.056*max(0,hypot(x,z)-.32),5*x-6*z],.64);
 }
 if(cat==='ウニ'&&type!=='dollar'){
  // The spherical test stays still while the tips of the spines sway.
  return flex(m,2,(x,y,z)=>[.073*max(0,hypot(x,y-h-.01,z)-h),8*x+2*y-5*z],1.28);
 }
 if(cat==='貝'&&!['limpet','abalone','chiton'].includes(type)){
  // A tiny opening from the hinge, or a ripple in the giant clam's mantle.
  const mantle=type==='clam';
  return flex(m,1,(x,y,z)=>[mantle?.17*max(0,y-h*.81):.034*(x+.52)*max(0,y-.78*h),mantle?6*x+7*z:0],.85);
 }
 if(cat==='貝'||type==='dollar'){
  // The foot (or sand dollar podia) moves under the hard plates.
  const tissue=new Skin(),length=type==='chiton'?.41:.45,level=type==='chiton'?h*.14:.01;
  tissue.ell(0,level,0,length,.026,w*.88,mix(base,U,.32),24);
  return flex(tissue.mesh(g),0,(x,y,z)=>[.011*(.85+.53*sin(8*x)),10*x+3*z],1.27);
 }
 // Living tissue over a fixed coral skeleton. Grow from points on the mesh itself.
 const polyps=new Skin(),used=[];
 const stride=max(1,floor(s.v.length/3*.61803399)),len=s.v.length/3;
 for(let j=0;j<180&&used.length<(lite?10:32);j++){
  const i=3*((j*stride)%len),x=s.v[i],y=s.v[i+1],z=s.v[i+2];
  if(y<h*.38||used.some(([a,b,c])=>(x-a)**2+(y-b)**2+(z-c)**2<.002))continue;
  used.push([x,y,z]);
  const p=.0079+.0035*sin(3*j);
  polyps.ell(x,y+.002,z,p,p*1.6,p,mix(tip,U,.41),lite?5:8);
 }
 return flex(polyps.mesh(g),1,(x,y,z)=>[.0035,8*x+5*z],1.38);
}
});
