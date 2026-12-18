import puppeteer from 'puppeteer-core';
import fs from 'fs';
const browser = await puppeteer.launch({ executablePath: 'C:/Program Files/Google/Chrome/Application/chrome.exe', headless: 'new', args: ['--no-sandbox','--disable-gpu-sandbox','--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist','--hide-scrollbars','--window-size=1440,900'], defaultViewport:{width:1440,height:900} });
const page = await browser.newPage();
const errs=[]; page.on('pageerror',e=>errs.push('PAGEERR '+e.message)); page.on('console',m=>{ if(m.type()==='error') errs.push('CONSOLE '+m.text()); });
await page.goto('http://127.0.0.1:8765/index.html?view=overview&anim=0', { waitUntil:'domcontentloaded', timeout:60000 });
await page.waitForFunction(()=>document.body.classList.contains('ready'),{timeout:120000,polling:300});
const sleep = (ms)=>new Promise(r=>setTimeout(r,ms));
await sleep(3000);
fs.mkdirSync('shots/exptest', {recursive:true});
const snap = async (name) => { await page.screenshot({path:`shots/exptest/${name}.png`}); console.log('shot', name); };
const info = () => page.evaluate(()=>{
  const e = __YX.pagoda.explode.state;
  const atoms=[...__YX.pagoda.explode.atoms.values()];
  let maxOff = 0; for (const a of atoms) { const p = a.kind==='object' ? a.obj.position : a.group.position; maxOff = Math.max(maxOff, Math.hypot(p.x,p.y,p.z)); }
  return { explode: __YX.state.explode, estage: __YX.state.estage, ep: +__YX.state.ep.toFixed(2), exp: { stage: e.stage, p: +e.p.toFixed(2), tP: e.targetP, w: e.w.map(v=>+v.toFixed(2)) }, maxOff: +maxOff.toFixed(2), cls: document.body.className, dockActive:[...document.querySelectorAll('#dock button.active')].map(b=>b.textContent.trim()), panelOp: getComputedStyle(document.getElementById('exp-panel')).opacity, labels:[...document.querySelectorAll('.exp-label')].filter(e=>e.style.display!=='none').length, toggle: document.getElementById('exp-toggle').textContent, range: document.getElementById('exp-range').value, cam: __YX.camera.position.toArray().map(v=>+v.toFixed(1)), tgt: __YX.controls.target.toArray().map(v=>+v.toFixed(1)) };
});
const out = {};
out.initial = await info();
await page.click('#dock [data-mode="explode"]'); await sleep(3500);
out.enter = await info(); await snap('1_enter');
await page.click('#exp-stages [data-estage="2"]'); await sleep(3000);
out.stage2 = await info(); await snap('2_stage2');
await page.click('#exp-stages [data-estage="3"]'); await sleep(3000);
out.stage3 = await info(); await snap('3_stage3');
// slider to 35
await page.evaluate(()=>{ const r=document.getElementById('exp-range'); r.value='35'; r.dispatchEvent(new Event('input',{bubbles:true})); }); await sleep(2500);
out.slider35 = await info(); await snap('4_slider35');
// toggle: currently targetP=0.35 -> shows 分解展开 -> click => 1
await page.click('#exp-toggle'); await sleep(2500);
out.toggle1 = await info();
// toggle => 0
await page.click('#exp-toggle'); await sleep(3000);
out.toggle0 = await info(); await snap('5_assembled');
// toggle => 1 again
await page.click('#exp-toggle'); await sleep(2500);
out.toggleAgain = await info();
// orbit (exit)
await page.click('#dock [data-mode="orbit"]'); await sleep(3500);
out.exit = await info(); await snap('6_exit');
// cutaway
await page.click('#dock [data-mode="cutaway"]'); await sleep(3000);
out.cutaway = await page.evaluate(()=>{ const p=__YX.pagoda; return { cutaway: p.cutaway, st: p.explode.state, focus: document.body.classList.contains('focus-mode'), hs: document.getElementById('hotspot-layer').classList.contains('hidden-layer') }; });
await snap('7_cutaway');
await page.click('#dock [data-mode="cutaway"]'); await sleep(2500);
// fp
await page.click('#dock [data-mode="fp"]'); await sleep(2500);
out.fp = await page.evaluate(()=>({ mode:__YX.state.mode, cls:document.body.className, loc:document.getElementById('fp-location').textContent }));
await page.evaluate(()=>__YX.exitFP()); await sleep(1500);
out.afterFp = await info();
if (errs.length) out.errs = errs.slice(0,8);
console.log(JSON.stringify(out, null, 1));
await browser.close();
