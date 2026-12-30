# Makes small font files. Each sample's name needs one weight of one font, so everything else is removed.
# Run after adding a sample with a new font: python3 fonts.py
import io,re,json,subprocess,os
from fontTools.ttLib import TTFont
from fontTools.varLib import instancer
from fontTools import subset
b=open('build.mjs').read() if not os.path.exists('fonts.json') else ''
F=json.load(open('fonts.json')) if os.path.exists('fonts.json') else {}
for n,w,p in re.findall(r"\$\{font\('([^']+)', '([^']+)', '([^']+)'\)\}",b):F[n]=p
json.dump(F,open('fonts.json','w'),indent=1)
S=json.loads(subprocess.check_output(['node','--input-type=module','-e',"import {SAMPLES} from './samples.mjs';console.log(JSON.stringify(SAMPLES.map(s=>({font:s.font.replace(/'/g,''),weight:s.weight,style:s.style||''}))))"]))
os.makedirs('fonts',exist_ok=True);css=[];tot=0
def go(name,path,limits,out,desc):
    global tot
    f=TTFont('node_modules/'+path)
    if 'fvar' in f:
        ax={a.axisTag:a for a in f['fvar'].axes};lim={t:(limits[t] if t in limits else a.defaultValue) for t,a in ax.items()}
        lim={t:(v if isinstance(v,tuple) else min(max(v,ax[t].minValue),ax[t].maxValue)) for t,v in lim.items()};f=instancer.instantiateVariableFont(f,lim)
        z=io.BytesIO();f.save(z);z.seek(0);f=TTFont(z)
    o=subset.Options();o.flavor='woff2';o.layout_features=['kern','liga','mark','mkmk','ccmp','locl'];o.hinting=False
    s=subset.Subsetter(o);s.populate(unicodes=[*range(32,127),*range(160,256),0x2013,0x2014,0x2018,0x2019,0x201c,0x201d,0x2026]);s.subset(f);f.flavor='woff2';f.save(f'fonts/{out}');z=os.path.getsize(f'fonts/{out}');tot+=z;print(out,z)
    css.append(f"@font-face{{font-family:'{name}';{desc};font-display:swap;src:url(fonts/{out}) format('woff2')}}")
go('Familjen Grotesk',F['Familjen Grotesk'],{'wght':(400,700)},'page.woff2','font-weight:400 700')
seen=set()
for s in S:
    k=(s['font'],s['weight'],s['style'])
    if k in seen or (s['font']=='Familjen Grotesk'):continue
    seen.add(k);st=re.search(r'font-stretch:\s*([\d.]+)%',s['style']);lim={'wght':s['weight']};d=f"font-weight:{s['weight']}"
    if st:lim['wdth']=float(st[1]);d+=f";font-stretch:{st[1]}%"
    if 'italic' in s['style']:d+=';font-style:italic'
    go(s['font'],F[s['font']],lim,re.sub(r'[^a-z0-9]+','-',f"{s['font']}-{s['weight']}".lower())+(f"-{st[1]}" if st else '')+'.woff2',d)
open('fonts/fonts.css','w').write('\n'.join(css));print('total',tot)
