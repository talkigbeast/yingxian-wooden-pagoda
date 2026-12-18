# -*- coding: utf-8 -*-
from pathlib import Path
from PIL import Image
base = Path(__file__).resolve().parent.parent

# re-crop 1f-buddha-door (remove red exhibit banners at bottom)
im = Image.open(base / 'searched-images' / 'merit' / '601583-27477031.JPG').convert('RGB')
w, h = im.size
im2 = im.crop((0, 0, w, h - 132))
im2 = im2.resize((760, round(im2.height * 760 / im2.width)), Image.LANCZOS)
im2.save(base / 'assets' / 'photos' / '1f-buddha-door.jpg', quality=86, optimize=True)
print('recropped 1f-buddha-door', im2.size)

p = base / 'index.html'
s = p.read_text(encoding='utf-8')
start = s.index('      <div class="gal-filters reveal"')
end = s.index('      <p class="source-line reveal">', start)
cat_cn = {'exterior': '外观', 'detail': '细部', 'interior': '塔内', 'context': '周边'}
items = [
 ('exterior', 'sunset-front.jpg', '夕照南立面', '五层六檐 · 八角攒尖顶', '夕照中的南立面：五层六檐与八角攒尖顶', '去哪儿网旅行者实拍', '夕照中的应县木塔南立面'),
 ('exterior', 'day-front.jpg', '白昼全景', '六重屋檐的层层收分', '白昼远眺：斗拱、格扇与六重屋檐的韵律', '百度百科“佛宫寺释迦塔”词条配图', '白昼中的应县木塔全景'),
 ('exterior', 'night.jpg', '夜阑灯影', '明暗相间的层檐与塔刹', '夜景：暗蓝天幕下的层檐、平座与塔刹轮廓', '朔州新闻网配图', '夜色中的应县木塔'),
 ('exterior', 'west-facade.jpg', '西立面 · 二三层', '香雲普注 · 花宮仙梵 · 红木格扇', '西立面近景（旧影）：二层“香雲普注”、三层“花宮仙梵”匾，红漆木构、格扇窗与平座勾栏——模型按此机位对照修正', '人间福报文章配图（取自微信“丝路遗产”）', '应县木塔西立面二三层旧影'),
 ('exterior', 'eave-corner.jpg', '翼角起翘', '筒瓦、瓦当与脊兽', '晴空下的翼角：筒瓦垄、瓦当、仙人走兽与起翘曲线', '美篇文章配图', '应县木塔翼角'),
 ('exterior', 'upper-corner.jpg', '东南侧仰观', '飞檐 · 平座 · 层叠斗拱', '东南侧近观二至五层：红漆格扇、平座勾栏、斗拱与“天宫高耸”“释迦塔”匾', '澎湃新闻·湃客文章配图', '应县木塔二至五层近景'),
 ('exterior', 'upper-below.jpg', '西南仰望', '二至五层檐与匾额', '西南低机位仰望：香雲普注、花宮仙梵、释迦塔等匾与层层斗拱', '美篇文章配图', '应县木塔西南仰望'),
 ('exterior', 'east-facade.jpg', '东立面仰视', '慈光远照 · 天华云锦 · 万象逢春', '东立面仰视：慈光遠照、天華雲錦、萬象逢春匾与斗拱', '古建家园文章配图', '应县木塔东立面仰视'),
 ('exterior', 'historic-pond.jpg', '历史影像', '木塔、寺院与水中倒影', '历史彩色影像：木塔与佛宫寺院、水中倒影', '人间福报文章配图（新华社）', '应县木塔历史彩色影像'),
 ('detail', 'eave-tiles.jpg', '檐口细部', '瓦当浮雕 · 如意滴水 · 飞椽', '檐口近景：圆形瓦当浮雕、如意形滴水，其下为飞椽与檐椽', '携程社区游记配图', '应县木塔檐口瓦当与椽飞'),
 ('detail', 'roof-plan.jpg', '俯看攒尖顶', '八角攒尖 · 八条垂脊', '正上方俯拍：八角攒尖顶的筒瓦垄、八条垂脊与中心铁刹', '百家号文章配图', '应县木塔攒尖顶俯拍'),
 ('detail', 'corner-brackets.jpg', '转角铺作仰视', '45° 斜拱 · 下昂 · 角柱', '檐下仰视转角铺作：斜拱、下昂层层出跳，上承翼角椽飞', '腾讯新闻文章配图', '应县木塔转角铺作仰视'),
 ('detail', 'bracket-front.jpg', '柱头铺作与拱眼壁', '双杪双下昂 · 彩画拱眼壁', '外檐柱头铺作：双杪双下昂七铺作，拱眼壁保留彩画', '网易号文章配图', '应县木塔柱头铺作与拱眼壁'),
 ('detail', 'balcony-railing.jpg', '平座勾栏', '寻杖 · 蜀柱小斗 · 华板彩画', '平座勾栏近景：寻杖、蜀柱小斗与彩画华板，背后为槅扇与檐下斗拱', '携程社区游记配图', '应县木塔平座勾栏彩画'),
 ('detail', 'dougong-closeup.jpg', '转角铺作', '斗拱 · 勾栏 · 瓦当', '转角铺作与平座勾栏：木构层层出跳的细部', '携程社区游记配图', '应县木塔转角斗拱近景'),
 ('detail', 'dougong-shadow.jpg', '檐下光影', '斜拱与木构的层次', '檐下斜阳：斜拱与木构的光影层次', '网易号文章配图', '应县木塔檐下斗拱光影'),
 ('interior', 'buddha.jpg', '一层释迦牟尼坐像', '贴金斑驳 · 朱红袈裟 · 施无畏印', '一层佛殿主尊：贴金斑驳的胸腹、朱红通肩袈裟，右上可见斗八藻井', '公开网络文章配图', '应县木塔一层释迦牟尼坐像'),
 ('interior', '1f-buddha-door.jpg', '一层佛殿 · 门内', '释迦佛 · 门道壁画 · 藻井', '一层佛殿门内：释迦牟尼坐像、莲座、门道两侧壁画与鱼鳞纹斗八藻井', '人间福报文章配图（取自微信“丝路遗产”）', '应县木塔一层佛殿门内'),
 ('interior', 'caisson.jpg', '斗八藻井', '天宫楼阁与双龙彩画', '一层佛殿斗八藻井：层层斗拱出挑，中心为双龙与天宫楼阁彩画', '携程社区游记配图', '应县木塔一层斗八藻井'),
 ('interior', '2f-hall.jpg', '二层内景', '梁柱 · 叉柱 · 格扇窗', '二层明层内景：粗大木柱、梁架与透光的格扇窗（2011 年摄）', '人间福报文章配图（取自微信“丝路遗产”）', '应县木塔二层内景梁柱格扇窗'),
 ('interior', '2f-manjusri.jpg', '二层文殊菩萨', '青狮伏于莲座之下', '二层文殊菩萨与胁侍：宝冠、袒胸披帛，莲座下伏青狮', '抖音号文章配图', '应县木塔二层文殊菩萨'),
 ('interior', '2f-attendant.jpg', '二层胁侍菩萨', '立像 · 束发高冠', '二层胁侍菩萨立像：束发高冠、体态丰腴', '抖音号文章配图', '应县木塔二层胁侍菩萨'),
 ('interior', 'hidden-storey.jpg', '平座暗层梁架', '斜撑 · 叉柱 · 彩画槅板', '平座暗层内部：木梁、彩画槅板与斜撑交错的刚性层', '携程社区游记配图', '应县木塔暗层梁架'),
 ('interior', '4f-hall.jpg', '四层佛坛', '释迦 · 文殊普贤 · 二弟子', '四层内景：释迦、文殊、普贤与二弟子，上覆斗八藻井', '美篇文章配图', '应县木塔四层佛坛'),
 ('interior', '5f-hall.jpg', '五层内景', '毗卢遮那佛与八大菩萨', '五层内景：毗卢遮那佛居中，八大菩萨环坐，四周格扇窗', '澎湃新闻·湃客文章配图', '应县木塔五层毗卢遮那佛与八大菩萨'),
 ('context', 'aerial-temple.jpg', '木塔与应县县城', '航拍：寺院、广场与灰瓦民居', '航拍：佛宫寺院居于县城之中，四周为成片灰瓦民居与平畴', '搜狐文章配图', '应县木塔与县城航拍'),
 ('context', 'town-aerial.jpg', '佛宫寺院全景', '塔 · 殿 · 钟鼓楼 · 前庭', '航拍佛宫寺院：木塔居中，殿宇、钟鼓楼与前庭广场的关系', '搜狐文章配图', '佛宫寺院航拍全景'),
]
cnt = {'all': len(items)}
for it in items: cnt[it[0]] = cnt.get(it[0], 0) + 1
html = ['      <div class="gal-filters reveal" id="gal-filters" role="tablist" aria-label="实景图分类">',
        f'        <button type="button" data-cat="all" class="active">全部 <em>{cnt["all"]}</em></button>',
        f'        <button type="button" data-cat="exterior">外观 <em>{cnt["exterior"]}</em></button>',
        f'        <button type="button" data-cat="detail">细部 <em>{cnt["detail"]}</em></button>',
        f'        <button type="button" data-cat="interior">塔内 <em>{cnt["interior"]}</em></button>',
        f'        <button type="button" data-cat="context">周边 <em>{cnt["context"]}</em></button>',
        '      </div>',
        '      <div class="gallery-grid reveal" id="gallery-grid">']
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

a = """        <p class="lead">下列 16 幅实景照片分「外观 / 细部 / 塔内 / 周边」四类：从檐口瓦当、转角铺作、平座勾栏，到一层坐像、斗八藻井、暗层梁架与县城航拍，模型的比例、层檐、色彩与周边环境均按这些角度逐一对照、反复修正。照片取自公开网络，版权归原作者及发布平台所有，此处仅作实景对照并标注来源。</p>"""
b = f"""        <p class="lead">下列 {cnt['all']} 幅实景照片分「外观 {cnt['exterior']} / 细部 {cnt['detail']} / 塔内 {cnt['interior']} / 周边 {cnt['context']}」四类：从西、东立面的匾额与红漆格扇、二至五层平座勾栏，到檐口瓦当、转角铺作，再到一层坐像、二层至五层佛坛造像、暗层梁架与县城航拍——模型的比例、层檐、色彩、匾额位置与周边环境，均调到与这些实拍相同机位逐一对照、反复修正。照片取自公开网络，版权归原作者及发布平台所有，此处仅作实景对照并标注来源。</p>"""
assert a in s, 'lead missing'
s = s.replace(a, b, 1)

a = """      <p class="source-line reveal">照片来源与版权说明：上述实景照片均检索自公开网络（检索日期 2026 年 12 月），版权归原作者与发布平台所有；页面内仅作学习、对照与来源标注，如需商用请替换为已获授权的图片。对照要点：屋顶为深灰筒瓦与浅灰瓦当、滴水；木构为旧木色与残存朱漆，而非鲜亮橙红；平座勾栏以寻杖、蜀柱小斗与彩画华板组成；寺院之外是成片灰瓦民居与街巷。</p>"""
b = """      <p class="source-line reveal">照片来源与版权说明：上述实景照片均检索自公开网络（检索日期 2026 年 12 月；含人间福报、澎湃新闻、美篇、古建家园、抖音等公开文章配图），版权归原作者与发布平台所有；页面内仅作学习、对照与来源标注，如需商用请替换为已获授权的图片。对照要点：二至五层外墙与格扇为朱漆红木、次间窗下为红漆槛墙；四正面中央一间为敞开门洞，可通平座回廊；平座勾栏以寻杖、盆唇、地栿、蜀柱小斗与开光华板组成；四面匾额按文献位置布设（南：天宫高耸／释迦塔／天下奇观／峻极神工等；西：香雲普注／花宮仙梵／重新真會／釋迦垂跡；东：慈光遠照／天華雲錦／萬象逢春／玩海；北：中立不倚／靈山未散／拱辰）；二层以上造像为白粉彩塑，模型仅作示意。</p>"""
assert a in s, 'source-line missing'
s = s.replace(a, b, 1)
p.write_text(s, encoding='utf-8')
print('gallery rebuilt', cnt)
