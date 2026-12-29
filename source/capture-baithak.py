# Captures Baithak for the portfolio, and its sharing picture. Serve the repository root on port 8124 under /pf/ first.
import json
from playwright.sync_api import sync_playwright
from PIL import Image
META="s=>{const e=document.querySelector(s),r=e.getBoundingClientRect(),c=getComputedStyle(e),f=parseFloat(c.fontSize);const o={x:r.left+parseFloat(c.paddingLeft),y:r.top+(r.height-parseFloat(c.paddingBottom))/2-f/2,h:f,size:f,color:c.color};e.style.visibility='hidden';return o}"
out=json.load(open('shots/meta.json'));U='http://localhost:8124/pf/baithak/'
with sync_playwright() as p:
    b=p.chromium.launch();g=b.new_page(viewport={'width':1200,'height':630});g.goto(U);g.wait_for_timeout(900);g.add_style_tag(content='#nav,#spots,.bar fieldset,.go{display:none!important}#room{height:630px!important;min-height:0!important}.bar{display:block!important}.bar h1{max-width:none!important;font-size:66px!important}');g.wait_for_timeout(300);g.screenshot(path='/tmp/o.png');Image.open('/tmp/o.png').convert('RGB').save('../baithak/preview.jpg',quality=88);g.close()
    for d,w,h,s in(('d',1440,900,1),('m',390,844,2)):
        g=b.new_page(viewport={'width':w,'height':h},device_scale_factor=s);g.goto(U);g.wait_for_timeout(900);W=1200 if w>800 else 480
        def shot(v):
            g.mouse.move(2,2);g.evaluate("document.activeElement.blur();scrollTo(0,0)");g.wait_for_timeout(900);m=g.evaluate(META,'.brand');g.screenshot(path='/tmp/t.png');g.evaluate("document.querySelector('.brand').style.visibility=''");Image.open('/tmp/t.png').convert('RGB').resize((W,round(W*h/w)),Image.LANCZOS).save(f'shots/bai-{v}-{d}.webp',quality=84,method=6);out[f'bai-{v}-{d}']={**m,'w':w,'vh':h}
        shot('room');g.click('#walls label:nth-child(1)');g.click('#fabs label:nth-child(3)');shot('neem');g.goto(U+'#/piece/armchair/2');g.wait_for_timeout(500);shot('piece');g.click('#add');g.click('#toorder');g.fill('#f-name','Ahmed Raza');g.fill('#f-phone','0300 1234567');g.fill('#f-addr','House 12, Street 4, Johar Town');g.fill('#f-city','Lahore');shot('order');g.click('.order .btn');g.click('.done .btn');shot('desk');g.close()
json.dump(out,open('shots/meta.json','w'),indent=0)
