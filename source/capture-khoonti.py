# Captures Khoonti for the portfolio, and its sharing picture. Serve the repository root on port 8124 under /pf/ first.
import json
from playwright.sync_api import sync_playwright
from PIL import Image
META="s=>{const e=document.querySelector(s),r=e.getBoundingClientRect(),c=getComputedStyle(e),f=parseFloat(c.fontSize);const o={x:r.left+parseFloat(c.paddingLeft),y:r.top+(r.height-parseFloat(c.paddingBottom))/2-f/2,h:f,size:f,color:c.color};e.style.visibility='hidden';return o}"
out=json.load(open('shots/meta.json'))
with sync_playwright() as p:
    b=p.chromium.launch(args=['--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist'])
    def page(w,h,s=1):
        g=b.new_page(viewport={'width':w,'height':h},device_scale_factor=s);g.set_default_timeout(120000);g.goto('http://localhost:8124/pf/khoonti/?lab=1');g.wait_for_selector('html.ready',state='attached');g.evaluate('lab.all()');g.wait_for_timeout(2500);return g
    g=page(1200,630);g.add_style_tag(content='#nav nav,#bagb,.move,#pl,.pc,#openb{display:none!important}');g.evaluate("document.querySelector('#pn').innerHTML='Push<br>the rail';lab.step(60);lab.T.st.dirty=true;lab.step(1)");g.wait_for_timeout(500);g.screenshot(path='/tmp/o.png');Image.open('/tmp/o.png').convert('RGB').save('../khoonti/preview.jpg',quality=88);g.close()
    for d,w,h,s in(('d',1440,900,1),('m',390,844,2)):
        g=page(w,h,s);W=1200 if w>800 else 480
        for v,js in(('bomber','lab.go(0);lab.step(110,30)'),('shirt','lab.go(3);lab.step(110,30)'),('denim','lab.show(2);lab.aim=.55;lab.step(110,30);document.activeElement.blur()'),('size',"lab.hide();document.activeElement.blur();document.querySelector('#nav').classList.add('on');document.querySelector('#measure').scrollIntoView()")):
            g.evaluate(js);g.wait_for_timeout(900);g.evaluate('document.activeElement.blur();lab.T.st.dirty=true;lab.step(1)');g.wait_for_timeout(200);m=g.evaluate(META,'.brand');g.screenshot(path='/tmp/t.png');g.evaluate("document.querySelector('.brand').style.visibility=''");Image.open('/tmp/t.png').convert('RGB').resize((W,round(W*h/w)),Image.LANCZOS).save(f'shots/kho-{v}-{d}.webp',quality=84,method=6);out[f'kho-{v}-{d}']={**m,'w':w,'vh':h}
        if d=='d':
            g.evaluate("window.open=u=>{window.U=u};localStorage.setItem('khoonti-bag','[{\"id\":\"shirt\",\"c\":1,\"s\":\"M\",\"n\":2}]')");g.reload();g.wait_for_selector('html.ready',state='attached');g.evaluate("window.open=u=>{window.U=u}");g.click('#bagb');g.fill('#f-name','Ali');g.fill('#f-phone','03001234567');g.fill('#f-addr','House 5, Street 2, Lahore');g.click('#order .btn');print(g.evaluate('decodeURIComponent(U)'))
        g.close()
json.dump(out,open('shots/meta.json','w'),indent=0)
