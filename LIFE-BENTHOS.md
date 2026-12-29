# 海底の生き物と海草・海藻

`life-benthos.js` は独自に記述した形状・配色と観察文を持つ追加パックです。生き物IDの先頭は `bn` です。資料の写真、説明文、図版、3D模型は同梱していません。以下は種名、仲間分け、分布、外形を調べるのに使った資料です。外部サイトの写真や文章の利用許諾はこのプログラムに含まれません。独自のプログラム部分は本体の MIT ライセンスに従います。

## 参考にした資料

| ID の先頭 | 主な資料と参照範囲 |
|---|---|
| bnjc | 水産無脊椎動物研究所 [刺胞動物門](https://www.rimi.or.jp/dobutumenu/c/cnidaria/) の和名、学名、掲載水域。沖縄のサンゴの成長形は[沖縄防衛局の調査資料](https://www.mod.go.jp/rdb/okinawa/effort/base/evaluation/pdf/hyoukasyohosei/99.pdf)も参照 |
| bnje | 同研究所 [棘皮動物門](https://www.rimi.or.jp/dobutumenu/c/echinodermata/) の和名、学名、掲載水域 |
| bnjm | 同研究所 [軟体動物門](https://www.rimi.or.jp/dobutumenu/c/mollusca/) の和名、学名、掲載水域 |
| bncr、bncs4 | [St. John の生き物一覧](https://www.snorkelstj.com/list-species.html)、[NOAA の枝状サンゴの解説](https://www.fisheries.noaa.gov/species/staghorn-coral)、[NOAA の脳状のサンゴの解説](https://oceanservice.noaa.gov/facts/brain-coral.html)、[Naturalis の Caribbean Diving](https://caribbean-diving.linnaeus.naturalis.nl/linnaeus_ng/app/views/species/taxon.php?epi=7&id=6880) でカリブ海の代表例と外形を参照 |
| bnca、bncm、bncu、bncs1〜3 | [See Urchins の California ID Guide](https://www.seeurchins.com/in-the-field/id-guides/california-id-guide) の英名、学名、磯の生き物の識別点 |
| bnse、bnsj | [Seagrass-Watch の見分け方](https://www.seagrasswatch.org/idseagrass/)、[三重大学の海草リスト](https://soruipc2.bio.mie-u.ac.jp/sourui_photo/seagrass/seagrass_index_text.html)、[沖縄市のリュウキュウスガモ資料](https://www.city.okinawa.okinawa.jp/documents/1163/ryuukyuusugamo.pdf) の葉の形、学名と和名 |
| bnsf、bnsm | [Florida Museum の海草の解説](https://www.floridamuseum.ufl.edu/southflorida/habitats/seagrasses/species/)、[地中海の Cymodocea nodosa](https://seadria.hr/en/enciklopedija/morske-cvjetnice/cvorasta-morska-resa) の名称・海域 |
| bnal、bnag | [しかたに自然案内の海藻類](https://shikatani.net/wp/?page_id=11746)、[美ら海水族館のクビレズタ](https://oki-churaumi.jp/fishbook/1704098222/) の和名・外形 |
| bnak、bnam、bnap | [三重大学の褐藻](https://soruipc2.bio.mie-u.ac.jp/sourui_photo/phaeo/phaeo_index_thumb.html)、[地中海の海藻](https://www.ampsecchedellameloria.it/en/flora/)、[エーゲ海の Caulerpa cylindracea](https://archipelago.gr/el/invasive-algae-caulerpa-cylindracea-factors-and-consequences-of-the-distribution-in-aegean-sea/)、[California Department of Fish and Wildlife](https://wildlife.ca.gov/Conservation/Marine/Kelp/Aerial-KelpSurveys) の名称・海域 |

## 数え方と限界

- 本パックは193項目です。サンゴ52、ヒトデ27（クモヒトデを含む）、ウニ17、ナマコ7、イソギンチャク12、貝35、ウミウシ15、海草16、海藻12。各学名を一度ずつ登録しました。異名の全件照合や分類学的な査読はしていません。属名に旧来の表記が残る場合があります。
- 和名35欄、英名107欄は学名を表示します。名称は一部の資料に載る呼称を含み、すべてが標準名だと確認したわけではありません。
- 大きさは一個体や群体の見本です。海域と水深の組み合わせは、その地域を代表する観察場面を作るためのゲーム用設定です。磯・砂浜・岩場・海草の生える浅瀬も沖合の代表地点で再現します。個々の点における採集・潜水記録や、その種の生息限界を示しません。
- 形状は観察用に単純化しています。枝・腕・とげ・葉の形と配置、貝殻のひだ、触手の動きなどを調整し、細部を拡大しています。共通の形で比較する場合は観察の問いも共通です。模型ごとの枝や突起の数を種同定の根拠にはできません。
