import puppeteer from 'puppeteer-core';
import fs from 'fs';
const W = 1440, H = 980;
const browser = await puppeteer.launch({ executablePath: 'C:/Program Files/Google/Chrome/Application/chrome.exe', headless: 'new', args: ['--no-sandbox', '--disable-gpu-sandbox', '--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist', '--hide-scrollbars', `--window-size=${W},${H}`], defaultViewport: { width: W, height: H } });
const page = await browser.newPage();
const errs = []; page.on('pageerror', (e) => errs.push(e.message));
await page.goto('http://127.0.0.1:8765/index.html?view=overview&anim=0', { waitUntil: 'domcontentloaded', timeout: 60000 });
await page.waitForFunction(() => document.body.classList.contains('ready'), { timeout: 120000, polling: 300 });
await new Promise((r) => setTimeout(r, 2000));
fs.mkdirSync('shots/gallery', { recursive: true });
await page.evaluate(() => { document.documentElement.style.scrollBehavior = 'auto'; const el = document.querySelector('#section-gallery'); window.scrollTo(0, el.getBoundingClientRect().top + window.scrollY - 20); });
await new Promise((r) => setTimeout(r, 1600));
await page.screenshot({ path: 'shots/gallery/all.png' });
// filter detail
await page.evaluate(() => document.querySelector('#gal-filters [data-cat="detail"]').click());
await new Promise((r) => setTimeout(r, 700));
const vis1 = await page.evaluate(() => ({ vis: [...document.querySelectorAll('.gallery-item')].filter((e) => !e.classList.contains('gal-hide')).length, active: document.querySelector('#gal-filters button.active').textContent }));
await page.screenshot({ path: 'shots/gallery/detail.png' });
// open first visible item
await page.evaluate(() => { const el = [...document.querySelectorAll('.gallery-item')].find((e) => !e.classList.contains('gal-hide')); el.click(); });
await new Promise((r) => setTimeout(r, 1400));
const lb = await page.evaluate(() => ({ open: document.getElementById('lightbox').classList.contains('open'), count: document.querySelector('.lb-count').textContent, cap: document.querySelector('.lb-cap').textContent, src: document.querySelector('.lb-img').getAttribute('src') }));
await page.screenshot({ path: 'shots/gallery/lightbox.png' });
console.log(JSON.stringify({ vis1, lb, errs }, null, 1));
await browser.close();
