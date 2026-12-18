import puppeteer from 'puppeteer-core';
const W = parseInt(process.argv[2] || '390', 10), H = parseInt(process.argv[3] || '844', 10);
const browser = await puppeteer.launch({ executablePath: 'C:/Program Files/Google/Chrome/Application/chrome.exe', headless: 'new', args: ['--no-sandbox', '--disable-gpu-sandbox', '--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist', '--hide-scrollbars', `--window-size=${W},${H}`], defaultViewport: { width: W, height: H } });
const page = await browser.newPage();
await page.goto('http://127.0.0.1:8765/index.html?anim=0&view=overview', { waitUntil: 'domcontentloaded', timeout: 60000 });
await page.waitForFunction(() => document.body.classList.contains('ready'), { timeout: 120000, polling: 300 });
await new Promise((r) => setTimeout(r, 1500));
const rects = await page.evaluate(() => {
  const r = (sel) => { const el = document.querySelector(sel); if (!el) return null; const b = el.getBoundingClientRect(); const cs = getComputedStyle(el); return { l: Math.round(b.left), t: Math.round(b.top), r: Math.round(b.right), b: Math.round(b.bottom), op: cs.opacity, w: Math.round(b.width) }; };
  return { vw: innerWidth, vh: innerHeight, dock: r('#dock'), layer: r('#layer-focus'), focus: r('#focus-chip'), heroCopy: r('.hero-copy') };
});
console.log(JSON.stringify(rects));
// gallery mobile screenshot + filter click test
await page.evaluate(() => { document.documentElement.style.scrollBehavior = 'auto'; const el = document.querySelector('#section-gallery'); window.scrollTo(0, el.getBoundingClientRect().top + window.scrollY - 10); document.querySelectorAll('.reveal').forEach((e) => e.classList.add('in')); });
await new Promise((r) => setTimeout(r, 1500));
await page.screenshot({ path: 'shots/m_gallery.png' });
await browser.close();
