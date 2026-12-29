// Original learning notes on Mediterranean wrecks. Regional game markers only.
// Depth refers to the historical wreck. Conventions and references in WRECKS-MED.md.
window.MedWrecks = [
  {
    id:"med-lomellina", country:"IT", ship:"sail", ja:"帆船 ロメッリーナ", en:"Lomellina",
    lat:43.6, lon:7.4, depth:18, length:45, year:1516,
    region:["フランス南部・ヴィルフランシュ湾周辺","Southern France · Villefranche Bay area"],
    note:["地中海のジェノバで、遠くの港と品物をやりとりしたと考えられる大型船です。","This large Genoese ship probably traded goods with distant ports."],
    serviceUrl:"https://www.mucem.org/sites/default/files/2019-09/lomellina-nef-genoise.pdf#page=1",
    story:["木の骨組みがよく残っていたので、昔の船大工がどうやって船を組み立てたかを調べられます。","The timbers of this Genoese ship survived remarkably well. They show how shipwrights put a wooden hull together five centuries ago."],
    attitude:["左に傾き、一部が泥に埋まる","Leaning to port, partly buried in mud"],
    source:"Ministère de la Culture", url:"https://archeologie.culture.gouv.fr/archeo-sous-marine/fr/la-lomellina-villefranche-sur-mer"
  },
  {
    id:"med-lune", country:"FR", ship:"sail", ja:"帆船 ラ・リュヌ", en:"La Lune",
    lat:42.9, lon:5.9, depth:90, length:38.5, year:1664,
    region:["フランス南部・トゥーロン沖","Southern France · off Toulon"],
    note:["フランスの兵士を乗せ、遠くの海から帰ってくるところでした。","La Lune was bringing French soldiers back from an expedition."],
    story:["ルイ14世の時代の船を調べるために、やわらかい爪や人の手に似た道具をつけた水中ロボットが試されました。","To study this ship from the reign of Louis XIV, researchers tried fitting an underwater robot with a soft claw and then a hand shaped like ours."],
    attitude:null,
    source:"Ministère de la Culture", url:"https://archeologie.culture.gouv.fr/archeo-sous-marine/en/lune"
  },
  {
    id:"med-donator", country:"FR", ship:"cargo", ja:"貨物船 ドナトール", en:"Donator (Prosper Schiaffino)",
    lat:42.9, lon:6.4, depth:52, length:78, year:1945,
    region:["フランス南部・イエール諸島沖","Southern France · off the Hyères Islands"],
    note:["アルジェリアへ豆やジャガイモを届け、帰りはワインを運びました。","Donator took dried pulses and potatoes to Algeria and carried wine on the way back."],
    serviceUrl:"https://destination.portcros-parcnational.fr/outdoor-site/29-Plongee-sur-l-epave-du-Donator",
    story:["大きなスクリューのほかに、予備のスクリューまで積んでいました。今はウミウチワやカイメンが船の上で育っています。","This cargo ship carried a spare propeller as well as the one it used. Sea fans and sponges now grow on its upper structures."],
    attitude:["甲板を上にして直立","Upright"],
    source:"Provence-Alpes-Côte d’Azur Tourisme", url:"https://provence-alpes-cotedazur.com/decouvrir/espaces-naturels/patrimoine-naturel/le-donator-hyeres-fr-3261553/"
  },
  {
    id:"med-minerve", country:"FR", ship:"sub", ja:"潜水艦 ミネルヴ", en:"Minerve",
    lat:42.6, lon:5.6, depth:2370, length:57.75, year:1968,
    region:["フランス南部・トゥーロン沖の深海","Deep Mediterranean · off Toulon, France"],
    note:["フランスのトゥーロン沖で、飛行機といっしょに訓練をしました。","Minerve took part in a training exercise with an aircraft off Toulon in France."],
    serviceUrl:"https://memorial-aen.fr/detail.php?id=1547",
    story:["見つかったのは2019年。音のはね返りを調べるソナーと、水中ロボットを組み合わせて探しました。","The search team used echoes from sonar and images from underwater robots. They found Minerve in 2019."],
    attitude:null,
    source:"Marine nationale · Cols bleus", url:"https://www.colsbleus.defense.gouv.fr/sites/default/files/2022-10/CB3082.pdf#page=42"
  },
  {
    id:"med-rubis", country:"FR", ship:"sub", ja:"潜水艦 リュビ", en:"Rubis",
    lat:43.1, lon:6.8, depth:41, length:65.9, year:1958,
    region:["フランス南部・カマラ岬沖","Southern France · off Cape Camarat"],
    note:["スコットランドのダンディーを出て、ノルウェーの海で機雷を置く仕事をしました。","Rubis sailed from Dundee in Scotland to lay mines in Norwegian waters."],
    serviceUrl:"https://www.ordredelaliberation.fr/les-unites-militaires-compagnon/sous-marin-rubis",
    story:["トゥーロンで造られ、遠くスコットランドでも働いた潜水艦です。今は白い砂の上に眠っています。","Built in Toulon, this submarine served as far away as Scotland. It now rests on white sand off the French coast."],
    attitude:["砂の上に水平に着底","Resting level on the sand"],
    source:"Provence-Alpes-Côte d’Azur Tourisme", url:"https://provence-alpes-cotedazur.com/decouvrir/espaces-naturels/patrimoine-naturel/le-rubis-ramatuelle-fr-3260772/"
  },
  {
    id:"med-roma", country:"IT", ship:"naval", ja:"戦艦 ローマ", en:"Roma",
    lat:41.2, lon:8.6, depth:1200, length:240.7, year:1943,
    region:["イタリア・サルデーニャ島北方","Northern Sardinia · Gulf of Asinara"],
    note:["イタリア海軍の船をまとめる旗艦で、ここから仲間の船に指示を出しました。","As flagship of the Italian fleet, Roma carried the officers who directed the other ships."],
    serviceUrl:"https://www.marina.difesa.it/noi-siamo-la-marina/notizie/Pagine/20081126_museovenezia.aspx",
    story:["海の底にも深い谷があります。水中ロボットの調査で、ローマの船体が谷の中の何か所にも分かれていることがわかりました。","There are deep valleys under the sea, too. Underwater robots found separate parts of Roma scattered across a submarine canyon."],
    attitude:null,
    source:"Marina Militare", url:"https://www.marina.difesa.it/media-cultura/Notiziario-online/Pagine/21080906_vieste_corazzata_roma.aspx"
  },
  {
    id:"med-bande-nere", country:"IT", ship:"naval", ja:"軽巡洋艦 ジョヴァンニ・デッレ・バンデ・ネーレ", en:"Giovanni delle Bande Nere",
    lat:38.6, lon:15.1, depth:1730, length:169.3, year:1942,
    region:["イタリア・ストロンボリ島沖","Tyrrhenian Sea · off Stromboli, Italy"],
    note:["仲間の巡洋艦と組んで、リビアへ向かう船を守りました。","This cruiser teamed up with another cruiser to escort a convoy to Libya."],
    serviceUrl:"https://www.picocavalieri.org/pubblicazioni_altre/Albo_Oro_dei_Caduti_Ferraresi_1940-1946_a_cura_di_Bertelli_Gian_Paolo.pdf#page=63",
    story:["船の形を探すロボットのあとを、カメラを持ったロボットが追いました。映像には三つに分かれた船体が写っていました。","One underwater robot searched for shapes on the seafloor. A second robot filmed the three sections of the cruiser."],
    attitude:null,
    source:"Marina Militare", url:"https://www.marina.difesa.it/media-cultura/press-room/comunicati/Pagine/2019_034.aspx"
  },
  {
    id:"med-scire", country:"IT", ship:"sub", ja:"潜水艦 シレ", en:"Scirè",
    lat:32.9, lon:34.8, depth:40, length:60, year:1942,
    region:["地中海東部・ハイファ沖","Eastern Mediterranean · off Haifa"],
    note:["水の中で人が乗って進む、小さな乗り物を運べるようにした潜水艦です。","Scirè was fitted to carry small underwater vehicles for divers."],
    serviceUrl:"https://www.marina.difesa.it/cosa-facciamo/storia/la-nostra-storia/medaglie/Pagine/scire.aspx",
    story:["この潜水艦は、水面ではディーゼルエンジンで、水の中では電気モーターで進みました。","This submarine used diesel engines on the surface. Underwater, it switched to electric motors."],
    attitude:null,
    source:"Marina Militare", url:"https://www.marina.difesa.it/media-cultura/Notiziario-online/Pagine/20230927_Nave_Morosini_e_Scire_ricordo_caduti_affondamento_Regio_sommergibile_Scire.aspx"
  },
  {
    id:"med-veniero", country:"IT", ship:"sub", ja:"潜水艦 セバスティアーノ・ヴェニエーロ", en:"Sebastiano Veniero",
    lat:36.6, lon:15.3, depth:54, length:67, year:1925,
    region:["イタリア・シチリア島南東沖","Southeastern Sicily · off Cape Passero"],
    note:["潜水艦の動かし方を練習するために使われました。","Crews used this submarine to practise working underwater."],
    story:["古い記録と海での調査を照らし合わせ、1978年にこの潜水艦の名前がわかりました。","By comparing historical records with what he saw underwater, a researcher identified this submarine in 1978."],
    attitude:["左側を下にして横向き","On its port side"],
    source:"Marina Militare", url:"https://www.marina.difesa.it/media-cultura/Notiziario-online/Pagine/20173006_smgveniero.aspx"
  },
  {
    id:"med-karwela", country:"MT", ship:"passenger", ja:"客船 カルウェラ", en:"MV Karwela",
    lat:36, lon:14.2, depth:41, length:50, year:2006,
    region:["マルタ・ゴゾ島南部の海","Malta · southern Gozo"],
    note:["マルタのグランドハーバーをめぐり、お客さんに港の景色を見せました。","Karwela took visitors sightseeing around Malta’s Grand Harbour."],
    story:["海の生きもののすみかにするため、きれいに洗ってから、砂の上にまっすぐに置きました。","Karwela was cleaned and lowered upright onto sand to make a new home for marine life."],
    attitude:["甲板を上にして直立","Upright"],
    source:"MaltaDives", url:"https://maltadives.com/sites/mvkarwela-xattlahmar/en"
  },
  {
    id:"med-um-el-faroud", country:"LY", ship:"cargo", ja:"タンカー ウム・エル・ファルード", en:"MV Um El Faroud",
    lat:35.7, lon:14.4, depth:36, length:110, year:1998,
    region:["マルタ島南岸沖","Southern Malta · off Wied iż-Żurrieq"],
    note:["船の中の大きなタンクに石油を入れて運んだ、リビアの船です。","This Libyan ship carried oil in large tanks inside its hull."],
    story:["魚のすみかにするために沈められました。のちに大きな嵐で二つに分かれ、前と後ろが少しずれて並んでいます。","It became an artificial reef. A later storm split the ship in two, leaving the bow and stern out of line."],
    attitude:["船首側は前に傾き、船尾側は深く沈む","Bow section tilted forward, stern settled deeper"],
    source:"MaltaDives", url:"https://maltadives.com/sites/umelfaroud-wiedizzurrieq"
  },
  {
    id:"med-urge", country:"GB", ship:"sub", ja:"潜水艦 アージ", en:"HMS Urge",
    lat:35.9, lon:14.7, depth:110, length:58, year:1942,
    region:["マルタ島東方","Eastern Malta · off Grand Harbour"],
    note:["マルタを出発して、地中海を見回った潜水艦です。","Urge patrolled the Mediterranean from Malta."],
    story:["2021年、船の上に突き出た塔に「RGE」の文字が見つかりました。名前の最後の三文字が手がかりになりました。","In 2021 divers read “RGE” on the submarine’s tower. Those last three letters of the name helped confirm its identity."],
    attitude:["正立、船首は海底に埋まる","Upright, bow buried in the seabed"],
    source:"The Virtual Museum · Underwater Malta", url:"https://underwatermalta.org/discover/hms-urge/"
  },
  {
    id:"med-kujawiak", country:"PL", ship:"naval", ja:"護衛駆逐艦 クヤヴィアク", en:"ORP Kujawiak",
    lat:35.8, lon:14.6, depth:97, length:85.34, year:1942,
    region:["マルタ島南東の海","Southeastern Malta"],
    note:["大西洋や地中海、北海で、まとまって進む船を守りました。","Kujawiak escorted convoys across the Atlantic, the Mediterranean and the North Sea."],
    story:["ポーランドの船です。後ろの部分には、船の向きを変えるかじと、前に進むためのスクリューが残っています。","At the stern of this Polish ship, the rudder that steered it and the propellers that drove it forward are still in place."],
    attitude:["左側を下にして横向き","On its port side"],
    source:"The Virtual Museum · Underwater Malta", url:"https://underwatermalta.org/discover/orp-kujawiak-l72/"
  },
  {
    id:"med-zenobia", country:"SE", ship:"cargo", ja:"貨物フェリー ゼノビア", en:"MS Zenobia",
    lat:34.8, lon:33.7, depth:42, length:172, year:1980,
    region:["キプロス島・ラルナカ湾周辺","Cyprus · Larnaka Bay area"],
    note:["トラックごと荷物を運べるフェリーで、初めての航海では108台を積みました。","This ferry carried trucks with their cargo still aboard. It took 108 on its first voyage."],
    story:["今は横向きの船のそばをウミガメが泳ぐこともあります。","Today turtles sometimes swim past the ship, which lies on its side."],
    attitude:["左側を下にして横向き","On its port side"],
    source:"Visit Cyprus", url:"https://www.visitcyprus.com/discover-cyprus/sports-training/sports-diving/ms-zenobia-shipwreck/"
  },
  {
    id:"med-stubborn", country:"GB", ship:"sub", ja:"潜水艦 スタボーン", en:"HMS Stubborn",
    lat:36.1, lon:14.4, depth:57, length:66, year:1946,
    region:["マルタ島北部の海","Northern Malta · St Paul’s Bay area"],
    note:["イギリス海軍の潜水艦で、ノルウェーの沖で活動しました。","This British submarine operated off the coast of Norway."],
    serviceUrl:"https://www.uboat.net/allies/warships/ship/3455.html",
    story:["役目を終えたあと、音のはね返りで水中のものを見つけるソナーの練習に使われました。","After its service at sea, this submarine helped crews practise using sonar. Sonar finds things underwater by listening for echoes."],
    attitude:["ほぼ直立、やや右に傾く","Upright with a slight starboard list"],
    source:"The Virtual Museum · Underwater Malta", url:"https://underwatermalta.org/discover/hms-stubborn/"
  },
  {
    id:"med-polynesien", country:"FR", ship:"passenger", ja:"客船 ポリネジアン", en:"SS Polynésien",
    lat:35.8, lon:14.7, depth:68, length:152.5, year:1918,
    region:["マルタ島南東沖","Southeastern Malta · off Marsaskala"],
    note:["スエズ運河を通って、フランスとオーストラリアを結んだ客船です。","This liner linked France and Australia by way of the Suez Canal."],
    serviceUrl:"https://heritagemalta.mt/explore/ss-polynesien/",
    story:["のちに戦争が始まると、兵士を運ぶ船になりました。","During the First World War it carried troops."],
    attitude:["左側に約45度傾く","Leaning about 45° to port"],
    source:"The Virtual Museum · Underwater Malta", url:"https://underwatermalta.org/discover/ss-polynesien/"
  },
  {
    id:"med-olympus", country:"GB", ship:"sub", ja:"潜水艦 オリンパス", en:"HMS Olympus",
    lat:36, lon:14.6, depth:115, length:86.5, year:1942,
    region:["マルタ島北東の海","Northeastern Malta · off Grand Harbour"],
    note:["マルタに物を届けるため、せまい潜水艦の中に荷物を積みこみました。","The crew made room inside this submarine for supplies bound for Malta."],
    story:["1930年から働いた潜水艦です。長いあいだ海を見回れるよう、たくさんの燃料を積めました。","Olympus entered service in 1930. Large fuel tanks made long patrols possible."],
    attitude:["甲板を上にして直立","Upright"],
    source:"The Virtual Museum · Underwater Malta", url:"https://underwatermalta.org/discover/hms-olympus/"
  },
  {
    id:"med-sirio", country:"IT", ship:"passenger", ja:"移民船 シリオ", en:"SS Sirio",
    lat:37.6, lon:-0.5, depth:40, length:115, year:1906,
    region:["スペイン南東部・パロス岬沖","Southeastern Spain · off Cabo de Palos"],
    note:["イタリアのジェノバから、南米のブエノスアイレスへ向かう人を乗せました。","Sirio carried passengers from Genoa in Italy bound for Buenos Aires in South America."],
    serviceUrl:"https://armada.defensa.gob.es/ArmadaPortal/ShowPropertyServlet?nodePath=%2FBEA+Repository%2FDesktops%2FPortal%2FArmadaEspannola%2FPages%2Fcienciaorgano%2F02cienciaihcn%2F08losmaresrelatados%2F08losmaresrelatados-es%2FVAPORSIRIO%2F%2Farchivo#page=1",
    story:["近くにいた船の人たちが、乗客を助けにかけつけました。","People on nearby boats came to the passengers’ aid."],
    attitude:null,
    source:"JONNPR · SciELO España", url:"https://scielo.isciii.es/scielo.php?pid=S2529-850X2020001000012&script=sci_arttext"
  }
];
