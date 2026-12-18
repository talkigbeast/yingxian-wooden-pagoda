import puppeteer from 'puppeteer-core';
const browser = await puppeteer.launch({ executablePath: 'C:/Program Files/Google/Chrome/Application/chrome.exe', headless: 'new', args: ['--no-sandbox','--disable-gpu-sandbox','--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist','--hide-scrollbars','--window-size=390,844'] });
const page = await browser.newPage();
await page.emulate({ viewport:{width:390,height:844,isMobile:true,hasTouch:true,isLandscape:false}, userAgent:'Mozilla/5.0 (iPhone; CPU iPhone OS 17_0 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/17.0 Mobile/15E148 Safari/604.1' });
const errs=[]; page.on('pageerror',e=>errs.push(e.message));
await page.goto('http://127.0.0.1:8765/index.html?fp=1&x=0&z=34.5&yaw=0&pitch=10', {waitUntil:'domcontentloaded', timeout:60000});
try { await page.waitForFunction(()=>document.body.classList.contains('ready'),{timeout:60000,polling:250}); } catch(e){ errs.push('timeout'); }
await new Promise(r=>setTimeout(r,2200));
await page.screenshot({path:'shots/m_fp.png'});
console.log(JSON.stringify(await page.evaluate(()=>({cls:document.body.className, coarse:matchMedia('(pointer: coarse)').matches, touch:__YX.fp.touchMode, joy:getComputedStyle(document.getElementById('fp-joystick')).display, loc:document.getElementById('fp-location').textContent})), null, 1));
if(errs.length) console.log('ERR',errs.slice(0,5));
await browser.close();
