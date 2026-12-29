/* Original underwater ambience and bubble sounds, generated entirely offline. MIT. */
(() => {
  'use strict';
  // Low current cutoff and gain, fine turbulence centre and gain, mean bubble interval.
  const shelf = [390, .58, 960, .13, 14];
  const ice = [235, .50, 670, .08, 29];
  const profiles = {
    uraga:shelf, ocean:shelf, med:shelf, atlantic:shelf,
    reef:[480,.53,1230,.145,9], kelp:[335,.49,830,.11,13],
    deep:[215,.39,530,.065,23], trench:[172,.30,405,.043,34],
    polarN:ice, polarS:ice, vent:[236,.44,1490,.13,6],
    river:[645,.54,1480,.25,8], lake:[324,.43,720,.106,19],
    myth:[310,.47,778,.083,21], wreck:[165,.17,425,.022,Infinity]
  };
  let ctx, main, ambience, low, high, undertow, effects, enabled=false, volume=0, profile=shelf, fast=false;
  let next=Infinity, last=-Infinity, hidden=false, unlocking=false, ambientLevel=1;
  let place='', nextDetail=Infinity;
  const offshore=new Set(['ocean','atlantic','kelp']);
  const random=()=>2*Math.random()-1;
  // Short, decorrelated stereo loops, drifting past one another. Filtering the
  // continuous sources keeps the low-frequency components smooth at the seam.
  function layer(seconds, type, frequency, q, rate) {
    const sr=Math.min(ctx.sampleRate,24000);
    const buffer=ctx.createBuffer(2,Math.round(sr*seconds),sr);
    for(let ch=0;ch<2;ch++){
      const data=buffer.getChannelData(ch);
      let slow=0,mid=0;
      for(let i=0;i<data.length;i++){
        const r=random();
        slow+=.042*(r-slow);
        mid+=.26*(r-mid);
        // Join the filtered components smoothly over the final 8 ms.
        const seam=Math.min(1,i/(.008*sr),(data.length-1-i)/(.008*sr));
        data[i]=type==='lowpass' ? .15*r+seam*(2.25*slow+.42*mid) : .75*r+.35*mid*seam;
      }
    }
    const src=ctx.createBufferSource(), filter=ctx.createBiquadFilter(), gain=ctx.createGain();
    src.buffer=buffer;src.loop=true;src.playbackRate.value=rate;
    filter.type=type;filter.frequency.value=frequency;filter.Q.value=q;gain.gain.value=0;
    src.connect(filter);filter.connect(gain);gain.connect(ambience);
    // A sub-audible control signal only modulates water pressure. It never
    // connects directly to the output.
    const swell=ctx.createOscillator(),depth=ctx.createGain();
    swell.frequency.value=frequency<160 ? .241 : type==='lowpass' ? .087 : .137;
    depth.gain.value=0;
    swell.connect(depth);depth.connect(gain.gain);swell.start();src.start();
    return {filter,gain,depth,swell};
  }
  function target(param,value,tau) {
    param.setTargetAtTime(value,ctx.currentTime,tau);
  }
  function adjustLevel() {
    if(!ctx)return;
    const active=enabled&&!hidden&&volume>0;
    target(main.gain,active ? .43*volume : 0,active ? .12 : .014);
    target(ambience.gain,ambientLevel,ambientLevel ? .12 : .02);
  }
  function adjustWater(change) {
    if(!ctx)return;
    const [cut,base,centre,air,interval]=profile;
    const quiet=profile===profiles.wreck;
    const rush=!quiet&&fast;
    const smooth=quiet ? .20 : .62;
    target(low.filter.frequency,cut*(rush?1.32:1),smooth);
    target(low.gain.gain,base*(rush?1.12:1),smooth);
    target(low.depth.gain,base*.108,smooth);
    target(high.filter.frequency,centre*(rush?1.22:1),smooth);
    target(high.gain.gain,air*(rush?1.37:1),smooth);
    // Continuous low, uneven pressure at a vent. River water runs with
    // faster, broad-band swirls. No sound files or musical backing track.
    const vent=profile===profiles.vent, river=profile===profiles.river;
    target(undertow.filter.frequency,vent?94:465,smooth);
    target(undertow.gain.gain,vent ? .48 : river ? .13 : 0,smooth);
    target(undertow.depth.gain,vent ? .15 : river ? .06 : 0,smooth);
    target(high.swell.frequency,river ? .73 : .137,smooth);
    target(high.depth.gain,air*(river ? .52 : .23),smooth);
    if(change){
      // Retire old one-shots even if the player immediately switches back.
      if(effects)target(effects.gain,0,.065);
      effects=ctx.createGain();effects.connect(ambience);
      next=ctx.currentTime+interval*(.5+Math.random());
      nextDetail=ctx.currentTime+(profile===ice?2:4)+Math.random()*3;
    }
  }
  function start() {
    const Audio=window.AudioContext||window.webkitAudioContext;
    if(!Audio)return;
    try {
      if(!ctx||ctx.state==='closed') {
        ctx=new Audio();
        main=ctx.createGain();main.gain.value=0;
        const rumbleCut=ctx.createBiquadFilter();
        rumbleCut.type='highpass';rumbleCut.frequency.value=54;rumbleCut.Q.value=.6;
        main.connect(rumbleCut);rumbleCut.connect(ctx.destination);
        ambience=ctx.createGain();ambience.gain.value=ambientLevel;ambience.connect(main);
        low=layer(7.327,'lowpass',390,.3,.93);
        high=layer(5.713,'bandpass',960,.76,1.037);
        undertow=layer(8.419,'lowpass',94,.65,.78);
        hidden=document.hidden;
        adjustLevel();adjustWater(true);
      }
      if(ctx.state!=='running'&&!unlocking) {
        unlocking=true;
        ctx.resume().catch(()=>{}).finally(()=>{unlocking=false;});
      }
    } catch {
      // A blocked or missing audio device must not interrupt a dive.
      if(ctx)ctx.close().catch(()=>{});
      ctx=null;unlocking=false;
    }
  }
  function audible() {
    return ctx&&ctx.state==='running'&&enabled&&volume>0&&!hidden&&profile!==profiles.wreck;
  }
  // A small pocket of air rings briefly and rises in pitch as it contracts.
  // Render each irregular cluster once, with exponentially damped transients.
  function soundBuffer(buf,output){
    const sound=ctx.createBufferSource();
    sound.buffer=buf;sound.connect(output);
    sound.onended=()=>sound.disconnect();sound.start(ctx.currentTime);
  }
  function puff(gain,count,output=effects) {
    const sr=Math.min(24000,ctx.sampleRate),length=Math.ceil(sr*.42);
    const buf=ctx.createBuffer(2,length,sr);
    const left=buf.getChannelData(0),right=buf.getChannelData(1);
    const pan=.5+random()*.28;
    let at=0;
    for(let n=0;n<count;n++){
      const f=370+Math.random()*640,decay=.011+Math.random()*.016;
      const span=Math.min(Math.floor(sr*decay*6),length-at);
      const amp=gain*(.73+.27*Math.random());
      let phase=0;
      for(let i=0;i<span;i++) {
        const t=i/sr,attack=1-Math.exp(-t*870);
        phase+=2*Math.PI*f*(1+.38*(1-Math.exp(-t*66)))/sr;
        const x=amp*attack*Math.exp(-t/decay)*(Math.sin(phase)+.12*random());
        left[i+at]+=x*Math.sqrt(pan);
        right[i+at]+=x*Math.sqrt(1-pan);
      }
      at+=Math.round(sr*(.041+Math.random()*.079));
    }
    soundBuffer(buf,output);
  }
  // An irregular call or a flexing sheet of ice. Smoothly changing phase
  // and a slow envelope avoid high, percussive onsets.
  function passingSound(frozen){
    const sr=Math.min(24000,ctx.sampleRate);
    const seconds=frozen ? 1.2+Math.random()*.95 : 2.7+Math.random()*1.6;
    const buf=ctx.createBuffer(2,Math.ceil(sr*seconds),sr);
    const l=buf.getChannelData(0),r=buf.getChannelData(1);
    const base=(frozen?215:141)*(1+random()*.21);
    const direction=random(), detune=random()*.08;
    let phase=0, vibration=0, grit=0, smear=0;
    for(let i=0;i<l.length;i++){
      const u=i/l.length,t=i/sr;
      const envelope=Math.sin(Math.PI*u)**2;
      grit+=.087*(random()-grit);
      smear+=.0015*(grit-smear);
      const glide=frozen ? 1.7-.78*Math.sqrt(u)+.16*Math.sin(6.3*u)+.34*smear
                         : 1.21-.55*u+.18*Math.sin(4.8*u)+.018*Math.sin(t*7.3)+.08*smear;
      phase+=Math.PI*2*base*glide/sr;
      vibration+=Math.PI*2*base*(1.72+detune+.13*Math.sin(u*9))/sr;
      const x=frozen ? .052*envelope*(.55+.45*Math.sin(t*26+9*smear))*
                         (Math.sin(phase)+.42*Math.sin(vibration)+1.8*grit)
                     : .061*envelope*(Math.sin(phase)+.29*Math.sin(2*phase+smear*4)+.18*grit);
      l[i]=x*(.83+direction*.15);
      r[i]=x*(.83-direction*.15);
    }
    soundBuffer(buf,effects);
  }
  function bubble() {
    if(!audible()||ctx.currentTime-last<.27)return;
    last=ctx.currentTime;
    puff(.20,3,main);
  }
  const percent=v=>Math.max(0,Math.min(100,Number(v)||0))*.01;
  function set(on,level,area,movingFast,ambiencePercent=100) {
    const v=percent(level),a=percent(ambiencePercent);
    if(enabled!==!!on||volume!==v||ambientLevel!==a) {
      enabled=!!on;volume=v;ambientLevel=a;adjustLevel();
    }
    const p=profiles[area]||shelf;
    if(place!==area||fast!==!!movingFast) {
      const change=place!==area;
      profile=p;place=area;fast=!!movingFast;adjustWater(change);
    }
    if(!audible()||!ambientLevel)return;
    if(ctx.currentTime>=next){
      const soft=area==='deep'||area==='trench';
      if(ctx.currentTime-last>1)puff(soft ? .031 : .066,Math.random()<.6?1:2);
      next=ctx.currentTime+profile[4]*(.5+Math.random());
    }
    if(ctx.currentTime>=nextDetail){
      if(profile===ice || offshore.has(area))passingSound(profile===ice);
      nextDetail=ctx.currentTime+(profile===ice ? 10+Math.random()*17 : 21+Math.random()*37);
    }
  }
  document.addEventListener('visibilitychange',()=>{
    hidden=document.hidden;
    adjustLevel();
    if(ctx&&!hidden)next=ctx.currentTime+profile[4]*(.5+Math.random());
  });
  window.SeaSound={start,set,bubble};
})();
