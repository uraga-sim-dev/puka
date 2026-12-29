// Local controls for a shared family computer. No logins or timers that end a dive.
window.familyControls=({G,D,open,box,btn,t,minor,sound,I,closePanel})=>{
 const S=G.state;
 let tab='sound',elapsed=0,last=performance.now(),pending=false;
 const resetRest=()=>{elapsed=0;last=performance.now();pending=false};
 const option=(s,v)=>'<div class="option"><span>'+s+'</span>'+v+'</div>';
 function switcher(id,name){
  const on=!!S[id];
  return '<button data-a="toggle:'+id+'" aria-label="'+name+'" role="switch" aria-checked="'+on+'" class="sea-toggle '+(on?'checked':'')+'"><i></i><span>'+(on?'ON':'OFF')+'</span></button>';
 }
 const readout=(key,value,unit)=>key==='distance'||key==='cameraLift'?Units.size(+value):value+unit;
 const range=(key,name,min,max,step,unit='')=>'<input aria-label="'+name+'" data-key="'+key+'" data-unit="'+unit+'" type="range" min="'+min+'" max="'+max+'" step="'+step+'" value="'+S[key]+'"><output>'+readout(key,S[key],unit)+'</output>';
 const art=`<svg class="songArt" aria-hidden="true" viewBox="0 0 320 174" fill="none">
 <defs><linearGradient id="seaColor" x2=".4" y2="1"><stop stop-color="#36becc"/><stop offset="1" stop-color="#11537b"/></linearGradient>
 <linearGradient id="whaleSkin" x2="0.4" y2="1"><stop stop-color="#458fba"/><stop offset=".3" stop-color="#27678f"/><stop offset="1" stop-color="#0a3659"/></linearGradient></defs>
 <rect width="320" height="174" fill="url(#seaColor)"/>
 <path d="M55 0L0 93V65L28 0M106 0L4 174H39L142 0M158 0L64 174H76L171 0M214 0L114 174H176L252 0" fill="#affff5" opacity=".12"/>
 <path d="M0 15Q31 0 61 9T125 8T189 10T273 9T320 10V0H0Z" fill="#bbfff7" opacity=".42"/>
 <g stroke="#c3f5ff" opacity=".66"><circle cx="53" cy="65" r="3"/><circle cx="42" cy="53" r="5"/><circle cx="68" cy="43" r="2"/><circle cx="46" cy="32" r="2"/><circle cx="261" cy="103" r="4"/><circle cx="272" cy="89" r="1.5"/></g>
 <path d="M0 140Q48 120 92 145T214 142T320 121V174H0Z" fill="#0c4569" opacity=".8"/>
 <g transform="rotate(-8 160 90)">
 <path d="M91 89Q132 44 180 55L194 46L193 59Q226 74 252 72Q249 58 232 42Q252 38 267 58Q281 47 302 57Q279 64 271 81Q257 90 221 94Q198 133 115 119Z" fill="#143e67"/>
 <path d="M45 85Q48 48 119 47Q159 42 206 69Q237 86 263 75Q242 87 221 90Q193 131 112 128Q50 125 45 85Z" fill="url(#whaleSkin)"/>
 <path d="M45 85Q92 110 148 99Q178 94 204 104Q157 144 83 121Q53 112 45 85Z" fill="#bcecee"/>
 <path d="M55 95Q86 114 142 106M61 103Q93 119 139 112M78 114Q105 123 142 118" stroke="#72b5c4" stroke-width="2"/>
 <path d="M132 88Q147 138 212 148Q186 124 165 95" fill="#10395f"/><path d="M135 90Q152 129 200 143" stroke="#8ed7e5" stroke-width="3" stroke-linecap="round"/>
 <path d="M60 70Q76 54 123 54" stroke="#69b1cd" stroke-width="3" stroke-linecap="round"/>
 <circle cx="102" cy="85" r="5.5" fill="#061c32"/><circle cx="103" cy="83" r="1.9" fill="#fff"/>
 </g>
 <path d="M0 142Q81 136 118 174H0M214 174Q259 138 320 131V174" fill="#083454"/>
 <g stroke="#267b86" stroke-linecap="round" stroke-width="5"><path d="M16 164Q28 137 12 127M19 150L32 138M288 165Q279 134 295 121M287 146L276 133M290 140L302 129"/></g>
 </svg>`;
 function audioPane(){
  const rows=[
   [t('全体の音量','Master volume'),range('volume',t('全体の音量','Master volume'),0,100,1,'%')],
   [t('海の環境音','Sea sounds'),switcher('sound',t('海の環境音','Sea sounds'))],
   [t('環境音の強さ','Ambience level'),range('ambience',t('環境音の強さ','Ambience level'),0,100,1,'%')],
   [t('音楽','Music'),'<span class="no-score">'+t('なし','None')+'</span>']
  ];
  return '<div class="songLayout"><section><h3>'+t('音の設定','Sound settings')+'</h3><p>'+t('海の音を、小さな音量から楽しめます。','Start with the gentle sounds of the sea.')+'</p>'+
   rows.map(x=>option(...x)).join('')+
   '<div class="songFoot">'+btn('soundInfo',t('音の出所と利用条件','Sound sources and terms'),'book','pill')+'</div></section>'+
   '<aside class="songCard">'+art+'<div><h4>'+t('海の音に耳をすませて','Listen to the ocean')+'</h4>'+
   '<p>'+t('海では水の流れや泡の音、ときどき遠くのクジラの声。氷の下や川では、またちがう音が聞こえます。','Listen for bubbles, flowing water and distant whales. Ice and rivers have their own sounds.')+'</p>'+
   '<small>'+t('深い海や、しずんだ船のそばでは、音が小さくなります。','Sounds soften in deep water and near wrecks.')+'</small></div></aside></div>';
 }
 function note(ja,en){
  return S.parentNotes?'<div class="parentNote"><strong>'+t('保護者の方へ','For adults')+'</strong>'+t(ja,en)+'</div>':'';
 }
 function toggle(key,ja,en,detail=''){
  const name=t(ja,en);
  return option(name+(detail?minor(detail):''),switcher(key,name));
 }
 function slider(key,ja,en,min,max,step,unit=''){
  const name=t(ja,en);
  return option(name,range(key,name,min,max,step,unit));
 }
 function displayPane(){
  const choice=(id,name,units,on)=>btn('units:'+id,'<strong>'+name+'</strong><small>'+units+'</small>','','unitChoice'+(on?' selected':''));
  const speedChoice=(name,unit,selected)=>{
   const label='<strong>'+name+'</strong><small>'+unit+'</small>';
   return selected?'<button class="unitChoice selected" disabled>'+label+'</button>':btn('toggle:speedHourly',label,'','unitChoice');
  };
  return '<h3>'+t('ことばと表示','Language & display')+'</h3>'+
   option(t('ことば','Language'),btn('language',t('日本語 → English','English → 日本語')))+
   toggle('furigana','ふりがな','Furigana in Japanese')+
   option(t('長さの単位','Length units'),'<div class="unitChoices" role="group" aria-label="'+t('単位','Units')+'">'+
    choice('metric',t('メートル法','Metric'),'m · km',!Units.us)+
    choice('us',t('アメリカ式','US'),'ft · mi',Units.us)+'</div>')+
   option(t('速さの表示','Speed display'),'<div class="unitChoices" role="group" aria-label="'+t('速さの表示','Speed display')+'">'+
    speedChoice(t('秒速','Per second'),'m/s',!S.speedHourly)+
    speedChoice(t('時速','Per hour'),Units.us?'mph':'km/h',S.speedHourly)+'</div>')+
   toggle('comfort','酔いにくくする','Comfort mode',t('光の動きをおさえます。','Use gentler light effects.'))+
   note('カメラの向きが気になるときは、「カメラ」でゆれをおさえられます。','Open Camera to steady the view as Puka swims.');
 }
 function mapPane(){
  return '<h3>'+t('地図と目じるし','Maps & markers')+'</h3>'+
   toggle('miniMap','小さな地図を出す','Show the minimap')+
   toggle('mapTrail','泳いだ道を地図にかく','Trace my path on the map')+
   toggle('labels','生き物や見どころの名前','Names of animals and landmarks')+
   toggle('reliefOnly','海底の形を見る','Study the seafloor',t('岩や船などをかくします。','Hide scenery like rocks and ships.'))+
   option(t('画質','Resolution'),btn('quality',S.quality===1?t('高画質','High'):t('軽量','Low')))+
   '<div class="action">'+btn('map',t('地図を開く','Open map'),'globe')+'</div>';
 }
 function cameraPane(){
  return '<h3>'+t('カメラの動き','Camera movement')+'</h3>'+
   toggle('stableView','ゆれをおさえる','Steady view',t('泳ぐときにカメラがプカといっしょにかたむきません。','Keep the camera level as Puka banks and dives.'))+
   slider('distance','プカからの距離','Distance from Puka',2,9,.1)+
   slider('cameraLift','カメラを上げる','Raise camera',0,1.5,.1)+
   slider('fov','見える広さ','Field of view',42,79,1,'°')+
   slider('sensitivity','向きを変える速さ','Turning sensitivity',.3,2,.1,'×')+
   note('「表示」で「酔いにくくする」を選ぶと、光の動きもおさえられます。','Comfort mode in Display also softens light effects.');
 }
 function photoPane(){
  const zoom=t('はじめの倍率','Starting zoom');
  return '<h3>'+t('写真をとる','Photography')+'</h3>'+
   '<p>'+t('倍率を大きくすると、遠くのものも大きく見えます。写真をとるときにも変えられます。','Zoom in to see distant details. You can also change the zoom while taking pictures.')+'</p>'+
   option(zoom,'<div class="prefZoom" role="group" aria-label="'+zoom+'">'+[1,2,4,8,12].map(z=>'<button data-zoom="'+z+'" aria-pressed="'+(z===S.photoZoomStart)+'">'+z+'×</button>').join('')+'</div>')+
   toggle('photoSmall','写真を小さく保存','Save smaller pictures',t('横は最大','Maximum width')+' '+(S.photoSmall?960:1920)+' px')+
   '<div class="action">'+btn('album',t('アルバムを見る','Open album'),'camera')+'</div>'+
   note('写真はこのブラウザに保存します。新しくとる写真から、選んだ大きさになります。','Photos stay in this browser. The size setting applies to new pictures.');
 }
 function breaksPane(){
  return '<h3>'+t('ひと息つく時間','Time for a break')+'</h3>'+
   toggle('rest','休憩の声かけ','Break reminders')+
   (S.rest?slider('restMins','声をかける間隔','Every',5,60,5,t(' 分',' min')):'')+
   '<p>'+t('遊んだ時間に合わせて休憩をおすすめします。いつでも同じ場所から続けられます。','A gentle reminder pauses your swim. Continue from the same place whenever you wish.')+'</p>'+
   '<div class="action">'+btn('restNow',t('休憩の画面を見る','Preview reminder'),'wave')+'</div>';
 }
 function recordsPane(){
  const count=items=>items.filter(item=>S.seen[item.id]).length;
  const stats=[[count(Fauna.regular),t('見た生き物','Wildlife seen')],[count(Fauna.specimens),t('見た標本','Specimens seen')],
   [Object.keys(S.visits).length,t('行った場所','Places visited')],[S.collected.length,t('メモリ','Memories')]];
  return '<h3>'+t('冒険の記録','Dive records')+'</h3>'+
   toggle('resumePosition','「つづきから」を出す','Show Continue',t('タイトルで前の場所をえらべます。オフでも記録や写真は残ります。','Choose your last location on the title screen. Turning this off keeps your discoveries and photos.'))+
   '<div class="recordStats">'+stats.map(([n,x])=>'<div><b>'+n+'</b>'+x+'</div>').join('')+'</div>'+
   '<div class="action">'+btn('log',t('記録を見る','Open log'),'records')+btn('album',t('アルバムを見る','Open album'),'camera')+'</div>'+
   note('同じブラウザで遊ぶ人は記録を共有します。','People using the same browser profile share these records.');
 }
 function parentsPane(){
  return '<h3>'+t('保護者の方へ','For parents and carers')+'</h3>'+
   toggle('parentNotes','設定に保護者向けの説明を出す','Show tips for adults in settings')+
   toggle('departAIS','出航時に船の位置を取得（AIS）','Fetch ship positions at departure (AIS)',
    t('出航時に一度、決められた海域の船位を Open Waters AIS から取得します。端末の位置は使いません。','At departure, get ship positions once for preset sea areas from Open Waters AIS. Your device location is not used.'))+
   '<h4>'+t('遊び方','Playing together')+'</h4>'+
   '<p>'+t('近くではゆっくり泳ぎ、遠くへは地図の「すぐ行く」を使えます。休憩の声かけや音量はいつでも変えられます。','Swim slowly to explore nearby places. Use the map for long trips. You can change the break reminder and volume at any time.')+'</p>'+
   '<h4>'+t('記録の保存先','Where records are stored')+'</h4>'+
   '<p>'+t('写真、見つけた生き物、ゲーム内の位置は、このブラウザだけに保存します。名前や連絡先の入力はいりません。','Photos, discoveries and in-game positions stay in this browser. No name or contact information is required.')+'</p>'+
   '<p>'+t('海の深さや船の形には推定を含みます。実際の航海には使えません。','Depths and ship models include estimates. The game is unsuitable for real navigation.')+'</p>';
 }
 const tabs=[
  ['sound','sound','音','Sound',audioPane],['view','settings','表示','Display',displayPane],
  ['map','globe','地図','Map',mapPane],['camera','compass','カメラ','Camera',cameraPane],
  ['photo','camera','写真','Photos',photoPane],['rest','wave','休憩','Breaks',breaksPane],
  ['records','records','記録','Log',recordsPane],['parents','help','保護者','Parents',parentsPane]
 ];
 function settings(which=tab){
  const active=tabs.find(([id])=>id===which)||tabs[0];
  const same=G.panel==='settings'&&tab===active[0];
  // The shared toggle handler updates state before rebuilding this panel.
  const ais=D.querySelector('[data-a="toggle:departAIS"]');
  if(G.playing&&same&&ais&&ais.getAttribute('aria-checked')!==String(!!S.departAIS)){
   window.SurfaceTraffic?.depart(S.departAIS);
  }
  const scroll=same?D.querySelector('.main')?.scrollTop:0;
  const focus=same?document.activeElement?.dataset.a:'pref:'+active[0];
  tab=active[0];
  const nav=tabs.map(([id,icon,ja,en])=>btn('pref:'+id,t(ja,en),icon,tab===id?'selected':'')).join('');
  open('settings',t('設定','Family settings'),'settings',
   '<div id="preferences"><nav class="prefTabs">'+nav+'</nav><div class="prefBody">'+active[4]()+'</div>'+
   '<footer>'+btn('help',t('遊び方','Help'),'help','')+btn('credits',t('出典と制作','Credits'),'book','')+
    (G.playing?btn('title',t('タイトルへ','Title screen'),'back',''):'')+'</footer></div>');
  D.querySelectorAll('.prefTabs button,.unitChoice').forEach(b=>b.setAttribute('aria-pressed',String(b.classList.contains('selected'))));
  D.querySelectorAll('.prefZoom button').forEach(b=>{
   b.onclick=()=>{
    S.photoZoomStart=+b.dataset.zoom;
    for(const button of b.parentElement.children)button.setAttribute('aria-pressed',String(button===b));
    G.save();
   };
  });
  D.querySelectorAll('input').forEach(r=>{
   const key=r.dataset.key;
   const paint=()=>{
    r.style.setProperty('--level',100*(+r.value- +r.min)/(+r.max- +r.min)+'%');
    const value=readout(key,r.value,r.dataset.unit);
    r.nextElementSibling.textContent=value;
    r.setAttribute('aria-valuetext',value);
   };
   paint();
   r.oninput=()=>{
    S[key]=+r.value;paint();
    if(key==='restMins')resetRest();
    if(key==='volume'||key==='ambience')sound();
    if(key==='fov')G.resize();
    G.save();
   };
  });
  D.querySelector('.main').scrollTop=scroll||0;
  if(focus)D.querySelector('[data-a="'+focus+'"]')?.focus({preventScroll:true});
 }
 function soundInfo(){
   open('soundInfo',t('音の出所と利用条件','Sound sources and terms'),'sound',box(
    '<h3>'+t('海の環境音','Ocean sounds')+'</h3><p>'+t('水の流れ、泡、遠くのクジラの声、氷、川の流れ、熱水の低い音を、ゲーム内のプログラムで合成しています。','The game synthesizes currents, bubbles, distant whale calls, ice, river water and low vent sounds locally.')+'</p>'+
    '<div class="band">Web Audio API　／　audio.js　／　MIT License</div>'+
    '<p>'+t('実際の録音や音楽は使っていません。プログラムを再配布する場合は、同梱の著作権表示と許諾文を添えてください。','No recordings or music are included. Retain the copyright and licence notices when sharing the code.')+'</p>'+
    minor(t('図鑑の名前の読み上げには、この端末で使えるローカル音声だけを使います。','Guide names use an on-device voice only, when available.'))+
    '<div class="action">'+btn('pref:sound',t('音の設定に戻る','Sound settings'),'back')+'</div>'));
 }
 function restNow(){
  resetRest();G.stop();G.save();G.photo=false;
  open('break',t('ちょっと休もう','Take a little break'),'wave',
   '<section id="restPage">'+art+'<h3>'+t('海で、ひとやすみ。','A pause by the sea.')+'</h3><p>'+t('画面から目をはなして、遠くをながめてみよう。','Look away from the screen and gaze into the distance.')+'<br>'+t('プカはここで待っているよ。','Puka will wait right here.')+'</p>'+
   btn('close',t('つづける','Continue'),'play','primary')+'</section>');
  sound();
 }
 document.addEventListener('visibilitychange',()=>{last=performance.now();if(document.hidden)G.stop()});
 setInterval(()=>{
  const now=performance.now(),dt=now-last;last=now;
  if(!G.playing||document.hidden||!S.rest||G.panel==='break')return;
  elapsed+=Math.max(0,dt);
  if(elapsed>=S.restMins*60000)pending=true;
  if(pending&&!G.panel&&!G.photo)restNow();
 },1000);
 return {settings,resetRest,restNow,soundInfo};
};

