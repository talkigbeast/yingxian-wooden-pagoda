# -*- coding: utf-8 -*-
from PIL import Image, ImageDraw
from pathlib import Path
import glob
base = Path(__file__).resolve().parent.parent
src = base / 'searched-images'
out = base / 'assets' / 'photos'

def find(key):
    for f in glob.glob(str(src / '*')):
        if key in f:
            return f
    raise FileNotFoundError(key)

def make(outname, path, crop=None, width=1100, q=86):
    im = Image.open(path).convert('RGB')
    if crop:
        im = im.crop(crop(im.size))
    if im.width > width:
        im = im.resize((width, round(im.height * width / im.width)), Image.LANCZOS)
    im.save(out / outname, quality=q, optimize=True)
    print(outname, im.size)

make('west-facade.jpg', src / 'merit' / '1455503_1030741.jpg', None, 800)
make('historic-pond.jpg', src / 'merit' / '1455503_1030739.jpg', None, 800)
make('2f-hall.jpg', src / 'merit' / '601583-27477028.JPG', None, 800)
make('1f-buddha-door.jpg', src / 'merit' / '601583-27477031.JPG', lambda s: (0, 0, s[0], s[1] - 58), 760)
make('upper-corner.jpg', find('b270f556'), lambda s: (0, 0, s[0] - 96, s[1] - 24), 1000)
make('upper-below.jpg', find('558dce48'), None, 750)
make('east-facade.jpg', find('1feaa7bb'), None, 600)
make('2f-manjusri.jpg', find('7d31fbd5'), lambda s: (0, 0, s[0] - 20, s[1] - 128), 1000)
make('2f-attendant.jpg', find('d03daab6'), lambda s: (0, 0, s[0] - 20, s[1] - 128), 1000)
make('5f-hall.jpg', find('d0a79ead'), None, 1080)
make('4f-hall.jpg', find('dcc68448'), lambda s: (0, 0, s[0] - 6, s[1] - 78), 744)

files = ['west-facade.jpg', 'upper-corner.jpg', 'upper-below.jpg', 'east-facade.jpg', 'historic-pond.jpg', '1f-buddha-door.jpg', '2f-hall.jpg', '2f-manjusri.jpg', '2f-attendant.jpg', '5f-hall.jpg', '4f-hall.jpg']
cols = 4; cw, ch = 350, 280
rows = (len(files) + cols - 1) // cols
sheet = Image.new('RGB', (cols * cw, rows * ch), (235, 235, 235))
d = ImageDraw.Draw(sheet)
for i, f in enumerate(files):
    im = Image.open(out / f); im.thumbnail((cw - 12, ch - 26))
    x = (i % cols) * cw + 6; y = (i // cols) * ch + 6
    sheet.paste(im, (x, y)); d.text((x, y + ch - 22), f, fill=(0, 0, 0))
sheet.save(base / 'shots' / 'gallery_contact2.jpg', quality=86)
print('sheet', sheet.size)
