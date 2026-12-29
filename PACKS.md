# 地形パックの使い方

このゲームはローカルのファイルを使います。追加の地形を受け取ったときは、ゲームと同じ版のパックを使い、配布元を確認してください。地形ファイルは JavaScript として実行されるため、出所の分からないものを追加しないでください。

## ファイルの配置

| 例 | 保存先 |
|---|---|
| 5度四方の世界タイル | `data/world/0000.js` のように4桁の名前で保存 |
| 浦賀・東京湾の地域タイル | `data/regions/uraga.js` |
| 地域の座標、標高の単位、出典 | `data/regions.js` の `RegionIndex` |
| 世界・地域タイルの照合用一覧 | `data/ids.js` の `TileIDs` |

既存の一覧に含まれているタイルを追加するときは、対応する地形ファイルだけを配置します。同じファイル名の版が変わるときは、配布された照合用一覧も合わせて更新します。形式が異なる版の世界タイルは混ぜないでください。通常の4桁のキーでは、最初の2桁が南から北へ00〜35、後の2桁が西から東へ00〜71です。追加後はページを開き直します。

## 一時保存

`cache.js` が IndexedDB に保存するのは、圧縮した地形本体の合計64 MiBまでです。見出しやブラウザー内部の管理領域は別です。容量を超えると、使った時刻が古いものから入れ替えます。ブラウザーの設定、ファイルの置き場所、プライベートモードなどにより、保存できない場合や、後で消える場合があります。元ファイルを手元に残してください。

`window.TileIDs` の値は各キーに対応する Base64 文字列そのものを ASCII として計算した SHA-256 です。16進64文字で指定します。スクリプト全体や展開後の格子は計算に含めません。これは版違いと破損の検出に使います。実行前に配布元の正しさを確認する機能はありません。

| 呼び出し | 返り値 |
|---|---|
| `await TileStore.get(key)` | 照合済みの Base64 文字列。未保存、照合失敗、保存機能が使えない場合は `null` |
| `await TileStore.verify(key, text)` | 文字列と一覧が一致するか |
| `await TileStore.put(key, text)` | 一致した内容を保存できた場合に `true` |
| `await TileStore.stats()` | 利用可否、圧縮サイズ、件数、ページを開いてからのヒット数・入れ替え数など |
| `await TileStore.clear()` | 地形キャッシュのみ消去。写真や冒険記録は対象外 |

## 浦賀の地形を別のページで使う

次の例は任意の作業フォルダーに `cache.js`、`data/regions.js`、`data/regions/uraga.js` を同じ構成でコピーし、その直下に置いた HTML で動きます。ゲーム本体の起動は不要です。独立したページで `TileIDs` を省略した場合は、毎回コピーした地形ファイルを直接読みます。すでに `PukaTile` を定義しているアプリでは、受け取った文字列を `await PukaGrid.decodeRegion(RegionIndex.uraga, text)` に渡します。

~~~html
<!doctype html><meta charset="utf-8">
<p id="point"></p>
<small>Naotaka Chikasada (2020), NIED GtTM Whole Japan,
原資料 DOI 10.17598/NIED.0021、CC BY 4.0
（creativecommons.org/licenses/by/4.0/）。
浦賀・東京湾部分を切り出し、深さの符号を反転、0.1 m単位に丸めて表示。航海には使えません。</small>
<script src="cache.js"></script>
<script src="data/regions.js"></script>
<script>
PukaGrid.loadRegion(RegionIndex.uraga).then(grid => {
  const z = grid.elevation(35.20, 139.75)
  document.getElementById('point').textContent = '推定標高 ' + z.toFixed(1) + ' m'
})
</script>
~~~

`elevation(緯度, 経度)` は海底で負、陸で正のメートル値を返し、格子の間は双線形補間します。範囲外や欠損を含む区画は `NaN` です。上の例は −93.9 m です。`grid.z` は南西端から東へ、行は北へ進む `Int16Array` で、各値に `grid.meta.scale` を掛けるとメートルになります。浦賀では幅1,171点、高さ1,261点、測地系は JGD2000 です。詳しい出典は同梱の JAPAN.md を参照してください。

地域タイルは `PukaTile("uraga", "…")` が渡す Base64 を zlib 展開し、低位バイト列と高位バイト列をつないで符号付き差分に戻します。東向き、次に北向きに累積すると標高格子が得られます。この小型の読み取り機能は経緯度式の地域タイル専用です。世界タイルと北極投影格子にはゲーム本体の読み取り処理を使用してください。

## オフラインでの動作確認

開発用に Node.js、Playwright、Chrome、Edge がある場合、`node tools/test-cache.cjs chrome msedge` でテストできます。ブラウザーの一時プロフィールでネットワークを無効にし、浦賀の読み取り、再読み込み、版違い、容量制限、保存機能が使えない状況を確認します。
