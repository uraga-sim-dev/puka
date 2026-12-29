// Local controls for a shared family computer. No logins or timers that end a dive.
window.familyControls=({G,D,open,box,btn,t,minor,sound,I,closePanel})=>{
 const S=G.state;
 let tab='sound',elapsed=0,last=performance.now(),pending=false;
 const resetRest=()=>{elapsed=0;last=performance.now();pending=false};
 const label=(ja,en)=>t(ja,en);
 const option=(s,v)=>'<div class="option"><span>'+s+'</span>'+v+'</div>';
 function switcher(id,name){
  const on=!!S[id];
  return '<button data-a="toggle:'+id+'" aria-label="'+name+'" role="switch" aria-checked="'+on+'" class="sea-toggle '+(on?'checked':'')+'"><i></i><span>'+(on?'ON':'OFF')+'</span></button>';
 }
 const readout=(key,value,unit)=>key==='speedLimit'?Units.speed(+value):key==='distance'?Units.size(+value):value+unit;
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
   '<small>'+t('深い海や、しずんだ船のそばでは、静かになります。','Sounds soften in deep water and near wrecks.')+'</small></div></aside></div>';
 }
 function displayPane(){
  const choice=(id,name,units,on)=>btn('units:'+id,'<strong>'+name+'</strong><small>'+units+'</small>','','unitChoice'+(on?' selected':''));
  return option(t('言語','Language'),btn('language',t('日本語 → English','English → 日本語')))+
   option(t('ふりがな','Furigana for Japanese'),switcher('furigana',t('ふりがな','Furigana for Japanese')))+
   option(t('単位','Units'),'<div class="unitChoices" role="group" aria-label="'+t('単位','Units')+'">'+
    choice('metric',t('メートル法','Metric'),'m · km · km/h',!Units.us)+
    choice('us',t('アメリカ式','US'),'ft · mi · mph',Units.us)+'</div>')+
   option(t('快適モード','Comfort mode')+minor(t('光の動きを抑え、全開を使わずに泳ぎます。','Slower light changes, no speed boost.')),switcher('comfort',t('快適モード','Comfort mode')))+
   (S.comfort?option(t('巡航の最高速度','Cruise speed limit'),range('speedLimit',t('巡航速度','Cruise speed'),5,42,1)):'')+
   option(t('生き物の名前と遠くの目印','Names and distant markers'),switcher('labels',t('名前','Labels')))+
   option(t('岩やサンゴを隠す','Hide seabed scenery'),switcher('reliefOnly',t('海底の装飾を隠す','Hide scenery')))+
   option(t('視野角','Field of view'),range('fov',t('視野角','Field of view'),42,79,1,'°'))+
   option(t('カメラの感度','Sensitivity'),range('sensitivity',t('感度','Sensitivity'),.3,2,.1))+
   option(t('カメラの距離','Camera distance'),range('distance',t('距離','Distance'),4,9,.1))+
   option(t('描画品質','Resolution'),btn('quality',S.quality===1?t('高画質','High'):t('軽量','Low')));
 }
 function breaksPane(){
  return '<h3>'+t('ひと息つく時間','Time for a break')+'</h3>'+
   option(t('休憩の声かけ','Break reminders'),switcher('rest',t('休憩の声かけ','Reminders')))+
   (S.rest?option(t('声をかける間隔','Every'),range('restMins',t('間隔','Every'),5,60,5,t(' 分',' min'))):'')+
   '<p>'+t('遊んだ時間に合わせて休憩をおすすめします。いつでも同じ場所から続けられます。','A gentle reminder pauses your swim. Continue from the same place whenever you wish.')+'</p>'+
   '<div class="action">'+btn('restNow',t('休憩の画面を見る','Preview reminder'),'wave')+'</div>'+
   '<h4>'+t('記録の保存先','Your records')+'</h4>'+minor(t('写真、見つけた生き物、ゲーム内の位置は、このブラウザだけに保存します。名前や連絡先の入力はいりません。','Photos, discoveries and in-game positions stay in this browser. No name or contact information required.'));
 }
 function settings(which=tab){
  tab=which;
  const tabs=[['sound','sound','音','Sound'],['view','settings','速さ・表示','Speed & display'],['rest','wave','休憩・記録','Breaks & records']];
  const nav=tabs.map(([id,icon,ja,en])=>btn('pref:'+id,t(ja,en),icon,tab===id?'selected':'')).join('');
  open('settings',t('保護者向け設定','Family settings'),'settings',
   '<div id="preferences"><nav class="prefTabs">'+nav+'</nav><div class="prefBody">'+
   (tab==='sound'?audioPane():tab==='view'?displayPane():breaksPane())+'</div>'+
   '<footer>'+btn('help',t('遊び方','Help'),'help','')+btn('credits',t('出典と制作','Credits'),'book','')+
    (G.playing?btn('title',t('タイトルへ','Title screen'),'back',''):'')+'</footer></div>');
  D.querySelectorAll('.prefTabs button,.unitChoice').forEach(b=>b.setAttribute('aria-pressed',String(b.classList.contains('selected'))));
  D.querySelectorAll('input').forEach(r=>{
   const paint=()=>{
    r.style.setProperty('--level',100*(+r.value- +r.min)/(+r.max- +r.min)+'%');
    const value=readout(r.dataset.key,r.value,r.dataset.unit);
    r.nextElementSibling.textContent=value;
    r.setAttribute('aria-valuetext',value);
   };
   paint();
   r.oninput=()=>{S[r.dataset.key]=+r.value;paint();if(r.dataset.key==='restMins')resetRest();sound();G.resize();G.save();};
  });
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

