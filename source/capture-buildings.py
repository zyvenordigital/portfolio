# Captures Manzil and Buniyad for the portfolio, and their sharing pictures. Serve the repository root on port 8124 under /pf/ first.
import json
from playwright.sync_api import sync_playwright
from PIL import Image
META="s=>{const e=document.querySelector(s),r=e.getBoundingClientRect(),c=getComputedStyle(e),f=parseFloat(c.fontSize);const o={x:r.left+parseFloat(c.paddingLeft),y:r.top+(r.height-parseFloat(c.paddingBottom))/2-f/2,h:f,size:f,color:c.color};e.style.visibility='hidden';return o}"
out=json.load(open('shots/meta.json'))
SITES={'manzil':('man',(('drawing',0),('rising',.5),('pick',1),('view','#view')),0),'buniyad':('bun',(('plot',0),('structure',.47),('night',.9),('cost','#cost'),('report','#week')),.9)}
with sync_playwright() as p:
    b=p.chromium.launch(args=['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist'])
    def page(site,w,h,s=1):
        pg=b.new_page(viewport={'width':w,'height':h},device_scale_factor=s);pg.set_default_timeout(90000);pg.goto(f'http://localhost:8124/pf/{site}/');pg.wait_for_selector('html.'+('ready' if site=='manzil' else 'all'),state='attached');pg.add_style_tag(content='html{scroll-behavior:auto!important}');pg.wait_for_timeout(500);return pg
    def at(pg,v):
        if isinstance(v,str):pg.evaluate("s=>{document.querySelectorAll('img').forEach(i=>i.loading='eager');document.querySelector(s).scrollIntoView()}",v);pg.wait_for_timeout(1200)
        else:pg.evaluate("t=>lab.go(t)",v);pg.wait_for_timeout(1600)
    for site,(key,views,hero) in SITES.items():
        pg=page(site,1200,660);at(pg,.42 if site=='manzil' else hero);pg.add_style_tag(content='.nav nav,.nav .btn,.level,.rail{display:none!important}.brand{font-size:44px!important}')
        if site=='manzil':pg.evaluate("document.querySelectorAll('.cap').forEach(c=>c.remove())");pg.wait_for_timeout(300)
        pg.screenshot(path='/tmp/o.png');Image.open('/tmp/o.png').convert('RGB').crop((0,0,1200,630)).save(f'../{site}/preview.jpg',quality=88);pg.close()
        for d,w,h,s in(('d',1440,900,1),('m',390,844,2)):
            pg=page(site,w,h,s)
            for v,t in views:
                at(pg,t);m=pg.evaluate(META,'.nav .brand');pg.screenshot(path='/tmp/t.png');pg.evaluate("document.querySelector('.nav .brand').style.visibility=''");W=1200 if w>800 else 480
                Image.open('/tmp/t.png').convert('RGB').resize((W,round(W*h/w)),Image.LANCZOS).save(f'shots/{key}-{v}-{d}.webp',quality=82,method=6);out[f'{key}-{v}-{d}']={**m,'w':w,'vh':h}
            pg.close()
json.dump(out,open('shots/meta.json','w'),indent=0)
