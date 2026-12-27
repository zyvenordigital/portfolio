# Captures the Thandak screens for the portfolio. Serve the repository root on port 8124 under /pf/ first.
import json
from playwright.sync_api import sync_playwright
from PIL import Image
META="s=>{const e=document.querySelector(s),r=e.querySelector?e.getBoundingClientRect():0,c=getComputedStyle(e),f=parseFloat(c.fontSize);const o={x:r.left,y:r.top+r.height/2-f/2,h:f,size:f,color:c.color};e.style.visibility='hidden';return o}"
KEYS=['mango','rose','mint','coffee','jamun','pista'];out=json.load(open('shots/meta.json'))
with sync_playwright() as p:
    b=p.chromium.launch(args=['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist'])
    for d,w,h,s in(('d',1440,900,1),('m',390,844,2)):
        pg=b.new_page(viewport={'width':w,'height':h},device_scale_factor=s);pg.set_default_timeout(90000);pg.goto('http://localhost:8124/pf/thandak/#manual',wait_until='commit');pg.wait_for_function('!!window.lab')
        for i,k in enumerate(KEYS):
            pg.evaluate("i=>{S.i=i;lab.set({blank:true});lab.settle(i);skin();paint();lab.draw()}",i);pg.wait_for_timeout(900)
            m=pg.evaluate(META,'.nav .brand');pg.screenshot(path='/tmp/t.png');pg.evaluate("document.querySelector('.nav .brand').style.visibility=''")
            W=1200 if w>800 else 480;Image.open('/tmp/t.png').convert('RGB').resize((W,round(W*h/w)),Image.LANCZOS).save(f'shots/tha-{k}-{d}.webp',quality=76,method=6);out[f'tha-{k}-{d}']={**m,'w':w,'vh':h}
json.dump(out,open('shots/meta.json','w'),indent=0)
