// Adult field marks for the Atlantic and Mediterranean. See LIFE-ATLANTIC-MED.md.
window.detailWest=({list,builders,Skin,wing,dorsal,flex,mix,tau,low})=>{
 const keys=[
  ["Sparus aurata","目と 目の あいだは 金色。えらの 上に くろい もようが あるよ。","A gold bar connects the eyes. Look for black high on the gill cover.","https://doris.ffessm.fr/Especes/Sparus-aurata-Dorade-daurade-royale-465"],
  ["Diplodus vulgaris","あたまの すぐ あとと おびれの つけね。ふとい くろおびが ２本だよ。","Two broad black bands, one behind the head and one at the tail.","https://doris.ffessm.fr/Especes/Diplodus-vulgaris-Sar-a-tete-noire-161"],
  ["Diplodus annularis","おびれの つけねに くろい わっか。おなかの ひれは きいろだよ。","A black ring around the tail base goes with bright yellow pelvic fins.","https://doris.ffessm.fr/Especes/Diplodus-annularis-Sparaillon-487"],
  ["Diplodus sargus","わきに たてじま。しっぽの 上に くろい もよう、おびれの はしも くろいよ。","Look for bars, a black saddle above the tail base and a dark tail edge.","https://doris.ffessm.fr/Especes/Diplodus-sargus-Sar-commun-de-Mediterranee-463"],
  ["Spondyliosoma cantharus","ぎんいろの からだに あおい よこじま。ながい せびれは ひとつだよ。","Follow the broken blue lines along the sides and the single long dorsal fin.","https://doris.ffessm.fr/Especes/Spondyliosoma-cantharus-Dorade-grise-742"],
  ["Dentex dentex","おでこが まっすぐで くちびるが あついよ。せなかは あおや ピンクに ひかるよ。","A steep straight forehead meets thick lips. Look for a blue and pink sheen.","https://doris.ffessm.fr/Especes/Dentex-dentex-Dente-commun-denti-258"],
  ["Mullus surmuletus","あごの ひげで すなを なでるよ。まえの せびれに しまが あるね。","Two chin barbels feel the sand. The first dorsal fin has stripes.","https://doris.ffessm.fr/Especes/Mullus-surmuletus-Rouget-barbet-de-roche-500"],
  ["Mullus barbatus","おでこが きゅうに まがるよ。しろい ひげが ２本。まえの せびれは すきとおるよ。","The forehead drops steeply. Look for white chin barbels and a clear first dorsal fin.","https://doris.ffessm.fr/Especes/Mullus-barbatus-Rouget-de-vase-579"],
  ["Serranus scriba","ほっぺに もじの ような もよう。おなかの あおい ところも さがしてね。","Find the scribbles on the cheeks and a blue patch low on the side.","https://doris.ffessm.fr/Especes/Serranus-scriba-Serran-ecriture-144"],
  ["Serranus cabrilla","ほっぺには ななめの しま。からだの まんなかより すこし 下に しろい すじが あるよ。","Look for sloping cheek bands and a pale stripe just below the middle.","https://doris.ffessm.fr/Especes/Serranus-cabrilla-Serran-chevre-146"],
  ["Chaetodon capistratus","おびれの そばに 目の ような 大きな まる。からだを かたむけて およげるよ。","A big false eye sits near the tail. This fish can swim sideways.","https://www.floridamuseum.ufl.edu/discover-fish/species-profiles/foureye-butterflyfish/"],
  ["Chaetodon ocellatus","きいろの せびれの うしろに ちいさな くろい てん。目には くろい おびが あるよ。","A small black dot sits high on the yellow dorsal fin. A dark bar crosses the eye.","https://doris.ffessm.fr/Especes/Chaetodon-ocellatus-Poisson-papillon-ocelle-2826"],
  ["Holacanthus tricolor","かおと しっぽは きいろ、くちは くろ。せびれの はしを よく みてね。","Yellow face and tail, black lips. Look for an orange rim on the fins.","https://www.floridamuseum.ufl.edu/discover-fish/species-profiles/rock-beauty/"],
  ["Pomacanthus paru","くろい うろこの はしは 金色。くちびるは しろっぽいよ。","Golden edges trace the dark scales. The lips are pale.","https://www.floridamuseum.ufl.edu/discover-fish/species-profiles/french-angelfish/"],
  ["Holacanthus ciliaris","おでこに あおい ふちの かんむり。せびれと おしりの ひれが ながく のびるよ。","Find the blue-edged crown and the long trailing dorsal and anal fins.","https://www.floridamuseum.ufl.edu/discover-fish/species-profiles/queen-angelfish/"],
  ["Pomacanthus arcuatus","まるい からだ。しっぽの はしには しろい せんが あるよ。","Look for a round outline and a fine white rim on the tail.","https://doris.ffessm.fr/Especes/Pomacanthus-arcuatus-Ange-gris-1828"],
  ["Ocyurus chrysurus","きいろい すじが しっぽへ ひろがるよ。おびれは ふかい Ｖの かたち。","A yellow stripe widens into a deeply forked yellow tail.","https://www.floridamuseum.ufl.edu/discover-fish/species-profiles/yellowtail-snapper/"],
  ["Lutjanus apodus","きいろの ひれと、くちから 目を とおる くろい すじを さがそう。","Look for yellow fins and a dark stripe from the snout through the eye.","https://doris.ffessm.fr/Especes/Lutjanus-apodus-Vivaneau-dents-de-chien-2618"],
  ["Haemulon flavolineatum","きいろい しまは せなかで よこむき、おなかで ななめに なるよ。","The yellow lines run straight along the back but slant below.","https://doris.ffessm.fr/Especes/Haemulon-flavolineatum-Gorette-jaune-2619"],
  ["Haemulon sciurus","きんいろに あおい しま。目の 下で あおい せんが カーブするよ。","Blue stripes cross a golden body. A blue line curves under the eye.","https://doris.ffessm.fr/Especes/Haemulon-sciurus-Gorette-bleue-2517"],
  ["Gramma loreto","むらさきから きいろに かわるよ。いわの 下で さかさに およぐ ことも あるよ。","Purple fades into yellow. It can swim upside down beneath ledges.","https://doris.ffessm.fr/Especes/Gramma-loreto-Gramma-royal-1213"]
 ];
 // Body half-depth, half-width, eye height, jaw drop, peduncle x, fork, upper fin height, filament reach, mouth length.
 const shapes=[
 [.188,.078,.067,.032,-.294,.105,.063,0,.065],
 [.201,.069,.080,.018,-.318,.079,.051,0,.053],
 [.182,.062,.063,.025,-.307,.095,.064,0,.044],
 [.207,.074,.073,.030,-.312,.066,.055,0,.059],
 [.196,.074,.084,.023,-.282,.097,.066,0,.043],
 [.167,.087,.056,.045,-.292,.085,.076,0,.117],
 [.122,.062,.050,.061,-.291,.114,.101,0,.049],
 [.134,.066,.047,.067,-.313,.099,.091,0,.047],
 [.146,.072,.053,.018,-.369,.002,.062,0,.138],
 [.122,.068,.042,.012,-.354,.015,.057,0,.141],
 [.243,.058,.067,.023,-.347,-.026,.059,0,.036],
 [.227,.062,.061,.035,-.357,-.021,.083,0,.034],
 [.242,.074,.085,.026,-.316,-.028,.051,.092,.049],
 [.261,.084,.098,.028,-.355,-.038,.071,.202,.053],
 [.237,.072,.078,.025,-.307,-.014,.079,.254,.042],
 [.269,.078,.087,.024,-.346,-.034,.060,.156,.057],
 [.126,.055,.048,.014,-.243,.147,.069,0,.062],
 [.171,.080,.058,.029,-.314,.055,.075,0,.121],
 [.156,.069,.059,.038,-.292,.103,.090,0,.070],
 [.172,.074,.068,.025,-.317,.077,.085,0,.078],
 [.126,.054,.051,-.006,-.34,-.016,.057,0,.115]
 ];
 const black=0x202334,white=0xfff8e7,gold=0xffbc21,yellow=0xffda29,blue=0x1777dd;
 const {abs,sin,cos,hypot,PI,pow,max,min}=Math;
 for(const [i,[latin,ja,en,url]] of keys.entries()){
  const entry=list.find(f=>f.latin===latin&&!f.sample);
  if(!entry)continue;
  entry.note=[ja,en];entry.url=url;
  builders.set(entry.id,g=>{
   const [r,w,eye,drop,b,fork,crest,tip,jaw]=shapes[i],h=new Skin(),far=low();
   const angel=i>=12&&i<=15,disk=angel||i===10||i===11,mullet=i===6||i===7;
   const ex=disk?.329:i===7?.365:i===5?.335:.347;
   const back=[0x687975,0x65767e,0x938569,0x817d72,0x465c79,0x5277a0,0xa95042,0xbb5943,0x925835,0x813626,0xbba97a,0xbdbeb2,black,black,blue,0x434455,0x597591,0x875038,0xaa8860,0xa47b30,0x541999][i];
   const side=[0xc9c7aa,0xd1d7d0,0xead697,0xdacbbc,0xa8bfca,0xd7958c,0xfb9877,0xffb197,0xf2ad63,0xd79265,0xede4cf,white,black,black,0x2da99e,0x958a81,0xabcbd3,0xe7b484,0xfff8cb,gold,0x9925dc][i];
   const fin=[0x677a83,0x83796b,0xac996a,0x626e76,0x54657d,0xa76c72,0xdc7054,0xe4927a,0xf1934f,0xce7350,gold,yellow,black,black,blue,0x696070,yellow,yellow,yellow,gold,0x8725c6][i];
   const dist=x=>abs(x-Math.round(x)),spot=(x,y)=>hypot(dist(x+(Math.floor(y)%2)*.5),dist(y));
   const stripe=(v,l)=>dist(v)<l;
   function coat(x,y,z){
    const v=y/r, ax=x-ex, chin=y+drop;
    let c=mix(mix(side,back,(v-.21)*1.32),white,(-v-.16)*.99);
    switch(i){
     case 0: if(x>.33&&v>.38&&v<.69)return gold;if(hypot((x-.219)*1.6,y-.08)<.052)return black;break;
     case 1: if(abs(x-.232+.049*v)<.048||abs(x-b-.055)<.052)return black;if(x<.19&&stripe(v*5,.12))return 0xb19645;break;
     case 2: if(abs(x-b-.029)<.034)return black;break;
     case 3: if((x<b+.08&&v>-.07)||(x<.22&&stripe((x+.023*v)*11,.17)))return mix(c,black,x<b+.08?.99:.62);break;
     case 4: if(x<.25&&stripe(v*5+.24*x,.14)&&!stripe(x*12,.1))return 0x45769c;
      if(stripe(x*8,.15))return mix(c,back,.34+v*.22);break;
     case 5: if(x>.19&&y>-.025&&y<.042)return mix(c,0xe8c882,.6);break;
     case 6: if(abs(y-.017)<.012)return 0x8f4034;if(v<.0&&stripe(v*4,.16))return gold;break;
     case 7: if(v>.1&&stripe(v*3,.24))return mix(c,0xe46354,.52);break;
     case 8: if(hypot(x+.09,1.65*(y+.05))<.096)return 0x7e9ef9;
      if(x>.233&&stripe(v*5+.45*sin(x*93+v*3),.16))return 0x772b32;
      if(x<.237&&stripe(10*x+.11*sin(6*v),.24))return mix(c,0x491e35,.8);break;
     case 9: if(x>.202&&stripe((x+y*.78)*18,.19))return 0x98362a;
      if(abs(v+.26)<.094)return white;if(stripe(x*11,.23))return mix(c,0x831d37,.49);break;
     case 10: if(hypot(x+.203,y-.073)<.081)return hypot(x+.203,y-.073)<.062?black:white;
      if(x<.234&&stripe((x+abs(y)*.92)*14,.147))return 0x6a5a48;
      if(abs(ax+.024*(v-.27))<.034)return black;break;
     case 11: if(abs(ax+.018*(v-.27))<.032)return black;break;
     case 12: return x>.125+.125*cos(PI*v/1.5)?yellow:0x18192a;
     case 13: if(x<.207&&stripe(20*x+.24*cos(y*98),.14))return 0xf1b640;
      return mix(0x1e2132,0x564a47,.46-.42*v);
     case 14: {const d=hypot(1.3*(x-.222),y-.18);
      if(d<.055)return d<.038?black:0x40eaff;
      if(x>.222)return mix(gold,0x129cd9,abs(v-.3)*1.5);
      return mix(0x108ccd,0x91c776,.66+.20*cos(107*x+.91*cos(y*134)));}
     case 15: if(x<.21&&spot(27*x,27*y)<.27)return 0x4b4550;return mix(back,0xc3b3a9,.56-.46*v);
     case 16: if(abs(y-.026)<.018+.046*max(0,-x)||(v>.35&&spot(x*15,v*4)<.17))return yellow;break;
     case 17: if(x>.175&&abs(y-eye+ax*.38)<.018)return 0x623629;
      if(x<.208&&stripe(x*12,.086))return mix(c,white,.74);break;
     case 18: if(stripe(19*(y+(v<0?.71*x:0)),.235))return gold;break;
     case 19: if(x<.218&&stripe(y*25,.19))return 0x378ce2;
      if(x>.22&&abs(y-eye+.07-4*ax*ax)<.009)return blue;break;
     case 20: if(x>.2&&abs(y-eye+ax*.72)<.016)return black;return mix(yellow,side,9*x+.67+.085*cos(y*264));
    }
    return mix(c,white,.037*(1+cos(x*171+.74*cos(y*217))));
   }
   // Transverse rings. The snout tapers separately from the cheeks.
   const cheek=disk?.275:i===7?.30:.258;
   h.loft([[b-.027,.031,.015],[b,.047,.021],[b*.68,r*(disk?.69:.61),.59*w],[b*.27,r*.906,w*.84],[.078,r,w],[.19,.96*r,w],[cheek,.86*r,.94*w],
    [.353,(i===7?.72:disk?.57:i===5?.68:.66)*r,.808*w,.009],[.419,(disk?.255:i===7?.49:i===6?.311:.378)*r,.53*w,-drop*.48],
    [.47,disk?.021:.032,.32*w,-drop],[.489,.014,.185*w,-drop],[.496,.001,.001,-drop]],coat,0,104,14);
   const edge=i===12?0xff782b:i===13||i===19?gold:i===15?white:i===14?0x46e4ff:i===3?black:mix(fin,white,.23);
   function sail(a,e,top,baseY,peak,sweep,col,style){
    const sign=top?1:-1,parts=far?13:48;
    function xyz(u,frac,o){
     const f=Math.max(0,sin(u*PI)),y0=baseY*(.61+.37*f);
     const span=peak*pow(f,.49)*(style==='spiny'?.95-.055*cos(u*PI*24):1);
     const end=span+y0;
     return [a+(e-a)*u-sweep*frac*pow(f,1.4),sign*(y0+frac*(end-y0)),.007*o*(1.14-frac)*(.36+.64*f)];
    }
    // Curved fins taper to the tips. Thin raised rays follow the fin sweep.
    h.patch(far?10:34,parts,(u,o)=>xyz(u,(1+sin(o))/2,cos(o)),(x,y,z,o,u)=>{
     const f=(1+sin(o))/2;
     if(style==='spot'&&hypot((x+.234)*1.25,y-.212)<.03)return black;
     if(i===20&&top&&x>.097&&x<.156&&y>.122)return black;
     if(style==='stripe')return stripe(y*28,.205)?0x873d24:gold;
     if(i===7&&top&&a>0)return 0xd8d1bd;
     if(f>.86)return edge;
     if((i===8||i===9)&&spot(x*41,y*41)<.19)return 0xf7c7f1;
     return mix(col,white,.09+.07*cos(86*u));
    },top);
    if(!far)for(let j=1;j<=9;j++)h.tube([0,.36,.72,.97].map(f=>xyz(j*.1,f,0)),.004,mix(col,white,.36),5,5);
   }
   if(mullet){
    sail(.255,.042,true,.092,crest+.015,.038,fin,i===6?'stripe':'clear');
    sail(-.044,-.231,true,.071,.09,.045,fin);
   }else{
    sail(disk?.267:.215,b+.01,true,r*.78,crest+r*.25,.074,fin,'spiny');
    sail(.019,b-.014,true,r*.61,r*.51+crest*.85,.058+tip, i===19?black:fin,i===11?'spot':'soft');
   }
   sail(disk?.055:-.036,b-.008,false,r*.59,r*.43+crest*.76,.059+tip,i===2?yellow:i===20?yellow:fin);
   const tailH=disk?.121:i===16?.147:i===20?.081:.109+(i%4)*.006;
   const tailCol=i===19?black:i===12||i===14||i===20?yellow:fin;
   function tail(u,v,o){
    const x=-.497+(fork>0?fork*(1-pow(abs(v),1.19)):-fork*v*v);
    return [b+.021+u*(x-b-.021),v*(.043+u*(tailH-.043)),o*.014*(1.1-u*.87)];
   }
   h.patch(far?16:56,far?6:22,(u,o)=>tail(u,sin(o),cos(o)),(x,y,z,o,u)=>u>.91&&i!==12&&i!==20?edge:mix(tailCol,white,.09+.08*cos(38*sin(o))),true);
   const lip=i===0||i===5?.011:disk?.006:.007;
   for(const s of [-1,1]){
    const pelvic=i===2?yellow:i===3?black:i===20?side:fin;
    wing(h,s,[[w*.52,.061,.016,.126,-r*.66],[.075,.051,.012,.081,-r],[.097,.012,.004,.011,-r-.051]],pelvic);
    const pec=i===13||i===14?yellow:i===11?0xd5dfcc:mix(fin,side,.47);
    wing(h,s,[[w*.86,.032,.05,.194,-.008],[w+.022,.058,.045,.11,-.03],[w+.061,.046,.026,.029,-.057],[w+.079,.002,.002,-.052,-.077]],pec);
    const line=(path,radius,color)=>h.tube(path.map(([x,y,z])=>[x,y,s*z]),radius,color);
    line([[.494,-drop,.008],[.463,-drop,.032],[.49-jaw,-drop+.018,w*(jaw>.09?.86:.56)]],.005,black);
    line([[.49,-drop+.007,.004],[.476,-drop+.009,.025],[.455,-drop+.01,.038]],lip,i===13?white:i===12?black:mix(side,back,.49));
    if(mullet)line([[.436,-drop-.012,.009],[.414,-.139,.032],[i===6?.365:.38,i===6?-.215:-.18,.048],[i===6?.306:.334,i===6?-.241:-.195,.052]],.0065,white);
    if(!far){
     line([[.245,r*.46,w*.83],[.215,.007,w],[.233,-.053,w*.92],[.268,-r*.62,w*.65]],.004,mix(black,side,.42));
     for(let j=1;j<6;j++)line([[.18,0,w],[.087,-.012-.01*j,w+.036],[-.024,-.053-.006*j,w+.072]],.002,mix(pec,white,.43));
    }
   }
   h.eyes(ex,eye,w*(disk?.775:.80),disk?.029:i===20?.028:.025,i===13||i===14?gold:0xeec681);
   const mesh=h.mesh(g,{shininess:24,side:THREE.DoubleSide}),rate=3.9+((i*11)%8)*.43;
   const swim=flex(mesh,2,(x,y,z)=>[max(0,.132-x)**2*(disk?.13:.207),x*5],rate);
   const feel=mullet?flex(mesh,0,(x,y,z)=>[x>.295&&y<-.128?(-y-.128)*.31:0,z*34],2.85):null;
   return t=>{
    swim(t);feel?.(t);
    g.rotation.x=i===10?.48*sin(t*.77):i===20?-.67*(1+sin(.57*t)):.057*sin(.9*t);
    g.rotation.z=mullet?-.16-.132*cos(1.75*t):.034*sin(rate*.28*t);
   };
  });
 }
};
