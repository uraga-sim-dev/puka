// Learning cards. All pins are deliberately chosen whole-degree ocean areas.
// They do not describe equipment positions, endpoints, courses or alignments.
// Dates refer to the first stage or start of service described. URLs are bibliography only.
// Supporting sources where the operating year and explanation come from different pages.
// North Sea Link, wind and reservoir storage (National Grid)
// https://www.nationalgrid.com/our-businesses/national-grid-ventures/interconnectors-connecting-cleaner-future/interconnector-customer-portal/north-sea-link-construction
// Basslink, first commercial service (Transend Networks, p. 16, Australian Energy Regulator)
// https://www.aer.gov.au/system/files/Appendix%208%20The%20NOUS%20Group%2C%20Transend%20Networks%2030%2B%20year%20network%20vision%2C%20final%20project%2C%20May%202007.pdf#page=16
// Ichthys, first offshore gas production (INPEX)
// https://www.inpex.com/english/ichthys/index.html
window.NetworkFeatures = [
  {
    id:'net-snet',kind:'observe',ja:'日本海溝海底地震津波観測網（S-net）',en:'Japan Trench observatory (S-net)',
    lat:39,lon:144,areaJa:'東日本の太平洋沖',areaEn:'Pacific east of Japan',
    descJa:'長い筒の中に地震計と水圧計が入っています。海底がゆれた時間をあちこちでくらべると、地震が始まった場所を探せます。',
    descEn:'A cylinder holds instruments for shaking and water pressure. Comparing when the shaking reaches different stations helps locate an earthquake.',
    year:2016,source:'防災科研 / NIED',url:'https://www.seafloor.bosai.go.jp/S-net/'
  },
  {
    id:'net-nnet',kind:'observe',ja:'南海トラフ海底地震津波観測網（N-net）',en:'Nankai Trough observatory (N-net)',
    lat:31,lon:133,areaJa:'高知県沖から日向灘',areaEn:'Off Kochi and the Hyuga Sea, Japan',
    descJa:'沖合と岸に近い海に、地震計と津波計を置いています。津波が通ると、海底を押す海水の重さが変わります。これを水圧計でとらえます。',
    descEn:'Sensors watch for earthquakes and tsunamis offshore and nearer the coast. When a tsunami passes, pressure gauges sense the changing weight of the water overhead.',
    year:2024,source:'防災科研 / NIED',url:'https://www.seafloor.bosai.go.jp/N-net/'
  },
  {
    id:'net-faster', kind:'telecom', ja:'FASTER 海底光ケーブル', en:'FASTER fibre-optic cable',
    lat:35, lon:175, areaJa:'北太平洋の広域', areaEn:'North Pacific region',
    descJa:'光の信号で情報を運ぶ海底ケーブルです。太平洋の両側で、一度にやりとりできるデータの量が増えました。',
    descEn:'Pulses of light carry data through the fibres. FASTER increased the amount of information people could exchange across the Pacific at once.',
    year:2016, source:'NEC', url:'https://www.nec.com/en/press/201606/global_20160629_02.html'
  },
  {
    id:'net-dunant', kind:'telecom', ja:'デュナン海底ケーブル', en:'Dunant cable',
    lat:40, lon:-35, areaJa:'北大西洋の広域', areaEn:'North Atlantic region',
    descJa:'大西洋をこえてデータを運びます。海をわたる通信の道がいくつもあると、情報を届ける道を選べます。',
    descEn:'Dunant carries data across the Atlantic. Having several ways to cross an ocean gives a network more choices for getting a message through.',
    year:2021, source:'Google Cloud', url:'https://cloud.google.com/blog/products/infrastructure/googles-dunant-subsea-cable-is-now-ready-for-service'
  },
  {
    id:'net-palau', kind:'telecom', ja:'パラオの海底通信', en:'Palau Spur',
    lat:5, lon:140, areaJa:'西太平洋の島々の広域', areaEn:'Western Pacific island region',
    descJa:'小さな島々も海底ケーブルで世界の通信網に加わります。パラオでは、新しいケーブルが完成したときに博物館でお祝いをしました。',
    descEn:'An island community can join a worldwide network through a cable under the sea. In Palau, people celebrated the new connection at a museum.',
    year:2017, source:'BSCC / NEC', url:'https://www.nec.com/en/press/201712/global_20171208_01.html'
  },
  {
    id:'net-kitahon', kind:'power', ja:'北本連系設備', en:'Hokkaido–Honshu interconnector',
    lat:42, lon:143, areaJa:'日本北部の広域', areaEn:'Northern Japan region',
    descJa:'海をはさんで電気を送り合うしくみです。日本で初めて高い電圧の直流を使い、北海道と本州の電力網をつなぎました。',
    descEn:'This system lets two regions of Japan share electricity across the sea. It introduced high-voltage direct current to connect the grids of Hokkaido and Honshu.',
    year:1979, source:'J-POWER', url:'https://www.jpower.co.jp/company_info/history/'
  },
  {
    id:'net-nsl', kind:'power', ja:'ノース・シー・リンク', en:'North Sea Link',
    lat:58, lon:3, areaJa:'北海の広域', areaEn:'North Sea region',
    descJa:'風の強い日にたくさん発電できたら、その電気を海の向こうでも使えます。すると、水力発電に使う水をあとにとっておけます。',
    descEn:'On windy days, people across the sea can use surplus wind power. That lets hydroelectric dams keep water in reserve for a calmer day.',
    year:2021, source:'National Grid', url:'https://www.nationalgrid.com/national-grids-north-sea-link-strengthens-electricity-supply-and-repays-its-carbon-cost-just-six'
  },
  {
    id:'net-basslink', kind:'power', ja:'バスリンク', en:'Basslink',
    lat:-40, lon:145, areaJa:'オーストラリア南部の広域', areaEn:'Southern Australian waters',
    descJa:'電気が進む向きはいつも同じでしょうか。タスマニアでは、電気が余ったら送り出し、足りないときには受け取れます。',
    descEn:'Does electricity always travel the same way? Tasmania can send spare electricity to the mainland or receive power when demand rises.',
    year:2006, source:'APA Group', url:'https://www.apa.com.au/operations-and-projects/power/basslink'
  },
  {
    id:'net-langeled', kind:'pipe', ja:'ランゲレッド', en:'Langeled',
    lat:54, lon:4, areaJa:'北海の広域', areaEn:'North Sea region',
    descJa:'海底を通る長い管の中を、天然ガスが流れます。このパイプラインは二つの区間に分けて、それぞれ別の年に使い始めました。',
    descEn:'Natural gas travels inside a long pipe on the seabed. One section began carrying gas in 2006 and the other followed a year later.',
    year:2006, source:'Gassco', url:'https://gassco.eu/en/rorledningsnettverk/langeled-south/'
  },
  {
    id:'net-ichthys', kind:'pipe', ja:'イクシスのガス輸送', en:'Ichthys gas pipeline',
    lat:-12, lon:123, areaJa:'オーストラリア北西沖の広域', areaEn:'Northwestern Australian waters',
    descJa:'海でとれた天然ガスを、管を通して陸の工場に運びます。工場でガスをぐっと冷やすと、液体の「液化天然ガス」になります。',
    descEn:'A pipe carries gas from offshore to a plant on land. Cooling the gas there turns it into a liquid called liquefied natural gas, or LNG.',
    year:2018, source:'INPEX', url:'https://www.inpex.com/english/ichthys/concept.html'
  },
  {
    id:'net-donet', kind:'observe', ja:'ドゥーネット（DONET）', en:'DONET',
    lat:32, lon:136, areaJa:'日本南方の太平洋の広域', areaEn:'Pacific waters south of Japan',
    descJa:'海底のゆれと、水が押す力の変化をはかります。熊野灘で始まった観測のデータは、地震や津波を早く知るために役立ちます。',
    descEn:'Sensors measure seafloor shaking and changes in water pressure. Observations that began in the Kumano Sea help detect earthquakes and tsunamis early.',
    year:2011, source:'JAMSTEC', url:'https://www.jamstec.go.jp/j/kids/press_release/20110826/'
  },
  {
    id:'net-neptune', kind:'observe', ja:'ネプチューン海底観測網', en:'NEPTUNE observatory',
    lat:49, lon:-135, areaJa:'北東太平洋の広域', areaEn:'Northeast Pacific region',
    descJa:'深い海で熱い水がふき出す場所にも、生きものがくらしています。水のようすと生きものを長く見守ることで、海の変化を調べます。',
    descEn:'Life thrives even around hot springs on the deep seafloor. Long records of water conditions and marine life help scientists study changes in the ocean.',
    year:2009, source:'Ocean Networks Canada', url:'https://www.oceannetworks.ca/news-and-stories/stories/onc-welcomes-new-tht-marine-protected-area/'
  },
  {
    id:'net-ormen', kind:'offshore', ja:'オルメン・ランゲのガス田', en:'Ormen Lange gas field',
    lat:65, lon:2, areaJa:'ノルウェー海の広域', areaEn:'Norwegian Sea region',
    descJa:'海底のさらに下から天然ガスを取り出すための設備があります。深い水と海底の地形に合わせて、新しい技術が生まれました。',
    descEn:'Equipment on the seabed collects gas from beneath the ocean floor. Deep water and uneven ground challenged engineers to develop new technology.',
    year:2007, source:'Norwegian Petroleum', url:'https://www.norskpetroleum.no/en/facts/field/ormen-lange'
  },
  {
    id:'net-kaombo', kind:'offshore', ja:'カオンボの油田', en:'Kaombo oil fields',
    lat:-10, lon:6, areaJa:'アフリカ南西沖の広域', areaEn:'Southwestern African waters',
    descJa:'深い海の底で集めた石油を、海に浮かぶ大きな船で処理し、たくわえます。石油を運んでいた船を作りかえて使いました。',
    descEn:'Oil collected from deep below the sea goes to floating vessels for processing and storage. The vessels once carried oil as tankers.',
    year:2018, source:'TotalEnergies', url:'https://totalenergies.com/newsroom/angolas-major-deep-offshore-kaombo-project-comes-stream/?lang=eng'
  }
];
(function(){
 const details={
 snet:['約5,500 km・150か所。筒は長さ226 cm、直径34 cm。2016年度から順に運用を始め、2017年に全域で観測を開始しました。','About 5,500 km and 150 sites. The housing is 226 cm long and 34 cm across. Operations began in fiscal 2016 and reached all areas in 2017.'],
 nnet:['高知県と宮崎県を結ぶ計約1,640 km。装置は長さ2 mあまり、太さ34 cm。沖合のデータは2024年から活用。2025年に全36か所がそろいました。','About 1,640 km between Kochi and Miyazaki. Each unit is just over 2 m long and 34 cm across. Offshore data entered use in 2024. All 36 stations were in place in 2025.'],
 faster:['千葉県・三重県と米国オレゴン州をつなぐ約9,000 km。筒形の中継器が、旅の途中で弱くなった光を強めます。','About 9,000 km from Chiba and Mie in Japan to Oregon in the US. A cylindrical repeater boosts light that has grown faint on its journey.'],
 dunant:['米国バージニアビーチとフランスのサンティレール・ド・リエを結ぶ約6,400 km。陸揚げは、海のケーブルを岸まで引き上げることです。','About 6,400 km between Virginia Beach, USA and Saint-Hilaire-de-Riez, France. A cable landing is where the cable comes ashore.'],
 palau:['パラオとSEA-USを結ぶ枝は約220 km。分岐装置は、海の中で光ファイバーの行き先を分ける道しるべです。','A branch of about 220 km connects Palau with SEA-US. A branching unit lets some fibres travel in a new direction.'],
 kitahon:['北海道と本州の間の海底区間は約43 km。電気を通す芯を、電気を通しにくい材料で包みます。','About 43 km of submarine cable links Hokkaido and Honshu. Insulation surrounds the core that carries electricity.'],
 nsl:['イギリスとノルウェーを結ぶ約720 km。海面から約700 mも下を通るところがあります。','About 720 km between the UK and Norway. Some stretches lie as much as 700 m below the sea.'],
 basslink:['タスマニア州とビクトリア州を結びます。海と陸を合わせて約370 kmです。','About 370 km in all, including sections on land, linking Tasmania with Victoria.'],
 langeled:['ノルウェーとイギリスを結ぶ計1,166 km。区間によって管の太さは約1.1 mと少しずつ違います。','A total of 1,166 km from Norway to the UK. The two sections use slightly different pipe sizes, both about 1.1 m across.'],
 ichthys:['海のガス田からオーストラリアのダーウィンまで約890 km。つなぎ目に注目してみましょう。','About 890 km from the offshore field to Darwin in Australia. Look for the joints between pipes.'],
 donet:['熊野灘と紀伊水道沖に計51か所。地震計はゆれ、水圧計は水が押す力、温度計は水温を調べます。ハイドロフォンは水中の音を聞くマイクです。','51 stations in the Kumano Sea and off the Kii Channel. Sensors measure shaking, water pressure and temperature. A hydrophone is a microphone for underwater sounds.'],
 neptune:['カナダのバンクーバー島沖をめぐる約850 km。カメラで生きものを見守り、音の反射を使う流速計で水の速さや向きを調べます。','An 850 km loop off Vancouver Island, Canada. Cameras watch sea life. An acoustic current profiler uses echoes to measure the speed and direction of moving water.'],
 ormen:['水深800 mから1,100 mをこえる海底に、いくつもの井戸をまとめる台があります。','Frames group several wells together on the seabed, in water from 800 m to over 1,100 m deep.'],
 kaombo:['アンゴラ沖の六つの油田を結ぶ計画です。いくつもの管をまとめて、海の上の船に送ります。','The project links six fields off Angola. Pipes gather the oil and carry it up to vessels at the surface.']
 };
 // Lengths may cover a branch, a marine section or a first-stage trunk.
 // This is an index of regions, never directions along a cable.
 const links={
  faster:['9,000 km','千葉・三重／米国オレゴン州','Chiba and Mie, Japan / Oregon, USA'],
  palau:['220 km','パラオの支線／SEA-US に接続','Palau branch / SEA-US'],
  dunant:['6,400 km','米国バージニア州／フランス西部','Virginia, USA / western France'],
  kitahon:['43 km','北海道／本州（海底区間）','Hokkaido / Honshu (subsea section)'],
  basslink:['290 km','タスマニア州／ビクトリア州（海底区間）','Tasmania / Victoria (subsea section)'],
  nsl:['720 km','イギリス／ノルウェー','United Kingdom / Norway'],
  snet:['5,500 km','千葉・茨城・宮城・岩手・青森など','Chiba, Ibaraki, Miyagi, Iwate, Aomori and others'],
  nnet:['1,640 km','高知・宮崎（沖合から順に運用）','Kochi / Miyazaki (offshore first)'],
  donet:['250 km','三重県（DONET1 の基幹部分）','Mie, Japan (DONET1 trunk only)'],
  neptune:['850 km','カナダ・バンクーバー島','Vancouver Island, Canada'],
  langeled:['1,166 km','ノルウェー／イギリス（南側から運用）','Norway / United Kingdom (south first)'],
  ichthys:['890 km','オーストラリア北西沖／ダーウィン','Off northwestern Australia / Darwin']
 };
 for(const p of window.NetworkFeatures){
  const name=p.id.slice(4);
  p.spec=details[name];
  if(links[name]){
    const [length,ja,en]=links[name];
    p.linkInfo={length,coasts:[ja,en]};
  }
 }
})();
