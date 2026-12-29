// Polar voyages and North Atlantic history. WRECKS-NORTH.md lists field conventions and supporting sources.
// Only exact:true records use a published wreck position. The rest are regional viewpoints.
// The Franklin expedition ships and Investigator have dated abandonment records, not verified sinking years.
window.NorthWrecks = [
  {
    id:"north-hood", country:"GB", ship:"naval", ja:"巡洋戦艦 フッド", en:"HMS Hood",
    lat:63.4, lon:-32.4, depth:2845, length:262.3, year:1941,
    region:["デンマーク海峡・アイスランド西方","Denmark Strait · west of Iceland"],
    note:["深い海から引き上げたフッドの鐘は、専門家の手で大切に保存され、イギリスの海軍博物館に届きました。","Specialists cared for Hood’s bell after it was raised from the deep. It went on display at the National Museum of the Royal Navy."],
    attitude:["中央部は船底が上、船首は左側が下","Middle section inverted, bow on port side"],
    damage:["船首、中央部、船尾の三つの大きな部分に分かれています。","The bow, middle and stern lie in three separate sections."],
    source:"HMS Hood Association", url:"https://hmshood.org.uk/hoodtoday/2001expedition/hood/encrypt.htm"
  },
  {
    id:"north-lusitania", country:"GB", ship:"passenger", ja:"客船 ルシタニア", en:"RMS Lusitania",
    lat:51.4, lon:-8.6, depth:93, length:240, year:1915,
    region:["アイルランド南部・キンセール沖","Southern Ireland · off Kinsale"],
    note:["ニューヨークとリバプールを結んだ船です。調査船から音を送って、長い船体の形がどう変わるかを記録しています。","This liner linked New York and Liverpool. Survey ships use sound to record changes in the shape of the long hull."],
    attitude:["右側を下にして横向き","On its starboard side"], bearing:["北東","Northeast"],
    damage:["船尾の一部が崩れ、船首は海底から高く出ています。","Parts of the stern have collapsed. The bow still rises above the seabed."],
    source:"INFOMAR", url:"https://infomar.ie/rd-and-education/publications/rms-lusitania"
  },
  {
    id:"north-andrea-doria", country:"IT", ship:"passenger", ja:"客船 アンドレア・ドーリア", en:"SS Andrea Doria",
    lat:40.5, lon:-70, depth:76, length:212.4, year:1956,
    region:["北大西洋・ナンタケット島南方","North Atlantic · south of Nantucket"],
    note:["船が沈んだ翌日には、二人のダイバーが海の中の様子を写真におさめました。昔の写真は船の変化を知る手がかりです。","Two divers photographed this liner the day after it sank. Early photographs help us see how the ship has changed."],
    attitude:["右側を下にして横向き","On its starboard side"],
    damage:["年月がたち、船の内部で崩れた場所があります。","Parts of the interior have collapsed over time."],
    source:"Divers Alert Network", url:"https://dan.org/alert-diver/article/remembering-the-andrea-doria/"
  },
  {
    id:"north-endurance", country:"GB", ship:"explorer", ja:"探検船 エンデュアランス", en:"Endurance",
    lat:-68.73917, lon:-52.32972, depth:3008, length:44, year:1915, exact:true,
    region:["南極・ウェッデル海","Antarctica · Weddell Sea"],
    note:["シャクルトンの探検隊28人は、氷の上で過ごす日々を経て全員が生還しました。2022年、海底で船の名前が読めました。","All 28 members of Shackleton’s party survived after camping on the ice. When the ship was found in 2022, its name was still legible."],
    attitude:["船底を下にして直立","Upright"],
    damage:["木の船体がまとまって残り、かじを動かす輪も見えます。","The wooden hull holds together and the ship’s wheel is still visible."],
    source:"Antarctic Treaty Secretariat", url:"https://documents.ats.aq/ATCM46/att/ATCM46_att010_e.pdf#page=16"
  },
  {
    id:"north-erebus", country:"GB", ship:"explorer", ja:"探検船 エレバス", en:"HMS Erebus",
    lat:68.1, lon:-99.2, depth:11, length:36, year:1848, yearLabel:["1848年に下船（沈没年不明）","Abandoned 1848 · sinking year unknown"],
    region:["カナダ北極圏・キングウィリアム島南方","Canadian Arctic · south of King William Island"],
    note:["イヌイットの人たちが伝えてきた話と、音で海底を調べるソナーが、2014年の発見につながりました。","Inuit knowledge passed down over generations and sonar mapping helped the search team find Erebus in 2014."],
    attitude:["ほぼ直立","Nearly upright"],
    damage:["波の影響を受けやすい浅い海で、上の甲板の一部が崩れています。","In shallow water exposed to waves, parts of the upper deck have collapsed."],
    source:"Nattilik Heritage Society / Parks Canada", url:"https://nattilikheritage.ca/wp-content/uploads/2022/10/3.-cis-wet-nhs-final-final_04-dec-2019-copy.pdf#page=15"
  },
  {
    id:"north-terror", country:"GB", ship:"explorer", ja:"探検船 テラー", en:"HMS Terror",
    lat:68.8, lon:-99.6, depth:24, length:34.3, year:1848, yearLabel:["1848年に下船（沈没年不明）","Abandoned 1848 · sinking year unknown"],
    region:["カナダ北極圏・キングウィリアム島西部の海","Canadian Arctic · Terror Bay region"],
    note:["地元のサミー・コグヴィクさんが、氷から突き出た木を見たことを覚えていました。その話が2016年の発見につながりました。","Sammy Kogvik remembered a piece of wood sticking out of the ice. His account helped a search team find Terror in 2016."],
    attitude:["船底を下にして直立","Upright"],
    damage:["船体はよく残り、折れた三本の帆柱も一部が元の場所にあります。","The hull is well preserved. Parts of all three broken masts are still in place."],
    source:"Nattilik Heritage Society / Parks Canada", url:"https://nattilikheritage.ca/wp-content/uploads/2022/10/3.-cis-wet-nhs-final-final_04-dec-2019-copy.pdf#page=15"
  },
  {
    id:"north-investigator", country:"GB", ship:"explorer", ja:"探検船 インヴェスティゲーター", en:"HMS Investigator",
    lat:74.2, lon:-118.9, depth:15, length:36, year:1853, yearLabel:["1853年に下船（沈没年不明）","Abandoned 1853 · sinking year unknown"],
    region:["カナダ北極圏・バンクス島北部の海","Canadian Arctic · Mercy Bay region"],
    note:["フランクリン探検隊を探しに出た船です。乗組員が石を積んだ目印に残した伝言が、救助につながりました。","Sent to look for Franklin’s expedition, this ship also became stuck in ice. A message left in a pile of stones helped rescuers find the crew."],
    attitude:["船底を下にして直立","Upright"],
    damage:["帆柱など、甲板より上の部分は氷に削られています。","Ice has sheared away the masts and other structures above the deck."],
    source:"Parks Canada", url:"https://parks.canada.ca/pn-np/nt/aulavik/investigator/2026-investigator"
  },
  {
    id:"north-quest", country:"NO", ship:"explorer", ja:"探検船 クエスト", en:"Quest",
    lat:53.1, lon:-54.6, depth:390, length:36.6, year:1962,
    region:["カナダ東部・ラブラドル海","Eastern Canada · Labrador Sea"],
    note:["シャクルトンが最後に乗った探検船です。後にノルウェーの人たちの船になり、今では海の生きものが集まっています。","Shackleton’s last expedition ship later sailed for Norwegian owners. Many marine animals now make their home on the wreck."],
    attitude:["船底を下にして直立","Upright"],
    damage:["船体はまとまって残り、煙突が前に曲がっています。","The hull remains in one piece. The funnel bends forwards."],
    source:"Royal Canadian Geographical Society", url:"https://rcgs.org/about/news-releases/rcgs-finds-wreck-of-quest/"
  },
  {
    id:"north-terra-nova", country:"NF", ship:"explorer", ja:"探検船 テラ・ノヴァ", en:"SS Terra Nova",
    lat:59.9, lon:-43, depth:170, length:57, year:1943,
    region:["グリーンランド南方の海","North Atlantic · off southern Greenland"],
    note:["スコットの南極探検隊を運んだ木の船です。その後、北のグリーンランドへ物資を届ける仕事もしました。","This wooden ship carried Robert Falcon Scott’s expedition to Antarctica. Later it took supplies north to Greenland."],
    attitude:null,
    damage:["船首が割れてきています。船尾にはかじとスクリューが残っています。","The bow has begun to split. The rudder and propeller remain at the stern."],
    source:"Royal Canadian Geographical Society", url:"https://rcgs.org/expedition-captures-first-detailed-imagery-of-robert-falcon-scotts-last-ship-terra-nova-using-cutting-edge-canadian-voyis-3d-technology/"
  },
  {
    id:"north-empress", country:"CA", ship:"passenger", ja:"客船 エンプレス・オブ・アイルランド", en:"RMS Empress of Ireland",
    lat:48.7, lon:-68.7, depth:45, length:170, year:1914,
    region:["カナダ・セントローレンス川河口域","Canada · St Lawrence estuary near Rimouski"],
    note:["カナダの鉄道会社が運航していた船です。新しい暮らしを始めようとする約11万7千人をカナダに運びました。","A Canadian railway company operated this liner. Over its career it carried about 117,000 people to new lives in Canada."],
    attitude:["右側を下にして約65度傾く","About 65° to starboard"],
    damage:["船体に傷みがありますが、船底を縦に通る骨組みの竜骨は残っています。","The hull is damaged, but the keel, the long backbone of the ship, is intact."],
    source:"Parks Canada", url:"https://www.pc.gc.ca/apps/dfhd/page_nhs_eng.aspx?id=12391"
  },
  {
    id:"north-portland", country:"US", ship:"passenger", ja:"外輪客船 ポートランド", en:"SS Portland",
    lat:42.3, lon:-70.4, depth:140, length:88.7, year:1898,
    region:["アメリカ東岸・マサチューセッツ湾","USA · Massachusetts Bay"],
    note:["両わきの大きな水車を回して進んだ客船です。調査用ロボットが、その水車に育つイソギンチャクを撮影しました。","Big paddle wheels on the sides drove this steamer. An underwater robot photographed anemones growing on one of the wheels."],
    attitude:["船底を下にして直立","Upright"],
    damage:["主な甲板の高さまで木の船体が残り、その上の建物は失われています。","Most of the wooden hull survives up to the main deck. The structures above it are gone."],
    source:"NOAA · Stellwagen Bank National Marine Sanctuary", url:"https://stellwagen.noaa.gov/maritime/portland.html"
  },
  {
    id:"north-josephine", country:"US", ship:"fishing", ja:"漁船 ジョセフィン・マリー", en:"Josephine Marie",
    lat:42.18208, lon:-70.22443, depth:32, length:24.4, year:1992, exact:true,
    region:["アメリカ東岸・ステルワーゲンバンク","USA · Stellwagen Bank"],
    note:["魚をとる網を船尾から引いていた船です。今は、かじの周りなどにカイメンやイソギンチャクがすんでいます。","This trawler towed a fishing net from the stern. Sponges and anemones now live around the rudder and other parts of the hull."],
    attitude:["船底が上","Upside down"],
    damage:["ひっくり返った船体の開口部の一部は砂でふさがれています。","Sand blocks some openings in the overturned hull."],
    source:"NOAA · Stellwagen Bank National Marine Sanctuary", url:"https://stellwagen.noaa.gov/maritime/josephine-marie.html"
  },
  {
    id:"north-acme", country:"US", ship:"fishing", ja:"漁船 アクミー2号", en:"Acme II",
    lat:42.52797, lon:-70.24628, depth:122, length:null, year:1988, exact:true,
    region:["アメリカ東岸・グロスター沖","USA · off Gloucester, Massachusetts"],
    note:["地元の新聞と漁師さんの話から、持ち主の家族にたどり着きました。水中映像を見た家族が、この船だとわかりました。","Local newspapers and fishing crews led researchers to the family who owned this boat. A member of the family recognised it in underwater video."],
    attitude:null,
    damage:null,
    source:"NOAA · Stellwagen Bank National Marine Sanctuary", url:"https://stellwagen.noaa.gov/maritime/acme-II.html"
  }
];
