// Country is the operator's country at loss, using modern ISO codes.
// Only exact:true uses published references. Other markers show broad regions.
// Depth is a separate historical estimate, not a navigational measurement.
// Sources, unit conversions and limits of the evidence in WRECKS-ATLANTIC.md.
window.AtlanticWrecks=[
 {
  id:'atl-hera',country:'DE',ship:'sail',ja:'帆船 ヘラ',en:'Hera',
  lat:49.9,lon:-5,depth:18,length:85,year:1914,
  bearing:['北（船首と船尾が分かれ、ともに北向き）','North (both separated ends face north)'],
  region:['イギリス・コーンウォール沖','Off Cornwall, Britain'],
  note:["南米のチリから、硝石という鉱物を運んでいました。","Hera carried a cargo of nitrate from Chile in South America."],
  story:["四本の帆柱で風を受け、船体には鋼を使っていました。","Four masts carried the sails that moved its steel hull across the ocean."],
  attitude:null,source:'Divernet',url:'https://divernet.com/scuba-diving/above-18m-exploring-the-hera-wreck/'
 },
 {
  id:'atl-a3',country:'GB',ship:'sub',ja:'潜水艦 A3',en:'HM Submarine A3',
  lat:50,lon:-2,depth:39,length:34,year:1912,
  region:['イギリス・ドーセット沖','Off Dorset, Britain'],
  note:["イギリスのソレント海峡で、ほかの船といっしょに訓練をしました。","A3 trained alongside other ships in the Solent off southern England."],
  serviceUrl:"https://historicengland.org.uk/images-books/publications/hms-a1-conservation-statement-and-management-plan/9165-hms-m-a1-csmp/#page=39",
  story:["イギリスでまだ潜水艦が珍しかったころの一隻です。船の形を細長くして、水の中で速く進めるように工夫しました。","An early British submarine. Designers shaped the long, tapered hull to help it move faster through water."],
  attitude:['船底を下にしている','Upright'],source:'Historic England',url:'https://historicengland.org.uk/listing/the-list/list-entry/1422537'
 },
 {
  id:'atl-m2',country:'GB',ship:'sub',ja:'潜水艦 M2',en:'HMS M2',
  lat:50+34.610/60,lon:-(2+33.985/60),exact:true,depth:31,length:90.1,year:1932,
  bearing:['北','North'],
  region:['イギリス・ライム湾周辺','Lyme Bay region, Britain'],
  note:["小さな水上飛行機をしまう部屋と、飛び立つための道具をそなえた潜水艦です。","M2 had a hangar for a small seaplane and equipment to launch it from the deck."],
  serviceUrl:"https://sccd.royalnavy.mod.uk/-/media/rnweb/navynews/archivepdfs/2000s/2007/navy-news-september-2007-issue-638.pdf#page=13",
  story:["飛行機は翼が上下に二つあり、二人が乗れました。","The little seaplane had two seats and two sets of wings, one above the other."],
  attitude:['船底を下にしている','Upright'],source:'Deeper Dorset',url:'https://deeperdorset.co.uk/wreck/hms-m2/'
 },
 {
  id:'atl-dresden',country:'DE',ship:'naval',ja:'軽巡洋艦 ドレスデン',en:'SMS Dresden',
  lat:58+52.943/60,lon:-(3+8.455/60),exact:true,depth:39,length:155.5,year:1919,
  bearing:['西から北北西の間','Between west and north-northwest'],
  region:['イギリス・オークニー諸島','Orkney Islands, Britain'],
  note:["1918年にドイツの大洋艦隊に加わり、ほかの船と海に出た巡洋艦です。","This cruiser joined Germany’s High Seas Fleet in 1918."],
  serviceUrl:"https://www.scapaflowwrecks.com/wrecks/dresden/index.php",
  story:["第一次世界大戦の休戦後、スコットランドの島々に集められたドイツの船です。近くには、同じ日に沈んだ船がほかにもあります。","This German cruiser came to the Scottish islands after the First World War armistice. Other ships nearby sank on the same day."],
  attitude:['左側を下にして横倒し','On its port side'],source:'Historic Environment Scotland',url:'https://portal.historicenvironment.scot/apex/f?p=1505:300:::::VIEWTYPE,VIEWREF:designation,SM9308'
 },
 {
  id:'atl-unity',country:'GB',ship:'fishing',ja:'漁船 ユニティ',en:'Unity',
  lat:57.9,lon:-3,depth:21,length:24.4,year:1996,
  bearing:['北東','Northeast'],
  region:['スコットランド・マレー湾','Moray Firth, Scotland'],
  note:["もとはマウント・ロイヤルという名前で、魚をとるための船でした。","Unity began its fishing career under the name Mount Royal."],
  story:["名前が何度か変わった船です。引退してエンジンを外し、別の船に引かれているときに沈みました。","The ship changed names several times. After retirement its engine was removed, and it sank while under tow."],
  attitude:['船底を下にして左へ傾く','Upright with a list to port'],source:'Scottish Shipwrecks',url:'https://www.scottishshipwrecks.com/unity/'
 },
 {
  id:'atl-mannell',country:'GB',ship:'fishing',ja:'漁船 ウィリアム・マネル',en:'William Mannell',
  lat:55.6,lon:-7.3,depth:29,length:38,year:1949,
  bearing:['岸の方角','Towards the shore'],
  region:['アイルランド・ドニゴール沖','Off Donegal, Ireland'],
  note:["漁に使うトロール漁船ですが、戦争中は仲間の船を守ったり機雷を取りのぞいたりしました。","This fishing trawler also worked as an escort and a minesweeper during wartime."],
  story:["イギリスの漁師が網を引いて魚をとった蒸気船です。甲板には、重い網を引き上げるために使った巻き上げ機が残っています。","British fishers used this steam trawler to tow nets. A winch on deck helped the crew haul in their heavy fishing gear."],
  attitude:null,source:'Divernet',url:'https://divernet.com/scuba-diving/wreck-tours/wreck-tour-136-the-william-mannell/'
 },
 {
  id:'atl-colombian',country:'GB',ship:'cargo',ja:'貨物船 コロンビアン',en:'Colombian',
  lat:48.5,lon:-5.6,depth:63,length:76,year:1865,
  region:['フランス・ブルターニュ沖','Off Brittany, France'],
  note:["中米の市場に並ぶお皿など、海の向こうで売る品物を運びました。","Colombian carried goods overseas, including plates for markets in Central America."],
  serviceUrl:"https://archeologie.culture.gouv.fr/archeo-sous-marine/en/colombian-1865-finistere",
  story:["お皿の裏にある作り手の名前が、昔の貿易を調べる手がかりになります。","Makers’ marks on the backs of the plates help researchers trace old trading links."],
  attitude:null,source:'Ministère de la Culture',url:'https://archeologie.culture.gouv.fr/archeo-sous-marine/fr/le-colombian-1865-finistere'
 },
 {
  id:'atl-vendemiaire',country:'FR',ship:'sub',ja:'潜水艦 ヴァンデミエール',en:'Vendémiaire',
  lat:49.9,lon:-2.2,depth:72,length:51.1,year:1912,
  region:['フランス・コタンタン半島沖','Off the Cotentin Peninsula, France'],
  note:["1912年、フランスのコタンタン半島の沖で訓練に参加した潜水艦です。","This submarine took part in exercises off France’s Cotentin Peninsula in 1912."],
  story:["漁師の話と、音で海底を調べる機械が発見の手がかりです。残っていた設計図と海底の船を見比べて、名前を確かめました。","A fisher’s account and an echo sounder helped locate the submarine. Researchers confirmed its name by comparing the wreck with archived drawings."],
  attitude:null,source:'Ministère de la Culture',url:'https://archeologie.culture.gouv.fr/archeo-sous-marine/fr/le-vendemiaire-1912-cotentin-manche'
 },
 {
  id:'atl-friedrich',country:'DE',ship:'other',ja:'外輪船 フリードリヒ・フランツ2世',en:'Friedrich Franz II',
  lat:54.5,lon:11.8,depth:27,length:40,year:1849,
  region:['バルト海・ドイツ北部沖','Baltic Sea off northern Germany'],
  note:["バルト海を渡り、デンマークのコペンハーゲンまで人と荷物を運びました。","This paddle steamer took passengers and goods across the Baltic to Copenhagen in Denmark."],
  serviceUrl:"https://www.deutsche-flagge.de/de/redaktion/dokumente/dokumente-bsh/bsh_j-bericht_2019-20.pdf#page=36",
  story:["大きな車輪を回し、水をかいて進む蒸気船です。海底にどんな形で車輪が残っていたか、水中ロボットも使って調べました。","Large paddle wheels pushed this steamer through the water. Researchers used an underwater robot to study the wreck, where parts of the wheels remain."],
  attitude:null,source:'WISMAR.FM',url:'https://www.wismar.fm/wismar-schiffsarchaeologe-entdeckt-wrack-eines-schaufelraddampfers/'
 },
 {
  id:'atl-jagaren',country:'SE',ship:'naval',ja:'グレーネ・イェーガレン',en:'Gröne Jägaren',
  lat:59,lon:18.8,depth:30,length:27.4,year:1676,
  region:['バルト海・ストックホルム群島','Stockholm archipelago, Baltic Sea'],
  note:["1676年、スウェーデン海軍の仲間とエーランド島の沖で活動した帆船です。","This sailing ship served with the Swedish fleet off the island of Öland in 1676."],
  story:["船首は海底からおよそ3 mの高さまで残っています。傷みの進んだ船尾にも、火をたいていた場所の跡があります。","The bow still rises almost three metres above the seabed. At the more worn stern, traces of a fireplace survive."],
  attitude:['船底を下にしている','Upright'],source:'Vrak',url:'https://www.vrak.se/en/explore/dive-deep-among-the-wrecks/1600-talet/1676-grone-jagaren'
 },
 {
  id:'atl-anna-maria',country:'SE',ship:'sail',ja:'帆船 アンナ・マリア',en:'Anna Maria',
  lat:59.2,lon:19.1,depth:22,length:38,year:1709,
  bearing:['南','South'],
  region:['バルト海・スウェーデン東岸','Eastern Sweden, Baltic Sea'],
  note:["スウェーデンのストックホルムで荷物を積み、ポルトガルのリスボンへ出発しました。","Anna Maria left Stockholm in Sweden with cargo for Lisbon in Portugal."],
  story:["海が凍り始めたため、春を待つことになった港で沈みました。","Ice blocked the way and it sank in the harbour where it had stopped for the winter."],
  attitude:null,source:'Vrak',url:'https://www.vrak.se/en/explore/dive-deep-among-the-wrecks/1700-talet/1709-anna-maria'
 },
 {
  id:'atl-cedric',country:'SE',ship:'cargo',ja:'貨物船 セドリック',en:'Cedric',
  lat:60.4,lon:19,depth:50,length:69.3,year:1910,
  region:['バルト海・オーランド海周辺','Sea of Åland, Baltic Sea'],
  note:["イギリスのハルで石炭を積み、スウェーデンへ向かいました。","Cedric took on coal in the English port of Hull and set out for Sweden."],
  story:["乗組員の一人が語った記録も残っています。","The story of that voyage survives in the words of a crew member."],
  attitude:['船底を下にしている','Upright'],source:'Vrak',url:'https://www.vrak.se/en/explore/dive-deep-among-the-wrecks/1900-talet/1910-cedric'
 },
 {
  id:'atl-hansa',country:'SE',ship:'passenger',ja:'客船 ハンザ',en:'Hansa',
  lat:58,lon:18.5,depth:100,length:47.9,year:1944,
  region:['バルト海・ゴットランド島周辺','Baltic Sea near Gotland'],
  note:["スウェーデンの本土から、ゴットランド島の町ヴィスビューへ人を運びました。","Hansa carried people from the Swedish mainland to Visby on the island of Gotland."],
  story:["船で鳴らしていた鐘は、今はその町の大聖堂にあります。","Its bell now has a home in the cathedral there."],
  attitude:null,source:'Vrak',url:'https://www.vrak.se/en/explore/dive-deep-among-the-wrecks/1900-talet/1944-hansa'
 },
 {
  id:'atl-u352',country:'DE',ship:'sub',ja:'潜水艦 U-352',en:'U-352',
  lat:34.3,lon:-76.3,depth:34,length:67.1,year:1942,
  bearing:['北東','Northeast'],
  region:['北大西洋・アメリカ東岸','North Atlantic off the eastern United States'],
  note:["北大西洋で、まとまって進む船を探す役目をもった潜水艦です。","U-352 was sent to look for convoys of ships in the North Atlantic."],
  story:["今はイソギンチャクやサンゴがくらしています。魚の群れで、調査の写真に船が写りにくいこともあります。","Anemones and corals live on this German submarine. Sometimes there are so many fish that researchers have trouble photographing the wreck."],
  attitude:['右へ約45度傾く','Listing about 45° to starboard'],source:'NOAA',url:'https://monitor.noaa.gov/shipwrecks/u-352.html'
 },
 {
  id:'atl-caribsea',country:'US',ship:'cargo',ja:'貨物船 カリブシー',en:'Caribsea',
  lat:34.60689,lon:-76.31413,exact:true,depth:27,length:76.5,year:1942,
  region:['北大西洋・ノースカロライナ沖','North Atlantic off North Carolina'],
  note:["一度に約3,600トンものマンガン鉱石を積んで航海しました。","Caribsea sailed with about 3,600 tons of manganese ore in its hold."],
  story:["平らな砂地に残る貨物船です。船のまんなかには、水を熱して蒸気をつくった二つのボイラーと、エンジンが残っています。","This freighter rests on a flat, sandy seabed. In the middle are its engine and two boilers that heated water to make steam."],
  attitude:['船首と船尾は船底が下','Bow and stern upright'],source:'NOAA',url:'https://monitor.noaa.gov/shipwrecks/caribsea.html'
 },
 {
  id:'atl-monitor',country:'US',ship:'naval',ja:'装甲艦 モニター',en:'USS Monitor',
  lat:35.00195,lon:-75.40633,exact:true,depth:70,length:52.7,year:1862,
  bearing:['ほぼ西（約273度）','Nearly west (about 273°)'],
  region:['北大西洋・ハッテラス岬沖','North Atlantic off Cape Hatteras'],
  note:["アメリカの南北戦争のとき、鉄の板で船体を守り、ハンプトンローズで活動しました。","During the American Civil War, Monitor served at Hampton Roads with iron plates protecting its hull."],
  serviceUrl:"https://monitor.noaa.gov/150th/hampton.html",
  story:["鉄でおおった船が嵐の中で沈みました。100年以上たって船が見つかり、周りの海はアメリカで最初の国立海洋保護区になりました。","A storm sank this ironclad. More than a century later its discovery helped create the first national marine sanctuary in the United States."],
  attitude:['船底が上を向いている','Upside down'],source:'NOAA',url:'https://monitor.noaa.gov/shipwrecks/uss_monitor.html'
 }
];
