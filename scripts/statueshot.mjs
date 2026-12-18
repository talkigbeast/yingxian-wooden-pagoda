import puppeteer from 'puppeteer-core';
import fs from 'fs';
const browser = await puppeteer.launch({ executablePath: 'C:/Program Files/Google/Chrome/Application/chrome.exe', headless: 'new', args: ['--no-sandbox','--disable-gpu-sandbox','--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist','--hide-scrollbars','--window-size=1200,900'], defaultViewport:{width:1200,height:900} });
const page = await browser.newPage();
const errs=[]; page.on('pageerror',e=>errs.push(e.message));
await page.goto('http://127.0.0.1:8765/index.html?view=overview&anim=0', { waitUntil:'domcontentloaded', timeout:60000 });
await page.waitForFunction(()=>document.body.classList.contains('ready'),{timeout:120000,polling:300});
await new Promise(r=>setTimeout(r,2500));
await page.evaluate(()=>{ document.body.classList.add('focus-mode'); });
fs.mkdirSync('shots/statue', {recursive:true});
const views = process.argv.slice(2);
for (const v of views) {
  const [name, cx, cy, cz, tx, ty, tz, fov] = v.split(',');
  await page.evaluate(({cx,cy,cz,tx,ty,tz,fov})=>{ __YX.controls.maxPolarAngle = 3.08; __YX.controls.minDistance = 0.3; __YX.controls.target.set(+tx,+ty,+tz); __YX.camera.position.set(+cx,+cy,+cz); __YX.camera.fov = +fov; __YX.camera.updateProjectionMatrix(); __YX.controls.update(); }, {cx,cy,cz,tx,ty,tz,fov});
  await new Promise(r=>setTimeout(r,2200));
  await page.screenshot({ path: `shots/statue/${name}.png` });
  console.log('saved', name);
}
if (errs.length) console.log('ERR', errs.slice(0,5));
await browser.close();
