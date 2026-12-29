// Bilingual reference cards. Coordinates represent regions to explore, not waypoints.
(()=>{
const kinds={
 wonder:['海のふしぎ','Ocean wonders','#a4eaf3','M12 2Q20 12 20 15a8 7 0 1 1-16 0Q4 12 12 2 M8 15q0 3 3 3'],
 wreck:['沈船','Wrecks','#ffc4a5','M12 4V20M5 10H19M3 14Q4 20 12 21Q20 20 21 14M9 5A3 3 0 1 1 15 5A3 3 0 1 1 9 5'],
 telecom:['海底ケーブル','Telecom cables','#67f2eb','M2 8C9 0 15 16 22 8M2 16C9 8 15 24 22 16'],
 power:['電力ケーブル','Power cables','#ffe482','M14 1L4 14H11L10 23L20 9H13Z'],
 pipe:['パイプライン','Pipelines','#afecff','M2 9H22M2 15H22M6 6V18M18 6V18'],
 observe:['観測網','Observatories','#b4cdff','M12 11V20M7 21H17M8 7Q4 11 8 15M16 7Q20 11 16 15M4 4Q-2 10 4 18M20 4Q26 10 20 18'],
 reef:['人工魚礁','Artificial reefs','#e7adff','M2 20L8 10H16L22 20ZM8 10L12 3L16 10M9 18V15H15V18'],
 port:['港・防波堤・係留','Harbours & moorings','#85daff','M3 6H21V9H3ZM6 9V20M18 9V20M1 16Q6 12 12 16T23 16'],
 wind:['洋上風力','Offshore wind','#adf1d9','M12 11V22M12 11L14 2M12 11L3 7M12 11L20 16M6 22H18'],
 offshore:['海洋資源設備','Oil & gas','#ffc99d','M3 11H21M6 11V5H11V11M15 11V2L20 11M9 11L6 22M15 11L18 22M7 18H17'],
 bridge:['橋・トンネル・灯台','Bridges & lights','#fcb5c7','M2 18H22M6 21V4M18 21V4M2 15Q6 7 6 5Q12 20 18 5Q20 13 22 15'],
 fresh:['ダム・魚道・運河','Dams & canals','#82dbfa','M3 3H9V20H3ZM15 3H21V20H15ZM10 9H14M10 14H14'],
 fishery:['養殖・漁業施設','Fisheries','#ffc1e9','M2 13L7 8V16ZM7 12Q14 1 22 12Q14 23 7 12M17 11H17.2'],
 volcano:['海底火山','Submarine volcanoes','#ff9b79','M1 20L9 9H15L23 20ZM8 3L9 5M16 3L15 5M12 2V5'],
 vent:['熱水噴出孔','Hydrothermal vents','#ffd166','M4 21H20L16 13H8ZM9 9Q5 7 9 4M14 9Q10 7 14 2'],
 seep:['冷湧水','Cold seeps','#bbebee','M2 19Q8 16 12 19T22 19M5 12A3 3 0 1 1 11 12A3 3 0 1 1 5 12M13 6A2 2 0 1 1 17 6A2 2 0 1 1 13 6'],
 current:['海流','Currents','#97f0ad','M2 8H21L16 3M22 16H3L8 21'],
 tide:['潮の満ち引き','Tides','#9edbfd','M2 9Q7 5 12 9T22 9M2 16Q7 12 12 16T22 16'],
 bottom:['海底の砂・石','Seabed','#f7d399','M1 20H23M4 16L8 12L13 16M13 10L17 6L21 10'],
 zone:['保護・制限区域','Protected areas','#a6f19a','M12 2L21 6V12Q20 19 12 22Q4 19 3 12V6ZM8 12L11 15L16 9'],
 sea:['海の見どころ','Seas','#f2ffff','M2 8Q7 4 12 8T22 8M2 15Q7 11 12 15T22 15'],
 inland:['川と湖','Inland waters','#98e4ff','M12 2Q-2 19 12 22Q26 19 12 2Z']
};
const science=[];
function place(id,kind,ja,en,lat,lon,areaJa,areaEn,descJa,descEn,source,url){
 science.push({id:'sea-'+id,kind,ja,en,lat,lon,areaJa,areaEn,descJa,descEn,year:null,source,url});
}
place('axial','volcano','海底火山 アクシアル海山','Axial Seamount',45.95515,-130.01005,'北東太平洋','Northeast Pacific','山頂のくぼみをカルデラというよ。海水で溶岩の表面が先に固まると、丸いまくらのような形ができるんだ。ここでは山頂と斜面を縮めて、冷える途中の溶岩も描いているよ。','A caldera is a depression at the summit. The outside of lava cools first and forms rounded pillows. This model brings the summit and slopes together and shows lava cooling.','NOAA PMEL','https://www.pmel.noaa.gov/eoi/nemo/explorer/concepts/pillows.html');
place('rift','vent','ガラパゴス海嶺の熱水','Galápagos Rift vents',.8,-86.2,'東太平洋','Eastern Pacific','海底から温かい水がわくよ。光の届かない場所にも、生き物の集まりが見つかったんだ。','Warm water rises from the seafloor. Scientists found communities of animals here, far from sunlight.','WHOI','https://www.whoi.edu/feature/history-hydrothermal-vents/discovery/trail.html');
place('gulf','seep','メキシコ湾の冷湧水','Cold seeps',27,-91,'メキシコ湾北部','Northern Gulf of Mexico','海底のすき間から、まわりの海水と同じくらいの温度の水やガスがしみ出すよ。','Fluids seep out of the seabed at temperatures close to the surrounding seawater.','NOAA Ocean Exploration','https://oceanexplorer.noaa.gov/ocean-fact/seeps-vents/');
place('stream','current','メキシコ湾流','Gulf Stream',27,-79.5,'フロリダ沖','Off Florida','温かい水が北へ向かう大きな流れだよ。海の中を流れる川のようだね。','Warm water flows north along this coast, like a river in the sea.','NOAA NESDIS','https://www.nesdis.noaa.gov/about/k-12-education/oceans-coasts/what-the-gulf-stream');
place('fundy','tide','ファンディ湾の潮','Tides of Fundy',45,-65.6,'カナダ東部','Eastern Canada','潮が満ちたときと引いたときで、海面の高さが大きく変わる湾だよ。','The height of the water changes dramatically between high and low tide here.','NOAA','https://oceanservice.noaa.gov/facts/highesttide.html');
place('bank','bottom','ジョージズバンクの砂','Georges Bank sands',41.7,-67,'北西大西洋','Northwest Atlantic','流れが砂を運び、海の底に大きな波のような模様をつくるよ。小石の広がる場所もあるんだ。','Currents shape underwater sand waves. Some parts of the bank are covered with gravel.','USGS','https://pubs.usgs.gov/fs/georges-bank/');
place('reef','zone','サンゴ礁を守る海域','Protected reef waters',-16.575,146.055,'グレートバリアリーフ','Great Barrier Reef','サンゴの海を守るため、魚をとらずに観察する区域があるよ。印は海域の紹介で、境界線は示していないよ。','Some zones protect reef life by limiting fishing. This marker introduces the region and does not show zone boundaries.','Reef Authority','https://www.gbrmpa.gov.au/access/zoning/how-it-works');
// JCUFN representative point via Marine Regions 34417, distinct from the Hatsushima seep.
place('sagami-trough','wonder','相模トラフ','Sagami Trough',34.87909,139.52317,'相模湾から伊豆大島の東へ','Sagami Bay to the east of Izu Oshima','海の底に、はばの広い谷が続いているよ。トラフは海溝よりも浅く、ゆるやかなくぼみなんだ。海底の形を横から見てみよう。','A trough is a broad valley on the sea floor. It is usually shallower and has gentler slopes than a trench. See its shape from the side.','JCUFN / Marine Regions','https://www.marineregions.org/gazetteer.php?id=34417&p=details');
place('japan','wonder','日本海溝','Japan Trench',38.3,144,'東北地方の沖','Off northeastern Japan','海のプレートが、陸側のプレートの下にもぐりこむところだよ。船から海底に向けて長い管を下ろし、地面の下を調べた人たちがいるんだ。','An oceanic plate descends below another plate here. Scientists have drilled into the bed below this deep water.','JAMSTEC','https://www.jamstec.go.jp/chikyu/j/exp343/science.html');
place('blue','wonder','グレート・ブルーホール','Great Blue Hole',17.315,-87.535,'ベリーズ・ライトハウス環礁','Lighthouse Reef · Belize','石灰岩のくぼみは、直径約300 m、深さは120 m以上。地形の格子より小さいので、穴をのぞく模型を別に重ねているよ。左下は周辺の格子の深さだよ。','The limestone hollow is about 300 m wide and over 120 m deep. It is smaller than a grid cell. The display shows the regional depth with a separate model of the opening.','NASA Earth Observatory','https://science.nasa.gov/earth/earth-observatory/lighthouse-reef-and-the-great-blue-hole-147158/');
place('cave','wonder','海底洞窟と鍾乳石','A flooded cave',32.38,-64.7,'バミューダ周辺','Bermuda region','海面が今より低かったころに、水がしたたってできた石のつらら。海面が上がって、水の中に残ったんだ。ここでは洞窟の入り口を外から見てみよう。','Drops of water built stone icicles when sea level was lower. As sea level rose, caves flooded. Look into the cave from outside.','Bermuda Department of Planning','https://planning.gov.bm/wp-content/uploads/2018/11/State-of-the-Environment.pdf#page=75');
place('brine','wonder','海の中の塩水プール','A brine pool',27.72,-91.27,'メキシコ湾北部','Northern Gulf of Mexico','底に湖があるみたい！ 塩がたくさんとけた水は、まわりの海水より重くて、海底のくぼみにたまるよ。境目で光の曲がり方も変わるんだ。','A lake beneath the ocean! Water rich in salt is denser than ordinary seawater. It settles in hollows and bends light differently.','NOAA Ocean Exploration','https://oceanexplorer.noaa.gov/multimedia/daily-image-media-20200720/');
place('fall','wonder','クジラの骨に集まるいのち','A whale fall',36.6,-122.45,'モントレー海底谷','Monterey Canyon','海底に残った大きな骨は、小さな生き物のすみかになるよ。モントレー海底谷では、水深2,891 mでも調べられたんだ。この展示は骨とまわりの生き物の模型だよ。','Whale bones become homes for tiny animals. A whale fall was studied at 2,891 m in Monterey Canyon. Here is a model of a skeleton and its community.','MBARI','https://www.mbari.org/news/whale-falls-islands-of-abundance-and-diversity-in-the-deep-sea/');
place('sagami','seep','初島沖のシロウリガイ','Clams off Hatsushima',35.00115,139.224,'相模湾','Sagami Bay','冷たい水が海底からしみ出す所に、白い貝が集まるよ。体の中の小さな細菌と助け合って暮らすんだ。','Pale clams live in groups where cold fluids seep out of the seafloor. They share their home with helpful bacteria.','JAMSTEC','https://www.jamstec.go.jp/j/pr/topics/quest-20160812/');
place('shelf','wonder','東シナ海の大陸棚','East China Sea shelf',29,124.5,'東シナ海','East China Sea','陸からゆるやかにひろがる浅い海底が大陸棚。砂の上に並ぶ波のもようや、貝がらを探してみよう。','The continental shelf extends out from the land. Look for ripples and shells on the sand.','JAMSTEC','https://www.jamstec.go.jp/apl/hotspot2/a02-K06.html');
place('savo','wonder','ガダルカナルの浅い海','Guadalcanal shallows',-9.32,159.81,'ソロモン諸島','Solomon Islands','島に近い明るい浅瀬と、すぐ沖の深い海。地形図を開いて、深さの数字の変わり方を見てみよう。','Compare the light-filled shallows and deep water offshore. Look at the changes in depth on the chart.','GEBCO Compilation Group','https://doi.org/10.5285/37c52e96-24ea-67ce-e063-7086abc05f29');
const list=[...(window.NetworkFeatures||[]),...(window.CivilFeatures||[]),...science];
for(const p of list){
 if(Nav.byId(p.id)||!kinds[p.kind])throw Error('Map feature: '+p.id);
 p.feature=true;p.area=p.kind==='vent'?'vent':p.kind==='zone'?'reef':'ocean';
 p.region=[p.areaJa,p.areaEn];p.note=[p.descJa,p.descEn];
 p.depth=({'sea-axial':1545,'sea-rift':2474,'sea-gulf':1677,'sea-sagami-trough':1435.5,'sea-japan':7162,'sea-blue':1.55,'sea-cave':11,'sea-brine':648,'sea-fall':2918,'sea-sagami':1087,'sea-shelf':76,'sea-savo':10})[p.id]??9;
 p.natural=science.includes(p);Nav.all.push(p);
}
const scenes={
 'sea-axial':['volcano',-.186],'sea-rift':['smokers',-.13],rise:['smokers',-.13],
 'sea-gulf':['seep',-.19],'sea-sagami':['seep',-.21],'sea-brine':['brine',-.29],
 'sea-blue':['hole',-.48],'sea-fall':['whale',-.28],'sea-cave':['cave',-.07],
 'sea-sagami-trough':['trough',-.17],
 'sea-shelf':['shelf',-.22],'sea-savo':['reef',-.12],
 mariana:['hadal',-.09],tonga:['hadal',-.12],'sea-japan':['hadal',-.12],java:['hadal',-.1],
 bermuda:['bermuda',-.08],atlantis:['palace',.035],uraga:['channel',0],okinawa:['kerama',0]
};
for(const [k,[scene,tilt]] of Object.entries(scenes)){
 const p=Nav.byId(k);p.wonder=scene;p.tilt=tilt;
}
const heat=['黒い煙と白い煙に見えるのは、熱水が海水で冷えてできた鉱物の粒だよ。熱水は約300℃、まわりの海水は約2℃という場所もあるよ。黒い煙の出る所では約350℃にもなるんだ。チューブワームの赤いふさは、えらの役目をするよ。','Black and white plumes are tiny minerals formed when hot fluids meet seawater. Hot fluids can reach about 300°C in seawater near 2°C. Some black smokers reach about 350°C. The red plumes on tube worms work like gills.'];
Nav.byId('rise').depth=2637;Nav.byId('tonga').depth=10747;
Nav.byId('rise').note=heat;Nav.byId('sea-rift').spec=heat;
Nav.byId('atlantis').fiction=true;
Nav.byId('sea-japan').area='trench';Nav.byId('sea-savo').area='reef';
for(const k of ['sea-sagami-trough','sea-sagami','sea-gulf','sea-brine','sea-fall','sea-axial'])Nav.byId(k).area='deep';
const wonders=['sea-axial','rise','mariana','tonga','sea-japan','sea-sagami-trough','sea-blue','sea-cave','sea-brine','sea-fall','sea-sagami','sea-gulf','sea-rift','bermuda','atlantis','sea-savo','sea-shelf','okinawa','uraga','java'].map(Nav.byId);
const type=p=>p.feature?p.kind:p.story?'wreck':p.id?.startsWith('ne')||['river','lake'].includes(p.area)?'inland':'sea';
const icon=k=>'<svg viewBox="0 0 24 24" fill="none" stroke="'+kinds[k][2]+'" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="'+kinds[k][3]+'"/></svg>';
const all=Array.from(new Set([...Atlas.places,...HistorySea.list,...list,...Inland.list.map(p=>Nav.byId(p.id)).filter(Boolean)]));
window.SeaAtlas={list,kinds,type,icon,all,wonders};
})();
