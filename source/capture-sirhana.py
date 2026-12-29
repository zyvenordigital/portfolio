# Captures Sirhana for the portfolio and its sharing picture. Serve the repository root on port 8124 under /pf/ first.
import json
from playwright.sync_api import sync_playwright
from PIL import Image
META="s=>{const e=document.querySelector(s),r=e.getBoundingClientRect(),c=getComputedStyle(e),f=parseFloat(c.fontSize);const o={x:r.left+parseFloat(c.paddingLeft),y:r.top+(r.height+parseFloat(c.paddingTop))/2-f/2,h:f,size:f,color:c.color};e.style.visibility='hidden';return o}"
out=json.load(open('shots/meta.json'))
top=lambda sel:f"document.documentElement.style.scrollBehavior='auto';document.querySelector('{sel}').scrollIntoView()"
V=[('bed','scrollTo(0,0)'),('match',"document.querySelector('#match').click()"),('lamp',"bed=['anar','gulabi','badami'];paint();night(true)"),('item',"night(false);location.hash='#/item/pillow/gulabi'"),('size',"location.hash='#/';setTimeout(()=>{bed=['neel','safaid','haldi'];paint();"+top('#size')+"},300)")]
with sync_playwright() as p:
    b=p.chromium.launch()
    for d,w,h,s in(('d',1440,900,1),('m',390,844,2)):
        g=b.new_page(viewport={'width':w,'height':h},device_scale_factor=s);g.goto('http://localhost:8124/pf/sirhana/',wait_until='networkidle');g.wait_for_timeout(900);W=1200 if w>800 else 480
        for v,js in V:
            g.evaluate('()=>{'+js+'}');g.wait_for_timeout(1200);m=g.evaluate(META,'.brand b');g.screenshot(path='/tmp/t.png');g.evaluate("s=>{document.querySelector(s).style.visibility=''}",'.brand b');Image.open('/tmp/t.png').convert('RGB').resize((W,round(W*h/w)),Image.LANCZOS).save(f'shots/sir-{v}-{d}.webp',quality=84,method=6);out[f'sir-{v}-{d}']={**m,'w':w,'vh':h}
        g.close()
    g=b.new_page(viewport={'width':1200,'height':630});g.goto('http://localhost:8124/pf/sirhana/',wait_until='networkidle')
    g.add_style_tag(content='.top nav,.bagbtn,.lamp,.seg,.sum,#match{display:none!important}.hero{min-height:562px}');g.wait_for_timeout(900);g.screenshot(path='/tmp/o.png');Image.open('/tmp/o.png').convert('RGB').save('../sirhana/preview.jpg',quality=88)
    b.close()
json.dump(out,open('shots/meta.json','w'),indent=0)
