import puppeteer from 'puppeteer-core';
const browser = await puppeteer.launch({ executablePath: 'C:/Program Files/Google/Chrome/Application/chrome.exe', headless: 'new', args: ['--no-sandbox','--disable-gpu-sandbox','--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist','--hide-scrollbars','--window-size=820,620'], defaultViewport:{width:820,height:620} });
const page = await browser.newPage();
const errs=[]; page.on('pageerror',e=>errs.push('PAGEERR '+e.message)); page.on('console',m=>{ if(m.type()==='error') errs.push('CONSOLE '+m.text()); });
await page.goto('http://127.0.0.1:8765/index.html?view=overview&anim=0', { waitUntil:'domcontentloaded', timeout:60000 });
await page.waitForFunction(()=>document.body.classList.contains('ready'),{timeout:120000,polling:300});
const sleep = (ms)=>new Promise(r=>setTimeout(r,ms));
await sleep(1500);
const info = () => page.evaluate(()=>{
  const e = __YX.pagoda.explode.state;
  const atoms=[...__YX.pagoda.explode.atoms.values()];
  let maxOff = 0; for (const a of atoms) { const p = a.kind==='object' ? a.obj.position : a.group.position; maxOff = Math.max(maxOff, Math.hypot(p.x,p.y,p.z)); }
  return { explode: __YX.state.explode, estage: __YX.state.estage, exp: { stage: e.stage, p: +e.p.toFixed(2), w: e.w.map(v=>+v.toFixed(2)) }, maxOff: +maxOff.toFixed(2), maxDock: pageDock(), cls: document.body.className, labels:[...document.querySelectorAll('.exp-label')].filter(e=>e.style.display!=='none').length, toggle: document.getElementById('exp-toggle').textContent, range: document.getElementById('exp-range').value, cam: __YX.camera.position.toArray().map(v=>+v.toFixed(0)), tgt: __YX.controls.target.toArray().map(v=>+v.toFixed(0)), panel: getComputedStyle(document.getElementById('exp-panel')).opacity, dockActive:[...document.querySelectorAll('#dock button.active')].map(b=>b.textContent.trim()).join(',') };
  function pageDock(){ return 0; }
});
const clickAndSnap = async (sel) => { await page.click(sel); await sleep(120); return page.evaluate(()=>__YX.snapTransitions()); };
const out = {};
out.initial = await info();
await clickAndSnap('#dock [data-mode="explode"]'); await sleep(300);
out.enter = await info();
await clickAndSnap('#exp-stages [data-estage="2"]'); await sleep(200);
out.s2 = await info();
// record a stage-3 unit offset sample
await clickAndSnap('#exp-stages [data-estage="3"]'); await sleep(200);
out.s3 = await info();
out.sampleOffsets = await page.evaluate(()=>{ const A=__YX.pagoda.explode.atoms; const pick=(k)=>{const a=A.get(k); const p=a.kind==='object'?a.obj.position:a.group.position; return p.toArray().map(v=>+v.toFixed(1));}; return { chain0:pick('finial|chain|chain|c0'), buddha:pick('f1|shrine|buddha|a'), altar:pick('f1|shrine|altar|a'), rug0:pick('f1|roof|ridge|fujie'), dou:f1pick('dou'), platform_lower:pick('platform|base|lower|a'), platform_upper:pick('platform|base|upper|a') }; function f1pick(u){const a=[...A.values()].find(x=>x.layer==='f1'&&x.part==='dougong'&&x.unit===u); if(!a) return null; const p=a.group.position; return p.toArray().map(v=>+v.toFixed(1));} });
// slider 40
await page.evaluate(()=>{ const r=document.getElementById('exp-range'); r.value='40'; r.dispatchEvent(new Event('input',{bubbles:true})); });
await page.evaluate(()=>__YX.snapTransitions()); await sleep(200);
out.slider40 = await info();
// toggle -> expand (since targetP=0.4 <= 0.5 shows 分解展开)
await page.evaluate(()=>document.getElementById('exp-toggle').click()); await page.evaluate(()=>__YX.snapTransitions()); await sleep(200);
out.expand = await info();
// toggle -> collapse
await page.evaluate(()=>document.getElementById('exp-toggle').click()); await page.evaluate(()=>__YX.snapTransitions()); await sleep(300);
out.collapse = await info();
// toggle -> expand again
await page.evaluate(()=>document.getElementById('exp-toggle').click()); await page.evaluate(()=>__YX.snapTransitions()); await sleep(200);
out.again = await info();
// dock orbit exits explode & returns camera
await clickAndSnap('#dock [data-mode="orbit"]'); await sleep(400);
out.exit = await info();
// cutaway
await clickAndSnap('#dock [data-mode="cutaway"]'); await sleep(400);
out.cut = await page.evaluate(()=>({ cutaway:__YX.pagoda.cutaway, focus:document.body.classList.contains('focus-mode'), activeCut:document.querySelector('#dock [data-mode="cutaway"]').classList.contains('active'), hiddenAtoms: (()=>{let n=0; __YX.pagoda.explode.atoms.forEach(a=>{ if(a.kind==='group') a.group.children.forEach(ch=>{ if(ch.visible===false) n++; }); }); return n; })() }));
// orbit back
await clickAndSnap('#dock [data-mode="orbit"]'); await sleep(300);
out.orbitBack = await page.evaluate(()=>({ cutaway:__YX.pagoda.cutaway, view:__YX.state.view, active:[...document.querySelectorAll('#dock button.active')].map(b=>b.textContent.trim()).join(',') }));
// preset while explode: enter explode, then front preset should exit explode
await clickAndSnap('#dock [data-mode="explode"]'); await sleep(200);
await clickAndSnap('#dock [data-view="front"]'); await sleep(300);
out.presetFromExplode = await page.evaluate(()=>({ explode:__YX.state.explode, view:__YX.state.view, p:+__YX.pagoda.explode.state.p.toFixed(2), cam:__YX.camera.position.toArray().map(v=>+v.toFixed(0)), cls:document.body.className }));
// fp from explode
await clickAndSnap('#dock [data-mode="explode"]'); await sleep(200);
await page.click('#dock [data-mode="fp"]'); await sleep(500);
out.fpFromExplode = await page.evaluate(()=>({ explode:__YX.state.explode, mode:__YX.state.mode, cls:document.body.className, loc:document.getElementById('fp-location').textContent }));
await page.evaluate(()=>__YX.exitFP()); await sleep(300);
out.afterFp = await page.evaluate(()=>({ mode:__YX.state.mode, explode:__YX.state.explode }));
out.errs = errs.slice(0,8);
console.log(JSON.stringify(out, null, 1));
await browser.close();
