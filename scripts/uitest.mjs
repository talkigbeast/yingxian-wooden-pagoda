import puppeteer from 'puppeteer-core';
const browser = await puppeteer.launch({ executablePath: 'C:/Program Files/Google/Chrome/Application/chrome.exe', headless: 'new', args: ['--no-sandbox','--disable-gpu-sandbox','--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist','--hide-scrollbars','--window-size=1280,800','--autoplay-policy=no-user-gesture-required'], defaultViewport:{width:1280,height:800} });
const page = await browser.newPage();
const errs=[]; page.on('pageerror',e=>errs.push('PAGEERR '+e.message)); page.on('console',m=>{ if(m.type()==='error') errs.push('CONSOLE '+m.text()); });
await page.goto('http://127.0.0.1:8765/index.html?view=overview&anim=0', {waitUntil:'domcontentloaded', timeout:60000});
try { await page.waitForFunction(()=>document.body.classList.contains('ready'),{timeout:60000,polling:250}); } catch(e){ errs.push('timeout'); }
await new Promise(r=>setTimeout(r,2600));
const sleep = (ms)=>new Promise(r=>setTimeout(r,ms));
const out = {};
out.initial = await page.evaluate(()=>({mode:__YX.state.mode, view:__YX.state.view, focus:document.body.classList.contains('focus-mode'), dockActive:[...document.querySelectorAll('#dock button.active')].map(b=>b.textContent.trim())}));
// view click
await page.click('#dock [data-view="top"]'); await sleep(250);
out.afterTop = await page.evaluate(()=>({view:__YX.state.view, cutaway:__YX.state.cutaway, focus:document.body.classList.contains('focus-mode'), hsHidden:document.getElementById('hotspot-layer').classList.contains('hidden-layer')}));
// cutaway
await page.click('#dock [data-mode="cutaway"]'); await sleep(250);
out.afterCut = await page.evaluate(()=>({cutaway:__YX.state.cutaway, focus:document.body.classList.contains('focus-mode'), cutShow:document.getElementById('cut-label-layer').classList.contains('show'), cutLabels:[...document.querySelectorAll('.cut-label')].filter(e=>e.style.display!=='none').length, active:[...document.querySelectorAll('#dock button.active')].map(b=>b.textContent.trim())}));
// back to orbit overview
await page.click('#dock [data-mode="orbit"]'); await sleep(250);
out.afterOrbit = await page.evaluate(()=>({cutaway:__YX.state.cutaway, view:__YX.state.view, focus:document.body.classList.contains('focus-mode'), cutShow:document.getElementById('cut-label-layer').classList.contains('show')}));
// hotspot
await page.evaluate(()=>{ document.querySelectorAll('.hotspot')[1].click(); }); await sleep(150);
out.hotspot = await page.evaluate(()=>({open:document.getElementById('hs-panel').classList.contains('open'), title:document.getElementById('hs-title').textContent, action:document.getElementById('hs-action').textContent}));
await page.click('#hs-action'); await sleep(300);
out.afterHsAction = await page.evaluate(()=>({view:__YX.state.view, open:document.getElementById('hs-panel').classList.contains('open'), focus:document.body.classList.contains('focus-mode')}));
// layer click
await page.evaluate(()=>{ document.documentElement.style.scrollBehavior='auto'; document.querySelector('.lv[data-layer="f3"]').click(); });
await sleep(150);
out.layer = await page.evaluate(()=>({name:document.querySelector('.ld-name').textContent, kind:document.querySelector('.ld-kind').textContent, tags:[...document.querySelectorAll('.ld-tags span')].map(e=>e.textContent)}));
// gallery lightbox
await page.evaluate(()=>{ document.querySelectorAll('.gallery-item')[0].click(); }); await sleep(200);
out.lb1 = await page.evaluate(()=>({open:document.getElementById('lightbox').classList.contains('open'), src:document.querySelector('.lb-img').getAttribute('src'), cap:document.querySelector('.lb-cap').textContent}));
await page.evaluate(()=>{ document.querySelector('.lb-next').click(); }); await sleep(120);
out.lb2 = await page.evaluate(()=>({src:document.querySelector('.lb-img').getAttribute('src'), count:document.querySelector('.lb-count').textContent}));
await page.keyboard.press('Escape'); await sleep(150);
out.lbClosed = await page.evaluate(()=>!document.getElementById('lightbox').classList.contains('open'));
// time button
await page.evaluate(()=>window.scrollTo(0,0)); await sleep(150);
await page.click('#dock [data-time="night"]'); await sleep(200);
out.time = await page.evaluate(()=>({time:__YX.state.time, target:__YX.env.targetName, active:[...document.querySelectorAll('#dock [data-time].active')].map(b=>b.textContent.trim())}));
// sound
await page.click('#btn-sound'); await sleep(500);
out.sound = await page.evaluate(()=>({on:__YX.state.soundOn, label:document.querySelector('#btn-sound .sound-label').textContent, cls:document.getElementById('btn-sound').classList.contains('active')}));
// enter fp through dock
await page.click('#dock [data-mode="fp"]'); await sleep(700);
out.fp = await page.evaluate(()=>({mode:__YX.state.mode, bodyCls:document.body.className, loc:document.getElementById('fp-location').textContent, locked:__YX.fp.locked, paused:__YX.fp.paused, dockActive:[...document.querySelectorAll('#dock button.active')].map(b=>b.textContent.trim())}));
// exit
await page.evaluate(()=>__YX.exitFP()); await sleep(300);
out.exitFp = await page.evaluate(()=>({mode:__YX.state.mode, view:__YX.state.view, bodyCls:document.body.className}));
out.errs = errs.slice(0,10);
console.log(JSON.stringify(out,null,1));
await browser.close();
