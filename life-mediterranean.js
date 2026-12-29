// Regional comparisons. Model conventions and source notes in LIFE-MEDITERRANEAN.md.
(window.PukaLifePacks??=[]).push(({add,Skin,mix,flex,low,tau})=>{
const {sin,cos,abs,sqrt,PI,max,min}=Math;
const rows=[
["CommonOct","Octopus vulgaris","","Common octopus",16,14,4,84,"2れつの きゅうばん","うでの うらの きゅうばんが 2れつ。うでの つけねを つなぐ まくも 見てね。","Two rows of suckers","Look for the web between the arms and two rows of suckers beneath each arm.","https://doris.ffessm.fr/Especes/Octopus-vulgaris-Poulpe-commun-847"],
["SpottedOct","Pinnoctopus macropus","","Atlantic white-spotted octopus",13,14,4,85,"白い点と 長いうで","赤い体に 白い点が ちらばっているよ。前のほうの うでが とくに 長いね。","White dots and long arms","Look for white spots on red skin. Follow the extra long front arms to their tips.","https://doris.ffessm.fr/Especes/Pinnoctopus-macropus-Poulpe-tachete-848"],
["Musky","Eledone moschata","","Musky octopus",11,72,35,120,"なめらかな体","ちゃいろの まだらの下は なめらかだよ。うでの きゅうばんは 1れつ。","A smooth mantle","Find dark blotches on a smooth mantle and a single row of suckers under each arm.","https://doris.ffessm.fr/Especes/Eledone-moschata-Eledone-musquee-849"],
["Curled","Eledone cirrhosa","","Curled octopus",14,72,40,150,"つぶつぶと 白いふち","体のよこを ぐるりと まわる 白っぽいふちと、せなかの つぶつぶを 見てね。","A pale raised rim","Trace the pale ridge around the mantle and look for small bumps along the back.","https://doris.ffessm.fr/Especes/Eledone-cirrhosa-Poulpe-blanc-1804"],
["Cuttle","Sepia officinalis","ヨーロッパコウイカ","Common cuttlefish",19,52,6,130,"ひらひらの ひれ","はばの ひろい体を ぐるっと つつむ ひれが、なみのように うごくよ。","Rippling skirt","Watch the narrow ribbon of fin ripple along both edges of this broad body.","https://doris.ffessm.fr/Especes/Sepia-officinalis-Seiche-230"],
["Pink","Rhombosepion orbignyanum","","Pink cuttlefish",9,52,30,145,"とがった うしろ","ピンクの ほそい体の うしろを 見てね。小さな とんがりが あるよ。","A pointed tip","Look along the narrow pink mantle to the little point at the back.","https://www.marlin.ac.uk/species/detail/1100"],
["European","Loligo vulgaris","ヨーロッパヤリイカ","European squid",22,82,8,165,"長い ひし形","上から見ると、ひれが 大きな ひし形に なるね。体の まんなかより 前まで あるよ。","Long diamond fins","Look down on the two fins. Together they make a long diamond reaching past the middle of the mantle.","https://doris.ffessm.fr/Especes/Loligo-vulgaris-Encornet-europeen-5486"],
["Shortfin","Illex coindetii","ヨーロッパマツイカ","Southern shortfin squid",23,82,60,185,"みじかい ひれ","赤みのある ほそ長い体。うしろの みじかいひれが ハートの形に 見えるかな。","Short heart-shaped fins","Look at the short fins at the narrow end of the red mantle. Do they look like a heart?","https://doris.ffessm.fr/Especes/Illex-coindetii-Calmar-rouge-5414"],
["Spiny","Palinurus elephas","ヨーロッパイセエビ","Common spiny lobster",32,28,12,90,"体より 長いひげ","目の前に のびる 2本の ひげを 見てね。体よりも 長いよ。","Sweeping antennae","Follow the two long feelers. Each stretches beyond the length of the body.","https://doris.ffessm.fr/Especes/Palinurus-elephas-Langouste-rouge-1193"],
["Slipper","Scyllarides latus","","Mediterranean locust lobster",31,28,8,84,"うちわのような ひげ","頭の前の ひらたい いたも、ひげの なかまだよ。よこから 体の うすさも 見てね。","Flat paddle antennae","The two flat paddles in front are antennae too. Turn to see the flattened body.","https://doris.ffessm.fr/Especes/Scyllarides-latus-Grande-cigale-de-mer-467"],
["Prawn","Palaemon serratus","","Common prawn",8,12,3,35,"すけて 見える体","すきとおった体の よこに ちゃいろいしま。目のあいだから 上に そる つのが あるよ。","A curved rostrum","Find the bands on the clear body and the curved point between the eyes.","https://doris.ffessm.fr/Especes/Palaemon-serratus-Grande-crevette-rose-159"],
["Monaco","Lysmata seticaudata","","Monaco shrimp",4,12,5,41,"赤と白の線","赤と白の線が 頭から しっぽまで つづくよ。長いひげも 赤いね。","Lengthwise stripes","Trace the red and white bands from head to tail and look for the red antennae.","https://doris.ffessm.fr/Especes/Lysmata-seticaudata-Crevette-nettoyeuse-rouge-816"]
];
for(const [n,[code,latin,name,en,cm,depth,minD,maxD,jaHint,jaText,enHint,enText,url]] of rows.entries()){
 const sizeNote=n<8?[' 大きさは どうの 長さだよ。',' Size means mantle length.']:[' 大きさに ひげは ふくまないよ。',' Size excludes the antennae.'];
 add({id:'med'+code,compareWith:'med'+rows[n^1][0],latin,ja:name||latin,en,cat:['タコ','イカ','エビ'][n>>2],
   sites:'med',min:minD,max:maxD,depth,size:cm/100,bed:n<4||n>=8,marks:[jaHint,enHint],
   jaText:jaText+sizeNote[0],enText:enText+sizeNote[1],url,build:g=>model(g,n)});
}
function model(g,n){
 const shell=new Skin(),limbs=new Skin(),lite=low(),dark=0x162334,cream=0xffebcc,white=0xfff8ef;
 const ell=(m,x,y,z,a,b,c,p,k=16)=>m.ell(x,y,z,a,b,c,p,k);
 const tube=(m,pts,r,p,tip=.18,steps=12,k=8)=>m.tube(pts,r,p,k,steps,tip);
 const mesh=(m,opacity=1)=>m.mesh(g,{side:THREE.DoubleSide,shininess:25,transparent:opacity<1,opacity,depthWrite:opacity===1});
 const eye=(x,y,z,r,tint)=>{
   for(const s of [-1,1]){
    ell(shell,x,y,z*s,r,r,r*.79,tint,22);
    ell(shell,x+r*.16,y,z*s*1.01+s*r*.43,r*.78,r*(n<6?.25:.75),r*.5,dark);
    ell(shell,x+r*.42,y+r*.18,s*(abs(z)+r*.87),r*.14,r*.14,r*.12,white,8);
   }
 };
 const mottle=(x,y,z)=>.47+.29*cos(65*z-28*x+.7*cos(y*45))*sin(48*y+62*x)+.11*sin(91*y+139*z);
 if(n<4){
  const dotted=n===1,rough=n===3,single=n>1;
  const main=[0x925437,0xb23526,0xc09763,0xc2603b][n];
  const mantle=(x,y,z)=>{
    const a=mottle(x,y,z);
    if(dotted)return a>.748?white:mix(main,0xff8766,a*.44);
    if(n===2)return a>.649?0x664435:mix(main,0xe4c79d,a*.69);
    return mix(main,n===0?0xe8b171:0xffaf79,a);
  };
  const R=[.139,.093,.157,.146][n],height=R*1.67;
  ell(shell,-.078,height,0,R*1.14,R,R*.94,mantle,58);
  ell(shell,.033,height*.71,0,R*.8,R*.79,R*.84,mantle,43);
  eye(.082,height*.95,R*.7,.033,0xffb950);
  if(rough){
    const ridge=Array.from({length:23},(_,i)=>{let t=.09+(tau-.18)*i/22;return [-.078+R*1.14*cos(t),height-.016,R*.94*sin(t)]});
    tube(shell,ridge,.011,cream,.89,54);
    for(let j=0;j<(lite?15:69);j++){
      const k=sqrt((j+.45)/69)*.963,t=j*2.4;
      ell(shell,-.078+1.14*R*k*cos(t),height+R*sqrt(1-k*k),R*.94*k*sin(t),.008,.008,.008,0xf79b68,8);
    }
  }
  // Web, arms and suckers move in the same local space.
  limbs.patch(lite?24:64,lite?4:11,(u,a)=>{
    const root=(.11+(single?.115:.063)*(.68+.32*cos(8*a+PI)))*u;
    return [.023+root*cos(a),.039+height*.41*(1-u),root*sin(a)];
  },mantle);
  for(let j=0;j<8;j++){
    const th=(j+.5)*PI*.25;
    const length=(dotted?.487+.112*cos(th):single?.354:.437)+.031*sin(2.7*j),w=dotted?.029:single?.05:.044;
    const curve=t=>{
      const a=th+.156*sin(6*t+.7*j)+(.24+.21*(j%2))*t**3;
      const r=.062+(length-.062)*t;
      return [.026+r*cos(a),.021+(w+.028)*(1-t)**2+(.059+.052*cos(2.4*j))*t**4,r*sin(a)];
    };
    const path=Array.from({length:13},(_,i)=>curve(i/12));
    tube(limbs,path,w,(x,y,z,a,t)=>dotted&&cos(46*t+1.3*j)+.65*cos(3*a+9*t)>.93?white:mantle(x,y,z),.085,26,14);
    if(n===2)tube(limbs,path.map(([x,y,z],i)=>[x,y+w*(1-.91*(i/12)**2),z]),.004,0x81c4da,.12,16,5);
    if(!lite)for(let i=0;i<11;i++){
      const t=.25+i*.063,[x,y,z]=curve(t),r=w*(1-.915*t*t);
      for(const k of single?[0]:[-1,1]){
        const d=k*r*.42,rad=r*(single?.42:.32);
        ell(limbs,x-d*sin(th),y-.83*r,z+d*cos(th),rad,rad*.62,rad,cream,9);
      }
    }
  }
  const pulse=mesh(shell),arms=mesh(limbs);
  const curl=flex(arms,1,(x,y,z)=>[max(0,Math.hypot(x,z)-.164)*(dotted?.122:.087),14*x+7*z],1.73+n*.21);
  const spread=flex(arms,2,(x,y,z)=>[max(0,Math.hypot(x,z)-.17)*.113,17*z-4*x],1.24+n*.22);
  return t=>{pulse.scale.y=1+.024*sin(2.25*t);curl(t);spread(t)};
 }
 if(n<8){
  const cut=n<6,pink=n===5,short=n===7;
  const H=[.098,.073,.067,.059][n-4],W=[.142,.096,.064,.058][n-4];
  const base=[0x895c47,0xf6846a,0xc98770,0xbd3a3e][n-4];
  const tone=(x,y,z)=>{
    if(y<-.012)return mix(cream,base,.2);
    if(n===4)return mix(0x744436,cream,.42+.39*sin(x*106+sin(56*z)*1.42)+.14*cos(83*z));
    const darkSpot=cos(151*x+cos(y*82))*cos(167*z+y*118)>.78;
    return darkSpot?(short?0x772442:0xbb5d54):mix(base,cream,mottle(x,y,z)*(pink?.39:.66));
  };
  const width=t=>cut?Math.pow(sin(PI*t),pink?.57:.42):min(1,t*2.56)**.81*(1-.51*t**4);
  shell.patch(lite?16:58,lite?19:91,(t,a)=>[-.50+.626*t,H*width(t)*sin(a),W*width(t)*cos(a)],tone);
  if(pink)tube(shell,[[-.44,0,0],[-.546,.002,0]],.021,0xe99581);
  ell(shell,.144,0,0,.102,H*.98,W*.94,tone,36);
  eye(.181,.011,W*.8,cut?.039:.044,0xdda950);
  for(const s of [-1,1]){
   const range=cut?(pink?.944:.986):short?.368:.667;
   limbs.patch(lite?8:16,lite?17:62,(u,a)=>{
     const t=.004+range*u,x=-.5+.626*t;
     const span=cut?.053*sin(PI*u)**.59:short?.139*sin(PI*u)**.81*(.64+.84*u):.151*(1-abs(2*u-1))**.94;
     return [x,.006*sin(a)*sin(PI*u),s*(W*width(t)*.88+span*.5+(.5*span+.016*sin(PI*u))*cos(a))];
   },(x,y,z,a,u)=>cos(a)>.7?cream:mix(base,cream,.36+.22*sin(u*93)));
   const x=cut?.427:.595;
   tube(limbs,[[.176,0,.014*s],[.279,-.024,.026*s],[x-.061,-.031,.05*s],[x,-.037,.079*s]],.008,base,.63,16);
   ell(limbs,x,-.037,s*.079,.044,.012,.015,base,14);
  }
  for(let j=0;j<8;j++){
    const a=tau*j/8;
    tube(limbs,[[.155,.036*sin(a),.05*cos(a)],[.24,.041*sin(a),.052*cos(a)],
     [.325,.029*sin(a),.035*cos(a)],[cut?.37+.047*cos(a):.446+.02*sin(a),.043*sin(a)+.01*cos(a),.036*cos(a)]],.016,tone,.11,15);
  }
  const body=mesh(shell),fins=mesh(limbs);
  const wave=flex(fins,1,(x,y,z)=>x>.191?[.066*(x-.19),13*x+17*z]:[max(0,abs(z)-W*.66)*(cut?.31:.154),x*(cut?32:8)],cut?4.8:5.9);
  return t=>{wave(t);body.scale.z=1+.017*sin(t*3);g.rotation.z=.034*sin(t*(short?2.14:1.57))};
 }
 const flat=n===9,thorn=n===8,prong=n===10;
 const W=flat?.182:thorn?.109:.062,H=flat?.067:thorn?.113:.074,Y=flat?.126:thorn?.19:.154;
 const main=[0x973a2c,0xb77057,0xc7edf0,0xcb382d][n-8];
 const colour=(x,y,z)=>{
  if(prong)return cos(88*x+12*y)>.77?0x97492f:mottle(x,y,z)>.779?0xffd75c:main;
  if(n===11)return cos(y*125+12*x)>-.08?main:0xffdccd;
  return mix(main,0xe9b68a,mottle(x,y,z)*.59);
 };
 const path=u=>[-.087-.293*u,Y+(n>=10?.075:.017)*sin(PI*u)-.053*u*u,0];
 ell(shell,.061,Y,0,.206,H,W,colour,49);
 for(let j=0;j<6;j++){
  const t=j/5,p=path(t),r=1-t*.43;
  ell(shell,...p,.08,H*r,W*r,colour,26);
  if(flat&&j===0)for(const k of [-1,1]){
    const x=p[0],z=k*.053;
    ell(shell,x,p[1]+H*.96,z,.033,.008,.033,cream);
    ell(shell,x,p[1]+H*1.01,z,.021,.008,.021,0x922f2c);
  }
  if(thorn)for(const k of [-1,1])ell(shell,p[0],p[1]+H*r*.737,k*.69*W*r,.016,.013,.013,0xffde84);
 }
 const joint=path(1);
 for(let j=-2;j<=2;j++){
   const e=[-.511+.014*j*j,joint[1]-.023, W*.74*j];
   tube(limbs,[joint,[e[0]+.077,e[1]+.004,e[2]*.63],e],W*.235,colour,.71,9,10);
 }
 if(prong||n===11){
   const pts=[[.17,Y+.033,0],[.247,Y+.056,0],[.31,Y+.049,0],[prong?.42:.33,Y+(prong?.093:.052),0]];
   tube(shell,pts,.017,main,.04);
   if(prong)for(let j=0;j<6;j++)tube(shell,[[.244+j*.017,Y+.05,0],[.238+j*.017,Y+.072,0]],.005,0x9c6347);
 }
 for(const s of [-1,1]){
   const p=[.223,Y+H*.48,s*W*.57];
   ell(limbs,...p,.024,.024,.024,dark);
   ell(limbs,p[0]+.009,p[1]+.014,p[2]+.017*s,.006,.006,.006,white,9);
   if(flat){
     ell(shell,.288,Y-.011,W*.54*s,.138,.026,.095,colour,36);
     for(let j=0;j<9;j++){
       const a=j*PI/10-1.2;
       tube(shell,[[.291+.126*cos(a),Y-.01,s*W*(.54+.43*sin(a))],[.298+.143*cos(a),Y-.008,s*W*(.54+.547*sin(a))]],.008,main);
     }
   }else{
     const len=thorn?1.026:n===11?.71:.536;
     const shade=thorn?0xad4332:prong?0x996242:0xe2362c;
     tube(limbs,[[.163,Y+.029,s*W*.42],[.31,Y+.065,s*.114],[.22+len*.47,Y+.173,s*.228],[.22+len*.84,Y+.244,s*.411]],thorn?.021:.006,shade,.056,29,10);
     tube(limbs,[[.235,Y+.023,.021*s],[.333,Y+.024,.046*s],[.49,Y+.064,.056*s]],.005,shade,.13);
   }
   if(thorn){
    for(let j=0;j<8;j++){
      const x=.19-j*.026;
      tube(shell,[[x,Y+.074,W*.52*s],[x+.028,Y+.134*(1-j*.034),W*.69*s]],.013,cream);
    }
    tube(shell,[[.148,Y+.067,.07*s],[.203,Y+.114,.071*s],[.237,Y+.15,.064*s]],.024,main,.075);
   }
   for(let j=0;j<5;j++){
     const root=.186-j*.064,z=W+.039;
     const t=2.3-j;
     const knee=[root+t*.061,Y+.03,s*z*1.34],arch=[root+t*.08,.067,s*z*1.79],toe=[root+t*.091,.011,s*z*1.89];
     const r=n>=10?.008:.014;
     tube(limbs,[[root,Y-.043,s*W*.52],knee],r,main,.86,5);
     ell(limbs,...knee,r,r,r,cream,9);
     tube(limbs,[knee,arch,toe],r*.86,(x,y)=>abs(sin(y*78))>.87?cream:main,.15);
   }
 }
 mesh(shell,prong?.72:1);const appendages=mesh(limbs);
 const step=flex(appendages,1,(x,y,z)=>y<Y-.046?[.012*min(1,abs(z)*5),14*x+5*z]:[.04*max(0,x-.25),x*4+z*7],1.76+.31*(n-8));
 const sweep=flex(appendages,2,(x,y,z)=>[max(0,x-.256)**2*.16,4*x+2*z],1.88);
 return t=>{step(t);sweep(t)};
}
});
