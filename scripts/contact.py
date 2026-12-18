from PIL import Image, ImageDraw
import glob, os
names = [
 'brackets_677','brackets_1335','brackets_4185','roof_be8c','roof_ad1f','roof_04eb','roof_d9f7',
 'inner_c118','inner_11fe','inner_188a','caisson_06f6','caisson_eab1','caisson_d006',
 'night_eb28','night_ecd7','night_c229','ctx_bf29','ctx_6504','ctx_ef8f','aerial_a288','aerial_f54d','aerial_1a4c'
]
files = sorted(glob.glob('searched-images/*'))
sel = []
for n in names:
    key = n.split('_')[1]
    for f in files:
        if key in os.path.basename(f) and f not in sel:
            sel.append(f)
            break
print(len(sel))
cols = 5; cw, ch = 300, 220
rows = (len(sel) + cols - 1) // cols
sheet = Image.new('RGB', (cols * cw, rows * (ch + 24)), (240, 240, 240))
d = ImageDraw.Draw(sheet)
for i, f in enumerate(sel):
    try:
        src = Image.open(f)
        w, h = src.size
        im = src.convert('RGB'); im.thumbnail((cw - 8, ch - 6))
        x = (i % cols) * cw + 4; y = (i // cols) * (ch + 24) + 4
        sheet.paste(im, (x, y))
        label = os.path.basename(f).split('_')[-2] + '_' + os.path.basename(f).split('_')[-1][:4] + ' %dx%d' % (w, h)
        d.text((x, y + ch - 2), label, fill=(0, 0, 0))
    except Exception as e:
        print('err', f, e)
sheet.save('shots/contact.jpg', quality=85)
print(sheet.size)
