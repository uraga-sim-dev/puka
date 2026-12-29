# 魚の標本から形をくらべる

図鑑の「魚の標本」は、博物館標本の寸法と、海域・流域の分布表を照合して作った観察用の模型です。見学地点は水系または広い海域の例です。採集地点、特定の川の区間や島での目撃、現在の生息、野外での個体数を示しません。

## 資料と配布条件

- Samantha Price, Sarah Friedman, Katherine Corn ほか（2022）[FishShapes v1](https://doi.org/10.5281/zenodo.6642650)。標本の形態測定値、科・目と学名キーを利用。[CC0 1.0](https://creativecommons.org/publicdomain/zero/1.0/)。
- P. A. Tedesco ほか（2017）[世界の流域別淡水魚データ](https://doi.org/10.6084/m9.figshare.c.3739145_D5.v1) と [解説論文](https://www.nature.com/articles/sdata2017141)。Occurrence_Table の在来・有効の記録と標本の一致分を抽出。データは CC0 1.0。標本と流域を組み合わせた `data/fresh-study.js` は CC0 1.0。
- Isadora Cord, Sergio R. Floeter, Gabriel S. Araujo, Juan P. Quimbayo, D. Ross Robertson, Benjamin C. Victor, Peter Wirtz, Hudson T. Pinheiro, Rui Freitas, Luiz A. Rocha（2024）[Atlantic reef fishes: distributions and life-history traits, v1](https://doi.org/10.5281/zenodo.13655554)。地域列と深度上限を抜き出し、地域記号をゲームの見学地点に対応付け、標本寸法と併合。原表と改変後の **`data/reef-study.js` は [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/)**。改変・再配布時は著者、出典、変更点とライセンスを保持し、改変データにも同じ条件を適用してください。
- 名前の照合に使った資料には [日本動物園水族館協会](https://www.jaza.jp/animal/enkan?_Abbreviation=%E5%90%8D%E6%B8%AF%E6%B0%B4&_commonname=%E5%90%8D%E5%8F%A4%E5%B1%8B%E6%B8%AF%E6%B0%B4%E6%97%8F%E9%A4%A8&_method=true&page=52)、[かぎけんの図鑑](https://zukan.kagiken.co.jp/kojimachi/fish-cardinal-tetra_large.html)、[コトバンク](https://kotobank.jp/word/%E3%81%82%E3%81%99%E3%81%A8%E3%82%8D%E3%81%AE%E3%83%BC%E3%81%9F%E3%81%99-1499762)、[海遊館](https://pop.kaiyukan.com/area/exhibition/026.html)があります。図や写真、説明文は同梱していません。一般名を登録していない項目は学名を表示します。

## 作り方と限界

1. `tools/build-specimens.py` は FishShapes_specimensv1.csv、BasinFish.zip（Figshare の原 ZIP）、Atlantic.xlsx を同じ作業フォルダーから読みます。実行例は `python tools/build-specimens.py ../tmp` です。開発時のみ Node.js と openpyxl が要ります。
2. 学名キーを照合し、必要な測定値がそろい、共通模型で表現できる範囲に絞ります。淡水は選定した科・目と流域、海は科名と分布列の一致も求めます。大西洋の列は BE、CC、TR、MD、AZ、NT、AS、BN、CP。複数の海域、複数の標本、模様の違いは別項目に数えません。同じ学名の既存項目を優先します。異名、再分類、地域ごとの移入状況は全件照合できていません。
3. 実際に登録した標本枠は1,867項目、対応する元の測定行は4,994件です。各学名の標準体長、体高、幅、頭部の高さ、下あごの長さ、口幅、尾柄の高さと幅の中央値を使います。体長は尾びれのつけ根までです。成魚の最大長ではありません。
4. `life-specimens.js` で比率から体の断面や口、頭、尾の付け根を組み立て、目やひれ、ひげ、体の動きを加えます。形状には描画上の補正があります。色や模様、ひれの形、泳ぎ方は推定を含みます。標本の写真を復元したものではありません。淡水8 m、海水24 m までを基本とする見学用の深度は、採集深度や種の生息限界を示しません。小さな生き物は拡大表示します。

ゲームは加工済みの表を端末内で読みます。原表への通信は行いません。オリジナルのプログラムには LICENSE.txt の条件が適用されます。

