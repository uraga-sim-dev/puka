# 海の下の設備を見てみよう

通信・エネルギー・観測の14展示と、港・漁業・河川などの16展示があります。地図の印は海域や流域の目印です。現地の設置位置、配線、経路や正確な方位は収録していません。

## 観察のヒント

* FASTERの筒は弱くなった光を強める中継器です。パラオの分岐では枝が手前に曲がります。デュナンの岸側は保護管と石の下へ続きます。細い光ケーブルも見つけやすい太さに描きました。
* S-netとN-netは長い筒の中に地震計と水圧計が入る方式です。N-netの公表寸法は長さ2 m余り、太さ34 cm。S-netは2016年度から段階的に運用。N-netは2024年の気象庁による沖合データ活用開始と2025年の整備完了を区別しています。
* DONETは地面の動きを調べる低い容器、圧力や温度を測るセンサー、音を拾う棒状のハイドロフォンを見比べる展示です。NEPTUNEには丸いカメラ窓と両側の照明、上向きに音を送る流速計があります。実際には別々の場所に置かれることもある装置を一緒に並べています。
* シスターズ諸島では斜面の石と生きもの、シドニーでは二本の塔のすきまに注目。釜石港は石の山の上に大きな箱が載ります。洋上風車の下の一本のくいと、四脚をつなぐ斜材を比べてみましょう。
* 海底トンネルやねじぐいは地中の様子を見せる断面模型です。魚が通る展示では、網や支柱の形が隠れないように一匹ずつ描きます。

## 資料の使い方

展示はすべて自作の説明模型です。塗装や金具を含む形を組み立て、Blender で堆積物や付着生物を加えます。表面の光や錆の濃淡はゲームの中で計算します。メーカーの図面や写真、現場の観測値、実在する設備の傷み具合は使っていません。各部の寸法比や海底への埋まり方は見るために変えています。表示中の海底の深さやゲームの距離は、実物の寸法や設置水深を示しません。開始年は紹介した工事・開通・観測・供用などの年です。特定の年を示せない地域の漁法や浮標は空欄です。

個別の出典名と参照先は features-networks.js と features-civil.js の各項目にあります。以下は追加の参照資料です。出典の数値と仕組みを要約し、説明と図形はこの作品のために作成しました。外部の文章、写真、ロゴ、音声、三次元データは同梱していません。表示や動作に通信は使いません。各資料の権利は各発行元にあります。

### 陸揚げ地域と数字の読み方

* 海底区間、支線、観測網の合計を区別しています。観測を段階的に始めた網では、早い段階の年も表示します。観測装置の寸法やケーブルの太さは観察用に強調しています。陸揚げや沿岸の様子は仕組みを示すための想像図です。重要な設備の実際の座標や線形は収録していません。
* [防災科研の陸上局開所報告](https://www.bosai.go.jp/information/news/pdf/k_news194.pdf#page=14)にあるS-netの陸揚げ地域の例を載せました。[N-net](https://www.seafloor.bosai.go.jp/N-net/) の全長は沖合・沿岸の合計です。
* [JAMSTECのDONET資料](https://www.jamstec.go.jp/j/about/press_release/archive/2015/20150903.pdf#page=2)の約250 km は最初の熊野灘の基幹ケーブルです。[防災科研の観測網解説](https://www.seafloor.bosai.go.jp/DONET/)の51か所はDONET1とDONET2を合わせた数です。
* [ビクトリア大学の発表](https://www.uvic.ca/news/archive/topics/2009%2Bneptune-canada-ocean-observatory-goes-live%2Bmedia-release)と[Ocean Networks Canadaの解説](https://www.oceannetworks.ca/observatories/physical-infrastructure/cabled-networks/)で、NEPTUNEの開始年と規模を参照しました。
* [APAのBasslink](https://apa.com.au/operations-and-projects/power/basslink) では海底区間が約290 km、全体で約370 kmです。[J-POWERの北本連系設備](https://www.jpower.co.jp/ge/82/travel/)も海底区間の値を表示します。
* ランゲレッドは[Gasscoの個別解説](https://gassco.eu/rorledningsnettverk/langeled-south/)の1,166 kmを使用しました。同社の[英語の一覧](https://gassco.eu/en/transport-map/)には1,116 kmという異なる記載があるため概数です。
* [NECのFASTER開通発表](https://www.nec.com/en/press/201606/global_20160629_02.html)と[パラオ支線の発表](https://www.nec.com/en/press/201712/global_20171208_01.html)、[GoogleのDunant開通発表](https://cloud.google.com/blog/products/infrastructure/googles-dunant-subsea-cable-is-now-ready-for-service)も参照しました。地図や製品写真は転用していません。

### 観測網

* 防災科学技術研究所の観測点数・方式・導入年
  * `https://www.seafloor.bosai.go.jp/S-net/`
  * `https://www.bosai.go.jp/info/press/2015/pdf/20150410_01_press.pdf#page=5`（S-netの容器の外寸。接続部は含みません）
  * `https://www.seafloor.bosai.go.jp/N-net/`
  * `https://www.seafloor.bosai.go.jp/DONET/`
* 同研究所のN-net沖合データ活用と観測装置の寸法
  * `https://www.bosai.go.jp/info/press/2024/20241114.html`
  * `https://www.bosai.go.jp/information/news/pdf/k_news230.pdf`
* Ocean Networks Canada のNEPTUNE全長・カメラ・ハイドロフォンと、エンデバー海域の音響ドップラー流速計
  * `https://www.oceannetworks.ca/observatories/physical-infrastructure/cabled-networks/`
  * `https://data.oceannetworks.ca/DatasetLandingPage?doidataset=10.34943%2F95925228-eb0f-4571-9220-3d5e05e72d41`

### ケーブルとパイプライン

* NEC技報の光増幅・分岐・陸揚げの一般的な仕組み
  * `https://www.nec.com/en/global/techrep/journal/g10/n01/pdf/100102.pdf`
  * `https://www.nec.com/en/global/techrep/journal/g15/n03/pdf/150316.pdf`
  * `https://www.nec.com/en/global/techrep/journal/g10/n01/pdf/100111.pdf`
* Google Cloud のDunant公表長と、パラオ会計検査院公開のBSCC年次報告の支線概算長
  * `https://cloud.google.com/blog/products/infrastructure/a-quick-hop-across-the-pond-supercharging-the-dunant-subsea-cable-with-sdm-technology`
  * `https://palauopa.org/pdf/single-audits/FY%202017/2017-BSCC-Audit-Report-Final-Revised.pdf`
* J-POWER 北本の海底区間、National Grid 北海連系線、INPEX イクシスの陸上処理地
  * `https://www.jpower.co.jp/ge/pdf/ge82.pdf`
  * `https://www.nationalgrid.com/national-grid-ventures/interconnectors-connecting-cleaner-future/north-sea-link`
  * `https://www.inpex.com.au/projects/ichthys-lng/`

### 海と川の施設

* 神奈川県の定置網の仕組み、米国内務省開拓局の一般的な取水口の格子
  * `https://www.pref.kanagawa.jp/docs/jx3/cnt/f532586/p1045256.html`
  * `https://www.usbr.gov/tsc/techreferences/designstandards-datacollectionguides/finalds-pdfs/DS6-12.pdf`
* NSW州政府のシドニー沖魚礁の寸法・構造、国土交通省の釜石港の完成と復旧
  * `https://www.dpird.nsw.gov.au/fishing/recreational/resources/artificial-reef/sydney-offshore-artificial-reef`
  * `https://www.pa.thr.mlit.go.jp/kamaishi/020/030/030_kamaishikou.html`
* Busselton Jetty の桟橋延長と建設史
  * `https://busseltonjetty.com.au/jetty-history/the-jetty/`
  * `https://busseltonjetty.com.au/jetty-history/jetty-timeline/`
* 米国エネルギー省のブロック島沖運転開始、本四高速の明石海峡大橋供用開始、セントローレンス水路の現ウェランド運河完成
  * `https://www.energy.gov/cmei/systems/history-us-wind-energy-0`
  * `https://www.jb-honshi.co.jp/corp_index/company/enkaku/`
  * `https://greatlakes-seaway.com/en/the-seaway/300-years-history/`
