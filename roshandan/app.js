(()=>{
const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)];
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const store={get(k,d){try{return JSON.parse(localStorage.getItem(k))??d}catch{return d}},set(k,v){try{localStorage.setItem(k,JSON.stringify(v))}catch{}}};
const who=new URLSearchParams(location.search).get('for'),NAME=(who||SITE.name).trim().slice(0,40),calm=matchMedia('(prefers-reduced-motion:reduce)').matches;
$$('[data-brand]').forEach(e=>e.textContent=NAME);document.title=NAME+', homes in their best light';$('#note').textContent=SITE.note;if(who)$('#crml').href='crm/?for='+encodeURIComponent(NAME);
const big=$('.big');const fitBig=()=>{big.style.setProperty('--fs','100px');const w=big.parentElement.clientWidth;big.style.display='inline-block';big.style.setProperty('--fs',100*w/big.offsetWidth*.985+'px')};fitBig();document.fonts?.ready.then(fitBig);addEventListener('resize',fitBig);
const wa=t=>`https://wa.me/${SITE.whatsapp}?text=${encodeURIComponent(t)}`;
const rs=n=>{const f=(x,u)=>`Rs ${+x.toFixed(2)} ${u}`;return n>=1e7?f(n/1e7,'crore'):n>=1e5?f(n/1e5,'lakh'):'Rs '+Math.round(n).toLocaleString('en-US')};
const priceOf=h=>rs(h.price)+(h.deal==='rent'?' a month':'');
/* same shape as the leads in crm/index.html */
const addLead=({note,...l})=>{const n=new Date,iso=`${n.getFullYear()}-${String(n.getMonth()+1).padStart(2,'0')}-${String(n.getDate()).padStart(2,'0')}`,a=store.get('roshandan-leads',[]);a.unshift({id:'w'+n.getTime(),stage:0,agent:-1,source:'Website',next:iso,created:n.toISOString(),rent:false,notes:note?[{t:n.toISOString(),x:note}]:[],...l});store.set('roshandan-leads',a)};
/* menu */
const nav=$('#nav'),bg=$('.burger');bg.onclick=()=>bg.setAttribute('aria-expanded',nav.classList.toggle('open'));$('#menu').onclick=()=>{nav.classList.remove('open');bg.setAttribute('aria-expanded',false)};
const onScroll=()=>nav.classList.toggle('on',scrollY>innerHeight*.7);addEventListener('scroll',onScroll,{passive:true});onScroll();

/* ---------- the house through the day ---------- */
const KEYS=[['0600',6],['0830',8.5],['1230',12.5],['1600',16],['1730',17.5],['1815',18.25],['2000',20]];
const hero=$('.hero'),sky=$('#sky'),sun=$('#sun'),range=$('#hour'),clock=$('#clock'),still=$('#still'),still2=$('#still2');
let set=innerWidth/innerHeight<.8?'tall':'wide',hour=17.5,want=17.5,GL=null,imgs={},visible=true;
const src=k=>`img/${set}-${k}.webp`;
const load=k=>imgs[set+k]??=new Promise((ok,no)=>{const i=new Image;i.onload=()=>ok(i);i.onerror=no;i.src=src(k)});
const fmt=h=>{let m=Math.round(h*4)*15,H=Math.floor(m/60);m%=60;return `${(H+11)%12+1}:${String(m).padStart(2,'0')} ${H<12?'am':'pm'}`};
const span=h=>{let i=0;while(i<KEYS.length-2&&h>KEYS[i+1][1])i++;const t=Math.min(1,Math.max(0,(h-KEYS[i][1])/(KEYS[i+1][1]-KEYS[i][1])));return[i,t]};
let W=0,H=0;const pt=t=>{const e=W<861?.14:.06,x0=W*(1-e),x1=W*e,top=W<861?H*.2:H*.27,low=W<861?H*.42:H*.68;return[x0+(x1-x0)*t,low-(low-top)*4*t*(1-t)]};
function arc(){W=sky.clientWidth;H=sky.clientHeight;let d='';for(let i=0;i<=60;i++){const p=pt(i/60);d+=(i?'L':'M')+p.map(v=>v.toFixed(1))}$('#arcp').setAttribute('d',d);place()}
function place(){const t=(hour-6)/14,[x,y]=pt(t);sun.style.transform=`translate(${x}px,${y}px)`;sun.classList.toggle('moon',hour>18.7);clock.textContent=fmt(hour);hero.style.setProperty('--sc',hour>18?Math.max(.5,1-(hour-18)*.4):1);let d='';const n=Math.ceil(t*60);for(let i=0;i<=n;i++){const p=pt(Math.min(t,i/60));d+=(i?'L':'M')+p.map(v=>v.toFixed(1))}$('#arcd').setAttribute('d',d)}
function initGL(){
  const c=$('#gl'),gl=c.getContext('webgl',{alpha:false,antialias:false,powerPreference:'low-power'});if(!gl)return null;
  const sh=(t,s)=>{const o=gl.createShader(t);gl.shaderSource(o,s);gl.compileShader(o);return o};const p=gl.createProgram();
  gl.attachShader(p,sh(gl.VERTEX_SHADER,'attribute vec2 a;varying vec2 v;void main(){v=a*.5+.5;gl_Position=vec4(a,0.,1.);}'));
  gl.attachShader(p,sh(gl.FRAGMENT_SHADER,`precision highp float;varying vec2 v;uniform sampler2D A,B,M;uniform float t,m,z,g;uniform vec4 f;
void main(){vec2 u=vec2(v.x,1.-v.y)*f.xy+f.zw;float k=smoothstep(.55,1.,texture2D(M,u).r);float d=max(.02,u.y-z);vec2 q=vec2(u.x/d*3.,1./d*2.4);
float w=sin(q.x*3.1+q.y*5.3+t*1.1)+sin(q.x*-2.3+q.y*7.9+t*1.55)+.6*sin(q.x*6.7+q.y*3.1-t*2.1);
u+=k*vec2(w*.0016,w*.0026)*(d*4.+.25)*g;
vec3 a=texture2D(A,u).rgb,b=texture2D(B,u).rgb;gl_FragColor=vec4(sqrt(mix(a*a,b*b,m)),1.);}`));
  gl.linkProgram(p);if(!gl.getProgramParameter(p,gl.LINK_STATUS))return null;gl.useProgram(p);
  gl.bindBuffer(gl.ARRAY_BUFFER,gl.createBuffer());gl.bufferData(gl.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),gl.STATIC_DRAW);const l=gl.getAttribLocation(p,'a');gl.enableVertexAttribArray(l);gl.vertexAttribPointer(l,2,gl.FLOAT,false,0,0);
  const U=n=>gl.getUniformLocation(p,n);['A','B','M'].forEach((n,i)=>gl.uniform1i(U(n),i));
  const tex=s=>{const x=gl.createTexture();gl.bindTexture(gl.TEXTURE_2D,x);gl.texImage2D(gl.TEXTURE_2D,0,gl.RGB,gl.RGB,gl.UNSIGNED_BYTE,s);for(const[a,b]of[[gl.TEXTURE_WRAP_S,gl.CLAMP_TO_EDGE],[gl.TEXTURE_WRAP_T,gl.CLAMP_TO_EDGE],[gl.TEXTURE_MIN_FILTER,gl.LINEAR],[gl.TEXTURE_MAG_FILTER,gl.LINEAR]])gl.texParameteri(gl.TEXTURE_2D,a,b);return x};
  const T={};let mask={};
  const mk=()=>{const m=document.createElement('canvas');m.width=m.height=512;const x=m.getContext('2d');x.fillStyle='#000';x.fillRect(0,0,512,512);x.filter='blur('+(set==='wide'?9:4)+'px)';x.fillStyle='#fff';x.beginPath();POOL[set].forEach((q,i)=>x[i?'lineTo':'moveTo'](q[0]*512,q[1]*512));x.fill();return tex(m)};
  c.addEventListener('webglcontextlost',e=>{e.preventDefault();GL=null;hero.classList.remove('live')});
  return{size(){const r=Math.min(devicePixelRatio||1,1.75);c.width=c.clientWidth*r;c.height=c.clientHeight*r;gl.viewport(0,0,c.width,c.height)},
   has:k=>!!T[set+k],put(k,i){gl.activeTexture(gl.TEXTURE7);T[set+k]??=tex(i)},
   draw(a,b,m,time){const s=set==='wide'?16/9:9/16,r=c.width/c.height,fy=set==='tall'?.55:.6;let fx=1,fh=1;if(r>s)fh=s/r;else fx=r/s;
    gl.activeTexture(gl.TEXTURE2);gl.bindTexture(gl.TEXTURE_2D,mask[set]??=mk());gl.activeTexture(gl.TEXTURE0);gl.bindTexture(gl.TEXTURE_2D,T[set+a]);gl.activeTexture(gl.TEXTURE1);gl.bindTexture(gl.TEXTURE_2D,T[set+b]);
    gl.uniform4f(U('f'),fx,fh,(1-fx)*(set==='wide'?.42:.5),(1-fh)*fy);gl.uniform1f(U('m'),m);gl.uniform1f(U('z'),set==='wide'?.6:.36);gl.uniform1f(U('g'),set==='wide'?1:.55);gl.uniform1f(U('t'),time);gl.drawArrays(gl.TRIANGLES,0,3)}}
}
try{if(!location.search.includes('no3d'))GL=initGL()}catch{GL=null}
const need=async()=>{const[i]=span(want);for(const j of[i,i+1])load(KEYS[j][0]).then(im=>{GL?.put(KEYS[j][0],im)}).catch(()=>{})};
let last=0;
function frame(now){
  requestAnimationFrame(frame);if(!visible||document.hidden)return;
  const moving=Math.abs(want-hour)>.002;if(!moving&&(calm||!GL)&&hero.dataset.done)return;if(!moving&&now-last<30)return;last=now;
  hour+=calm?want-hour:(want-hour)*.12;if(Math.abs(want-hour)<.004)hour=want;place();
  const[i,t]=span(hour),a=KEYS[i][0],b=KEYS[i+1][0];
  if(GL){if(GL.has(a)&&GL.has(b)){GL.draw(a,b,t,calm?0:now/1000);hero.classList.add('live');hero.dataset.done=moving?'':1}else need()}
  else Promise.all([load(a),load(b)]).then(([x,y])=>{if(still.getAttribute('src')!==x.getAttribute('src')){$('picture source')?.remove();still.src=x.src}if(still2.src!==y.src)still2.src=y.src;still2.style.opacity=t;hero.dataset.done=moving?'':1}).catch(()=>{});
}
const setHour=h=>{want=Math.min(20,Math.max(6,h));hero.dataset.done='';range.value=want;range.setAttribute('aria-valuetext',fmt(want));need()};
let drag=false,touched=false;const at=e=>{const r=sky.getBoundingClientRect(),x=(e.clientX-r.left)/r.width;const m=r.width<861?.14:.06;setHour(6+14*(1-m-x)/(1-2*m))};
sky.addEventListener('pointerdown',e=>{drag=touched=true;sky.classList.add('drag');sky.setPointerCapture(e.pointerId);at(e);preload()});sky.addEventListener('pointermove',e=>drag&&at(e));for(const n of['pointerup','pointercancel'])sky.addEventListener(n,()=>{drag=false;sky.classList.remove('drag')});
range.addEventListener('input',()=>{touched=true;setHour(+range.value)});
let pre=false;const preload=()=>{if(pre)return;pre=true;KEYS.forEach(([k])=>load(k).then(i=>GL?.put(k,i)).catch(()=>{}))};
const resize=()=>{const s=innerWidth/innerHeight<.8?'tall':'wide';set=s;GL?.size();arc();hero.dataset.done='';need();if(pre){pre=false;preload()}};addEventListener('resize',resize);
new IntersectionObserver(e=>visible=e[0].isIntersecting).observe(hero);
resize();setHour(17.5);requestAnimationFrame(frame);addEventListener('load',()=>setTimeout(preload,600));
/* one opening moment: the sun sets and the lights come on */
if(!calm&&!location.hash)Promise.all(['1730','1815'].map(load)).then(()=>setTimeout(()=>{let s=0;const go=()=>{if(touched)return;s+=.012;setHour(17.5+.75*Math.min(1,s));if(s<1)requestAnimationFrame(go)};go()},1300)).catch(()=>{});
window.lab={hour:h=>{touched=true;setHour(h);hour=want;hero.dataset.done=''}};

/* ---------- properties ---------- */
const F={deal:'',kind:'',max:0,saved:false};const saved=new Set(store.get('roshandan-saved',[]));
const caps={buy:[2e7,5e7,1e8],rent:[1e5,2e5]};const maxSel=$('#find [name=max]');const fillMax=()=>{maxSel.innerHTML='<option value="0">Any</option>'+caps[$('#find [name=deal]').value].map(v=>`<option value="${v}">Up to ${rs(v).replace('Rs ','')}</option>`).join('')};fillMax();$('#find [name=deal]').onchange=fillMax;
$('#find').onsubmit=e=>{e.preventDefault();const d=new FormData(e.target);F.deal=d.get('deal');F.kind=d.get('kind');F.max=+d.get('max');F.saved=false;draw();$('#homes').scrollIntoView()};
$('[data-deal]').onclick=()=>{Object.assign(F,{deal:'rent',kind:'',max:0,saved:false});draw()};
const CH=[['All',{}],['To buy',{deal:'buy'}],['To rent',{deal:'rent'}],['Houses',{kind:'house'}],['Plots',{kind:'plot'}],['Saved',{saved:true}]];
const imgp=n=>`img/${n}.webp`;
function draw(){
  $('#chips').innerHTML=CH.map(([n,f],i)=>{const on=(f.deal||'')===F.deal&&(f.kind||'')===F.kind&&!!f.saved===F.saved&&!F.max;return`<button type="button" data-i="${i}" aria-pressed="${on}">${n}</button>`}).join('');
  const L=HOMES.filter(h=>(!F.deal||h.deal===F.deal)&&(!F.kind||h.kind===F.kind)&&(!F.max||h.price<=F.max)&&(!F.saved||saved.has(h.id)));
  $('#count').textContent=`${L.length} ${L.length===1?'property':'properties'}${F.max?' up to '+rs(F.max):''}. Sample listings.`;
  const full=L.length===HOMES.length,span=L.length%3===1&&!full?L.length-1:-1;
  $('#grid').innerHTML=L.map((h,i)=>`<article class="home ${full&&(i===0||i===3||i===4)||L.length===2?(L.length===2?(i?'h':'w'):'w'):''}${L.length===1?' w':''}"><div class="pic"><img src="${imgp(h.img)}" alt="${esc(h.name)}" loading="lazy" width="1200" height="800"></div><button class="save" aria-pressed="${saved.has(h.id)}" data-s="${h.id}" aria-label="Save ${esc(h.name)}"><svg viewBox="0 0 24 24"><path d="M12 20s-7.5-4.6-7.5-10.2A4.2 4.2 0 0 1 12 7.2a4.2 4.2 0 0 1 7.5 2.6C19.500 15.400 12 20 12 20z"/></svg></button><div class="meta"><h3><button class="open" data-o="${h.id}">${esc(h.name)}</button></h3><span class="price">${priceOf(h)}</span><p>${esc(h.area)}</p><p class="f">${h.facts.map(esc).join(', ')}</p></div></article>`).join('')||`<div class="none"><h3>${F.saved?'You have not saved a property yet':'Nothing here in that budget'}</h3><p>${F.saved?'Tap the heart on a photo to keep it here.':'Tell us what you need and we will look for it.'}</p><a class="btn" href="#visit">Send your requirement</a></div>`;
}
$('#chips').onclick=e=>{const b=e.target.closest('button');if(!b)return;Object.assign(F,{deal:'',kind:'',max:0,saved:false},CH[b.dataset.i][1]);draw();$(`#chips [data-i="${b.dataset.i}"]`).focus()};
$('#grid').onclick=e=>{const s=e.target.closest('[data-s]'),o=e.target.closest('[data-o]');if(s){const id=s.dataset.s;saved.has(id)?saved.delete(id):saved.add(id);store.set('roshandan-saved',[...saved]);s.setAttribute('aria-pressed',saved.has(id));if(F.saved)draw()}else if(o)detail(o.dataset.o)};
draw();
const dlg=$('#dlg');function detail(id){const h=HOMES.find(x=>x.id===id);
  dlg.innerHTML=`<div class="dt"><button class="x" aria-label="Close">×</button><img src="${imgp(h.img)}" alt="${esc(h.name)}"><div class="in"><div class="q"><h2>${esc(h.name)}</h2><p style="margin-top:12px;color:var(--soft)">${esc(h.area)}</p><p>${esc(h.text)}</p><ul>${h.more.map(m=>`<li>${esc(m)}</li>`).join('')}</ul></div><div class="box"><span class="price">${priceOf(h)}</span><p>${h.facts.map(esc).join(', ')}</p><a class="btn" href="#visit" data-v="${h.id}">Book a visit</a>${h.deal==='buy'?`<a class="btn" href="#plan" data-p="${h.id}">See instalments</a>`:''}<a class="btn" target="_blank" rel="noopener" href="${wa(`Assalam o Alaikum ${NAME}. I am interested in: ${h.name}, ${priceOf(h)}. Is it still available?`)}">Ask on WhatsApp</a></div></div></div>`;dlg.showModal();dlg.scrollTop=0}
dlg.onclick=e=>{if(e.target===dlg||e.target.closest('.x'))return dlg.close();const v=e.target.closest('[data-v]'),p=e.target.closest('[data-p]');if(v){$('#book [name=home]').value=v.dataset.v;dlg.close()}if(p){P.price=HOMES.find(h=>h.id===p.dataset.p).price;calc();dlg.close()}};

$('#reel').innerHTML=REEL.map(r=>`<figure><img src="${imgp(r.img)}" alt="${esc(r.title)}" loading="lazy" width="1500" height="1000"><figcaption><b>${esc(r.title)}</b><span>${esc(r.text)}</span></figcaption></figure>`).join('');

/* ---------- instalments ---------- */
const P={price:18500000,adv:25,mon:36,poss:15};
const SL=[['price','Property price',2500000,150000000,500000,rs],['adv','Advance',10,60,5,v=>`${v}%, ${rs(P.price*v/100)}`],['mon','Months to pay',6,60,6,v=>`${v} months`],['poss','Paid at possession',0,30,5,v=>`${v}%, ${rs(P.price*v/100)}`]];
$('#calc').innerHTML=SL.map(([k,n,a,b,s])=>`<label class="sl" style="display:block"><div><span>${n}</span><output data-k="${k}"></output></div><input class="r" type="range" name="${k}" min="${a}" max="${b}" step="${s}"></label>`).join('');
function calc(){for(const[k,,a,b,,f]of SL){const i=$(`#calc [name=${k}]`);i.value=P[k];i.style.setProperty('--p',(P[k]-a)/(b-a)*100+'%');$(`[data-k=${k}]`).textContent=f(P[k])}
  const adv=P.price*P.adv/100,pos=P.price*P.poss/100,rest=P.price-adv-pos,m=rest/P.mon,n=Math.min(P.mon,24),mx=Math.max(adv,pos,m);const bar=v=>Math.max(4,Math.pow(v/mx,.6)*100);
  $('#bill').innerHTML=`<p>Each month</p><p class="m">${rs(Math.round(m/500)*500)}</p><div class="bar" aria-hidden="true"><i class="a" style="flex:3;height:${bar(adv)}%"></i>${`<i style="flex:1;height:${bar(m)}%"></i>`.repeat(n)}${pos?`<i class="z" style="flex:3;height:${bar(pos)}%"></i>`:''}</div><dl><dt>Advance on booking</dt><dd>${rs(adv)}</dd><dt>${P.mon} monthly instalments</dt><dd>${rs(rest)}</dd><dt>At possession</dt><dd>${rs(pos)}</dd><dt>Total</dt><dd>${rs(P.price)}</dd></dl><a class="btn" target="_blank" rel="noopener" href="${wa(`Assalam o Alaikum ${NAME}. I want a property around ${rs(P.price)} on instalments: advance ${rs(adv)}, ${P.mon} months at about ${rs(Math.round(m/500)*500)}, and ${rs(pos)} at possession. What do you have?`)}">Ask for this plan</a>`}
$('#calc').oninput=e=>{P[e.target.name]=+e.target.value;calc()};calc();

/* ---------- paper check ---------- */
let pk=Object.keys(PAPERS)[0];const ticks={};
function papers(){$('#pk').innerHTML=Object.keys(PAPERS).map(k=>`<button type="button" aria-pressed="${k===pk}">${esc(k)}</button>`).join('');ticks[pk]??=new Set;$('#plist').innerHTML=PAPERS[pk].map((p,i)=>`<li><label><input type="checkbox" value="${i}" ${ticks[pk].has(i)?'checked':''}><span>${esc(p)}</span></label></li>`).join('');pc()}
function pc(){const L=PAPERS[pk],n=ticks[pk].size;$('#pcount').textContent=n===L.length?'All seen. Now confirm at the office.':`${n} of ${L.length} seen`;const left=L.filter((_,i)=>!ticks[pk].has(i));$('#psend').href=wa(`Assalam o Alaikum ${NAME}. I am buying: ${pk}.\n`+(left.length?`Please help me check these papers:\n${left.map(x=>'- '+x).join('\n')}`:'I have seen all the papers. Please confirm them with me.'))}
$('#pk').onclick=e=>{const b=e.target.closest('button');if(b){const i=[...$('#pk').children].indexOf(b);pk=b.textContent;papers();$('#pk').children[i].focus()}};$('#plist').onchange=e=>{const i=+e.target.value;e.target.checked?ticks[pk].add(i):ticks[pk].delete(i);pc()};papers();

/* ---------- advert maker ---------- */
const AD={kind:'house',size:'10 marla',area:'your area',price:'4.25 crore',fmt:0};const KI={house:['House','ten'],flat:['Flat','tower'],plot:['Plot','plot'],shop:['Shop','plaza']},FM=['Facebook','Story','WhatsApp'];
$('#adf').innerHTML=`<div class="fg"><label>What are you selling?<select name="kind">${Object.entries(KI).map(([k,v])=>`<option value="${k}">${v[0]}</option>`).join('')}</select></label><label>Size<input name="size" maxlength="20" value="10 marla"></label><label>Area<input name="area" maxlength="40" placeholder="Block, society, city"></label><label>Price you want<input name="price" maxlength="24" value="4.25 crore"></label></div><button class="btn">Ask us to sell it</button>`;
function ad(){$('#adk').innerHTML=FM.map((f,i)=>`<button type="button" aria-pressed="${i===AD.fmt}">${f}</button>`).join('');const[k,im]=KI[AD.kind],t=`${AD.size||'Your'} ${k.toLowerCase()} for sale`,T=esc(t[0].toUpperCase()+t.slice(1)),ar=esc(AD.area||'your area'),pr=esc(AD.price||'Price on call'),n=esc(NAME),pic=`<img src="${imgp(im)}" alt="">`,top=s=>`<div class="t"><i>${esc(NAME[0])}</i><div><b>${n}</b><br>${s}</div></div>`;
 $('#ad').innerHTML=[`<div class="adc">${top('Sponsored')}<p class="c">${T} in ${ar}. Demand ${pr}. Visit any day with ${n}, papers ready to check.</p>${pic}<div class="b">${T}, ${pr}<span>Send message</span></div></div>`,`<div class="adc story">${pic}${top('Sponsored')}<div class="s"><strong>${T}</strong><span>${ar}<br>Demand ${pr}</span><em>Send message</em></div></div>`,`<div class="adc wa"><div class="m">${pic}<p><b>${T}</b>\n${ar}\nDemand: ${pr}\n\nReply VISIT to choose a time. ${n}</p></div></div>`][AD.fmt]}
$('#adf').oninput=e=>{AD[e.target.name]=e.target.value;ad()};$('#adk').onclick=e=>{const b=e.target.closest('button');if(b){AD.fmt=[...$('#adk').children].indexOf(b);ad();$('#adk').children[AD.fmt].focus()}};
$('#adf').onsubmit=e=>{e.preventDefault();const t=`${AD.size} ${KI[AD.kind][0].toLowerCase()} in ${AD.area}, asking ${AD.price}`;addLead({name:'Seller from website',phone:'',want:'Selling: '+t,budget:0});open(wa(`Assalam o Alaikum ${NAME}. I want to sell: ${t}. Please call me.`),'_blank','noopener')};ad();

/* ---------- visit ---------- */
const days=[...Array(6)].map((_,i)=>{const d=new Date;d.setDate(d.getDate()+i+1);return d.toLocaleDateString('en-GB',{weekday:'short',day:'numeric',month:'short'})});const V={day:0,hour:3};
$('#bookf').innerHTML=`<fieldset><legend>Time</legend><div class="chips" data-g="hour">${HOURS.map(h=>`<button type="button">${h[1]}</button>`).join('')}</div></fieldset><fieldset><legend>Day</legend><div class="chips" data-g="day">${days.map(d=>`<button type="button">${d}</button>`).join('')}</div></fieldset><div class="fg"><label class="full">Property<select name="home">${HOMES.map(h=>`<option value="${h.id}">${esc(h.name)}</option>`).join('')}<option value="">Something else</option></select></label><label>Your name<input name="name" required maxlength="50" autocomplete="name"></label><label>Phone<input name="phone" type="tel" required maxlength="20" autocomplete="tel" inputmode="tel" placeholder="03xx xxxxxxx"></label></div><button class="btn">Book on WhatsApp</button><p class="ok" id="ok" hidden></p>`;
const vbg=$('#vbg');function vis(){$$('#bookf [data-g]').forEach(g=>[...g.children].forEach((b,i)=>b.setAttribute('aria-pressed',i===V[g.dataset.g])));const s=`img/${innerWidth<861?'tall':'wide'}-${HOURS[V.hour][0]}.webp`;if(!vbg.src)vbg.src=s;else if(!vbg.src.endsWith(s)){const n=new Image;vbg.classList.add('sw');n.onload=()=>{vbg.src=s;vbg.classList.remove('sw')};n.onerror=()=>vbg.classList.remove('sw');n.src=s}}
$('#bookf').onclick=e=>{const b=e.target.closest('[data-g] button');if(b){const g=b.parentElement;V[g.dataset.g]=[...g.children].indexOf(b);vis()}};vis();
$('#book').onsubmit=e=>{e.preventDefault();const d=new FormData(e.target),h=HOMES.find(x=>x.id===d.get('home')),w=h?h.name:'something else',when=`${days[V.day]}, ${HOURS[V.hour][1]}`;
 addLead({name:d.get('name'),phone:d.get('phone'),want:w,budget:h?h.price:0,rent:h?.deal==='rent',note:`Wants to visit on ${when}`});
 $('#ok').hidden=false;$('#ok').textContent=`WhatsApp is opening with your request for ${when}. Press send to book.`;
 open(wa(`Assalam o Alaikum ${NAME}. I would like to visit: ${w}${h?' ('+priceOf(h)+')':''}\nDay: ${when}\nName: ${d.get('name')}\nPhone: ${d.get('phone')}`),'_blank','noopener')};
document.documentElement.classList.add('ready');
})();
