// Puka · Ship affiliations at the time of loss. Caveats and sources in HISTORY.md and WRECKS-*.md.
(()=>{
'use strict';
const country={
 SN:['セネガル','Senegal'],KE:['ケニア','Kenya'],CL:['チリ','Chile'],AR:['アルゼンチン','Argentina'],TH:['タイ','Thailand'],
 JP:['日本','Japan'],US:['アメリカ','United States'],AU:['オーストラリア','Australia'],GB:['イギリス','United Kingdom'],
 DE:['ドイツ','Germany'],IT:['イタリア','Italy'],FR:['フランス','France'],SE:['スウェーデン','Sweden'],NZ:['ニュージーランド','New Zealand'],
 MT:['マルタ','Malta'],PL:['ポーランド','Poland'],LY:['リビア','Libya'],GR:['ギリシャ','Greece'],CA:['カナダ','Canada'],
 NO:['ノルウェー','Norway'],NL:['オランダ','Netherlands'],ES:['スペイン','Spain'],PT:['ポルトガル','Portugal'],SU:['ソ連','Soviet Union'],
 RU:['ロシア','Russia'],DK:['デンマーク','Denmark'],FI:['フィンランド','Finland'],CY:['キプロス','Cyprus'],PA:['パナマ','Panama'],
 NF:['ニューファンドランド','Newfoundland'],XX:['所属不明','Unknown affiliation'],ancient:['古代の船','Ancient vessels']
};
const ship={
 naval:['軍艦','Warship'],sub:['潜水艦','Submarine'],passenger:['客船','Passenger ship'],cargo:['貨物船','Cargo ship'],
 sail:['帆船','Sailing vessel'],fishing:['漁船','Fishing vessel'],hospital:['病院船','Hospital ship'],explorer:['探検船','Exploration ship'],other:['その他の船','Other vessel']
};
const inverted=['船底が上','Upside down'], upright=['正立','Upright'];
const core={
 hiei:['JP','naval',inverted],kirishima:['JP','naval',inverted],vincennes:['US','naval'],canberra:['AU','naval',upright],
 yamato:['JP','naval',['船首は傾き、船尾と分離','Bow tilted and separated from stern']],
 britannic:['GB','hospital',['右舷が下','Starboard side down']],titanic:['GB','passenger',['船首と船尾が分離','Bow and stern separated']],
 bismarck:['DE','naval',upright],mars:['SE','naval',['横倒し','On its side']],blacksea:['ancient','sail'],antikythera:['ancient','sail']
};
for(const p of HistorySea.list){
 [p.country,p.ship,p.attitude=null]=core[p.id];
 Object.assign(p,CoreFindings[p.id]);
 p.surveyShape=true;
}
const original=[...PacificWrecks,...MedWrecks,...AtlanticWrecks];
const added=[...original,...DeepWrecks,...(window.NorthWrecks||[]),...(window.SouthWrecks||[])];
const conditions={
 'pac-furutaka':['船体は三つに分かれ、艦橋は主要部から離れています。','Three groups of remains, with a detached bridge.'],
 'med-roma':['谷の中の何か所かに分かれています。','Several sections lie in a canyon.'],
 'med-bande-nere':['船体は三つに分かれています。','The hull is in three sections.'],
 'med-um-el-faroud':['二つに分かれ、少しずれて並んでいます。','The two sections are offset.'],
 'atl-hera':['船首と船尾は離れています。','The bow and stern are separate.'],
 'atl-jagaren':['船首の一部が残り、船尾の傷みが進んでいます。','Part of the bow survives. The stern has deteriorated.'],
 'atl-caribsea':['船の中央にはボイラー二つとエンジンが残っています。','Two boilers and the engine survive amidships.']
};
for(const p of added){
 Object.assign(p,PublicFixes[p.id]);
 if(p.id==='south-dania')p.country='XX';
 if(HistorySea.list.some(o=>o.id===p.id)||!ship[p.ship]||!country[p.country]||!(p.depth>0)||!(Math.abs(p.lat)<=90&&Math.abs(p.lon)<=180))throw Error('Check ship record '+p.id);
 p.estimate=p.newArchive=true;
 if(p.id.startsWith('north-')&&!['north-acme'].includes(p.id))p.surveyShape=true;
 if(['med-roma','med-bande-nere','med-um-el-faroud','pac-furutaka','atl-monitor'].includes(p.id))p.surveyShape=true;
 p.damage??=conditions[p.id]||null;
 p.yearLabel??=[p.year+'年',String(p.year)];
 HistorySea.list.push(p);
}
// Short service records are also the lead note shown by guide, map and photo views.
for (const p of HistorySea.list) {
 if (!p.note?.[0] || !p.note[1] || !p.story?.[0] || !p.story[1]) throw Error("Missing ship text "+p.id);
 p.service = p.note;
 p.serviceUrl ??= p.url;
}
const tag=(p,i)=>country[p.country][i]+' · '+ship[p.ship][i];
const unknown=['不明','Unknown'];
const stance=(p,i)=>(i?'Position · ':'姿勢　')+(p.attitude||unknown)[i]+(i?'　Direction · ':'　向き　')+(p.bearing||unknown)[i];
const position=(p,i)=>p.exact?['公開資料の座標','Published reference point'][i]:['位置は概略','Approximate location'][i];
const model=(p,i)=>p.surveyShape?['推定復元','Interpretive model'][i]:['船種の参考模型','Illustrative class model'][i];
const limits=(p,i)=>[!p.attitude&&['姿勢','position'][i],!p.bearing&&['向き','direction'][i],!p.damage&&['壊れ方','damage'][i],['細部','fine details'][i]].filter(Boolean).join(i?', ':'・');
const length=(p,i)=>(i?'Length ':'全長 ')+(p.length?(i?'≈ ':'約')+Units.size(p.length):unknown[i]);
const terms=p=>p?.story?[...ship[p.ship],...country[p.country],...p.yearLabel]:[];
// The display camera looks at the broadside. Rotate the local frame into true
// north for single-direction records. A compass would otherwise imply a known heading.
const directions={kirishima:105,yamato:270,britannic:253,'pac-blythe':315,'pac-fujikawa':112.5,'atl-m2':0,'atl-unity':45,'atl-anna-maria':180,'atl-u352':45,'atl-monitor':273,'north-lusitania':45,'south-irako':260};
for(const p of HistorySea.list){
 const azimuth=directions[p.id];if(azimuth==null)continue;
 const localYaw=p.id==='yamato'?-.058:p.id==='britannic'?Math.PI-.055:p.id==='north-lusitania'||p.id==='atl-u352'?Math.PI:0;
 p.frameNorth=(azimuth-270)*Math.PI/180-.21+localYaw;
}
const readings={
 天皇:'てんのう',召:'め',艦:'かん',切手:'きって',行動:'こうどう',旗艦:'きかん',木造:'もくぞう',
 大理石:'だいりせき',像:'ぞう',青葉:'あおば',衣笠:'きぬがさ',安全:'あんぜん',出航:'しゅっこう',
 燃料:'ねんりょう',設計:'せっけい',肥料:'ひりょう',金属:'きんぞく',千人:'せんにん',
 品物:'しなもの',大型船:'おおがたせん',豆:'まめ',訓練:'くんれん',出発:'しゅっぱつ',硝石:'しょうせき',
 水上飛行機:'すいじょうひこうき',大洋艦隊:'たいようかんたい',艦隊:'かんたい',売:'う',参加:'さんか',
 本土:'ほんど',司令部:'しれいぶ',滑走路:'かっそうろ',基地:'きち',飛行場:'ひこうじょう',
 大統領:'だいとうりょう',中南米:'ちゅうなんべい',会社:'かいしゃ',用意:'ようい',銀:'ぎん',
 隊長:'たいちょう',今度:'こんど',探検:'たんけん',首都:'しゅと',部品:'ぶひん',船室:'せんしつ',
 新鮮:'しんせん',宇宙飛行士:'うちゅうひこうし',飛行:'ひこう'
};
window.WreckIndex={ship,country,tag,stance,length,terms,position,model,limits,readings,first:HistorySea.list.slice(0,11+original.length)};
})();
