// Run with Node. Read only the same ship data and fixes used at game startup.
'use strict';
const fs = require('node:fs');
const path = require('node:path');
const assert = require('node:assert/strict');
const game = path.resolve(__dirname, '..');
const target = path.resolve(game, '../Puka-Return/沈船一覧.json');
global.window = global;
const sources = ['history','wrecks-pacific','wrecks-med','wrecks-atlantic','wrecks-core',
  'wrecks-fixes','wrecks-deep','wrecks-north','wrecks-south','wreck-index'];
const html = fs.readFileSync(path.join(game,'index.html'), 'utf8');
let offset = -1;
for (const file of sources) {
  const pos = html.indexOf('src="'+file+'.js"');
  assert(pos > offset, 'Check load order of '+file);
  offset = pos;
  require(path.join(game,file+'.js'));
}
const {HistorySea:{list},WreckIndex:w} = global;
const abandoned = new Set(['north-erebus','north-terror','north-investigator']);
const uncertain = new Set(['blacksea','antikythera','med-lomellina']);
const keySet = new Set();
const data = list.map(p => {
  assert(!keySet.has(p.id), p.id);
  keySet.add(p.id);
  assert([p.ja,p.en,...p.yearLabel,...p.service,...p.story].every(v=>typeof v==='string'&&v.trim()),p.id);
  for (const url of [p.url,p.serviceUrl]) assert(['http:','https:'].includes(new URL(url).protocol),p.id);
  assert(Number.isFinite(p.depth)&&p.depth>0&&(p.length==null||p.length>0),p.id);
  assert(Math.abs(p.lat)<=90&&Math.abs(p.lon)<=180,p.id);
  const unknownYear = abandoned.has(p.id);
  const year = unknownYear ? null : Number.isInteger(p.year) ? p.year : p.yearLabel[0];
  const text = i => [p.note[i],p.damage?.[i],p.story[i]].filter(Boolean).join('\n');
  assert(!/静かに|そっと見守|思いを寄せ|quietly|look from outside/i.test(text(0)+text(1)),p.id);
  return {
    ID:p.id, 名前:p.ja, 英語名:p.en, 所属:w.country[p.country][0], 船種:w.ship[p.ship][0],
    沈没年:year, 沈没年の表示:p.yearLabel[0], ...(unknownYear?{下船年:p.year}:{}),
    水深_m:p.depth, 全長_m:p.length??null,
    活躍:p.service[0], 活躍_英語:p.service[1],
    出典:{活躍:p.serviceUrl, 船の資料:p.url, 資料名または掲載先:p.source||new URL(p.url).hostname},
    画面の説明:text(0), 画面の説明_英語:text(1),
    海域:p.region[0], 地図の印:{位置:w.position(p,0),緯度:p.lat,経度:p.lon},
    姿勢:p.attitude?.[0]??null, 向き:p.bearing?.[0]??null, 船体の状態:p.damage?.[0]??null,
    確認上の注意:{
      年:unknownYear?'下船した年のみ判明。沈没年は不明。':typeof year==='string'?'年代の推定':'沈設・海中に移った年を含む',
      数値:'水深は資料に基づく代表値。地図の印の水深とは別。全長は概数。空欄は不明。',
      位置:p.exact?'公開された参照地点。船の中心と一致する保証はありません。':'海域を示す概略位置。実物の座標ではありません。',
      活躍:uncertain.has(p.id)?'資料から推定した役割を含む':p.id==='pac-i402'?'設計上の用途。実際に燃料を運んだ記録ではありません。':'船歴の要約',
      模型:w.model(p,0), 未確認または推定:w.limits(p,0)
    }
  };
});
for (const id of abandoned) assert(keySet.has(id),id);
assert.equal(new Set(data.map(v=>v.活躍)).size,list.length);
assert.equal(new Set(data.map(v=>v.活躍_英語)).size,list.length);
fs.mkdirSync(path.dirname(target),{recursive:true});
fs.writeFileSync(target,JSON.stringify(data,null,2)+'\n','utf8');
assert.deepEqual(JSON.parse(fs.readFileSync(target,'utf8')),data);
console.log({target, bytes:fs.statSync(target).size, ships:data.length, separateRoleLinks:list.filter(v=>v.url!==v.serviceUrl).length,
  referencePoints:list.filter(v=>v.exact).length, approximate:list.filter(v=>!v.exact).length,
  unknownLength:data.filter(v=>v.全長_m===null).length, unknownYear:data.filter(v=>v.沈没年===null).length,
  ancientApproximation:data.filter(v=>typeof v.沈没年==='string').length});
