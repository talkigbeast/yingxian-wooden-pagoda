// ---------------------------------------------------------------------------
// 编辑区交互：数字滚动、层位选择、图集灯箱、滚动显现
// ---------------------------------------------------------------------------
const LAYER_DATA = {
  finial: { kind: '塔刹', name: '塔刹 · 冠表全塔', meta: '总高 11.77 m（复原口径）', desc: '砖砌仰莲刹座之上，铁质刹身由覆钵、五重相轮、圆光、仰月、宝盖与宝珠层层收束；八条铁链斜拉至攒尖顶垂脊。另一组实测数据为刹座 2.17 m + 铁刹 9.95 m。', tags: ['覆钵', '五重相轮', '八条铁链', '11.77 m'] },
  f5: { kind: '明层 · 五层', name: '五层明层 · 毗卢遮那佛', meta: '层高 10.01 m（含顶盖校正 10.97 m）｜每面面阔 8.02 m', desc: '五层是塔身最高的礼佛层，平面收至最小：每面面阔 8.02 m。内槽中央塑毗卢遮那佛，八大菩萨分坐八方；上覆八角攒尖顶，檐下斗拱仍出三跳。', tags: ['八角攒尖顶', '面阔 8.02 m', '八角坛座', '八大菩萨'] },
  a4: { kind: '暗层 · 四', name: '暗层四 · 五层平座', meta: '位于四层檐与五层楼面之间', desc: '平座暗层不对外开放，内部以斜撑与梁枋组成刚性“箍”。五层平座铺作减为两跳五铺作，是六重檐下出跳最少的一处。', tags: ['平座铺作', '两跳五铺作', '刚性层', '斜撑'] },
  f4: { kind: '明层 · 四层', name: '四层明层 · 释迦与文殊普贤', meta: '层高 7.83 m｜每面面阔 8.47 m', desc: '四层坛座上塑释迦牟尼像，阿难、迦叶、文殊、普贤分列两侧，其中文殊、普贤被确认为辽代原塑。南檐下悬明武宗朱厚照“天下奇观”匾。', tags: ['辽代原塑', '面阔 8.47 m', '“天下奇观”匾'] },
  a3: { kind: '暗层 · 三', name: '暗层三 · 四层平座', meta: '位于三层檐与四层楼面之间', desc: '暗层将上下两层的柱网“叉柱造”咬合在一起：上层柱脚开叉，叉入下层斗拱，柱列逐层内收半柱径，形成柔和收分。', tags: ['叉柱造', '满布斜撑', '逐层收分'] },
  f3: { kind: '明层 · 三层', name: '三层明层 · 四方佛', meta: '层高 8.85 m｜每面面阔 8.94 m', desc: '三层内槽为八角形坛座，上塑四方佛，面向四方；南面檐下悬金明昌五年（1194 年）王瓛所题“释迦塔”匾，是木塔最古老的“身份证”。', tags: ['四方佛', '面阔 8.94 m', '“释迦塔”金代原匾', '六铺作'] },
  a2: { kind: '暗层 · 二', name: '暗层二 · 三层平座', meta: '位于二层檐与三层楼面之间', desc: '暗层内斜撑交错成网，与内外两圈柱列共同把塔身箍成整体；外槽原本还砌有夹泥墙，形成第二道抗侧力防线。', tags: ['斜撑成网', '第二道防线', '平座层'] },
  f2: { kind: '明层 · 二层', name: '二层明层 · 结构最薄弱处', meta: '层高 8.84 m｜每面面阔 9.31 m', desc: '二层内槽方形坛座上塑一佛二菩萨与两尊胁侍菩萨。它也是全塔倾斜最严重的部位：2020 年 8 月，西南侧 23 号柱柱头相对柱脚向东北偏移 576.4 mm，仍以每年 2–3 mm 持续发展。', tags: ['面阔 9.31 m', '23 号柱 576.4 mm', '每年 2–3 mm', '七铺作双杪双下昂'] },
  a1: { kind: '暗层 · 一', name: '暗层一 · 二层平座', meta: '位于一层上檐与二层楼面之间', desc: '一层大佛头顶的斗八藻井向上穿入暗层空间，既利用了塔心的高大净空，也让暗层梁架避开佛像，兼顾结构与礼佛功能。', tags: ['斗八藻井', '一层平座', '梁架避让'] },
  f1: { kind: '明层 · 一层', name: '一层明层 · 释迦牟尼佛', meta: '层高 14.65 m｜每面面阔 9.83 m｜副阶面阔 12.53 m', desc: '底层设外廊柱、檐柱、内槽柱三圈柱网，副阶周匝形成重檐。内槽供奉通高约 11 米的释迦牟尼坐像，莲座底径 5.80 m，像顶为斗八藻井；外檐斗拱为全塔最高的双杪双下昂七铺作。', tags: ['副阶周匝', '释迦牟尼佛', '七铺作', '六幅壁画', '藻井直径 9.48 m'] },
  base: { kind: '台基', name: '台基 · 千年稳卧', meta: '设计总高 4.40 m（实测 3.76 m）', desc: '下层方形台基边长约 40 m、高 1.66 m；上层八角形台基对边直径约 35.47 m、高 2.10 m。高大石台让木构底部远离地下水气，转角与月台望柱上安放 17 处辽代石狮角兽。', tags: ['下层方台 40 m', '上层八角 35.47 m', '角兽 17 块', '排水防潮'] },
};

export function initPage() {
  // ---------- 出现动画 ----------
  const io = new IntersectionObserver((entries) => {
    entries.forEach((en) => { if (en.isIntersecting) { en.target.classList.add('in'); io.unobserve(en.target); } });
  }, { threshold: 0.12, rootMargin: '0px 0px -6% 0px' });
  document.querySelectorAll('.reveal').forEach((el) => io.observe(el));

  // ---------- 数字滚动 ----------
  const fmt = (v, dec, plain = false) => plain ? v.toFixed(dec) : v.toLocaleString('zh-CN', { minimumFractionDigits: dec, maximumFractionDigits: dec });
  const animNum = (el) => {
    const target = parseFloat(el.dataset.count);
    const dec = parseInt(el.dataset.decimals || '0', 10);
    const plain = el.dataset.plain === '1';
    const prefix = el.dataset.prefix || '', suffix = el.dataset.suffix || '';
    const t0 = performance.now(), dur = 1500;
    const step = (now) => {
      const k = Math.min(1, (now - t0) / dur);
      const e = 1 - Math.pow(1 - k, 3);
      el.textContent = prefix + fmt(target * e, dec, plain) + suffix;
      if (k < 1) requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  };
  const ioNum = new IntersectionObserver((entries) => {
    entries.forEach((en) => { if (en.isIntersecting) { animNum(en.target); ioNum.unobserve(en.target); } });
  }, { threshold: 0.4 });
  document.querySelectorAll('[data-count]').forEach((el) => ioNum.observe(el));

  // ---------- 层位选择 ----------
  const detail = document.querySelector('#layer-detail');
  const btns = Array.from(document.querySelectorAll('.lv[data-layer], .layer-chip[data-layer]'));
  function selectLayer(key) {
    const d = LAYER_DATA[key];
    if (!d || !detail) return;
    btns.forEach((b) => b.classList.toggle('active', b.dataset.layer === key));
    detail.classList.remove('swap');
    void detail.offsetWidth;
    detail.classList.add('swap');
    detail.querySelector('.ld-kind').textContent = d.kind;
    detail.querySelector('.ld-name').textContent = d.name;
    detail.querySelector('.ld-meta').textContent = d.meta;
    detail.querySelector('.ld-desc').textContent = d.desc;
    const tags = detail.querySelector('.ld-tags');
    tags.innerHTML = d.tags.map((t) => `<span>${t}</span>`).join('');
  }
  btns.forEach((b) => b.addEventListener('click', () => selectLayer(b.dataset.layer)));
  selectLayer('f2');

  // ---------- 图集分类筛选 + 灯箱 ----------
  const items = Array.from(document.querySelectorAll('.gallery-item'));
  const lb = document.querySelector('#lightbox');
  const filterBtns = Array.from(document.querySelectorAll('#gal-filters button'));
  let activeItems = items.slice();
  filterBtns.forEach((btn) => btn.addEventListener('click', () => {
    const cat = btn.dataset.cat || 'all';
    filterBtns.forEach((b) => b.classList.toggle('active', b === btn));
    items.forEach((el) => el.classList.toggle('gal-hide', cat !== 'all' && el.dataset.cat !== cat));
    activeItems = items.filter((el) => cat === 'all' || el.dataset.cat === cat);
  }));
  if (lb && items.length) {
    const img = lb.querySelector('.lb-img'), vid = lb.querySelector('.lb-video'), cap = lb.querySelector('.lb-cap'), crd = lb.querySelector('.lb-credit'), counter = lb.querySelector('.lb-count'), srcLink = lb.querySelector('#lb-src');
    let idx = 0;
    const stopVideo = () => {
      if (!vid) return;
      try { vid.pause(); } catch (e) { /* */ }
      if (!vid.hidden) { vid.hidden = true; vid.removeAttribute('src'); try { vid.load(); } catch (e) { /* */ } }
    };
    const show = (i) => {
      const list = activeItems.length ? activeItems : items;
      idx = (i + list.length) % list.length;
      const el = list[idx];
      const isVideo = !!el.dataset.video;
      if (isVideo && vid) {
        // 参考纪录影像：灯箱内直接播放本地影片，并给出原始 YouTube 链接
        img.hidden = true; img.removeAttribute('src');
        vid.hidden = false;
        if (vid.getAttribute('src') !== el.dataset.video) {
          vid.src = el.dataset.video;
          vid.poster = el.dataset.poster || el.dataset.full || '';
        }
        try { vid.currentTime = 0; } catch (e) { /* */ }
        const p = vid.play();
        if (p && p.catch) p.catch(() => { /* 浏览器阻止自动播放时由用户点按播放 */ });
      } else {
        stopVideo();
        img.hidden = false;
        img.src = el.dataset.full || el.querySelector('img')?.src || '';
        img.alt = el.dataset.title || '';
      }
      if (srcLink) {
        if (el.dataset.src) { srcLink.href = el.dataset.src; srcLink.hidden = false; }
        else { srcLink.removeAttribute('href'); srcLink.hidden = true; }
      }
      cap.textContent = el.dataset.title || '';
      crd.textContent = el.dataset.credit || '';
      counter.textContent = `${String(idx + 1).padStart(2, '0')} / ${String(list.length).padStart(2, '0')}`;
    };
    const open = (i) => { show(i); lb.classList.add('open'); document.body.classList.add('lb-open'); };
    const close = () => { stopVideo(); lb.classList.remove('open'); document.body.classList.remove('lb-open'); };
    items.forEach((el) => el.addEventListener('click', () => open(activeItems.indexOf(el))));
    lb.querySelector('.lb-close')?.addEventListener('click', close);
    lb.querySelector('.lb-prev')?.addEventListener('click', (e) => { e.stopPropagation(); show(idx - 1); });
    lb.querySelector('.lb-next')?.addEventListener('click', (e) => { e.stopPropagation(); show(idx + 1); });
    lb.addEventListener('click', (e) => { if (e.target === lb) close(); });
    window.addEventListener('keydown', (e) => {
      if (!lb.classList.contains('open')) return;
      if (e.target === vid) return; // 播放器聚焦时不抢占方向键（留给快进/快退）
      if (e.key === 'Escape') close();
      else if (e.key === 'ArrowLeft') show(idx - 1);
      else if (e.key === 'ArrowRight') show(idx + 1);
    });
  }

  // ---------- 跳转到 3D 视角 / 第一人称 ----------
  document.querySelectorAll('[data-goto-view]').forEach((btn) => btn.addEventListener('click', () => {
    const v = btn.dataset.gotoView;
    window.scrollTo({ top: 0, behavior: 'smooth' });
    setTimeout(() => document.querySelector(`#dock [data-view="${v}"]`)?.click(), 560);
  }));
  document.querySelectorAll('[data-goto-fp]').forEach((btn) => btn.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
    setTimeout(() => document.querySelector('#cta-fp')?.click(), 560);
  }));

  // ---------- 底部 “回到顶部” ----------
  document.querySelectorAll('[data-top]').forEach((btn) => btn.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' })));

  // ---------- 顶栏章节高亮 ----------
  const secLinks = Array.from(document.querySelectorAll('.nav-links a[data-scroll]'));
  const secs = secLinks.map((a) => document.querySelector(a.getAttribute('href'))).filter(Boolean);
  if (secs.length) {
    const io2 = new IntersectionObserver((entries) => {
      entries.forEach((en) => {
        if (en.isIntersecting) {
          secLinks.forEach((a) => a.classList.toggle('active', a.getAttribute('href') === '#' + en.target.id));
        }
      });
    }, { rootMargin: '-35% 0px -55% 0px' });
    secs.forEach((s) => io2.observe(s));
  }
}
