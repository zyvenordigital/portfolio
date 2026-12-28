# Captures Dehleez for the portfolio, its still map and its sharing picture. Serve the repository root on port 8124 under /pf/ first.
import json
from playwright.sync_api import sync_playwright
from PIL import Image
META="s=>{const e=document.querySelector(s),r=e.getBoundingClientRect(),c=getComputedStyle(e),f=parseFloat(c.fontSize);const o={x:r.left+parseFloat(c.paddingLeft),y:r.top+(r.height-parseFloat(c.paddingBottom))/2-f/2,h:f,size:f,color:c.color};e.style.visibility='hidden';return o}"
out=json.load(open('shots/meta.json'))
with sync_playwright() as p:
    b=p.chromium.launch(args=['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist'])
    def page(w,h,s=1):
        pg=b.new_page(viewport={'width':w,'height':h},device_scale_factor=s);pg.set_default_timeout(90000);pg.goto('http://localhost:8124/pf/dehleez/#manual');pg.wait_for_selector('html.ready',state='attached');pg.wait_for_timeout(500);return pg
    pg=page(1920,1000);pg.evaluate("document.querySelector('#tags').style.display='none';document.querySelector('.tip').style.display='none'");pg.locator('#map').screenshot(path='/tmp/m.png');Image.open('/tmp/m.png').convert('RGB').save('../dehleez/img/map.webp',quality=80,method=6)
    pg=page(1200,660);pg.screenshot(path='/tmp/o.png');Image.open('/tmp/o.png').convert('RGB').crop((0,0,1200,630)).save('../dehleez/preview.jpg',quality=87)
    for d,w,h,s in(('d',1440,900,1),('m',390,844,2)):
        def shot(pg,v,sel):
            m=pg.evaluate(META,sel) if pg.evaluate("s=>getComputedStyle(document.querySelector(s)).display!='none'",sel) else {'x':-400,'y':0,'h':20,'size':20,'color':'transparent'}
            pg.screenshot(path='/tmp/t.png');pg.evaluate("s=>document.querySelector(s).style.visibility=''",sel);W=1200 if w>800 else 480
            Image.open('/tmp/t.png').convert('RGB').resize((W,round(W*h/w)),Image.LANCZOS).save(f'shots/deh-{v}-{d}.webp',quality=80,method=6);out[f'deh-{v}-{d}']={**m,'w':w,'vh':h}
        pg=page(w,h,s);shot(pg,'map','.nav .brand');pg.evaluate("lab.open('brick')");pg.wait_for_timeout(300);shot(pg,'visit','.nav .brand')
        pg.goto('http://localhost:8124/pf/dehleez/crm/');pg.wait_for_selector('.bd');pg.wait_for_timeout(300);shot(pg,'crm','.side .brand');pg.click('#side button:has-text("Reports")');pg.mouse.move(w/2,h-90);pg.wait_for_timeout(200);shot(pg,'reports','.side .brand')
json.dump(out,open('shots/meta.json','w'),indent=0)
