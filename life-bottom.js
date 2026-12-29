// Original models of bottom-dwelling life. Depths and size are game values.
// See LIFE-BOTTOM.md for habitat assumptions, sources and anatomical simplifications.
'use strict';
(window.PukaLifePacks??=[]).push(({add,Skin,flex,mix,tau,low})=>{
const {sin,cos,abs,max,min,sqrt,PI}=Math,S=[-1,1],ice=0xf8fbec,ink=0x0d1d30;
const mba='https://www.montereybayaquarium.org/animals-the-ocean/animals-a-to-z/';
const noa='https://www.fisheries.noaa.gov/species/',oki='https://churaumi.okinawa/';
function section(cat,build,animals){
 for(const [id,ja,en,latin,size,min,max,sites,depth,jaText,enText,url] of animals)
   add({id,ja,en,latin,size,min,max,sites,depth,jaText,enText,url,cat,build,bed:true});
}
section('カニ',crab,[
 ['spiderCrab','タカアシガニ','Japanese spider crab','Macrocheira kaempferi',3,55,400,'kumano uraga',180,
 '歩くあしが8本と、はさみのあるあしが2本。ここでの大きさは、はさみを広げたときの幅だよ。','Count eight walking legs and two with claws. The size here is the span with the claws stretched out.',mba+'japanese-spider-crab'],
 ['blueCrab','ブルークラブ（ワタリガニの仲間）','Blue crab','Callinectes sapidus',.18,1,28,'carib',8,
 '青いはさみのほかに、後ろのあしも見て。先が平らで、ボートのオールみたいだよ。','Look beyond the blue claws to the last pair of legs. They have flat paddles for swimming.',noa+'blue-crab'],
 ['snowCrab','ズワイガニ','Snow crab','Chionoecetes opilio',.13,25,450,'barents chukchi beaufort',85,
 '丸みのあるこうらと細長いあしを見くらべてね。大きさはこうらの幅。冷たい海の砂やどろの上を歩くよ。','Look at the long legs and rounded shell. The size is shell width. It walks across sand and mud in cold seas.',noa+'alaska-snow-crab']
]);
section('エビ',shrimp,[
 ['cleanerShrimp','アカシマシラヒゲエビ','Pacific cleaner shrimp','Lysmata amboinensis',.06,2,28,'okinawa maldives seychelles gbr red fiji',8,
 '背中の赤いおびの間に白い線が1本。長い白い触角を動かして、体をそうじしてほしい魚を待っているよ。','A white stripe runs between two red ones. This shrimp waves long white feelers at its cleaning station.', 'https://www.aquariumofpacific.org/onlinelearningcenter/species/pacific_cleaner_shrimp'],
 ['bandedShrimp','オトヒメエビ','Banded coral shrimp','Stenopus hispidus',.07,2,38,'gbr okinawa maldives seychelles carib hawaii red fiji',10,
 '3番目のあしが太くて、立派なはさみがついているよ。赤と白のしまをたどってみよう。','The third pair of legs is big and carries pincers. Follow the red and white bands along the arms.', 'https://museum.wa.gov.au/online-collections/names/Stenopus-hispidus/'],
 ['northernShrimp','ホンホッコクアカエビ','Northern shrimp','Pandalus borealis',.1,50,500,'barents iceland baffin',92,
 '北の冷たい海にすむエビ。ピンク色の体の前に、のこぎりのような細長い角がのびるよ。','A pink shrimp of cold northern seas. A long, narrow beak with a saw-like edge projects from its head.', 'https://www.hi.no/en/hi/temasider/species/deep-water-shrimp']
]);
section('貝',shell,[
 ['crocusClam','ヒメシャコ','Boring giant clam','Tridacna crocea',.13,1,12,'okinawa gbr',5,
 '岩にくぼみを作ってくらす小さなシャコガイ。波打つふちの下にかくれた貝がらも見えるようにしたよ。','This small giant clam lives embedded in rock. The model reveals the shell hidden below its wavy mantle.',oki+'fishbook/00000324/'],
 ['redAbalone','アカネアワビ','Red abalone','Haliotis rufescens',.21,1,32,'monterey',9,
 '平たい巻き貝。貝がらのふちに並ぶ穴から、えらを通った水が出ていくよ。','This snail has a low shell. Water leaves through the row of holes after flowing over its gills.', 'https://wildlife.ca.gov/Conservation/Marine/Invertebrates/Abalone/Abalone-ID'],
 ['queenConch','ピンクガイ','Queen conch','Aliger gigas',.25,1,24,'carib',7,
 '大きく広がった貝がらの口の内側はピンク色。2本の細いぼうの先に目があるよ。','The broad, flared lip has a pink lining. Look for the two eyes on slender stalks.',noa+'queen-conch']
]);
section('ウミウシ',slug,[
 ['seaLemon','シーレモン（ウミウシの仲間）','Sea lemon','Peltodoris nobilis',.1,1,85,'monterey',16,
 'レモンの皮のような黄色いつぶつぶ。背中の後ろのほうに、羽根に似たえらがあるよ。','The bumpy yellow back looks like a lemon peel. Find the feathery gills near the rear.',mba+'sea-lemon'],
 ['mistSlug','ミゾレウミウシ',"Willan’s chromodoris",'Chromodoris willani',.045,3,32,'okinawa gbr',12,
 '水色の背中に黒い線が3本。頭の2本の触角と、後ろのえらをよく見ると白い点があるよ。','Look for three dark lines along the blue back. The two feelers on the head and the gills at the rear have tiny white dots.',oki+'fishbook/1459383803/'],
 ['opalSlug','オパール色のウミウシ','Opalescent nudibranch','Hermissenda opalescens',.05,1,25,'monterey',8,
 '細い体の横を水色の線が走るよ。背中に並んだ指のような突起の先はオレンジと白だよ。','Pale blue lines follow the slender body. The finger-like outgrowths have orange and white tips.', 'https://inverts.wallawalla.edu/Mollusca/Gastropoda/Opisthobranchia/Nudibranchia/Aeolidacea/Hermissenda_opalescens.html']
]);
section('ヒトデ',star,[
 ['ochreStar','オーカースター','Ochre sea star','Pisaster ochraceus',.23,1,14,'monterey',4,
 '太い腕の上に小さなとげが並んでいるよ。同じ種類でも、むらさき色やオレンジ色のものがいるんだ。','Small spines cover the broad arms. Purple and orange animals can belong to this same species.', 'https://www.aquariumofpacific.org/onlinelearningcenter/species/ochre-sea-star'],
 ['blueStar','アオヒトデ','Blue sea star','Linckia laevigata',.2,1,25,'okinawa gbr fiji maldives seychelles',6,
 '細長い腕はふつう5本。青い名前がついているけれど、オレンジ色のアオヒトデもいるよ。','It usually has five long, cylindrical arms. Some individuals are orange despite the name.',oki+'sp/fishbook/00000002/'],
 ['commonStar','ヨーロッパのヒトデ','Common starfish','Asterias rubens',.19,2,125,'iceland',38,
 '腕の裏に小さな足がたくさん並んでいるよ。ひとつずつくっつけたり、はなしたりして進むんだ。','Tiny tube feet line each arm underneath. They take turns holding on and letting go.', 'https://www.sjavarlif.is/en/project/common-starfish/']
]);
section('サンゴ',coral,[
 ['tableCoral','クシハダミドリイシ','Table coral','Acropora hyacinthus',1.3,1,10,'okinawa gbr fiji',6,
 '横から見ると大きなテーブルみたい。上から見ると短い枝がぎっしり並んでいるよ。','It forms a broad table. Look down from above to see its many short branchlets.',oki+'fishbook/1717988725/'],
 ['elkhornCoral','エルクホーンサンゴ','Elkhorn coral','Acropora palmata',1.2,1,12,'carib',5,
 '大きくて平たい枝がいくつにも分かれるよ。シカの角のような形が名前の由来だよ。','Broad flat branches split into forks. They reminded people of the antlers of an elk.',noa+'elkhorn-coral'],
 ['redCoral','ベニサンゴ（地中海）','Mediterranean red coral','Corallium rubrum',.21,12,140,'med',28,
 '赤い枝から白い花のようなポリプが顔を出すよ。サンゴは小さな動物が集まって育つんだ。','Small white polyps open along red branches like flowers. Each polyp is an animal.', 'https://www.monaconatureencyclopedia.com/corallium-rubrum/?lang=en']
]);
section('海藻',leaf,[
 ['giantKelp','オオウキモ','Giant kelp','Macrocystis pyrifera',18,4,30,'monterey nz falkland',14,
 '葉に似た部分の根元に、ガスの入ったふくろがあるよ。うきのように体を支えるんだ。形を見やすく縮めたよ。','A gas-filled float at the base of each blade keeps it up. The model is shortened to show its shape.',mba+'giant-kelp'],
 ['wakame','ワカメ','Wakame','Undaria pinnatifida',1.3,1,18,'uraga sea-shelf monterey nz',6,
 'まん中の太いすじの両側に、深い切れこみがあるよ。根元のひだひだは、めかぶと呼ばれる部分だよ。','A thick midrib runs between deeply cut lobes. The ruffled part near the base releases spores.', 'https://invasions.si.edu/nemesis/species_summary/-21'],
 ['seaLettuce','アオサの一種（シーレタス）','Sea lettuce','Ulva lactuca',.17,1,7,'med sea-shelf uraga hawaii carib sri',3,
 '薄い緑のシートを広げたような海藻だよ。ひらひらと波打つふちを探してね。','This green alga forms a thin sheet. Follow the folds along its rippled edges.', 'https://www.marlin.ac.uk/species/detail/1467/1000']
]);
section('海草',leaf,[
 ['eelgrass','アマモ','Common eelgrass','Zostera marina',.77,1,12,'uraga sea-shelf monterey',4,
 '細長いリボンのような葉がゆれるよ。アマモには根があって、小さな花も咲くんだ。','Narrow leaves ripple like ribbons. This seagrass has roots and grows tiny flowers.', 'https://www.tokyo-zoo.net/kasai/encyclopedia/bell-ware/index.html'],
 ['neptuneGrass','ポシドニア・オセアニカ','Neptune grass','Posidonia oceanica',.78,1,35,'med',13,
 '地中海にすむ海草だよ。根元には古い葉のつけ根のせんいが、ふさふさと残るんだ。','This Mediterranean seagrass retains a shaggy coat of old leaf fibres around the base.', 'https://medtrix.fr/wp-content/uploads/2021/10/Borumetal.2004.pdf#page=13'],
 ['turtleGrass','タートルグラス','Turtle grass','Thalassia testudinum',.27,1,13,'carib bermuda',5,
 '幅の広い平らな葉が目印。砂の下を横にのびる地下茎から、新しい葉が出てくるよ。','Look for broad flat leaves. New shoots grow from a horizontal stem beneath the sand.', 'https://www.floridamuseum.ufl.edu/southflorida/habitats/seagrasses/species/'],
 ['spoonGrass','ウミヒルモ','Spoon seagrass','Halophila ovalis',.035,1,15,'okinawa red gbr fiji',4,
 '小さなたまご形の葉が2枚ずつ並ぶよ。よく見ると、真ん中のすじから細いすじがのびているよ。','The small oval leaves grow in pairs. Narrow veins branch away from the midrib.',oki+'sp/fishbook/1517912641/']
]);

// All measurements below are in normalized model space; y=0 is the contact plane.
const soft=(h,g,rough=false)=>h.mesh(g,{side:THREE.DoubleSide,shininess:rough?7:24,specular:rough?0x17120b:0x243334});
const band=(h,p1,p2,r,c,t=.8)=>h.tube([p1,p2],r,c,9,5,t);
const mid=(a,b,f)=>a.map((x,i)=>x+f*(b[i]-x));
const spots=(c,d,level)=> (x,y,z)=>mix(c,d,.18+.095*sin(74*x+123*y)+.13*cos(49*z-154*x)+max(0,level*(sin(x*81+y*81)*cos(99*z-y*71)-.74)));
function crab(g,id){
 const h=new Skin(),hands=new Skin(),sp=id==='spiderCrab',sea=id==='blueCrab';
 const core=sea?0x457461:sp?0xca5030:0xa64c31,limb=sea?0x2883c6:sp?0xdb4c28:0xac4228,tip=sea?0x695382:0xf8cf8d;
 const width=sp?.082:sea?.25:.136,len=sp?.125:sea?.143:.146,y=sp?.182:sea?.088:.122;
 const shell=spots(core,sea?0xc1c788:0xffda90,4);
 const a=(x,sy,z)=>[len*x,sy*y,z*width];
 h.loft([[-1,0,0],[-.84,.37,.77],[-.5,.492,1],[.1,.515,sea?1.15:.89],[.62,.391,sea?.832:.57],[.96,.214,.39],[1.05,0,0]].map(([x,v,z])=>[x*len,y*v,width*z,y]),shell,0,48,6);
 h.ell(0,y*.75,0,len*.83,y*.29,width*.8,0xe6bb8a,24);
 for(const s of S){
  for(let i=0;i<8;i++){
   const x=-.69+i*.182,w=sea?1.095-.404*x*x:.876-.293*x-.23*x*x;
   const p=a(x,1.14,s*w),q=a(x-.105,1.22,s*(w+(sea&&i===4?.45:.115)));
   band(h,p,q,sp?.007:.013,shell,.023);
  }
  band(h,a(.843,1.055,.32*s),a(1.069,1.279,.453*s),.013,tip);
  h.ell(...a(1.069,1.279,.453*s),.013,.012,.013,ink,16);
  h.ell(...a(1.126,1.32,.469*s),.004,.004,.004,ice,8);
  band(h,a(.91,.975,.081*s),a(1.21,1.16,.104*s),.008,core,.03);
  for(let i=0;i<4;i++){
   const t=(1.29-i)*.34;
   const z=(sp?.495:sea?.342:.448)*(1-.088*i);
   const start=[t*.14,y*.78,s*width*.67];
   const knee=[t*.57,y*(sea?1.32:1.85)-i*.024,s*z*.72];
   const ankle=[t*.8-.028,.059,s*z*.949],end=[t*.92-.062,0,s*z];
   const r=sp?.012:sea?.021:.019;
   const paint=(x,y,z,o,t)=>t<.04||t>.918?tip:mix(limb,ice,.12+max(0,sin(48*t+31*y)*sin(78*z)-.79)*2.7);
   for(const [a,b,size] of [[start,knee,r],[knee,ankle,r*.81],[ankle,end,r*.61]]){
    h.tube([a,b],size,paint,10,14,b===end?.1:.77);
    h.ell(...a,size*1.07,size*1.07,size*1.07,tip,9);
   }
   if(sea&&i===3)h.ell(...mid(ankle,end,.63),.074,.012,.039,spots(0x2886c7,0xc6efed,.5),18);
  }
  const j=[.21,sp?.223:.103,s*(sea?.293:.154)],k=[sp?.392:.281,y*.813,s*(sea?.232:.167)];
  band(h,a(.51,.84,s*.52),j,.022,limb);
  band(h,j,k,.021,spots(limb,ice,2),1.2);
  const fx=sp?.423:sea?.33:.322,fz=sea?.196:.147;
  hands.ell(fx,k[1],s*fz,sp?.043:.073,.031,.036,spots(limb,ice,4),26);
  for(const q of S)hands.tube([[fx+.021,k[1],s*fz+q*.022],[fx+.071,k[1],s*fz+q*.028],[fx+.127,k[1],s*fz+q*.008]],.016,sea?0xb34233:tip,10,11,.09);
  if(!low())for(let i=0;i<12;i++){
   const x=-.61+i*.104,z=s*(.23+.079*sin(i*2.16));
   h.ell(...a(x,1.48-.23*x*x-.49*z*z,z),.004,.006,.004,tip,9);
  }
 }
 soft(h,g,true);const pins=soft(hands,g);
 // Pivot across the wrist, while the walking legs remain planted.
 const pivot=sp?.392:.281;pins.geometry.translate(-pivot,0,0);pins.position.x=pivot;
 return t=>{pins.rotation.z=.093*sin(t*1.24);};
}
function shrimp(g,id){
 const h=new Skin(),wires=new Skin(),red=id==='bandedShrimp',clean=id==='cleanerShrimp';
 const shell=clean?0xe58824:red?0xeb5130:0xfd8666;
 const paint=(x,y,z,o,t)=>{
  const under=sin(o);
  if(red)return sin(t*7*PI+.2)>.07?0xcf3726:0xfffbeb;
  if(clean&&under>.38)return under>.953?ice:0xd33124;
  return mix(shell,0xffe3ac,.27-.27*under+.16*sin(108*x+cos(3*o)));
 };
 h.loft([[-.432,.002,.001,.091],[-.349,.034,.038,.125],[-.246,.048,.052,.206],[-.146,.053,.064,.249],[.013,.06,.065,.227],[.103,.086,.082,.184],[.253,.068,.061,.162],[.27,.02,.043,.166]],paint,0,56,11);
 for(let i=0;i<5;i++){
  const p=[[-.33,.142,.036],[-.268,.192,.048],[-.209,.228,.054],[-.135,.249,.058],[-.055,.243,.057]][i];
  const [x,y,r]=p;
  h.loft([[x-.009,r,r*1.12,y],[x,r*1.045,r*1.14,y],[x+.008,r,r*1.15,y]],clean?0xf29e60:0xf8bbb3,0,20,2);
 }
 for(let i=-2;i<=2;i++){
  const p=[-.509+.012*abs(i),.045,.058*i];
  h.tube([[-.355,.112,.008*i],mid([-.355,.065,.008*i],p,.72),p],.03,clean||red?((x,y,z,o,t)=>t>.78?ice:0xce3822):shell,12,9,.21);
 }
 h.eyes(.242,.19,.057,.024,0x723b39);
 const horn=red||clean?.384:.491;
 band(h,[.173,.227,0],[horn,.273,0],.013,shell,.015);
 if(!clean&&!red)for(let i=0;i<10;i++)band(h,[.228+i*.021,.232+.0033*i,0],[.24+i*.021,.26+.0033*i,0],.005,ice,.012);
 for(const s of S){
  for(let i=0;i<5;i++){
   if(red&&i===2){
    const stripe=(x,y,z,o,t)=>sin(19*t)>.2?0xd63522:ice;
    h.tube([[.143,.138,.052*s],[.203,.113,.18*s],[.369,.182,.279*s],[.471,.178,.26*s]],.031,stripe,14,32,.891);
    for(const b of S)h.tube([[.437,.177,.265*s],[.502,.177+.022*b,.265*s],[.555,.173+.009*b,.254*s]],.014,0xeb432f,8,11,.14);
   }else{
    const x=.208-.044*i;
    h.tube([[x,.137,.03*s],[x+.054-.021*i,.126,.116*s],[x+.071-.033*i,.013,.154*s],[x+.093-.036*i,0,.153*s]],.009,red?ice:0xffca79,8,10,.13);
   }
   const x=-.017-.054*i;
   h.tube([[x,.199-i*.011,.026*s],[x-.017,.132-i*.014,.072*s],[x-.065,.102-i*.014,.061*s]],.012,clean?0xffe2ae:shell,8,10,.12);
  }
  const colour=red||clean?ice:0xe7937a;
  for(let k=0;k<2;k++){
   const m=k?.59:.71;
   wires.tube([[.222,.18,s*.044],[.311,.261,s*.073],[m-.132,k?.352:.532,s*.195],[m,k?.33:.588,s*.326],[m+.062,k?.249:.565,s*.411]],.006,colour,7,24,.269);
  }
 }
 soft(h,g);return flex(soft(wires,g),1,(x,y,z)=>[.095*max(0,x-.26),z*5+2*x],2.08);
}

function shell(g,id){
 const h=new Skin(),softparts=new Skin();
 if(id==='crocusClam'){
  const vein=(x,y,z)=>mix(0x335357,0xd8c9ae,.14+.78*y+.29*sin(x*96+3*sin(7*y)));
  h.ell(.012,.074,0,.51,.125,.376,spots(0x6f746c,0xbbb49c,.71),34);
  for(const s of S){
   const wave=(x)=>.37+.045*cos(29*x+.65)+.021*cos(13*x);
   h.patch(low()?9:28,low()?19:93,(t,o)=>{
    let x=t*.958-.479,w=sqrt(max(0,1-4.35*x*x)),up=sin(o);
    return [x,.148+w*(.16+(wave(x)-.146)*up*.73),s*w*(.13+.073*cos(o)+.064*up)];
   },vein,s<0);
   const flesh=(x,y,z,o,t)=>{
    const d=sin(31*x+2*sin(94*z))*cos(94*z+2*sin(57*x));
    const blue=mix(0x132863,0x3676f1,cos(o)*.4+.49+.27*sin(49*x));
    return mix(blue,0x45ffe3,.27+.38*d+.49*sin(198*x+5*sin(43*z)));
   };
   softparts.patch(low()?13:44,low()?27:145,(t,o)=>{
    const x=.934*t-.467,r=sin(t*PI)**.48;
    return [x,.251+r*(wave(x)-.19+.069*sin(o)),s*r*(.11+.12*cos(o)+.015*sin(x*43))];
   },flesh,s<0);
   if(!low())for(let i=0;i<43;i++){
    const x=(i/42-.5)*.885,r=sqrt(1-4.35*x*x);
    softparts.ell(x,.28+r*(wave(x)-.166),s*r*(.211+.019*sin(44*x)),.006,.006,.007,0x1b3d78,8);
   }
  }
  for(const x of [-.192,.13]){
   softparts.ell(x,.393,0,.049,.048,.031,0x538dd0);
   softparts.ell(x,.431,0,.034,.016,.018,0x122246);
  }
 }else if(id==='redAbalone'){
  h.ell(-.02,.079,0,.443,.096,.31,0x4b3931,32);
  h.patch(low()?24:90,low()?15:48,(t,o)=>{
   const x=-cos(PI*t),a=sin(PI*t),z=.358*a*cos(o),r=.185*(1-.357*x)*a;
   return [.456*x,.141+r*sin(o)+.007*sin(15*o+9*x),z];
  },(x,y,z)=>mix(0x6d251c,0xe08949,.39+.196*sin(18*z+25*x)+.204*sin(180*sqrt((x+.15)**2+z*z))));
  for(let j=0;j<4;j++){
   const x=-.261+j*.137,y=.265-.08*x-.33*x*x,z=.193;
   h.ell(x,y,z,.044,.034,.038,0xcf7959);
   h.ell(x,y+.026,z+.007,.031,.017,.024,ink);
  }
  for(let j=0;j<29;j++){
   const a=tau*j/29,x=.414*cos(a),z=.304*sin(a);
   softparts.tube([[x,.087,z],[1.11*x,.055,z*1.17],[1.18*x,.091+sin(a*7)*.023,z*1.19]],.007,0xeebb74,6,8);
  }
 }else{
  h.ell(.091,.067,0,.375,.091,.139,0x9b6d43,32);
  for(let i=0;i<4;i++){
   const r=.28*(1-.244*i),x=[.041,-.211,-.356,-.453][i];
   h.ell(x,.277,0,r*1.164,r*.898,r,(x,y,z,o)=>mix(0xbc6b37,0xffdcaa,.5+.26*sin(77*x+9*o)+.17*cos(30*o)),36);
   for(let j=0;j<9;j++){
    let a=tau*j/9;
    if(sin(a)<-.5)continue;
    const P=d=>[x-r*(.48+d*.49),.277+r*(.64+.44*d)*sin(a),r*(.74+.42*d)*cos(a)];
    band(h,P(0),P(1),r*.185,0xf3c998,.037);
   }
  }
  h.patch(low()?24:74,low()?7:18,(u,a)=>{
   const r=.5-.5*cos(PI*u),j=sin(a);
   return [.047+r*.365*cos(a),.204+r*.19*j+.046*sin(PI*u),.189+.172*r+.041*r*cos(a*3)+.041*sin(PI*u)];
  },(x,y,z,a,t)=>mix(0xff7986,0xffedbd,t*t));
  for(const s of S){
   band(softparts,[.281,.061,.047*s],[.474,.216,s*.131],.023,0xd89c47);
   softparts.ell(.474,.216,s*.131,.033,.034,.031,ink);
   softparts.ell(.488,.231,s*.146,.009,.009,.009,ice,8);
  }
 }
 soft(h,g,true);
 return flex(soft(softparts,g),1,(x,y,z)=>[id==='redAbalone'?.009:id==='queenConch'?.14*max(0,x-.296):.018*max(0,3*y-.736),x*6+z*3],1.52);
}
function slug(g,id){
 const h=new Skin(),mist=id==='mistSlug',opal=id==='opalSlug',w=opal?.083:mist?.172:.233;
 const skin=(x,y,z,o)=>{
  if(opal)return abs(z)<.029?0xff773a:abs(z)<.061?0x6fbcee:0xe8f1eb;
  if(!mist)return mix(0xe69f0b,0xffef59,.46+.16*sin(55*x)*sin(47*z));
  const zed=abs(z-.01*sin(21*x));
  if(zed<.018||abs(zed-.112)<.016)return 0x1b2942;
  return abs(z)>.158?ice:0x97d3ee;
 };
 h.ell(0,.056,0,.493,.065,w*.836,mist?0xd9f5ff:opal?0xebded4:0xf0a83b,32);
 h.loft([[-.466,0,0,.044],[-.307,.081,w*.77,.089],[-.147,.115,w,.111],[.228,.111,w*.99,.106],[.414,.069,w*.87,.086],[.463,0,0,.058]],skin,0,70,12);
 if(mist)for(const s of S){
   const edge=Array.from({length:27},(_,i)=>{const t=i/26;return [-.407+.849*t,.103+.018*sin(31*t),s*(.086+.12*sin(PI*t))]});
   h.tube(edge,.029,ice,8,45,.74);
 }
 if(id==='seaLemon'&&!low())for(let i=0;i<107;i++){
  const x=.339*sin(i*3.31),z=sin(i*13.48)*.194,v=.21-.41*x*x-1.44*z*z;
  h.ell(x,v,z,.019,.028,.019,i%10?0xffc124:0x733824,9);
 }
 const colour=mist?0x344774:opal?0xff9443:0xfbb33d;
 for(const s of S){
  if(opal)h.tube([[.301,.086,.033*s],[.397,.122,.111*s],[.532,.144,.239*s]],.017,0xb8ebff,8,15,.21);
  const x=.293,z=.079*s;
  band(h,[x,.151,z],[x+.047,.372,z*1.52],.025,colour,.56);
  for(let i=0;i<(low()?3:10);i++){
   const t=i/(low()?3:10);
   h.ell(x+.028+.023*t,.279+.095*t,z*(1.31+.22*t),.034-.011*t,.012,.03-.007*t,colour,low()?7:14);
   if(mist&&!low())for(const q of S)h.ell(x+.01+.031*t,.282+.095*t,z*(1.31+.22*t)+q*.022,.005,.005,.005,ice,7);
  }
 }
 if(opal)for(let i=0;i<(low()?5:10);i++)for(const s of S){
  const x=.213-i*(low()?.119:.063),d=1-.43*abs(x+.02);
  for(let k=0;k<(low()?1:3);k++){
   const z=(k*.029+.027)*s;
   h.tube([[x,.135,z],[x-.03,.235,z*1.3],[x-.09,.418*d-k*.055,z*2.27],[x-.147,.439*d-k*.057,z*2.42]],.022,
    (x,y,z,o,t)=>t>.84?ice:t>.49?0xff782c:0x99573a,9,16,.1);
  }
 }
 else for(let i=0;i<7;i++){
  const a=i*tau/7;
  const p=t=>[-.239+cos(a)*.123*t,.163+.19*t,.119*sin(a)*t];
  band(h,p(0),p(1),.021,colour,.37);
  if(!low())for(let j=0;j<7;j++)for(const s of S){
   const t=.129+.105*j,q=p(t+.176);
   q[0]+=cos(a+PI/2)*.022*s;q[2]+=sin(a+PI/2)*.022*s;
   band(h,p(t),q,.007,mist?0x8ea9cb:0xffda39,.06);
   if(mist&&j%2)h.ell(...q,.005,.005,.005,ice,7);
  }
 }
 return flex(soft(h,g),2,(x,y,z)=>[.15*max(0,y-.165)+.006,-x*5+z],1.82);
}
function star(g,id){
 const h=new Skin(),blue=id==='blueStar',ochre=id==='ochreStar',width=blue?.065:ochre?.133:.101;
 const c=blue?0x1367bf:ochre?0x902e65:0xde5c2c;
 h.ell(0,.066,0,1.21*width,.068,1.21*width,spots(c,ice,1),34);
 for(let i=0;i<5;i++){
  const a=i*tau/5+.118*sin(11*i),A=cos(a),B=sin(a),f=t=>blue?min(1,1.53*sqrt(1-t*t)):sqrt(1-t)*(.96-.25*t);
  const p=(t,n,u)=>{
   const r=.063+.435*t,s=n*width*f(t)+.055*t*t*sin(23*i+t);
   return [A*r-B*s,.058+.032*t*t+.062*f(t)*u+.018*sin(i*3+t*4),B*r+A*s];
  };
  h.patch(low()?10:28,low()?9:42,(t,o)=>p(t,cos(o),sin(o)),(x,y,z,o)=>mix(c,blue?0x39aefe:0xffc478,.21+.085*sin(39*x+129*z)+.08*sin(47*o)+.07*cos(69*x-86*y)));
  if(!low())for(let j=0;j<20;j++){
   const t=.11+j*.043;
   if(!blue)for(const s of [-1,0,1]){
    const n=s*.63+.19*sin(27*t+i),v=sqrt(1-n*n);
    h.ell(...p(t,n,v),.007,.011,.007,ochre?0xf4d09f:0xffbd78,7);
   }
   for(const s of S)h.ell(...p(t,.19*s,-.99),.005,.011,.005,blue?0x8fd6ff:0xffddbf,6);
  }
 }
 return flex(soft(h,g,true),1,(x,y,z)=>[.091*max(0,sqrt(x*x+z*z)-.31),11*x+7*z],.53);
}

function coral(g,id){
 const h=new Skin(),tips=new Skin(),red=id==='redCoral',table=id==='tableCoral';
 const paint=red?spots(0xb71d1b,0xff7442,1):table?spots(0x965968,0xfb998d,2):spots(0x99652c,0xe5bc76,2);
 const tip=red?0xfff3e1:table?0xffccb1:0xffedb2;
 h.ell(0,.046,0,.147,.089,.124,paint,24);
 if(table){
  const P=(r,a,u=0)=>{
   const d=r*(.477+.029*sin(7*a)+.013*cos(16*a));
   return [cos(a)*d,.156+.082*r*r+.022*r*sin(5*a)+u,sin(a)*d*.95];
  };
  band(h,[0,.04,0],[0,.164,0],.101,paint,1.25);
  h.patch(low()?36:124,low()?9:27,(t,a)=>P(sin(t*PI),a,-.031*cos(PI*t)),paint);
  const count=low()?52:273;
  for(let i=0;i<count;i++){
   const r=sqrt((i+.4)/count),a=i*2.39996323,v=.061+.018*sin(137*i);
   const b=P(r,a,.013),top=P(r*1.038,a,v);
   tips.tube([b,top],low()?.029:.016,(x,y,z,o,t)=>mix(0xb66561,tip,t*t),7,5,.62);
   if(!low()){
    const e=P(r*1.012,a+.059,.9*v);
    tips.tube([mid(b,top,.37),e],.008,0xffaa80,5,3,.83);
    tips.ell(...top,.01,.005,.01,tip,7);
   }
  }
 }else if(red){
  // The axis is rigid. Only the tiny eight-tentacled polyps flex.
  const grow=(p,d,l,n,v)=>{
   const q=[p[0]+d*l,p[1]+l*sqrt(1-d*d),p[2]+.29*l*sin(v*9)];
   const r=.009+.009*n;
   h.tube([p,mid(p,q,.53),q],r,paint,11,7,.74);
   h.ell(...q,r*.78,r*.78,r*.78,paint,10);
   if(n){
    grow(q,max(-.95,min(.95,d*.7+.414+.22*sin(v))),l*.779,n-1,v*2+.1);
    grow(mid(p,q,.65),max(-.95,min(.95,d*.64-.611+.219*cos(v))),l*.812,n-1,v*2+.91);
   }else{
    for(const k of (low()?[1]:[.38,1])){
     const b=mid(p,q,k);b[2]+=.009;
     tips.ell(...b,.013,.014,.012,tip,9);
     if(!low())for(let j=0;j<8;j++){
      const a=j*tau/8+v;
      tips.tube([b,[b[0]+.022*cos(a),b[1]+.023*sin(a),b[2]+.021]],.004,tip,5,3,.37);
     }
    }
   }
  };
  grow([0,.041,0],.13,.246,4,1);
  grow([.01,.089,0],-.81,.201,3,2.8);
 }else{
  for(let i=0;i<5;i++){
   const a=i*2.4,A=cos(a),B=sin(a);
   function fork(r,b,w,l,ang,n){
    const p=(t,u,v)=>{
     const j=b+t*l*sin(ang)+w*(1-.31*t)*u;
     const f=r+t*l*cos(ang),k=.021*sin(t*PI);
     return [f*A-j*B,.022+r*.66+l*t*.66+w*.34*v+k,B*f+A*j];
    };
    (n?h:tips).patch(low()?8:23,low()?6:15,(t,o)=>p(t,cos(o),sin(o)),
     (x,y,z,o,t)=>mix(paint(x,y,z),tip,n?0:t**4));
    const end=p(1,0,0);
    (n?h:tips).ell(...end,w*.56,w*.31,w*.54,n?paint:tip,14);
    if(n)for(const s of S)fork(r+l*cos(ang)*.91,b+l*sin(ang)*.91+s*w*.369,w*.61,l*.746,ang*.49+s*.486,n-1);
   }
   fork(0,0,.093,.196+.027*sin(i*21),0,2);
  }
 }
 soft(h,g,true);return flex(soft(tips,g,true),2,(x,y,z)=>[(red?.006:.0009)*y,13*x+5*z],1.22);
}
function leaf(g,id){
 const h=new Skin(),kelp=id==='giantKelp',wake=id==='wakame',lettuce=id==='seaLettuce',spoon=id==='spoonGrass',pos=id==='neptuneGrass',turtle=id==='turtleGrass';
 const base=kelp?0x7b521e:wake?0x53601a:lettuce?0x378e26:0x1e7237;
 const high=kelp?0xe8bc46:wake?0xc4bb36:lettuce?0xcbef65:0xbcd955;
 const meshBlade=(P,col,long=21,wide=12)=>h.patch(low()?6:wide,low()?max(6,Math.round(long*.36)):long,(t,o)=>P(t,cos(o),sin(o)),col);
 const tone=(x,y,z,o,t)=>mix(base,high,.19+.41*t+.14*sin(77*x-16*z)+.125*sin(23*y+5*z)+.12*cos(14*o));
 if(kelp||wake||lettuce){
  for(let j=0;j<12;j++){
   const a=j*tau/12;
   h.tube([[0,.07,0],[.068*cos(a),.028,.069*sin(a)],[.103*cos(a+.23),.008,.1*sin(a+.23)]],.012,base,7,7,.22);
  }
 }
 if(kelp){
  const P=t=>[.066*sin(8*t),.012+.97*t,.04*sin(19*t)];
  h.tube(Array.from({length:24},(_,i)=>P(i/23)),.011,0x966824,9,42,.44);
  const count=low()?15:28;
  for(let i=0;i<count;i++){
   const a=i*2.4,t0=.095+.89*i/count,b=P(t0),A=cos(a),B=sin(a);
   const length=.38*(1-.64*t0)*(.843+.111*cos(30*i));
   h.ell(b[0]+A*.024,b[1]+.009,b[2]+B*.024,.023,.015,.023,0xcf982e,11);
   meshBlade((t,u,v)=>{
    const d=.029+length*t,j=.055*sqrt(sin(PI*t))*u;
    return [b[0]+A*d-j*B,b[1]+.03+.094*t+.03*sin(6*t)+.019*t*sin(36*t)*u+.003*v,b[2]+B*d+j*A];
   },tone,31,10);
  }
 }else if(wake){
  const P=t=>[.052*sin(7*t),t,.089*t*t];
  h.tube(Array.from({length:24},(_,i)=>P(i/23)),.013,0x929525,10,54,.14);
  for(const s of S){
   meshBlade((t,u,v)=>{
    const r=.193*sqrt(sin(PI*t))*(.27+.73*(.5+.5*cos(64*t+1.1*s))**.45);
    const k=(u+1)*.5,[x,y,z]=P(.197+.799*t);
    return [x+s*r*k,y+.051*k*(1-t),z+.004*v+.041*sin(41*t+6*k)*k];
   },tone,115,18);
   meshBlade((t,u,v)=>[.052*sin(7*(.062+t*.14))+s*.049*(1+u),.062+t*.14+.011*sin(t*49)*(1+u),.034*cos(49*t)*(1+u)+.003*v],tone,62,10);
  }
 }else if(lettuce){
  for(let i=0;i<6;i++){
   const a=i*2.4,A=cos(a),B=sin(a);
   meshBlade((t,u,v)=>{
    const d=t*(.179+.133*cos(i))+.052*sin(23*t+9*u)*t+.004*v;
    const j=.262*(sin(PI*t)**.49)*u;
    return [d*A-j*B,.018+t*(.511+.071*sin(i))+.069*t*sin(9*u+5*t),d*B+j*A];
   },(x,y,z,o,t)=>mix(base,high,.33+.38*t+.1*sin(54*x+15*z)),37,42);
  }
 }else{
  const count=spoon?4:3;
  const node=i=>[(i/(count-1)-.5)*(spoon?.713:.42),.011,.064*sin(7.9*i)];
  for(let i=0;i<count;i++){
   const [x,y,z]=node(i);
   if(i)band(h,node(i-1),node(i),.017,0x99a954);
   if(spoon){
    for(const s of S){
     const P=(t,u,v)=>{
      const a=2.74*i+s*.94,A=cos(a),B=sin(a),r=.051+.132*t,w=u*.075*sqrt(sin(PI*t));
      return [x+A*r-B*w,y+.067+t*.201+.037*sin(PI*t)+v*.003,z+B*r+A*w];
     };
     h.tube([[x,y,z],P(0,0,0),P(.51,0,0),P(1,0,0)],.006,0xadd555,7,19,.25);
     meshBlade(P,(x,y,z,o,t)=>mix(0x258b33,0xb6ef69,.26+.35*t+.23*cos(51*t-2*abs(cos(o)))),34,24);
    }
   }else{
    if(pos)for(let k=0;k<(low()?5:32);k++)h.tube([[x,.008,z],[x+.029*sin(k*3.6),.059,z+.036*cos(k*3.6)],[x+.062*sin(k*3.6),.094+.049*sin(k),z+.082*cos(k*3.6)]],.007,0x987145,6,5,.2);
    for(let j=0;j<(turtle?5:8);j++){
     const a=2.4*j+1.8*i,A=cos(a),B=sin(a);
     const L=(.77+.186*sin(8*j-11*i))*(turtle?.68:1);
     meshBlade((t,u,v)=>{
      const d=(.204+.088*sin(73*j))*t*t+.035*sin(7*t)*t+.002*v;
      const w=(turtle?.027:pos?.018:.011)*u*min(1,6*sqrt(1-t*t)),ang=t*1.33+i*.56;
      return [x+d*A-w*sin(a+ang),y+L*t-.019*t**4,z+d*B+w*cos(a+ang)];
     },(x,y,z,o,t)=>mix(base,pos?0xa3a746:high,.17+.38*t+.13*sin(18*o)+.11*sin(7*j+.7*i)+.11*cos(91*x)),29,14);
    }
   }
  }
 }
 return flex(soft(h,g,true),0,(x,y,z)=>[(spoon?.09:.055)*max(0,y-.029),5*y+4*z+2*x],kelp?.82:1.25);
}
});
