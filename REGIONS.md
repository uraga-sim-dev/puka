# 北極点・エーゲ海・バミューダの地形資料

各データの取得日は2026年12月28日です。測深、既存の海図や別の地形モデル、補間などが組み合わされています。格子間隔は実際の測量間隔や精度を保証しません。ゲームで表示する水深は推定値です。航海や海上の安全に関する判断には使用できません。

| 地域 | 使用格子 | 収録した標高の範囲 | 原資料の高さの基準 |
|---|---|---|---|
| 北極点周辺 | 100 m、1,216 × 1,216点 | −4,472〜−1,484 m | おおむね平均海面。古い資料には基準の違いがあります |
| エーゲ海・サントリーニ島周辺 | 3.75秒、480 × 384点 | −558〜712 m | 最低天文潮位（LAT） |
| バミューダ諸島周辺 | 約1秒、1,601 × 1,153点 | −3,599〜76 m | 平均海面（MSL） |

各地域の格子は元の間隔で切り出し、南西端から東へ、次いで北へ進む順に並べ、標高を1 m単位の整数に丸めました。基準面の違いを補正するデータは追加していません。これらの切り出し範囲内で、欠損値は3地域とも0件です。

## 北極点

この作品には [Jakobsson, M. et al. (2026). International Bathymetric Chart of the Arctic Ocean (IBCAO), version 5.2. GEBCO](https://doi.org/10.17043/ibcao-5.2) を加工した情報が含まれます。原データベースは [Open Data Commons Attribution License 1.0 (ODC-By)](https://opendatacommons.org/licenses/by/1-0/) の下で提供されています。[提供元の説明と利用条件](https://bolin.su.se/data/ibcao-5.2) と [配布元 GEBCO の免責事項](https://www.gebco.net/data-products/gridded-bathymetry-data/arctic-ocean) も参照してください。

グリーンランドの氷床下の地形を含む100 m版から、北極点を囲む4枚の一部を抽出しました。対象は [EPSG:3996](https://epsg.io/3996) の原点を中心に約121.6 km四方です。極点は4点の間にあり、経度にかかわらず同じ位置です。切り出し後の中央4行、合計4,864点を、同版の一体型 GeoTIFF から別途取得した値と照合し、丸め前の値がすべて一致しました。

## エーゲ海

[EMODnet Bathymetry Consortium (2024). EMODnet Digital Bathymetry (DTM 2024)](https://doi.org/10.12770/cf51df64-56f9-4a99-b1aa-36b8d7b743a1). EMODnet High Resolution Seabed Mapping project IV. © European Union. [Creative Commons Attribution 4.0 International (CC BY 4.0)](https://creativecommons.org/licenses/by/4.0/).

欧州委員会海事・漁業総局が創設し、欧州海事漁業養殖基金が支援する [EMODnet](https://emodnet.ec.europa.eu/en/terms-use-emodnet-online-services-data-and-data-products) の WCS 2.0.1 から平均水深レイヤーを取得しました。西端24.95°E、東端25.45°E、南端36.35°N、北端36.75°N の範囲です。[資料のメタデータ](https://emodnet.ec.europa.eu/geonetwork/srv/api/records/cf51df64-56f9-4a99-b1aa-36b8d7b743a1) と GeoTIFF の座標変換行列を参照し、格子間隔には 1/960 度を採用しました。この地域で約93 m（東西）×116 m（南北）です。

## バミューダ

[NOAA National Centers for Environmental Information / National Geophysical Data Center (2013). Bermuda 1 arc-second Coastal Digital Elevation Model, DEM 5010](https://www.ncei.noaa.gov/metadata/geoportal/rest/metadata/item/gov.noaa.ngdc.mgg.dem:5010/html).

公開元は米国内で著作権保護の対象外としています。対象は統合地形モデルです。原資料には1993〜2012年の記録や標高・海底の補間値が含まれます。NetCDF の座標列を使用しているため、公称の1秒と実際の格子間隔には微小な差があります。

## 再現手順

Python 3.12、NumPy、JPEG 2000 対応の Pillow を使用しています。以下のコマンドは開発者向けです。ゲーム本体では外部のデータ取得や Python のセットアップは不要です。

~~~text
python -B tools/europe_grids.py ../Puka-Terrain-QA/regions --fetch
python -B tools/polar_grid.py ../Puka-Terrain-QA/regions --fetch
~~~

取得先はスクリプトと出力JSONの `input` に記録しています。手元に原資料がある場合は `--fetch` を省きます。北極点のスクリプトはHTTPの部分取得で必要な行を取り出します。元のGeoTIFF全体を取得する必要はありません。

生成される中間ファイルは地域別の `.bin` と `.json` です。標高はリトルエンディアンの符号付き16ビットで、水中が負、欠損は −32768 です。`west` と `south` は最初の格子点で、北極点だけは投影座標のメートル、残り2地域は経緯度の度数です。各データの利用条件はゲームのソースコードと別に適用されます。各提供元による本作の公認や推奨を意味しません。
