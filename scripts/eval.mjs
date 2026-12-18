import puppeteer from 'puppeteer-core';
const url = process.argv[2];
const code = process.argv[3];
const browser = await puppeteer.launch({ executablePath: 'C:/Program Files/Google/Chrome/Application/chrome.exe', headless: 'new', args: ['--no-sandbox','--disable-gpu-sandbox','--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist','--window-size=1200,800'] , defaultViewport:{width:1200,height:800}});
const page = await browser.newPage();
page.on('pageerror', e => console.log('ERR', e.message));
await page.goto(url, { waitUntil: 'domcontentloaded', timeout: 60000 });
try { await page.waitForFunction(() => document.body.classList.contains('ready'), { timeout: 50000, polling: 250 }); } catch(e) { console.log('timeout'); }
await new Promise(r=>setTimeout(r, 800));
try { console.log(JSON.stringify(await page.evaluate(code), null, 1)); } catch(e) { console.log('EVALERR', e.message); }
await browser.close();
