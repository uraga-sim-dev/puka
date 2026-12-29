# 海に沈んだ船の仕事と航海

図鑑の最初の一文と地図の見学カードには、その船の仕事や航海を載せています。船の大きさ、発見時の姿、水深などの資料は、船ごとの `url` と海域別の `WRECKS-*.md`、`HISTORY.md` に分けています。下表は船の仕事を調べるための参照先です。日本語と英語の紹介文は新たに書きました。外部の写真や図版は取り込んでいません。外部ページの文章・写真・図版の権利は各権利者に帰属します。

- 古代の黒海の船とロメッリーナの用途には推定が含まれます。伊402は設計変更について説明しています。燃料の輸送実績は示していません。
- エレバス、テラー、インヴェスティゲーターは乗組員が下船した年と、実際に船が沈んだ年を区別しています。紀元前の2隻には推定年代を使います。
- 沈設・放棄・座礁・沈没が別の時期なら、海域別の資料で採用した年を表示します。全長は使用当時の概数で、残存する船体の長さとは異なります。地図の位置と資料の水深は別の項目です。実際の航海や潜水には使えません。
- 今回は公開ページと検索結果の該当部分で短い船歴を照合しました。原典の全文を再調査したものではありません。比叡とセバスティアーノ・ヴェニエーロの船歴は、直接のページ取得ができず、記事・公的発表の検索結果に表示された記述を参照しました。

## 出力方法

`Puka-Lite` で `node tools/wreck-export.cjs` を実行すると、実際の起動順で船の資料を読み、`../Puka-Return/沈船一覧.json` に UTF-8 で保存します。識別子・船名・年・水深・全長・活躍・資料の URL・日英の図鑑本文・地図の印・不明な部分を分けています。図鑑本文はメートル法で、設定に応じた単位換算とふりがなの付加は表示時に行われます。JSON の null は不明を表します。

| 船名 | 船の仕事・航海 | 船歴の参照先 |
| --- | --- | --- |
| 戦艦 比叡 | 天皇を乗せる「お召し艦」をつとめ、切手の絵にもなりました。 | [trafficnews.jp](https://trafficnews.jp/post/83379) |
| 戦艦 霧島 | 太平洋で、飛行機を運ぶ空母のそばを走って守りました。 | [en.wikipedia.org](https://en.wikipedia.org/wiki/Japanese_battleship_Kirishima) |
| 重巡洋艦 ヴィンセンス | ミッドウェー島の近くで、空母ヨークタウンといっしょに行動しました。 | [www.history.navy.mil](https://www.history.navy.mil/research/histories/ship-histories/danfs/v/vincennes-ii.html) |
| 重巡洋艦 キャンベラ | オーストラリアのまわりの海を見回り、船の旅を守りました。 | [seapower.navy.gov.au](https://seapower.navy.gov.au/history/units/hmas-canberra-i) |
| 戦艦 大和 | 1942年から約1年、仲間の船に指示を送る「旗艦」をつとめました。 | [yamato-museum.com](https://yamato-museum.com/download-data/kyoup.pdf#page=4) |
| 病院船 ブリタニック | 海にうかぶ病院として、けがをした人を乗せて手当てをしました。 | [keadivers.com](https://keadivers.com/kea-underwater-historic-site/30-wrecks/89-brittanic.html) |
| 客船 タイタニック | イギリスのサウサンプトンから、お客さんを乗せてニューヨークをめざしました。 | [noaa.gov](https://noaa.gov/rms-titanic) |
| 戦艦 ビスマルク | 大西洋で、イギリスに物を運ぶ船の通り道をふさぐ役目をもっていました。 | [www.german-navy.de](https://www.german-navy.de/kriegsmarine/ships/battleships/bismarck/index.html) |
| 木造軍艦 マルス | バルト海でスウェーデンの船をまとめた、木造の旗艦です。 | [www.gue.com](https://www.gue.com/discovery-swedish-wreck-mars) |
| 黒海の古代ギリシャ船 | 古代のギリシャの商船と考えられます。黒海で何を運んでいたかは、まだわかりません。 | [www.smithsonianmag.com](https://www.smithsonianmag.com/smart-news/oldest-intact-shipwreck-discovered-black-sea-180970622/) |
| アンティキティラ島の沈船 | 青銅や大理石でできた像を、海をこえて運んでいました。 | [antikythera.org.gr](https://antikythera.org.gr/welcome/) |
| 駆逐艦 照月 | ガダルカナル島へ荷物を運ぶ船を、そばで守っていました。 | [nautiluslive.org](https://nautiluslive.org/video/2025/07/12/ijn-destroyer-teruzuki-discovered) |
| 軽巡洋艦 アトランタ | 南太平洋のヌメアへ向かう船を守りました。 | [www.history.navy.mil](https://www.history.navy.mil/content/history/nhhc/research/histories/ship-histories/danfs/a/atlanta-cl-51-iii.html) |
| 重巡洋艦 古鷹 | ガダルカナル島の近くで、青葉や衣笠といっしょに働いた巡洋艦です。 | [nlab.itmedia.co.jp](https://nlab.itmedia.co.jp/cont/articles/3291078/) |
| 輸送船 宏川丸 | ガダルカナル島に人や荷物を運んだ貨物船です。 | [pacificwrecks.com](https://pacificwrecks.com/ship/maru/hirokawa.html) |
| 輸送船 鬼怒川丸 | 島で必要な物を積み、ほかの輸送船といっしょにガダルカナル島をめざしました。 | [pacificwrecks.com](https://pacificwrecks.com/ship/maru/kinugawa.html) |
| 学童疎開船 対馬丸 | 沖縄の子どもたちを安全な場所に移すため、那覇の港を出ました。 | [www.tsushimamaru.or.jp](https://www.tsushimamaru.or.jp/about.php) |
| 潜水艦 伊402 | 飛行機を運ぶ計画から、飛行機の燃料を運ぶ船に設計が変わりました。 | [www.combinedfleet.com](https://www.combinedfleet.com/I-402.htm) |
| 掃海駆逐艦 エモンズ | 駆逐艦から、海にしかけられた機雷を取りのぞく船に生まれ変わりました。 | [pacificwrecks.com](https://pacificwrecks.com/ship/usn/DMS-22.html) |
| 客船 ヨンガラ | オーストラリアの東の海で、港から港へお客さんを運びました。 | [www.museum.qld.gov.au](https://www.museum.qld.gov.au/learn-and-discover/online-exhibitions/ss-yongala) |
| 貨物船 ブライス・スター | ホバートからキング島へ、畑で使う肥料などを運んでいました。 | [www.csiro.au](https://www.csiro.au/en/news/All/Articles/2023/May/mv-blythe-star-shipwreck-located) |
| 鉱石運搬船 アイアン・クラウン | オーストラリアの海で、マンガンという金属をふくむ鉱石を運びました。 | [www.csiro.au](https://www.csiro.au/en/news/all/news/2019/april/wwii-shipwreck-discovered-ss-iron-crown) |
| 潜水艦 伊124 | オーストラリアの北の海で機雷を置き、そのあと海を見回りました。 | [seapower.navy.gov.au](https://seapower.navy.gov.au/sites/default/files/2025-04/Minesweepers%20at%20War.pdf#page=144) |
| 潜水艦 AE1 | ニューギニアの近くで、駆逐艦パラマタと海を見回りました。 | [seapower.navy.gov.au](https://seapower.navy.gov.au/history/units/hmas-ae1) |
| 客船 プレジデント・クーリッジ | 約千人が乗れる客船で、戦争が始まると兵士を運びました。 | [www.vanuatu.travel](https://www.vanuatu.travel/au/technical-diving-in-vanuatu) |
| 輸送船 富士川丸 | トラック諸島の海で、飛行機を運ぶ仕事をしていました。 | [repository.si.edu](https://repository.si.edu/server/api/core/bitstreams/2e49b08e-d106-4d92-a783-c8e45c553439/content) |
| 客船 ミハイル・レールモントフ | お客さんを乗せ、ニュージーランドの海をめぐる旅に出ました。 | [nzhistory.govt.nz](https://nzhistory.govt.nz/page/sinking-mikhail-lermontov) |
| 帆船 ロメッリーナ | 地中海のジェノバで、遠くの港と品物をやりとりしたと考えられる大型船です。 | [www.mucem.org](https://www.mucem.org/sites/default/files/2019-09/lomellina-nef-genoise.pdf#page=1) |
| 帆船 ラ・リュヌ | フランスの兵士を乗せ、遠くの海から帰ってくるところでした。 | [archeologie.culture.gouv.fr](https://archeologie.culture.gouv.fr/archeo-sous-marine/en/lune) |
| 貨物船 ドナトール | アルジェリアへ豆やジャガイモを届け、帰りはワインを運びました。 | [destination.portcros-parcnational.fr](https://destination.portcros-parcnational.fr/outdoor-site/29-Plongee-sur-l-epave-du-Donator) |
| 潜水艦 ミネルヴ | フランスのトゥーロン沖で、飛行機といっしょに訓練をしました。 | [memorial-aen.fr](https://memorial-aen.fr/detail.php?id=1547) |
| 潜水艦 リュビ | スコットランドのダンディーを出て、ノルウェーの海で機雷を置く仕事をしました。 | [www.ordredelaliberation.fr](https://www.ordredelaliberation.fr/les-unites-militaires-compagnon/sous-marin-rubis) |
| 戦艦 ローマ | イタリア海軍の船をまとめる旗艦で、ここから仲間の船に指示を出しました。 | [www.marina.difesa.it](https://www.marina.difesa.it/noi-siamo-la-marina/notizie/Pagine/20081126_museovenezia.aspx) |
| 軽巡洋艦 ジョヴァンニ・デッレ・バンデ・ネーレ | 仲間の巡洋艦と組んで、リビアへ向かう船を守りました。 | [www.picocavalieri.org](https://www.picocavalieri.org/pubblicazioni_altre/Albo_Oro_dei_Caduti_Ferraresi_1940-1946_a_cura_di_Bertelli_Gian_Paolo.pdf#page=63) |
| 潜水艦 シレ | 水の中で人が乗って進む、小さな乗り物を運べるようにした潜水艦です。 | [www.marina.difesa.it](https://www.marina.difesa.it/cosa-facciamo/storia/la-nostra-storia/medaglie/Pagine/scire.aspx) |
| 潜水艦 セバスティアーノ・ヴェニエーロ | 潜水艦の動かし方を練習するために使われました。 | [www.marina.difesa.it](https://www.marina.difesa.it/media-cultura/Notiziario-online/Pagine/20173006_smgveniero.aspx) |
| 客船 カルウェラ | マルタのグランドハーバーをめぐり、お客さんに港の景色を見せました。 | [maltadives.com](https://maltadives.com/sites/mvkarwela-xattlahmar/en) |
| タンカー ウム・エル・ファルード | 船の中の大きなタンクに石油を入れて運んだ、リビアの船です。 | [maltadives.com](https://maltadives.com/sites/umelfaroud-wiedizzurrieq) |
| 潜水艦 アージ | マルタを出発して、地中海を見回った潜水艦です。 | [underwatermalta.org](https://underwatermalta.org/discover/hms-urge/) |
| 護衛駆逐艦 クヤヴィアク | 大西洋や地中海、北海で、まとまって進む船を守りました。 | [underwatermalta.org](https://underwatermalta.org/discover/orp-kujawiak-l72/) |
| 貨物フェリー ゼノビア | トラックごと荷物を運べるフェリーで、初めての航海では108台を積みました。 | [www.visitcyprus.com](https://www.visitcyprus.com/discover-cyprus/sports-training/sports-diving/ms-zenobia-shipwreck/) |
| 潜水艦 スタボーン | イギリス海軍の潜水艦で、ノルウェーの沖で活動しました。 | [www.uboat.net](https://www.uboat.net/allies/warships/ship/3455.html) |
| 客船 ポリネジアン | スエズ運河を通って、フランスとオーストラリアを結んだ客船です。 | [heritagemalta.mt](https://heritagemalta.mt/explore/ss-polynesien/) |
| 潜水艦 オリンパス | マルタに物を届けるため、せまい潜水艦の中に荷物を積みこみました。 | [underwatermalta.org](https://underwatermalta.org/discover/hms-olympus/) |
| 移民船 シリオ | イタリアのジェノバから、南米のブエノスアイレスへ向かう人を乗せました。 | [armada.defensa.gob.es](https://armada.defensa.gob.es/ArmadaPortal/ShowPropertyServlet?nodePath=%2FBEA+Repository%2FDesktops%2FPortal%2FArmadaEspannola%2FPages%2Fcienciaorgano%2F02cienciaihcn%2F08losmaresrelatados%2F08losmaresrelatados-es%2FVAPORSIRIO%2F%2Farchivo#page=1) |
| 帆船 ヘラ | 南米のチリから、硝石という鉱物を運んでいました。 | [divernet.com](https://divernet.com/scuba-diving/above-18m-exploring-the-hera-wreck/) |
| 潜水艦 A3 | イギリスのソレント海峡で、ほかの船といっしょに訓練をしました。 | [historicengland.org.uk](https://historicengland.org.uk/images-books/publications/hms-a1-conservation-statement-and-management-plan/9165-hms-m-a1-csmp/#page=39) |
| 潜水艦 M2 | 小さな水上飛行機をしまう部屋と、飛び立つための道具をそなえた潜水艦です。 | [sccd.royalnavy.mod.uk](https://sccd.royalnavy.mod.uk/-/media/rnweb/navynews/archivepdfs/2000s/2007/navy-news-september-2007-issue-638.pdf#page=13) |
| 軽巡洋艦 ドレスデン | 1918年にドイツの大洋艦隊に加わり、ほかの船と海に出た巡洋艦です。 | [www.scapaflowwrecks.com](https://www.scapaflowwrecks.com/wrecks/dresden/index.php) |
| 漁船 ユニティ | もとはマウント・ロイヤルという名前で、魚をとるための船でした。 | [www.scottishshipwrecks.com](https://www.scottishshipwrecks.com/unity/) |
| 漁船 ウィリアム・マネル | 漁に使うトロール漁船ですが、戦争中は仲間の船を守ったり機雷を取りのぞいたりしました。 | [divernet.com](https://divernet.com/scuba-diving/wreck-tours/wreck-tour-136-the-william-mannell/) |
| 貨物船 コロンビアン | 中米の市場に並ぶお皿など、海の向こうで売る品物を運びました。 | [archeologie.culture.gouv.fr](https://archeologie.culture.gouv.fr/archeo-sous-marine/en/colombian-1865-finistere) |
| 潜水艦 ヴァンデミエール | 1912年、フランスのコタンタン半島の沖で訓練に参加した潜水艦です。 | [archeologie.culture.gouv.fr](https://archeologie.culture.gouv.fr/archeo-sous-marine/fr/le-vendemiaire-1912-cotentin-manche) |
| 外輪船 フリードリヒ・フランツ2世 | バルト海を渡り、デンマークのコペンハーゲンまで人と荷物を運びました。 | [www.deutsche-flagge.de](https://www.deutsche-flagge.de/de/redaktion/dokumente/dokumente-bsh/bsh_j-bericht_2019-20.pdf#page=36) |
| グレーネ・イェーガレン | 1676年、スウェーデン海軍の仲間とエーランド島の沖で活動した帆船です。 | [www.vrak.se](https://www.vrak.se/en/explore/dive-deep-among-the-wrecks/1600-talet/1676-grone-jagaren) |
| 帆船 アンナ・マリア | スウェーデンのストックホルムで荷物を積み、ポルトガルのリスボンへ出発しました。 | [www.vrak.se](https://www.vrak.se/en/explore/dive-deep-among-the-wrecks/1700-talet/1709-anna-maria) |
| 貨物船 セドリック | イギリスのハルで石炭を積み、スウェーデンへ向かいました。 | [www.vrak.se](https://www.vrak.se/en/explore/dive-deep-among-the-wrecks/1900-talet/1910-cedric) |
| 客船 ハンザ | スウェーデンの本土から、ゴットランド島の町ヴィスビューへ人を運びました。 | [www.vrak.se](https://www.vrak.se/en/explore/dive-deep-among-the-wrecks/1900-talet/1944-hansa) |
| 潜水艦 U-352 | 北大西洋で、まとまって進む船を探す役目をもった潜水艦です。 | [monitor.noaa.gov](https://monitor.noaa.gov/shipwrecks/u-352.html) |
| 貨物船 カリブシー | 一度に約3,600トンものマンガン鉱石を積んで航海しました。 | [monitor.noaa.gov](https://monitor.noaa.gov/shipwrecks/caribsea.html) |
| 装甲艦 モニター | アメリカの南北戦争のとき、鉄の板で船体を守り、ハンプトンローズで活動しました。 | [monitor.noaa.gov](https://monitor.noaa.gov/150th/hampton.html) |
| 戦艦 武蔵 | 大和から旗艦の役目を引きつぎ、仲間の船を動かす司令部を乗せました。 | [rekishi-ch.jp](https://rekishi-ch.jp/column/article.php?column_article_id=46) |
| 空母 赤城 | 空母を中心とした日本の船の集まりで、ほかの船に指示を送る旗艦でした。 | [oceanexplorer.noaa.gov](https://oceanexplorer.noaa.gov/photogrammetry/akagi/) |
| 空母 加賀 | 飛行機を海の上から飛ばす空母で、初めは滑走路になる甲板が三段ありました。 | [oceanexplorer.noaa.gov](https://oceanexplorer.noaa.gov/photogrammetry/kaga/) |
| 空母 ヨークタウン | 珊瑚海とミッドウェー島の近くで、飛行機が飛び立ち、もどってくる基地になりました。 | [oceanexplorer.noaa.gov](https://oceanexplorer.noaa.gov/photogrammetry/yorktown/) |
| 空母 ワスプ | イギリスの飛行機スピットファイアを乗せ、地中海のマルタ島へ送り出しました。 | [www.history.navy.mil](https://www.history.navy.mil/research/histories/naval-aviation-history/involvement-by-conflict/world-war-ii/naval-aviation-in-wwii.html#page=22) |
| 空母 ホーネット | 1942年、陸の飛行場で使う大きな飛行機B-25を16機も海の上から飛ばしました。 | [www.history.navy.mil](https://www.history.navy.mil/content/history/nhhc/browse-by-topic/communities/naval-aviation/1940-1945.html) |
| 空母 レキシントン | 電気が足りなくなったアメリカの町タコマに、船でつくった電気を送りました。 | [www.navsource.net](https://www.navsource.net/archives/02/02.htm) |
| 重巡洋艦 インディアナポリス | 1936年、アメリカのルーズベルト大統領を乗せて中南米へ向かいました。 | [www.history.navy.mil](https://www.history.navy.mil/research/library/exhibits/roosevelt-1936-cruise-to-latin-america.html) |
| 駆逐艦 ジョンストン | フィリピンのサマール島の沖で、仲間の小さな空母を守りました。 | [www.history.navy.mil](https://www.history.navy.mil/content/history/museums/nmusn/explore/photography/ships-us/ships-usn-j/uss-johnston-dd-557.html) |
| 帆船 バタビア | オランダ東インド会社が貿易のために用意した、銀でできた品物を運んでいました。 | [collections.museum.wa.gov.au](https://collections.museum.wa.gov.au/collection/southern-collections-global-connections/story/2386/) |
| 巡洋戦艦 フッド | 1923年にイギリスを出て、仲間の船といっしょに世界をめぐりました。 | [www.hmshood.org.uk](https://www.hmshood.org.uk/history/empirecruise/index.htm) |
| 客船 ルシタニア | 大西洋を横切り、ニューヨークとイギリスのリバプールの間で人を運びました。 | [www.rmslusitania.info](https://www.rmslusitania.info/people/saloon/) |
| 客船 アンドレア・ドーリア | ジェノバからカンヌやナポリに立ち寄り、ニューヨークへ向かう人を乗せました。 | [catalogs.marinersmuseum.org](https://catalogs.marinersmuseum.org/object/ARI18267) |
| 探検船 エンデュアランス | 南極大陸を歩いて横切ろうとしたシャクルトンの探検隊を、氷の海へ運びました。 | [endurance22.org](https://endurance22.org/history-of-endurance) |
| 探検船 エレバス | フランクリン隊長を乗せ、北極の海を通りぬける道を探しに出ました。 | [www.parks.canada.ca](https://www.parks.canada.ca/lhn-nhs/nu/epaveswrecks/culture/histoire-history/navires-vessels) |
| 探検船 テラー | 南極を調べたあと、エレバスといっしょに今度は北極の海へ出発しました。 | [www.parks.canada.ca](https://www.parks.canada.ca/lhn-nhs/nu/epaveswrecks/culture/histoire-history/navires-vessels) |
| 探検船 インヴェスティゲーター | 北極の海で行方がわからなくなった、フランクリンの探検隊を探しに行きました。 | [parks.canada.ca](https://parks.canada.ca/pn-np/nt/aulavik/investigator/hms-investigator) |
| 探検船 クエスト | シャクルトンが最後の探検に使った船で、その後も北の海を航海しました。 | [rcgs.org](https://rcgs.org/about/news-releases/rcgs-finds-wreck-of-quest/) |
| 探検船 テラ・ノヴァ | スコットの探検隊を南極の海まで運んだ木造船です。 | [rcgs.org](https://rcgs.org/expedition-captures-first-detailed-imagery-of-robert-falcon-scotts-last-ship-terra-nova-using-cutting-edge-canadian-voyis-3d-technology/) |
| 客船 エンプレス・オブ・アイルランド | 新しい暮らしを始めるために海を渡った約11万7千人を、カナダへ運びました。 | [www.pc.gc.ca](https://www.pc.gc.ca/apps/dfhd/page_nhs_eng.aspx?id=12391) |
| 外輪客船 ポートランド | アメリカ東部のボストンと、メイン州のポートランドを結びました。 | [stellwagen.noaa.gov](https://stellwagen.noaa.gov/maritime/portland.html) |
| 漁船 ジョセフィン・マリー | 船の後ろから大きな網を引き、魚をとった鋼の船です。 | [stellwagen.noaa.gov](https://stellwagen.noaa.gov/maritime/josephine-marie.html) |
| 漁船 アクミー2号 | アメリカの家族が持っていた漁船で、船の後ろから網を引きました。 | [stellwagen.noaa.gov](https://stellwagen.noaa.gov/maritime/acme-II.html) |
| フェリー ル・ジョラ | セネガルの南の町ジガンショールと、首都ダカールを結んだフェリーです。 | [au-senegal.com](https://au-senegal.com/IMG/pdf/joola_041102.pdf#page=9) |
| 貨物船 マオリ | イギリスのロンドンで荷物を積み、ニュージーランドへ向かいました。 | [www.maritimemuseum.co.nz](https://www.maritimemuseum.co.nz/objects-of-desire-from-the-wreck-of-the-ss-maori) |
| 家畜運搬船 ダニア | 生きた牛などを海の向こうへ運ぶための船でした。 | [coastweek.tum.ac.ke](https://coastweek.tum.ac.ke/bitstream/handle/coastweek/789/CoastweekFULL%20Vol%2025%20Oct%202002-38.pdf?isAllowed=y&sequence=1#page=1) |
| 漁船 ステラ丸 | 大きな網を引いて魚をとった、日本のトロール漁船です。 | [www.padi.com](https://www.padi.com/us/en/blog/mauritius-wreck-diving-dream) |
| タンカー ブリティッシュ・ロイヤルティ | 石油を運ぶタンカーで、のちにモルディブで油をためておく船として働きました。 | [visitmaldives.com](https://visitmaldives.com/index.php/en/news/75th-anniversary-of-british-loyalty-wreck-to-be-celebrated) |
| 輸送船 リバティ | 鉄道の部品やゴムを積み、フィリピンへ向かっていた貨物船です。 | [mass.cultureelerfgoed.nl](https://mass.cultureelerfgoed.nl/usat-liberty) |
| 給糧艦 伊良湖 | 船の中で食べ物を冷やして、遠くの船で働く人たちに届けました。 | [www.combinedfleet.com](https://www.combinedfleet.com/Kyuryokan_c.htm) |
| 揚陸艦 チャーン | 人や乗り物を海から陸へ運ぶための船で、タイ海軍で働きました。 | [www.thailand-diving.org](https://www.thailand-diving.org/english/artificiel-reef/HTMS-chang-artificial-reef.php) |
| 汽船 イタタ | チリの汽船会社の船で、船室にも甲板にもお客さんを乗せました。 | [www.armada.cl](https://www.armada.cl/tradicion-e-historia/unidades-historicas/i/vapor-itata) |
| 木造艦 エスメラルダ | 帆と蒸気の力を使い分けたチリ海軍の船です。風で進むときはスクリューを引き上げられました。 | [www.armada.cl](https://www.armada.cl/tradicion-e-historia/unidades-historicas/e/corbeta-esmeralda-2) |
| 冷凍漁船 フォリアス | とった魚を船の中でこおらせて、新鮮なまま港へ運べる漁船でした。 | [causanaviajes.tur.ar](https://causanaviajes.tur.ar/snorkelling-naufragio-folias/) |
| 貨物船 カヴォ・アルテミディ | ブラジルからイギリスへ、鉄のかたまりを運んでいました。 | [www.naufragiosdobrasil.com.br](https://www.naufragiosdobrasil.com.br/naufragio/cavo-artemidi/) |
| 郵便汽船 ローヌ | 手紙などの郵便物とお客さんをいっしょに運ぶ、イギリスの汽船です。 | [bviscuba.org](https://bviscuba.org/destinations/rms-rhone/) |
| 貨物船 アンティラ | ドイツのハンブルク・アメリカ汽船会社で荷物を運んだ船です。 | [mass.cultureelerfgoed.nl](https://mass.cultureelerfgoed.nl/es-antilla) |
| 揚陸艦 シュピーゲル・グローブ | 人や乗り物を運ぶ船で、宇宙飛行士カーペンターの飛行を海から支えたこともあります。 | [www.history.navy.mil](https://www.history.navy.mil/research/histories/ship-histories/danfs/s/spiegel-grove.html) |
| 追跡船 ヴァンデンバーグ | 海の上から、空を飛ぶミサイルの動きを調べました。 | [vesselhistory.marad.dot.gov](https://vesselhistory.marad.dot.gov/ShipHistory/Detail/1821) |
