# Captures Subah for the portfolio, and its sharing picture. Serve the repository root on port 8124 under /pf/ first.
import json
from playwright.sync_api import sync_playwright
from PIL import Image
META="s=>{const e=document.querySelector(s),r=e.getBoundingClientRect(),c=getComputedStyle(e),f=parseFloat(c.fontSize);const o={x:r.left+parseFloat(c.paddingLeft),y:r.top+(r.height-parseFloat(c.paddingBottom))/2-f/2,h:f,size:f,color:c.color};e.style.visibility='hidden';return o}"
out=json.load(open('shots/meta.json'))
with sync_playwright() as p:
    b=p.chromium.launch();U='http://localhost:8124/pf/subah/'
    pg=b.new_page(viewport={'width':1200,'height':630});pg.goto(U);pg.wait_for_selector('html.ready',state='attached')
    pg.add_style_tag(content='.call,.tabs,main,.open{display:none!important}.top{height:630px;position:relative}.brand{font-size:40px!important;padding-top:14px}h1{font-size:86px!important;max-width:none!important;padding-top:20px!important}.shelf{position:absolute;inset:auto 0 0;margin:0!important}.shelf img{width:1060px!important;margin:0 auto -4px!important}');pg.wait_for_timeout(400);pg.screenshot(path='/tmp/o.png');Image.open('/tmp/o.png').convert('RGB').save('../subah/preview.jpg',quality=88)
    for d,w,h,s in(('d',1440,900,1),('m',390,844,2)):
        pg=b.new_page(viewport={'width':w,'height':h},device_scale_factor=s);pg.goto(U);pg.wait_for_selector('html.ready',state='attached')
        def shot(v):
            pg.evaluate("scrollTo(0,0)");pg.mouse.move(2,2);pg.evaluate("document.activeElement.blur()");pg.wait_for_timeout(500);m=pg.evaluate(META,'.brand');pg.screenshot(path='/tmp/t.png');pg.evaluate("document.querySelector('.brand').style.visibility=''");W=1200 if w>800 else 480
            Image.open('/tmp/t.png').convert('RGB').resize((W,round(W*h/w)),Image.LANCZOS).save(f'shots/sub-{v}-{d}.webp',quality=82,method=6);out[f'sub-{v}-{d}']={**m,'w':w,'vh':h}
        shot('shop')
        for n in('Doodh','Anday','Double roti'):pg.click(f'button[aria-label="{n} dalein"]')
        pg.click('#t-chai');pg.click('[data-set]');shot('chai')
        pg.click('#go' if w<1000 else '[data-open]');pg.fill('[name=name]','Ahmed');pg.fill('[name=phone]','0300 1234567');pg.fill('[name=address]','Ghar 12, Gali 4');shot('order')
        pg.goto(U+'malik/');pg.click('[data-s=dahi]');pg.evaluate("scrollTo(0,0)");shot('owner')
json.dump(out,open('shots/meta.json','w'),indent=0)
