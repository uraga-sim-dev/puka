# プカと7つの海　船とブイ

## 水中で見られるもの

タイトルか、対応海域を泳いでいるときにメニューで「船とブイ」を押します。船尾と船首、ブイの底と海底のおもり、固定灯標の柱と基礎を選べます。「見本」の船は船型を比べるための模型です。船の方からプカを追ったり、衝突したりする仕組みはありません。

| 見るもの | 観察のしかた |
|---|---|
| しらはま丸 | 「船尾へ」で、左右に１基ずつある４枚羽根のスクリューと舵を見比べます。 |
| 内航一般貨物船499総トン型 | スクリューは前後に重なって逆向きに回ります。その後ろに舵が２枚あります。 |
| フェリー144m級 | 「船首へ」で丸い穴を横から見ると、船を横に動かすプロペラが見えます。下には波を抑えるためのふくらみがあります。 |
| 高速ジェット船 | 船底に水中翼とウォータージェットのノズルがあります。 |
| 浦賀水道航路中央第１号灯浮標・金武中城港太陽石油第１号灯浮標 | ブイの底から輪が交互に連なる鎖をたどると、海底のおもりに着きます。 |
| 中ノ瀬航路第１号灯標 | 太い支柱が海底の基礎から立ち上がっています。 |

## 船型と実船の資料

[浦賀水道シミュレーター 296cee8](https://github.com/uraga-sim-dev/uraga-simulator/tree/296cee87d10d85f13e350cfe05968b32b09a3b16) の船型、交通船・支援船の寸法及び船位の判定処理を利用しています。プカ用の27船型には、しらはま丸を独立して収録しています。

* [船の諸元](https://github.com/uraga-sim-dev/uraga-simulator/blob/296cee8/data/ships.json)と[船型別の出典](https://github.com/uraga-sim-dev/uraga-simulator/blob/296cee8/FLEET.md)を参照しました。[元の船体生成コード](https://github.com/uraga-sim-dev/uraga-simulator/blob/296cee8/src/boats.js)の各断面の位置、半幅及び傾斜を正規化して18組の船体形状にまとめ、喫水と船種に応じて船底へつなげています。
* しらはま丸は[『船の科学』第43巻第６号、11頁](https://zousen-shiryoukan.jasnaoe.or.jp/wp/wp-content/uploads/item/funenokagaku/funenokagaku-vol43-06.pdf#page=13)の建造時の全長79.09 m、幅16 m、喫水3.4 m、４翼可変ピッチプロペラ２基を参照しました。見本にはこの寸法を使い、受信船には有効なAIS申告寸法を優先します。
* 内航一般貨物船499総トン型は[JMU技報第６号](https://www.jmuc.co.jp/rd/technical-review/assets/VOL6_b3_crp-crp-vr.pdf)の鋼材運搬船を参考に、二重反転プロペラ、２枚の舵及びバウスラスター１基を表現しました。前４翼・後５翼は模型の設定です。同じ大きさの全船に共通する装備とは限りません。
* 資料で確認できない翼数、軸数、軸間隔、プロペラ径、船首バルブの形状、スラスターの取付位置、塗装及び回転速度には推定を含みます。水面上は甲板や上部構造を簡略化しています。

[船型・標識データ](data/fleet.js)の単位はメートルです。`blades` は各プロペラの翼数、`spacing` は左右の軸間隔、`thrusters` は船首から全長に対する比率で示したトンネルの位置です。`drive` が `crp` 又は `pod` の場合、プロペラは前後に並びます。水中形状は [marine-models.js](marine-models.js) で生成します。

## 航路標識

| 海域 | 基数 | 位置の出典 |
|---|---:|---|
| 浦賀水道航路 | 灯浮標13 | [浦賀水道シミュレーターの標識位置](https://github.com/uraga-sim-dev/uraga-simulator/blob/296cee8/data/marks.json)及び[位置の出典一覧](https://github.com/uraga-sim-dev/uraga-simulator/blob/296cee8/MARKS.md)。中央第１・２号は[第三管区水路通報2018年113項](https://www1.kaiho.mlit.go.jp/KAN3/tuho/2018/pdffile/201806.pdf#page=4) |
| 中ノ瀬航路 | 灯標８ | 同資料及び[第三管区水路通報2018年661項](https://www1.kaiho.mlit.go.jp/KAN3/tuho/2018/pdffile/201830.pdf#page=12)ほか |
| 沖縄・金武中城港 | 灯浮標４ | 太陽石油第１・３・４号は[第十一管区水路通報2024年907項](https://www1.kaiho.mlit.go.jp/KAN11/tuho/2024/20240907.html)、具志川火力発電第１号は[同2025年510項](https://www1.kaiho.mlit.go.jp/KAN11/tuho/2025/20250510.html) |

### 追加した海域

[配置データ](data/sea-areas.js) の marks に座標と個別の出所を記録しています。boxes は南緯側、西経側、北緯側、東経側の順の検索枠、berths は見本の模型を置くゲーム上の基準点です。設置記録のない海域では、別の海域のブイであることと移動先を表示します。

- 東京湾北部20基は東京都港湾局『東京港港勢』461～462頁の座標を整理した既存データから取得。
- 伊勢湾・伊良湖水道４基は第四管区海上保安本部の[伊勢湾第一号](https://www.kaiho.mlit.go.jp/04kanku/nyusatsu/f181dca90342f628de3280c0e8f4f86816cf6c01.pdf)と[ほか３基の仕様書](https://www.kaiho.mlit.go.jp/04kanku/nyusatsu/ae19a790ec73544709478954468793c75efbdfd3.pdf)を参照。
- 明石海峡４基、備讃瀬戸６基、来島海峡６基、関門海峡18基は海上保安庁の各水路通報に基づく既存座標を利用。ゲーム地形が浅い関門航路第19号は今回の追加対象から除外。
- オアフ島・モントレー・サンフランシスコ・サンディエゴの４地点は NOAA NDBC の観測地点。波浪観測ブイには[Datawellの構造資料](https://about.caricoos.org/wp-content/uploads/2022/01/datawell_waverider.pdf#page=25)を参考に、球の下に短い鎖、ゴム索、ロープ、浮き、おもりを描いています。現地ごとの実寸・色・取り付け方は未確認です。

出所の地名、位置、寸法等をもとに独自の形状を生成しています。原資料の写真、図版、海図をゲームに収録していません。官公庁の資料は各ページの利用条件に従い、第三者の資料の権利は各権利者に帰属します。

沖縄の資料は緯度・経度を0.1分単位で記載しています。十進度への変換で表示桁数が増えても精度は同じです。鎖はゲームの推定水深に合わせます。鎖の長さと太さ、係留方式、基礎、色及び周囲の景観は説明用の模型です。水路通報の掲載後に移設や廃止があった場合は反映されないことがあります。実際の航海や潜水には使用できません。

## 出航時のAIS

[船位処理](surface-traffic.js)は、浦賀水道シミュレーターの [AIS取得](https://github.com/uraga-sim-dev/uraga-simulator/blob/296cee8/src/observer-ais.js)、[船種判定](https://github.com/uraga-sim-dev/uraga-simulator/blob/296cee8/src/vessel-kind.js)及び[内航船の分類](https://github.com/uraga-sim-dev/uraga-simulator/blob/296cee8/src/coastal-fleet.js)を基にしています。

1. タイトルや保護者設定で出航時のAISをオンにすると、[Open Waters AIS](https://openwaters.io/api/ais/) へ53海域をまとめて１回問い合わせます。泳ぎ始めてからオフからオンへ変更した場合は、そのときに１回取得します。継続的な追跡はしません。端末の位置情報は取得しません。通信ができないときも見本と登録済みの標識を表示できます。
2. 受信から30分以内を目安に、船舶識別番号ごとに最新の有効な位置を使います。船首方位が不明なら対地針路を使います。船首・船尾・両舷までの距離がそろう場合はアンテナの位置から船体中心を求めます。民間船を船種、寸法などで分類します。AISから翼数やスラスター位置は分かりません。
3. 船位は出航時に固定します。海底格子が浅く、船の下に潜れない場合は、元の船位を保ったまま同じ船型の見本へ移動します。
4. 実体がある航路標識は、登録したAIS名又は同種の標識の近接位置を照合して受信座標を優先します。バーチャルAISの地点には鎖も支柱も設置しません。
5. 受信した一覧はメモリ内だけで使います。ゲームや模型ファイルには受信記録を同梱していません。[Open Waters AIS の利用条件](https://openwaters.io/ais/faq/license/)も参照してください。

Data: [AISHub contributors](https://www.aishub.net/terms).

Contains information from the [Open Waters AIS volunteer database](https://openwaters.io/ais/), available under the [Open Database License (ODbL) 1.0](https://opendatacommons.org/licenses/odbl/1-0/).

## 動作確認

Node.js で `node tests/marine.cjs` を実行すると、全船型の船首と船尾、標識の上部と基礎、船位の照合、時刻の判定、二重反転及び通信失敗時の動作を確認できます。テスト用の船位は架空です。
