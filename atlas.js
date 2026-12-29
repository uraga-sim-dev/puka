// Regional observation points. Depth in this table is a requested swim depth,
// not a sounding. Water under a point is resolved separately in navigation.js.
(()=>{
const noaa = 'https://oceanservice.noaa.gov/facts/', whc='https://whc.unesco.org/en/list/';
const src={
 uraga:'https://www.pa.ktr.mlit.go.jp/wankou/sea-lane/index2.htm',
 okinawa:'https://www.env.go.jp/nature/important_wetland/wetland/w600.html',
 ridge:noaa+'midoceanridge.html',depth:noaa+'oceandepth.html', kelp:noaa+'kelp.html',
 coral:'https://oceanservice.noaa.gov/education/tutorial_corals/coral04_reefs.html',
 ice:'https://nsidc.org/learn/parts-cryosphere/sea-ice',south:'https://www.bas.ac.uk/about/where-we-work/antarctica/',
 up:noaa+'upwelling.html',vent:noaa+'vents.html',bermuda:noaa+'bermudatri.html',
 sargasso:noaa+'sargassosea.html',baikal:whc+'754',gbr:whc+'154',galapagos:whc+'1',
 hawaii:'https://www.usgs.gov/faqs/what-a-hotspot-and-how-do-you-know-its-there',
 donet:'https://www.mowlas.bosai.go.jp/network/',
 trade:'https://en.unesco.org/silkroad/sites/default/files/knowledge-bank-article/sailing%20east%20to%20west.pdf',
 memory:'https://courier.unesco.org/en/articles/deep-dive-transatlantic-slave-trade',
 globe:'https://www.gebco.net/data-products/gridded-bathymetry-data'
};
const seas=[['北太平洋','North Pacific'],['南太平洋','South Pacific'],['北大西洋','North Atlantic'],['南大西洋','South Atlantic'],['インド洋','Indian Ocean'],['南極海','Southern Ocean'],['北極海','Arctic Ocean'],['伝説','Legend']];
const places=[];
function p(id,ja,en,lat,lon,depth,area,j,e,ref='globe',focus=''){
 const sea=Math.floor(places.length/7);
 places.push({id,ja,en,lat,lon,depth,area,note:[j,e],sea,url:src[ref],focus,num:places.length+1});
}
p('uraga','浦賀水道','Uraga Channel',35.20,139.75,12,'uraga','東京湾の入口。行き交う船は、北へ進む側と南へ進む側に分かれるよ。','At the entrance to Tokyo Bay, ships follow separate lanes north and south.','uraga','turtle');
p('okinawa','沖縄・慶良間諸島','Kerama Islands',26.16,127.32,8,'reef','サンゴが育つ島々。砂浜にはウミガメが卵を産みにくるよ。','Corals grow around these islands. Sea turtles come ashore here to lay eggs.','okinawa','whaleShark');
p('mariana','マリアナ海溝','Mariana Trench',11.368,142.588,10930,'trench','チャレンジャー海淵はおよそ10,935 m。世界の海でいちばん深いところだよ。','Challenger Deep reaches about 10,935 m, the deepest known place in the ocean.','depth','amphipod');
p('hawaii','ハワイ島沖','Hawaiʻi',19.47,-156.12,16,'ocean','海底の火山が成長して海面に顔を出すと、島になるんだ。','A volcano growing from the seafloor can eventually become an island.','hawaii');
p('kumano','熊野灘','Kumano Sea',33.46,136.84,720,'deep','海底観測網 DONET は地震や津波を観測するよ。ここで見えるケーブルの位置は演出だよ。','DONET monitors earthquakes and tsunamis. The cable here is an illustration.','donet','goblin');
p('monterey','モントレー湾','Monterey Bay',36.77,-121.98,14,'kelp','大きな海藻がつくる森は、小さな生き物の隠れ家になるよ。','Tall kelp creates hiding places for smaller animals.','kelp');
p('baikal','バイカル湖','Lake Baikal',53.32,108.14,12,'lake','世界で最も深い湖。長い間に、ここだけにすむ生き物がたくさん生まれたよ。','The world’s deepest lake is home to many species found nowhere else.','baikal','seal');
p('gbr','グレートバリアリーフ','Great Barrier Reef',-16.575,146.055,10,'reef','一つの大きなサンゴではなく、数千もの岩礁やサンゴ礁が並ぶ海だよ。','Thousands of separate reefs make up this vast reef system.','gbr','tang');
p('galapagos','ガラパゴス諸島','Galápagos Islands',-0.72,-91.72,14,'ocean','いくつもの海流が出会い、赤道の近くでも冷たい水が届くよ。','Several currents meet here, bringing cool water close to the equator.','galapagos','manta');
p('tonga','トンガ海溝','Tonga Trench',-23.25,-174.75,9400,'trench','地球の表面をおおうプレートが、別のプレートの下にもぐりこむ所だよ。','One of Earth’s great plates dives beneath another here.');
p('fiji','フィジー諸島','Fiji Islands',-17.27,177.13,11,'reef','浅い海でサンゴが育ち、長い時間をかけて岩のような礁をつくるよ。','In shallow water, generations of corals build a rocky reef.','coral');
p('rise','東太平洋海膨','East Pacific Rise',-17.5,-113.23,2200,'vent','煙に見えるのは、熱い水が冷たい海水と出会ってできた小さな鉱物の粒だよ。','Tiny mineral grains form when hot vent water meets cold seawater. They look like smoke.','vent');
p('nz','ニュージーランド南島沖','South Island',-45.6,171.3,18,'kelp','岩にしっかりつかまる海藻。波にゆられても流されにくいんだ。','Kelp grips the rock with a holdfast that keeps it in place in moving water.','kelp');
p('peru','ペルー沖','Peruvian coast',-13.3,-77.65,20,'ocean','深いところの栄養豊かな水が上がる現象を、湧昇というよ。','A rising flow of deep, nutrient-rich water is called upwelling.','up');
p('bermuda','バミューダ諸島','Bermuda',32.425,-64.89,12,'atlantic','不思議な三角海域の伝説があるけれど、特別に事故が多いという証拠はないよ。','Stories tell of a mysterious triangle. Evidence shows no unusual rate of disappearances.','bermuda');
p('med','地中海・エーゲ海','Aegean Sea',36.54,25.18,14,'med','島から島へ。古代の船が運んだつぼは、海を渡る交易の手がかりだよ。','Jars carried by ancient ships are clues to trade between islands.','globe');
p('sargasso','サルガッソ海','Sargasso Sea',28,-55,9,'atlantic','海岸の代わりに海流が境界を描く海。海藻が水面を漂っているよ。','Currents mark its boundaries. Floating seaweed shelters many small animals.','sargasso');
p('iceland','アイスランド沖','Iceland',63.15,-23.9,70,'vent','海底に連なる長い山脈。プレートが離れ、新しい海底ができるよ。','Here the plates move apart and new ocean floor forms.','ridge');
p('carib','カリブ海','Caribbean Sea',17.6,-87.52,9,'reef','サンゴの骨格が長い時間をかけて積み重なり、海の地形を変えるよ。','Coral skeletons build up over time and change the shape of the seabed.','coral');
p('goree','ゴレ島沖','Gorée Island',14.65,-17.37,11,'atlantic','大西洋を渡る奴隷貿易で、大勢の人が自由を奪われた。島はその記憶を伝えているよ。','People were forced across the Atlantic in the slave trade. The island keeps their memory alive.','memory');
p('azores','アゾレス諸島','Azores',38.32,-28.69,650,'deep','海の中の高い山々。水面に出ているのは、ほんのてっぺんなんだ。','Only the peaks of these enormous underwater mountains rise above the sea.','globe','squid');
p('amazon','アマゾン川','Amazon River',-3.14954,-59.9014,8,'river','大西洋に注ぐ大きな川。水に混じる泥や砂も、海まで旅をするよ。','Mud and sand travel with this great river towards the Atlantic.','globe','boto');
p('benguela','ベンゲラ海流','Benguela Current',-23.1,13.42,18,'atlantic','風で表面の水が離れると、下から冷たい水がわき上がるよ。','When winds move surface water away, cooler water rises from below.','up');
p('ascension','アセンション島沖','Ascension Island',-7.95,-14.51,22,'ocean','大西洋の真ん中に島が一つ。地球儀で近くの大陸を探してみよう。','Look for the nearest continent to this isolated island on the globe.');
p('brazil','ブラジル海盆','Brazil Basin',-22,-31,800,'deep','深い海の大きなくぼみを、海盆と呼ぶよ。','An ocean basin is a great depression in the seafloor.');
p('cape','喜望峰沖','Cape of Good Hope',-34.57,18.32,14,'kelp','アフリカ南部の岬。地球儀を東へ回すとインド洋が見えてくるよ。','Turn the globe east from southern Africa to find the Indian Ocean.');
p('southridge','南大西洋中央海嶺','South Mid-Atlantic Ridge',-27,-13.4,1500,'vent','大西洋の真ん中を、海底の山脈が南北に走っているよ。','An underwater mountain chain runs north to south along the Atlantic.','ridge');
p('falkland','フォークランド諸島沖','Falkland Islands',-51.97,-58.22,16,'ocean','地球儀で海底の色を見てみよう。島の先まで大陸棚が続いているよ。','Follow the shallow colours on the globe. The continental shelf extends past the islands.');
p('maldives','モルディブ','Maldives',3.94,73.475,10,'reef','輪のようなサンゴ礁を環礁というよ。内側には穏やかな水域ができるんだ。','A ring of reef around a lagoon is called an atoll.','coral','manta');
p('red','紅海','Red Sea',26.14,34.51,12,'reef','アフリカとアラビア半島に挟まれた、細長い海だよ。','A long, narrow sea between Africa and the Arabian Peninsula.');
p('victoria','ビクトリア湖','Lake Victoria',-1.02,33.2,10,'lake','アフリカの大きな湖。ここから白ナイル川へと水が流れ出すよ。','Water from this great African lake flows towards the White Nile.','globe','perch');
p('nile','ナイル川','Nile River',25.69238,32.6279,5,'river','北へ流れて地中海に注ぐ川。河口ではいくつもの流れに枝分かれするよ。','This river flows north and branches into a delta at the Mediterranean.','globe','perch');
p('sri','スリランカ沖','Sri Lanka',5.63,80.48,17,'ocean','季節で向きが変わる風を味方に、昔の船は海を行き来したよ。','Sailors timed their voyages to make use of changing monsoon winds.','trade');
p('seychelles','セーシェル','Seychelles',-4.51,55.32,12,'reef','サンゴの赤ちゃんは水の中を漂い、やがて岩にくっつくよ。','Young corals drift in the water before settling onto rock.','coral');
p('java','ジャワ海溝','Java Trench',-10.3,109.8,6800,'trench','ジャワ島の南を、深くて細長い海底の谷が縁取っているよ。','A long, deep valley follows the southern edge of Java.');
p('antarctic','南極半島','Antarctic Peninsula',-64.85,-63.645,10,'polarS','海に浮かぶ氷の下をのぞいてみよう。水面の下にも大きく広がっているよ。','Look up at the ice. Much of a floating block is hidden under water.','south','penguin');
p('weddell','ウェッデル海','Weddell Sea',-71,-40,13,'polarS','冬に海水が凍ると、海氷の面積が広がっていくよ。','Freezing seawater expands the area of sea ice each winter.','ice');
p('ross','ロス海','Ross Sea',-74,177,15,'polarS','陸から海へ張り出して浮かんでいる氷を棚氷というよ。','An ice shelf is floating ice that extends from land.','south');
p('drake','ドレーク海峡','Drake Passage',-60.7,-63,18,'ocean','南アメリカと南極のあいだを、地球をぐるりと巡る海流が通るよ。','A current circling Antarctica passes between South America and Antarctica.','south');
p('amundsen','アムンゼン海','Amundsen Sea',-71.4,-113,16,'polarS','棚氷の底に海水が触れると、下から氷がとけることがあるよ。','Seawater can melt a floating ice shelf from below.','south');
p('davis','デービス海','Davis Sea',-65.3,93,15,'polarS','南半球では北半球と夏と冬が逆になるよ。','Summer here comes during winter in the Northern Hemisphere.','ice');
p('bell','ベリングスハウゼン海','Bellingshausen Sea',-68,-85,24,'polarS','地球儀で南極半島を見つけよう。ここは半島の西に広がる海だよ。','Find the Antarctic Peninsula on the globe. This sea lies to its west.');
p('north','北極点の下','North Pole',90,0,10,'polarN','北極点の下は海。ここからはどちらへ進んでも、南へ向かうことになるよ。','There is an ocean below the North Pole. Every direction from here is south.','ice','clione');
p('beaufort','ボーフォート海','Beaufort Sea',73,-145,14,'polarN','海に浮いた氷は風や海流で少しずつ動くよ。','Wind and currents slowly move floating sea ice.','ice');
p('baffin','バフィン湾','Baffin Bay',71,-61,17,'polarN','グリーンランドとカナダのあいだにある大きな湾だよ。','This wide bay lies between Canada and Greenland.');
p('barents','バレンツ海','Barents Sea',75,37,14,'polarN','地球儀で南を見てみよう。ノルウェーとロシアが海に面しているよ。','Look south on the globe to see the coasts of Norway and Russia.');
p('kara','カラ海','Kara Sea',74,68,12,'polarN','大きな川が海に注ぎ、真水と海水が混ざり合うよ。','Large rivers bring fresh water that mixes with the sea.');
p('laptev','ラプテフ海','Laptev Sea',75,125,12,'polarN','シベリアの北にある海。水面が凍ると海氷になるよ。','North of Siberia, seawater freezes into sea ice.','ice');
p('chukchi','チュクチ海','Chukchi Sea',69,-170,13,'polarN','南へ進むと、ベーリング海峡の先で太平洋につながるよ。','The Bering Strait to the south leads towards the Pacific.');
p('atlantis','アトランティス','Atlantis',32,-29,30,'myth','古くから伝わる物語の島。実在は確認されていないよ。この場所と建物は空想だよ。','An island of legend. Its existence is unconfirmed. This location and its buildings are imaginary.',null);
window.Atlas={places,seas,src};
})();


