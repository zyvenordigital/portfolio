# Captures Jora for the portfolio, and its sharing picture. Serve the repository root on port 8124 under /pf/ first.
import json
from playwright.sync_api import sync_playwright
from PIL import Image
META="s=>{const e=document.querySelector(s),r=e.getBoundingClientRect(),c=getComputedStyle(e),f=parseFloat(c.fontSize);const o={x:r.left+parseFloat(c.paddingLeft),y:r.top+(r.height-parseFloat(c.paddingBottom))/2-f/2,h:f,size:f,color:c.color};e.style.visibility='hidden';return o}"
out=json.load(open('shots/meta.json'));IDS=['peshawari','khussa','mirwah','kolhapuri']
with sync_playwright() as p:
    b=p.chromium.launch(args=['--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist'])
    def page(w,h,s=1):
        g=b.new_page(viewport={'width':w,'height':h},device_scale_factor=s);g.set_default_timeout(120000);g.goto('http://localhost:8124/pf/jora/?lab=1');g.wait_for_selector('html.ready',state='attached');g.evaluate('lab.all()');g.wait_for_timeout(3000);return g
    g=page(1200,630);g.evaluate("lab.set({pos:1});lab.step(2)");g.add_style_tag(content='#nav nav,.bagb,#front{display:none!important}.brand{font-size:56px!important}');g.wait_for_timeout(700);g.evaluate("lab.T.poke();lab.step(1)");g.screenshot(path='/tmp/o.png');Image.open('/tmp/o.png').convert('RGB').save('../jora/preview.jpg',quality=88);g.close()
    for d,w,h,s in(('d',1440,900,1),('m',390,844,2)):
        g=page(w,h,s)
        for v in IDS+['inside']:
            if v=='inside':g.evaluate("lab.T.stamp('Bilal');lab.show(4);lab.step(90);lab.T.stamp('Bilal');lab.setView('inside');lab.step(200);document.activeElement.blur();document.querySelector('#ins').value='Bilal'")
            else:g.evaluate(f"lab.set({{pos:{IDS.index(v)}}});lab.step(2)")
            g.wait_for_timeout(900);g.evaluate("document.activeElement.blur();lab.T.poke();lab.step(1)");m=g.evaluate(META,'.brand');g.screenshot(path='/tmp/t.png');g.evaluate("document.querySelector('.brand').style.visibility=''");W=1200 if w>800 else 480
            Image.open('/tmp/t.png').convert('RGB').resize((W,round(W*h/w)),Image.LANCZOS).save(f'shots/jor-{v}-{d}.webp',quality=84,method=6);out[f'jor-{v}-{d}']={**m,'w':w,'vh':h}
        g.close()
json.dump(out,open('shots/meta.json','w'),indent=0)
