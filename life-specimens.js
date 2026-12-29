// Original interactive models. Measurements, site keys and terms in LIFE-SPECIMENS.md.
(window.PukaLifePacks??=[]).push(({add,Skin,flex,mix,wing,dorsal,low})=>{
const {min,max,abs,sin,cos,pow,sqrt}=Math,clamp=(x,a,b)=>max(a,min(x,b));
const common={
 Paracheirodon_axelrodi:['カージナルテトラ','Cardinal tetra'],
 Paracheirodon_innesi:['ネオンテトラ','Neon tetra'],
 Astronotus_ocellatus:['オスカー','Oscar'],
 Cyprinus_carpio:['コイ','Common carp'],
 Lepomis_macrochirus:['ブルーギル','Bluegill'],
 Pygocentrus_nattereri:['ピラニアナッテリー','Red piranha']
};
const waters=new Set(['amazon','nile','victoria']);
const fresh=id=>waters.has(id)||/^ne\d+$/.test(id);
const swatches=[
 [0x316775,0x82baba,0xe0e8cb,0xe7b461],[0x475837,0xb7a854,0xffecca,0x9c6337],
 [0x3e4566,0x86b6cb,0xe3f6ed,0xe09e5d],[0x404351,0x8e7b67,0xf3d399,0xc19d6a],
 [0x1a6385,0x57b0ce,0xffefb1,0xffb555],[0x214875,0x638edd,0xcfecea,0x15c2c4],
 [0x534474,0xcc7969,0xffe4ac,0xffb444],[0x5e3656,0xda6353,0xffce9d,0xe49d49]
];
for(const row of window.FishMeasurements||[]){
 const [code,family,order,sites,maxD,count,L,D,W,H,J,M,T,U]=row;
 const latin=code.replace('_',' '),[ja,en]=common[code]||[latin,latin],inland=fresh(sites[0]);
 const catfish=order==='Siluriformes',eel=order==='Anguilliformes'||family==='Synbranchidae',knife=order==='Gymnotiformes'||family==='Notopteridae';
 const loach=/^(Cobit|Nemacheil|Balitor)idae$/.test(family);
 const tetra=order==='Characiformes',armour=/^(Loricari|Callichthy|Dorad)idae$/.test(family);
 const puffer=family==='Tetraodontidae',trigger=family==='Balistidae'||family==='Monacanthidae',box=family==='Ostraciidae';
 const heading=order==='Salmoniformes'||tetra,slim=D/L<.17,deep=D/L>.38,broad=W/D>.82;
 const perch=order==='Perciformes',splitBack=/^(Gobii|Perci|Eleotri|Apogoni|Carangi)dae$/.test(family);
 const neon=code.startsWith('Paracheirodon_'),oscar=code==='Astronotus_ocellatus',red=code==='Pygocentrus_nattereri';
 const tag=catfish?['ナマズのなかま','Catfish']:eel?['うなぎのなかま','Eel']:knife?['ナイフのような形','Blade shape']:loach?['ドジョウのなかま','Loach']:puffer?['フグのなかま','Pufferfish']:order==='Salmoniformes'?['サケのなかま','Salmon family']:deep?['たてに広い体','Tall body']:slim?['ほそ長い体','Slender body']:broad?['横に広い体','Broad body']:W/D<.45?['うすい体','Narrow body']:['魚の形をくらべる','Fish shapes'];
 const tip=catfish||loach?['口もとのひげと、頭のはばを見てみよう。','Look at the whiskers and the width of the head.']:knife?['おなかのひれが、なみのようにうごくよ。','Follow the wave along the long lower fin.']:eel?['体がくねくねまがるよ。','Watch the bends travel all the way to the tail.']:T/D<.22?['おびれのつけねは、きゅっとほそいよ。','Find the narrow stalk just before the tail.']:J/L>.13?['横から見て、あごの長さにちゅうもく。','Turn to the side and follow the long jaw.']:broad?['上から見て、はばをくらべよう。','Look down and compare the width.']:['まわして、正面と横から形をくらべよう。','Turn the fish to compare its front and side.'];
 const score=x=>+(100*x/L).toFixed(1);
 const jaText=tip[0]+' 体の長さを100とすると、高さは'+score(D)+'、はばは'+score(W)+'だよ。';
 const enText=tip[1]+' For a body length of 100, the height is '+score(D)+' and width is '+score(W)+'.';
 const profile=clamp(J/L,.025,.27),ped=T/D;
 const style=(Math.floor(profile*47+H/D*10)+Math.floor(W/D*6))%5;
 const palette=swatches[(inland?0:4)+Math.floor(M/W*6+H/D*9)%4];
 const [back,flank,belly,fin]=palette;
 function build(group){
  const skin=new Skin(),small=low(),Lbody=eel||knife?.954:.80,start=-.49,end=start+Lbody;
  group.userData.standardLength=Lbody; // Snout to tail base in local model units.
  const h=D/L*Lbody/2,w=W/L*Lbody/2,head=H/L*Lbody/2,jaw=J/L*Lbody,mouth=M/L*Lbody/2,tail=T/L*Lbody/2,tw=U/L*Lbody/2;
  const x=t=>start+Lbody*t;
  const chin=armour||loach?-.43*head:heading?.13*head:-.1*head;
  const cheek=clamp(.12+profile*.5,.12,.245);
  const snout=max(head*.12,mouth*.43);
  const brow=eel||knife?.79:.89;
  const rolls=[[start-.005,.001,.001,chin],[start,snout,mouth*.92,chin],[x(.04),head*.56,max(w*.51,mouth*.87),chin*.60],
    [x(cheek),head,w*brow,0],[x(.33),h,w,0],[x(.52),h*(box?1:.94),w*.92,0],
    [x(.72),max(tail,h*(eel?.78:knife?.59:puffer?.68:.60)),max(tw,w*(eel?.81:.60)),knife?.14*h:0],
    [x(.91),tail*1.09,tw*1.12,0],[end,tail,tw,0],[end+.007,.002,.001,0]];
  const pattern=(px,y,z,o)=>{
   const t=(px-start)/Lbody,r=y/h;
   const mid=red?0x779599:oscar?0x4e3c42:neon?0x3579a6:flank;
   let c=r>0?mix(mid,back,r):mix(mid,red?0xf26e3d:belly,-r);
   const a=sin((t+.028*r)*Math.PI*(6+Math.round(ped*10)));
   if(neon){
     const line=r-.10-.042*cos(7*t);
     const weight=clamp(1.72-8*abs(line),0,1)*clamp((t-.07)*22,0,1)*clamp((.88-t)*12,0,1);
     const rear=clamp((t-(code.endsWith('axelrodi')?.14:.44))*9,0,1);
     c=mix(c,0xf03445,clamp(-line*6,0,1)*rear);
     c=mix(c,0x54ffff,weight);
   }else if(oscar){
     if(sin(t*21+cos(r*6))*cos(r*5+t*7)>.16)c=0xef7d2e;
     const d=((t-.83)*8)**2+(r-.05)**2;
     if(d<.068)c=d<.027?0x182137:0xffce66;
   }else if(style===0)c=mix(c,back,(a-.42)*1.25);
   else if(style===1)c=mix(c,back,(sin(r*17+t*5)-.64)*1.32);
   else if(style===2)c=mix(c,back,max(0,cos(52*t+r*5)*cos(r*12)-.54)*1.86);
   else if(style===3&&abs(r-.10*sin(t*6))<.105)c=mix(c,fin,.87);
   if(armour)c=mix(c,back,max(0,cos(81*t+.75*r)-.64));
   return mix(c,0xffffff,.035*(1+sin(214*t+5*r)*cos(o*47)));
  };
  skin.loft(rolls,pattern,0,42,10);
  const eye=clamp(min(head*.265,w*.45),.0044,.033),ex=x(cheek*.83),ey=.30*head;
  skin.eyes(ex,ey,max(w*.72,mouth*.71),eye,0xffd376);
  for(const sign of [-1,1]){
   skin.tube([[start-.005,chin,0],[start-.003,chin,sign*mouth],[start+jaw*.46,chin-.08*head,sign*max(w*.58,mouth)],[start+jaw,chin-.07*head,sign*w*.85]],min(.0028,h*.035),0x253d49,5,8);
   if(catfish||loach||family==='Mullidae'||code==='Cyprinus_carpio'){
    const length=catfish?min(.29,.09+M/L):.064;
    for(let i=0;i<(catfish?3:2);i++)skin.tube([[start+.01,chin-i*head*.09,sign*mouth*.84],[start-.035,chin-.01-i*.012,sign*(mouth+.024)],[start+(i===0?length:-length*.26),chin-length*(i===0?.10:.27+i*.13),sign*(mouth+.04+length*(i===0?.42:.15))]],min(.0031,h*.052),0xffe8c1,5,11,.18);
   }
   const root=x(cheek+.06);
   if(!(family==='Muraenidae'))wing(skin,sign,[[w*.66,.008,.003,root,-.13*h],[w,.044,.015,root+.019,-.22*h],[w+.055,.062,.009,root+.086,-.36*h],[w+.085,.002,.001,root+.142,-.42*h]],fin);
   if(!(eel||puffer||box||knife)){
     skin.ell(x(perch?.31:.51),-h*.91,sign*w*.29,.071,.011,.015,fin,10);
   }
  }
  function sail(sign,a,b,span,tint){
    const base=h*(b>.78?.41:.63);
    const center=x((a+b)*.5),half=Lbody*(b-a)*.5;
    dorsal(skin,[[sign*base,half,.006,center],[sign*(h+span*.27),half*.84,.005,center+.006],[sign*(h+span),half*.14,.002,x(a+(b-a)*.43)]],tint,16,4);
  }
  if(eel||knife){
    for(const sign of knife?[-1]:[-1,1]){
     const a=knife?.19:sign<0?.46:.27;
     skin.loft([[x(a),.002,.001,sign*h*.6],[x(a+.08),h*.44,.004,sign*h*.86],[x(.68),h*.51,.004,sign*h*.72],[x(.89),h*.33,.003,sign*max(tail,h*.31)],[end+.025,.002,.001,0]],fin);
    }
  }else{
    const height=h*(.25+.35*min(1,head/h));
    if(splitBack||trigger)sail(1,.22,.46,height,fin);
    sail(1,puffer||box?.66:splitBack||trigger?.475:perch?.20:.35,perch||puffer||box||trigger?.82:.62,height*(perch?1:.79),fin);
    sail(-1,.56,.815,height*.69,mix(fin,belly,.36));
    if(heading&&family!=='Erythrinidae')dorsal(skin,[[h*.27,.024,.004,x(.78)],[h*.62,.018,.004,x(.79)],[h*.71,.001,.001,x(.80)]],fin);
    const reach=clamp(h*.83+.049,.055,.206),fork=clamp((.6-ped)*1.64,.04,.92);
    const tailShape=(px,y)=>mix(fin,back,.21+.18*cos(24*Math.atan2(y,px-end+.025)));
    for(const sign of [-1,1]){
     const notch=.17-.105*fork,px=end+notch*.47;
     dorsal(skin,[[0,notch*.55,.006,px],[sign*tail,notch*.63,.008,px],[sign*reach*.57,.067,.005,end+.097],[sign*reach,.009,.002,end+.153]],tailShape,18,5);
    }
  }
  const geo=skin.mesh(group,{shininess:24});
  return flex(geo,2,(p,y)=>[knife?.042*max(0,-y/h-.71):(.067+.037*(1-D/L))*pow(max(0,(p+.32)/.82),eel?1.19:2.51),-(eel||knife?10:4)*p],3.05+min(4,100/L));
 }
 const minD=inland?1:Math.min(5,maxD-1);
 add({id:'fs_'+code,cat:'魚',sample:true,marks:tag,measure:[L,D,W,H,J,M,T,U],family,qty:count,ja,en,latin,
    sites:sites.join(' '),size:L/1000,min:minD,max:maxD,depth:min(maxD,inland?3:9),jaText,enText,
    url:'https://doi.org/10.5281/zenodo.6642650',build});
}
});
