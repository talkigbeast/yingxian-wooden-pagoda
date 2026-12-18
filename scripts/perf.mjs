import puppeteer from 'puppeteer-core';
const browser = await puppeteer.launch({ executablePath: 'C:/Program Files/Google/Chrome/Application/chrome.exe', headless: 'new', args: ['--no-sandbox','--disable-gpu-sandbox','--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist','--window-size=1000,700'], defaultViewport:{width:1000,height:700} });
const page = await browser.newPage();
page.on('pageerror', e => console.log('ERR', e.message));
await page.goto('http://127.0.0.1:8765/index.html?view=overview&anim=0', { waitUntil:'domcontentloaded', timeout:60000 });
await page.waitForFunction(()=>document.body.classList.contains('ready'),{timeout:120000,polling:300});
const measure = async (label, js) => {
  const ms = await page.evaluate(async (js)=>{ if(js) eval(js); const t0=performance.now(); for(let i=0;i<3;i++){ await new Promise(r=>requestAnimationFrame(r)); } return (performance.now()-t0)/3; }, js);
  console.log(label, ms.toFixed(1)+'ms/frame');
};
await measure('baseline');
await measure('no foliage shadow', "(()=>{__YX.env.trees.forEach(t=>{t.foliage.castShadow=false;});})()");
await measure('no tree shadow at all', "(()=>{__YX.env.trees.forEach(t=>{t.group.traverse(o=>o.castShadow=false);});})()");
await measure('no trees visible', "(()=>{__YX.env.trees.forEach(t=>{t.group.visible=false;});})()");
await browser.close();
