import json,base64
from playwright.sync_api import sync_playwright
from PIL import Image
N='node_modules/'
def b(p): return 'data:font/woff2;base64,'+base64.b64encode(open(N+p,'rb').read()).decode()
CSS="@font-face{font-family:'Rozha One';src:url(%s)}@font-face{font-family:'Hanken Grotesk';font-weight:100 900;src:url(%s)}"%(b('@fontsource/rozha-one/files/rozha-one-latin-400-normal.woff2'),b('@fontsource-variable/hanken-grotesk/files/hanken-grotesk-latin-wght-normal.woff2'))
META="s=>{const e=document.querySelector(s),r=e.getBoundingClientRect(),c=getComputedStyle(e);const o={x:r.left,y:r.top,h:r.height,size:parseFloat(c.fontSize),color:c.color};e.style.visibility='hidden';return o}"
out=json.load(open('shots/meta.json'))
def save(pg,key,w,h,sel):
    m=pg.evaluate(META,sel); pg.wait_for_timeout(250); pg.screenshot(path='shots/t.png'); pg.evaluate("s=>document.querySelector(s).style.visibility=''",sel)
    i=Image.open('shots/t.png').convert('RGB'); W=1200 if w>800 else 480; i=i.resize((W,round(W*h/w)),Image.LANCZOS); i.save(f'shots/{key}.webp',quality=74,method=6)
    out[key]={**m,'w':w,'vh':h}
with sync_playwright() as p:
    br=p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--no-sandbox','--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist'])
    for d,w,h,s in(('d',1440,900,1),('m',390,844,2)):
        pg=br.new_page(viewport={'width':w,'height':h},device_scale_factor=s); pg.goto('http://127.0.0.1:8105/'); pg.wait_for_selector('.story.ready',timeout=90000); pg.evaluate("document.documentElement.style.scrollBehavior='auto'"); L=pg.evaluate("document.querySelector('#story').offsetHeight-innerHeight")
        for k,f in(('open',0),('drop',.52),('four',.96)): pg.evaluate(f'scrollTo(0,{L*f})'); pg.wait_for_timeout(9000 if d=='d' else 14000); save(pg,f'sha-{k}-{d}',w,h,'.nav .logo')
        pg.evaluate("scrollTo(0,document.querySelector('"+('#routine' if d=='d' else '.answer')+"').getBoundingClientRect().top+scrollY-68)"); pg.wait_for_timeout(1500); save(pg,f'sha-routine-{d}',w,h,'.nav .logo'); pg.close()
    br.close()
json.dump(out,open('shots/meta.json','w'),indent=0)
