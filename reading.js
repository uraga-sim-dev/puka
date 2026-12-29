// Local reading aids. Only the displayed text is decorated. Original names,
// search keys, identifiers and metadata are left untouched.
(()=>{
'use strict';
const dict=window.PukaReadings,kanji=/[一-龯々]/u;
Object.assign(dict,window.WreckIndex?.readings||{},{
 相模:'さがみ',相模湾:'さがみわん',伊豆大島:'いずおおしま',代表点:'だいひょうてん',南西:'なんせい',北東:'ほくとう',断面:'だんめん',続:'つづ',通常:'つうじょう',項目:'こうもく',
 伊勢湾:'いせわん',伊良湖水道:'いらごすいどう',明石海峡:'あかしかいきょう',備讃瀬戸:'びさんせと',来島海峡:'くるしまかいきょう',関門海峡:'かんもんかいきょう',関門航路:'かんもんこうろ',瀬戸:'せと',東京湾北部:'とうきょうわんほくぶ',
 伊勢:'いせ',波浪観測:'はろうかんそく',波浪:'はろう',岬沖:'みさきおき',海底谷:'かいていこく',湾口:'わんこう',沿岸:'えんがん',西方:'せいほう',標識:'ひょうしき',係留:'けいりゅう',測:'はか',第一号:'だいいちごう',第二号:'だいにごう',第三号:'だいさんごう',南航路:'みなみこうろ',北航路:'きたこうろ'
});
const forms={
 速:[[/^[さくいか]/,'はや']],
 上:[[/^[がげ]/,'あ']],下:[[/^あご/,'した'],[/^ろ/,'お'],[/^が/,'さ']],
 生:[[/^ま/,'う'],[/^え/,'は']],出:[[/^[すしさせ]/,'だ']],
 細:[[/^か/,'こま']],冷:[[/^た/,'つめ']],光:[[/^[るりっ]/,'ひか']],
 入:[[/^[れり]/,'い']],足:[[/^り/,'た']],重:[[/^な/,'かさ'],[/^ね/,'かさ']],
 表:[[/^[しす]/,'あらわ']],後:[[/^ろ/,'うし']],熱:[[/^[いく]/,'あつ'],[/^[しせ]/,'ねっ']],
 分:[[/^[かけ]/,'わ']],連:[[/^の/,'れん']],別:[[/^れ/,'わか']],
 行:[[/^わ/,'おこな'],[/^き交/,'ゆ']],来:[[/^[したて]/,'き']],代:[[/^わ/,'か']],
 何:[[/^(か所|で|千|十|の)/,'なん']],閉:[[/^ま/,'し']],元:[[/^の/,'もと']],
 田:[[/^ん/,'た']],初:[[/^め/,'はじ']],流:[[/^し/,'なが']],人:[[/^間/,'にん']],
 青:[[/^白/,'あお']],立:[[/^て/,'た']],時:[[/^間/,'じ']],長:[[/^さ/,'なが']],
 回:[[/^目/,'かい']],中:[[/^止/,'ちゅう']],向:[[/^か/,'む']]
};
const split={
 日本海溝海底地震津波観測網:['日本海溝','海底','地震','津波','観測網'],
 海底地震津波観測網:['海底','地震','津波','観測網'],海底観測網:['海底','観測網'],
 海底地形図:['海底','地形図'],海底火山:['海底','火山'],熱水噴出孔:['熱水','噴出孔'],
 洋上風力:['洋上','風力'],推定水深:['推定','水深'],文献水深:['文献','水深'],設定水深:['設定','水深'],
 保護者向:['保護者','向'],慶良間諸島:['慶良間','諸島'],浦賀水道:['浦賀','水道'],
 海底洞窟:['海底','洞窟'],南大西洋中央海嶺:['南大西洋','中央','海嶺'],北本連系設備:['北本','連系','設備'],
 東太平洋海膨:['東太平洋','海膨'],海底通信:['海底','通信'],全部読:['全部','読'],度傾:['度','傾'],
 地震津波:['地震','津波'],水平方向:['水平','方向'],第一次世界大戦:['第一次','世界','大戦']
};
Object.assign(dict,{北極:'ほっきょく',日本近海:'にほんきんかい',近海:'きんかい',件数:'けんすう',字:'じ',正面:'しょうめん',標本:'ひょうほん',風力:'ふうりょく',洋上:'ようじょう',保護者:'ほごしゃ',水道:'すいどう',北本:'きたほん',連系:'れんけい',海膨:'かいぼう',第一次:'だいいちじ',大戦:'たいせん'});
Object.assign(dict,{酔:'よ',気:'き',画質:'がしつ',冒険:'ぼうけん',共有:'きょうゆう',説明:'せつめい',含:'ふく',最大:'さいだい',時速:'じそく',軽量:'けいりょう',
 出航時:'しゅっこうじ',取得:'しゅとく',一度:'いちど',決:'き',船位:'せんい',端末:'たんまつ',
 未来:'みらい',器官:'きかん',秒:'びょう',世界中:'せかいじゅう',装備:'そうび',型:'がた',瀬:'せ',届:'とど'});
function read(w,prev,next){
 for(const [test,reading] of forms[w]||[])if(test.test(next))return reading;
 if(w==='口'&&/(入り|開き|ふき|吹き)$/.test(prev))return 'ぐち';
 if(w==='方'&&prev.endsWith('保護者の'))return 'かた';
 if(w==='船'&&/(コンテナ|クレーン|ジェット|ばら積み|LNG|LPG)$/.test(prev))return 'せん';
 if(w==='方'&&!/(み|け|し|り|き|がり|な|え|び|じ|い|ぶ|れ|ち)$/.test(prev))return 'ほう';
 if(w==='間'&&prev.endsWith('すき'))return 'ま';
 if(w==='本'&&/[1680]$/.test(prev))return 'ぽん';
 if(w==='本'&&prev.endsWith('3'))return 'ぼん';
 if(w==='月'&&/\d$/.test(prev))return 'がつ';
 if(w==='熱'&&/^[いく]/.test(next))return 'あつ';
 if(w==='川'&&prev.endsWith('ナイル'))return 'がわ';
 if(w==='手当'&&next.startsWith('て'))return 'てあ';
 if(w==='地球一周')return 'ちきゅういっしゅう';
 if(w==='時'&&prev.endsWith('の'))return 'とき';
 if(w==='日'&&/\d$/.test(prev))return 'にち';
 if(w==='年'&&prev.endsWith('沈んだ'))return 'とし';
 if(w==='年'&&/^(の|に)/.test(next)&&!/\d$/.test(prev))return 'とし';
 if(w==='時'&&/\d$/.test(prev))return 'じ';
 if(w==='回'&&/\d$/.test(prev))return 'かい';
 if(w==='海'&&/(カリブ|バルト|ベーリング|バレンツ|ジャワ|ソロモン|フィリピン|シナ|アラビア|タスマン|サルガッソ|ウェッデル|ロス|アムンゼン|ベリングスハウゼン|アンダマン|エーゲ|マルマラ|ラプテフ|ボーフォート|チュクチ|カラ|デービス|コーラル|リグリア|アドリア|チモール|ノルウェー|スコシア|地中|シブヤン|フローレス|南極|北極|サンゴ)$/.test(prev))return 'かい';
 if(w==='川'&&/[ァ-ヶー]$/.test(prev))return 'がわ';
 if(w==='湖'&&/[ァ-ヶー]$/.test(prev))return 'こ';
 if(w==='島'&&/[ァ-ヶー]$/.test(prev))return 'とう';
 if(w==='島沖'&&/[ァ-ヶー]$/.test(prev))return 'とうおき';
 if(w==='海底'&&next.startsWith('へ'))return 'かいてい';
 if(w==='後'&&/[0-9年時秒分]$/.test(prev))return 'ご';
 return dict[w]||'';
}
function parts(str){
 const s=String(str??''),out=[];let end=0;
 for(const m of s.matchAll(/[一-龯々]+/gu)){
  if(end<m.index)out.push({text:s.slice(end,m.index),kana:''});
  let k=m.index;
  const words=split[m[0]]||[m[0]];
  for(let w of words){
   while(w){
    let l=w.length;
    while(l>1&&!dict[w.slice(0,l)])l--;
    let text=w.slice(0,l),kana=read(text,s.slice(0,k),s.slice(k+l));
    out.push({text,kana});w=w.slice(l);k+=l;
   }
  }
  end=k;
 }
 if(end<s.length)out.push({text:s.slice(end),kana:''});
 return out;
}
const kana=s=>parts(s).map(t=>t.kana||t.text).join('');
const parenthesis=s=>parts(s).map(t=>t.text+(t.kana?'（'+t.kana+'）':'')).join('');
const jp=()=>document.documentElement.lang==='ja'&&window.Game?.state?.furigana!==false;
function annotate(node){
 const parent=node.parentElement,original=node.data;
 if(!parent||!original.trim()||parent.closest('script,style,noscript,textarea,svg,canvas,ruby,puka-text,[data-plain],option[data-yomi]'))return;
 const s=window.Units?.text(original)??original;
 if(!jp()||!kanji.test(s)){
   if(s!==original)node.data=s;
   return;
 }
 if(parent.tagName==='OPTION'){
  if(!parent.hasAttribute('value'))parent.value=original;
  parent.dataset.yomi='1';node.data=parenthesis(s);return;
 }
 const wrap=document.createElement('puka-text');
 for(const {text,kana} of parts(s)){
   if(!kana){wrap.append(text);continue}
   const ruby=document.createElement('ruby'),rt=document.createElement('rt');
   ruby.append(text);rt.textContent=kana;ruby.append(rt);wrap.append(ruby);
 }
 node.replaceWith(wrap);
}
function apply(root){
 if(!root?.isConnected)return;
 if(root.nodeType===3){annotate(root);return}
 if(root.nodeType!==1||root.matches('svg,script,style,canvas,puka-text,ruby,rt'))return;
 const walker=document.createTreeWalker(root,NodeFilter.SHOW_TEXT),text=[];
 while(walker.nextNode())text.push(walker.currentNode);
 text.forEach(annotate);
}
const observer=new MutationObserver(batch=>{
 const nodes=new Set();
 for(const change of batch){
  if(change.type==='characterData')nodes.add(change.target);
  else for(const n of change.addedNodes)nodes.add(n);
 }
 for(const n of nodes)if(!nodes.has(n.parentNode))apply(n);
});
observer.observe(document.body,{subtree:true,childList:true,characterData:true});
window.Reading=Object.freeze({parts,kana,apply,parenthesis});
})();
