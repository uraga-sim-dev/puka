// Puka shelf fish. Shapes and bilingual field marks authored here. See LIFE-REEFFISH.md.
(window.PukaLifePacks??=[]).push(({add,Skin,mix,wing,dorsal,low,honey,flex,tau})=>{
// Scientific name | Japanese | English | cm, encounter range (m), habitats, body plan, half depth (% of length), upper/lower/fin pigment, field marks.
const data=`
Trachurus japonicus|マアジ|Japanese jack mackerel|28 5 80 US jack 11 GSW cheekK lineS
Sardinops melanostictus|マイワシ|Japanese sardine|18 3 55 USK herring 9 BSS rowK
Engraulis japonicus|カタクチイワシ|Japanese anchovy|12 2 46 USK anchovy 7 GSS lineW
Konosirus punctatus|コノシロ|Dotted gizzard shad|24 2 25 US herring 14 GSS cheekK rowsK threadS
Etrumeus micropus|ウルメイワシ|Japanese round herring|21 5 50 SKU herring 8 ASS lineS eyeY
Spratelloides gracilis|キビナゴ|Silver-stripe round herring|9 2 18 KOS herring 7 TSS lineW
Sphyraena pinguis|アカカマス|Red barracuda|33 3 45 USK spear 7 HSS lineH
Sphyraena japonica|ヤマトカマス|Japanese barracuda|30 5 42 KSU spear 8 GSW lineY
Scomberomorus niphonius|サワラ|Japanese Spanish mackerel|85 6 80 SUK tuna 8 BSS rowsG
Seriola quinqueradiata|ブリ|Japanese amberjack|81 6 72 UKS jack 11 BSY lineY
Seriola dumerili|カンパチ|Greater amberjack|92 8 95 SKO jack 14 HSY maskK lineH
Seriola aureovittata|ヒラマサ|Yellowtail amberjack|85 6 76 SKU jack 10 GTY lineY
Katsuwonus pelamis|カツオ|Skipjack tuna|58 3 95 KOSMHFL tuna 12 BSS bellyK
Auxis rochei|マルソウダ|Bullet tuna|35 4 52 KSOM tuna 11.8 BSS waveB
Auxis thazard|ヒラソウダ|Frigate tuna|39 6 60 SKO tuna 12 BSG waveK cheekG
Sarda orientalis|ハガツオ|Striped bonito|54 6 78 SKO tuna 10 ASS slantB
Scomber australasicus|ゴマサバ|Blue mackerel|35 4 90 SKO tuna 11 GSS waveK lowerG
Acanthopagrus schlegelii|クロダイ|Black porgy|38 2 46 US bream 18 GSK v6G
Acanthopagrus latus|キチヌ|Yellowfin seabream|34 2 36 SU bream 17 SSY v5H
Evynnis tumifrons|チダイ|Crimson seabream|28 14 82 US bream 18 RWR collarR dotsA
Dentex hypselosomus|キダイ|Yellowback seabream|26 45 130 SU bream 16 PWO crownY
Girella punctata|メジナ|Largescale blackfish|36 3 30 UK bream 19 GGG scaleK
Oplegnathus fasciatus|イシダイ|Barred knifejaw|39 3 45 UKS beak 22 SSK v7K
Oplegnathus punctatus|イシガキダイ|Spotted knifejaw|42 4 48 KOS beak 21 HWH spotsK
Lateolabrax japonicus|スズキ|Japanese seabass|63 2 34 US bass 12 GSW rowK
Parapristipoma trilineatum|イサキ|Chicken grunt|25 8 60 USK grunt 15 HSH h3H
Diagramma pictum|コロダイ|Painted sweetlips|49 4 50 SKU grunt 16 GSG spotsY
Pennahia argentata|シログチ|Silver croaker|26 10 78 US grunt 14 SWS cheekK
Nibea mitsukurii|ニベ|Nibe croaker|37 10 82 US grunt 13 GSH rowsG
Sillago japonica|シロギス|Japanese whiting|21 2 29 US sand 8 HSW lineS
Pseudocaranx dentex|シマアジ|White trevally|52 5 60 USO jack 16 SSY cheekK lineY
Mugil cephalus|ボラ|Flathead grey mullet|43 2 20 USOV mullet 11 GSG h5G
Stephanolepis cirrhifer|カワハギ|Threadsail filefish|23 4 55 US file 22 HSH blotH threadG
Thamnaconus modestus|ウマヅラハギ|Black scraper|30 12 78 SU file 17 GGQ blotG
Canthigaster rivulata|キタマクラ|Brown-lined puffer|12 2 34 UKO puffy 16 GWH h2H dotsA
Takifugu rubripes|トラフグ|Tiger puffer|42 10 72 US puffy 15 GWK flankK blotK
Takifugu alboplumbeus|クサフグ|Grass puffer|14 1 16 US puffy 14 GWS spotsW cheekK
Sebastes inermis|アカメバル|Japanese red seaperch|22 3 32 U rock 17 RHH blotH eyeY
Sebastiscus marmoratus|カサゴ|Marbled rockfish|21 4 58 US rock 16 RHR blotH spotsW
Hexagrammos otakii|アイナメ|Fat greenling|33 3 36 U bass 12 HHH blotG rowsS
Pseudolabrus sieboldi|ホシササノハベラ|Siebold's wrasse|20 3 35 UK wrasse 12 RPO lineP rowW
Halichoeres tenuispinis|ホンベラ|Chinese wrasse|12 2 18 US wrasse 10 GWP cheekK h3Q
Halichoeres poecilopterus|キュウセン|Multicolorfin rainbowfish|20 3 23 US wrasse 12.8 TWG lineK dotsR
Chromis notata|スズメダイ|Pearl-spot chromis|12 4 38 USK damsel 18 HGG saddleW
Neoditrema ransonnetii|オキタナゴ|Ransonnet's surfperch|17 3 32 U bream 13 GSS lineY
Ditrema temminckii|ウミタナゴ|Japanese surfperch|22 2 25 U bream 17 HSH h6G
Paralichthys olivaceus|ヒラメ|Olive flounder|51 10 80 SU flat 20 HHH ringW
Pseudopleuronectes yokohamae|マコガレイ|Marbled flounder|26 5 55 U flat 22 GHG blotH
Chaetodon auriga|トゲチョウチョウウオ|Threadfin butterflyfish|18 2 25 OGFMDR butterfly 24 WWY maskK chevronG threadY
Chaetodon vagabundus|フウライチョウチョウウオ|Vagabond butterflyfish|16 1 19 FOGMD butterfly 23 WWY chevronK maskK tailK
Chaetodon lunula|チョウハン|Raccoon butterflyfish|18 2 27 OHGFM butterfly 25 YOW maskK collarW saddleK
Chaetodon unimaculatus|イッテンチョウチョウウオ|Teardrop butterflyfish|16 3 37 OGH butterfly 24 YWY flankK maskK tailK
Chaetodon trifascialis|ヤリカタギ|Chevron butterflyfish|14 2 19 GOMR butterfly 20 WSY chevronK tailK maskK
Chaetodon ornatissimus|ハナグロチョウチョウウオ|Ornate butterflyfish|17 3 28 GOHF butterfly 26 WWY slantO maskK lipK
Chaetodon melannotus|アケボノチョウチョウウオ|Blackback butterflyfish|15 2 20 GOFR butterfly 24 KWY slantG maskK
Chaetodon ephippium|セグロチョウチョウウオ|Saddle butterflyfish|23 3 29 OFGH butterfly 24 QSY saddleK threadW
Chaetodon kleinii|ミゾレチョウチョウウオ|Klein's butterflyfish|14 5 49 OGFMDR butterfly 25 HYW maskK scaleW
Chaetodon semilarvatus|ゴールデンバタフライフィッシュ|Masked butterflyfish|19 4 25 R butterfly 26 YYY maskB v9O
Chaetodon auripes|チョウチョウウオ|Oriental butterflyfish|17 2 30 UKOS butterfly 23 YYY h8H maskK
Forcipiger flavissimus|フエヤッコダイ|Longnose butterflyfish|18 4 55 HOGFMD needle 20 YYY crownK flankK
Heniochus acuminatus|ハタタテダイ|Longfin bannerfish|19 5 48 OGMD banner 23 WWY v2K plumeW
Pomacanthus imperator|タテジマキンチャクダイ|Emperor angelfish|32 4 49 OGFMDR angel 23 BBY h9Y maskK
Pomacanthus semicirculatus|サザナミヤッコ|Semicircle angelfish|30 4 37 OGFM angel 21 GHQ dotsA rimA
Pomacanthus xanthometopon|アデヤッコ|Blueface angelfish|31 5 40 OGFM angel 22 BBY scaleY maskY
Pomacanthus navarchus|イナズマヤッコ|Bluegirdled angelfish|23 4 31 GF angel 24 OOB flankB
Centropyge bicolor|ソメワケヤッコ|Bicolor angelfish|12 3 23 OFG angel 23 BBY frontY crownB
Centropyge loricula|フレームエンゼルフィッシュ|Flame angelfish|10 5 48 HF angel 21 OOA v5K
Centropyge bispinosa|ルリヤッコ|Coral beauty|9 4 38 OGFM angel 24 BOB v12B
Centropyge ferrugata|アカハラヤッコ|Rusty angelfish|8 7 30 O angel 22 HOB dotsK
Apolemichthys trimaculatus|シテンヤッコ|Threespot angelfish|21 4 41 OFGMD angel 24 YYK crownK lipA
Amphiprion clarkii|クマノミ|Clark's anemonefish|12 2 27 OKGM clown 17 KYY v2W tailW
Amphiprion frenatus|ハマクマノミ|Tomato clownfish|10 1 12 O clown 19 ROR collarW flankH
Amphiprion perideraion|ハナビラクマノミ|Pink skunk clownfish|9 2 18 OGF clown 15 PPW crestW collarW
Amphiprion sandaracinos|セジロクマノミ|Orange skunk clownfish|10 3 17 OG clown 16 OOW crestW
Amphiprion polymnus|トウアカクマノミ|Saddleback clownfish|12 2 19 OG clown 18 KOO saddleW collarW
Amphiprion bicinctus|ツーバンドアネモネフィッシュ|Two-band anemonefish|12 2 24 R clown 18.5 HOO v2W
Chromis viridis|デバスズメダイ|Blue-green chromis|8 1 15 FOGMDR damsel 16 TQQ scaleQ
Chrysiptera cyanea|ルリスズメダイ|Blue devil|7 1 9 OGF damsel 15 AAA faceB
Chrysiptera parasema|シリキルリスズメダイ|Yellowtail blue damselfish|6 2 15 G damsel 18 AAY tailY
Dascyllus aruanus|ミスジリュウキュウスズメダイ|Whitetail dascyllus|8 1 12 OGFMD damsel 23 WWK v3K
Dascyllus trimaculatus|ミツボシクロスズメダイ|Threespot dascyllus|10 2 30 OGFM damsel 21 KKK flankW crownW
Abudefduf vaigiensis|オヤビッチャ|Indo-Pacific sergeant|14 1 17 KOUGFMDR damsel 18 YWS v5K
Abudefduf sexfasciatus|ロクセンスズメダイ|Scissortail sergeant|14 2 17 OGFMD damsel 17 SWS v5K edgeK
Pomacentrus moluccensis|ネッタイスズメダイ|Lemon damselfish|8 2 13 OGF damsel 19 YYY scaleP
Plectroglyphidodon lacrymatus|ルリホシスズメダイ|Whitespotted devil|10 2 13 OGFMD damsel 18 HHS dotsA
Acanthurus triostegus|シマハギ|Convict surgeonfish|19 1 18 FOHGMD tang 19 SWW v6K
Acanthurus leucosternon|パウダーブルーサージョンフィッシュ|Powderblue surgeonfish|23 2 18 MD tang 21 AAY frontK collarW
Acanthurus lineatus|ニジハギ|Lined surgeonfish|28 1 12 OGFMD tang 18 YQK h7A
Acanthurus achilles|アキレスタン|Achilles tang|20 1 10 H tang 22 KKO peduncleO
Acanthurus olivaceus|モンツキハギ|Orangeband surgeonfish|24 4 36 OGFM tang 20 HGK cheekO
Acanthurus sohal|ソハールサージョンフィッシュ|Sohal surgeonfish|32 2 20 R tang 17 SSK h8B cheekO
Zebrasoma velifer|ヒレナガハギ|Sailfin tang|29 2 34 OGHF sail 25 HGY v5W dotsS
Zebrasoma xanthurum|パープルタン|Yellowtail tang|18 3 29 R sail 23 VBY dotsB
Ctenochaetus striatus|サザナミハギ|Striated surgeonfish|21 2 28 FOGMDR tang 18 HHG h9A faceO
Naso unicornis|テングハギ|Bluespine unicornfish|47 4 55 GFOHMDR horn 16 GGQ peduncleA
Naso lituratus|ミヤコテングハギ|Orangespine unicornfish|35 3 43 OGHF tang 15 GGK lipO peduncleO
Parupeneus multifasciatus|オジサン|Manybar goatfish|24 4 37 OGFH goat 13 RSW v4H peduncleK
Mulloidichthys flavolineatus|モンツキアカヒメジ|Yellowstripe goatfish|26 2 41 OGFMH goat 11 SWY lineY flankK
Labroides dimidiatus|ホンソメワケベラ|Bluestreak cleaner wrasse|11 1 25 OKGFMDR wrasse 8 TWW lineK
Thalassoma lunare|オトメベラ|Moon wrasse|23 1 18 OGFMD wrasse 11 TTY faceP tailY
Thalassoma hardwicke|セナスジベラ|Sixbar wrasse|17 2 16 OFGMD wrasse 12 TWT v6K
Halichoeres chrysus|コガネキュウセン|Canary wrasse|10 5 33 OG wrasse 11 YYY saddleK
Gomphosus varius|クギベラ|Bird wrasse|26 2 24 HOGF needle 11 TTA cheekY
Cheilinus undulatus|メガネモチノウオ|Humphead wrasse|130 4 64 GOMR hump 17 TGT mazeA faceK
Bolbometopon muricatum|カンムリブダイ|Green humphead parrotfish|93 4 24 GFO hump 19 GTT crownP scaleS
Scarus ghobban|ヒブダイ|Blue-barred parrotfish|43 3 51 OGMDR beak 15 YSQ v5A
Pseudocheilinus hexataenia|ニセモチノウオ|Sixline wrasse|7 2 27 OGFMDR wrasse 14 VOT h6O peduncleK
Balistoides conspicillum|モンガラカワハギ|Clown triggerfish|34 5 52 GOMD trigger 21 KKO coinsW lipO crownY
Balistoides viridescens|ゴマモンガラ|Titan triggerfish|52 2 44 GOMDR trigger 20 YHG scaleK lipK rimK
Rhinecanthus aculeatus|ムラサメモンガラ|Lagoon triggerfish|21 1 11 FOGMD trigger 17 HWS maskA wedgeK lipY
Rhinecanthus rectangulus|タスキモンガラ|Reef triggerfish|21 2 17 HOGF trigger 18 HWB wedgeK maskK lipA
Odonus niger|アカモンガラ|Redtooth triggerfish|31 5 48 GOMDR trigger 19 BBV lipR edgeA
Melichthys niger|クロモンガラ|Black durgon|31 3 33 HFMCB trigger 18 KKK rimQ
Cantherhines dumerilii|ハクセイハギ|Whitespotted filefish|27 4 33 GOFH file 19 GGY v6H spotsW
Arothron hispidus|サザナミフグ|White-spotted puffer|31 2 28 OHGFMDR puffy 16 HWH spotsW collarK
Arothron stellatus|モヨウフグ|Starry puffer|62 4 45 GMODR puffy 14 SWS dotsK
Arothron mappa|ケショウフグ|Map puffer|43 5 31 OGM puffy 18 YWS mazeK
Diodon holocanthus|ハリセンボン|Long-spine porcupinefish|29 2 38 OGHFMDCB spiny 20 YWH blotH dotsK
Diodon hystrix|ネズミフグ|Spot-fin porcupinefish|43 4 45 OGHFMCB spiny 17 HWS spotsK
Ostracion cubicus|ミナミハコフグ|Yellow boxfish|8 2 18 OGFMD box 21 YYY spotsK
Ostracion meleagris|クロハコフグ|Whitespotted boxfish|16 3 38 OGHFM box 16 KBH dotsW
Siganus vulpinus|ヒフキアイゴ|Foxface rabbitfish|20 2 18 GOF fox 19 YYY maskK collarW
Lutjanus kasmira|ヨスジフエダイ|Bluestripe snapper|24 4 45 OGFHMDR snapper 16 YYO h4A
Lutjanus quinquelineatus|ロクセンフエダイ|Five-lined snapper|25 4 44 GOFM snapper 15 YYO h5A flankK
Lutjanus bohar|バラフエダイ|Two-spot red snapper|55 6 78 OGFMDR snapper 16 RRH rowW
Lutjanus fulvus|オキフエダイ|Blacktail snapper|28 3 44 FGOH snapper 15 HHK h7Y tailK
Lutjanus gibbus|ヒメフエダイ|Humpback red snapper|34 4 48 OGFMD snapper 19 RPR crownH
Caesio teres|ウメイロモドキ|Yellow and blueback fusilier|26 4 36 GOFM jack 13 AAY crestY
Pterocaesio tile|クマザサハナムロ|Dark-banded fusilier|22 4 39 OGFM jack 10.3 TSP lineB
Scolopsis bilineata|フタスジタマガシラ|Two-lined monocle bream|17 3 30 FOG snapper 15 GWW ribbonW
Plectorhinchus vittatus|ムスジコショウダイ|Oriental sweetlips|42 5 44 OGFM grunt 18 WSY h6K spotsK
Epinephelus merra|カンモンハタ|Honeycomb grouper|21 2 28 OGFMD grouper 14 HSH scaleH
Epinephelus fasciatus|アカハタ|Blacktip grouper|27 5 64 OGMDR grouper 15 RPR v5H rimK
Cephalopholis miniata|ユカタハタ|Coral hind|31 5 51 GOMDR grouper 16 ROR dotsA
Plectropomus leopardus|スジアラ|Leopard coralgrouper|53 4 50 GO grouper 13 ROR spotsA
Variola louti|バラハタ|Yellow-edged lyretail|47 6 62 OGMDR grouper 14 RPO spotsP edgeY
Epinephelus lanceolatus|タマカイ|Giant grouper|160 4 65 GOM grouper 17 HHH blotK spotsS
Epinephelus bruneus|クエ|Longtooth grouper|84 10 74 SUK grouper 16 HGG v6H
Epinephelus akaara|キジハタ|Hong Kong grouper|33 5 57 SU grouper 15 HPH spotsO saddleK
Sphyraena barracuda|オニカマス|Great barracuda|108 2 57 FGOHMDCRB spear 7 GSS blotG lowerK
Caranx ignobilis|ロウニンアジ|Giant trevally|84 3 63 OGFHMDR jack 16 GSG scaleG
Caranx melampygus|カスミアジ|Bluefin trevally|51 3 49 OGFMHDR jack 15 GSA spotsA
Caranx sexfasciatus|ギンガメアジ|Bigeye trevally|54 4 60 GOHFMDR jack 15 SSG eyeS cheekK
Elagatis bipinnulata|ツムブリ|Rainbow runner|77 3 65 KOGHFMDCB jack 9 TSA h2A lineY
Gnathanodon speciosus|コガネシマアジ|Golden trevally|29 2 34 GOMDR jack 16 YYY v8K
Thunnus albacares|キハダ|Yellowfin tuna|136 5 160 HKOMFLCEJ tuna 11 BSY lineY streamerY
Thunnus alalunga|ビンナガ|Albacore|88 12 140 KHJEL tuna 13 BSG wingG
Thunnus obesus|メバチ|Bigeye tuna|127 17 170 HKOELJ tuna 14 BSY eyeS
Thunnus thynnus|タイセイヨウクロマグロ|Atlantic bluefin tuna|194 7 155 VBZ tuna 15 BSH rowsS
Acanthocybium solandri|カマスサワラ|Wahoo|123 4 96 HOFMCB tuna 8 ASS v15A
Rachycentron canadum|スギ|Cobia|98 3 62 OSKMCB bass 9 HHG h2W
Xiphias gladius|メカジキ|Swordfish|238 8 170 KHMEZV bill 9 BSG crestB
Makaira nigricans|クロカジキ|Blue marlin|266 5 120 HKMEZC bill 11 BSA v11Q
Echeneis naucrates|コバンザメ|Live sharksucker|62 2 41 OGFHMDCB remora 7 GSS lineK
Fistularia commersonii|アオヤガラ|Bluespotted cornetfish|88 2 39 OGFMD pipe 4 TGG dotsA filamentW
Aulostomus chinensis|ヘラヤガラ|Chinese trumpetfish|61 3 49 HOGFM pipe 7 HHY v12W peduncleK
Hemiramphus far|ホシザヨリ|Black-barred halfbeak|31 1 6 OGFMR half 6 GSS rowK
Hyporhamphus sajori|サヨリ|Japanese halfbeak|29 1 5 US half 5 TSS lineW
Holacanthus ciliaris|クイーンエンゼルフィッシュ|Queen angelfish|34 4 39 CB angel 24 TYY crownB rimA
Holacanthus tricolor|ロックビューティー|Rock beauty|22 3 42 CB angel 25 KKY frontY
Pomacanthus paru|フレンチエンゼルフィッシュ|French angelfish|31 4 42 CB angel 26 KKK scaleY eyeY
Pomacanthus arcuatus|グレイエンゼルフィッシュ|Gray angelfish|39 4 36 BC angel 25 GGG scaleS lipW
Chaetodon capistratus|ヨツメチョウチョウウオ|Foureye butterflyfish|12 2 22 CB butterfly 23 WWY rearK maskK chevronH
Chaetodon ocellatus|スポットフィンバタフライフィッシュ|Spotfin butterflyfish|14 3 28 BC butterfly 24 WWY maskK saddleK
Acanthurus coeruleus|ブルータン|Atlantic blue tang|24 2 31 BC tang 21 AAA peduncleY h9B
Abudefduf saxatilis|サージェントメジャー|Sergeant major|14 1 15 CB damsel 19 YWS v5K
Chromis cyanea|ブルーリーフクロミス|Blue chromis|11 4 30 CB damsel 17 AAB edgeK crestB
Gramma loreto|ロイヤルグラマ|Royal gramma|7 5 41 C bass 14 VYY frontV saddleK
Gramma melacara|ブラックキャップバスレット|Blackcap basslet|8 18 70 C bass 13 VVV crownK
Lutjanus apodus|-|Schoolmaster|31 3 39 CB snapper 16 HSY v7S
Ocyurus chrysurus|-|Yellowtail snapper|33 5 54 CB jack 12 ASS lineY dotsY
Haemulon sciurus|-|Bluestriped grunt|29 3 30 CB grunt 16 YYB h8A
Haemulon flavolineatum|-|French grunt|21 2 28 CB grunt 17 WWY h5Y slantY
Scarus coeruleus|ブルーパロットフィッシュ|Blue parrotfish|59 3 31 CB beak 16 TQT crownY
Sparisoma viride|ストップライトパロットフィッシュ|Stoplight parrotfish|35 4 42 C beak 17 TTO cheekY edgeR
Epinephelus striatus|ナッソーグルーパー|Nassau grouper|62 5 78 CB grouper 15 HSH v5H saddleK
Lactophrys triqueter|スムーストランクフィッシュ|Smooth trunkfish|19 3 39 CB box 20 KWS spotsW
Diplodus sargus|-|White seabream|24 2 43 V bream 19 SSG v9G tailK
Diplodus vulgaris|-|Common two-banded seabream|22 3 45 VZ bream 18 SSH collarK tailK
Diplodus annularis|-|Annular seabream|15 2 37 V bream 17 SSY tailK
Sparus aurata|ヨーロッパヘダイ|Gilthead seabream|38 2 50 V bream 19 GSG maskY cheekK
Dicentrarchus labrax|ヨーロピアンシーバス|European seabass|54 2 58 V bass 12 GSG cheekK
Oblada melanura|-|Saddled seabream|21 3 30 V bream 14 SGS peduncleK h8G
Boops boops|-|Bogue|22 6 87 VZ bream 11 GSH h4Y eyeY
Mullus surmuletus|-|Striped red mullet|21 6 67 VZ goat 13 RPW lineR h3Y
Mullus barbatus|-|Red mullet|18 12 90 V goat 12 RPW scaleR
Chromis chromis|-|Mediterranean damselfish|11 2 34 V damsel 18 HHK scaleG
Serranus scriba|-|Painted comber|20 3 49 V bass 14 HPO v6K flankV
Serranus cabrilla|-|Comber|24 6 73 VZ bass 13 PHO v8H h3R
Anthias anthias|-|Swallowtail seaperch|18 23 121 VZ jack 15 PPY faceY edgeP
Epinephelus marginatus|-|Dusky grouper|68 7 78 VZ grouper 16 HHY blotY rimW
Spondyliosoma cantharus|-|Black seabream|31 6 68 VZ bream 17 GSG h7H
Dentex dentex|-|Common dentex|44 5 56 V bream 17 QPG dotsA
Pagellus erythrinus|-|Common pandora|27 12 88 V bream 15 PPW dotsS
Sebastes mystinus|ブルーロックフィッシュ|Blue rockfish|32 5 66 NI rock 16 BGB blotG
Sebastes miniatus|バーミリオンロックフィッシュ|Vermilion rockfish|44 23 91 N rock 17 RPR blotG
Sebastes melanops|ブラックロックフィッシュ|Black rockfish|39 6 78 IN rock 16 GSK dotsK
Heterostichus rostratus|-|Giant kelpfish|39 2 25 I bass 8 HYG blotG
Semicossyphus pulcher|カリフォルニアシープヘッド|California sheephead|53 3 46 I hump 16 RRK frontK tailK lipW
Embiotoca lateralis|-|Striped seaperch|27 2 27 I bream 17 POP h8Q
`;
const stations={U:'uraga',K:'kumano',S:'sea-shelf',G:'gbr',F:'fiji',O:'okinawa',D:'seychelles',M:'maldives',R:'red',V:'med',Z:'azores',C:'carib',B:'bermuda',H:'hawaii',J:'sargasso',L:'galapagos',E:'ascension',N:'monterey',I:'habitat_octopus'};
// Original field studies and modelling approximations. See LIFE-REEF-DETAIL.md.
// Nose station, jaw slope, head fullness, dorsal extension, tail fork and tail cadence.
const study=new Map([
 ['Centropyge loricula',[0.437,-0.15,0.038,0.081,0.064,5.76,"オレンジの体に 黒いしま。ひれの うしろに 青むらさきの すじが あるよ。","Notice the black bars on orange and violet streaks at the back of the fins.","https://fishesofaustralia.net.au/Home/species/641"]],
 ['Pomacanthus semicirculatus',[0.419,-0.12,0.186,0.115,0.008,3.68,"体の まんなかに 青い点。おびれに 近づくと 黄色い点に なるよ。","Blue dots across the middle turn yellow near the tail. Look for the blue fin rims.","https://fishesofaustralia.net.au/home/species/655"]],
 ['Plectroglyphidodon lacrymatus',[0.449,-0.06,0.109,0.072,0.18,4.99,"こげ茶色の 体に、あおく ひかる 小さな点が あるよ。しっぽの ほうは 色が うすいね。","Tiny iridescent spots stand out on a brown body that fades towards the tail.","https://www.reef.org/sites/default/files/2015Fiji1cheatsheet.pdf#page=2"]],
 ['Chrysiptera parasema',[0.461,-0.03,-0.05,0.058,0.32,6.67,"青い体の どこから 黄色に なるかな。おびれの つけねも よく 見てね。","Follow the bright blue body to the yellow tail. The yellow starts at the tail base.","https://www.marinepia.or.jp/picturebook/fish/entry-11422.html"]],
 ['Melichthys niger',[0.428,-0.176,0.14,0.097,0.62,3.63,"黒っぽい体に 水色の すじ。せなかと おなかの ひれの つけねを さがそう。","Pale blue lines trace the bases of the upper and lower fins on a very dark body.","https://fishesofaustralia.net.au/home/species/764"]],
 ['Rhinecanthus rectangulus',[0.382,-0.349,0.014,0.066,0.105,4.51,"目から ななめに 黒いおび。しっぽの 手前に 黄色い「く」の字を ふたつ さがそう。","Trace the dark diagonal from the eye. Look for two yellow Vs before the dark tail wedge.","https://fishesofaustralia.net.au/Home/species/770"]],
 ['Sebastes melanops',[0.47,0.039,-0.031,0.061,0.143,4.17,"大きな口と 白っぽい おなか。せびれの 黒い点を 見つけよう。","Look for a large mouth, pale belly and black spots in the dorsal fin.","https://myodfw.com/fishing/species/rockfish"]],
 ['Sebastes mystinus',[0.466,0.014,0.135,0.087,0.102,3.53,"目から うしろに 黒い すじが ふたつ。口は 小さめで、せびれに 黒い点が ないよ。","Two dark lines lead back from the eye. The mouth is smaller and the dorsal fin has no spots.","https://wdfw.wa.gov/species-habitats/species/sebastes-mystinus"]],
 ['Sebastiscus marmoratus',[.47,.117,.177,.081,.064,3.61,'赤ちゃ色の まだらの中に 白い点が あるよ。せびれの ぎざぎざも 見てね。','Look for pale speckles among the brown patches and follow the jagged dorsal fin.','https://www.marinepia.or.jp/picturebook/fish/entry-11171.html']],
 ['Sebastes inermis',[.47,.18,.056,.051,.172,4.33,'赤いしまを よこぎる 長いむなびれ。どこまで のびているかな。','Look for the long side fin crossing the red bars. How far back does it reach?','https://www.marinepia.or.jp/picturebook/fish/entry-10969.html']],
 ['Ditrema temminckii',[.47,.036,.078,.047,.295,4.69,'オキタナゴより せなかから おなかまでが ひろいよ。うすいオレンジの むなびれも 見てね。','Compare the deep body with the slender surfperch and find the pale orange side fin.','https://www.aomori-itc.or.jp/soshiki/suisan_sougou/useful/kaisangyorui/jyuuyougyorui.html']],
 ['Neoditrema ransonnetii',[.47,.104,-.022,.041,.615,5.42,'ほそ長い体の オスを 見てね。おびれの 上と下、どちらが 長いかな。','Look at this slender male. Which fork of the tail is longer?','https://www.aomori-itc.or.jp/soshiki/suisan_sougou/useful/kaisangyorui/jyuuyougyorui.html']],
 ['Nibea mitsukurii',[.47,-.145,.081,.064,.106,4.67,'銀色の おなかの 上に、小さい黒い点が ななめに ならぶよ。','Follow the slanted rows of dark dots above the silvery belly.','https://www.seto.or.jp/etc/fish/fish_275.html']],
 ['Dentex hypselosomus',[.47,-.023,.012,.079,.599,5.32,'せなかの ほうに 黄色いもようが 3つ。頭の うしろから かぞえてみよう。','Count the three yellow patches high on the side, starting behind the head.','https://www.marinepia.or.jp/picturebook/fish/entry-11220.html']],
 ['Diagramma pictum',[.47,-.119,.186,.041,.142,3.28,'大人の魚には オレンジの てんてん。小さいころは 黒と黄色の しまなんだよ。','These orange dots belong to the adult. The young fish has black and yellow stripes.','https://churaumi.okinawa/fishbook/00000226/']],
 ['Halichoeres poecilopterus',[.411,.026,-.013,.044,.004,5.86,'このオスの むなびれの うしろに 黒いまるが あるよ。口の先も 少し 出ているね。','Look behind the side fin of this male for a dark spot. Notice the pointed snout and round tail.','https://www.ifarc.metro.tokyo.lg.jp/archive/27%2C1047%2C55%2C227.html']],
 ['Pseudolabrus sieboldi',[.435,-.109,.057,.058,.114,5.56,'赤ちゃ色の体に、白いほしを ちりばめたような もようが あるよ。','Find the little star-like white spots against a reddish brown body.','https://www.marinepia.or.jp/picturebook/fish/entry-11815.html']],
 ['Chaetodon auriga',[.378,-.17,.12,.088,.08,3.9,'せびれの 黒いまるを 見つけたら、そのうしろの 長いいとを たどってね。','Find the dark eye spot and follow the fine thread trailing from the dorsal fin.','https://fishesofaustralia.net.au/home/species/2375']],
 ['Chaetodon vagabundus',[.406,-.22,.03,.092,.16,4.3,'黒いおびが 目と、おびれの つけねと、おびれの 中に あるよ。','Look for three black bands, one across the eye, one at the tail base and one on the tail.','https://fishesofaustralia.net.au/home/species/2405']],
 ['Chaetodon lunula',[.39,-.21,.17,.096,.08,3.7,'目のまわりが 黒い めがねみたい。すぐうしろは 白いよ。','Notice the black mask and the pale band just behind it.','https://fishesofaustralia.net.au/home/species/421']],
 ['Chaetodon unimaculatus',[.403,-.16,.055,.087,.06,4.1,'せなかに ちかいところに、黒いしずくが ひとつあるよ。','Look above the middle of the body for a dark teardrop.','https://fishesofaustralia.net.au/home/species/2404']],
 ['Chaetodon trifascialis',[.382,-.12,-.05,.061,.16,4.65,'ほそい「く」の字の しまを たどって、黒いおびれの 黄色いおびを さがそう。','Follow the chevrons to a yellow band across the dark tail.','https://fishesofaustralia.net.au/home/species/2402']],
 ['Chaetodon ornatissimus',[.416,-.17,.04,.078,.04,3.6,'水色の体を オレンジの ふといしまが ななめに とおっているよ。','Trace the sloping orange stripes across the pale blue body.','https://fishesofaustralia.net.au/home/species/2391']],
 ['Chaetodon melannotus',[.356,-.19,-.03,.054,.13,4.45,'せなかが 黒くて、おなかの ほうには ほそい ななめの線が あるよ。','Look for dark diagonal lines below a black back.','https://fishesofaustralia.net.au/home/species/2386']],
 ['Chaetodon ephippium',[.344,-.23,.16,.103,.12,3.4,'白いふちの 黒いもようと、目の前で くぼんだ 長い口を 見てね。','Find the white border of the dark saddle and the dip in front of the eye.','https://fishesofaustralia.net.au/home/species/2380']],
 ['Chaetodon kleinii',[.412,-.09,.015,.064,.15,4.6,'黒いくちびると、体の まんなかの うすい白いおびを さがそう。','Compare the tiny black lips with the pale band midway along the body.','https://fishesofaustralia.net.au/home/species/2383']],
 ['Chaetodon auripes',[.373,-.18,.13,.067,.045,4.12,'黄色い体に ちゃいろい線。頭から おびれのほうに のびているよ。','Trace the brown lines running along the yellow sides.','https://www.marinepia.or.jp/picturebook/fish/entry-11530.html']],
 ['Forcipiger flavissimus',[.208,-.08,.08,.101,.055,3.55,'ほそくて 長い口だね。おびれの 手前で 下のひれに 黒いまるが あるよ。','Follow the long snout, then look for a black spot on the lower fin near the tail.','https://fishesofaustralia.net.au/home/species/2410']],
 ['Heniochus acuminatus',[.375,-.23,.07,.125,.16,3.7,'白いはたのような せびれの下に 黒いおびが 2本あるよ。','Count the two dark bands below the white streamer.','https://fishesofaustralia.net.au/Home/species/427']],
 ['Amphiprion clarkii',[.47,.02,.07,.062,.02,5.2,'白いおびが 頭のうしろと 体に 1本ずつ。おびれも 白いね。','Find the two broad white bars and the white tail of this fish.','https://churaumi.okinawa/fishbook/00000344/']],
 ['Amphiprion frenatus',[.47,.06,.13,.071,.03,4.85,'大人になると、目のうしろに 白いおびを 1本だけ のこすよ。','The adult has one white band just behind the eye.','https://churaumi.okinawa/sp/fishbook/00000312/']],
 ['Amphiprion perideraion',[.47,.04,-.02,.046,.05,6.1,'ピンクの体に 白い線。せなかの ほかに、目のうしろにも ほそいおびが あるよ。','Look for a slim white bar behind the eye as well as a stripe along the back.','https://fishesofaustralia.net.au/home/species/1276']],
 ['Amphiprion sandaracinos',[.47,.08,.095,.062,.01,5.68,'上くちびるから せなかへ 白い線が つづくよ。目のうしろに おびは ないよ。','Follow the white stripe from the upper lip along the back. There is no bar behind the eye.','https://fishesofaustralia.net.au/home/species/1278']],
 ['Amphiprion polymnus',[.47,.065,.02,.084,.025,5.4,'せなかの白いもようは、おなかまで とどかないよ。上からも 見てね。','Turn to look down at the white saddle. It stops halfway down the side.','https://fishesofaustralia.net.au/home/species/318']],
 ['Abudefduf vaigiensis',[.47,.018,.07,.062,.51,5.93,'黄色いせなかから、黒いおびが 5本。おびれも 見てね。','Count the five bars below the yellow back, then check the plain tail.','https://fishesofaustralia.net.au/Home/species/310']],
 ['Abudefduf sexfasciatus',[.47,.032,-.02,.046,.71,6.03,'体のおびは 5本。はさみみたいな おびれの 上と下にも 黒い線が あるよ。','Find five bars on the body and a dark streak on each fork of the tail.','https://fishesofaustralia.net.au/Home/species/308']],
 ['Dascyllus aruanus',[.47,.023,.13,.089,.26,6.1,'白い体に 黒いおびが 3本。いちばん前の おびは 目を とおるよ。','Count three dark bars. The first one crosses the eye.','https://churaumi.okinawa/fishbook/00000099/']],
 ['Dascyllus trimaculatus',[.47,.08,.09,.071,.32,5.65,'小さいころは、頭に ひとつ、体の右と左に ひとつずつ 白いまるが あるよ。','Look at this young fish from both sides. There is one pale spot on top and one on each side.','https://churaumi.okinawa/sp/fishbook/1593335599/']],
 ['Lutjanus kasmira',[.47,.04,-.055,.054,.44,5.25,'青い線が 4本。白っぽい おなかの ところで 線が おわるよ。','Count four bright blue lines above the pale belly.','https://fishesofaustralia.net.au/home/species/559']],
 ['Lutjanus quinquelineatus',[.47,.029,.075,.078,.29,5.43,'青い線を 5本 さがそう。おびれに ちかいほうには 黒いまるも あるよ。','Find the five blue stripes and the dark spot high on the back.','https://fishesofaustralia.net.au/Home/species/563']],
 ['Lutjanus fulvus',[.47,.052,-.01,.053,.52,5.06,'黒っぽい おびれと せびれの 白いふちを たどってみよう。','Trace the white edges on the dark tail and dorsal fin.','https://fishesofaustralia.net.au/home/species/556']],
 ['Scolopsis bilineata',[.47,-.035,.13,.071,.24,4.79,'目の下から せびれに むかって、白いおびが まがって のびるよ。','Follow the white ribbon curving up from under the eye to the dorsal fin.','https://fishesofaustralia.net.au/home/species/618']],
 ['Pomacanthus xanthometopon',[.47,-.012,.08,.067,.045,4.1,'目を とおる 黄色いおびと、ほっぺの あみのような 青い線を 見てね。','Look for a golden eye band and the blue mesh on the cheek.','https://fishesofaustralia.net.au/Home/species/657']],
 ['Centropyge bicolor',[.47,.023,.045,.042,.13,5.03,'頭と おびれは 黄色。目の上に 青いおびが のっているよ。','The head and tail are yellow. Find the splash of blue above the eye.','https://fishesofaustralia.net.au/home/species/638']],
 ['Centropyge bispinosa',[.47,.036,-.036,.067,.076,5.32,'こい青のふちに かこまれているよ。おびれの まだらも 見てね。','Look for the deep blue border and the irregular dark patches on the tail.','https://churaumi.okinawa/sp/fishbook/1628586066/']],
 ['Apolemichthys trimaculatus',[.47,.018,.146,.102,.037,4.03,'青いくちびると、おでこの 黒いまるが よく見えるかな。下のひれの ふちも 黒いよ。','Find the blue lips, the spot on the forehead and the black edge of the lower fin.','https://fishesofaustralia.net.au/home/species/637']],
 ['Trachurus japonicus',[.47,.036,.028,.053,.7,7.65,'体の よこに ならぶ かたい うろこが「ぜいご」。頭のうしろから おびれまで たどろう。','Follow the row of hard scales from behind the head to the base of the tail.','https://www.marinepia.or.jp/picturebook/fish/entry-11835.html']],
 ['Pseudocaranx dentex',[.47,-.034,.115,.093,.79,5.52,'口から おびれの つけねに むかって、黄色い線が まっすぐ のびるよ。','Trace the golden band from the snout to the base of the forked tail.','https://www.ifarc.metro.tokyo.lg.jp/archive/27%2C1086%2C55%2C227.html']],
 ['Seriola quinqueradiata',[.47,.037,-.055,.074,.88,5.45,'上あごの うしろが かくばっているよ。黄色い線の 下に むなびれが あるね。','Check the squared corner of the upper jaw and the fin below the yellow stripe.','https://www.ifarc.metro.tokyo.lg.jp/archive/27%2C1087%2C55%2C227.html']],
 ['Seriola dumerili',[.47,.014,.093,.097,.72,4.93,'目の上の ななめの線を、上から見てみよう。「八」の字に 見えるかな。','Turn the fish to see the two slanting dark bars above its eyes.','https://www.ifarc.metro.tokyo.lg.jp/archive/27%2C1088%2C55%2C227.html']],
 ['Seriola aureovittata',[.47,.053,-.017,.048,.81,5.87,'上あごの うしろが まるいね。むなびれと 黄色い線が かさなっているよ。','Look for a rounded jaw corner and the fin crossing the yellow stripe.','https://www.pref.mie.lg.jp/suigi/hp/84677017554.htm']],
 ['Caranx ignobilis',[.47,.03,.24,.106,.76,4.35,'おでこが ぐんと もり上がるよ。おびれの 手前の かたい うろこも 見てね。','Notice the steep forehead and the row of hard scales near the tail.','https://fishesofaustralia.net.au/home/species/4268']],
 ['Caranx melampygus',[.47,-.012,-.06,.104,.83,5.75,'とがった口と 青いひれ。体のよこには 青と黒の てんてんが あるよ。','Find the tapered snout, electric blue fins and a dusting of blue and black dots.','https://fishesofaustralia.net.au/Home/species/1652']],
 ['Caranx sexfasciatus',[.47,.066,.088,.062,.68,5.99,'大きな目の うしろにある、えらぶたの 小さい黒いまるを 見つけよう。','Look behind the big eye for a dark spot on the gill cover.','https://fishesofaustralia.net.au/home/species/1654']],
 ['Gnathanodon speciosus',[.47,-.18,-.043,.071,.61,5.77,'小さいころは 黄色い体に 黒いしまが あるよ。頭のしまは 目を とおるね。','Young fish have dark bars on gold. The first bar crosses the eye.','https://fishesofaustralia.net.au/Home/species/4274']],
 ['Katsuwonus pelamis',[.47,.02,.04,.102,.93,6.17,'せびれが 2つ ならんでいるね。おびれの 手前には 小さなひれが いくつも あるよ。','Notice how close the two dorsal fins are. Look for a row of finlets near the tail.','https://fishesofaustralia.net.au/home/species/724']],
 ['Auxis rochei',[.47,.018,.035,.066,.82,7.6,'せなかに たてに ならぶ 黒いすじ。頭の うしろの うろこは、うしろまで はばが ひろいよ。','Find upright bars on the back and a wide strip of scales along the side.','https://fishesofaustralia.net.au/home/species/717']],
 ['Auxis thazard',[.47,.056,-.067,.088,.77,6.86,'せなかの すじは ななめに うねるよ。うろこのある ところが うしろで ほそくなるよ。','Follow the wavy slanted marks and the band of scales that narrows towards the tail.','https://fishesofaustralia.net.au/home/species/718']],
 ['Sarda orientalis',[.47,.07,-.025,.057,.86,6.04,'せなかの ほうに 黒いしまが あるよ。おなかの ほうは 白いね。','Look for stripes on the back and compare them with the pale belly.','https://fishesofaustralia.net.au/home/species/727']],
 ['Scomber australasicus',[.47,.012,-.04,.063,.73,7.26,'せびれと せびれが はなれているね。おなかの ほうに ごまみたいな つぶが あるよ。','The two dorsal fins are far apart. Find the peppery dots on the lower sides.','https://fishesofaustralia.net.au/home/species/2542']],
 ['Scomberomorus niphonius',[.47,.032,-.096,.049,.73,5.2,'ほそ長い体に てんてんが ならぶよ。口のうしろは どこまで あるかな。','Trace the rows of spots along the long body and find the back of the jaw.','https://abchan.fra.go.jp/wpt/wp-content/uploads/2023/08/digest_2005_059.pdf']],
 ['Acanthopagrus schlegelii',[.47,-.011,.094,.087,.34,5.64,'キチヌと くらべてみよう。この魚の おなかの ひれは 黒っぽいね。','Compare the dusky lower fins with the yellow fins of the yellowfin seabream.','https://www.knsk-osaka.jp/zukan/zukan_database/tansui/2150b2c26b1c855/5650b5bec03768a.html']],
 ['Acanthopagrus latus',[.47,-.046,.14,.056,.39,5.3,'おなかの ひれと おびれは 黄色。せびれは ちがう色だね。','Look for yellow lower fins and a yellow tail. Compare them with the darker dorsal fin.','https://www.knsk-osaka.jp/zukan/zukan_database/tansui/2150b2c26b1c855/5650b5bec03768a.html']],
 ['Evynnis tumifrons',[.47,.035,.063,.061,.53,5.75,'えらぶたの ふちが 赤いよ。せびれの 前のほうから 2本の いとが のびるよ。','Find the red edge of the gill cover and two fine rays rising from the dorsal fin.','https://www.marinepia.or.jp/picturebook/fish/entry-11525.html']],
 ['Hexagrammos otakii',[.47,-.034,.065,.046,.0,4.26,'おびれの うしろが まっすぐだね。体の よこには 5本の線が とおるよ。','Check the straight edge of the tail and look for five lateral lines.','https://www.marinepia.or.jp/picturebook/fish/entry-10924.html']],
 ['Lateolabrax japonicus',[.47,.19,-.05,.089,.22,4.8,'大きな口だね。下あごの 先が 上あごよりも 前に 出ているよ。','Look closely at the open end of the wide mouth. The lower jaw sticks out.','https://www.ifarc.metro.tokyo.lg.jp/archive/27%2C948%2C55%2C226.html']],
 ['Engraulis japonicus',[.47,-.023,.077,.041,.45,8.15,'口のうしろの はしは 目より うしろに あるよ。下あごの 先は みじかいね。','The long mouth reaches back behind the eye. Notice the short lower jaw.','https://www.ifarc.metro.tokyo.lg.jp/archive/22%2C7294%2C47.html']],
 ['Spratelloides gracilis',[.47,.024,-.085,.029,.68,8.55,'小さな口から おびれの ほうへ、ぎん色の すじが ひかるよ。','Trace the silvery stripe from the small mouth towards the tail.','https://fishesofaustralia.net.au/Home/species/2069']],
 ['Chromis notata',[.47,.09,-.03,.049,.67,6.04,'せびれの うしろの つけねに、白いしるしが ひとつ 見えるかな。','Look for the white mark at the rear base of the dorsal fin.','https://www.marinepia.or.jp/midokoro/entry-4204.html']],
 ['Acanthurus lineatus',[.47,-.16,.045,.058,.65,4.95,'青い線の ふちは 黒いよ。しまの下の おなかは 白いね。','Follow the dark borders around the blue stripes above a white belly.','https://fishesofaustralia.net.au/home/species/2186']],
 ['Halichoeres chrysus',[.47,.071,-.03,.048,.046,5.8,'黄色い体の上に 見える 黒いまるは、せびれの ところに あるよ。','The dark eye spot sits on the fin above the yellow body.','https://fishesofaustralia.net.au/Home/species/2290']],
 ['Arothron hispidus',[.47,-.067,.013,.056,.015,4.3,'目のまわりの 白いわと、むなびれの つけねの 黒いまるを さがそう。','Find the pale ring around the eye and the dark patch at the base of the side fin.','https://fishesofaustralia.net.au/home/species/845']],
 ['Lutjanus gibbus',[.47,.13,.195,.072,.59,5.09,'おびれが ふたつに わかれているよ。上も 下も 先が まるいね。','Look at the forked tail. Both lobes have rounded tips.','https://fishesofaustralia.net.au/home/species/557']]
]);
const plan={
// beam (%), fork, eye radius (%), fin type, field note
jack:[6,.73,2.9,'twins','おびれが ふたつに わかれているよ。','Look for a deeply forked tail.'],
herring:[4,.56,3.2,'single','ほそくて うすい体だよ。','Look for a thin, narrow body.'],
anchovy:[4,.54,3.3,'single','下あごの 先が みじかいよ。','The lower jaw ends before the upper jaw.'],
spear:[4,.54,2.4,'twins','前に のびた あごを 見てね。','Look at the long jaws.'],
tuna:[7,.87,2.3,'finlet','おびれの 前に 小さなひれが ならぶよ。','Tiny finlets line the body just before the tail.'],
bream:[7,.46,3.3,'saw','せびれの 前のほうが ぎざぎざだよ。','See the serrated front edge of the dorsal fin.'],
beak:[8,.14,2.9,'ridge','口の先が くちばし みたいだね。','Look for a beak-shaped mouth.'],
bass:[7,.22,3.1,'twins','大きな口を よこから 見てね。','Look at the wide mouth from the side.'],
grunt:[7,.32,3.3,'ridge','せなかの カーブに そって ひれが のびるよ。','Follow the long fin along the arched back.'],
sand:[5,.29,3.1,'twins','口の先が 下を むいているね。','The snout tilts down.'],
mullet:[7,.47,2.9,'twins','上から見ると 頭が ひらたいよ。','Its head looks flat from above.'],
file:[5,.04,3.5,'spike','頭の 上の つのを 見つけてね。','Find the spine above the head.'],
puffy:[11,.03,3.8,'rear','ころんと まるい 体をしているよ。','Look for a rounded body.'],
rock:[9,.14,4.2,'saw','大きな目と ぎざぎざの せびれを 見てね。','Notice the big eyes and spiny dorsal fin.'],
wrasse:[5,.07,2.7,'ridge','体に そって 長いせびれが あるよ。','Trace the long dorsal fin along the body.'],
damsel:[6,.53,4.3,'ridge','小さな口と 大きな目を 見てね。','Compare the tiny mouth with the big eyes.'],
flat:[3,.08,2.1,'fringe','ひらたい体の かたがわに 目が ふたつあるよ。','Both eyes are on one side of the flat body.'],
butterfly:[5,.07,3.5,'arch','うすくて まるい体に 小さな口が ついているよ。','Look for a tiny mouth on a flat, round body.'],
needle:[5,.08,3.1,'arch','口の先が ぐんと 長いね。','See how far the mouth sticks out.'],
banner:[5,.19,3.4,'arch','せびれの先が はたみたいに のびるよ。','Look for the streamer on the dorsal fin.'],
angel:[6,.07,3.4,'arch','上下のひれが おびれを はさむよ。','The upper and lower fins frame the tail.'],
clown:[7,.04,3.5,'ridge','おびれの 先が まるいよ。','Notice the rounded edge of the tail.'],
tang:[5,.46,3,'ridge','おびれの つけねが きゅっと ほそいよ。','See how the body narrows just before the tail.'],
sail:[5,.28,2.9,'high','上下の ひれが 大きく ひろがるよ。','Look at the tall upper and lower fins.'],
horn:[6,.45,2.6,'ridge','おでこに つのが あるよ。','Look for the horn on the forehead.'],
goat:[6,.62,3.4,'twins','あごの 下の ひげを ふたつ さがそう。','Find the two barbels under the chin.'],
hump:[9,.13,2.7,'ridge','おでこが もりあがっているね。','Notice the bump on the forehead.'],
trigger:[7,.21,3,'spike','せなかの とがった ひれに ちゅうもく。','Find the stiff spine on the back.'],
spiny:[13,.02,4.4,'rear','体じゅうに 小さな とげが あるよ。','Look for the spines along the body.'],
box:[13,.05,4,'rear','体が はこみたいに かくばっているよ。','Look for angular sides like a little box.'],
fox:[6,.16,3.3,'saw','とがった口と せびれを 見てね。','Look at the pointed snout and dorsal spines.'],
snapper:[7,.35,3,'saw','よこから 口と せびれの 形を 見てね。','Compare the shapes of the mouth and dorsal fin.'],
grouper:[9,.06,2.8,'saw','口が 大きくて 体も ふといよ。','Notice the broad mouth and thick body.'],
bill:[5,.91,2,'bow','上あごが まっすぐ 先まで のびるよ。','Look for a long bill formed by the upper jaw.'],
remora:[5,.21,2.4,'rear','頭の 上に くっつく ところが あるよ。','Look for the suction disc on the head.'],
pipe:[4,.31,2.3,'rear','口が ほそい つつの 形をしているよ。','Look at the tube-shaped snout.'],
half:[4,.51,2.8,'rear','下あごが 上あごより 長いよ。','The lower jaw extends beyond the upper jaw.']
};
const pigment={K:0x172039,S:0xbad6de,W:0xfff9ec,G:0x586974,H:0x946341,R:0xc94439,O:0xf78423,Y:0xffd82d,Q:0x60e9e0,B:0x153c80,A:0x227ad2,T:0x168d80,P:0xf59691,V:0x8647bb};
const notes={
cheek:['ほっぺの しるし','the cheek mark'],row:['ならんだ てんてん','the row of spots'],line:['よこに のびる すじ','the stripe along its side'],rows:['いくすじも ならぶ てんてん','the rows of dots'],thread:['せびれから のびる いと','the thin dorsal thread'],eye:['目の まわりの わ','the ring around the eye'],mask:['目を とおる おび','the band through the eye'],belly:['おなかの しまもよう','the stripes on the belly'],wave:['せなかの なみもよう','the ripples on the back'],slant:['ななめの しま','the slanting stripes'],lower:['おなかの てんてん','the dots on the belly'],collar:['頭の うしろの おび','the band behind the head'],dots:['こまかい てんてん','the fine dots'],crown:['頭の 上の もよう','the mark on top of its head'],scale:['うろこの ふち','the edge of each scale'],spots:['まるい てんてん','the round spots'],blot:['大きな まだらもよう','the irregular patches'],flank:['体の よこの しるし','the patch on its side'],saddle:['せなかの しるし','the mark on its back'],ring:['わっかの もよう','the ring pattern'],chevron:['「く」の字の しま','the V-shaped stripes'],tail:['おびれの 前の おび','the band before the tail'],lip:['口の ふち','the edge of its mouth'],plume:['せびれの かざり','the high dorsal streamer'],rim:['ひれの ふち','the fin edges'],front:['頭と 体の 色の さかい','where the head changes colour'],crest:['せなかの すじ','the line along the back'],face:['かおの すじ','the lines on the face'],edge:['おびれの 上下の すじ','the stripes on the tail lobes'],peduncle:['おびれの つけねの しるし','the spot at the base of the tail'],maze:['まがりくねった すじ','the winding lines'],coins:['おなかの 大きな まる','the large disks on the belly'],wedge:['さんかくの もよう','the triangular patch'],ribbon:['ななめの おび','the slanting band'],streamer:['上下に 長い ひれ','the two long fins'],wing:['長い むなびれ','the long pectoral fin'],filament:['おびれの 先の いと','the tail filament'],rear:['目のような しるし','the eye-like spot near its tail']
};
const {min,max,sin,cos,sqrt,abs,PI}=Math,clamp=t=>max(0,min(t,1));
for(const row of data.trim().split('\n')){
 const [latin,jp,en,params]=row.split('|');
 const [cm,lo,hi,list,key,hh,paint,...marks]=params.split(' ');
 const [beam,fork,iris,fin,jaBody,enBody]=plan[key];
 const parts=marks.map(w=>[w.slice(0,-1),pigment[w.slice(-1)]]);
 const m=Object.fromEntries(parts);
 const [back,belly,edge]=[...paint].map(k=>pigment[k]);
 const id='rf'+latin.replace(' ','_'), sites=[...list].map(k=>stations[k]).join(' ');
 const k=parts[0][0], [a,b]=notes[k]||[k.startsWith('v')?'せなかから おなかへ のびる しま':'口から おびれのほうへ のびる しま',k.startsWith('v')?'the upright bars':'the lengthwise stripes'];
 const detail=study.get(latin),type=detail?({'Caranx sexfasciatus':'bigeye','Abudefduf sexfasciatus':'scissors','Trachurus japonicus':'horse','Engraulis japonicus':'anchovy','Lateolabrax japonicus':'seaBass','Apolemichthys trimaculatus':'threeSpot','Dascyllus trimaculatus':'three'})[latin]||latin.split(' ')[1]:'';
 const jaText=detail?detail[6]:jaBody+a+'を さがしてね。',enText=detail?detail[7]:enBody+' Can you spot '+b+'?';
 const depth=min(+hi, max(+lo, min(list[0]==='F'?8:16,Math.round((+hi- +lo)*.17)+ +lo)));
 add({id,ja:jp==='-'?latin:jp,en,latin,cat:'魚',size:cm/100,min:+lo,max:+hi,depth,sites,jaText,enText,
  url:detail?detail[8]:'https://www.fishbase.se/summary/'+latin.replace(' ','-')+'.html',build});
 function build(g){
  const has=(...classes)=>classes.includes(key);
  // A small fish has a proportionally larger eye and slightly shorter snout.
  // These are drawing conventions, not measurements or a growth model.
  const youth=1/(1+cm/27),H=hh/100,W=beam/100*(1.065-.125*youth),lite=low(),h=new Skin();
  const flat=key==='flat',disc=has('angel','banner','butterfly','sail','tang','damsel','file','box'),fast=has('jack','tuna','bill','spear');
  const nose=detail?detail[0]:has('needle','pipe','bill','half')?.255:has('spear','fox','butterfly','banner','file','sail')?.375:.47;
  const end=-.33,len=nose-end,beak=.49-nose, tilt=detail?detail[1]:has('file','butterfly','fox','sand','sail','trigger','goat')?-.35:has('bass','grouper','spear')?.115:0;
  const fx=clampKey=>clamp((clampKey-end)/len);
  function profile(u){
    const v=1-u,c=max(0,4*u*v),round=has('puffy','spiny','box','clown','grouper');
    const t=(.51+u*.79)*c**(key==='box'?.24:round?.45:disc?.74:.63)+.168*v**4+(beak>.05?.115:0)*u**7;
    const a=t+(has('hump')?.39*Math.exp(-(((u-.819)*12)**2)):0);
    if(detail){
      const swell=detail[2]*Math.exp(-(((u-.785)*6.6)**2));
      const pinched=type==='ephippium'?.15*Math.exp(-(((u-.941)*29)**2)):0;
      const arch=has('clown','angel')?.16*4*u*v:has('jack','tuna')?-.12*v:0;
      return [H*(a*(1+arch+swell)-pinched),W*t*(type==='rochei'?1.27:type==='thazard'?.82:type==='ignobilis'?1.26:1),tilt*H*u**4+H*(swell-pinched)*.63];
    }
    return [H*a,W*t*(has('mullet','bass','grouper')?.53+.97*u:1),tilt*H*u**4];
  }
  const coord=(x,q,s=1)=>{
    const [ry,rz,b]=profile(fx(x));
    return [x,b+ry*q,s*rz*sqrt(max(0,1-q*q))];
  };
  const eyeX=nose-len*((has('spear','sand','fox','file','trigger','pipe','needle')?.24:.154)-youth*.032),eyeY=has('puffy','box','trigger','file','spiny')?.58:.35;
  const [ex,ey,ez]=coord(eyeX,eyeY),er=min(.051,H*.38,iris/100*(m.eye?1.35:1)*(.77+.49*youth));
  const upSide=id.includes('Paralichthys')?1:-1;
  function color(x,y,z,theta,u){
    const v=sin(theta),q=y/H,dark=pigment.K;
    let c=mix(belly,back,(.5+.5*v)**.86);
    if(flat&&upSide*z<0)return pigment.W;
    const spot=(X,Y,r,t=r)=>((x-X)/r)**2+((q-Y)*H/t)**2<1;
    const p=x+.014*sin(y*16), w=abs(cos(x*35));
    if(detail){
      const {W:white,K:black,Y:gold,O:orange,A:blue}=pigment;
      const mask=(width=.052)=>abs(x-ex+.29*(y-ey))<width;
      const arch=abs(sin(35*x+abs(y)*32));
      const bar=abs(x-ex+.108-.038*v), stripe=abs(v-.04);
      const dots=honey(17*x,17*y);
      const dark=0x15253c,ice=0xdef2ff;
      switch(type){
       case 'loricula':
        return (spot(.113,.06,.042,.139)||x<.072&&x>-.251&&abs(cos(38*x+2*y))<.39&&abs(v)<.86)?dark:mix(0xff5b18,0xff9d1a,1-abs(v));
       case 'semicirculatus':
        if(dots<.158)return x<-.147?0xffdb69:0x2563cf;
        return mix(0x44554a,0xabb250,clamp(1-abs(x)*2.75-.23*abs(v)));
       case 'lacrymatus':
        return v>-.32&&dots<.12?0x84deff:mix(0x694639,0xe9cf9e,clamp((-.115-x)*5.3));
       case 'parasema':
        return x<-.246+.035*v?gold:mix(0x0842d9,0x19acfa,.5+.44*v);
       case 'niger':return mix(0x181834,0x1d4947,(v+1)*.47);
       case 'rectangulus':{
        const d=x+.144+.95*abs(y);
        if(abs(d-.047)<.015||abs(d-.096)<.014)return gold;
        if(d<.025||abs(x-ex-.85*(y-ey))<.055)return dark;
        return mix(white,0xc29c5b,clamp(v+.06));
       }
       case 'melanops':return mix(0xe7ebdd,abs(cos(22*x+1.34*v))>.63?0x303646:0x5e6873,clamp(v+.63));
       case 'mystinus':{
        const cheek=x>ex-.176&&x<ex&&
          (abs(y-ey-.28*(x-ex))<.012||abs(y-ey-.74*(x-ex))<.01);
        return cheek?dark:mix(0xb7c8d3,sin(27*x+2*v)+cos(11*v+7*x)>.41?0x233147:0x4a6481,clamp(.73+.52*v));
       }
       case 'auriga':return mask()?dark:x<-.089-.57*y?gold:arch<.42?0x5c6871:white;
       case 'vagabundus':return mask()||abs(x+.235+.041*v)<.033?dark:x>ex&&v>.17&&sin(y*166)>.08?orange:arch<.44?dark:white;
       case 'lunula':
        if(mask(.081)||spot(-.258,.04,.045)||v>.13&&abs(x-.115+.63*y)<.051)return black;
        if(mask(.147)&&x<ex)return white;
        return v>.41?0x975123:v<0&&abs(sin(51*x-54*y))<.34?0x995123:0xffb326;
       case 'unimaculatus':
        if(mask()||abs(x+.235+.02*v)<.027||spot(-.06,.34,.076,.089)||v>.39&&v<.9&&abs(x+.06)<.128*(.91-v))return dark;
        return v>.77?gold:x>.04&&arch<.39?0xffbe59:white;
       case 'trifascialis':return mask(.046)?black:mask(.063)?white:arch<.49?dark:ice;
       case 'ornatissimus':return mask(.024)||abs(x-.212+.045*v)<.017?black:mask(.059)?gold:x<.19&&sin(34*x+32*y)>.01?orange:ice;
       case 'melannotus':return mask()||v>.72||x<-.197&&v>.13?dark:v<-.78||x>ex+.07?gold:abs(sin(x*57+y*55))<.47?dark:white;
       case 'ephippium':{
        const edge=((x+.096)/.19)**2+((v-.96)/.81)**2;
        return edge<.86?black:edge<1.14?white:x>ex-.05+.55*y?orange:v<.01&&abs(sin(15*v+1.2*x))<.33?blue:0xadc8d3;
       }
       case 'kleinii':return mask(.046)?black:x>ex?white:mix(0xd48735,white,.66*clamp(1-abs(x-.031)*8)+.18*Number(dots<.18));
       case 'auripes':return mask()?black:x<ex&&abs(sin(14*v+.73*x))<.44?0x956130:gold;
       case 'flavissimus':return x>.105+.34*y?(y>ey-.006?black:ice):gold;
       case 'acuminatus':return abs(x-.17-.45*y)<.084||abs(x+.117-.46*y)<.082?black:white;
       case 'clarkii':return bar<.051||abs(x+.068+.046*v)<.058||x<-.259?white:x>ex||v<-.62?0xff9d19:0x231e25;
       case 'frenatus':return bar<.032?white:bar<.043?dark:mix(0xfb491e,0x9d2322,clamp((.224-x)*4)*clamp(1.05-v*v));
       case 'perideraion':return bar<.022||v>.93&&x<ex+.035?white:0xffa58e;
       case 'sandaracinos':return v>.866||x>.441&&v>.16?white:0xff8c22;
       case 'polymnus':return bar<.057||v>.1&&abs(x+.068+.054*v)<.057+.115*v?white:x>ex-.012||v<-.73?orange:0x432c29;
       case 'vaigiensis':case 'scissors':{
        const pale=type==='scissors';
        const bars=x<.309&&x>-.298&&abs(sin((x-.244+.029*v)*PI/.125))<(pale?.47:.78);
        return bars?dark:pale?ice:v>.39?gold:mix(ice,0x6ab3be,clamp(.55+v));
       }
       case 'aruanus':return mask(.065)||abs(x-.076+.023*v)<.078||abs(x+.157+.051*v)<.062?dark:white;
       case 'three':return spot(.015,.29,.07)||v>.89&&abs(x-.24)<.067?white:0x20243a;
       case 'kasmira':case 'quinquelineatus':{
        const five=type==='quinquelineatus';
        const level=(v+.054*cos(x*7)+.022*x+.26)/.279;
        if(five&&spot(-.117,.37,.052))return dark;
        if(x<ex+.04&&level>(five?-1.27:-.27)&&level<3.27)return mix(gold,0x1287eb,clamp(1.6-abs(level-Math.round(level))*6.7));
        return !five&&v<-.44?mix(white,pigment.S,.5+.5*sin(v*38)):gold;
       }
       case 'fulvus':return x>ex-.077&&x<ex+.051&&y>ey?gold:mix(c,gold,.08+.16*Number(dots>.33));
       case 'bilineata':{
        const d=abs(v-.02-8*(ex-x)**2);
        return x<ex+.049&&d<.255?(d<.174?white:dark):c;
       }
       case 'xanthometopon':return mask(.049)?gold:x>.162?(honey(x*30,y*30)>.265?0x38caff:0x113774):dots>.245?gold:0x214872;
       case 'bicolor':return v>.27&&abs(x-ex+.037*v)<.064?pigment.B:x>.057?gold:0x143da5;
       case 'bispinosa':return abs(v)>.61||x>ex-.037||x<-.19?0x282169:sin(92*x+1.4*y)>.32?0x5b3778:0xff9642;
       case 'threeSpot':return v>.88&&abs(x-.241)<.045||spot(ex-.15,.3,.035)?black:x>.438?blue:gold;
       case 'horse':return spot(ex-.106,.29,.017)?dark:mix(ice,0x466270,clamp(v+.14));
       case 'dentex':return stripe<.124?gold:spot(ex-.116,.26,.024)?dark:mix(ice,0x234458,clamp(v+.03));
       case 'quinqueradiata':case 'aureovittata':
        return abs(v-(type==='quinqueradiata'?.19:-.06))<(type==='quinqueradiata'?.081:.129)?gold:mix(ice,0x155160,clamp(v+.3));
       case 'dumerili':return v>-.24&&abs(x-ex+.91*(y-ey))<.027?dark:mix(0xd5dddc,0x77573e,clamp(.42+v));
       case 'ignobilis':return mix(ice,0x5b717b,clamp(.38+.8*v));
       case 'melampygus':return v>-.46&&dots<.067?(cos(x*94+y*78)>0?black:blue):mix(0xbef2ff,0x3f8c9f,clamp(v+.32));
       case 'bigeye':return spot(ex-.114,.328,.02)?dark:mix(ice,0x417874,clamp(v+.35));
       case 'speciosus':return abs(sin(34*(x-ex+.046*v)))<.52?dark:gold;
       case 'pelamis':return v<-.075&&abs(sin(v*16+sin(x*32)*.12))<.42?0x617080:mix(ice,0x172a54,clamp(.4+v));
       case 'rochei':case 'thazard':{
        const bullet=type==='rochei';
        if(x<(bullet?.042:.139)&&v>(bullet?.47:.14))return sin(x*(bullet?293:247)+sin(y*108)+(bullet?0:201*y))>.17?dark:0x4386ad;
        return mix(ice,0x294869,clamp(.38+v+.11*Number(dots>.3)));
       }
       case 'orientalis':return v>.06&&abs(sin(19*v-4*x))<.48?black:mix(ice,0x31537a,clamp(.25+v));
       case 'australasicus':return x<.18&&(v>.12?sin(x*99+2.2*sin(52*y))>.06:dots<.068)?dark:mix(ice,0x3b957f,clamp(v+.24));
       case 'niphonius':return x<.21&&dots<.074?0x405272:mix(ice,0x19647e,clamp(v+.12));
       case 'tumifrons':return v>.065&&dots<.045?0x57b7ed:mix(ice,0xd84442,clamp(v+.42));
       case 'otakii':return abs(v)<.815&&abs(sin(v*8+.3*sin(x*10)))<.207?0xecc287:sin(34*x+sin(41*y))+cos(53*y+sin(51*x))>.58?0x5a503e:0x9a7442;
       case 'seaBass':return mix(ice,0x435f65,clamp(v+.33));
       case 'notata':return spot(-.159,.536,.024,.019)?white:c;
       case 'lineatus':return v<-.527?white:abs(sin(v*13+x))<.55?0x339bea:abs(sin(v*13+x))<.806?dark:gold;
       case 'chrysus':return gold;
       case 'hispidus':return spot(ex-.15,-.12,.063)?dark:dots<.078?white:c;
       case 'gibbus':return c;
       case 'marmoratus':{
        const stone=sin(24*x+cos(51*y))+cos(53*y-3*x)+.48*sin(74*x+52*y);
        const freckle=honey(11*x+sin(51*x)*.18,11*y+.16*sin(51*x));
        return freckle<.116&&stone<.39?0xfff4d6:mix(0xd77a47,0x692e28,clamp(.58+.41*stone+.19*v));
       }
       case 'inermis':return mix(0xff9455,0x963432,clamp(.44+.64*cos(43*x+v*.88)+v*.26));
       case 'temminckii':return x>ex&&abs(v-.06)<.34&&abs(abs(v-.06)-.19)<.065?dark:mix(0xf2dbc3,0x9d604e,clamp(.42+v+.07*cos(v*20)));
       case 'ransonnetii':return mix(0xc2cbd2,0x344453,clamp(.62+.66*v+.17*Number(abs(v)>.089)));
       case 'mitsukurii':{
        const fleck=sin(64*(x-.824*y))**2+sin(97*y)**2;
        return x<ex-.081&&v>-.27&&fleck<.429?0x223349:mix(ice,0x60788b,clamp(v+.35));
       }
       case 'hypselosomus':{
        const blot=max(...[.195,.051,-.103].map((cx,i)=>1-((x-cx)/.063)**2-((v-.665+.043*i)/.269)**2));
        return mix(mix(0xffefc9,0xf99061,clamp(v+.46)),0xffda18,clamp(blot*1.79));
       }
       case 'pictum':return honey(x*13.3+.07*sin(y*55),y*13.3+.086*cos(x*27))<.164?0xf98511:mix(0xe9e8e1,0x8698a4,clamp(.49+.52*v));
       case 'poecilopterus':return spot(-.037,.049,.039,.038)?black:abs(v-.07)<.078?0x35423c:v>.81?0xc0d34a:v>.08?0x65884e:abs(sin(19*v))<.32?0xe67540:0xc4e4ae;
       case 'sieboldi':return x<ex-.056&&honey(x*12,y*14+.136*sin(28*x))<.095?white:mix(0xe1926a,0x893326,clamp(.57+.48*v+.13*sin(v*17)));
      }
    }
    for(const [kind,col] of parts){
      if(kind[0]==='v'&&abs(sin((u+.54/(+kind.slice(1)))*PI*+kind.slice(1)))<.52)c=col;
      if(/^h\d/.test(kind)&&abs(q)<.88&&abs(sin((q+.88)/1.76*PI*(+kind.slice(1)+1)))<.44)c=col;
      switch(kind){
      case 'cheek':if(spot(ex-.108,.14,.042))c=col; break;
      case 'line':if(abs(q-.11)<.126)c=col;break;
      case 'row':if(abs(q-.26)<.13&&w>.83&&x<ex-.08)c=col;break;
      case 'rows':case 'lower':case 'dots':case 'spots':case 'scale':case 'ring':case 'coins':{
        const r=kind==='coins'?8:kind==='ring'||kind==='spots'?15:26;
        const pattern=honey(x*r,y*r);
        const show=kind==='coins'?v<-.11:kind==='lower'?v<.02:kind==='rows'?x<ex-.09&&abs(q)<.53:true;
        if(show&&(kind==='scale'?pattern>.407:kind==='ring'?abs(pattern-.29)<.07:pattern<(r===8?.31:r===15?.232:.155)))c=col;
        break;
      }
      case 'mask':if(abs(x-ex-.21*(y-ey))<.052)c=col;break;
      case 'belly':if(q<-.1&&abs(sin(q*15))<.51)c=col;break;
      case 'wave':if(v>.28&&x<.13&&sin(93*x+sin(94*y))>.2)c=col;break;
      case 'slant':if(abs(sin(x*33+y*29))<.42)c=col;break;
      case 'collar':if(abs(p-ex+.115)<.047)c=col;break;
      case 'crown':if(x>ex-.065&&v>.63)c=col;break;
      case 'blot':if(sin(34*x+sin(41*y))+cos(53*y+sin(51*x))>.53)c=col;break;
      case 'flank':if(spot(.005,.08,has('angel','clown')?.165:.068))c=col;break;
      case 'saddle':if(x<-.054&&x>-.207&&v>.26)c=col;break;
      case 'chevron':if(abs(sin(x*42+abs(y)*42))<.36)c=col;break;
      case 'tail':if(x<-.218||key==='hump'&&x<-.089)c=col;break;
      case 'lip':if(x>nose-.052)c=col;break;
      case 'front':if(u>(key==='bass'?.48:.64))c=col;break;
      case 'crest':if(v>.82)c=col;break;
      case 'face':if(x>ex-.105&&sin(124*y+sin(60*x))>.21)c=col; break;
      case 'peduncle':if(spot(-.236,.03,.055,.039))c=col;break;
      case 'maze':if(cos(135*x+3*sin(y*63)+cos(y*35+x*31))>.22)c=col;break;
      case 'wedge':if(x<abs(y)*1.2-.062)c=col;break;
      case 'ribbon':if(abs(y+.43*x-.081)<.033)c=col;break;
      case 'rear':if(spot(-.14,.19,.079))c=pigment.W;if(spot(-.14,.19,.056))c=col;break;
      }
    }
    return c;
  }
  h.patch(lite?14:detail?96:68,lite?31:detail?154:107,(u,a)=>{
    const [ry,rz,b]=profile(u),f=x=>key==='box'?Math.sign(x)*sqrt(abs(x)):x;
    return [end+len*u,b+ry*f(sin(a)),rz*f(cos(a))];
  },color);
  const lead=tilt*H;
  if(beak>.025){
    const p=type==='flavissimus'?.018:key==='bill'?.009:has('pipe','half')?.014:.027;
    if(detail){
      const tint=type==='semicirculatus'?0xf3d690:type==='rectangulus'?0xbcd6dc:type==='kleinii'?pigment.K:type==='ephippium'?pigment.O:type==='flavissimus'?pigment.W:type==='melannotus'?pigment.Y:m.lip||back;
      h.loft([[nose-.12,p*2,p*1.61,lead*.62],[nose-.042,p*1.59,p*1.45,lead*.95],
       [nose+.026,p*.97,p*1.02,lead-.003],[.454,p*.62,p*.74,lead],[.474,p*.79,p*.82,lead+.002],
       [.483,p*.55,p*.66,lead+.002],[.486,.001,.001,lead+.002]],tint);
    }else h.loft([[nose-.105,p*1.48,p*1.55,lead*.67],[nose-.014,p*1.18,p*1.2,lead],[.458,p*.84,p*.85,lead],[.49,key==='bill'?0:p*.95,key==='bill'?0:p,lead]],m.lip||back);
  }
  const lipX=key==='bill'||key==='half'?nose-.016:.459;
  for(const side of [-1,1]){
    const x=lipX-.021;
    if(detail&&beak>.05)h.tube([[.486,lead,.002*side],[.473,lead-.001,(type==='flavissimus'?.015:.022)*side],[.447,lead-.004,(type==='flavissimus'?.013:.019)*side]],.003,pigment.K);
    else if(beak>.05)h.tube([[.49,lead,.002*side],[.463,lead-.003,.016*side],[.45,lead-.008,.014*side]],.002,pigment.K);
    else if(!['quinqueradiata','aureovittata','seaBass','anchovy','niphonius','melanops','mystinus'].includes(type))h.tube([coord(lipX,-.21,side),coord(x,-.22,side),coord(x-(has('bass','grouper','anchovy')?.111:.034),-.17,side)],.004,pigment.K);
    if(key==='goat')h.tube([coord(.411,-.63,side),[.403,-.13,.028*side],[.345,-.192,.058*side],[.257,-.22,.083*side]],.008,pigment.W);
  }
  if(flat){
    for(const q of [.19,-.19])h.ell(...coord(ex,q,upSide),er,er,er*.71,pigment.K);
  }else h.eyes(ex,ey,ez,er,type==='hispidus'?pigment.W:m.eye||pigment.Y);
  const sizeStudy=detail?.[3], butter=has('butterfly','needle','banner'), reeflet=has('clown','damsel','angel');
  function finTone(tint,yFraction,span,dir=1,tail=false){
    if(!detail)return tint;
    const {K,W,Y,A,B,O}=pigment;
    if(type==='niger')return (!tail&&yFraction<.28||tail&&abs(span+.46-.048*(1-yFraction))<.014)?0x7fefff:0x253244;
    if(type==='rectangulus')return mix(0xad9f89,W,.24*yFraction);
    if(type==='parasema')return tail?Y:0x1c66db;
    if(type==='loricula')return !tail&&span>.52?(cos(28*yFraction+4*span)>.19?0x654eff:K):0xf6702e;
    if(type==='semicirculatus')return (tail?span<-.444:yFraction>.80)?0x28a3fc:mix(0x395c57,0x6c8b80,yFraction);
    if(type==='lacrymatus')return tail?0xdac29a:0x846552;
    if(type==='melanops'&&dir>0&&!tail&&honey(10*span,2.5*yFraction)<.22)return 0x070e1e;
    if(tail){
      if(type==='vagabundus')return abs(span+.402)<.029?K:W;
      if(type==='trifascialis')return span<-.438?W:span<-.389?Y:K;
      if(type==='scissors')return abs(span+.323+.159*yFraction)<.028?K:W;
      if(type==='fulvus')return span<-.466+.058*yFraction**2?W:0x382435;
      if(type==='bispinosa')return sin(86*span+cos(19*yFraction))>.16?K:0x544eb4;
      if(type==='polymnus')return span<-.44+.034*yFraction?W:O;
      if(type==='clarkii')return W;
      if(type==='bicolor'||type==='speciosus'||type==='auripes')return Y;
      if(type==='bigeye')return K;
      if(type==='dumerili'&&dir<0&&yFraction>.71)return W;
      if(type==='melampygus')return A;
        if(type==='aruanus')return W;
      if(type==='lunula')return Y;
      if(type==='sandaracinos')return 0xffb45a;
      if(type==='gibbus')return 0xbc362e;
      if(type==='threeSpot')return Y;
    }else{
      if(type==='acuminatus')return span<.45||dir<0&&span>.52?K:Y;
      if(type==='polymnus'&&dir>0&&span>.25&&span<.685)return W;
      if(type==='latus'&&dir>0)return pigment.G;
      if(type==='schlegelii')return K;
      if(type==='fulvus')return dir<0?Y:yFraction>.76?W:0x592636;
      if(type==='threeSpot')return dir<0?(yFraction>.36?K:W):Y;
      if(type==='bicolor')return span<.27?Y:B;
      if(type==='bispinosa')return yFraction>.81?A:0x282169;
      if(type==='melampygus')return A;
      if(type==='bigeye'&&yFraction>.87)return K;
      if(type==='bilineata')return yFraction>.87?W:Y;
      if(type==='lineatus')return yFraction>.74?A:Y;
      if(type==='niphonius'&&dir>0&&span<.2)return K;
      if(type==='unimaculatus'&&span>.74&&span<.86)return K;
      if(type==='aruanus')return K;
      if(type==='chrysus')return Y;
      if(type==='rochei'||type==='thazard')return K;
    }
    if(type==='kasmira'||type==='quinquelineatus'||type==='ornatissimus')return Y;
    if(type==='frenatus')return 0xf44e20;
    return tint;
  }
  const jawAngle=type==='quinqueradiata',jab=type==='aureovittata';
  const finlet=fin==='finlet',scute=type==='horse'||type==='ignobilis',flatEnd=type==='otakii';
  const largeMouth=type==='seaBass'||type==='anchovy'||type==='niphonius';
  if(type==='seaBass')h.ell(.455,.004,0,.059,.011,.018,0xd5e2ed);
  if(type==='anchovy')h.ell(.445,.002,0,.053,.012,.014,0x97b3b4);
  if(type==='speciosus')h.ell(.457,-.037,0,.036,.016,.022,0xffb323);
  for(const s of [-1,1])if(detail){
    if(type==='melanops'||type==='mystinus'){
      const endX=type==='melanops'?.252:.337;
      h.tube([[.462,-.12],[.434,-.20],[.392,-.245],[endX,-.22],[endX-.011,-.115]].map(([x,q])=>coord(x,q,s)),.005,0x192638,7,14,.61);
    }
    if(jawAngle||jab||largeMouth){
      const endX=type==='anchovy'?.232:largeMouth?.267:.291;
      const path=[[.461,-.16],[.421,-.22],[.37,-.32],[.324,-.329]];
      if(jawAngle)path.push([endX,-.33],[endX,-.087],[endX+.029,-.09]);
      else if(jab)path.push([endX,-.262],[endX,-.168],[endX+.022,-.091]);
      else path.push([endX,-.253]);
      h.tube(path.map(([x,q])=>coord(x,q,s)),.005,0x223348,6,16,.52);
    }
    if(scute){
      const pts=type==='horse'?29:13;
      const side=q=>type==='horse'?.33/(1+Math.exp(-19*(q-.026))):.01;
      const x0=type==='horse'?.212:-.089;
      h.tube(Array.from({length:12},(_,j)=>{let x=x0-(x0+.291)*j/11;return coord(x,side(x),s)}),.004,0xe4f4fd,5,25,.72);
      if(!lite)for(let i=0;i<pts;i++){
        const x=x0-(x0+.292)*i/pts,b=side(x);
        h.tube([coord(x+.003,b-.119,s),coord(x-.005,b,s),coord(x+.003,b+.13,s)],.0039,0x5e889a,5,4,.62);
      }
    }
    if(type==='tumifrons')h.tube([.58,.32,-.12,-.48,-.67].map(q=>coord(ex-.104+.039*q*q,q,s)),.009,0xb72a27,7,17,.88);
    if(key==='rock'){
      h.tube([[.466,-.11],[.409,-.17],[.34,-.27],[.286,-.34]].map(([x,q])=>coord(x,q,s)),.0057,0x652e26,7,14,.42);
      h.tube([[.459,-.19],[.413,-.242],[.363,-.318]].map(([x,q])=>coord(x,q,s)),.0065,0xffc481,6,11,.3);
    }
    if(type==='hispidus')h.tube(Array.from({length:23},(_,j)=>coord(ex+.053*cos(j*tau/22),.34+.25*sin(j*tau/22),s)),.008,pigment.W,6,24,1);
    if(!has('puffy','anchovy','herring')){
      const px=key==='jack'?.155:key==='tuna'?.12:.091,yy=coord(px,-.88)[1],shade=type==='latus'?pigment.Y:type==='schlegelii'?pigment.K:edge;
      wing(h,s,[[W*.31,.046,.011,px,yy],[W*.42,.047,.008,px-.057,yy-.024],[W*.63,0,0,px-.13,yy-(fast?.026:.074)]],shade);
    }
  }
  if(type==='tumifrons')for(const x of [.141,.11])h.tube([[x,H*.78,0],[x-.014,H+.019,0],[x-.078,H+.117,0],[x-.161,H+.136,0]],.006,0xf59d81,6,14,.27);

  // Tail lobes taper into the peduncle rather than intersecting a flat disk.
  const split=detail?detail[4]:(has('trigger','grouper')&&m.edge)?.62:fork,L=min(.21,.034+.45*H+.086*split);
  for(const s of [-1,1]){
    const d=s*L;
    if(detail){
      const round=key==='clown'||key==='angel'||['gibbus','marmoratus','poecilopterus','pictum'].includes(type);
      const span=type==='ransonnetii'&&s>0?1.46:round?1.14:fast?1.16:.98;
      const points=flatEnd?[[0,.078,.014,-.401],[d*.52,.071,.005,-.408],[d*.85,.062,.003,-.416],[d,.004,.002,-.468]]:
        round?[[0,.079-.049*split,.014,-.401+.045*split],[d*.37,.078-.023*split,.008,-.404+.016*split],[d*.82,.061-.011*split,.006,-.403-.045*split],[d*.98,.034,.004,-.387-.076*split],[d,.001,.001,-.384-.067*split]]:
        [[0,.083-.049*split,.018,-.395+.043*split],[d*.33,.077-.037*split,.01,-.401+.03*split],[d*.76,.058-.027*split,.005,-.404-.045*split],[d*.94,.025,.003,-.411-.073*split],[d,0,0,-.397-.123*split]];
      dorsal(h,points.map(([y,...r])=>[y*span,...r]),(x,y)=>finTone(mix(edge,pigment.W,.14+.12*cos(y*182)),abs(y)/(span*L),x,s,true),18,7);
    }else dorsal(h,[[0,.104-.055*split,.018,-.395+.061*split],[d*.29,.095-.046*split,.01,-.402+.04*split],[d*.71,.069-.021*split,.007,-.416-.032*split],[d*.92,.026,.004,-.39-.09*split],[d,0,0,-.375-.133*split]],(x,y)=>m.edge&&abs(y)>L*.68?m.edge:mix(edge,pigment.W,.1+.09*cos(y*132)),16,4);
    const span=m.wing?.39:.11+W+.026*youth;
    if(detail){
      const root=ex-.121,rot=jab?0:jawAngle?-.29:-.16;
      const reach=type==='inermis'?.313:type==='rochei'||type==='australasicus'?.11:type==='thazard'?.209:has('jack')?.226:has('butterfly','clown')?.126:.164;
      const lobed=has('butterfly','angel','clown','damsel','puffy');
      const tint=type==='temminckii'?0xf7bd89:type==='inermis'?0xffac69:type==='rochei'||type==='thazard'?pigment.K:type==='clarkii'||type==='polymnus'?pigment.O:jab?0xf2ba45:mix(edge,belly,.49);
      if(key==='rock'){
        const short=type==='marmoratus',L=short?.192:reach;
        const shape=[[0,.018,0],[.29,.031,-.014],[.71,short?.063:.047,-.037],[.9,short?.042:.029,-.041],[1,.001,-.035]];
        h.loft(shape.map(([p,r,dy])=>[root-L*p,r,.009*(1-.86*p),rot*H+dy,s*(W*.88+.093*p)]),
          (x,y,z,t,u)=>mix(tint,short?0x6f321f:0xab3921,.14+.22*(.5+.5*sin(23*sin(t)))+.19*u),0,lite?12:42,5);
      }else wing(h,s,[[W*.66,.023,.016,root,rot*H],[W*1.12,.043,.011,root-.022,rot*H-.009],[span*.68,lobed?.06:.035,.008,root-reach*.64,rot*H-(lobed?.027:.019)],[span*.846,lobed?.041:.014,.004,root-reach*.88,rot*H-(lobed?.056:0)],[span,.001,.001,root-reach,rot*H+(lobed?-.076:.019)]],tint,15,4);
    }else wing(h,s,[[W*.62,.052,.022,ex-.115,-.09*H],[W,.077,.014,ex-.145,-.13*H],[span*.83,.067,.009,ex-.114-span*.78,-.31*H],[span,0,0,ex-.162-span*.89,-.55*H]],mix(edge,back,.28));
    if(!lite)h.tube([.56,.17,-.24,-.54].map(q=>coord(ex-.083-.016*(1-q*q),q,s)),.003,mix(back,pigment.K,.38));
  }
  function blade(start,finish,ht,dir=1,teeth=0){
    h.patch(lite?6:12,lite?11:51,(t,a)=>{
      const x=start+(finish-start)*t, y=coord(x,.92*dir)[1];
      if(detail){
        const rise=(1+sin(a))*.5;
        const lobe=has('jack','tuna')?.61+.63*Math.exp(-((t-.21)**2)/.059):
         has('clown','damsel')?.86+.26*sin(PI*(t-.31)):1+.18*t;
        const radius=ht*lobe*min(1,t*6,(1-t)*6)**.68*(teeth?1-.239*abs(sin(t*PI*teeth)):1);
        const sweep=finlet?.041:has('jack')?.088:.066;
        return [x-sweep*rise*min(1,9*t,9*(1-t)),y+dir*(rise*radius-.015*(1-rise)),.006*cos(a)*min(1,t*8,(1-t)*8)];
      }
      const blade=ht*min(1,t*6,(1-t)*6)*(1+.2*t)*(teeth?1-.29*abs(sin(t*PI*teeth)):1);
      return [x-.045*(sin(a)+1),y+dir*.5*(1+sin(a))*blade,.007*cos(a)*min(1,t*8,(1-t)*8)];
    },(x,y,z,a,t)=>detail?finTone(mix(edge,pigment.W,.13+.125*cos(t*92)),.5+.5*sin(a),t,dir):m.rim&&sin(a)>.72?m.rim:mix(edge,pigment.W,.11+.09*cos(t*59)),dir===1);
  }
  if(detail){
    const h1=sizeStudy;
    if(finlet){
      const close=type==='pelamis'||type==='orientalis'||type==='niphonius',count=type==='australasicus'?5:8;
      blade(.235,close?.026:.117,h1,1,7);blade(close?.023:-.021,-.107,h1*.76);
      blade(-.031,-.126,h1*.65,-1);
      for(const s of [-1,1]){
        const n=count-Number(s===-1&&type==='rochei'),step=.165/n;
        for(let i=0;i<n;i++){
          const x=-.131-step*i,y=coord(x,.86*s)[1];
          dorsal(h,[[y,.018,.004,x],[y+.012*s,.011,.003,x-.006],[y+.022*s,.001,.001,x-.023]],mix(edge,pigment.K,.32),9,2);
        }
      }
    }else if(fin==='twins'&&!flatEnd){
      blade(.176,.058,h1*.72,1,6); blade(.048,-.194,h1,1);blade(.003,-.202,h1*.68,-1);
    }else{
      const start=fin==='rear'?-.068:fin==='single'?.084:butter?.171:.196,stop=fin==='single'?-.078:-.208;
      if(fin==='spike'){
        blade(-.003,-.256,h1);
        h.tube([[.17,coord(.17,.83)[1],0],[.148,H+.04,0],[.08,H+(type==='niger'?.098:.132),0]],.013,edge);
      }else if(type==='marmoratus'){
        blade(.232,-.079,h1,1,12);
        blade(-.038,-.226,h1*.89,1);
        for(let j=0;j<12;j++){
          const x=.212-.023*j,y=coord(x,.956)[1],lift=h1*(.75+.434*sin(.353*j));
          h.tube([[x,y-.032,0],[x-.014,y+lift*.52,0],[x-.057,y+lift,0]],.008,0xad643d,6,6,.17);
        }
      }else if(type==='mitsukurii'){
        blade(.225,.046,h1*1.34,1,9);blade(.076,-.245,h1*.67);
      }else if(type==='temminckii'||type==='ransonnetii'){
        blade(.208,.006,h1*.78,1,8);blade(.044,-.223,h1*1.23);
      }else blade(start,stop,h1,1,fin==='saw'?11:butter?8:0);
      if(type==='auriga'||type==='chrysus'||type==='flavissimus'){
        const rear=type!=='chrysus',dir=type==='flavissimus'?-1:1;
        const x=rear?-.205:.093,y=coord(x+.052,.925*dir)[1]+dir*h1*(dir===1?.58:.43),r=type==='chrysus'?.019:.03;
        h.ell(x,y,0,r,r,.009,pigment.K,18);
      }
      blade(flatEnd?.009:fin==='rear'?-.094:fin==='single'?-.109:0,-.216,butter?h1*.91:reeflet?h1*.84:h1*.63,-1);
    }
  }else if(['twins','bow','finlet'].includes(fin)){blade(.163,.016,fast?.094:.071);blade(-.019,fin==='finlet'?-.135:-.25,.068)}
  else if(fin==='spike'||fin==='rear'){blade(-.035,-.26,.079);if(fin==='spike')h.tube([[.178,coord(.178,.84)[1],0],[.149,H+.051,0],[.089,H+.152,0]],.017,edge)}
  else blade(min(.233,nose-.13),flat?-.31:-.249,fin==='high'?.16:fin==='arch'?.114:fin==='fringe'?.048:.072,1,fin==='saw'?15:0);
  if(!detail)blade(flat?.233:fin==='rear'?-.088:.002,fin==='finlet'?-.144:-.25,fin==='high'?.156:fin==='arch'?.112:.049,-1);
  if(!detail&&fin==='finlet')for(const s of [-1,1])for(let j=0;j<6;j++)blade(-.149-j*.027,-.168-j*.027,.021,s);
  if(type==='auriga')h.tube([[-.114,H*.82,0],[-.164,H+.051,0],[-.323,H+.139,0],[-.463,H+.144,0]],.011,pigment.Y,9,19,.13);
  else if(type==='ephippium')h.tube([[-.065,H*.83,0],[-.108,H+.071,0],[-.222,H+.152,0],[-.373,H+.213,0]],.019,pigment.W,9,19,.16);
  else if(m.thread||m.plume)h.tube([[.03,H*.88,0],[-.044,H+.105,0],[-.154,H+.211,0],[-.364,H+.246,0],[-.49,H+.189,0]],m.plume?.039:.012,m.thread||m.plume,12);
  if(m.streamer)for(const s of [-1,1])h.tube([[0,.083*s,0],[-.104,.174*s,0],[-.213,.221*s,0]],.024,m.streamer);
  if(m.filament)h.tube([[-.39,0,0],[-.505,0,0],[-.674,.008,0]],.004,m.filament);
  if(key==='horn')h.tube([[.244,H*.57,0],[.344,H*.89,0],[.505,H*1.03,0]],.03,back);
  if(key==='remora')h.ell(.275,H*.92,0,.133,.022,.055,(x,y,z)=>abs(cos(x*145))<.56?back:pigment.K,32,30);
  if(key==='beak')h.ell(.453,lead,0,.036,.024,.039,pigment.W);
  if(key==='spiny')for(let i=0;i<(lite?8:14);i++)for(let j=0;j<8;j++){
   const a=tau*(i+.5*(j%2))/(lite?8:14),x=-.173+j*.069,[y,z,b]=profile(fx(x));
   h.tube([[-.023,.9],[0,1.03],[-.046,1.28]].map(([dx,k])=>[x+dx,y*sin(a)*k+b,z*cos(a)*k]),.009,pigment.W,5,4);
  }
  const mesh=h.mesh(g,{shininess:fast?48:23});
  const freq=detail?detail[5]:fast?6.1:has('pipe','box','puffy')?3.3:3.6+1.85/(.61+cm*.01);
  if(detail){
    const stroke=key==='trigger'?.028:fast?finlet?.096:.133:butter?.058:key==='clown'?.082:.071;
    const sway=flex(mesh,2,(x,y,z)=>[stroke*clamp(((fast?.147:.213)-x)/.692)**(fast?2.45:1.78),x*(fast?5:7)+y*.37],freq);
    const fan=flex(mesh,1,(x,y,z)=>[max(0,abs(z)-W*1.12)*(fast?.106:butter?.39:.324),x*2.5+z*.63],freq*(fast?.87:1.52));
    const undulate=key==='trigger'?flex(mesh,2,(x,y,z)=>{
      const fin=x<-.01&&x>-.315&&abs(y)>abs(coord(x,y>0?1:-1)[1]);
      return [fin?.017:.028*clamp((.213-x)/.692)**1.78,fin?x*31:x*7];
    },freq*1.5):null;
    return t=>{(undulate||sway)(t);fan(t);g.rotation.z=(fast?.011:butter?.047:.026)*sin(t*freq*.39);g.rotation.x=fast?0:(key==='clown'?.068:.037)*sin(t*freq*.67)};
  }
  const sway=flex(mesh,2,(x,y,z)=>[(has('pipe','box','puffy')?.038:fast?.123:.081)*clamp((.17-x)/.69)**2,x*5+y*.5],freq);
  const flutter=flex(mesh,1,(x,y,z)=>[max(0,abs(z)-W*1.13)*.16,x*3],freq*1.52);
  return t=>{sway(t);flutter(t);g.rotation.z=.02*sin(t*1.5);if(flat)g.rotation.x=-1.46*upSide};
 }
}
});
