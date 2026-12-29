// Run with Node.js, Playwright and Chrome. Add --pages to check the public build.
'use strict';
const {chromium}=require('playwright');
const {pathToFileURL}=require('node:url');
const {resolve}=require('node:path');
const assert=require('node:assert/strict');
const live=process.argv.includes('--pages');
const version='0.3.1-alpha.1';
const url=live?'https://uraga-sim-dev.github.io/puka/':pathToFileURL(resolve(__dirname,'../index.html')).href;
(async()=>{
 const b=await chromium.launch({channel:'chrome',headless:true,args:['--enable-unsafe-swiftshader','--mute-audio','--disable-background-networking']});
 try{
  const p=await b.newPage({viewport:{width:1280,height:720},offline:!live,hasTouch:true});
  const errors=[];
  p.on('pageerror',e=>errors.push(e.message));
  p.on('request',r=>{if(/^https?:/.test(r.url())&&!r.url().startsWith(url))errors.push('Offsite request')});
  p.setDefaultTimeout(18000);
  const tap=async a=>p.locator('[data-a="'+a+'"]:visible').first().tap();
  const arrive=()=>p.waitForFunction(()=>!Game.panel&&!Warp.busy&&Game.playing,null,{timeout:50000});
  await p.goto(url,{waitUntil:'domcontentloaded',timeout:90000});
  await p.waitForFunction(()=>window.Game?.time>0,null,{timeout:50000});
  assert.equal(await p.locator('meta[name=puka-version]').getAttribute('content'),version);
  assert.deepEqual(await p.evaluate(()=>[Fauna.regular.length,Fauna.specimens.length,SeaAtlas.list.length,SeaAtlas.wonders.length,Game.state.departAIS]),[878,1867,46,20,false]);
  await tap('start');
  await p.keyboard.press('m');await tap('flatMode');await tap('togglePins');
  const r=await p.locator('#planet').boundingBox();
  await p.touchscreen.tap(r.x+r.width*.565,r.y+r.height*.46);
  await arrive();
  await p.waitForFunction(()=>document.querySelector('#toast').innerText.includes('°'));
  const direct=await p.evaluate(()=>[Game.loc.lat,Game.loc.lon,Game.info.bottom,Game.loc.depth,Game.loc.site]);
  assert(Math.abs(direct[0]-7.2)<.9&&Math.abs(direct[1]-163.15)<.9&&direct[2]>direct[3]&&!direct[4]);
  console.log(version,'map tap',direct);
  await p.keyboard.press('m');await tap('browse:wonders');await p.fill('#find','さがみとらふ');
  await p.locator('#rows .mapResult').first().tap();await tap('go');await arrive();
  const loc=await p.evaluate(()=>[Game.loc.site,Game.loc.lat,Game.loc.lon,Game.info.bottom,Game.loc.depth]);
  console.log('Sagami Trough',loc);
  assert.deepEqual(loc.slice(0,3),['sea-sagami-trough',34.87909,139.52317]);
  assert(Math.abs(loc[3]-1438.5)<.1&&Math.abs(loc[4]-1435.5)<.1);
  await tap('location');await tap('readSite');
  assert(await p.locator('.troughProfile svg').isVisible());
  await tap('visit:sea-sagami-trough');await arrive();
  await p.keyboard.press('b');await tap('kind:animals');
  assert.match(await p.locator('.catalogSize').textContent(),/878/);
  await tap('kind:samples');
  assert.match(await p.locator('.catalogSize').textContent(),/1,867/);
  await tap('entry:fs_Anguilla_japonica');await p.locator('#compareSamples').tap();await tap('entry:fs_Cyprinus_carpio');
  const pair=await p.locator('#samplePair').innerText();
  assert(pair.includes('ニホンウナギ')&&pair.includes('コイ'));
  for(const view of ['top','front','side']){
   const option=p.locator('#specView [data-viewpoint="'+view+'"]');await option.tap();
   assert.equal(await option.getAttribute('aria-pressed'),'true');
  }
  assert.deepEqual(errors,[]);console.log('OK: map, guide, profile, specimens, no offsite request');
 }finally{await b.close()}
})().catch(e=>{console.error(e);process.exitCode=1});
