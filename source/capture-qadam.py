# Captures Qadam for the portfolio, and its sharing picture. Serve the repository root on port 8124 under /pf/ first.
import json,time
from playwright.sync_api import sync_playwright
from PIL import Image
META="s=>{const e=document.querySelector(s),r=e.getBoundingClientRect(),c=getComputedStyle(e),f=parseFloat(c.fontSize);const o={x:r.left+parseFloat(c.paddingLeft),y:r.top+(r.height-parseFloat(c.paddingBottom))/2-f/2,h:f,size:f,color:c.color};e.style.visibility='hidden';return o}"
out=json.load(open('shots/meta.json'))
with sync_playwright() as p:
    b=p.chromium.launch(args=['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist'])
    def page(w,h,s=1):
        g=b.new_page(viewport={'width':w,'height':h},device_scale_factor=s);g.set_default_timeout(120000);g.goto('http://localhost:8124/pf/qadam/?lab=1');g.wait_for_selector('html.ready',state='attached');return g
    def at(g,v):
        if v=='plan':g.evaluate("document.querySelector('#plan').scrollIntoView({behavior:'instant'})");g.wait_for_timeout(1500);return
        g.evaluate("v=>{const u=v==='start'?0:lab.uOf(v),w=document.querySelector('#walk');scrollTo(0,w.offsetTop+(w.offsetHeight-innerHeight)*u);lab.go(u)}",v);t=time.time();g.wait_for_timeout(500)
        while time.time()-t<60 and not g.evaluate('lab.ready()'):g.wait_for_timeout(300)
        g.wait_for_timeout(2500)
    g=page(1200,630);at(g,'sehan');g.add_style_tag(content='.nav nav,.nav .btn,.cap,.side,.bar{display:none!important}.brand{font-size:52px!important}');g.wait_for_timeout(500);g.screenshot(path='/tmp/o.png');Image.open('/tmp/o.png').convert('RGB').save('../qadam/preview.jpg',quality=86);g.close()
    for d,w,h,s in(('d',1440,900,1),('m',390,844,2)):
        g=page(w,h,s)
        for v in('sehan','lounge','kitchen','roof','plan'):
            at(g,v);m=g.evaluate(META,'.nav .brand');g.screenshot(path='/tmp/t.png');g.evaluate("document.querySelector('.nav .brand').style.visibility=''");W=1200 if w>800 else 480
            Image.open('/tmp/t.png').convert('RGB').resize((W,round(W*h/w)),Image.LANCZOS).save(f'shots/qad-{v}-{d}.webp',quality=82,method=6);out[f'qad-{v}-{d}']={**m,'w':w,'vh':h}
        g.close()
json.dump(out,open('shots/meta.json','w'),indent=0)
