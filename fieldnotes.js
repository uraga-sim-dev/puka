/* Educational scenes. Object positions and sizes are illustrative. */
(()=>{
const list=[];
function note(id,site,ja,en,q,eq,a,ea,url){
 list.push({id,site,ja,en,q:[q,eq],body:[a,ea],url});
}
note('cable','uraga','海底通信ケーブル','Undersea cable','海の向こうに写真が届く道は？','How can a photo travel across an ocean?',
 '遠い国へ送った写真は、海の底を通ることがあるよ。光ファイバーという細い糸の中を、光の信号が走るんだ。海岸に近い場所では、砂の中に埋めて守ることもあるよ。浦賀の黄色い線は、ケーブルを太くした見本だよ。',
 'A photo you send abroad may pass under the sea as pulses of light inside thin optical fibres. Cables are sometimes buried near shore for protection. The thick yellow line in Uraga is an illustration.',
 'https://www.itu.int/epublications/ar/publication/itu-t-g-suppl-42-2018-10-guide-on-the-use-of-the-itu-t-recommendations-related-to-optical-fibres-and-systems-technology/en');
note('donet','kumano','海底観測網 DONET','DONET observatories','海底でも地震がわかるの？','Can we feel an earthquake on the seabed?',
 '地震計は地面のゆれを、水圧計は上にある水の重さによる圧力の変化をとらえるよ。測ったデータはケーブルを通って陸へ届くんだ。ここに見える機器は、仕組みを知るための模型だよ。',
 'Seismometers sense the ground moving. Pressure gauges detect changes in the weight of the water above them. Cables carry observations back to shore. This station is an illustrative model.',Atlas.src.donet);
note('vents','rise','熱水噴出孔','Hydrothermal vents','煙のように見えるものは何？','What looks like smoke?',
 '岩の割れ目に入った海水が、地下で熱せられてふき出すよ。海水にとけた物質が冷えて小さな粒になり、煙のように見えるんだ。粒が少しずつ積もると、煙突のような形ができるよ。',
 'Seawater enters cracks in the rock, heats up underground, then rises. As the fluid cools, minerals form a cloud of tiny particles. Deposits can build a chimney over time.',Atlas.src.vent);
note('reefLife','okinawa','サンゴ礁','Coral reefs','サンゴは岩かな、生き物かな？','Is coral a rock or an animal?',
 'サンゴは動物。小さな体が集まって暮らしているよ。かたい骨格をつくるサンゴが何世代も育つと、大きなサンゴ礁になるんだ。枝のような形と、テーブルのような形を探してみよう。',
 'Corals are animals. Tiny polyps live together. The hard skeletons left by many generations can form a reef. Look for branching shapes and flat tables.',Atlas.src.coral);
note('forest','monterey','ケルプの森','Kelp forest','水の中にも森がある？','Can a forest grow underwater?',
 'ケルプは大きな海藻。岩につかまって、水面の光に向かって伸びるよ。葉のような部分のあいだは、小さな生き物の隠れ家になるんだ。',
 'Kelp is a large alga. It anchors to rock and grows toward the light. Its leaf-like blades shelter small animals.',Atlas.src.kelp);
note('pot','peru','かご漁と混獲','Fish traps and bycatch','ねらった魚だけをとれるかな？','Can a trap catch only the intended fish?',
 'かごや網に、ねらっていない生き物まで入ることを混獲というよ。小さな魚が逃げられるすき間をつくるなど、漁具の形を工夫して減らせることがあるんだ。',
 'Fishing gear can catch animals other than the intended catch. This is called bycatch. Changing the gear, for example by adding an escape gap for small fish, can help reduce it.',
 'https://www.fisheries.noaa.gov/insight/understanding-bycatch');
note('lost','peru','流された漁具','Lost fishing gear','使う人がいなくなった網は？','What happens to a lost net?',
 '波で流されたかごや網が、海でそのまま魚をとり続けてしまうことがあるよ。これをゴーストフィッシングというんだ。漁具をなくしにくくする工夫や、回収する活動が大切なんだよ。',
 'A trap or net lost at sea can keep catching animals. This is called ghost fishing. Preventing gear loss and recovering lost gear both help.',
 'https://marinedebris.noaa.gov/what-marine-debris/derelict-fishing-gear');
note('limits','peru','漁獲量と資源管理','Managing the catch','来年も魚と出会えるようにするには？','How can fishers plan for next year?',
 '魚が増えるよりも速くとり続けると、魚が減ってしまうよ。魚の数や大きさを調べて、どれだけとってよいか決める方法があるんだ。',
 'Catching fish faster than they can replace themselves can deplete a population. Scientists estimate the size and condition of a stock to help set catch limits.',
 'https://www.fisheries.noaa.gov/insight/setting-annual-catch-limit');
note('reserve','gbr','海洋保護区','Marine protected areas','海に引いた見えない線は？','What can an invisible line protect?',
 '大切な自然や歴史を守るために、範囲を決めて海の使い方にルールをつくることがあるよ。何ができるかは、場所や守りたいものによってちがうんだ。',
 'People can draw a boundary and agree on rules for using the water inside it. The rules depend on the habitats or cultural sites that people want to protect.',
 'https://oceanservice.noaa.gov/facts/mpaloc.html');
note('jars','med','古代の交易とつぼ','Ancient trade jars','つぼ一つから何がわかる？','What can a jar tell us?',
 '船で運ばれた両手つきのつぼをアンフォラというよ。形やつくられた場所のちがいが、遠くの港と港のつながりを調べる手がかりになるんだ。',
 'An amphora is a jar with two handles. Archaeologists compare its shape and origin with other finds, looking for connections between distant ports.',
 'https://www.unesco.org/sites/default/files/medias/fichiers/2026/04/Fact%20sheet%20-%20UNESCO%20international%20underwater%20archaeological%20mission%20in%20the%20Mediterranean-EN.pdf');
function make(id){
 const T=THREE,g=new T.Group();
 function part(p,geo,color,x,y,z){
  let mesh=new T.Mesh(geo,new T.MeshStandardMaterial({color,roughness:.74}));mesh.position.set(x,y,z);p.add(mesh);return mesh;
 }
 const block=(p,c,x,y,z,w,h,d)=>part(p,new T.BoxGeometry(w,h,d),c,x,y,z);
 const hoop=(p,c,x,y,z,r,thick)=>part(p,new T.TorusGeometry(r,thick,6,32),c,x,y,z);
 const rod=(p,c,x,y,z,r,h)=>part(p,new T.CylinderGeometry(r,r,h,12),c,x,y,z);
 if(id==='kumano'){
  block(g,0x284352,0,.14,0,2.67,.26,1.8);
  block(g,0xffb539,0,.62,0,1.92,.95,1.31);
  block(g,0x214e67,0,.68,.69,1.47,.54,.11);
  for(let i=-1;i<=1;i++)part(g,new T.SphereGeometry(.12,12,8),i===0?0xa9fff8:0x5799b7,i*.43,.7,.74);
  for(let x of [-1.15,1.15])for(let z of [-.73,.73])rod(g,0xff842a,x,.9,z,.064,1.74);
  block(g,0xffbc37,0,1.74,0,2.61,.16,1.8);rod(g,0xe0ecf2,0,2.09,0,.23,.62);
  hoop(g,0xee6345,0,2.5,0,.18,.05);g.position.set(-4.23,0,-10.6);
 }else if(id==='peru'){
  for(let i=0;i<9;i++){hoop(g,i===8?0xe9b95a:0x275d53,0,i*.143,0,1.29-i*.066,.024).rotation.x=1.57;}
  for(let i=0;i<24;i++){let a=i*Math.PI/12;let r=rod(g,0xb69460,1.03*Math.cos(a),.59,1.03*Math.sin(a),.024,1.27);r.rotation.order='YXZ';r.rotation.set(0,-a,.434);}
  g.position.set(-2.65,0,-10.8);rod(g,0xdeb266,-.6,7.5,.2,.02,13);
 }else if(id==='med'){
  for(let i=0;i<7;i++){
   let x=Math.sin(2.4*i)*1.38,z=Math.cos(i*2.4)*.75;
   let jug=new T.Group();g.add(jug);jug.position.set(x,-.18,z);
   part(jug,new T.LatheGeometry([[0,0],[.14,.17],[.34,.76],[.33,.91],[.15,1.1],[.13,1.34],[.18,1.42],[.11,1.42]].map(([a,b])=>new T.Vector2(a,b)),24),i%2?0xc88554:0xc36b46,0,0,0);
   for(let s of [-1,1])hoop(jug,0xa95e40,s*.2,1.14,0,.135,.033).scale.y=1.55;
   jug.rotation.z=.4*Math.cos(i);
  }
  g.position.set(-2.12,0,-10.3);
 }else return null;
 g.position.y=Ocean.height(g.position.x,g.position.z);return g;
}
window.Field={list,make};
})();
