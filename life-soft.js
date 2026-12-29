// Original cephalopods and medusae. See LIFE-SOFT.md for sources and scale.
'use strict';
(window.PukaLifePacks??=[]).push(({add,Skin,flex,mix,tau,low})=>{
const {abs,min,max,sqrt,sin,cos,PI}=Math;
const mba='https://www.montereybayaquarium.org/animals-the-ocean/animals-a-to-z/';
const S=[-1,1],ink=0x09192c,ivory=0xfff4dc;
for(const [id,ja,en,latin,size,min,max,sites,depth,cat,build,jaText,enText,url] of [
 ['flapjack','メンダコの仲間','Flapjack octopus','Opisthoteuthis sp.',.5,280,1100,'monterey',360,'タコ',octopus,
 '耳みたいに見えるのは、泳ぐためのひれだよ。8本のうでの間のまくを、かさのように広げるよ。','The two little ears are fins. A web connects the eight arms and opens like an umbrella.',mba+'flapjack-octopus'],
 ['dayOctopus','ワモンダコ','Day octopus','Octopus cyanea',.8,1,35,'hawaii okinawa maldives seychelles fiji gbr red',10,'タコ',octopus,
 '昼間に活動するタコ。体の色や、皮ふのでこぼこを変えて、岩やサンゴのように見せるよ。','It is active by day. Changing both skin colour and texture helps it blend into rocky reefs.',mba+'day-octopus'],
 ['reefSquid','アオリイカの仲間','Bigfin reef squid','Sepioteuthis lessoniana',.33,1,35,'okinawa hawaii maldives seychelles red gbr fiji',12,'イカ',squid,
 '胴の両側の大きなひれが、前から後ろまで続いているよ。ひれに小さな波をつくって泳ぐよ。','Broad fins run along both sides of the mantle. Watch a wave ripple along each fin.',mba+'bigfin-reef-squid'],
 ['strawberrySquid','ストロベリースクイッド','Strawberry squid','Histioteuthis heteropsis',.13,200,1000,'monterey',300,'イカ',squid,
 '大きな左目は上を、小さな右目は下を見ているよ。赤い体に光を出すつぶが並ぶよ。大きさは胴の長さ。','Its large left eye looks up and the small right eye looks down. Light organs dot its red skin. Size is mantle length.','https://www.mbari.org/animal/strawberry-squid/'],
 ['seaNettle','パシフィックシーネットル','Pacific sea nettle','Chrysaora fuscescens',.45,1,60,'monterey',9,'クラゲ',jelly,
 'かさの下のひらひらが口のまわりのうでだよ。本物はうでが4mほどになることもあるんだ。','The frilly bands are mouth arms. They can be around four metres long. Here they are shortened.',mba+'sea-nettle'],
 ['eggJelly','チチュウカイイボクラゲ','Fried egg jellyfish','Cotylorhiza tuberculata',.4,1,25,'med',5,'クラゲ',jelly,
 '平たいかさの上に、黄身みたいな丸いふくらみ。下には8本のうでがあり、白や紫のつぶが見えるよ。','A yellow dome rises from the flat bell. Look for eight arms below and small white and purple tips.','https://www.aquariumbcn.com/en/especies/fried-egg-jellyfish/'],
 ['phantomJelly','深海の大きなクラゲ','Giant phantom jelly','Stygiomedusa gigantea',1.05,1000,4000,'sea-fall',1450,'クラゲ',jelly,
 '深い海でリボンのような4本のうでをゆらすよ。本物はうでが10mをこえることもあるんだ。','Four long mouth arms drift like ribbons. They can exceed ten metres in life. Here they are shortened.','https://www.mbari.org/animal/giant-phantom-jelly/']
])add({id,ja,en,latin,size,min,max,sites,depth,cat,build,jaText,enText,url,bed:id==='dayOctopus'});
const mesh=(h,g,options)=>h.mesh(g,{side:THREE.DoubleSide,shininess:23,specular:0x27303c,...options});
function octopus(g,id){
 const h=new Skin(),fins=new Skin(),f=id==='flapjack',y=f?.058:.179;
 const paint=(x,y,z)=>f?mix(0xe14b1c,0xffbc5c,.56-y+.081*sin(126*x+53*y)*sin(78*z)):
  mix(0x67332d,0xe99a62,.37+.23*sin(44*x+5*sin(18*z))*cos(32*y)+.22*sin(92*z)*cos(67*x)+.48*max(0,sin(159*x-112*y)*sin(137*z+72*y)));
 h.ell(-.063,y,0,.213,f?.236:.124,f?.213:.141,paint,60);
 h.ell(.084,y-.029,0,.146,.114,.143,paint,36);
 if(f){
  h.patch(low()?32:112,low()?9:28,(t,o)=>{
   const r=.101+.289*t+.048*cos(o*8)*t*t;
   return [r*cos(o),-.033-.139*t+.023*cos(8*o)*t*t,r*sin(o)];
  },paint);
 }else if(!low())for(let j=0;j<51;j++){
   const a=2.4*j,u=.23+j*.021;
   h.ell(-.063+.208*sin(u)*cos(a),y+.122*cos(u),.136*sin(u)*sin(a),.016,.021,.015,paint,9);
 }
 for(const s of S){
  h.ell(.132,y+.037,s*.115,.064,.059,.049,0xe27737,25);
  h.ell(.16,y+.036,s*.139,.048,.043,.041,f?ink:0xfaca59,23);
  if(!f)h.ell(.177,y+.04,s*.167,.036,.012,.017,ink,18);
  h.ell(.187,y+.053,s*.165,.011,.01,.008,ivory,11);
  if(f)fins.tube([[-.079,y+.138,s*.088],[-.126,y+.173,s*.189],[-.164,y+.219,s*.267],[-.12,y+.241,s*.303]],.057,paint,19,19,.13);
 }
 for(let i=0;i<8;i++){
  const a=tau*i/8,A=cos(a),B=sin(a);
  const P=t=>{
   const r=f?.129+.339*t:.13+.271*t+.055*sin(t*PI);
   const d=f?.021*sin(t*7):t*.115*sin(5.5*t+i*.79);
   return [r*A-d*B+.038*(1-t),f?-.047-.142*t-.047*sin(t*PI):.027+.071*(1-t)**4+.052*t**4,B*r+A*d];
  };
  h.tube(Array.from({length:13},(_,j)=>P(j/12)),f?.044:.058,paint,15,29,.084);
  if(!low())for(let j=0;j<14;j++){
   const t=.19+j*.054,[x,y,z]=P(t),r=.014*(1.1-t*t);
   for(const s of (f?[0]:S)){
    h.ell(x-B*s*r,y-r*3.2,z+A*s*r,r,.006,r,f?0xffc979:0xffc199,8);
    if(!f)h.ell(x-B*s*r,y-r*3.2-.004,z+A*s*r,r*.57,.004,r*.57,0x9c4c3e,7);
   }
  }
 }
 const body=mesh(h,g),wave=flex(body,f?1:2,(x,y,z)=>[max(0,sqrt(x*x+z*z)-.204)*.22,9*x+3*z],1.9);
 if(!f)return wave;
 const beat=flex(mesh(fins,g),1,(x,y,z)=>[.49*max(0,abs(z)-.115),4*z],3.4);
 return t=>{beat(t);wave(t)};
}
function squid(g,id){
 const h=new Skin(),fins=new Skin(),b=id==='strawberrySquid',w=b?.176:.125;
 const paint=(x,y,z)=>mix(b?0x97122d:0x56776b,b?0xff523f:0xf7e0aa,
   .44+.27*sin(66*x+2*sin(z*33))*cos(39*y)+.32*sin(x*127+y*66)*cos(z*123-31*x));
 h.ell(-.18,.013,0,.324,w,w,paint,68);
 h.ell(.157,0,0,.11,.104,.114,paint,36);
 for(const s of S){
  const r=b?(s<0?.108:.044):.055,y=b?-.049*s:.021;
  h.ell(.165,y,s*.115,r,r,r,b&&s<0?0xfecd34:0x63dacc,28);
  h.ell(.183,y+(b?-s*.42*r:0),s*(.115+.688*r),r*.66,r*.622,r*.465,ink,24);
  h.ell(.183+.17*r,y+(b?-s*.42*r:0)+.22*r,s*(.115+1.09*r),r*.157,r*.157,r*.107,ivory,10);
  fins.patch(low()?8:18,low()?11:39,(t,o)=>{
   const u=sin(t*PI)**.584,x=-.493+(b?.214:.608)*t;
   return [x,.016+.007*sin(o)+.028*u*sin(11*t),s*u*(.15+.096*cos(o))];
  },(x,y,z,o,t)=>mix(b?0xcc3146:0x259aab,b?0xff8277:0xfbdfa9,.52+.21*cos(19*t)+.24*cos(o)));
  h.tube([[.184,-.059,s*.048],[.343,-.118,s*.082],[.495,-.106,s*.131],[.615,-.036,s*.15]],.013,paint,8,15,.66);
  h.ell(.607,-.042,s*.148,.038,.015,.014,b?0xf67565:0xe9bd75,13);
 }
 if(b)for(let i=0;i<(low()?6:12);i++){
  const a=tau*i/(low()?6:12);
  for(let j=0;j<10;j++){
   const t=.34+.248*j+.072*sin(i),r=w*sin(t);
   h.ell(-.18-.324*cos(t),.013+r*sin(a),r*cos(a),.008,.008,.008,0xffdf9f,8);
  }
 }
 for(let j=0;j<8;j++){
  const a=j*PI*.25,v=.069*cos(a),z=.07*sin(a);
  h.tube([[.181,v,z],[.302,v*.86,z*1.11],[.431,v*.741,z*.928],[.481+.036*sin(j),v+.041*cos(12*j),z*.72]],.022,paint,10,19,.08);
 }
 const wave=flex(mesh(h,g),1,(x,y,z)=>[max(0,x-.245)*.142,17*x+12*z],2.6);
 const flap=flex(mesh(fins,g,{transparent:true,opacity:.86}),1,(x,y,z)=>[.349*max(0,abs(z)-.115),22*x],3.9);
 return t=>{wave(t);flap(t)};
}
function jelly(g,id){
 const dome=new Skin(),arms=new Skin(),egg=id==='eggJelly',phantom=id==='phantomJelly';
 const hue=egg?0xf4b542:phantom?0xa01743:0xe96724;
 const r=egg?.465:phantom?.22:.246,y=egg?.068:.29;
 const cap=(t,a)=>{
  const l=t*PI*.552,w=r*sin(l)*(1+.035*t*t*cos(24*a));
  const h=egg?.095:.193;
  return [cos(a)*w,y+h*cos(l)+.014*cos(24*a)*t**4,w*sin(a)];
 };
 dome.patch(low()?38:126,low()?14:36,cap,(x,y,z,o,t)=>
  mix(hue,egg?0xfff2c5:phantom?0xfa5574:0xffd272,.33+.16*cos(16*o)+.23*sin(30*o)*t+.25*t));
 if(egg)dome.ell(0,.173,0,.218,.162,.214,0xffad22,48);
 for(let j=0;j<16;j++){
  const a=j*tau/16;
  dome.tube(Array.from({length:13},(_,k)=>cap(.077+.92*k/12,a+.062*sin(.54*k))),.004,
   egg?0xffebbf:phantom?0xf08d99:0xd03b17,6,20,.21);
 }
 if(egg){
  for(let i=0;i<8;i++){
   const a=i*tau/8,A=cos(a),B=sin(a);
   arms.tube([[.036*A,.114,.036*B],[A*.104,-.083,B*.104],[A*.202,-.173,B*.202]],.052,0xd4963d,13,13,.495);
   const n=low()?5:23;
   for(let j=0;j<n;j++){
    const u=j/n,d=.136+.136*u,v=.073*sin(19*j),x=A*d-B*v,z=B*d+A*v;
    const q=[x,-.156-.096*sin(PI*u)+.049*cos(42*j),z];
    arms.tube([[A*.11,-.058,B*.11],q],.009,0xeeb77b,6,6,.67);
    const rad=j%4?.019:.028;
    arms.ell(...q,rad,rad,rad,j%4?ivory:0x6549ae,10);
   }
  }
 }else{
  for(let j=0;j<4;j++){
   const a=j*PI*.5+.65,A=cos(a),B=sin(a);
   arms.patch(low()?7:18,low()?26:109,(t,o)=>{
    const u=cos(o),d=.054+.059*t+.028*sin(13*t+4*a)+.009*sin(o),
     k=phantom?13:61,w=(phantom?.072:.052)*u*(1-t**7);
    const x=d*A-w*B,y=.342-(phantom?.931:.781)*t,z=d*B+w*A;
    return [x+.073*t*sin(7*t+a)+.028*u*sin(k*t+a),y+.019*u*cos(k*t+a),z+.041*t*cos(13*t+a)+.022*u*cos(k*t+a)];
   },(x,y,z,o,t)=>mix(phantom?0x9d1544:0xe6602b,phantom?0xe44961:0xffe4b3,
     .294+.273*abs(cos(o))+.253*sin(t*39+o)));
  }
  if(!phantom)for(let i=0;i<(low()?12:24);i++){
   const a=tau*i/(low()?12:24),q=cap(1,a);
   const pts=Array.from({length:18},(_,j)=>{
    const t=j/17;
    return [q[0]+.092*t*sin(9*t+a),q[1]-(.654+.141*sin(7*a))*t,q[2]+.077*t*sin(13*t+2*a)];
   });
   arms.tube(pts,.0045,i%4?0xef822c:0xffd199,6,30,.26);
  }
 }
 const bell=mesh(dome,g,{transparent:true,opacity:egg?.93:phantom?.85:.78,depthWrite:false});
 const trail=flex(mesh(arms,g),0,(x,h,z)=>[.092*max(0,y-h),7*h+4*x+4*z],1.36);
 return t=>{
  const beat=sin((egg?1.9:1.41)*t);
  bell.scale.set(1+.048*beat,1-.061*beat,1+.048*beat);
  bell.position.y=.061*y*beat;
  trail(t);
 };
}
});
