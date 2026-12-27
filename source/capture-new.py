# Captures Zargul, Shaandar and Raftaar for the portfolio. Serve the repository root on port 8124 under /pf/ first.
import json
from playwright.sync_api import sync_playwright
from PIL import Image
META="()=>{const e=document.querySelector('.nav .brand'),r=e.getBoundingClientRect(),c=getComputedStyle(e),f=parseFloat(c.fontSize);const o={x:r.left,y:r.top+r.height/2-f/2,h:f,size:f,color:c.color};e.style.visibility='hidden';return o}"
S={'zargul':('zar',{'photo':"0",'ring':"open('ring');lab.still(.1)",'bangle':"open('bangle');lab.still(0)",'jhumka':"open('jhumka');lab.still(0)"},"0"),
 'shaandar':('sha',{'mehndi':"lab.set(0,.5)",'barat':"lab.settle(1)",'walima':"lab.settle(2)",'eid':"lab.settle(3)",'winter':"lab.settle(4)"},"lab.set(0,.5)"),
 'raftaar':('raf',{'dawn':"lab.go(0)",'under':"lab.go(1)",'night':"lab.go(3)",'red':"lab.go(4,2)"},"lab.go(3)")}
out=json.load(open('shots/meta.json'))
with sync_playwright() as p:
    b=p.chromium.launch(args=['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist'])
    def page(site,w,h,s=1):
        pg=b.new_page(viewport={'width':w,'height':h},device_scale_factor=s);pg.set_default_timeout(90000);pg.goto(f'http://localhost:8124/pf/{site}/#manual');pg.wait_for_selector('html.ready',state='attached');pg.add_style_tag(content='*{transition:none!important}');pg.wait_for_timeout(500);return pg
    for site,(key,views,og) in S.items():
        for d,w,h,s in(('d',1440,900,1),('m',390,844,2)):
            pg=page(site,w,h,s)
            for v,js in views.items():
                pg.evaluate(js);pg.wait_for_timeout(500);m=pg.evaluate(META);pg.screenshot(path='/tmp/t.png');pg.evaluate("document.querySelector('.nav .brand').style.visibility=''")
                W=1200 if w>800 else 480;Image.open('/tmp/t.png').convert('RGB').resize((W,round(W*h/w)),Image.LANCZOS).save(f'shots/{key}-{v}-{d}.webp',quality=78,method=6);out[f'{key}-{v}-{d}']={**m,'w':w,'vh':h}
            pg.close()
        pg=page(site,1200,630);pg.evaluate("document.querySelectorAll('.hero,.stage,.st').forEach(e=>{e.style.minHeight='630px';e.style.height='630px'})");pg.wait_for_timeout(200);pg.evaluate(og);pg.wait_for_timeout(500);pg.screenshot(path='/tmp/t.png');Image.open('/tmp/t.png').convert('RGB').save(f'../{site}/preview.jpg',quality=87);pg.close()
json.dump(out,open('shots/meta.json','w'),indent=0)
