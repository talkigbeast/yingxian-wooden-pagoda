# -*- coding: utf-8 -*-
from PIL import Image
from pathlib import Path
import glob
base = Path(__file__).resolve().parent.parent
src = base / 'searched-images'
out = base / 'assets' / 'photos'
out.mkdir(parents=True, exist_ok=True)

def find(key):
    for f in glob.glob(str(src / '*')):
        if key in f:
            return f
    raise FileNotFoundError(key)

def make(outname, key, crop=None, width=1200, q=86):
    im = Image.open(find(key)).convert('RGB')
    if crop:
        im = im.crop(crop(im.size))
    if im.width > width:
        im = im.resize((width, round(im.height * width / im.width)), Image.LANCZOS)
    im.save(out / outname, quality=q, optimize=True)
    print(outname, im.size)

make('eave-tiles.jpg', 'be8c5f3d', lambda s: (0, 0, s[0], s[1] - 24), 1100)
make('eave-corner.jpg', '04ebbe82', lambda s: (0, 0, s[0], s[1] - 72), 900)
make('corner-brackets.jpg', '677bf1ef', lambda s: (0, 62, s[0], s[1]), 960)
make('bracket-front.jpg', '1335902d', None, 660)
make('balcony-railing.jpg', '06f6081c', lambda s: (0, 0, s[0], s[1] - 120), 1000)
make('hidden-storey.jpg', 'eab1254b', lambda s: (0, 0, s[0], s[1] - 120), 1000)
make('caisson.jpg', 'd006997c', lambda s: (0, 0, s[0] - 40, s[1] - 46), 1200)
make('buddha.jpg', '44c8af75', lambda s: (0, 0, s[0], s[1] - 46), 980)
make('night.jpg', 'c2298cea', lambda s: (0, 0, s[0] - 140, s[1] - 36), 950)
make('aerial-temple.jpg', 'bf294c9a', None, 1400)
make('town-aerial.jpg', 'ef8fc7cf', None, 600)
make('roof-plan.jpg', 'f54da64b', lambda s: (0, 0, s[0], s[1] - 46), 640)

# contact sheet of new photos for verification
files = ['eave-tiles.jpg', 'eave-corner.jpg', 'corner-brackets.jpg', 'bracket-front.jpg', 'balcony-railing.jpg', 'hidden-storey.jpg', 'caisson.jpg', 'buddha.jpg', 'night.jpg', 'aerial-temple.jpg', 'town-aerial.jpg', 'roof-plan.jpg']
cols = 4; cw, ch = 340, 270
rows = (len(files) + cols - 1) // cols
from PIL import ImageDraw
sheet = Image.new('RGB', (cols * cw, rows * ch), (235, 235, 235))
d = ImageDraw.Draw(sheet)
for i, f in enumerate(files):
    im = Image.open(out / f); im.thumbnail((cw - 12, ch - 26))
    x = (i % cols) * cw + 6; y = (i // cols) * ch + 6
    sheet.paste(im, (x, y)); d.text((x, y + ch - 22), f, fill=(0, 0, 0))
sheet.save(base / 'shots' / 'gallery_contact.jpg', quality=86)
print('sheet', sheet.size)
