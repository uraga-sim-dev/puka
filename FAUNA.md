# プカの生き物図鑑

通常図鑑は878項目（海水864、淡水14）です。従来の141項目に [魚200](LIFE-REEFFISH.md)、[深海魚71](LIFE-ABYSS.md)、[底生生物・海藻など193](LIFE-BENTHOS.md)、[大型の生き物など139](LIFE-SWIMMERS.md)、[カニ、エビ、タコ、イカ、クラゲ86](LIFE-INVERTS.md)、[北極と南極の12項目](LIFE-POLAR.md)、[地中海の12項目](LIFE-MEDITERRANEAN.md)、[大西洋の12項目](LIFE-ATLANTIC.md)、[北極と南極の追加12項目](LIFE-ICE-SEAS.md) を加えました。[魚の標本1,867項目](LIFE-SPECIMENS.md) は別に収録しています。[日本の沿岸とサンゴ礁](LIFE-REEF-DETAIL.md)、[地中海と西大西洋](LIFE-ATLANTIC-MED.md)、[魚の日本語名](LIFE-JA-NAMES.md) に参照資料を記載しました。学名の一致は重複から除外しています。異名と最新の分類は全件照合していません。

標本の項目では横・上・正面から体の形を比べられます。長さの比は標準体長を100とした値です。図鑑・地図・発見記録で生き物と魚の標本を分けています。標本は選んだときに観察できます。異なる学名でも、共通の体形を使うため見た目が非常によく似る場合があります。目やひれ、色、泳ぎ方などに推定が入ります。出現する水深と見学場所は観察用に設定しました。地図の印から、または図鑑で名前や分類を選ぶと見に行けます。名前を表示すると「見た」記録が端末に残ります。

## くらべる

図鑑の水域を選ぶと、その水域で見られる項目だけが表示されます。「くらべる」では同じ見学地点を持つ2項目を並べます。沿岸の魚60組と、地中海6組、大西洋6組、北極3組、南極3組の計78組です。相手が複数いる場合は「つぎの あいて」で切り替えます。表示サイズは比較用で、実際の大きさの目安は名前の横にあります。見ただけでは発見記録は付きません。

項目や見学先を更新したら、ゲームのフォルダで `node tools/life-count.cjs --guide-waters` を実行して表示できる水域を再集計し、`node tools/guide-pairs.cjs` で照合できます。地形を読み込むのは集計時だけです。ゲームの図鑑を開いても外部通信はありません。

## もとの141項目

従来の141項目のうち、種まで示した項目が136件、属などでまとめた項目が4件、ジャワ海溝の写真観察に基づく暫定的な分類が1件です。ミズクラゲ、クリオネ、ヒラタカムリクラゲ、メンダコはそれぞれ仲間を一つにまとめました。ヒロンデレア属の一部のように一般名の確認が難しい場合は学名を表示します。

ペンギンには [Penguins International の18種区分](https://www.penguinsinternational.org/penguin-species/)を採用しました。成鳥のくちばし、足、かざり羽、胸や顔の模様などを描き分けています。分類方法によって種数に違いがあります。

## 51項目から141項目への拡張と近景の模型

出典と利用範囲は [魚34種](LIFE-FISH.md)、[大型の生き物24種](LIFE-LARGE.md)、[底生生物・海藻・海草25種](LIFE-BOTTOM.md)、[タコ・イカ・クラゲ7項目](LIFE-SOFT.md) に分けて記載しました。開発版の別冊「海域・深さ別集計と写真」は保護者・制作者向けで、参照資料への外部リンクを含みます。

画面に出る図鑑の生き物は一度に1〜2個体です。ゲーム内の場所と水深に合う候補から、未観察、見学深度に近いもの、登場月の設定があるものはその月に優先します。月は端末の暦を使った演出です。季節を問わず図鑑から再訪できます。

優先16項目にタテジマキンチャクダイ、モンガラカワハギ、キンメダイ、アオウミウシ、セイウチ、イロワケイルカ、ヒラシュモクザメの7項目を加えた計23項目には、オリジナルの動く形をもとに、Blender 4.5で面を細分化し輪郭や表面の凹凸と色を調整した近景模型があります。撮影・接近時は画面上の大きさに応じて切り替えます。編集用ファイルは 開発版の `Puka-Lite-QA/Life/` にあります。作り直すには `node tools/life-workshop.cjs 作業フォルダー` で形状を書き出し、BlenderのPython環境で `tools/life-workshop.py` の `build(Path(作業フォルダー))` に渡します。ゲームを遊ぶためにBlenderは不要です。

## 数値の読み方

- 大きさは姿を思い浮かべるための代表値です。ペンギンは立ったときの高さ、オニイトマキエイはひれを広げた幅、クラゲはかさの直径、イッカクは牙を除く長さを使いました。画面では小さな動物を拡大し、大きな動物を縮小します。
- 水深の範囲はゲームの中で出会える設定値です。生息の上限・下限を示すものではありません。地域の判定も大まかな海域・緯度経度で行います。季節移動、個体差、各地点での目撃履歴までは扱っていません。
- ペンギンの観察場所は各地域の沖合に設定したゲーム用の地点です。繁殖地や個体の追跡情報は含みません。18地点とも同梱の地形で海底まで15 m以上あることを確認しました。
- 模様と動きは、観察の手がかりになる特徴を強調して描いています。深海の生き物はライトを当てたときの色を想像して表現しました。発光の色や明るさ、泳ぐ速さは演出です。イカの吸盤は数を減らし、サメの歯は省略しました。ミツクリザメはあごを閉じて泳ぎます。

## 近くで見比べる16項目

図鑑の模型を指やマウスで回すと、背中とおなか、ひれの付き方などを見比べられます。海の中では同じ種類を群れにせず、一匹ずつ描きます。

- ジンベエザメの白い点と帯、マンタの腹側に並ぶえら、ホホジロザメの背中とおなかの色の境目、アカシュモクザメの横に広がる頭を観察してみてください。
- ハンドウイルカとシャチは尾びれを上下に振ります。コウテイペンギンとアカウミガメは左右のひれを動かします。ペンギンはほかの17種も図鑑に載っています。
- カクレクマノミの白い帯と黒い縁、コクテンフグの黒い点、クロウミウマの尾の巻き方、ミズダコの腕の内側を観察できます。
- ミズクラゲの仲間には半透明のかさと4本の口腕、クリオネの仲間には左右に広がる翼足があります。チョウチンアンコウは光る飾り、ダイオウイカは大きな目と2本の長い触腕が目印です。

## 新しい4種類の観察場所

海域と深さは図鑑から移動するための設定です。参考資料で実際に確認した特徴を下にまとめました。座標は同梱の地形で水深を確認したゲーム内の地点です。

| 生き物 | 観察地点 | 模型・解説の手がかり |
|---|---|---|
| ミズダコ | モントレー湾 19 m | [モントレーベイ水族館](https://www.montereybayaquarium.org/animals-the-ocean/animals-a-to-z/giant-pacific-octopus)の腕の広がりと赤みのある細かな模様、色の薄い腕の裏側を参照しました。腕を広げた幅を2.5 mとし、8本を少しずつ違う形に曲げ、吸盤の数を減らしました。[新潟大学の記録](https://www.sc.niigata-u.ac.jp/sc/sadomarine/marinelife/mizudako.html)も参照しました。|
| クロウミウマ | 慶良間諸島 5 m | [沖縄美ら海水族館](https://www.churaumi.okinawa/fishbook/00000350/)にある海藻に巻きつく尾と直立姿勢、[FishBase の形態記載](https://www.fishbase.se/FieldGuide/FieldGuideSummary.php?c_code=458&genusname=Hippocampus&speciesname=kuda)の黄色い体色、暗い斑点、丸い冠と胴の骨質の輪を参照しました。高さは14 cmの設定です。|
| コクテンフグ | グレートバリアリーフ 11 m | [オーストラリア博物館](https://australian.museum/learn/animals/fishes/blackspotted-pufferfish-arothron-nigropunctatus-bloch-schneider-1801/)が紹介する黒い斑点と鼻先の明るい帯、[FishBase](https://www.fishbase.se/FieldGuide/FieldGuideSummary.php?GenusName=Arothron&SpeciesName=nigropunctatus&print=&sps=)の丸い尾びれと目元の暗い部分を参照しました。体を膨らませずに泳ぐ姿です。|
| アカシュモクザメ | ガラパゴス諸島北部 21 m | [フロリダ博物館](https://www.floridamuseum.ufl.edu/discover-fish/species-profiles/scalloped-hammerhead/)の頭の前縁のくぼみと背びれの形、[ダーウィン財団](https://datazone.darwinfoundation.org/en/checklist/?species=7847)の分布解説を参照しました。実際には群れることもあります。|

## 深海の観察ポイント

図鑑から移動するときの観察深度を `homeDepth` で指定しています。海域と生息水深をもとに、同梱の地形で水中になる場所を選びました。座標はゲーム用の代表地点で、そこに定住していることや、その地点で撮影されたことを示すものではありません。

| 生き物 | ゲーム内の海域と深さ | 観察の手がかりと参考資料 |
|---|---|---|
| ダイオウイカ | 小笠原諸島沖 700 m | [国立科学博物館](https://www.kahaku.go.jp/news/nid00000155.html)の調査海域と水深、[窪寺・森の調査報告](https://pmc.ncbi.nlm.nih.gov/articles/PMC1559985/)の全長推定を参考にしました。長い触腕2本を含めて約8 mです。[スミソニアンの解剖図](https://ocean.si.edu/ocean-life/invertebrates/giant-squid-anatomy)で腕8本と触腕の先の違いが分かります。|
| チョウチンアンコウ | 相模湾 650 m | [JAMSTEC](https://www.godac.jamstec.go.jp/bismal/j/view/9053362)の学名と和名、[東京大学の標本](https://www.aori.u-tokyo.ac.jp/project/3D/ct_scan/data_n11_chouchin.html)、[北太平洋漁業委員会の識別ガイド](https://www.npfc.int/system/files/2023-12/NPFC-2023-SSC%20BFME04-WP14%28Rev%201%29%20Fish%20ID%20Guide.pdf#page=67)、[カリフォルニア科学アカデミー](https://www.calacademy.org/learn-explore/specimens-in-focus/pacific-footballfish)を参照しました。丸い体に小さな突起があり、発光器に枝分かれした飾りがあるメスの姿です。|
| ペリカンアンコウ | モントレー湾 580 m | [MBARIの映像解説](https://www.mbari.org/news/amazing-black-sea-devil-anglerfish-observed-in-monterey-bay/)をもとに、メスの発光器と丸みのある輪郭を表現しました。|
| リュウグウノツカイ | 駿河湾 320 m | [JAMSTECの分類](https://www.godac.jamstec.go.jp/bismal/j/view/9000677)と[東海大学海洋科学博物館の解説](https://www.ecochil.net/article/30093/)を参照しました。銀色の細長い体、赤い背びれ、先が少し広がった腹びれが特徴です。|
| ラブカ | 駿河湾 510 m | [アクアマリンふくしま](https://www.aquamarine.or.jp/new-animals/rabuka/)の駿河湾での記録と[オーストラリア博物館](https://australian.museum/learn/animals/fishes/frill-shark-chlamydoselachus-anguineus-garman-1884/)の形態解説を参照しました。片側に6本ずつあるえらの割れ目を縁取りました。|
| ミツクリザメ | 相模湾 450 m | [オーストラリア博物館](https://australian.museum/learn/animals/fishes/goblin-shark-mitsukurina-owstoni/)と[フロリダ博物館](https://www.floridamuseum.ufl.edu/discover-fish/species-profiles/goblin-shark/)を参照しました。平たくのびた鼻先と小さな目、淡いピンク色の体が目印です。|

## 参考にした資料

初期51項目の参照先は `fauna.js` の `url` に入っています。2026年12月28日に公開ページや検索結果の記載を参照し、名前、分布や姿の手がかりを選びました。全属性の独立した検証は済んでいません。解説の文章、モデル、模様、アニメーションは新規に作成しました。外部の写真、3Dモデル、分布データベースは収録していません。コードは本体と同じMITライセンスです。

次の資料も参照しました。

- [フロリダ博物館のジンベエザメ](https://www.floridamuseum.ufl.edu/discover-fish/species-profiles/whale-shark/)を参考に、体側の3本の隆起と、ひれまで続く白い斑点、細い帯を表現しました。個体を識別できる写真の模様は使用していません。
- [BirdLife International のヒゲペンギン](https://datazone.birdlife.org/species/factsheet/chinstrap-penguin-pygoscelis-antarcticus) と [フィヨルドランドペンギン](https://datazone.birdlife.org/species/factsheet/fiordland-penguin-eudyptes-pachyrhynchus)
- [Australian Antarctic Program のコウテイペンギン](https://www.antarctica.gov.au/about-antarctica/animals/penguins/emperor-penguin/)
- [UC Davis によるウツボの顎の解説](https://www.ucdavis.edu/news/alien-jaws-help-moray-eels-feed)
- [JAMSTEC のマリアナ海溝調査](https://www.jamstec.go.jp/j/about/press_release/archive/2017/20170824.pdf)
- [JAMSTEC のドクウツボ](https://www.godac.jamstec.go.jp/bismal/j/view/9037984) と [ヒラタカムリクラゲ属の和名](https://www.godac.jamstec.go.jp/bismal/j/view/9000292)

## モデルを追加するとき

表示時の細かさは画面上の大きさで切り替えます。基本寸法が描画バッファ上で134ピクセル未満になると軽量版を作り、178ピクセル以上に戻ると精細版を表示します。切替点を二つに分け、境界でのちらつきを抑えます。カメラの望遠倍率も計算に含めます。図鑑では常に精細版を使います。

`node tools/fauna-check.cjs` で全項目の図鑑の移動先、出現条件、座標とアニメーション、距離や望遠による切り替えをテストできます。旧版の16項目の三角形の合計は精細版370,318枚、軽量版59,506枚でした。これは全モデルを別々に測った合計で、処理速度や同時表示数を表す値ではありません。

1. `species()` の引数に固有ID、和名、英名、学名、大きさ、出現水深、環境、日英解説、出典を渡します。地図と図鑑で異なるIDを使います。
2. 地域を限定する場合は `native()` に範囲を追加します。ペンギンは `bird()` で観察場所と日英の地名も設定できます。
3. `make()` の分岐にモデルの組み立て関数を登録します。ローカル座標で前方が +X、上方向が +Y です。基準寸法を1にそろえます。高さや翼幅、牙、触手などは基準寸法を超えることがあります。
4. 関数の戻り値は秒単位の時刻を受け取るアニメーション関数です。表示中のモデルに対して `group.userData.tick(seconds)` を呼びます。
5. `Nav.home` から移動し、`Nav.can` が成立することをテストしてください。
