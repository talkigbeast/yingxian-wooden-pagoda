import puppeteer from 'puppeteer-core';
const W = parseInt(process.argv[2]||'390',10), H = parseInt(process.argv[3]||'844',10);
const browser = await puppeteer.launch({ executablePath: 'C:/Program Files/Google/Chrome/Application/chrome.exe', headless: 'new', args: ['--no-sandbox','--disable-gpu-sandbox','--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist','--hide-scrollbars',`--window-size=${W},${H}`], defaultViewport:{width:W,height:H} });
const page = await browser.newPage();
await page.goto('http://127.0.0.1:8765/index.html?anim=0&explode=1&estage=1', { waitUntil:'domcontentloaded', timeout:60000 });
await page.waitForFunction(()=>document.body.classList.contains('ready'),{timeout:120000,polling:300});
await new Promise(r=>setTimeout(r,1200));
const out = await page.evaluate(()=>{
  const r = (el)=>{const b=el.getBoundingClientRect(); return [Math.round(b.left),Math.round(b.top),Math.round(b.right),Math.round(b.bottom),Math.round(b.height)];};
  const d=document.getElementById('dock'), p=document.getElementById('exp-panel');
  return { dock:r(d), panel:r(p), rows:[...d.children].map(c=>[c.className||c.tagName, Math.round(c.getBoundingClientRect().top), Math.round(c.getBoundingClientRect().height)]), labels:[...document.querySelectorAll('.exp-label')].map(e=>[e.querySelector('b').textContent, Math.round(e.getBoundingClientRect().left), Math.round(e.getBoundingClientRect().top), Math.round(e.getBoundingClientRect().right)]), vw: innerWidth, vh: innerHeight };
});
console.log(JSON.stringify(out));
await browser.close();
