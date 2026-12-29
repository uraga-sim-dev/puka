// Local regression test. Requires Node.js, Playwright and Chrome.
'use strict';
const {chromium}=require('playwright');
const {pathToFileURL}=require('node:url');
const {resolve}=require('node:path');
const assert=require('node:assert/strict');
const url=pathToFileURL(resolve(__dirname,'../index.html')).href;
(async()=>{
 const browser=await chromium.launch({channel:'chrome',headless:true,args:['--disable-webgl','--mute-audio','--disable-background-networking']});
 try{
  const options={offline:true,locale:'ja-JP',viewport:{width:1280,height:720}};
  const page=await browser.newPage(options),errors=[];
  page.on('pageerror',e=>errors.push(e.message));
  const click=action=>page.locator('[data-a="'+action+'"]:visible').first().click();
  await page.goto(url,{waitUntil:'domcontentloaded'});
  await page.waitForFunction(()=>window.Game?.time>0);
  assert.equal(await page.evaluate(()=>PukaGraphics.mode),'2d');
  await click('start');
  const origin=await page.evaluate(()=>[Game.loc.lat,Game.loc.lon]);
  await page.keyboard.down('w');
  await page.waitForFunction(([lat,lon])=>Game.playing&&(Game.loc.lat!==lat||Game.loc.lon!==lon),origin);
  await page.keyboard.up('w');
  await page.keyboard.press('p');
  await click('shoot');
  await page.keyboard.press('Escape');
  await page.keyboard.press('j');
  await click('album');
  const photo=page.locator('[data-a^="pic:"] img');
  await photo.evaluate(img=>img.decode());
  assert.match(await photo.getAttribute('src'),/^data:image\/jpeg;base64,/);
  await page.keyboard.press('j');
  await page.keyboard.press('b');
  await click('kind:samples');
  await click('entry:fs_Anguilla_japonica');
  await page.locator('#compareSamples').click();
  await click('entry:fs_Cyprinus_carpio');
  const pair=await page.locator('#samplePair').innerText();
  assert(pair.includes('ニホンウナギ')&&pair.includes('コイ'));
  // Require actual model pixels on both sides, not just the names.
  await page.waitForFunction(()=>{
   const c=document.querySelector('#samplePair #turntable canvas');
   if(!c?.width||!c.height)return false;
   const ctx=c.getContext('2d'),half=Math.floor(c.width/2);
   return [0,half].every(x=>ctx.getImageData(x,0,half,c.height).data.some((v,i)=>i%4===3&&v>0));
  });
  assert.equal(await page.locator('#error').count(),0);
  assert.deepEqual(errors,[]);
  await page.close();

  const blocked=await browser.newPage(options);
  await blocked.addInitScript(()=>{HTMLCanvasElement.prototype.getContext=()=>null});
  await blocked.goto(url,{waitUntil:'domcontentloaded'});
  const error=blocked.locator('#error');
  await error.waitFor({state:'visible'});
  assert.match(await error.innerText(),/うみを うまく うつせなかったよ/);
  assert.match(await error.innerText(),/ハードウェア アクセラレーション/);
  assert.equal(await blocked.locator('.ocean-loading').count(),0);
  console.log('OK: WebGL disabled, swimming, photo, specimen comparison, no-canvas help');
 }finally{await browser.close()}
})().catch(e=>{console.error(e);process.exitCode=1});
