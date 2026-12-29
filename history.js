/* Puka and the Seven Seas · underwater heritage. MIT.
   Coordinates are regional waypoints. See HISTORY.md for scope, sources and uncertainties. */
(() => {
  'use strict';
  const list = [
    {
      id:'hiei', ja:'戦艦 比叡', en:'IJN Hiei', region:['ガダルカナル周辺・サボ島北西','Guadalcanal · NW of Savo Island'],
      lat:-9.0, lon:159.6, depth:985, length:222, year:1942,
      note:["天皇を乗せる「お召し艦」をつとめ、切手の絵にもなりました。","Hiei carried Japan’s emperor and even appeared on a postage stamp."],
      story:["横須賀で造られた比叡（ひえい）は、1942年11月、ソロモン諸島の海に沈みました。2019年、調査船ペトレルは、船首が離れた船体の映像を公表しました。","Built in Yokosuka, Hiei sank in the Solomon Islands in November 1942. In 2019 the research vessel Petrel shared images of the hull without its bow."],
      url:'https://trafficnews.jp/post/83379'
    },
    {
      id:'kirishima', ja:'戦艦 霧島', en:'IJN Kirishima', region:['ガダルカナル周辺・鉄底海峡','Guadalcanal · Iron Bottom Sound'],
      lat:-9.2, lon:159.8, depth:1220, length:222.65, year:1942,
      note:["太平洋で、飛行機を運ぶ空母のそばを走って守りました。","Kirishima sailed alongside aircraft carriers to protect them in the Pacific."],
      serviceUrl:"https://en.wikipedia.org/wiki/Japanese_battleship_Kirishima",
      story:["比叡の姉妹艦、霧島（きりしま）。後ろに残る二枚のかじは、ちがう方向を向いています。比叡と同じ1942年11月に沈み、1992年の調査で船体が見つかりました。船の底が上を向き、船首が離れています。かじの向きや、ゆがんだ鉄板の形を、乗組員が残した記録と照らし合わせる研究が続いてきました。","Hiei’s sister ship, Kirishima, has two rudders. They point in different directions. Kirishima sank in November 1942, the same month as Hiei. In 1992 a survey found the upturned hull with its bow missing. Researchers have compared the angles of the rudders and the shapes of bent plates with accounts left by the crew."],
      url:'https://www.navweaps.com/index_lundgren/Kirishima_Wreck_Analysis.pdf'
    },
    {
      id:'vincennes', ja:'重巡洋艦 ヴィンセンス', en:'USS Vincennes', region:['ガダルカナル周辺・サボ島北東','Guadalcanal · NE of Savo Island'],
      lat:-9.0, lon:159.9, depth:1000, length:179, year:1942,
      note:["ミッドウェー島の近くで、空母ヨークタウンといっしょに行動しました。","Vincennes sailed with the carrier Yorktown near Midway Island."],
      serviceUrl:"https://www.history.navy.mil/research/histories/ship-histories/danfs/v/vincennes-ii.html",
      story:["アメリカの巡洋艦。船を動かさず、音と映像で海底の姿を記録しました。1942年8月、サボ島の近くで沈みました。2025年の調査では、無人潜水機ハーキュリーズが音のはね返りで船全体の形を測り、カメラで細部を写しました。遠くの人も船上の研究者と一緒に、その映像を見守ることができました。","Surveyors used sound and video to study this American cruiser while leaving it in place. Vincennes sank near Savo Island in August 1942. In 2025 the underwater robot Hercules mapped the ship with echoes, then recorded its details on video. A live broadcast let people far from the islands watch alongside the scientists at sea."],
      url:'https://nautiluslive.org/video/2025/07/09/exploring-wwii-shipwreck-uss-vincennes'
    },
    {
      id:'canberra', ja:'重巡洋艦 キャンベラ', en:'HMAS Canberra', region:['ガダルカナル周辺・鉄底海峡','Guadalcanal · Iron Bottom Sound'],
      lat:-9.3, lon:159.9, depth:760, length:192, year:1942,
      note:["オーストラリアのまわりの海を見回り、船の旅を守りました。","Canberra patrolled the waters around Australia and escorted other ships."],
      serviceUrl:"https://seapower.navy.gov.au/history/units/hmas-canberra-i",
      story:["オーストラリアの巡洋艦。船体は立ったまま、上の構造物は右側に崩れています。オーストラリアとニュージーランドの海で任務についたキャンベラは、1942年8月にサボ島の近くで沈みました。1991年の調査で見つかり、2025年にふたたび撮影されました。","The hull of this Australian cruiser rests upright. Structures above the deck have fallen to starboard. Canberra served in Australian and New Zealand waters before sinking near Savo Island in August 1942. Researchers located the wreck in 1991 and filmed it again in 2025."],
      url:'https://nautiluslive.org/video/2025/07/17/rare-views-lost-wwii-shipwreck-hmas-canberra'
    },
    {
      id:'yamato', ja:'戦艦 大和', en:'IJN Yamato', region:['東シナ海・鹿児島県沖','East China Sea · off Kagoshima'],
      lat:30.5, lon:128.0, depth:350, length:263, year:1945,
      note:["1942年から約1年、仲間の船に指示を送る「旗艦」をつとめました。","For a year from 1942, fleet leaders sent orders to other ships from Yamato."],
      serviceUrl:"https://yamato-museum.com/download-data/kyoup.pdf#page=4",
      story:["呉で造られた大和。傾いた船首には菊のしるしが残り、三つの主砲塔は船体から離れています。1945年4月、沖縄へ向かう途中で沈みました。呉市の調査では、何千枚もの写真と海底の映像をもとに船の形を調べました。呉の博物館には、乗組員が家族にあてて書いた手紙も伝わっています。","Built in Kure, Yamato still has a chrysanthemum on its tilted bow. All three main turrets came away from the hull. Yamato sank on the way to Okinawa in April 1945. Researchers in Kure studied thousands of photographs and underwater video to understand the wreck. The city’s museum also shares letters that crew members wrote to their families."],
      url:'https://yamato-museum.com/download-data/worksheet_rekishi_20180905.pdf#page=8'
    },
    {
      id:'britannic', ja:'病院船 ブリタニック', en:'HMHS Britannic', region:['エーゲ海・ケア島沖','Aegean Sea · off Kea'],
      lat:37.7, lon:24.2, depth:120, length:269, year:1916,
      note:["海にうかぶ病院として、けがをした人を乗せて手当てをしました。","Doctors and nurses cared for injured people aboard this floating hospital."],
      story:["タイタニックの姉妹船です。1916年11月にギリシャの島のそばで沈み、右の船べりを下にして横たわっています。横向きになった窓の列をたどると、病室が並んでいた船の長さが伝わります。","This sister ship of Titanic sank off a Greek island in November 1916 and now lies on its starboard side. Follow the rows of windows to imagine how far the wards stretched."],
      url:'https://keadivers.com/kea-underwater-historic-site/30-wrecks/89-brittanic.html'
    },
    {
      id:'titanic', ja:'客船 タイタニック', en:'RMS Titanic', region:['北大西洋・ニューファンドランド島沖','North Atlantic · off Newfoundland'],
      lat:42, lon:-50, depth:3800, length:269, year:1912,
      note:["イギリスのサウサンプトンから、お客さんを乗せてニューヨークをめざしました。","Titanic set out from Southampton in England with passengers bound for New York."],
      serviceUrl:"https://noaa.gov/rms-titanic",
      story:["船首と、くずれた船尾。実際には約600 m離れた二つの部分を、ここでは近くに並べました。1912年4月、最初の大西洋横断で氷山にぶつかり、沈みました。船の鉄には、さびがつららのように垂れ下がっています。中には小さな微生物がすみ、今も船の姿は少しずつ変わっています。","The bow and the collapsed stern are about 600 m apart. Here they are shown closer together. In April 1912 Titanic struck an iceberg on its first Atlantic crossing and sank. Rust hangs from the iron in long shapes called rusticles. Tiny organisms live in them, and the ship is slowly changing."],
      url:'https://sanctuaries.noaa.gov/maritime/titanic/2010_expedition.html'
    },
    {
      id:'bismarck', ja:'戦艦 ビスマルク', en:'Bismarck', region:['北大西洋・フランス西方','North Atlantic · west of France'],
      lat:48, lon:-16, depth:4790, length:251, year:1941,
      note:["大西洋で、イギリスに物を運ぶ船の通り道をふさぐ役目をもっていました。","Bismarck set out to interrupt the flow of supplies to Britain across the Atlantic."],
      serviceUrl:"https://www.german-navy.de/kriegsmarine/ships/battleships/bismarck/index.html",
      story:["船体はまっすぐに立ち、かつて水面だった高さ近くまで、海底の泥に埋まっています。ドイツのビスマルクは1941年5月に沈み、1989年に調査隊が見つけました。甲板に見える大きな丸い跡は、沈む途中で外れた砲塔があったところです。","The hull stands upright, buried in mud almost up to its former waterline. The German battleship Bismarck sank in May 1941. An expedition found it in 1989. The large circles on the deck mark the places where turrets broke free as the ship sank."],
      url:'https://kbismarck.com/wreck.html'
    },
    {
      id:'mars', ja:'木造軍艦 マルス', en:'Mars', region:['バルト海・エーランド島沖','Baltic Sea · off Öland'],
      lat:57.5, lon:17.5, depth:75, length:null, year:1564,
      note:["バルト海でスウェーデンの船をまとめた、木造の旗艦です。","The Swedish fleet took its orders from this wooden flagship in the Baltic Sea."],
      serviceUrl:"https://www.gue.com/discovery-swedish-wreck-mars",
      story:["スウェーデンの大きな木造船。船首を失い、横になった船の後ろ側が残っています。1564年、デンマークとハンザ同盟の町リューベックの船団との戦いで沈みました。塩分の少ないバルト海では、木材が長く残ることがあります。2011年に見つかった板の重なりや骨組みから、昔の船大工の仕事が見えてきます。","This large Swedish wooden ship lost its bow. Part of the hull, including the stern, rests on its side. Mars sank in 1564 in a battle with Denmark and the Hanseatic city of Lübeck. Wood can last a long time in the brackish Baltic. The planks and frames found in 2011 let us glimpse the work of shipwrights centuries ago."],
      url:'https://www.vrak.se/en/explore/dive-deep-among-the-wrecks/1500-talet/1564-mars'
    },
    {
      id:'blacksea', ja:'黒海の古代ギリシャ船', en:'Greek vessel of the Black Sea', region:['黒海・ブルガリア沖','Black Sea · off Bulgaria'],
      lat:42.5, lon:29.5, depth:2000, length:23, year:'ca. 400 BCE', yearLabel:['紀元前400年ごろ','ca. 400 BCE'],
      note:["古代のギリシャの商船と考えられます。黒海で何を運んでいたかは、まだわかりません。","This was probably a Greek trading vessel. What it carried across the Black Sea is still unknown."],
      serviceUrl:"https://www.smithsonianmag.com/smart-news/oldest-intact-shipwreck-discovered-black-sea-180970622/",
      story:["少なくとも約2,400年前の木造船。水深2,000 mをこえる海に残っていました。黒海の深いところには、酸素がほとんどありません。そのため木が分解されにくく、帆柱や二枚のかじ、こぎ手の腰かけまで残りました。古代のつぼに描かれた船と見比べると、昔の絵と実物がつながります。","At least 2,400 years old, this wooden ship survived at a depth of more than 2,000 m. In this part of the deep Black Sea there is almost no oxygen, so wood decays very slowly. A mast, two steering oars and benches for rowers survived. The vessel resembles ships painted on ancient pottery, connecting the drawings to a real ship."],
      url:'https://www.southampton.ac.uk/news/2018/10/oldest-intact-shipwreck-found.page'
    },
    {
      id:'antikythera', ja:'アンティキティラ島の沈船', en:'Antikythera shipwreck', region:['地中海・アンティキティラ島沖','Mediterranean · off Antikythera'],
      lat:35.9, lon:23.4, depth:50, length:null, year:'1st c. BCE', yearLabel:['紀元前1世紀','1st c. BCE'],
      note:["青銅や大理石でできた像を、海をこえて運んでいました。","This merchant ship carried bronze and marble statues across the sea."],
      serviceUrl:"https://antikythera.org.gr/welcome/",
      story:["古代の商船が運んでいたものを、海底に残る木の板と、つぼの模型から想像してみましょう。1900年、海綿をとるために潜った人たちが船の跡を見つけました。引き上げられた青銅のかたまりには、いくつもの歯車がありました。太陽や月の動きや、日食や月食の時期を知るための、とても古い計算機だったのです。","Timbers and models of cargo jars offer clues to what an ancient merchant ship once carried. In 1900 sponge divers came across the wreck. A lump of bronze brought to the surface held a set of interlocking gears. It was an ancient calculator for tracking the Sun and Moon and predicting eclipses."],
      url:'https://www.whoi.edu/ocean-learning-hub/ocean-topics/ocean-human-lives/underwater-archaeology/antikythera-shipwreck/'
    }
  ];
  for (const site of list) {
    site.yearLabel ??= [site.year+'年',String(site.year)];
    site.estimate = true;
  }

  // A seamless field of oxide, marine encrustation and pale mineral deposits.
  // No external images or models. The byte pattern is shared between visits.
  let surfaceBytes;
  function patina(T) {
    const n=256;
    if(!surfaceBytes) {
      surfaceBytes=new Uint8Array(n*n*4);
      let state=87339;
      const random=()=>((state=Math.imul(state,1664525)+1013904223>>>0)/4294967296);
      const field = Float32Array.from({length:n*n},random);
      const mix=(a,b,t)=>a+(b-a)*t;
      function noise(x,y,r) {
        x/=r; y/=r;
        const i=x|0,j=y|0,m=n/r-1;
        const at=(a,b)=>field[(a&m)+n*(b&m)];
        return mix(mix(at(i,j),at(i+1,j),x-i),mix(at(i,j+1),at(i+1,j+1),x-i),y-j);
      }
      for(let j=0;j<n;j++) for(let i=0;i<n;i++) {
        const a=0.32*noise(i,j,64)+0.25*noise(i,j,16)+0.18*noise(i,j,8)+0.15*noise(i,j,4)+0.10*noise(i,j,2);
        const d=random();
        const oxide = a<0.4 || (a<0.49 && d<0.48) ? 0.6:0;
        const c=0.42+0.56*a+0.28*d;
        const p=4*(j*n+i);
        surfaceBytes[p]=Math.min(255,255*c+44*oxide);
        surfaceBytes[p+1]=Math.min(255,255*c-89*oxide);
        surfaceBytes[p+2]=Math.min(255,255*c-115*oxide);
        surfaceBytes[p+3]=255;
      }
    }
    const texture = new T.DataTexture(surfaceBytes,n,n);
    texture.wrapS=texture.wrapT=T.RepeatWrapping;
    texture.generateMipmaps=true;
    texture.magFilter=T.LinearFilter;
    texture.minFilter=T.LinearMipmapLinearFilter;
    texture.needsUpdate=true;
    return texture;
  }
  // All pieces, down to the rivets, are baked into a single static mesh. +X is aft.
  function make(id) {
    const T=window.THREE, site=list.find(s=>s.id===id);
    if(!site) throw new Error('Unknown heritage site '+id);
    const group=new T.Group();
    group.name=site.en;
    let seed=1117+list.indexOf(site)*993;
    const rand=()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296);
    const {cos,sin,PI,sqrt,abs,min,max}=Math, tau=2*PI, sides=[-1,1];
    const pick=a=>a[Math.floor(rand()*a.length)];
    const mix=(a,b,t)=>a+(b-a)*t;
    const pts=[],colors=[],uv=[],palette=new Map();
    const dark=0x2a3939,iron=0x656560,edge=0xa88e6f,drift=0xbfb89d,oxide=0x995438,bronze=0x997a52;
    const plate=[0x89776a,0x856550,0x8b7968,0x837b6f,0x7c6e5c,0x8c7362,0x746c61,0x84634d];
    const woods=[0x7d5a39,0x8f7153,0x80674e,0x917558,0x9e7552,0x93704b];
    // The detail plates use local relief and tighter bounds. See WRECKS-DETAIL.md.
    const close=['titanic','yamato','musashi','hiei'].includes(id);
    const detail=['hiei','kirishima','yamato','musashi','akagi','kaga','bismarck','titanic','britannic',
      'north-hood','north-lusitania','north-andrea-doria','north-erebus','north-endurance','north-terror'].includes(id);
    const wood=id==='mars'||id==='blacksea'||id==='antikythera'||site.ship==='sail'||site.ship==='explorer';
    const tan=()=>pick(woods);
    const ash=()=>pick(plate);
    const v=(x,y,z)=>new T.Vector3(x,y,z);
    const up=v(0,1,0);
    let rotation=new T.Euler(),offset=v(0,0,0);
    function pose(x=0,y=0,z=0,roll=0,yaw=0,tilt=0) {
      rotation=new T.Euler(roll,yaw,tilt,'YXZ');
      offset=v(x,y,z);
    }
    function point(p){return p.clone().applyEuler(rotation).add(offset);}
    function vertex(p,c) {
      const {x,y,z}=point(p);
      const ao=0.53+0.47*max(0,min(1,y*1.6));
      const tarnish=detail?.86+.12*sin(x*4.4+z*8.1+y)*sin(y*8.6+x*2.3)+.08*cos(x*16+y*2-z):1;
      const sand=detail?max(0,1-max(0,y)*3)*.21:0;
      pts.push(x,y,z);
      colors.push((c.r*tarnish+sand*.42)*ao,(c.g*tarnish+sand*.32)*ao,(c.b*tarnish+sand*.23)*ao);
      uv.push(x*.34+z*.11-y*.07,(y*.36-z*.24+x*.04)*(wood?2.1:1));
    }
    function tri(a,b,c,color) {
      if(!palette.has(color))palette.set(color,new T.Color(color));
      const tint=palette.get(color);
      vertex(a,tint);vertex(b,tint);vertex(c,tint);
    }
    function quad(a,b,c,d,color){tri(a,b,c,color);tri(a,c,d,color);}
    // Non-axis-aligned spars, shafts, ironwork and rivets.
    function rod(a,b,r,color,top=r,n=6) {
      const axis=b.clone().sub(a).normalize();
      const u=axis.clone().cross(abs(axis.y)<.96?up:v(0,0,1)).normalize(), w=axis.clone().cross(u);
      const circle=t=>u.clone().multiplyScalar(cos(t)).addScaledVector(w,sin(t));
      let p=a.clone().addScaledVector(u,r),q=b.clone().addScaledVector(u,top);
      for(let i=1;i<=n;i++) {
        const dir=circle(tau*i/n);
        const f=a.clone().addScaledVector(dir,r),g=b.clone().addScaledVector(dir,top);
        quad(p,f,g,q,color);
        tri(a,f,p,color); if(top>0)tri(b,q,g,color);
        p=f;q=g;
      }
    }
    function box(x,y,z,sx,sy,sz,color,rx=0,ry=0,rz=0) {
      const e=new T.Euler(rx,ry,rz),p=v(x,y,z);
      const corner=(i,j,k)=>v(sx*i/2,sy*j/2,sz*k/2).applyEuler(e).add(p);
      const face=s=>[corner(-1,-1,s),corner(1,-1,s),corner(1,1,s),corner(-1,1,s)];
      const a=face(1),b=face(-1);
      quad(...a,color);quad(...b.reverse(),color);b.reverse();
      for(let i=0;i<4;i++){const j=(i+1)%4;quad(a[i],b[i],b[j],a[j],color);}
    }
    function deckRing(p,r,h,tint=iron) {
      const cap=p.clone().addScaledVector(up,h);
      rod(p,cap,r,tint,r,18);
      rod(cap,cap.clone().addScaledVector(up,.012),r*.82,0x292e2d,r*.82,18);
    }
    function growth(p,scale) {
      for(let i=0;i<3;i++) {
        const a=p.clone().add(v(rand()*.13,0,rand()*.08));
        const b=a.clone().add(v(.04*rand(),scale*(.3+rand()),rand()*.04));
        rod(a,b,.028,pick([drift,edge,0xb98264,0xbdb694]),.009,4);
      }
    }
    // A fractured section is capped. The dark faces and steel strips suggest
    // torn plating without modelling a traversable interior.
    function hull(o) {
      const {lo=-10,hi=10,beam=1.5,h=1.7,bow=true,stern=true,portholes=1,
             rails=false,rows=10,keel=true,wooden=false,flare=0,round=false}=o;
      const n=Math.ceil((hi-lo)*2.45), m=rows;
      const shape=(x,d,s)=>{
        const t=(x-lo)/(hi-lo);
        const f=bow?max(0,1-t/.36):0, r=stern?max(0,(t-.62)/.38):0;
        const beamAt=beam*(1-.975*f*f)*(1-.99*Math.pow(r,3.5))**.55;
        const depth=h*(1-r*r*.77);
        const width=beamAt*(round?.16+.84*sqrt(d):min(1,sqrt(max(0.012,1-(1-min(1,1.85*d))**2))));
        let a=x+(bow?.51*f*f*(1-d):0)-(stern?.52*r*r*(1-d):0);
        let y=h-depth*(1-d)+flare*(f*f+.34*r*r);
        if(id==='mars')y-=.62*t**4*(1-d);
        if(id==='yamato'&&bow&&x<lo+.43)y-=.15*(1-(x-lo)/.43);
        const broken=max((!bow?max(0,1-(x-lo)/.94):0),(!stern?max(0,1-(hi-x)/1.1):0));
        const k=sin(d*13.7+17*s)+cos(d*26.9-7*s)*.32;
        a+=broken*(.39*k+.2*s);
        y+=broken*.11*k;
        let z=width*s+broken*.15*k;
        if(o.slash)a+=o.slash*s*max(0,1-t*5)**2;
        if(o.sag){
          const sag=o.sag(t,s);
          y-=sag*d*(.88+.12*sin(15*x+3*s));
          z+=sag*d*s*(.23+.19*cos(9*x+.7*s));
        }
        if(close){
          if(id==='titanic'&&bow){
            // A fine entry beneath a flared forecastle and a deeply buried forefoot.
            z*=1-.62*f*(1.31-d*.45);
            a+=.29*f**2*(1-d)**2;
            y-=.39*(1-d)*f;
          }
          // Deform the frame as a whole first, then fold its exposed edge.
          const dent=(.5+.5*sin(x*2.7+s*4))*(.38+.61*cos(x*6.3+d*4.12));
          z+=s*(.012+.129*broken)*dent;
          y+=.032*broken*cos(x*6.62+d*6.14);
        }
        return v(a,y,z);
      };
      const section=(i,j,s)=>shape(mix(lo,hi,i/n),j/m,s);
      for(const s of sides) {
        for(let i=0;i<n;i++) {
          const t=(i+.5)/n;
          for(let j=0;j<m;j++) {
            const a=section(i,j,s),b=section(i+1,j,s),c=section(i+1,j+1,s),d=section(i,j+1,s);
            const color=close?(j<2?pick([0x69483c,0x785344,0x825844]):pick([0x67554a,0x766354,0x76685c,0x6c6155,0x746556,0x66574a])):wooden?tan():j<2?pick([0x95523b,0x865343,0x925340,0x864f39]):ash();
            quad(a,b,c,d,color);
            if((wooden||j===m-1||j===4||j===2)&&i%19!==18)
              rod(d,c,wooden?.032:.022,wooden?0x5d412f:edge,wooden?.027:.019,4);
            if(!wooden&&j===3&&t>.16&&t<.69&&keel) {
              const out=v(0,-.13,.15*s);
              quad(a,b,b.clone().add(out),a.clone().add(out),edge);
            }
            if(close&&i%3===0&&j%3===1){
              const u=v(0,-.007,s*.014),f=d.clone().add(u),g=c.clone().add(u);
              quad(d,c,g,f,0x4f4437);
              for(let k=0;k<3;k++){
                const m=f.clone().lerp(g,.14+.32*k);
                const a=m.clone().add(v(.008,.008,0)),b=m.clone().add(v(-.009,.008,0));
                tri(a,b,m.clone().add(v(0,-.013,.006*s)),0xb19373);
              }
            }
            if(rand()<.055)growth(d,close?.042:.08);
          }
          for(let j=0;j<portholes;j++) {
            if(t<.055 || t>.93 || (i+3*j)%13===7)continue;
            const p=shape(mix(lo,hi,t),.88-.13*j,s);
            if(close){
              if(!bow&&(!stern||t<.29)||!stern&&t>.81)continue;
              const x=mix(lo,hi,t),d=.88-.13*j;
              const u=shape(x+.047,d,s).sub(shape(x-.047,d,s)).normalize();
              const normal=u.clone().cross(up).multiplyScalar(s);
              const c=p.clone().addScaledVector(normal,.026);
              const circle=(a,r,h)=>c.clone().addScaledVector(normal,h).addScaledVector(u,cos(a)*r).addScaledVector(up,sin(a)*r);
              for(let k=0;k<8;k++){
                const a=tau*k/8,b=a+tau/8,ra=circle(a,.021,.004),rb=circle(b,.021,.004);
                quad(circle(a,.031,0),circle(b,.031,0),rb,ra,0x93816a);
                tri(c,ra,rb,0x302d29);
              }
              continue;
            }
            const tip=p.clone().add(v(0,0,.046*s));
            rod(p,tip,.066,edge,.068,8);
            rod(tip,tip.clone().add(v(0,0,.009*s)),.047,dark,.047,8);
          }
          if(rails && i%13<10) {
            const a=section(i,m,s),b=section(i+1,m,s);
            const u=a.clone().add(v(0,.163,.027*s)),w=b.clone().add(v(0,.163,.027*s));
            rod(a,u,.014,oxide,.012,4);rod(u,w,.012,edge,.012,4);
          }
        }
      }
      for(let i=0;i<n;i++) {
        for(const j of (o.open?[0]:[0,m]))quad(section(i,j,-1),section(i+1,j,-1),section(i+1,j,1),section(i,j,1),j===0?ash():wooden?tan():pick([0xb1997b,0xa58b70,0xa58d77]));
        if(keel)rod(section(i,0,1),section(i+1,0,1),.048,iron);
      }
      for(const i of [0,n]) {
        const torn=i===0?!bow:!stern;
        for(let j=0;j<m;j++)quad(section(i,j,-1),section(i,j,1),section(i,j+1,1),section(i,j+1,-1),torn?0x453934:ash());
        if(torn)for(const s of sides) {
          const dir=i===0?-1:1;
          if(close){
            // Exposed deck levels have folded corners, girders and dark inner lips.
            for(let j=1;j<m;j+=3){
              const a=section(i,j,s),b=section(i,j,-s);
              const span=a.clone().lerp(b,.27+rand()*.25);
              const w=v(dir*(.18+.41*rand()),rand()*.36-.22,s*(rand()*.21-.07));
              const f=a.clone().add(w),g=span.clone().addScaledVector(w,.61);
              const lip=v(-dir*.037,-.076,.012*s);
              quad(a,span,g,f,ash());
              quad(f,g,g.clone().add(lip),f.clone().add(lip),0x513e33);
              rod(f,g,.016,bronze,.011,4);
              const h=f.clone().add(v(dir*.092,.13-rand()*.32,.12*s));
              tri(f,h,g,0x815742);
              rod(a,f,.021,iron,.018,4);
            }
            continue;
          }
          for(let j=0;j<m;j++) {
            const p=section(i,j,s);
            rod(p,p.clone().add(v(dir*(.25+.53*rand()),rand()*.36-.18,-s*rand()*.24)),.045,wooden?tan():oxide,.015,5);
          }
          if(detail){
            for(let j=1;j<m-1;j+=2){
              const a=section(i,j,s),b=section(i,j+1,s);
              const u=v(dir*(.19+rand()*.44),rand()*.24-.12,s*(rand()*.32-.05));
              const c=a.clone().add(u),d=b.clone().add(u);
              const e=c.clone().add(v(dir*.21,.28*rand(),s*.16));
              quad(a,b,d,c,ash());tri(c,d,e,oxide);
              rod(a,c,.027,edge,.02,4);rod(c,e,.02,oxide,.011,4);
            }
          }
          for(let k=0;k<6;k++) {
            const x=i?hi-.3-.18*k:lo+.3+.18*k;
            const d=shape(x,.78,s);
            box(d.x,d.y,d.z,.12,.95,.085,wooden?tan():ash(),rand()*.29,rand()*.5,rand()*.46);
          }
        }
      }
      return shape;
    }
    // Shafts, brackets and swept propeller blades. The shafts on each side
    // are staggered. The outboard port shaft on Hiei sits farther aft.
    function screw(x,y,z,r,blades=3,loose=false) {
      if(close)return relicScrew(x,y,z,r,blades,loose);
      const p=v(x,y,z),q=v(x+.36,y,z);
      if(!loose){
      rod(v(x-3.55,y+.45,z*.54),p,.078,iron,.09,10);
      rod(v(x-.71,y+.7,z*.8),v(x-.32,y,z),.091,ash(),.06);
      rod(v(x-.49,y+.54,z*1.21),v(x-.32,y,z),.079,ash(),.052);
      rod(v(x-.57,y+.08,z*.93),p,.108,bronze,.112,10);
      }
      rod(p,q,.16,0xb7915d,.065,14);
      for(let i=0;i<blades;i++) {
        const a=tau*i/blades+.61*z;
        const at=(d,t,w)=>v(x+.125+w,y+cos(a+t)*d*r,z+sin(a+t)*d*r);
        let last=[at(.15,-.31,.035),at(.15,.34,-.035)];
        for(let k=1;k<=8;k++) {
          const t=k/8,d=.15+.85*t, width=.045+.38*sin(PI*t)**.48;
          const next=[at(d,t*.45-width,.087),at(d,t*.45+width,-.087)];
          quad(last[0],next[0],next[1],last[1],0xc9995b);
          rod(next[0],last[0],.013,bronze,.014,4);last=next;
        }
      }
    }
    // The two sides turn in opposite directions. Closed, pitched blades join a
    // tapered boss and a pair of support struts, all in the hull's own frame.
    function relicScrew(x,y,z,r,blades,loose){
      const side=z<0?-1:1,metal=0x776748,verdigris=0x647064;
      const boss=(t,h=0,l=0)=>v(x+t,y+h,z+l);
      if(!loose){
        const start=v(x-3.28,y+.44,z*.48),end=boss(.025);
        rod(start,end,.096,0x534e42,.066,12);
        for(const t of [.25,.77,.91]){
          const a=start.clone().lerp(end,t),b=start.clone().lerp(end,t+.029);
          rod(a,b,.098,t>.8?verdigris:bronze,.103,12);
        }
        const base=boss(-.34,.041,-z*.055),joint=boss(-.233,.04,-z*.039);
        rod(boss(-.54,.066,-z*.081),boss(-.11,.018,-z*.018),.114,verdigris,.106,10);
        for(const j of sides){
          const a=boss(-1.08,.82,-.36*z+j*.21),b=boss(-.53,.86,-.38*z+j*.21);
          const shift=v(0,.012,.06);
          quad(base,joint,b,a,iron);quad(a,b,b.clone().add(shift),a.clone().add(shift),bronze);
          rod(a,base,.054,verdigris,.035,5);rod(b,joint,.047,metal,.031,5);
          rod(a,b,.087,iron,.052,7);
        }
      }
      rod(boss(-.08),boss(.21),r*.25,metal,r*.28,16);
      rod(boss(.21),boss(.31),r*.28,verdigris,r*.196,16);
      rod(boss(.31),boss(.364),r*.196,metal,r*.052,12);
      for(let k=0;k<10;k++){
        const a=tau*k/10,p=boss(.226,.246*r*cos(a),.246*r*sin(a));
        rod(p,p.clone().add(v(.023,0,0)),.012,0x93805c,.01,4);
      }
      for(let i=0;i<blades;i++){
        const a=tau*i/blades+.48*z;
        const bent=id==='musashi'&&i===0;
        const p=(k,j,b)=>{
          const t=k/9,u=j/2-1,d=.185+.815*t;
          const pitch=side*(.69-.42*t),section=.135+.48*sin(t*PI)**.58;
          const angle=a+side*t*t*.38+u*section;
          const radius=r*d*(1-.074*u*u);
          const axial=.112+r*(u*pitch*.44+.04*t+.026*(1-u*u)+b*.026*(1.26-t));
          return boss(axial-(bent?.146*t**4:0),radius*cos(angle),radius*sin(angle));
        };
        for(let k=0;k<9;k++){
          for(let j=0;j<4;j++)for(const b of sides){
            const c=k<2?0x585541:j===0||j===3?0x92805e:k%3===1?0x806e4e:0x796f55;
            quad(p(k,j,b),p(k,j+1,b),p(k+1,j+1,b),p(k+1,j,b),c);
          }
          for(const j of [0,4])quad(p(k,j,-1),p(k+1,j,-1),p(k+1,j,1),p(k,j,1),metal);
        }
        for(let j=0;j<4;j++)quad(p(9,j,-1),p(9,j,1),p(9,j+1,1),p(9,j+1,-1),verdigris);
      }
    }
    // Narrow metal ridges follow the skin rather than floating above a box.
    function rivetedSkin(skin,x0,x1,d,s,n){
      for(let i=0;i<n;i++){
        const p=skin(mix(x0,x1,i/n),d,s),q=skin(mix(x0,x1,(i+1)/n),d,s);
        const lift=v(0,-.012,.016*s);
        quad(p,q,q.clone().add(lift),p.clone().add(lift),0xa58264);
        if(i%11===0)continue;
        for(let j=0;j<4;j++){
          const r=p.clone().lerp(q,(j+.5)/4).add(lift);
          rod(r,r.clone().add(v(0,-.006,.009*s)),.009,bronze,.006,4);
        }
      }
    }
    function kongou() {
      const hiei=id==='hiei';
      pose(0,2.04,0,PI,0,hiei?-.012:.013);
      const skin=hull({lo:-8.64,hi:10,beam:2.08,h:2.21,bow:false,slash:hiei?-1.15:-.58,rows:14,portholes:2});
      for(const s of sides) {
        screw(7.72,.16,s*.54,.55);
        screw(hiei&&s===1?6.48:5.93,.19,s*1.37,.55);
        const a=hiei?.26:s===1?-1.2:.17;
        // Rudder faces rise above the upturned stern.
        rod(v(8.47,-.28,s*.53),v(8.47,1.38,s*.53),.094,iron,.117);
        const edgePts=[[-.19,1.01],[-.21,.02],[-.08,-.19],[.59,-.23],[.85,-.12],[.92,.18],[.85,.83]];
        const rudder=(k,d)=>{
          const [x,y]=edgePts[k];
          return v(8.47+x*cos(a)+d*sin(a),y,s*.53-x*sin(a)+d*cos(a));
        };
        for(let k=0;k<edgePts.length;k++){
          const next=(k+1)%edgePts.length;
          for(const side of sides) {
            const d=.065*side;
            tri(v(8.47+.26*cos(a)+d*sin(a),.36,s*.53-.26*sin(a)+d*cos(a)),rudder(k,d),rudder(next,d),0x985e42);
          }
          quad(rudder(k,.065),rudder(k,-.065),rudder(next,-.065),rudder(next,.065),edge);
          rod(rudder(k,.066),rudder(next,.066),.012,bronze);
        }
        for(let i=0;i<6;i++) {
          let x=-7.42+i*1.42;
          const p=skin(x,.41,s);
          box(x,p.y,p.z,.76,.074,.12,0x6e5a49,.1,0,.04);
          for(let k=0;k<5;k++)box(x-.30+k*.15,p.y,p.z+.07*s,.048,.056,.025,dark);
        }
        // Long seams and bilge keels draw the eye along the surviving section.
        for(let k=0;k<29;k++) {
          const x=-8.05+k*.45;
          const p=skin(x,.23,s),q=skin(x+.45,.23,s);
          const out=v(0,-.095,.09*s);
          quad(p,q,q.clone().add(out),p.clone().add(out),0xb0784f);
          rod(p.clone().add(out),q.clone().add(out),.019,edge,.021,4);
        }
        for(let i=0;i<35;i++) {
          const p=skin(-8.6+rand()*12.1,.115+rand()*.4,s);
          const k=.03+rand()*.10;
          rod(p,p.clone().add(v(0,-k,k*s)),k*.8,pick([edge,iron,oxide,0xba9168]),k*.3);
        }
      }
      for(let i=0;i<12;i++) {
        const x=-7.97+i*.89;
        const z=i%2?.11:-.11;
        box(x,-.013,z,.76,.058,.38,ash());
        for(let k=0;k<3;k++)rod(v(x-.24+k*.24,-.05,z),v(x-.24+k*.24,-.08,z),.035,edge);
      }
      for(const s of sides){
        shatter(skin(-8.6,.1,s),skin(-8.6,.8,s),v(-.52,-.21,s*.22),11);
        for(let i=0;i<24;i++){
          const a=skin(-8.1+rand()*5.88,.11+.41*rand(),s);
          const b=a.clone().add(v(.092,-.04,s*.032));
          rod(a,b,.049,oxide,.024,4);
        }
      }
      if(!hiei){
        // The chain crossing Kirishima's inverted hull hangs down both sides.
        let last;
        for(let i=0;i<=86;i++){
          const t=2*i/86-1,d=abs(t)**1.85;
          const p=skin(4.3+t*.76,d,t<0?-1:1);
          p.y-=.088;p.z+=.088*t;
          if(last)rod(last,p,.034,iron,.034,5);
          box(p.x,p.y,p.z,.106,.07,.116,i%2?bronze:oxide,i%2*1.5,.1,.16);
          last=p;
        }
      }else{
        shatter(skin(-7.85,.08,-1),skin(-7.85,.06,1),v(-1.41,-.41,.21),17);
        for(const s of sides){
          rivetedSkin(skin,-6.64,5.32,.109,s,26);
          rivetedSkin(skin,-6.64,6.92,.38,s,26);
          for(let i=0;i<21;i++){
            const x=-6.79+i*.6;
            const a=skin(x,.052,s),b=skin(x,.17,s);
            const c=skin(x+.048,.17,s),d=skin(x+.048,.052,s);
            quad(a,b,c,d,0x4e4337);
            if(i%2)rod(a,b,.012,0x9a7a58,.009,4);
          }
          for(let j=0;j<6;j++){
            const a=skin(-8.61,.091+j*.123,s),b=skin(-8.61,.207+j*.122,s);
            const c=a.clone().add(v(-.25,.12,-s*.38));
            quad(a,b,c.clone().add(v(0,.18,.03*s)),c,ash());
            rod(a,c,.029,bronze,.017,4);
          }
          // Tapered skeg, rudder hinge collars and narrow seams in the rudder plate.
          const r=v(8.47,.27,.53*s);
          rod(r.clone().add(v(-.91,.22,0)),r.clone().add(v(0,.36,0)),.058,iron,.116,7);
          for(let j=0;j<4;j++){
            const a=.092+j*.21;
            rod(v(8.47,a,s*.53),v(8.47,a+.077,s*.53),.126,bronze,.119,9);
            rod(v(8.52,a,.53*s+.079),v(9.2,a+.011,.53*s-.109),.015,iron,.012,4);
          }
        }
        for(let j=0;j<13;j++){
          const z=-1.92+.31*j;
          const a=v(-7.91-.5*z,.18+rand()*.34,z),b=a.clone().add(v(-.66,.13,z*.19));
          const c=b.clone().add(v(-.16,-.32,.08));
          rod(a,b,.046,0x60493b,.024,5);rod(b,c,.031,iron,.018,4);
          if(j%3===0)tri(a,b,c,0x804e39);
        }
      }
      // Splayed plate ends and a scattering of framing outside the break.
      pose();
      for(let j=0;j<23;j++){
        const z=(rand()-.5)*4.5;
        box(-9+rand()*1.35,.16+rand()*.29,z,.55+rand()*1.65,.09,.12+rand()*.37,ash(),rand(),rand(),rand()-.48);
      }
    }

    function deckHouse(x,y,z,l,h,w,slope=0,windows=true) {
      box(x,y+h/2,z,l,h,w,ash(),slope,0);
      box(x,y+h-.012,z+h*sin(slope)*.5,l+.08,.06,w+.05,edge,slope,0);
      if(windows)for(const s of sides){
        const n=Math.floor(l/.245);
        const offset=w*.5+.01;
        for(let i=0;i<n;i++) {
          if(rand()<.05)continue;
          box(x-l*.5+(i+.5)*l/n,y+.57*h-s*offset*sin(slope),z+s*offset*cos(slope)+.07*h*sin(slope),
              .145,h*.46,.025,dark,slope);
        }
      }
    }
    function moorings(start,finish,y,z) {
      for(const s of sides){
        const p=v(start,y,s*z*.56),q=v(finish,y,s*z);
        rod(p,q,.027,dark,.022);
        for(let i=1;i<16;i++) {
          const a=p.clone().lerp(q,i/16);
          box(a.x,y+.026,a.z,.085,.045,.04,oxide,i%2*1.57,.39);
        }
        for(const a of [p,q]) {
          rod(a,a.clone().addScaledVector(up,.14),.12,iron,.086,11);
          rod(a.clone().addScaledVector(up,.14),a.clone().addScaledVector(up,.18),.139,edge,.14,11);
        }
      }
    }
    function brokenTruss(a,b,width) {
      const off=v(0,width,0);
      rod(a,b,.049,iron,.031);
      rod(a.clone().add(off),b.clone().add(off),.047,oxide,.019);
      for(let i=0;i<10;i++){
        const p=a.clone().lerp(b,i/10),q=a.clone().lerp(b,(i+1)/10);
        if(i%2)p.add(off);else q.add(off);
        rod(p,q,.022,edge,.02,4);
      }
    }
    function cruiser(){
      const b=id==='bismarck',au=id==='canberra';
      const d=b?1.02:au?1.28:1.35;
      const w=b?1.6:1.15;
      pose(0,-.24,0,b?.007:au?-.047:.029);
      hull({beam:w,h:d,stern:!b,hi:b?9.53:10,rails:true,flare:.28,portholes:au?2:1});
      moorings(-8.65,-7.1,d+.18,w*.32);
      for(const x of (b||au?[-6.24,-4.3,4.4,6.4]:[-6.17,-4.3,5.8])){
        const raised=abs(x)<5;
        const r=b?.72:au?.46:.56;
        if(raised)box(x,d+.13,0,2,.31,r*2.12,ash());
        deckRing(v(x,d+.06,0),r,raised?.44:.22,b?edge:iron);
        if(!b) {
          const u=d+(raised?.61:.39);
          box(x,u,0,r*1.72,.41,r*1.7,ash(),.042,.15,x<0?.056:-.06);
          box(x,u+.21,0,r*1.67,.05,r*1.68,edge,.042,.15);
          for(let i=-1;i<=1;i+=au?2:1) {
            const a=v(x,u,i*.144);
            const t=x<0?-1:1;
            rod(a,a.clone().add(v(1.57*t,-.145,-.24*t)),.078,iron,.043,7);
          }
        }
      }
      deckHouse(-.03,d,0,6.6,.435,w*1.25,au?-.11:.035);
      const l=au?-.55:-.05;
      deckHouse(-2.29,d+.4,0,1.93,.6,w*.94,l);
      deckHouse(-2.29,d+(au?.71:.96),au?-.93:0,1.23,.28,w*.83,l);
      deckHouse(-2.24,d+(au?.47:1.22),au?-1.44:.02,1.4,.265,w*1.01,au?-1.16:l);
      deckHouse(2.47,d+.42,.016,1.38,.6,w*.77,-.09,false);
      if(b) {
        deckRing(v(-2.32,d+1.49,.019),.45,.42);
        rim(-2.32,d+1.91,.019,.403,15,bronze);
        for(const x of [-6.24,-4.3,4.4,6.4]){
          rim(x,d+(abs(x)<5?.50:.28),0,.648,22,iron);
          const y=d+(abs(x)<5?.53:.31);
          for(let k=0;k<4;k++){
            const a=rand()*tau;
            rod(v(x+.53*cos(a),y,.53*sin(a)),v(x+.27*cos(a),y+.055,.27*sin(a)),.023,oxide);
          }
        }
        shatter(v(9.15,d,-1.23),v(9.15,d,1.23),v(.75,-.52,.21),16);
        shatter(v(-2.79,d+1.43,.83),v(-1.54,d+1.43,.83),v(.22,-.27,.51),8);
        for(const s of sides){
          brokenTruss(v(.42,d+.79,s*.46),v(2.93,d+.17,s*.87),.104);
          for(const x of [-2.81,0,2.81]){
            for(const z of [-.083,.083])rod(v(x,d+.34,s*1.14+z),v(x+(x<0?-.72:.72),d+.28,s*1.289+z),.036,iron,.021);
          }
        }
        for(const s of sides)for(const x of [-2.81,0,2.81]) {
          deckRing(v(x,d,s*1.14),.3,.16,bronze);
          box(x,d+.34,s*1.14,.61,.35,.51,iron,.078,.21);
        }
      }
      for(const x of (au?[-1,.45,1.58]:b?[.32]:[-.65,1.15])){
        deckRing(v(x,d+.42,0),b?.52:.37,.36,iron);
        for(let j=0;j<11;j++) {
          const a=j*tau/11,r=b?.49:.33;
          const p=v(x+cos(a)*r,d+.74,sin(a)*r);
          rod(p,p.clone().add(v(.062,rand()*.36,.008)),.031,oxide,.011,4);
        }
      }
      brokenTruss(v(-2.61,d+(au?.95:1.26),0),v(.89,d+.51,au?-1.45:1.19),.28);
      brokenTruss(v(2.08,d+.75,.14),v(4.2,.12,2.15),.19);
      for(let i=0;i<34;i++) {
        const x=(rand()-.5)*6.6,s=pick(sides),z=s*(.64+rand()*.3);
        box(x,d+.21,z,.31+rand()*.6,.14,.17,ash(),rand(),rand(),rand()*.88-.33);
      }
    }
    // Continuous plating on the stem and the curved nose of the bulbous bow.
    function battleshipBow(skin,x0,end,h){
      const tip=x0-.125;
      const bulb=(i,j)=>{
        const t=i/11,a=tau*j/17,r=.525*sqrt(1-(1-t)**2);
        return v(tip+1.98*t,.357+.126*t+sin(a)*r*.85,cos(a)*r);
      };
      for(let i=0;i<11;i++)for(let j=0;j<17;j++){
        const a=bulb(i,j),b=bulb(i,j+1),c=bulb(i+1,j+1),d=bulb(i+1,j);
        quad(a,b,c,d,pick([0x724937,0x774d3b,0x79523e]));
        if(i===3||i===7)rod(a,b,.012,bronze,.013,4);
      }
      for(const s of sides){
        for(const d of [.32,.71,.962])rivetedSkin(skin,x0+.14,end-.3,d,s,22);
        for(let j=0;j<19;j++){
          const x=x0+.085+j*.117,a=skin(x,1,s),b=skin(x+.117,1,s);
          const p=a.clone().multiply(v(1,1,.41)).add(v(0,.029,0));
          const q=b.clone().multiply(v(1,1,.41)).add(v(0,.029,0));
          rod(p,q,.019,iron,.017,5);
          const mid=p.clone().lerp(q,.36);
          rod(mid,mid.clone().lerp(q,.71),.03,j%2?bronze:0x453c32,.029,6);
        }
        for(let i=0;i<5;i++){
          const x=-7.47+.281*i,p=skin(x,1,s),z=p.z*.81;
          const a=v(x,p.y+.002,z),b=v(x,p.y+.097,z);
          rod(a,b,.057,iron,.052,8);rod(b,b.clone().add(v(0,.026,0)),.071,bronze,.071,8);
        }
        const p=skin(x0+.481,.816,s);
        rod(p,p.clone().add(v(.03,0,.082*s)),.107,0x684537,.098,11);
        const q=p.clone().add(v(.03,0,.083*s));
        rod(q,q.clone().add(v(.01,0,.021*s)),.071,0x2a2c29,.064,10);
        // Seams flanking the foremost barbette and low coamings.
        for(let k=0;k<8;k++){
          const x=-6.66+.359*k;
          rod(v(x,h+.029,s*.894),v(x+.358,h+.031,s*.894),.013,bronze,.013,4);
          if(k%2===0)box(x,h+.068,s*1.117,.21,.121,.26,ash(),.026,.033);
        }
      }
      for(const x of [-7.79,-7.41]){
        rod(v(x,h+.077,-.38),v(x,h+.077,.38),.077,iron,.077,9);
        for(let j=0;j<7;j++){
          const z=-.337+j*.105;
          rod(v(x,h+.077,z),v(x,h+.077,z+.035),.109,bronze,.112,11);
        }
      }
    }
    // Angled, rounded trailing edge, paired cheeks on the stock and welded panel joins.
    function heavyRudder(x,y,scale){
      const outline=[[-.26,.52],[-.23,-.23],[-.14,-.32],[.57,-.29],[.73,-.16],[.79,.06],[.69,.58],[.54,.66],[.05,.69]];
      const p=(a,b,s)=>v(x+scale*a,y+scale*(b+.174*a),scale*(s*(.071-.048*max(0,a))+.092*a));
      for(let i=0;i<outline.length;i++){
        const a=outline[i],b=outline[(i+1)%outline.length];
        for(const s of sides)tri(p(.11,.22,s),p(...a,s),p(...b,s),i%2?0x73503f:0x804e35);
        quad(p(...a,-1),p(...a,1),p(...b,1),p(...b,-1),0x534635);
      }
      for(const s of sides)for(let k=0;k<6;k++){
        const h=-.18+.135*k;
        rod(p(-.19,h,s),p(.656,h,s),.016*scale,0x967353,.011*scale,4);
      }
      rod(p(-.13,-.31,0),p(-.13,1.22,0),.093*scale,iron,.105*scale,11);
      for(const h of [.12,.53,.78])rod(p(-.13,h,0),p(-.13,h+.08,0),.119*scale,bronze,.118*scale,12);
    }
    function yamato(){
      // An oblique bow and a separate overturned afterbody. Their spacing
      // here is compressed to show both outlines from one viewpoint.
      pose(-.19,.76,.08,-50*PI/180,-.058,.045);
      const bow=hull({lo:-9.6,hi:-2.75,beam:1.5,h:1.58,stern:false,flare:.31,rails:true});
      moorings(-8.76,-7.32,1.69,.37);
      battleshipBow(bow,-9.6,-2.75,1.58);
      deckRing(v(-4.85,1.55,0),.77,.43,ash());
      chrysanthemum(-9.53,1.52,.171);
      shatter(bow(-9.21,.71,1),bow(-9.17,.98,1),v(-.18,-.08,.19),5);
      for(const s of sides){
        anchor(bow(-9.03,.74,s),s,1.09);
        const p=bow(-2.81,.54,s),q=bow(-2.81,1,s);
        shatter(p,q,v(.62,-.24,s*.13),8);
      }
      rim(-4.85,1.984,0,.689,22,bronze);
      for(let i=0;i<7;i++)rod(v(-7.24+i*.16,1.61,-.61),v(-7.28+i*.16,1.68,.55),.057,ash());
      // The Kure survey distinguishes a middle section from the stern.
      pose(-.01,1.12,-.51,PI-.25,.13,.081);
      const mid=hull({lo:-.64,hi:1.47,bow:false,stern:false,h:1.52,beam:1.38,portholes:0,rows:10});
      shatter(mid(.64,.03,-1),mid(.64,.03,1),v(-.96,-.29,.13),12);
      pose(0,1.73,.53,PI,-.058,-.027);
      const skin=hull({lo:2.71,hi:9.81,bow:false,h:1.9,beam:1.61,rows:12});
      // A closed, irregular patch for the large rupture aft to starboard.
      const patch=(x,d)=>skin(x,d,-1).add(v(0,-.029,-.046));
      const centre=patch(4.72,.26),border=[];
      for(let i=0;i<26;i++) {
        const a=i*tau/26;
        border.push(patch(4.72+cos(a)*(1.08+rand()*.35),.26+sin(a)*(.133+rand()*.06)));
      }
      for(let i=0;i<border.length;i++) {
        const a=border[i],b=border[(i+1)%border.length];
        tri(centre,a,b,0x2e3030);
        rod(a,b,.052,ash(),.043);
        rod(a,a.clone().add(v(.069,-.14*rand(),-rand()*.15)),.053,oxide,.014);
      }
      for(const s of sides) {
        screw(8.38,.28,s*.47,.38);
        screw(7.36,.31,s*1.05,.39);
      }
      heavyRudder(8.84,.169,1.12);heavyRudder(7.04,.161,.614);
      for(const s of sides){
        rivetedSkin(skin,3.45,8.7,.144,s,24);
        rivetedSkin(skin,3.23,8.82,.511,s,24);
      }
      shatter(skin(2.76,.05,-1),skin(2.76,.05,1),v(-.68,-.51,.14),18);
      pose();
      for(let i=0;i<40;i++)box(-2.38+3.55*rand(),rand()*.51,(rand()-.5)*3.6,.12+rand()*.92,.155,rand()*.56,ash(),rand(),rand(),rand());
      // Three overturned turret assemblies. Their guns are buried; No. 2 is split.
      const drum=(x,z,base,split)=>{
        pose(x,.112,z,rand()*.2-.09,rand()*.76-.36,rand()*.16-.08);
        let y=0;
        if(base){
          rod(v(0,-.19,0),v(0,.27,0),.883,iron,.72,9);
          box(-.23,.019,0,1.36,.35,1.22,ash(),.06,.01);
          y=.255;
        }
        if(split){
          deckRing(v(0,y,0),.651,.074,edge);
          shatter(v(-.42,y+.07,.31),v(.41,y+.07,.31),v(0,.21,.24),7);
          return;
        }
        deckRing(v(0,y,0),.669,.405,ash());
        deckRing(v(0,y+.39,0),.612,.219,bronze);
        rim(0,y+.61,0,.556,20,iron);
        for(let i=0;i<14;i++){
          const a=tau*i/14,p=v(.68*cos(a),y,.68*sin(a)),q=v(.61*cos(a),y+.56,.61*sin(a));
          rod(p,q,.032,edge,.027,5);
        }
        for(const s of sides)rod(v(-.39,y+.62,s*.24),v(.39,y+.62,s*.24),.029,iron);
        for(let i=0;i<8;i++){
          const a=tau*i/8,p=v(.477*cos(a),y+.626,.477*sin(a));
          rod(p,v(.207*cos(a),y+.658,.207*sin(a)),.029,bronze,.026,5);
          rod(p,p.clone().add(v(0,.023,0)),.046,iron,.041,6);
        }
        deckRing(v(0,y+.62,0),.205,.061,bronze);
      };
      drum(-4.38,1.47,true,false);
      drum(-2.58,1.99,true,true);drum(-1.54,.42,false,false);
      drum(.24,1.89,true,false);
    }
    function britannic() {
        pose(.01,1.05,-1.58,-85*PI/180,PI,.012);
        const shell=hull({lo:-7.24,beam:1.13,h:1.87,bow:false,rails:true,portholes:3,rows:14});
        for(const s of sides)screw(8.55,.43,s*.56,.46,3);
        screw(9.25,.42,0,.395,4);
        moorings(7.61,8.86,1.88,.41);
        deckHouse(0,1.87,0,13,.32,1.94,.003);
        deckHouse(-.28,2.19,0,11.88,.3,1.73);
        deckHouse(-.55,2.49,0,10.56,.22,1.56);
        for(let i=0;i<4;i++)deckRing(v(-4.4+i*2.72,2.69,0),.35,.115);
        for(const s of sides)for(const x of [-5.4,-4.93,-2.62,.68,3.53,5.1]) {
          const a=v(x,2.59,s*.7),b=v(x+.045,3.19,s*.8),c=v(x+.16,3.31,s*.49);
          rod(a,b,.047,ash(),.032);rod(b,c,.032,edge,.028);
          rod(a,c,.026,iron,.022);
        }
        for(const s of sides){
          for(const x of [-5.4,-4.93,-2.62,.68,3.53,5.1]){
            const p=v(x+.045,3.19,s*.8),q=v(x+.4,2.67,s*.7);
            rod(p,q,.025,bronze,.019);rod(p,v(x+.4,3.11,s*.78),.018,iron);
            growth(p,.076);
          }
          shatter(shell(-7.18,.62,s),shell(-7.18,1,s),v(-.38,.095,-s*.13),8);
          for(let i=0;i<72;i++)growth(shell(-6.66+rand()*15,.55+.45*rand(),s),.107);
        }
        for(let i=0;i<14;i++){
          const z=-1+i*.15;
          rod(v(-6.61,1.83,z),v(-7.54,1.69,z+.22),.047,ash(),.025,5);
        }
        brokenTruss(v(-6.47,2.22,.71),v(-7.85,1.81,.68),.11);
        pose(-.08,.84,-1.62,-1.16,PI-.055,.009);
        hull({lo:-9.81,hi:-7.05,beam:.95,h:1.83,stern:false,flare:.17,rails:true,portholes:2});
        moorings(-9.31,-8.04,1.9,.34);
    }
    function timber() {
      if(id==='mars') {
        pose(.02,.59,-2.22,-1.11,PI,.011);
        const skin=hull({lo:-9.4,hi:9.9,beam:2.08,h:2.75,bow:false,wooden:true,round:true,portholes:0,rows:15});
        for(let i=0;i<19;i++) {
          const x=-8.96+i*.93;
          const a=skin(x,1,1),b=skin(x,1,-1);
          rod(a,b,.085,tan(),.085,4);
          for(const s of sides) {
            const p=skin(x,.82,s);
            box(x,p.y,p.z,.36,.32,.08,dark,.18*s,0);
            if(i%4===2)rod(p,p.clone().add(v(0,.05,s*.32)),.113,iron,.087,8);
          }
        }
        for(let i=0;i<6;i++)box(7.16,2.83+i*.157,0,3.88-i*.16,.158,2.77-i*.16,tan(),.089,.04);
        for(let j=0;j<17;j++) {
          const x=-8.73+j*.817,z=(rand()-.5)*2.12;
          box(x,2.77,z,.35+rand()*.47,.055,.63+rand()*.97,0x503f32);
          box(x+.32,2.83,z,.133,.15,1.84,tan(),rand()*.26,rand()*.17);
        }
        for(let j=0;j<20;j++){
          const x=-8.38+rand()*15.71;
          box(x,2.95+rand()*.39,(rand()-.5)*2.8,rand()*2.08+1.23,.113,.194,tan(),rand(),rand()*.34,rand()*.23);
        }
        return;
      }
      pose(0,1.55,-1.35,1.37,0,-.025);
      const skin=hull({beam:1.93,h:1.78,wooden:true,round:true,portholes:0,rows:12,flare:1.15});
      for(let i=0;i<16;i++) {
        const x=-6.92+i*.914;
        const p=skin(x,1,1),q=skin(x,1,-1);
        box(x,p.y+.08,0,.35,.17,p.z-q.z,tan());
        for(const s of sides) {
          const a=skin(x,.17,s),b=skin(x,1,s);
          rod(a,b,.11,0x6a5239,.087);
        }
      }
      for(const s of sides) {
        const a=v(6.52,2.69,s*1.37),b=v(8.95,.51,s*1.62);
        rod(a,b,.103,tan(),.129);
        box(8.97,.47,s*1.62,1.54,.72,.135,tan(),.03,0,-.71);
      }
      rod(v(-.78,1.75,.03),v(5.82,3.95,.65),.186,0x876542,.096,9);
      rod(v(-8.65,2.1,0),v(-9.81,3.51,0),.22,tan(),.121);
      rod(v(8.24,1.74,0),v(9.92,3.03,0),.226,tan(),.126);
    }
    function jars() {
      // Schematic exposure of a few timbers and amphorae on the rock slope.
      for(let i=0;i<9;i++) {
        box(.33+rand()*1.73,.055,-1.33+.3*i,10.35+3.85*rand(),.23,.29,tan(),.06,-.04,.013);
      }
      for(let i=0;i<12;i++){
        const x=-3.88+i*.89;
        box(x,.16,0,.21,.19,3.1+rand()*.5,tan(),.11,.026);
      }
      for(let j=0;j<17;j++) {
        const x=-7.58+j*.85;
        pose(x,(x < -4.3?.22:.42)+rand()*.09,(rand()-.5)*2.61,rand()-.5,rand()*tau,rand()*1.46);
        const rim=pick([0xc28b63,0xc4956d,0xb27f5d,0xac7852]);
        const profile=[[-.58,.048],[.03,.395],[.27,.35],[.4,.15],[.69,.141],[.735,.19],[.82,.19]];
        for(let i=1;i<profile.length;i++) {
          const [ya,ra]=profile[i-1],[yb,rb]=profile[i];
          rod(v(0,ya,0),v(0,yb,0),ra,rim,rb,13);
        }
        rod(v(0,.821,0),v(0,.837,0),.13,dark,.13,12);
        for(const s of sides) {
          const a=v(0,.678,s*.137),b=v(0,.57,s*.345),c=v(0,.255,s*.314);
          rod(a,b,.048,rim);rod(b,c,.056,rim);
        }
      }
    }
    // Features of surveyed wrecks. Relative spacing is compressed to fit the viewport.
    function carrier(){
      const kaga=id==='kaga',lex=id==='lexington',akagi=id==='akagi',hornet=id==='hornet';
      const a=lex?-5.3:-9.47,b=lex?5.18:hornet||kaga?8.28:9.57;
      const w=kaga?1.58:lex?1.49:1.27,h=kaga?1.54:1.72;
      pose(0,kaga?-.44:-.28,0,id==='yorktown'?-.18:0,0,kaga?.058:0);
      const carrierSkin=hull({lo:a,hi:b,bow:!lex,stern:!lex&&!hornet&&!kaga,beam:w,h,portholes:2,rows:13,flare:.14,rails:kaga});
      if(kaga){
        for(const s of sides)for(let i=0;i<4;i++){
          const x=2.7+i*1.02;
          box(x,1.34,s*1.47,.77,.46,.28,ash());box(x,1.36,s*1.62,.45,.19,.04,dark);
        }
        for(let j=0;j<29;j++){
          const x=rand()*12-5,z=(rand()-.5)*2;
          box(x,h+.13,z,rand()*.82+.23,.12,rand()*.62+.21,ash(),rand()*.62,rand(),rand()*.43);
        }
        for(let x=-5;x<=6;x+=.69){
          box(x,h+.125,.29*rand(),.094,.17,1.83+rand()*.75,iron,.19*rand(),.17*rand(),rand()*.21);
          const z=rand()*1.67-.81;
          box(x,h+.2,z,.53+rand(),.108,.61,ash(),rand()*.48-.24,.35*rand(),rand()*.32-.21);
        }
        moorings(-8.91,-7.61,h+.1,.43);
        for(const s of sides){
          for(let i=0;i<7;i++){
            const x=-5.23+i*1.54;
            const p=carrierSkin(x,1,s),q=carrierSkin(x+1.12,1,s);
            shatter(p,q,v(-.16,.29+rand()*.33,s*.42),7);
          }
          for(let i=0;i<4;i++){
            const x=2.7+i*1.02;
            rod(v(x,1.36,s*1.59),v(x+.32,1.26,s*2.21),.051,iron,.031);
          }
        }
        shatter(v(8.11,h,-1.38),v(8.11,h,1.38),v(.94,-.45,.14),14);
        pose(.02,.03,-2.14,.12,.046);
        box(1,.064,0,5.98,.135,1.21,iron);
        for(let i=0;i<17;i++)box(-1.81+i*.341,.157,.01,.055,.065,1.17,edge);
        shatter(v(-1.97,.15,-.48),v(-1.97,.15,.48),v(-.75,.21,.12),9);
        return;
      }
      const deck=2.35;
      deckHouse((a+b)*.5,h,0,b-a-2,deck-h,2.22,0,false);
      for(const s of sides){
        for(let x=a+1.32;x<b-1.01;x+=.49) {
          box(x,h+.35,s*1.118,.32,.34,.048,dark);
          rod(v(x,h,s*1.07),v(x,deck,s*1.56),.037,bronze);
        }
      }
      if(akagi){
        chrysanthemum(-9.39,h-.16,.162);
        for(const s of sides){
          anchor(carrierSkin(-8.76,.85,s),s,.91);
          brokenTruss(v(-8.99,deck-.22,.28*s),v(-7.21,deck-.25,1.21*s),.179);
        }
        // Open lift wells and a torn patch aft of amidships. No painted flight markings.
        for(let j=0;j<66;j++){
          const x=mix(a,b,(j+.5)/66),step=(b-a)/66;
          const gap=abs(x-2.11)<1.23,well=abs(x+5.64)<.68||abs(x+.52)<.57||abs(x-5.65)<.65;
          const cut=gap?.48+rand()*.68:well?.64:0;
          const w=1.56-.44*max(0,abs(x)-8.34);
          box(x,deck-.027,0,step,.061,2*w,dark);
          for(const s of sides){
            const z=(w+cut)*.5*s;
            if(w<=cut)continue;
            box(x,deck+.071,z,step+.004,.112,w-cut,j%5?ash():edge,gap?rand()*.42-.25:0);
            if(cut){
              const p=v(x-step*.5,deck+.128,s*cut),q=v(x+step*.5,deck+.128,s*cut);
              rod(p,q,.029,iron);
              if(gap)shatter(p,q,v(.15,.31,-s*.27),2);
            }
          }
        }
        brokenTruss(v(.58,deck+.11,-.65),v(2.35,deck+.22,.43),.14);
        shatter(v(-2.37,deck+.58,1.52),v(-1.18,deck+.52,1.53),v(.22,-.29,.37),7);
      }else for(let i=0;i<56;i++){
        const x=mix(a,b,(i+.5)/56),width=(b-a)/56+.005;
        const notch=akagi&&(abs(x-1)<.8||abs(x+3)<.53)||id==='wasp'&&abs(x-1.4)<.63;
        const span=notch?1.85+rand()*.54:3.17-.6*max(0,abs(x)-8);
        box(x,deck,notch?-.48:0,width,.13,span,i%4?ash():edge,notch?.15*rand():0);
        if(!notch&&i%5!==0)box(x,deck+.068,0,width,.012,.047,drift);
        if(!notch&&i%5===0)for(const s of sides)box(x,deck+.072,s*1.18,width,.01,.046,drift);
      }
      if(!lex){
        const s=akagi?1:-1;
        deckHouse(-1.44,deck+.06,s*1.33,akagi?1.42:3.06,.43,.7,akagi?.27:0);
        deckHouse(-1.89,deck+.5,s*1.33,1.04,.37,.73,akagi?.34:0);
        if(!akagi){
          deckRing(v(-.59,deck+.46,s*1.33),.31,.73);
          if(!hornet)brokenTruss(v(-2,deck+.81,s*1.34),v(-2.04,deck+1.95,s*1.32),.19);
        }
        if(!hornet)for(const side of sides)screw(8.37,.39,side*.53,.39);
      }else{
        pose(-.52,-.33,.33,.08,.21);
        hull({lo:-9.28,hi:-5.72,stern:false,beam:1.26,h:1.6,flare:.28,rails:true});
        pose(.52,.08,.21,-.19,-.19);hull({lo:5.76,hi:9.36,bow:false,beam:1.27,h:1.56,rails:true});
        pose(-1,.1,2.35,.32,.18);deckHouse(0,0,0,2.82,.61,.9);
      }
    }
    function fragments(){
      const two=id==='med-um-el-faroud'||id==='atl-hera'||id==='indianapolis';
      const beam=id==='med-roma'?1.66:1.23;
      pose(.03,-.31,-.18,.04,.11);
      hull({lo:-9.88,hi:two?-2.05:-4.45,beam,h:1.77,stern:false,rails:true,flare:.24,wooden:wood,portholes:wood?0:1});
      moorings(-8.77,-7.24,1.95,.41);
      if(!two){
        pose(-.11,-.31,.32,0,-.09);
        hull({lo:-3.38,hi:3.54,bow:false,stern:false,h:1.49,beam,portholes:1});
        deckRing(v(.94,1.5,0),.53,.31);
        for(let i=0;i<29;i++)box(rand()*5-2.5,1.6+rand()*.31,rand()*2-1,.54,.16,.4,ash(),rand(),rand(),rand());
      }
      pose(.25,-.31,0,-.12,-.18);
      const lo=two?-.73:4.69;
      hull({lo,hi:9.82,bow:false,beam,h:1.67,rails:true,portholes:wood?0:2,wooden:wood});
      deckHouse(two?3.46:6.47,1.67,0,two?4.56:1.66,.65,1.51);
      if(two)deckHouse(2.28,2.32,0,1.65,.56,1.27);
      if(!wood)screw(8.77,.49,0,.46);
      if(id==='pac-furutaka'){pose(-1,.24,2.25,.37,.4);deckHouse(0,0,0,2.12,.61,1.01)}
    }
    function johnston(){
      pose(0,-.12,0);hull({lo:-9.48,hi:8.66,h:1.46,beam:1.24,stern:false,rails:true,flare:.28});
      moorings(-8.26,-6.39,1.58,.4);
      deckHouse(.27,1.46,0,8.6,.49,1.97);
      deckHouse(-1.42,1.95,0,2.71,.74,1.51);
      deckHouse(-1.68,2.69,0,1.52,.41,1.27);
      for(const x of [-5.38,-3.45])deckRing(v(x,x< -4?1.46:1.95,0),.47,.51);
      for(const x of [1.15,3.27])deckRing(v(x,1.95,0),.43,.56);
    }
    // Class illustrations use only a reported side or inclination for orientation.
    function archiveVessel(){
      const kind=site.ship, fishing=kind==='fishing',liner=kind==='passenger',sub=kind==='sub';
      const w=wood?1.95:fishing?2.12:liner?1.30:kind==='naval'?1.06:1.57;
      const h=fishing?2.03:liner?2.06:wood?1.45:1.68;
      const roll=({'pac-atlanta':90,'pac-hirokawa':90,'pac-tsushima':14,'pac-emmons':-90,'pac-yongala':-65,'pac-lermontov':-90,
        'med-lomellina':26,'med-veniero':90,'med-kujawiak':90,'med-zenobia':90,'med-stubborn':-8,'med-polynesien':45,
        'atl-dresden':90,'atl-u352':-45,'atl-unity':13,'north-empress':-65,
        'south-folias':90,'south-liberty':90,'south-loyalty':-90,'south-irako':7,'south-antilla':90}[id]||0)*PI/180;
      if(roll)pose(0,abs(sin(roll))*(sub?.45:w*.86),-abs(sin(roll))*(sub?.77:h*.87),roll,roll<0?PI:0);
      if(id==='north-josephine'){
        pose(0,h-.35,0,PI);hull({h,beam:w,portholes:0});screw(8.49,.47,0,.52);return;
      }
      if(id==='north-portland'){
        hull({h:1.45,beam:1.67,wooden:true,round:true,portholes:0});
        for(let i=-6;i<=6;i++)box(i,1.48,0,.21,.13,2.8,tan());
        for(let s of sides)rod(v(0,1.25,s*1.2),v(0,1.25,s*1.98),.86,iron,.86,16);
        return;
      }
      if(id==='atl-monitor'){
        pose(0,1.13,0,PI);hull({h:1.23,beam:2.11,round:true,portholes:0,rows:14});
        for(let i=-8;i<9;i+=.6)box(i,.11,0,.038,.22,2.23,dark);
        return;
      }
      const mast=(x,y,dx,dy,dz=0)=>{
        const a=v(x,y,0),b=v(x+dx,y+dy,dz);
        rod(a,b,.084,wood?tan():iron,.042,8);
        rod(b.clone().add(v(0,0,-.61)),b.clone().add(v(0,0,.61)),.031,edge);
        for(const s of sides)rod(v(x+s*1.06,y,s*.71),b,.013,dark,.01,4);
      };
      if(sub){
        const rings=[[-10,.06],[-9.83,.38],[-9.3,.67],[-7.6,.91],[-5,1],[3,1],[5.6,.93],[8,.56],[9.45,.15]];
        for(let i=1;i<rings.length;i++){
          const [x,a]=rings[i-1],[b,d]=rings[i];
          rod(v(x,.81,0),v(b,.81,0),a,ash(),d,22);
          rod(v(b-.04,.81,0),v(b,.81,0),d+.018,edge,d+.018,22);
        }
        box(-.25,1.72,0,12.8,.23,.97,iron);
        for(const x of [-.75,.45])rod(v(x,1.83,0),v(x,2.93,0),.46,ash(),.41,16);
        box(-.15,2.37,0,1.22,1.12,.83,iron);
        for(const x of [-.39,.17])rod(v(x,2.9,0),v(x,x>0?3.34:3.74,0),.055,bronze);
        for(const x of [-4.4,3.1,5])deckRing(v(x,1.84,0),.29,.046);
        for(const s of sides){
          for(const x of [-7.1,8])box(x,.93,.89*s,1.09,.1,1.26,iron,0,.17*s);
          screw(8.92,.68,.4*s,.38,3);
          for(let i=0;i<36;i++)box(i*.37-7,1.48,s*.693,.16,.079,.07,dark);
        }
        box(8.65,1.32,0,1.03,1.33,.12,ash(),0,0,-.24);
        return;
      }
      hull({beam:w,h,wooden:wood,round:wood,rails:!wood,flare:wood?.53:.24,portholes:wood||fishing?0:liner?3:1});
      if(wood){
        if(kind==='explorer'){
          if(id==='north-investigator'){
            for(let i=-6;i<=6;i++)box(i,h+.07,0,.18,.14,3.05,wood?tan():ash());
            return;
          }
          deckHouse(2.3,h,0,4.15,.64,2.16);
          deckHouse(2.17,h+.64,0,1.83,.45,1.57);
          if(id==='north-quest')rod(v(-.6,h,0),v(-1.97,h+1.45,0),.32,iron,.27,14);
          if(id==='north-terra-nova'){screw(8.59,.37,0,.52);box(9.26,.83,0,.74,1.14,.11,tan());}
          for(const x of [-5,-.55,5.47])mast(x,h,.24,.57);
          rod(v(-6.51,h+.1,1.45),v(5.23,h+.19,1.62),.115,tan(),.069,10);
          rod(v(-7.75,h+.26,0),v(-11.02,h+.95,0),.14,tan(),.08);
          for(let j=0;j<8;j++)box(-3.64+j*.24,h+.06,0,.21,.13,1.32,tan());
          return;
        }
        for(let i=0;i<13;i++)box(-6.13+i, h+.05,0,.094,.08,3.25,0x624d3c);
        for(const x of [-3,2.7]){deckRing(v(x,h,0),.32,.06,bronze);mast(x,h,.68,1.21)}
        rod(v(-4,h+.36,-.41),v(6.48,h+.22,.91),.138,tan(),.082,10);
        for(let i=0;i<5;i++)box(6.2+i*.39,h+i*.14,0,.46,.17,2.44-i*.29,tan());
        rod(v(-7.99,h+.22,0),v(-10.73,h+1,0),.106,tan(),.061);
        return;
      }
      screw(8.63,.46,0,.54,4);
      moorings(-8.44,-7.07,h+.11,.52);
      if(fishing){
        deckHouse(-2.81,h,0,4.31,1.19,3.28);
        deckHouse(-3.39,h+1.19,0,2.59,.91,2.87);
        mast(-2.55,h+2.07,.26,.84);
        for(const s of sides){
          rod(v(6.48,h,s*1.23),v(5.27,h+2.24,s*1.07),.096,iron);
          rod(v(3.36,h,s*1.19),v(5.27,h+2.24,s*1.07),.06,bronze);
          rod(v(5.27,h+2.24,s*1.07),v(1.33,h+.66,s*.63),.018,dark);
        }
        rod(v(5.27,h+2.24,-1.16),v(5.27,h+2.24,1.16),.071,ash());
        for(let i=-6;i<=6;i++)rod(v(1.33,h+.53,i*.15),v(1.33,h+.53,i*.15+.14),abs(i)===6?.56:.41,abs(i)===6?oxide:bronze);
      }else if(liner){
        for(let i=0;i<3;i++)deckHouse(.35,h+i*.54,0,13.1-i*2.22,.54,2.31-i*.22);
        for(const x of [-1.03,1.54]){
          rod(v(x,h+1.55,0),v(x+.21,h+2.57,0),.48,oxide,.45,16);
          deckRing(v(x+.21,h+2.57,0),.454,.19,dark);
        }
        mast(-6.86,h,.34,2.13);
      }else if(kind==='naval'){
        deckHouse(-1.32,h,0,7.9,.51,1.87);
        deckHouse(-2.46,h+.51,0,2.16,.81,1.44);
        deckHouse(-2.62,h+1.32,0,1.23,.47,1.29);
        mast(-1.57,h+1.33,.45,1.64);
        for(const x of [.2,1.62])deckRing(v(x,h+.51,0),.44,1.05,ash());
        for(const x of [-6.61,4.1,6.39])deckRing(v(x,h,0),.61,.18);
      }else{
        for(const x of [-5.49,-2.49,.56,6.88]){
          box(x,h+.14,0,2.21,.28,1.78,iron);
          for(let i=0;i<6;i++)box(x-.9+i*.36,h+.31,0,.33,.09,1.62,ash());
        }
        deckHouse(3.88,h,0,3.02,.95,2.32);
        deckHouse(3.46,h+.95,0,2.02,.68,2.01);
        deckRing(v(4.86,h+.95,0),.31,1.04,oxide);
        for(const x of [-4,-.98]){mast(x,h,.12,2);rod(v(x,h+.38,0),v(x-1.76,h+1.21,.2),.061,bronze);}
      }
    }
    // Landslides of torn sheet, bent stiffeners and ragged deck edges.
    // End points are joined, so the loose-looking beams stay attached.
    function shatter(a,b,reach,rows){
      for(let i=0;i<rows;i++){
        const p=a.clone().lerp(b,i/rows),q=a.clone().lerp(b,(i+1)/rows);
        const k=p.clone().addScaledVector(reach,.26+rand()*.44);
        const d=v(rand()*.23-.1,rand()*.28-.16,rand()*.18-.09);
        const t=k.clone().add(q).sub(p).add(d);
        const e=k.clone().addScaledVector(reach,rand()*.53+.09).addScaledVector(d,2);
        if(close){
          // Wrinkled steel sheets with folded seams; avoid a comb of pointed spikes.
          const u=t.clone().add(e).sub(k).add(v(-.065,.11*rand()-.08,.023));
          const w=v(-.017,-.044,.01),end=e.clone().lerp(u,.46);
          quad(p,q,t,k,ash());
          if(rand()>.23)quad(k,t,u,e,pick([0x62483b,0x805236,0x706457]));
          else tri(t,k,end,0x6b4432);
          quad(e,u,u.clone().add(w),e.clone().add(w),0x533d2f);
          if(i%3===0){
            rod(p,k,.024,iron,.016,4);
            rod(k,e,.016,bronze,.009,4);
          }
          continue;
        }
        if(i%4!==1){quad(p,q,t,k,ash());tri(k,t,e,i%2?oxide:ash())}
        rod(p,k,.031,i%3?edge:iron,.027,4);rod(k,e,.028,oxide,.012,4);
      }
    }
    function flakes(from,to,n,scale=.29){
      for(let i=0;i<n;i++){
        const p=from.clone().lerp(to,rand());
        const s=scale*(.22+rand()**2);
        const q=p.clone().add(v(.02,-s*.38,.02));
        const r=p.clone().add(v(rand()*.06-.03,-s,.024));
        const c=pick([0x86391c,0xba6e36,0x84422b,0xc0824a]);
        if(id==='titanic'){
          // Gravity-driven strands of varying thickness instead of pointed cones.
          const a=p.clone().lerp(q,.32),b=q.clone().lerp(r,.42);
          const d=.011+s*.044,k=Math.cos(72*p.x+28*p.z);
          a.x+=.009*k;b.x-=.009*k;r.z+=k*.02;
          rod(p,a,d*1.57,c,d,6);
          rod(a,q,d,c,d*(.79+k*.26),6);
          rod(q,b,d*.91,c,d*(.74-k*.19),5);
          rod(b,r,d*.71,c,.004,5);
          if(s>.13){
            for(const j of [-1,1]){
             const t=b.clone().add(v(j*d*1.09,s*.17,j*.011));
             rod(a,t,.008,c,.012,5);
             rod(t,r.clone().add(v(j*.023,s*(.25+.19*k),-j*.008)),.013,c,.002,5);
            }
          }
        }else{
          rod(p,q,.02+s*.06,c,.018+s*.05,4);
          rod(q,r,.018+s*.055,c,.002,4);
        }
      }
    }
    function rim(x,y,z,r,n,c){
      for(let i=0;i<n;i++){
        const a=tau*i/n,p=v(x+cos(a)*r,y,z+sin(a)*r);
        rod(p,p.clone().addScaledVector(up,.049),.033,c,.021,5);
      }
    }
    function anchor(p,s,scale){
      const foot=p.clone().add(v(-.12,-.36,s*.045).multiplyScalar(scale));
      rod(p,foot,.051*scale,iron,.067*scale);
      for(const j of sides){
        const q=foot.clone().add(v(j*.21,.06,.01*s).multiplyScalar(scale));
        const t=q.clone().add(v(j*.027,.14,s*.01).multiplyScalar(scale));
        rod(foot,q,.04*scale,bronze,.055*scale);
        rod(q,t,.077*scale,iron,.009*scale,4);
      }
    }
    // A disk and individually shaped rays, not a decal. Size exaggerated at this scale.
    function chrysanthemum(x,y,r,empty=false){
      const p=v(x,y,0),q=v(x-.064,y,0);
      rod(p,q,r*1.03,iron,r,24);
      if(empty)return;
      for(let i=0;i<16;i++){
        const a=tau*i/16;
        const t=(d,b)=>v(q.x-.024,y+r*d*cos(a+b),r*d*sin(a+b));
        const base=t(.16,0),l=t(.78,-.17),tip=t(1,0),u=t(.78,.17);
        const mid=t(.61,0);mid.x-=.04;
        tri(base,l,mid,0xd59a4b);tri(mid,l,tip,0xd6ae70);
        tri(base,u,mid,0xab743a);tri(mid,u,tip,0xb98f54);
      }
      rod(q,q.clone().add(v(-.056,0,0)),r*.27,0xd6a258,r*.18,14);
    }
    function titanic(){
      pose(0,-.3,0,0,0,-.024);
      const skin=hull({lo:-9.9,hi:.18,h:1.74,beam:1.09,stern:false,rows:14,portholes:3,flare:.27,
        sag:t=>.55*max(0,(t-.73)/.27)**2});
      // Curved stem, hawsepipe and ironwork standing out of the silt.
      let last=skin(-9.9,.17,1);
      for(let i=1;i<=15;i++){
        const p=skin(-9.9,.17+i*.83/15,1);
        rod(last,p,.036,0x604339,.029,6);last=p;
      }
      rod(v(-9.9,2.0,0),v(-9.915,2.3,0),.036,0x664439,.032,8);
      rod(v(-9.847,2.121,0),v(-9.962,2.121,0),.078,bronze,.067,12);
      rod(v(-9.962,2.121,0),v(-9.969,2.121,0),.051,0x302f2a,.046,12);
      // Raised forecastle with a break in its port railing.
      for(const s of sides){
        for(let i=0;i<24;i++){
          const x=-9.9+i*.14,p=skin(x,1,s),q=skin(x+.14,1,s);
          const u=p.clone().add(v(0,.28,0)),w=q.clone().add(v(0,.28,0));
          quad(p,q,w,u,0x63544c);
          const below=p.clone().lerp(u,.81),next=q.clone().lerp(w,.81);
          rod(below,next,.008,bronze,.007,4);
          if(i>6&&i%3!==0){
            const m=p.clone().lerp(u,.49),d=v(0,0,s*.02);
            rod(m,m.clone().add(d),.026,0x423932,.022,7);
          }
          const mid=v(u.x,u.y,0),end=v(w.x,w.y,0);
          quad(u,w,end,mid,i%4?ash():edge);
          rod(u,w,.025,bronze,.02,4);
          if(!(s>0&&i>=3&&i<=5)){
            const t=u.clone().add(v(0,.118+.013*sin(i*.63),s*.024)),b=w.clone().add(v(0,.118+.013*sin((i+1)*.63),s*.024));
            rod(u,t,.012,oxide,.009,4);rod(t,b,.013,edge,.011,4);
            for(const f of [.29,.57,.83])rod(t.clone().lerp(u,f),b.clone().lerp(w,f),.006,ash(),.005,4);
          }
          flakes(u,w,3,.44);
        }
        rivetedSkin(skin,-9.81,-1.22,.714,s,28);
        rivetedSkin(skin,-9.81,-1.22,.945,s,28);
        const p=skin(-9.04,.942,s),q=p.clone().add(v(0,0,s*.076));
        rod(p,q,.092,0x735341,.089,12);
        rod(q,q.clone().add(v(0,0,s*.019)),.073,0x322e2b,.064,10);
        anchor(q.clone().add(v(.008,.036,0)),s,.748);
        for(let i=0;i<9;i++){
          const t=i/8,x=-9.74+t*1.31;
          const u=skin(x,1,s),w=skin(x+.158,1,s);
          const a=v(x,u.y+.302,u.z*.56),b=v(x+.158,w.y+.302,w.z*.56);
          rod(a,b,.019,iron,.019,5);
          rod(a.clone().add(v(.051,.009,0)),a.clone().add(v(.096,.009,0)),.028,bronze,.026,6);
        }
        for(let i=0;i<12;i++){
          const p=skin(-6.44+i*.53,1,s),q=skin(-5.91+i*.53,1,s);
          flakes(p,q,5,.48);
        }
      }
      moorings(-8.84,-7.49,2.08,.45);
      // Cable guides, warped king posts and the remains of the stem head.
      for(const s of sides){
        for(const x of [-8.48,-7.36,-6.83]){
          const a=skin(x,1,s),p=v(x,a.y+.28,a.z*.82);
          rod(p,p.clone().add(v(.03,.099,0)),.055,0x574b3d,.046,8);
          rod(p.clone().add(v(.03,.099,0)),p.clone().add(v(.03,.122,0)),.061,bronze,.064,9);
        }
        for(let k=0;k<7;k++){
          const a=skin(-9.53+.37*k,1,s);
          flakes(a.clone().add(v(0,.24,.012*s)),a.clone().add(v(.27,.24,.012*s)),6,.4);
        }
      }
      rod(v(-9.53,2.23,0),v(-9.61,2.54,.024),.029,0x603d28,.013,6);
      for(const x of [-8.48,-7.95,-7.47]){
        rod(v(x,2.08,-.34),v(x,2.08,.34),.096,iron,.096,9);
        for(const s of sides)rod(v(x,2.08,s*.27),v(x,2.08,s*.34),.158,bronze,.16,11);
      }
      for(const x of [-6.96,-5.84]){
        const y=x<-6?2.05:1.79;
        box(x,y,0,.69,.14,.86,iron);box(x,y+.075,0,.53,.035,.66,dark);
      }
      // Uneven tiers of promenade glazing and open bays slump toward the fracture.
      // Each deck is a shell, including its bowed edge, dark recess, soffit and columns.
      const level=(x,y,s)=>y-.076*max(0,x+3.44)**2-.033*sin(x*4.18+s*.57);
      for(let i=0;i<3;i++){
        const x=-5.05+i*.31,end=-.41-.23*i,y=1.74+i*.285,w=1.016-i*.062;
        const n=24-i*3;
        for(const s of sides){
          const at=(k,h,f=1)=>{
            const a=mix(x,end,k/n);
            const z=s*w*f*(1-.085*max(0,a+2.23)-.12*max(0,x+.36-a));
            return v(a+.035*sin(a*4)*h,level(a,y,s*f)+h+.021*sin(k*1.4)*f,z);
          };
          for(let j=0;j<n;j++){
            const a=at(j,0),b=at(j+1,0),q=at(j,.278),t=at(j+1,.278);
            quad(q,t,at(j+1,.278,0),at(j,.278,0),pick([0x877260,0x93795e,0x846c52]));
            quad(at(j,0,.81),at(j+1,0,.81),at(j+1,.267,.81),at(j,.267,.81),0x3d3731);
            quad(q,t,at(j+1,.231),at(j,.231),0x977459);
            if(i===0||j<8)quad(a,b,at(j+1,.079),at(j,.079),0x8f775d);
            if((j+i*5)%13!==8){
              const h=j>n-6?.067*rand():.011;
              rod(a,q.clone().add(v(h,0,0)),.016,0x997858,.012,4);
              if(i<2)rod(at(j,.081),at(j+1,.081),.011,0x957357,.009,4);
            }
            if(j<5||j%4!==1)flakes(q,t,2,.192);
            if(j===0)quad(a,q,at(j,.278,0),at(j,0,0),0x6b5744);
          }
          shatter(at(n,.278),at(n,.278,0),v(.61,-.49,s*.081),9);
          brokenTruss(at(n-2,0),at(n,.15).add(v(.35,-.19,.11*s)),.079);
        }
      }
      // The bridge is a broken face and low sill. No standing funnels.
      for(const s of sides){
        const a=v(-4.37,2.614,0),b=v(-4.26,2.58,.9*s);
        const u=v(-4.31,2.758,0),w=v(-4.21,2.705,.88*s);
        quad(a,b,w,u,0x725039);
        shatter(b,w,v(-.11,-.12,s*.27),4);
        rod(u,w,.023,bronze,.013,6);
        brokenTruss(v(-4.36,2.61,.71*s),v(-4.68,2.29,1.08*s),.093);
        for(let j=0;j<5;j++){
          const a=v(-3.81+j*.486,level(-3.81+j*.486,2.61,s),s*.77);
          rod(a,a.clone().add(v(.037,.106,s*.051)),.024,0x78482e,.021,6);
        }
      }
      for(const x of [-3.11,-1.35]){
        const y=level(x,2.585,0);
        deckRing(v(x,y,0),.26,.087,0x644333);
        rim(x,y+.087,0,.234,14,oxide);
        for(let i=0;i<12;i++){
          const a=i*tau/12,p=v(x+cos(a)*.25,y+.076,sin(a)*.25);
          rod(p,p.clone().add(v(rand()*.06,rand()*.11,.025)),.018,0x945d37,.008,4);
        }
      }
      box(-2.24,2.515,0,.62,.029,.65,0x37312a,0,0,-.188);
      for(const s of sides)rod(v(-2.53,2.584,s*.32),v(-1.96,2.476,s*.32),.027,bronze);
      // Foremast fell aft across the bridge. Crane booms in the well deck lie low.
      rod(v(-6.32,1.76,-.09),v(-3.55,2.99,.29),.106,0x814524,.062,10);
      rod(v(-3.55,2.99,.29),v(-2.21,2.51,.41),.062,bronze,.035);
      for(let i=0;i<10;i++){
        const a=v(-6.32,1.76,-.09).lerp(v(-3.55,2.99,.29),i*.1);
        const r=.117-i*.004;
        rod(a,a.clone().add(v(.045,.02,.007)),r,0x715039,r,9);
      }
      for(const s of sides)brokenTruss(v(-5.08,1.93,s*.76),v(-6.25,1.81,s*.61),.085);
      // The wrecked stern has its own compressed frame. Flared torn decks fan out at the break.
      pose(.14,-.24,-.6,.065,-.105,.021);
      const aft=hull({lo:3.9,hi:9.68,bow:false,beam:1.13,h:1.5,portholes:2,rows:12,
        sag:(t,s)=>(.54+.18*sin(t*27+s))*(1-t)});
      // A fan of collapsed plating. Each run is twisted front-to-back and crossed by
      // warped deck beams, not a stack of rectangular slabs.
      for(let i=0;i<5;i++)for(const s of sides){
        const n=19-i;
        const plate=(j,k)=>{
          const t=j/n,x=3.87+t*(4.89-.37*i)+.19*sin(j*.71+s+i);
          const z=s*k*(1.42+.49*sin(t*PI)-.09*i+.146*sin(1.73*j+i));
          const h=1.055+.144*i+.36*t+.088*sin(t*13+i)+.16*cos(j*.76+s*k);
          return v(x-k*.19*sin(j*.54),h-k*k*(.37+.188*sin(j*.93+i)),z);
        };
        for(let j=0;j<n;j++){
          const a=plate(j,0),b=plate(j+1,0),p=plate(j,.58),q=plate(j+1,.58);
          const c=plate(j,1),d=plate(j+1,1);
          quad(a,b,q,p,ash());
          if((i+j)%7!==2)quad(p,q,d,c,ash());
          if(j%3===0){
            rod(a,p,.034,iron,.029,5);rod(p,c,.026,0x805637,.014,4);
            shatter(p,q,v(.08,-.27,s*.42),3);
          }
          if(j%4!==1)rod(c,d,.018,bronze,.014,4);
          if(i===4||j%5===0)flakes(p,q,2,.19);
          if(i===4&&j%2===0)shatter(a,p,v(-.24,rand()*.29-.04,s*.14),4);
        }
      }
      for(const s of sides){
        // Twin engine remnants — ringed, uneven castings buried in broken framing.
        const z=s*.53;
        for(let i=0;i<4;i++){
          const x=3.97+i*.446,r=[.212,.185,.164,.218][i],y=1.76+.076*sin(i+s);
          const p=v(x,y,z),q=v(x+.037,y+.13,z+.054*s);
          rod(v(x-.13,.89,z),p,r*.82,iron,r,11);
          rod(p,q,r,0x72523b,r,12);
          rod(q,q.clone().add(v(.013,.033,0)),r*1.08,0x84644b,r*1.04,14);
          rod(q.clone().add(v(.014,.031,0)),q.clone().add(v(.017,.047,0)),r*.72,0x594535,r*.66,12);
          for(const j of sides)rod(v(x+.17*j,1.03,z+s*.26),p,.044,bronze,.024,5);
          if(i)rod(q,v(x-.426,y+.12,z+.074*s),.047,0x625844,.036,7);
        }
        screw(8.7,.39,s*.65,.417);
        shatter(aft(7.94,1,s),aft(9.2,1,s),v(.33,-.24,s*.24),9);
        const p=aft(8.2,.98,s),q=aft(9.34,.95,s);
        brokenTruss(p,q,.087);
      }
      for(let i=0;i<5;i++)brokenTruss(v(4.53+i*.46,1.65,-.69),v(5.19+i*.46,1.9+.13*sin(i),1.27),.079);
      shatter(v(8.33,1.49,-.92),v(8.01,1.47,.99),v(-.63,.29,.17),13);
      pose();
      for(let i=0;i<54;i++){
        const x=.56+rand()*3.32,z=rand()*4.28-2.14;
        box(x,.058,z,.14+rand()*.73,.087,.11+rand()*.24,ash(),rand()*.45,rand()*tau,rand()*.47);
      }
      brokenTruss(v(.53,.074,-1.09),v(2.36,.153,-.22),.14);
    }
    function musashi(){
      pose(0,-.15,.17,.081,.03,-.011);
      const head=hull({lo:-9.78,hi:-3.5,stern:false,beam:1.59,h:1.77,flare:.31,rails:true});
      moorings(-8.94,-7.31,1.91,.53);
      battleshipBow(head,-9.78,-3.5,1.77);
      chrysanthemum(-9.69,1.81,.181,true);
      for(const s of sides){
        anchor(head(-9.29,.78,s),s,1.29);
        for(let i=0;i<7;i++)box(-7.35+i*.28,1.8,1.04*s,.145,.117,.25,iron);
        shatter(head(-3.6,.38,s),head(-3.6,1,s),v(.72,-.29,.27*s),9);
      }
      deckRing(v(-4.96,1.74,0),.84,.31);rim(-4.96,2.06,0,.754,24,bronze);
      pose(.07,1.57,-.65,PI,-.113,.018);
      const back=hull({lo:1.01,hi:9.74,bow:false,h:1.88,beam:1.73,rows:14,slash:-.52});
      for(const s of sides)screw(8.38,.33,s*.53,.448);
      screw(7.21,.32,-1.14,.44);
      heavyRudder(8.95,.183,1.08);
      for(const s of sides)for(const d of [.105,.31,.55])rivetedSkin(back,1.98,8.72,d,s,21);
      shatter(back(1.2,.034,-1),back(1.2,.034,1),v(-1.34,-.28,.26),19);
      // Isolated low deck machinery, a detached funnel lying across its side, and loose propeller.
      pose(-1.47,.86,-.97,-1.37,.26,.07);
      // A truncated, faceted armoured structure on its side and a nearby overturned mounting.
      for(let j=0;j<4;j++){
        const y=j*.318,r=.913-.103*j,p=v(.069*sin(j),y,0);
        rod(p,p.clone().add(v(.032,.318,.017)),r,ash(),r-.043,11);
        rod(p,p.clone().add(v(.012,.062,.022)),r+.061,bronze,r+.062,12);
        for(let k=0;k<9;k++){
          const a=tau*k/9,t=v(r*cos(a),y+.195,r*sin(a));
          rod(t,t.clone().add(v(.048*cos(a),0,.048*sin(a))),.054,0x383126,.046,7);
        }
      }
      deckRing(v(-.04,1.245,0),.511,.273);
      shatter(v(-.61,.62,.681),v(.49,.62,.681),v(.18,.42,.241),9);
      brokenTruss(v(.31,.31,-.42),v(1.22,2.15,-.54),.168);
      pose(-2.29,.49,1.19,1.41,.64,.03);
      deckRing(v(0,0,0),.528,1.32);
      for(let i=0;i<11;i++){
        const a=tau*i/11;
        rod(v(.54*cos(a),0,.54*sin(a)),v(.54*cos(a),1.24,.54*sin(a)),.019,bronze);
      }
      pose(-2.71,.091,-1.82,.12,.25,.03);
      rod(v(0,-.141,0),v(0,.247,0),.79,iron,.71,9);
      deckRing(v(0,.201,0),.659,.43,ash());
      rim(0,.628,0,.569,19,bronze);
      for(let k=0;k<13;k++){
        const a=tau*k/13;
        rod(v(.681*cos(a),.16,.681*sin(a)),v(.609*cos(a),.643,.609*sin(a)),.028,bronze,.016,5);
      }
      pose(-.31,.23,1.91,.18,-.52,1.11);
      screw(0,0,0,.64,3,true);
    }
    function hoodWreck(){
      pose(.06,1.21,-.82,PI/2,.035,.023);
      const a=hull({lo:-9.88,hi:-5.49,beam:1.39,h:1.54,stern:false,rails:true,flare:.26});
      moorings(-9.26,-8.21,1.65,.47);
      for(const s of sides)shatter(a(-5.58,.28,s),a(-5.58,1,s),v(.73,-.16,.25*s),9);
      pose(0,1.31,-.07,PI,-.069);
      const m=hull({lo:-3.94,hi:3.08,bow:false,stern:false,h:1.61,beam:1.58,rows:13});
      for(const x of [-3.73,2.88])shatter(m(x,.068,-1),m(x,.068,1),v(x*.23,-.44,.09),14);
      for(const s of sides)for(let i=0;i<11;i++){
        const p=m(-3.18+i*.49,.25,s);
        rod(p,p.clone().add(v(.49,-.055,.086*s)),.046,bronze,.03);
      }
      // The rear segment rears up. A flap of quarterdeck reaches forward.
      pose(2.97,-4.51,-.24,-.132,-.048,PI/4);
      const tail=hull({lo:5.36,hi:9.87,bow:false,h:1.41,beam:1.38,rails:true});
      deckRing(v(6.38,1.41,0),.69,.155);
      for(const s of sides){
        const p=tail(5.85,1,s),q=tail(5.85,1,-s);
        if(s>0)shatter(p,q,v(-1.08,.89,.13),16);
        const t=tail(5.45,.51,s),b=tail(5.67,1,s);
        quad(t,b,v(4.69,2.37,s*1.29),v(4.86,1.53,s*1.48),ash());
        brokenTruss(b,v(4.69,2.37,s*1.29),.094);
      }
    }
    function sideLiner(){
      const lus=id==='north-lusitania';
      pose(0,lus?.89:1.04,-1.34,lus?-1.32:-1.47,PI,lus?-.063:-.015);
      const h=lus?1.92:2.05;
      const skin=hull({h,beam:lus?1.27:1.41,flare:lus?.45:.26,rows:14,rails:true,portholes:3,
        sag:t=>lus?1.01*t*t:.54*max(0,1-abs(t-.56)*3)});
      moorings(-9.21,-7.52,h+.18,.43);
      for(const s of sides){
        anchor(skin(-9.03,.75,s),s,1.13);
        for(let i=0;i<91;i++)growth(skin(rand()*18-9,.24+rand()*.76,s),.16);
      }
      // Crushed upper decks follow an irregular spine, progressively flattened aft on Lusitania.
      for(let k=0;k<3;k++){
        let prev;
        for(let j=0;j<26;j++){
          const x=-6.8+.54*j;
          const sag=lus?.78*(.5+x/18)**2:.16*cos(x*.62);
          const y=h-sag+.185*k+.105*sin(x*2+k);
          const curve=lus?.21*(x+7)/14:.58*max(0,1-abs(x)*.22);
          const z=-.14-.24*k-curve+.12*sin(5*x);
          const u=v(x,y,z+.99-.14*k);
          if(prev){
            if(rand()>.18)quad(prev,u,u.clone().add(v(.04,-.16,-1.59)),prev.clone().add(v(0,-.16,-1.59)),ash());
            rod(prev,u,.045,edge,.03,5);
            if(j%2)shatter(prev,u,v(.17,.47,-.48),3);
          }
          if(k===0||rand()>.32)rod(u,u.clone().add(v(-.1,.26,-.29)),.039,iron,.022);
          prev=u;
        }
      }
      for(let i=0;i<8;i++){
        const p=skin(-5.59+1.42*i,.97,1);
        brokenTruss(p,p.clone().add(v(rand()*1.6-.51,.59,-1.44)),.13);
      }
      if(lus){
        for(let i=0;i<4;i++)deckRing(v(-4.36+i*2.57,h+.073,-.28),.32,.137);
        shatter(skin(6.11,1,1),skin(9.29,1,1),v(.06,.53,-.79),17);
      }else{
        // Stepped terraces at the after end of the Italian liner.
        for(let i=0;i<3;i++){
          deckHouse(6.04+i*.63,h+.11*(2-i),-.39,.69,.13,1.77,-.14);
          for(let j=0;j<4;j++)box(5.84+i*.63+.12*j,h+.27-.11*i,-.37,.017,.02,1.5,edge,-.14);
        }
        brokenTruss(v(-7.31,h+.05,.49),v(-3.19,h+.51,-.94),.215);
      }
    }
    function polar(){
      const end=id==='north-endurance',ere=id==='north-erebus',ter=id==='north-terror';
      const h=end?2.54:ere?1.72:2.35,w=end?1.88:2.07;
      pose(0,-.21,0,ere?.058:.014,0,0);
      const skin=hull({lo:-9.81,hi:9.68,beam:w,h,wooden:true,round:true,rows:12,portholes:0,
        flare:end?.69:.44,rails:false,open:ere});
      for(const s of sides){
        for(let i=0;i<44;i++){
          const x=-9.72+.438*i,p=skin(x,1,s),q=skin(x+.438,1,s);
          const u=p.clone().add(v(0,ere?.11:ter?.47:.32,0)),t=q.clone().add(v(0,ere?.11:ter?.47:.32,0));
          if(ere){
            const b=p.clone().add(v(-.23*rand(),rand()*.36,s*.16));
            rod(p,b,.059,tan(),.033,4);
          }else if(!end||i<8||i>32||i%9<5){
            rod(p,u,.038,tan(),.036,5);rod(u,t,.046,edge,.044,5);
            if(!end)quad(p,u,t,q,tan());
          }
          if(i%3===0)growth(p,.195);
        }
        anchor(skin(-8.56,.83,s),s,1.73);
      }
      // Open deck of Erebus. Cross beams span dark gaps where planking has failed.
      if(ere){
        for(let i=0;i<37;i++){
          const x=-9.7+i*.521,p=skin(x,1,-1),q=skin(x,1,1);
          const b=skin(x+.521,1,-1),c=skin(x+.521,1,1);
          const off=v(0,-.41,0);
          quad(p.clone().add(off),q.clone().add(off),c.clone().add(off),b.clone().add(off),dark);
          if(i<7||i>31||i%14===2)quad(p,q,c,b,tan());
          if(i%7!==3)rod(p,q,.083,tan(),.081,5);
          else rod(p,p.clone().lerp(q,.59).add(v(.22,-.19,0)),.091,tan(),.067,5);
          for(let j=0;j<2;j++){
            const a=p.clone().lerp(q,rand());
            box(a.x,h-.046,a.z,.63+rand()*1.15,.098,.172,tan(),.07,rand()*.44,.21*rand()-.14);
          }
        }
        for(const s of sides)rod(v(-6.27,h-.07,s*.9),v(6.88,h-.08,s*.9),.104,0x674936);
        pose();
        for(let i=0;i<18;i++)box(rand()*14-7,.084,pick(sides)*(2.19+rand()*.41),.59+rand()*2,.107,.127,tan(),.17,rand()*.42-.2,.037);
        return;
      }
      moorings(-9.13,-7.46,h+.29,.74);
      for(const x of [-6.39,-2.91,2.18,4.54]){
        box(x,h+.093,0,1.25,.183,1.13,tan());
        box(x,h+.19,0,.98,.014,.86,dark);
        for(let i=0;i<7;i++)rod(v(x-.44+i*.146,h+.21,-.44),v(x-.44+i*.146,h+.21,.44),.027,edge);
      }
      if(ter){
        for(const x of [-5.11,-.76,5.84]){
          const y=h+(x>0?.77:x<-4?1.32:1.83);
          rod(v(x,h,0),v(x+.055,y,0),.174,tan(),.132,12);
          for(let i=0;i<5;i++){
            const p=v(x+.055+.108*cos(i*1.26),y,.108*sin(i*1.26));
            rod(p,p.clone().add(v(.054,.24*rand(),0)),.044,tan(),.017,4);
          }
        }
        box(8.32,h+.07,0,1.48,.38,1.89,tan());
        for(let i=-2;i<=2;i++)box(9.07,h+.101,i*.33,.07,.264,.272,dark);
        // Small boat alongside the port quarter.
        pose(6.55,.11,2.24,-.18,-.07);
        for(const s of sides)for(let i=0;i<14;i++){
          const p=(j,d)=>v((j-7)*.221,.39*d+.13*((j-7)/7)**2,s*(.167+.31*d)*sin(j*PI/14));
          quad(p(i,0),p(i,1),p(i+1,1),p(i+1,0),tan());
          rod(p(i,1),p(i+1,1),.029,edge);
          if(i%3===1)rod(p(i,.76),p(i,.76).multiply(v(1,1,-1)),.049,tan());
        }
        return;
      }
      // Endurance: spars and a low fallen funnel, open steering position and polar star.
      for(const s of sides){
        rod(v(-7.48,h+.28,s*1.19),v(4.73,h+.23,s*.96),.128,tan(),.085,10);
        rod(v(-4.92,h+.23,s*.27),v(.23,h+.21,s*1.37),.088,bronze,.051);
      }
      rod(v(2.03,h+.36,-.18),v(3.38,h+.33,-2.38),.334,iron,.33,15);
      rod(v(3.38,h+.33,-2.38),v(3.41,h+.33,-2.425),.269,dark,.269,15);
      box(7.68,h+.12,0,2.22,.283,1.97,tan());
      const hub=v(7.81,h+1.01,.01),r=.533;
      rod(v(7.82,h+.18,0),hub,.15,bronze,.118);
      rod(v(7.62,hub.y,0),v(7.97,hub.y,0),.125,iron,.126);
      const spoke=(i,d)=>v(7.97,hub.y+cos(tau*i/32)*d,sin(tau*i/32)*d);
      for(let i=0;i<32;i++){
        rod(spoke(i,r),spoke(i+1,r),.043,tan(),.042);
        if(i%4===0)rod(spoke(i,.01),spoke(i,r+.126),.031,bronze,.034);
      }
      const star=v(9.68,h-.07,0);
      const ray=k=>star.clone().add(v(0,cos(tau*k/10),sin(tau*k/10)).multiplyScalar(k%2?.115:.26));
      for(let k=0;k<10;k++)tri(star,ray(k),ray(k+1),0xd0b478);
    }
    if(id==='north-hood')hoodWreck();
    else if(['north-endurance','north-erebus','north-terror'].includes(id))polar();
    else if(id==='north-lusitania'||id==='north-andrea-doria')sideLiner();
    else if(id==='batavia'){
      pose(0,-.14,0,.15);
      const skin=hull({lo:-7.2,hi:7.8,h:1.16,bow:false,beam:2,portholes:0,round:true,wooden:true});
      for(let i=0;i<16;i++){
        const x=-6.3+i*.84;
        const p=skin(x,1,1),q=skin(x,1,-1);
        rod(p,q,.097,tan());rod(p,p.clone().add(v(.12,.2+rand()*.63,.17)),.09,tan());
      }
    }
    else if(['akagi','kaga','yorktown','wasp','hornet','lexington'].includes(id))carrier();
    else if(id==='johnston')johnston();
    else if(id==='musashi')musashi();
    else if(['med-roma','med-bande-nere','med-um-el-faroud','pac-furutaka','atl-hera','indianapolis'].includes(id))fragments();
    else if(site.newArchive)archiveVessel();
    else if(id==='hiei'||id==='kirishima')kongou();
    else if(id==='yamato')yamato();
    else if(id==='britannic')britannic();
    else if(id==='titanic')titanic();
    else if(id==='mars'||id==='blacksea')timber();
    else if(id==='antikythera')jars();
    else cruiser();
    pose();
    // Sediment and dispersed remains, muted against the silt.
    for(let i=0;i<108;i++){
      const x=rand()*18.92-9.46,z=pick(sides)*(.82+rand()*1.78);
      const a=rand()**2;
      const y=.024+a*.06;
      const c=pick([0xa59074,0x827264,0x948270,0xb09d81,0x80776a]);
      rod(v(x,-.052,z),v(x+.029,y*2,z),.072+a*.34,c,.038+a*.24,6);
      if(i%5===0)growth(v(x,y,z),.09+rand()*.12);
      if(i%8===0)box(x,y,z,.29+rand()*.84,.061,.075+rand()*.18,wood?tan():ash(),.09,rand()*tau,.13);
    }
    // Fit even the longest bent struts inside the visitor frame, without clipping off tips.
    if(detail){
      let mx=10,mz=3;
      for(let i=0;i<pts.length;i+=3){mx=max(mx,abs(pts[i]));mz=max(mz,abs(pts[i+2]));}
      for(let i=0;i<pts.length;i+=3){pts[i]*=10/mx;pts[i+1]=max(-.045,pts[i+1]);pts[i+2]*=3/mz;}
    }
    const geo=new T.BufferGeometry();
    geo.setAttribute('position',new T.Float32BufferAttribute(pts,3));
    geo.setAttribute('color',new T.Float32BufferAttribute(colors,3));
    geo.setAttribute('uv',new T.Float32BufferAttribute(uv,2));
    geo.computeVertexNormals();
    const map=patina(T);
    const mat=new T.MeshLambertMaterial({vertexColors:true,side:T.DoubleSide,map});
    mat.addEventListener('dispose',()=>map.dispose());
    const ship=new T.Mesh(geo,mat);
    ship.name=site.id;
    ship.receiveShadow=true;
    group.add(ship);
    // Fade contact shadows into the surrounding seabed without a shadow map.
    const shade=[],rgba=[];
    function ellipse(x,z,length,radius) {
      const disk=(i,d)=>[x+cos(tau*i/40)*length*d,.013,z+sin(tau*i/40)*radius*d];
      const add=(p,a)=>{shade.push(...p);rgba.push(.012,.029,.033,a)};
      for(let i=0;i<40;i++) {
        const a=disk(i,.52),b=disk(i+1,.52),c=disk(i,1),d=disk(i+1,1);
        add(disk(0,0),.65);add(a,.51);add(b,.51);
        add(a,.51);add(b,.51);add(c,0);
        add(c,0);add(d,0);add(b,.51);
      }
    }
    if(id==='yamato'||id==='musashi'){ellipse(-5.38,0,4.62,2.69);ellipse(4.68,.27,5.31,2.63)}
    else if(id==='titanic'){ellipse(-4.42,0,5.58,2.07);ellipse(6.35,0,3.63,2.41)}
    else if(detail)ellipse(0,0,10,2.97);
    else ellipse(0,0,11.24,id==='antikythera'?2.73:3.34);
    const shadowGeo=new T.BufferGeometry();
    shadowGeo.setAttribute('position',new T.Float32BufferAttribute(shade,3));
    shadowGeo.setAttribute('color',new T.Float32BufferAttribute(rgba,4));
    const shadow=new T.Mesh(shadowGeo,new T.MeshBasicMaterial({transparent:true,vertexColors:true,side:T.DoubleSide,depthWrite:false}));
    shadow.name='Seabed contact';
    group.add(shadow);
    return group;
  }
  window.HistorySea = { list, make };
})();
