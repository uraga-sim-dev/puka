// Broad regional viewpoints for educational exhibits. These are not facility coordinates.
// A date refers to the event described on the card. Sources are references only.
(function(){
const entries=[];
function add(id,kind,subkind,ja,en,lat,lon,areaJa,areaEn,descJa,descEn,year,source,url){
 entries.push({id:'civil-'+id,kind,subkind,ja,en,lat,lon,areaJa,areaEn,descJa,descEn,year,source,url});
}
add('sisters','reef','frame','シスターズ諸島の人工魚礁','Sisters’ Islands artificial reef',
 1.15,103.8,'シンガポール南部の海','Southern Singapore waters',
 '2018年、海の公園に人工魚礁を置きました。かたい表面にサンゴなどがくっついて育つと、どんな生きものが集まるでしょうか。',
 'Artificial reefs were installed in the marine park in 2018. What visitors might arrive as corals and other animals grow on the hard surfaces?',
 2018,'JTC / NParks','https://www.jtc.gov.sg/about-jtc/news-and-stories/press-releases/installation-of-singapores-largest-purpose-built-reef-structures-at-sisters-islands-marine-park');
add('sydney','reef','reef','シドニー沖の人工魚礁','Sydney offshore artificial reef',
 -33.9,151.4,'オーストラリア東岸の海','Eastern Australian waters',
 '2011年、シドニー沖に魚のすみかをつくりました。大きなわくの中に、小さな魚がかくれられそうなすきまを探してみましょう。',
 'In 2011 a new habitat for fish was placed off Sydney. Look for gaps inside the frame where smaller fish could shelter.',
 2011,'NSW DPIRD','https://www.dpird.nsw.gov.au/fishing/recreational/resources/artificial-reef/sydney-offshore-artificial-reef');
add('kamaishi','port','breakwater','釜石港の防波堤の土台','Kamaishi breakwater base',
 39.3,142.1,'三陸沖','Off Sanriku, Japan',
 '港に入る波を小さくする防波堤。海底に石を積んで平らにならし、その上に「ケーソン」という大きな箱をのせます。',
 'A breakwater helps calm the waves inside a harbour. Workers level a mound of stones on the seabed and set large boxes called caissons on top.',
 null,'国土交通省 釜石港湾事務所','https://www.pa.thr.mlit.go.jp/kamaishi/050/030/20200101004000.html');
add('busselton','port','jetty','バッセルトン桟橋のくい','Busselton Jetty piles',
 -33.5,115.3,'オーストラリア・ジオグラフ湾','Geographe Bay, Australia',
 '海の上を歩ける桟橋を、木のくいが支えています。水の中では、くいに色とりどりのカイメンやサンゴがくっついています。',
 'Timber piles hold up the walkway over the sea. Underwater, colourful sponges and corals make their homes on the wood.',
 null,'Busselton Jetty','https://busseltonjetty.com.au/live-webcams/');
add('tsuruga','port','buoy','敦賀の灯浮標と係船ブイの鎖くらべ','Tsuruga lighted buoy and mooring chains',
 35.8,136,'若狭湾','Wakasa Bay, Japan',
 '船に道を教える、光るうきを「灯浮標」といいます。波でゆれても遠くへ流されないように、海底のおもりと鎖でつないであります。',
 'A lighted buoy helps ships find their way. A chain connects it to a weight on the bottom so it can bob in the waves and stay in place.',
 null,'敦賀海上保安部','https://www.kaiho.mlit.go.jp/08kanku/tsuruga/lh/tagarasu/tagarasu_cont.htm');
add('keys','port','mooring','サンゴを守る係留ブイ','Reef-friendly moorings',
 24.7,-81,'アメリカ・フロリダキーズ','Florida Keys, USA',
 'フロリダキーズでは1981年から、船をつなぐブイを使っています。海底にいかりを下ろさずに船をとめられるので、サンゴを守れます。',
 'Boaters in the Florida Keys have used mooring buoys since 1981. Tying up to a buoy keeps anchors away from corals.',
 1981,'NOAA','https://floridakeys.noaa.gov/mbuoy/');
add('dogger','wind','monopile','ドッガーバンクの風車の土台','Dogger Bank turbine foundations',
 54.3,1.2,'イギリス沖の北海','North Sea off England',
 '海の風で電気をつくる風車を、太いくいが一本で支えます。ここでは2022年に最初の土台を海にすえました。',
 'A single broad pile supports a turbine that turns sea breezes into electricity. The first foundations here were installed in 2022.',
 2022,'Dogger Bank Wind Farm','https://doggerbank.com/construction/laying-the-foundations-for-net-zero-on-dogger-bank-wind-farm/');
add('block','wind','jacket','ブロック島沖の風車の土台','Block Island turbine foundations',
 41.1,-71.5,'アメリカ・ロードアイランド州沖','Off Rhode Island, USA',
 'この海の風車には、棒を組み合わせてつくった「ジャケット」という土台を使います。どこに三角形が見えますか。',
 'These turbines stand on open frames called jackets. Look for the triangles formed by the bars that brace the legs.',
 null,'U.S. Department of Energy','https://www.energy.gov/cmei/systems/articles/us-conditions-drive-innovation-offshore-wind-foundations');
add('akashi','bridge','pier','明石海峡大橋の塔の土台','Akashi Kaikyo Bridge tower bases',
 34.5,135.2,'大阪湾','Osaka Bay, Japan',
 'つり橋の太いケーブルを支える高い塔。その足もとを水の中までたどると、大きな円い土台にたどり着きます。',
 'Tall towers hold up the cables of this suspension bridge. Follow the towers down into the water to find their enormous round bases.',
 null,'本四高速','https://www.jb-honshi.co.jp/location/spot/kiso002.html');
add('aqua','bridge','tunnel','東京湾の海底トンネル','Tokyo Bay Aqua-Line tunnel',
 35.4,139.8,'東京湾','Tokyo Bay, Japan',
 '1997年に開通した東京湾アクアライン。車で海底の下のトンネルを進むと、途中で海の上の橋に変わる道です。',
 'The Tokyo Bay Aqua-Line opened in 1997. On the same drive across the bay you can travel through a tunnel beneath the seabed and over a bridge.',
 1997,'NEXCO東日本','https://www.driveplaza.com/area/kanto/pdf/aqualine_ans.pdf');
add('thomas','bridge','lighthouse','トーマスポイント灯台のねじぐい','Thomas Point Shoal Lighthouse',
 38.8,-76.4,'アメリカ・チェサピーク湾','Chesapeake Bay, USA',
 '海に建つ家のような灯台です。くいの先には、ねじのように回しながら海底に入る部分があります。',
 'This lighthouse looks like a house on stilts. Its supporting piles have screw-shaped ends that turn into the bay floor.',
 null,'National Park Service','https://npgallery.nps.gov/NRHP/GetAsset/NHLS/75000864_text#page=4');
add('himi','fishery','setnet','氷見の定置網','Himi set nets',
 36.9,137.2,'富山湾','Toyama Bay, Japan',
 '氷見の漁師さんは、魚が通る海に網をすえて待ちます。長い網にそって泳いだ魚は、どこにたどり着くでしょうか。',
 'Fishers in Himi set nets where fish pass by and wait for them to arrive. Where will a fish end up if it follows the long wall of netting?',
 null,'氷見市','https://www.city.himi.toyama.jp/gyosei/soshiki/norinchikusan/6/1/2176.html');
add('kanoya','fishery','pen','鹿屋のカンパチのいけす','Kanoya amberjack pens',
 31.4,130.7,'鹿児島湾（錦江湾）','Kagoshima Bay, Japan',
 '鹿屋では1988年にカンパチの養殖が始まりました。海の中を網で囲んだ「いけす」で、魚を何年もかけて育てます。',
 'Kanoya began farming greater amberjack in 1988. Farmers spend years raising the fish inside pens made of nets in the sea.',
 1988,'鹿屋市','https://www.city.kanoya.lg.jp/documents/11041/2412tujyoa425.pdf');
add('welland','fresh','lock','ウェランド運河の水門','Welland Canal locks',
 43.4,-79.4,'オンタリオ湖','Lake Ontario',
 '二つの湖をつなぐ運河には、水門で仕切った部屋が八つあります。部屋の水を増やしたり減らしたりすると、船をエレベーターのように上下させられます。',
 'This canal between two lakes has eight locks. How does a lock work like a lift for ships? Filling or draining the chamber between gates raises or lowers the ship.',
 null,'Great Lakes St. Lawrence Seaway','https://greatlakes-seaway.com/en/the-seaway/our-locks-and-channels/');
add('coulee','fresh','intake','グランドクーリーダムの取水','Grand Coulee water intake',
 47.8,-120,'アメリカ・コロンビア川流域','Columbia River basin, USA',
 '1951年に完成したポンプ施設では、高いところにある水路まで水をくみ上げます。川の水が、遠くの畑でも役に立ちます。',
 'A pumping plant completed in 1951 lifts water into a canal higher up the hillside. River water can then reach distant farm fields.',
 1951,'U.S. Bureau of Reclamation','https://www.usbr.gov/pn/grandcoulee/cbp/johnkeys/index.html');
add('columbia','fresh','ladder','コロンビア川の魚道','Columbia River fish ladders',
 45.6,-122.5,'アメリカ・コロンビア川下流','Lower Columbia River, USA',
 '川をのぼる魚のために、水の階段がつくってあります。小さなプールを一つずつ進むと、ダムの上流まで泳いでいけます。',
 'A fish ladder is a staircase of water. Fish swim up from one pool to the next to reach the river above a dam.',
 null,'NOAA Fisheries','https://www.fisheries.noaa.gov/west-coast/endangered-species-conservation/adult-upstream-passage-west-coast');
// Dates below refer to the original construction, opening or first operation
// of each named project, not the age of individual replacement parts.
const details={
 sisters:[2018,'斜めの面に再利用した石が並びます。でこぼこには、サンゴの赤ちゃんがくっつける場所がたくさんあります。','Reused stones cover the sloping faces. Their bumps and hollows give young corals many places to settle.'],
 sydney:[2011,'水深38 mに置かれた、12 m × 15 m × 12 mの鋼鉄のわくです。二つの塔がのびています。','At a depth of 38 m, a steel frame measuring 12 × 15 × 12 m rises into two towers.'],
 kamaishi:[2008,'2008年度に完成。2018年に終わった復旧工事では、高さ約20 mのコンクリートの箱に石を詰めました。海底の石との境目はどこでしょう。','Completed in fiscal 2008 and repaired by 2018. The repairs used concrete boxes about 20 m tall filled with stone. Can you spot where the boxes meet the rocky base?'],
 busselton:[1865,'初めは161 mだった桟橋が1,841 mに。くいの根元と上のほうで、生きものの色を見くらべてみましょう。','The jetty grew from 161 m to 1,841 m. Compare the colours of animals low on the piles with those higher up.'],
 tsuruga:[null,'赤い灯浮標には細い鎖、船をつなぐ係船ブイには太い鎖。模型では二つの例を並べました。敦賀の灯浮標の一つは、うきの直径が2.6 mです。','Compare the thin chain below the red lighted buoy with the heavier chain on a sample harbour mooring. The two are shown together for comparison. One lighted buoy at Tsuruga measures 2.6 m across.'],
 keys:[1981,'白いうきに青い帯が目印。ここではロープがのびて、海底の岩につけたＵ字形の金具につながります。','Look for a blue band on a white buoy. A rope runs down to a U-shaped fitting in the hard seafloor.'],
 dogger:[2022,'長さ約72 mの鋼鉄のくいは、海底の下まで続きます。丸いつぎ目のまわりに並んだボルトを探してみましょう。','The steel pile is about 72 m long, including the part buried in the seabed. Look for bolts around a circular joint.'],
 block:[2016,'2016年に発電を始めました。鋼鉄の脚は4本。ななめの棒が、脚と脚をどんな形につないでいるでしょうか。','Power production began in 2016. The model has four steel legs. Can you trace how the diagonal braces join them together?'],
 akashi:[1998,'橋が開通したのは1998年。塔を支える円柱形のケーソンは直径80 mです。','The bridge opened in 1998. Each cylindrical caisson supporting a tower measures 80 m across.'],
 aqua:[1997,'模型では、海底の土を切り取って見せています。丸いトンネルの中には車の通る道路があり、その下にも通路があります。','The model cuts away the soil below the seabed. Look inside each round tunnel for a roadway with another passage underneath.'],
 thomas:[1875,'1875年に建った灯台の鉄のくいは全部で7本。海底にかくれているねじの部分を、模型では見えるようにしました。','Seven iron piles support the lighthouse built in 1875. The model exposes the screw blades normally buried below the bay floor.'],
 himi:[null,'魚を案内する長い「垣網」の先に、囲いがあります。中の坂道のような「昇り網」をこえると、魚が集まる「箱網」です。','The long net wall leads to an enclosure. A sloping net works like a ramp into the final chamber where the fish gather.'],
 kanoya:[1988,'カンパチを育てるのにふつう2～3年かかります。模型のいけすを下から見上げると、底にも網があるのがわかります。','Farming greater amberjack usually takes two to three years. Look up from below the model pen to see the net across its floor.'],
 welland:[1932,'運河の水門で区切る部屋は長さ233.5 m、幅24.4 m。模型では左右の扉が少し角度をつけて合わさります。','A lock chamber is 233.5 m long and 24.4 m wide. In this model the two gate leaves meet at a slight angle.'],
 coulee:[1951,'ポンプは全部で12台。模型では取水口の前に格子をつけました。水を通しながら、大きなごみを止めます。','The plant has 12 pumps. The model shows a typical intake screen that lets water pass through while keeping large debris out.'],
 columbia:[null,'プールを仕切る壁に、魚が次のプールへ進めるすきまがあります。','Look for gaps in the walls between pools where fish can pass to the next step.']
};
for(const p of entries){
 const [year,ja,en]=details[p.id.slice(6)];
 p.year=year;p.spec=[ja,en];
}
window.CivilFeatures=entries;
})();
