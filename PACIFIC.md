# 太平洋の詳しい海底地形 ｜ Pacific regional bathymetry

サボ島北西の海域とマリアナ海溝のチャレンジャー海淵について、1辺約26～27 kmの範囲を抽出した。海底の谷や斜面を表すための広域の地形格子で、船や遺物の位置は含まれない。航海や潜水には使えない。

**提供元　[Global Multi-Resolution Topography (GMRT) Synthesis](https://www.gmrt.org/) v4.5.1**  
2026年12月28日取得。[利用条件](https://www.gmrt.org/about/terms_of_use.php)に従い、地形データのライセンスは [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/) を維持する。[データ DOI 10.1594/IEDA.100001](https://doi.org/10.1594/IEDA.100001)。

| 海域 | 東西 × 南北の格子点数 | 有効点数 | 水深の範囲 | 出力格子の間隔 |
| --- | ---: | ---: | ---: | ---: |
| [サボ島北西の海域](https://www.gmrt.org/services/GridServer?north=-8.88&west=159.48&east=159.72&south=-9.12&layer=topo-mask&format=coards&resolution=max) | 440 × 444 | 195,360 | 1,056～1,727 m | 約60.5 m |
| [チャレンジャー海淵](https://www.gmrt.org/services/GridServer?north=11.488&west=142.468&east=142.708&south=11.248&layer=topo-mask&format=coards&resolution=max) | 438 × 445 | 194,910 | 7,937～10,931 m | 約60.0 m |

表の海域名からGMRTの抽出サービスに移動できる。公開版の更新に伴い、同じ条件で新しい値が返ることがある。

## 数字の読み方

[GridServerの説明](https://www.gmrt.org/services/gridserverinfo.php)に従い、高解像度データが寄与する水域を抽出する `topo-mask` を使った。[GMRTの概要](https://www.gmrt.org/about/)と[データの提供元一覧](https://www.gmrt.org/contributors/index.php)によると、深海の測深データは多くの場合、約100～120 m程度の間隔で処理される。取得したファイルの格子点は約60 mおきに並ぶが、各点で独立に測深したことや、その細かさまでの精度を保証するものではない。各船の航跡や個々の測深記録との照合は行っていない。

本作では、GMRTの統合地形モデルを観測に基づく推定地形として扱う。世界地形の15秒格子の拡大は行っていない。格子の最深値はこのデータと抽出範囲での値であり、海淵の最深記録とは異なる。サボ島北西の代表点付近の格子水深は約1,390 m。比叡の見学場面は[史跡資料](HISTORY.md)に基づく別の表現で、代表点を沈没地点として扱わない。

## 変換と検査

1. 開発用の生成スクリプト `tools/pacific.py`で、GMRTのCOARDS形式のNetCDFファイルを読み、SHA-256、版、座標、標高の単位を確認する。
2. GMRTの経度・緯度軸をそのまま使い、全点欠測だった外縁の行だけを除いた。サボ島北西では南北に各1行、チャレンジャー海淵では南に1行。残る390,270点に欠測はない。
3. 標高を最寄りの整数メートルに丸めた。ファイルは南から北、行内は西から東の順の符号付き16ビット、リトルエンディアン。水中は負、欠測の予約値は −32,768。JSONの `west` と `south` は南西端の格子点、`dx` と `dy` は度単位の間隔を示す。
4. 出力を再読込して原値との差が全点で0.5 m以内であることを確認した。これは丸めの検査で、測深の精度ではない。別途取得した同じGMRTのArcASCII形式とも地形の向きと値の傾向を照合した。

Python 3.10以降とNumPyがあれば、プロジェクトのルートで `python tools/pacific.py --fetch` を実行すると、隣接する `Puka-Terrain-QA/pacific` に入力ファイルと変換済みの中間ファイルを作成できる。保存済みの入力を使う場合は `--fetch` を省く。データ改訂により入力のハッシュが異なる場合は、変換を止める。

## Attribution

Regional bathymetry from the **[Global Multi-Resolution Topography (GMRT) Synthesis](https://www.gmrt.org/)**, version 4.5.1, retrieved 28 December 2026, [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). [Data DOI](https://doi.org/10.1594/IEDA.100001). The project selected two masked regional grids, omitted empty outer rows, rounded elevations to metres and repacked them for offline use. Output node spacing is approximately 60 m. Source resolution varies. These models are unsuitable for navigation.

Ryan, W. B. F., S. M. Carbotte, J. Coplan, S. O’Hara, A. Melkonian, R. Arko, R. A. Weissel, V. Ferrini, A. Goodwillie, F. Nitsche, J. Bonczkowski and R. Zemsky (2009). [Global Multi-Resolution Topography (GMRT) synthesis data set](https://doi.org/10.1029/2008GC002332). *Geochemistry, Geophysics, Geosystems*, 10, Q03014.
