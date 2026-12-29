# Captures Naap for the portfolio, and its sharing picture. Serve the repository root on port 8124 under /pf/ first.
import json
from playwright.sync_api import sync_playwright
from PIL import Image
META="s=>{const e=document.querySelector(s),r=e.getBoundingClientRect(),c=getComputedStyle(e),f=parseFloat(c.fontSize);const o={x:r.left+parseFloat(c.paddingLeft),y:r.top+(r.height-parseFloat(c.paddingBottom))/2-f/2,h:f,size:f,color:c.color};e.style.visibility='hidden';return o}"
out=json.load(open('shots/meta.json'))
with sync_playwright() as p:
    b=p.chromium.launch(args=['--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist'])
    def page(w,h,s=1):
        g=b.new_page(viewport={'width':w,'height':h},device_scale_factor=s);g.set_default_timeout(120000);g.goto('http://localhost:8124/pf/naap/?lab=1');g.wait_for_selector('html.ready',state='attached');g.evaluate('lab.all()');g.wait_for_timeout(2500);return g
    g=page(1200,630);g.add_style_tag(content='#nav nav,#nav .btn,#lp,#lc,#ll,#have{display:none!important}#info{bottom:120px!important;width:380px!important}#info h2{font-size:5.4rem!important}');g.evaluate("lab.step(30);document.querySelector('#ln').textContent='Made for you alone'");g.wait_for_timeout(500);g.screenshot(path='/tmp/o.png');Image.open('/tmp/o.png').convert('RGB').save('../naap/preview.jpg',quality=88);g.close()
    for d,w,h,s in(('d',1440,900,1),('m',390,844,2)):
        g=page(w,h,s);W=1200 if w>800 else 480
        for v,js in(('bridal','lab.go(0);lab.step(90)'),('walima','lab.go(1);lab.step(90)'),('mehndi','lab.go(3);lab.setCol(3,1);lab.step(90)'),('price',"lab.pick(0);document.querySelector('#o-date').value='2027-04-10';document.querySelector('#o-date').dispatchEvent(new Event('change',{bubbles:true}));document.querySelector('#make').scrollIntoView()"),('measure',"lab.line('chest');document.querySelector('#measure').scrollIntoView();scrollBy(0,innerWidth>800?40:0)")):
            g.evaluate(js);g.wait_for_timeout(1500);v=='mehndi' and g.wait_for_function('lab.T.it[3].a!==lab.T.it[3].b');g.evaluate('document.activeElement.blur();lab.step(14,40)');g.wait_for_timeout(1500);m=g.evaluate(META,'.brand');g.screenshot(path='/tmp/t.png');g.evaluate("document.querySelector('.brand').style.visibility=''");Image.open('/tmp/t.png').convert('RGB').resize((W,round(W*h/w)),Image.LANCZOS).save(f'shots/naa-{v}-{d}.webp',quality=84,method=6);out[f'naa-{v}-{d}']={**m,'w':w,'vh':h}
        g.close()
json.dump(out,open('shots/meta.json','w'),indent=0)
