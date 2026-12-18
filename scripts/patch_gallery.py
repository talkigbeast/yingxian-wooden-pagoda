# -*- coding: utf-8 -*-
from pathlib import Path
base = Path(__file__).resolve().parent.parent

# ============================ index.html gallery ============================
p = base / 'index.html'
s = p.read_text(encoding='utf-8')
start = s.index('      <div class="gallery-grid reveal">')
end = s.index('      <p class="source-line reveal">', start)
items = [
 ('exterior', 'sunset-front.jpg', '夕照南立面', '五层六檐 · 八角攒尖顶', '夕照中的南立面：五层六檐与八角攒尖顶', '去哪儿网旅行者实拍', '夕照中的应县木塔南立面'),
 ('exterior', 'day-front.jpg', '白昼全景', '六重屋檐的层层收分', '白昼远眺：斗拱、格扇与六重屋檐的韵律', '百度百科“佛宫寺释迦塔”词条配图', '白昼中的应县木塔全景'),
 ('exterior', 'night.jpg', '夜阑灯影', '明暗相间的层檐与塔刹', '夜景：暗蓝天幕下的层檐、平座与塔刹轮廓', '朔州新闻网配图', '夜色中的应县木塔'),
 ('exterior', 'eave-corner.jpg', '翼角起翘', '筒瓦、瓦当与脊兽', '晴空下的翼角：筒瓦垄、瓦当、仙人走兽与起翘曲线', '美篇文章配图', '应县木塔翼角'),
 ('detail', 'eave-tiles.jpg', '檐口细部', '瓦当浮雕 · 如意滴水 · 飞椽', '檐口近景：圆形瓦当浮雕、如意形滴水，其下为飞椽与檐椽', '携程社区游记配图', '应县木塔檐口瓦当与椽飞'),
 ('detail', 'roof-plan.jpg', '俯看攒尖顶', '八角攒尖 · 八条垂脊', '正上方俯拍：八角攒尖顶的筒瓦垄、八条垂脊与中心铁刹', '百家号文章配图', '应县木塔攒尖顶俯拍'),
 ('detail', 'corner-brackets.jpg', '转角铺作仰视', '45° 斜拱 · 下昂 · 角柱', '檐下仰视转角铺作：斜拱、下昂层层出跳，上承翼角椽飞', '腾讯新闻文章配图', '应县木塔转角铺作仰视'),
 ('detail', 'bracket-front.jpg', '柱头铺作与拱眼壁', '双杪双下昂 · 彩画拱眼壁', '外檐柱头铺作：双杪双下昂七铺作，拱眼壁保留彩画', '网易号文章配图', '应县木塔柱头铺作与拱眼壁'),
 ('detail', 'balcony-railing.jpg', '平座勾栏', '寻杖 · 蜀柱小斗 · 华板彩画', '平座勾栏近景：寻杖、蜀柱小斗与彩画华板，背后为槅扇与檐下斗拱', '携程社区游记配图', '应县木塔平座勾栏彩画'),
 ('detail', 'dougong-closeup.jpg', '转角铺作', '斗拱 · 勾栏 · 瓦当', '转角铺作与平座勾栏：木构层层出跳的细部', '携程社区游记配图', '应县木塔转角斗拱近景'),
 ('detail', 'dougong-shadow.jpg', '檐下光影', '斜拱与木构的层次', '檐下斜阳：斜拱与木构的光影层次', '网易号文章配图', '应县木塔檐下斗拱光影'),
 ('interior', 'buddha.jpg', '一层释迦牟尼坐像', '贴金斑驳 · 朱红袈裟 · 施无畏印', '一层佛殿主尊：贴金斑驳的胸腹、朱红通肩袈裟，右上可见斗八藻井', '公开网络文章配图', '应县木塔一层释迦牟尼坐像'),
 ('interior', 'caisson.jpg', '斗八藻井', '天宫楼阁与双龙彩画', '一层佛殿斗八藻井：层层斗拱出挑，中心为双龙与天宫楼阁彩画', '携程社区游记配图', '应县木塔一层斗八藻井'),
 ('interior', 'hidden-storey.jpg', '平座暗层梁架', '斜撑 · 叉柱 · 彩画槅板', '平座暗层内部：木梁、彩画槅板与斜撑交错的刚性层', '携程社区游记配图', '应县木塔暗层梁架'),
 ('context', 'aerial-temple.jpg', '木塔与应县县城', '航拍：寺院、广场与灰瓦民居', '航拍：佛宫寺院居于县城之中，四周为成片灰瓦民居与平畴', '搜狐文章配图', '应县木塔与县城航拍'),
 ('context', 'town-aerial.jpg', '佛宫寺院全景', '塔 · 殿 · 钟鼓楼 · 前庭', '航拍佛宫寺院：木塔居中，殿宇、钟鼓楼与前庭广场的关系', '搜狐文章配图', '佛宫寺院航拍全景'),
]
cat_cn = {'exterior': '外观', 'detail': '细部', 'interior': '塔内', 'context': '周边'}
html = ['      <div class="gal-filters reveal" id="gal-filters" role="tablist" aria-label="实景图分类">',
        '        <button type="button" data-cat="all" class="active">全部 <em>16</em></button>',
        '        <button type="button" data-cat="exterior">外观 <em>4</em></button>',
        '        <button type="button" data-cat="detail">细部 <em>7</em></button>',
        '        <button type="button" data-cat="interior">塔内 <em>3</em></button>',
        '        <button type="button" data-cat="context">周边 <em>2</em></button>',
        '      </div>']
html.append('      <div class="gallery-grid reveal" id="gallery-grid">')
for cat, f, title, sub, fulltitle, credit, alt in items:
    html.append(f'        <button class="gallery-item" type="button" data-cat="{cat}" data-full="./assets/photos/{f}" data-title="{fulltitle}" data-credit="实景照片 · {credit}（仅作对照）">')
    html.append(f'          <img src="./assets/photos/{f}" alt="{alt}" loading="lazy">')
    html.append(f'          <span class="gi-cat">{cat_cn[cat]}</span>')
    html.append(f'          <span class="gi-info"><b>{title}</b><small>{sub}</small></span>')
    html.append('          <span class="gi-zoom">放大观看</span>')
    html.append('        </button>')
html.append('      </div>')
html.append('')
s = s[:start] + '\n'.join(html) + s[end:]

a = """        <p class="lead">模型的比例、层檐、匾额与斗拱细部，均对照下列实景照片与公开测绘资料推敲。照片取自公开网络，版权归原作者及发布平台所有，此处仅作实景对照并标注来源。</p>"""
b = """        <p class="lead">下列 16 幅实景照片分「外观 / 细部 / 塔内 / 周边」四类：从檐口瓦当、转角铺作、平座勾栏，到一层坐像、斗八藻井、暗层梁架与县城航拍，模型的比例、层檐、色彩与周边环境均按这些角度逐一对照、反复修正。照片取自公开网络，版权归原作者及发布平台所有，此处仅作实景对照并标注来源。</p>"""
assert a in s
s = s.replace(a, b, 1)
a = """      <p class="source-line reveal">照片来源与版权说明：上述实景照片均检索自公开网络（检索日期 2026 年 12 月），版权归原作者与发布平台所有；页面内仅作学习、对照与来源标注，如需商用请替换为已获授权的图片。</p>"""
b = """      <p class="source-line reveal">照片来源与版权说明：上述实景照片均检索自公开网络（检索日期 2026 年 12 月），版权归原作者与发布平台所有；页面内仅作学习、对照与来源标注，如需商用请替换为已获授权的图片。对照要点：屋顶为深灰筒瓦与浅灰瓦当、滴水；木构为旧木色与残存朱漆，而非鲜亮橙红；平座勾栏以寻杖、蜀柱小斗与彩画华板组成；寺院之外是成片灰瓦民居与街巷。</p>"""
assert a in s
s = s.replace(a, b, 1)
p.write_text(s, encoding='utf-8')
print('index gallery rebuilt', len(items))

# ============================ page.js filtered lightbox ============================
p = base / 'src' / 'page.js'
s = p.read_text(encoding='utf-8')
a = """  // ---------- 图集灯箱 ----------
  const items = Array.from(document.querySelectorAll('.gallery-item'));
  const lb = document.querySelector('#lightbox');
  if (lb && items.length) {
    const img = lb.querySelector('.lb-img'), cap = lb.querySelector('.lb-cap'), crd = lb.querySelector('.lb-credit'), counter = lb.querySelector('.lb-count');
    let idx = 0;
    const show = (i) => {
      idx = (i + items.length) % items.length;
      const el = items[idx];
      img.src = el.dataset.full || el.querySelector('img')?.src || '';
      img.alt = el.dataset.title || '';
      cap.textContent = el.dataset.title || '';
      crd.textContent = el.dataset.credit || '';
      counter.textContent = `${String(idx + 1).padStart(2, '0')} / ${String(items.length).padStart(2, '0')}`;
    };
    const open = (i) => { show(i); lb.classList.add('open'); document.body.classList.add('lb-open'); };
    const close = () => { lb.classList.remove('open'); document.body.classList.remove('lb-open'); };
    items.forEach((el, i) => el.addEventListener('click', () => open(i)));
    lb.querySelector('.lb-close')?.addEventListener('click', close);
    lb.querySelector('.lb-prev')?.addEventListener('click', (e) => { e.stopPropagation(); show(idx - 1); });
    lb.querySelector('.lb-next')?.addEventListener('click', (e) => { e.stopPropagation(); show(idx + 1); });
    lb.addEventListener('click', (e) => { if (e.target === lb) close(); });
    window.addEventListener('keydown', (e) => {
      if (!lb.classList.contains('open')) return;
      if (e.key === 'Escape') close();
      else if (e.key === 'ArrowLeft') show(idx - 1);
      else if (e.key === 'ArrowRight') show(idx + 1);
    });
  }"""
b = """  // ---------- 图集分类筛选 + 灯箱 ----------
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
    const img = lb.querySelector('.lb-img'), cap = lb.querySelector('.lb-cap'), crd = lb.querySelector('.lb-credit'), counter = lb.querySelector('.lb-count');
    let idx = 0;
    const show = (i) => {
      const list = activeItems.length ? activeItems : items;
      idx = (i + list.length) % list.length;
      const el = list[idx];
      img.src = el.dataset.full || el.querySelector('img')?.src || '';
      img.alt = el.dataset.title || '';
      cap.textContent = el.dataset.title || '';
      crd.textContent = el.dataset.credit || '';
      counter.textContent = `${String(idx + 1).padStart(2, '0')} / ${String(list.length).padStart(2, '0')}`;
    };
    const open = (i) => { show(i); lb.classList.add('open'); document.body.classList.add('lb-open'); };
    const close = () => { lb.classList.remove('open'); document.body.classList.remove('lb-open'); };
    items.forEach((el) => el.addEventListener('click', () => open(activeItems.indexOf(el))));
    lb.querySelector('.lb-close')?.addEventListener('click', close);
    lb.querySelector('.lb-prev')?.addEventListener('click', (e) => { e.stopPropagation(); show(idx - 1); });
    lb.querySelector('.lb-next')?.addEventListener('click', (e) => { e.stopPropagation(); show(idx + 1); });
    lb.addEventListener('click', (e) => { if (e.target === lb) close(); });
    window.addEventListener('keydown', (e) => {
      if (!lb.classList.contains('open')) return;
      if (e.key === 'Escape') close();
      else if (e.key === 'ArrowLeft') show(idx - 1);
      else if (e.key === 'ArrowRight') show(idx + 1);
    });
  }"""
assert a in s
s = s.replace(a, b, 1)
p.write_text(s, encoding='utf-8')
print('page.js gallery filtered')

# ============================ styles.css ============================
p = base / 'styles.css'
s = p.read_text(encoding='utf-8')
s += r'''

/* ==========================================================================
   实景图集：分类筛选与角标
   ========================================================================== */
.gal-filters { display: flex; flex-wrap: wrap; gap: 8px; margin: 4px 0 22px; }
.gal-filters button {
  appearance: none; border: 1px solid rgba(70, 50, 30, .18); background: rgba(255, 252, 246, .7);
  color: #4a3a2c; font-family: var(--serif); font-weight: 700; font-size: 13.5px; letter-spacing: .1em;
  padding: 8px 16px; border-radius: 999px; cursor: pointer; transition: background .25s, color .25s, border-color .25s;
}
.gal-filters button em { font-style: normal; font-family: var(--sans); font-weight: 600; font-size: 11px; opacity: .55; margin-left: 3px; letter-spacing: 0; }
.gal-filters button:hover { border-color: rgba(157, 52, 38, .45); color: var(--cinnabar); }
.gal-filters button.active { background: #2f241b; border-color: #2f241b; color: #f6ecdc; }
.gallery-item.gal-hide { display: none; }
.gi-cat { position: absolute; left: 14px; top: 14px; z-index: 1; font-size: 10.5px; letter-spacing: .2em; padding: 4px 9px 4px 11px; border-radius: 999px; background: rgba(15, 12, 10, .55); border: 1px solid rgba(255, 240, 210, .25); color: #f0dcb6; -webkit-backdrop-filter: blur(8px); backdrop-filter: blur(8px); }
@media (max-width: 600px) {
  .gal-filters { gap: 6px; margin-bottom: 14px; }
  .gal-filters button { padding: 6px 11px; font-size: 12.5px; }
}
'''
p.write_text(s, encoding='utf-8')
print('gallery css added')
