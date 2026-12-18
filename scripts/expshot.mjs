import puppeteer from 'puppeteer-core';
import fs from 'fs';
const url = process.argv[2];
const outDir = process.argv[3];
const W = parseInt(process.argv[4] || '1440', 10), H = parseInt(process.argv[5] || '900', 10);
fs.mkdirSync(outDir, { recursive: true });
const browser = await puppeteer.launch({ executablePath: 'C:/Program Files/Google/Chrome/Application/chrome.exe', headless: 'new', args: ['--no-sandbox','--disable-gpu-sandbox','--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist','--hide-scrollbars',`--window-size=${W},${H}`], defaultViewport:{width:W,height:H} });
const page = await browser.newPage();
const errs=[]; page.on('pageerror',e=>errs.push(e.message)); page.on('console',m=>{ if(m.type()==='error') errs.push(m.text()); });
await page.goto(url, { waitUntil:'domcontentloaded', timeout:60000 });
try { await page.waitForFunction(()=>document.body.classList.contains('ready'),{timeout:120000,polling:300}); } catch(e){ errs.push('timeout'); }
await new Promise(r=>setTimeout(r, 1500));
async function shot(name, js, wait=2500) {
  if (js) await page.evaluate(js);
  await new Promise(r=>setTimeout(r, wait));
  await page.screenshot({ path: `${outDir}/${name}.png` });
  console.log('saved', name);
}
await shot('0_assembled', "(()=>{const c=__YX.camera,t=__YX.controls.target; c.position.set(95,62,165); t.set(-4,42,0); __YX.controls.update();})()", 2500);
await shot('1_layer', "(()=>{__YX.pagoda.explode.configure(1,1,true); const c=__YX.camera,t=__YX.controls.target; c.position.set(105,72,188); t.set(-4,52,0); __YX.controls.update();})()", 3000);
await shot('2_part', "(()=>{__YX.pagoda.explode.configure(2,1,true); const c=__YX.camera,t=__YX.controls.target; c.position.set(120,86,214); t.set(-4,60,0); __YX.controls.update();})()", 3000);
await shot('3_unit', "(()=>{__YX.pagoda.explode.configure(3,1,true); const c=__YX.camera,t=__YX.controls.target; c.position.set(132,94,236); t.set(-4,64,0); __YX.controls.update();})()", 3000);
if (errs.length) console.log('ERRORS', errs.slice(0,8));
await browser.close();
