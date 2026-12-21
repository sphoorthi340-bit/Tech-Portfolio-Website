const {chromium}=require('playwright');
const assert=require('node:assert/strict');
const {spawn}=require('node:child_process');
const manifest=require('../projects.json');
(async()=>{
 const server=spawn(process.execPath,['tools/serve.mjs'],{env:{...process.env,PORT:'4191'},stdio:'ignore'});
 let browser;
 try{
  const base='http://127.0.0.1:4191/Tech-Portfolio-Website/';
  for(let i=0;i<50;i++){try{if((await fetch(base)).ok)break}catch{}await new Promise(r=>setTimeout(r,50));}
  browser=await chromium.launch({...(process.env.CHROMIUM_PATH?{executablePath:process.env.CHROMIUM_PATH}:{}),headless:true,args:['--no-sandbox']});
  for(const width of [320,390,768,1440]){
   const page=await browser.newPage({viewport:{width,height:900},reducedMotion:'reduce'});
   const requests=[];page.on('request',r=>requests.push(r.url()));
   await page.goto(base);await page.locator('#fail-relay').waitFor({state:'visible'});
   const cta=page.getByRole('link',{name:'Explore all 8 demos',exact:false});
   assert.equal(await cta.getAttribute('href'),'#projects');assert.ok((await cta.boundingBox()).y<750);
   assert.equal(await page.locator('.radio-overlay').evaluate(e=>getComputedStyle(e).display),'none');
   assert.equal(await page.locator('#replay-art').isDisabled(),true);
   await page.locator('#fail-relay').focus();await page.keyboard.press('Enter');
   assert.match(await page.locator('#route-status').innerText(),/not delivered/);
   await page.locator('#recompute-route').focus();await page.keyboard.press('Enter');
   assert.match(await page.locator('#route-status').innerText(),/5 → 4 → 1 · delivered/);
   await page.getByRole('button',{name:'Reset',exact:true}).click();
   assert.match(await page.locator('#route-status').innerText(),/5 → 2 → 1/);
   assert.equal(await page.locator('#recompute-route').isDisabled(),true);
   assert.equal(requests.some(url=>!url.startsWith('http://127.0.0.1:4191/')),false,'Homepage must not contact hosts or load external fonts');
   for(const p of manifest){
    const card=page.locator('.showcase-card').filter({has:page.getByRole('heading',{name:p.title,exact:true})});
    assert.equal(await card.locator(`a[href="${p.demo}"]`).count(),2);
    assert.equal(await card.locator(`a[href="https://github.com/sphoorthi340-bit/${p.repo}"]`).count(),1);
    for(const link of [p.case,'assets/previews/'+p.id+'.png'])assert.equal((await page.request.get(base+link)).status(),200);
   }
   await page.close();
  }
  const staticPage=await browser.newPage({javaScriptEnabled:false});await staticPage.goto(base);
  assert.equal(await staticPage.locator('#fail-relay').isVisible(),false);
  assert.match(await staticPage.locator('noscript').innerText(),/Explicit recomputation/);
  assert.equal(await staticPage.locator('.radio-stage').getAttribute('class'),'radio-stage');
  const page=await browser.newPage({reducedMotion:'no-preference'});await page.goto(base);
  await page.waitForFunction(()=>getComputedStyle(document.querySelector('#incoming')).animationName==='incoming');
  await page.getByRole('button',{name:'Replay route',exact:false}).click();
  assert.equal(await page.locator('#incoming').evaluate(e=>getComputedStyle(e).animationIterationCount),'1');
  await page.emulateMedia({reducedMotion:'reduce'});await page.waitForFunction(()=>document.querySelector('#replay-art').disabled);assert.equal(await page.locator('#replay-art').isDisabled(),true);
  console.log('PASS: fixture-backed failure/recompute/reset by keyboard at four widths; CTA, motion/replay, no-JS fallback, 8 case/preview/source mappings; zero homepage backend requests.');
 }finally{await browser?.close();server.kill();}
})().catch(e=>{console.error(e);process.exitCode=1});
