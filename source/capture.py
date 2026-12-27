import json,base64
from playwright.sync_api import sync_playwright
from PIL import Image
N='node_modules/'
def b(p): return 'data:font/woff2;base64,'+base64.b64encode(open(N+p,'rb').read()).decode()
CSS="@font-face{font-family:'Rozha One';src:url(%s)}@font-face{font-family:'Hanken Grotesk';font-weight:100 900;src:url(%s)}"%(b('@fontsource/rozha-one/files/rozha-one-latin-400-normal.woff2'),b('@fontsource-variable/hanken-grotesk/files/hanken-grotesk-latin-wght-normal.woff2'))
META="s=>{const e=document.querySelector(s),r=e.getBoundingClientRect(),c=getComputedStyle(e);const o={x:r.left,y:r.top,h:r.height,size:parseFloat(c.fontSize),color:c.color};e.style.visibility='hidden';return o}"
out={}
def save(pg,key,w,h,sel):
    m=pg.evaluate(META,sel); pg.wait_for_timeout(250); pg.screenshot(path='shots/t.png'); pg.evaluate("s=>document.querySelector(s).style.visibility=''",sel)
    i=Image.open('shots/t.png').convert('RGB'); W=1200 if w>800 else 480; i=i.resize((W,round(W*h/w)),Image.LANCZOS); i.save(f'shots/{key}.webp',quality=74,method=6)
    out[key]={**m,'w':w,'vh':h}
with sync_playwright() as p:
    br=p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--no-sandbox','--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist'])
    for d,w,h,s in(('d',1440,900,1),('m',390,844,2)):
        pg=br.new_page(viewport={'width':w,'height':h},device_scale_factor=s); pg.goto('http://127.0.0.1:8104/'); pg.wait_for_timeout(900)
        for k in('gulnar','neelam','sabz','kesar','raat'):
            pg.click(f'[data-wear={k}]'); pg.mouse.move(5,h-5); pg.evaluate('scrollTo(0,0)'); pg.wait_for_timeout(900); save(pg,f'naq-{k}-{d}',w,h,'.top .brand')
        pg.close()
        pg=br.new_page(viewport={'width':w,'height':h},device_scale_factor=s)
        pg.route('**/fonts.googleapis.com/**',lambda r:r.fulfill(content_type='text/css',body=CSS))
        pg.goto('http://127.0.0.1:8103/'); pg.wait_for_function("document.documentElement.classList.contains('ready')",timeout=90000)
        pg.evaluate("document.querySelector('#top p').textContent='We bake each layer on its own in Lahore, then stack your cake the morning you collect it.'")
        for k,js in(('whole','0'),('layers',"(e=>e.offsetTop+e.offsetHeight*.42)(document.querySelector('#inside'))"),('candles',"(e=>e.getBoundingClientRect().top+scrollY+innerHeight*.8)(document.querySelector('#candles'))"),('design',"document.querySelector('#design').getBoundingClientRect().top+scrollY"+('-85' if d=='d' else ''))):
            pg.evaluate(f"document.documentElement.style.scrollBehavior='auto';scrollTo(0,{js})"); pg.wait_for_timeout(24000 if k in ("candles","design") else 8000); print(k,pg.evaluate("[scrollY,document.querySelector('#candles h2').getBoundingClientRect().top,getComputedStyle(document.querySelector('#stage')).backgroundColor]")); save(pg,f'par-{k}-{d}',w,h,'.nav .logo')
        pg.close()
    br.close()
json.dump(out,open('shots/meta.json','w'),indent=0); print(json.dumps(out))
