import puppeteer from 'puppeteer-core';
import fs from 'fs';
const url = process.argv[2] || 'http://127.0.0.1:8765/index.html?anim=0&view=overview';
const outDir = process.argv[3] || 'shots/page';
const W = parseInt(process.argv[4] || '1440', 10), H = parseInt(process.argv[5] || '980', 10);
const browser = await puppeteer.launch({ executablePath: 'C:/Program Files/Google/Chrome/Application/chrome.exe', headless: 'new', args: ['--no-sandbox','--disable-gpu-sandbox','--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist','--hide-scrollbars',`--window-size=${W},${H}`], defaultViewport:{width:W,height:H,deviceScaleFactor:1} });
const page = await browser.newPage();
const errs=[]; page.on('pageerror',e=>errs.push(e.message)); page.on('console',m=>{ if(m.type()==='error' && !/favicon/.test(m.text())) errs.push(m.text()); });
await page.goto(url, { waitUntil:'domcontentloaded', timeout:60000 });
try { await page.waitForFunction(()=>document.body.classList.contains('ready'),{timeout:60000,polling:250}); } catch(e){ errs.push('timeout ready'); }
await new Promise(r=>setTimeout(r,2600));
await page.evaluate(()=>{ document.documentElement.style.scrollBehavior='auto'; });
fs.mkdirSync(outDir,{recursive:true});
const targets = [
  ['intro', '#section-intro', 0],
  ['intro_stats', '#section-intro', 560],
  ['structure_top', '#section-structure', 0],
  ['structure_mid', '#section-structure', 620],
  ['structure_bottom', '#section-structure', 1180],
  ['dougong', '#section-dougong', 0],
  ['guardian_top', '#section-guardian', 0],
  ['guardian_mid', '#section-guardian', 600],
  ['gallery', '#section-gallery', 0],
  ['notes_top', '#section-notes', 0],
  ['notes_bottom', '#section-notes', 760],
  ['footer', 'FOOTER', 0],
];
for (const [name, sel, off] of targets) {
  await page.evaluate(({sel,off})=>{ const el = sel==='FOOTER' ? document.querySelector('.site-footer') : document.querySelector(sel); const y = el.getBoundingClientRect().top + window.scrollY + off; window.scrollTo(0, y); }, {sel,off});
  await new Promise(r=>setTimeout(r,1300));
  await page.screenshot({path:`${outDir}/${name}.png`});
  console.log('saved', name, await page.evaluate(()=>Math.round(window.scrollY)));
}
console.log('height', await page.evaluate(()=>document.documentElement.scrollHeight));
if(errs.length) console.log('ERRORS', errs.slice(0,8));
await browser.close();
