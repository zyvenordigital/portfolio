# Captures Roshandan for the portfolio and its sharing pictures. Serve the repository root on port 8124 under /pf/ first.
import json
from playwright.sync_api import sync_playwright
from PIL import Image
META="s=>{const e=document.querySelector(s),r=e.getBoundingClientRect(),c=getComputedStyle(e),f=parseFloat(c.fontSize);const o={x:r.left+parseFloat(c.paddingLeft),y:r.top+(r.height-parseFloat(c.paddingBottom))/2-f/2,h:f,size:f,color:c.color};e.style.visibility='hidden';return o}"
out=json.load(open('shots/meta.json'))
with sync_playwright() as p:
    b=p.chromium.launch(args=['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist'])
    def page(w,h,s=1,q='#top'):
        pg=b.new_page(viewport={'width':w,'height':h},device_scale_factor=s);pg.set_default_timeout(90000);pg.goto('http://localhost:8124/pf/roshandan/'+q);pg.wait_for_selector('html.ready',state='attached');pg.add_style_tag(content='html{scroll-behavior:auto!important}');pg.wait_for_timeout(2500);return pg
    def hour(pg,t):pg.evaluate("t=>lab.hour(t)",t);pg.wait_for_timeout(1800)
    for q,f in(('#top','../roshandan/preview.jpg'),('?for=Doctor%20HM%20Marketing#top','../roshandan/doctor-hm/preview.jpg')):
        pg=page(1200,660,1,q);pg.add_style_tag(content='.find,.nav nav,.nav .btn{display:none!important}.brand{font-size:30px!important}h1{font-size:84px!important}');hour(pg,18.25);pg.screenshot(path='/tmp/o.png');Image.open('/tmp/o.png').convert('RGB').crop((0,0,1200,630)).save(f,quality=88)
    for d,w,h,s in(('d',1440,900,1),('m',390,844,2)):
        def shot(pg,v,sel):
            m=pg.evaluate(META,sel) if pg.evaluate("s=>getComputedStyle(document.querySelector(s)).display!='none'",sel) else {'x':-400,'y':0,'h':20,'size':20,'color':'transparent'}
            pg.screenshot(path='/tmp/t.png');pg.evaluate("s=>document.querySelector(s).style.visibility=''",sel);W=1200 if w>800 else 480
            Image.open('/tmp/t.png').convert('RGB').resize((W,round(W*h/w)),Image.LANCZOS).save(f'shots/ros-{v}-{d}.webp',quality=82,method=6);out[f'ros-{v}-{d}']={**m,'w':w,'vh':h}
        pg=page(w,h,s)
        for v,t in(('dusk',18.25),('morning',8.5),('night',20)):hour(pg,t);shot(pg,v,'.nav .brand')
        pg.evaluate("document.querySelector('#homes').scrollIntoView()");pg.wait_for_timeout(1500);shot(pg,'homes','.nav .brand')
        pg.goto('http://localhost:8124/pf/roshandan/crm/');pg.wait_for_selector('.bd');pg.wait_for_timeout(300);shot(pg,'crm','.side .brand')
json.dump(out,open('shots/meta.json','w'),indent=0)
