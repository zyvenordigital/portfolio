# Captures Battisi for the portfolio and its sharing picture. Serve the repository root on port 8124 under /pf/ first.
import json
from playwright.sync_api import sync_playwright
from PIL import Image
META="s=>{const e=document.querySelector(s),r=e.getBoundingClientRect(),c=getComputedStyle(e),f=parseFloat(c.fontSize);const o={x:r.left,y:r.top+r.height/2-f/2,h:f,size:f,color:c.color};e.style.visibility='hidden';return o}"
out=json.load(open('shots/meta.json'));S='.logo span'
go=lambda n,x='':f"lab.go({n});scrollTo(0,document.querySelector('#p{n+1}').offsetTop*{1 if n else 0});{x}"
V=[('chai',go(0,"(()=>{const w=()=>lab.J.by[11].mesh.geometry.attributes.stain;w().array.fill(0);w().needsUpdate=true;lab.J.poke()})()")),('clean',go(0,"lab.J.wash(1);mT.textContent='That was 40 minutes.';mS.textContent='A real polish is Rs 6,000';auto.textContent='Stain it again';document.querySelector('#stage').style.setProperty('--bg','#ffcf33')")),('braces',go(1,"months.value=3;months.oninput()")),('pain',go(2,"pick.value=46;pick.onchange({target:pick});document.querySelector('[value=night]').click();scrollTo(0,p3.offsetTop)"))]
A=['--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist']
with sync_playwright() as p:
    b=p.chromium.launch(args=A)
    for d,w,h,s in(('d',1440,900,1),('m',390,844,2)):
        g=b.new_page(viewport={'width':w,'height':h},device_scale_factor=s);g.goto('http://localhost:8124/pf/battisi/?still');g.wait_for_selector('html.ready',timeout=90000);g.add_style_tag(content='html{scroll-behavior:auto!important}header{position:fixed!important}');W=1200 if w>800 else 480
        for v,js in V:
            g.evaluate('()=>{'+js+'}');g.wait_for_timeout(4500 if d=='d' else 6000);m=g.evaluate(META,S);g.evaluate("document.querySelector('.logo i').style.visibility='hidden'");g.screenshot(path='/tmp/t.png');g.evaluate("s=>{document.querySelector(s).style.visibility=''}",S);Image.open('/tmp/t.png').convert('RGB').resize((W,round(W*h/w)),Image.LANCZOS).save(f'shots/bat-{v}-{d}.webp',quality=86,method=6);out[f'bat-{v}-{d}']={**m,'w':w,'vh':h}
        g.close()
    g=b.new_page(viewport={'width':1200,'height':630});g.goto('http://localhost:8124/pf/battisi/?still');g.wait_for_selector('html.ready',timeout=90000)
    g.add_style_tag(content='nav,#meter,#p1 .row{display:none!important}#p1{padding-top:60px!important}');g.evaluate("lab.J.teeth.forEach(t=>{if(t.sd<0){const s=t.mesh.geometry.attributes.stain;s.array.fill(0);s.needsUpdate=true}});lab.J.poke();document.querySelector('#stage').style.setProperty('--bg','#ffcf33');document.querySelector('.lead').textContent='Rub the teeth clean, line them up with braces, tap the one that hurts.'");g.wait_for_timeout(1800);g.screenshot(path='/tmp/o.png');Image.open('/tmp/o.png').convert('RGB').save('../battisi/preview.jpg',quality=88)
    b.close()
json.dump(out,open('shots/meta.json','w'),indent=0)
