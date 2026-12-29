# Captures the three CRMs for the portfolio, and their sharing pictures. Serve the repository root on port 8124 under /pf/ first.
import json,sys
from playwright.sync_api import sync_playwright
from PIL import Image
META="s=>{const e=document.querySelector(s),r=e.getBoundingClientRect(),c=getComputedStyle(e),f=parseFloat(c.fontSize);const o={x:r.left+parseFloat(c.paddingLeft),y:r.top+(r.height+parseFloat(c.paddingTop))/2-f/2,h:f,size:f,color:c.color};e.style.visibility='hidden';return o}"
out=json.load(open('shots/meta.json'));ONLY=sys.argv[1:]
SITES={
 'marla':('mar','.brand',[('map','lab.close();lab.settle()'),('buyer','lab.openBuyer(6);lab.settle()'),('night',"document.querySelector('#night').click();lab.openBuyer(1);lab.settle()"),('deals',"document.querySelector('#night').click();lab.go('deals')"),('money',"lab.go('money')")]),
 'rabta':('rab','.brand',[('next','lab.go("next")'),('cold',"document.querySelector('#line button:last-child').click()"),('everyone',"lab.go('everyone')"),('ads',"lab.go('ads')")]),
 'safar':('saf','.brand span',[('board',"lab.go('board')"),('papers',"lab.go('trip','UM-41');scrollTo(0,innerWidth>800?0:170)"),('rooms',"document.querySelector('#t-rooms').click();document.querySelector('[data-auto]').click();document.querySelector('#toast').classList.remove('on');document.activeElement.blur();scrollTo(0,innerWidth>800?0:190)"),('quote',"lab.go('asks')")])}
with sync_playwright() as p:
    b=p.chromium.launch(args=['--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist'])
    for site,(k,sel,V) in SITES.items():
        if ONLY and site not in ONLY:continue
        def page(w,h,s=1):
            g=b.new_page(viewport={'width':w,'height':h},device_scale_factor=s);g.set_default_timeout(120000);g.goto(f'http://localhost:8124/pf/{site}/?lab=1');g.wait_for_selector('html.ready',state='attached');g.wait_for_timeout(1500);return g
        for d,w,h,s in(('d',1440,900,1),('m',390,844,2)):
            g=page(w,h,s);W=1200 if w>800 else 480
            for v,js in V:
                g.evaluate('()=>{'+js+'}');g.wait_for_timeout(1500);m=g.evaluate(META,sel);g.screenshot(path='/tmp/t.png');g.evaluate("s=>{document.querySelector(s).style.visibility=''}",sel);Image.open('/tmp/t.png').convert('RGB').resize((W,round(W*h/w)),Image.LANCZOS).save(f'shots/{k}-{v}-{d}.webp',quality=84,method=6);out[f'{k}-{v}-{d}']={**m,'w':w,'vh':h}
            g.close()
        g=page(1200,630)
        if site=='marla':g.add_style_tag(content='#people,#key,#zoom,#find,#new,#night,#tabs{display:none!important}');g.evaluate("()=>{lab.openBuyer(6);lab.settle()}")
        g.wait_for_timeout(700);g.screenshot(path='/tmp/o.png');Image.open('/tmp/o.png').convert('RGB').save(f'../{site}/preview.jpg',quality=88);g.close()
json.dump(out,open('shots/meta.json','w'),indent=0)
