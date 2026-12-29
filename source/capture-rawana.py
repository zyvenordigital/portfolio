# Captures Rawana for the portfolio and its sharing picture. Serve the repository root on port 8124 under /pf/ first.
import json
from playwright.sync_api import sync_playwright
from PIL import Image
META="s=>{const e=document.querySelector(s),r=e.getBoundingClientRect(),c=getComputedStyle(e),f=parseFloat(c.fontSize);const o={x:r.left+parseFloat(c.paddingLeft),y:r.top+(r.height+parseFloat(c.paddingTop))/2-f/2,h:f,size:f,color:c.color};e.style.visibility='hidden';return o}"
out=json.load(open('shots/meta.json'))
def top(sel):return f"document.documentElement.style.scrollBehavior='auto';document.querySelector('{sel}').scrollIntoView()"
pick=lambda i:f"document.querySelectorAll('#trips button')[{i}].click();scrollTo(0,0)"
V=[('start','scrollTo(0,0)'),('hunza',pick(5)),('road',top('#road')+";const s=document.querySelector('#scrub');s.value=620;s.dispatchEvent(new Event('input'))"),('cars',top('#cars'))]
with sync_playwright() as p:
    b=p.chromium.launch()
    for d,w,h,s in(('d',1440,900,1),('m',390,844,2)):
        g=b.new_page(viewport={'width':w,'height':h},device_scale_factor=s);g.goto('http://localhost:8124/pf/rawana/',wait_until='networkidle');g.wait_for_timeout(900);W=1200 if w>800 else 480
        for v,js in V:
            g.evaluate('()=>{'+js+'}');g.wait_for_timeout(1200);m=g.evaluate(META,'.brand b');g.screenshot(path='/tmp/t.png');g.evaluate("s=>{document.querySelector(s).style.visibility=''}",'.brand b');Image.open('/tmp/t.png').convert('RGB').resize((W,round(W*h/w)),Image.LANCZOS).save(f'shots/raw-{v}-{d}.webp',quality=84,method=6);out[f'raw-{v}-{d}']={**m,'w':w,'vh':h}
        g.close()
    g=b.new_page(viewport={'width':1200,'height':630});g.goto('http://localhost:8124/pf/rawana/',wait_until='networkidle')
    g.add_style_tag(content='.top nav,.top .btn{display:none}.stage{min-height:0}.carbox{height:240px}.head p{display:none}');g.wait_for_timeout(900);g.screenshot(path='/tmp/o.png');Image.open('/tmp/o.png').convert('RGB').save('../rawana/preview.jpg',quality=88)
    b.close()
json.dump(out,open('shots/meta.json','w'),indent=0)
