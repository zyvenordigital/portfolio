# Makes the small pictures: phone size and thumbnails of every capture. Run after capturing: python3 images.py
import glob,os,sys
from PIL import Image
os.makedirs('small',exist_ok=True);os.makedirs('cats',exist_ok=True)
for p in glob.glob('shots/*.webp'):
    n=os.path.basename(p)[:-5];im=None
    for w,s in ((800,''),(400,'-t')) if n.endswith('-d') else ():
        o=f'small/{n}-{w}.webp'
        if os.path.exists(o) and os.path.getmtime(o)>=os.path.getmtime(p):continue
        im=im or Image.open(p).convert('RGB');im.resize((w,round(im.height*w/im.width)),3).save(o,quality=80 if w>400 else 74,method=6)
for p in sys.argv[1:]: # category photos: python3 images.py some/folder/cat-shoes.jpg
    im=Image.open(p).convert('RGB');im.resize((440,330),3).save('cats/'+os.path.basename(p)[4:-4]+'.webp',quality=74,method=6)
