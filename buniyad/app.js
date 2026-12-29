(()=>{
const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)],root=document.documentElement;
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c])),clamp=(v,a=0,b=1)=>Math.min(b,Math.max(a,v)),ss=(a,b,v)=>{const t=clamp((v-a)/(b-a));return t*t*(3-2*t)};
const q=new URLSearchParams(location.search),who=q.get('for'),NAME=(who||SITE.name).trim().slice(0,40),calm=matchMedia('(prefers-reduced-motion:reduce)').matches;
$$('[data-brand]').forEach(e=>e.textContent=NAME);document.title=NAME+', from empty land to open doors';$('#note').textContent=SITE.note;
const big=$('.big'),fit=()=>{big.style.setProperty('--fs','100px');big.style.setProperty('--fs',100*big.parentElement.clientWidth/big.offsetWidth*.99+'px')};document.fonts?.ready.then(fit);
const wa=t=>`https://wa.me/${SITE.whatsapp}?text=${encodeURIComponent(t)}`,rs=n=>{const f=(x,u)=>`Rs ${+x.toFixed(x<10?2:1)} ${u}`;return n>=1e7?f(n/1e7,'crore'):n>=1e5?f(n/1e5,'lakh'):'Rs '+Math.round(n).toLocaleString('en-US')},range=(a,b)=>{const u=b>=1e7?[1e7,'crore']:[1e5,'lakh'],f=n=>+(n/u[0]).toFixed(u[0]===1e7?2:1);return`Rs ${f(a)} to ${f(b)} ${u[1]}`};
const nav=$('#nav'),bg=$('.burger');bg.onclick=()=>bg.setAttribute('aria-expanded',nav.classList.toggle('open'));$('#menu').onclick=()=>{nav.classList.remove('open');bg.setAttribute('aria-expanded',false)};

/* ---------- the film ---------- */
const film=$('#film'),cv=$('#cv'),cx=cv.getContext('2d',{alpha:false}),im=[],src=i=>`film/${String(i).padStart(3,'0')}.webp`;let W=0,H=0,p=0,want=0,dirty=true;
$('#caps').innerHTML=STAGES.slice(1).map(s=>`<div class="cap"><h2>${esc(s.title)}</h2><p>${esc(s.text)}</p></div>`).join('');
$('#rail').innerHTML=STAGES.map((s,i)=>`<li><button type="button" data-i="${i}"><i></i>${esc(s.name)}</button></li>`).join('');
const caps=$$('.cap'),rail=$$('#rail button'),op=$('#open'),end=i=>STAGES[i+1]?.at??1,near=i=>{for(let d=0;d<FRAMES;d++){if(im[i-d])return i-d;if(im[i+d])return i+d}return-1};
function paint(i,a){const m=im[i],s=Math.max(W/m.width,H/m.height),w=m.width*s,h=m.height*s;cx.globalAlpha=a;cx.drawImage(m,(W-w)/2,(H-h)/2,w,h)}
const hero=o=>{op.style.opacity=o;op.style.pointerEvents=o>.02?'':'none';op.lastElementChild.style.visibility=o>.02?'':'hidden'};
function show(e,o){e.style.opacity=o;e.style.visibility=o>.02?'visible':'hidden'}
function draw(){
  const f=p*(FRAMES-1),a=Math.floor(f),t=ss(.28,.72,f-a),i=im[a]?a:near(a);if(i>=0){paint(i,1);if(i===a&&im[a+1]&&t>.01)paint(a+1,t);cx.globalAlpha=1}
  hero(1-ss(.035,.07,p));caps.forEach((c,k)=>{const s=STAGES[k+1].at,e=end(k+1),last=k===caps.length-1;show(c,Math.min(ss(s,s+.025,p),last?1:1-ss(e-.025,e,p)))});
  let c=0;STAGES.forEach((s,i)=>{if(p>=s.at)c=i;rail[i].style.setProperty('--f',clamp((p-s.at)/(end(i)-s.at)))});rail.forEach((b,i)=>i===c?b.setAttribute('aria-current','step'):b.removeAttribute('aria-current'))}
function measure(){const P=$('.pin');W=P.clientWidth;H=P.clientHeight;const r=Math.min(devicePixelRatio||1,1.5);cv.width=W*r;cv.height=H*r;cx.setTransform(r,0,0,r,0,0);cx.imageSmoothingQuality='high';dirty=true;fit();onScroll()}
const onScroll=()=>{const T=film.offsetHeight-H;want=calm?0:clamp((scrollY-film.offsetTop)/T);nav.classList.toggle('on',scrollY>film.offsetTop+T+H*.8)};addEventListener('scroll',onScroll,{passive:true});
$('#rail').onclick=e=>{const b=e.target.closest('button');if(!b)return;const i=+b.dataset.i,s=STAGES[i].at,v=i?s+(end(i)-s)*.45:0;if(calm){p=want=v;im[Math.round(v*(FRAMES-1))]?draw():0;dirty=true;held=v}else scrollTo({top:film.offsetTop+(film.offsetHeight-H)*v,behavior:'smooth'})};let held=null,idle=0;const snap=()=>{if(!calm)want=Math.round(want*(FRAMES-1))/(FRAMES-1)};addEventListener('scroll',()=>{clearTimeout(idle);idle=setTimeout(snap,140)},{passive:true});
function loop(){requestAnimationFrame(loop);if(held!==null)want=held;if(scrollY>film.offsetTop+film.offsetHeight)return;if(Math.abs(want-p)>.0003){p+=(want-p)*(root.dataset.lab?1:.14);dirty=true}else p=want;if(dirty&&im.some(Boolean)){dirty=false;draw()}}
/* a few frames first, then the ones between, so the film works at once and gets smoother */
const get=i=>new Promise(r=>{const m=new Image;m.onload=()=>{im[i]=m;dirty=true;r()};m.onerror=r;m.src=src(i)});
(async()=>{const seen=new Set,save=navigator.connection?.saveData;for(const st of save?[8,4]:[8,4,2,1]){const L=[];for(let i=0;i<FRAMES;i+=st)if(!seen.has(i)){seen.add(i);L.push(i)}for(let k=0;k<L.length;k+=6)await Promise.all(L.slice(k,k+6).map(get));if(st===4)root.classList.add('ready')}root.classList.add('all')})();
if(calm)film.style.height='100svh';

/* ---------- cost ---------- */
const C={type:'house',marla:10,floors:2,level:'standard'};const seg=(k,L,v)=>`<div class="seg${v?' v':''}">${L.map(([a,t,s])=>`<label><input type="radio" name="${k}" value="${a}" ${String(C[k])===String(a)?'checked':''}><span>${t}${s?`<small>${s}</small>`:''}</span></label>`).join('')}</div>`;
const plotName=m=>m<20?m+' marla':m/20+' kanal';
$('#calc').innerHTML=`<fieldset><legend>What are you building?</legend>${seg('type',Object.entries(RATES).map(([k,r])=>[k,r.name]))}</fieldset><fieldset><legend>Plot size</legend>${seg('marla',PLOTS.map(([m])=>[m,plotName(m)]))}</fieldset><fieldset><legend>Floors</legend>${seg('floors',[[1,'One'],[2,'Two'],[3,'Three'],[4,'Four']])}</fieldset><fieldset><legend>How far should we take it?</legend>${seg('level',Object.entries(LEVELS).map(([k,[a,b]])=>[k,a,b]),1)}</fieldset>`;
function cost(){const area=Math.round(C.marla*SQFT*PLOTS.find(x=>x[0]===+C.marla)[1]*C.floors/50)*50,R=RATES[C.type],[l,h]=R[C.level],mo=Math.max(4,Math.round((3+area/900)*R.pace*(C.level==='grey'?.6:C.level==='premium'?1.2:1))),S=STAGES.slice(1).filter(s=>C.level!=='grey'||s.name!=='Finishing'),sum=S.reduce((a,s)=>a+s.pay,0),mx=Math.max(...S.map(s=>s.pay)),mid=(l+h)/2*area;
 $('#out').innerHTML=`<p>About ${area.toLocaleString('en-US')} covered square feet</p><p class="n">${range(l*area,h*area)}</p><p>Around ${mo} months. Sample rates of Rs ${l.toLocaleString('en-US')} to ${h.toLocaleString('en-US')} a square foot.</p><ol>${S.map(s=>`<li><span>${s.name}</span><i style="transform:scaleX(${s.pay/mx})"></i><b>${rs(mid*s.pay/sum)}</b></li>`).join('')}</ol><p style="margin-bottom:22px">You pay for each stage when it is finished, not before.</p><a class="btn" target="_blank" rel="noopener" href="${wa(`Assalam o Alaikum ${NAME}. I want to build: ${R.name}, ${plotName(+C.marla)}, ${C.floors} floor${C.floors>1?'s':''}, ${LEVELS[C.level][0].toLowerCase()}. Your website says ${range(l*area,h*area)}. Can you visit the plot and give a written quote?`)}">Ask for a written quote</a>`}
$('#calc').onchange=e=>{C[e.target.name]=isNaN(e.target.value)?e.target.value:+e.target.value;cost()};cost();

/* ---------- compare ---------- */
$('#cr').oninput=e=>$('#cmp').style.setProperty('--x',e.target.value+'%');

/* ---------- weekly report ---------- */
let wk=2;function week(){$('#wk').innerHTML=REPORTS.map((r,i)=>`<button type="button" aria-pressed="${i===wk}">Week ${r[0]}</button>`).join('');const[w,f,d,did,next]=REPORTS[wk];$('#rep').innerHTML=`<img src="${src(f)}" alt="Site photo from week ${w}" width="1152" height="648" loading="lazy"><div class="hd"><h3>Week ${w}</h3><p>${d}% done</p></div><div class="pb"><i style="transform:scaleX(${d/100})"></i></div><dl><dt>Done</dt><dd>${esc(did)}</dd><dt>Next</dt><dd>${esc(next)}</dd></dl>`}
$('#wk').onclick=e=>{const b=e.target.closest('button');if(b){wk=[...b.parentNode.children].indexOf(b);week();$('#wk').children[wk].focus()}};week();

/* ---------- questions ---------- */
const Q=['Is the rate per covered square foot, and what does it leave out?','Which cement, steel and brick will you use, by name?','Who is the engineer, and how often will they be on site?','What happens to the price if material rates go up?','What do you pay me if you finish late?','What will you repair free after handover, and for how long?'],tick=new Set;
$('#ql').innerHTML=Q.map((t,i)=>`<li><label><input type="checkbox" value="${i}"><span>${t}</span></label></li>`).join('');function qs(){const L=Q.filter((_,i)=>!tick.has(i));$('#qc').textContent=L.length?`${tick.size} of ${Q.length} in writing`:'All in writing. You are ready to sign.';$('#qs').href=wa(`Assalam o Alaikum ${NAME}. `+(L.length?`Please answer these in writing:\n${L.map(x=>'- '+x).join('\n')}`:'I have all my answers in writing. Let us meet.'))}
$('#ql').onchange=e=>{const i=+e.target.value;e.target.checked?tick.add(i):tick.delete(i);qs()};qs();

/* ---------- send the plot ---------- */
$('#go').innerHTML=`<h2>Send us your plot</h2><p>We visit, measure and give you a written price for every stage.</p><label>Your name<input name="name" required maxlength="50" autocomplete="name"></label><label>Phone<input name="phone" type="tel" required maxlength="20" autocomplete="tel" inputmode="tel" placeholder="03xx xxxxxxx"></label><label>Plot size<select name="size">${PLOTS.map(([m])=>`<option${m===10?' selected':''}>${plotName(m)}</option>`).join('')}</select></label><label>Where is it?<input name="where" required maxlength="60" placeholder="Block, society, city"></label><button class="btn">Send on WhatsApp</button><p class="ok" role="status" hidden></p>`;
$('#go').onsubmit=e=>{e.preventDefault();const d=new FormData(e.target),o=$('.ok');o.hidden=false;o.textContent='WhatsApp is opening with your plot details. Press send, then add a photo of the plot.';open(wa(`Assalam o Alaikum ${NAME}. Please visit my plot.\nName: ${d.get('name')}\nPhone: ${d.get('phone')}\nPlot: ${d.get('size')}, ${d.get('where')}`),'_blank','noopener')};

measure();let rw=innerWidth;addEventListener('resize',()=>{if(innerWidth!==rw||innerWidth>860){rw=innerWidth;measure()}});loop();
window.lab={go(v){root.dataset.lab=1;scrollTo(0,film.offsetTop+(film.offsetHeight-H)*v);onScroll();dirty=true}};
})();
