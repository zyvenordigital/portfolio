import {CLINIC as C,PRICES,BRACES,rs,toothName,hour,load,save,day,clinicName} from './data.js';
const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)],cl=(x,a=0,b=1)=>Math.min(b,Math.max(a,x)),esc=s=>String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const calm=matchMedia('(prefers-reduced-motion:reduce)').matches,phone=()=>innerWidth<=820,name=clinicName();
const wa=t=>`https://wa.me/${C.whatsapp}?text=${encodeURIComponent(t)}`;
if(name!==C.name){$$('[data-name]').forEach(e=>e.textContent=name);$('[data-urdu]').remove();document.title=name+', dental clinic';$('.big').style.fontSize=`clamp(44px,${Math.min(37,180/name.length)}vw,720px)`}
$('#wa').href=wa(`Assalam o alaikum, I have a question for ${name}.`);
/* ---------- colours of the stage ---------- */
const hex=h=>[1,3,5].map(i=>parseInt(h.slice(i,i+2),16)),blend=(a,b,t)=>{a=hex(a);b=hex(b);return`rgb(${a.map((v,i)=>Math.round(v+(b[i]-v)*t))})`},CHAI='#d5aa63',SUN='#ffcf33',SKY='#a9d5ec',MAROON='#4d101b';
let J=null,at=0,tooth=0,side='',clean=0,yaw=0,pitch=0,finished=false;
const bg=()=>{const c=at===0?blend(CHAI,SUN,cl(clean*1.1)):at===1?SKY:MAROON;$('#stage').style.setProperty('--bg',c);document.documentElement.style.setProperty('--fg',at===2?'var(--cream)':'var(--ink)')};
/* ---------- where the model sits for each part ---------- */
function pose(){if(!J)return;const s=J.st,m=phone(),tb=m&&innerWidth>600;yaw=at===2?yaw:0;
 const w=m?Math.max(1,innerWidth/innerHeight*1.5):Math.max(1,1.9*innerHeight/innerWidth);s.stain=at?0:1;s.lift=at===2?.95:0;s.fy=s.aU=s.aL=0;
 if(at===0)Object.assign(s,{crooked:0,kind:'none',open:.27,ry:m?0:-.16,rx:.07,dist:(m?1:.98)*w,x:m?0:.2,y:m?.045:-.02,sel:0,act:'',p:0});
 if(at===1)Object.assign(s,{crooked:1-bm,kind:bk,open:.10,ry:m?0:-.12,rx:.04,dist:(m?1.08:.92)*w,x:m?0:.21,y:m?-.17:0,sel:0,act:'',p:0});
 if(at===2){const u=tooth?tooth<30:side==='up',near=tooth||side,l=tooth?(tooth/10|0)===1||(tooth/10|0)===4:0,i=tooth?tooth%10:0;Object.assign(s,{crooked:0,kind:'none',open:1.55,ry:(tooth&&i>3?(l?.3:-.3):0)+yaw,rx:pitch,fy:near?(u?27:-27):0,dist:(near?(m?1.22:1.06):(m?1.78:1.58))*w,x:m?(tb?.2:0):.21,y:near?(m?-.10:0):(m?-.055:.025),aU:near&&!u?1:0,aL:near&&u?1:0,sel:tooth,act:feel==='gone'?'implant':'',p:feel==='gone'?1:0})}}
/* ---------- braces ---------- */
let bk='metal',bm=0;const RING=[['Red','#d63a22'],['Teal','#0f8f95'],['Navy','#1f2f6b'],['Pink','#f06a9b'],['Grey','#a9adb3']];
$('#kinds').innerHTML=Object.entries(BRACES).map(([k,b],i)=>`<label><input type="radio" name="bk" value="${k}"${i?'':' checked'}><span>${b.n.replace(' braces','')}</span></label>`).join('');
$('#rings').innerHTML=RING.map(([n,c],i)=>`<label title="${n}"><input type="radio" name="ring" value="${c}" aria-label="${n}"${i?'':' checked'}><i style="--c:${c}"></i></label>`).join('');
function braces(){const r=$('#months'),b=BRACES[bk];r.max=b.m;const v=Math.min(+r.value,b.m);bm=v/b.m;r.style.setProperty('--v',bm*100+'%');$('#mo').textContent=v?v===b.m?'Month '+v+', done':'Month '+v:'Day one';$('#moN').textContent=`about ${b.m} months`;r.setAttribute('aria-valuetext',v?`Month ${v} of ${b.m}`:'Day one');$('#bP').textContent=rs(b.p);$('#bM').textContent=rs(Math.round(b.p*.7/b.m/100)*100);$('#rings').hidden=bk!=='metal';pose()}
$('#months').oninput=braces;$('#kinds').onchange=e=>{bk=e.target.value;braces()};$('#rings').onchange=e=>J&&J.band(e.target.value);
$('#bAsk').onclick=()=>{want={k:'braces',t:BRACES[bk].n};showWant();$('#book').scrollIntoView()};
/* ---------- which one hurts ---------- */
let feel='';
const P=Object.fromEntries(PRICES.map(p=>[p[0],p])),FEEL={
 cold:['Cold or sweet hurts','Often a small cavity, a worn edge or a gum that has moved back.',['check','filling'],'This week is fine for most people.'],
 bite:['It hurts when I bite','The dentist looks for a crack, a deep cavity or a high filling.',['check','filling','crown'],'Come in the next day or two.'],
 night:['It keeps me awake','Pain that throbs or wakes you can mean the nerve is involved.',['check','rct','crown'],'Ask for a visit today.'],
 broke:['It is broken or chipped','Keep any broken piece in a clean box and bring it with you.',['check','filling','crown'],'Come today if it is sharp or painful.'],
 gone:['It is missing','One way to fill the gap is an implant: a titanium root, then a new tooth on top.',['check','implant'],'No rush, but do not leave the gap for years.'],
 gums:['The gums bleed','Usually plaque under the gum. A cleaning is the first step.',['check','polish'],'Book in the next week or two.']};
$('#pick').innerHTML+=[['Upper right',1],['Upper left',2],['Lower left',3],['Lower right',4]].map(([n,q])=>`<optgroup label="${n}">${[1,2,3,4,5,6,7,8].map(i=>{const no=q*10+i,t=toothName(no).split(', ')[1];return`<option value="${no}">${t[0].toUpperCase()+t.slice(1)}</option>`}).join('')}</optgroup>`).join('');
$('#feel .chips').innerHTML=Object.entries(FEEL).map(([k,f])=>`<label><input type="radio" name="feel" value="${k}"><span>${f[0]}</span></label>`).join('');
function choose(no){tooth=+no||0;yaw=pitch=0;if(feel==='gone'&&J){J.cur.p=0}$('#pick').value=tooth||'';$('#who').textContent=tooth?toothName(tooth):'';$('#feel').hidden=!tooth;if(tooth){side=tooth<30?'up':'low';look()}if(!tooth){feel='';$$('[name=feel]').forEach(r=>r.checked=false)}tell();pose()}
function tell(){const b=$('#say');b.hidden=!(tooth&&feel);if(b.hidden)return;const f=FEEL[feel];b.innerHTML=`<p><b>${f[3]}</b> ${f[1]}</p><dl>${f[2].map(k=>`<div><dt>${P[k][1]}</dt><dd class="num">${rs(P[k][2])}</dd></div>`).join('')}</dl><small>You start with the check-up. The rest is only if the dentist finds you need it.</small><div><button class="btn" id="sGo">Book for this tooth</button></div>`;$('#sGo').onclick=()=>{want={k:'tooth',t:`${toothName(tooth)} (tooth ${tooth}): ${f[0].toLowerCase()}`,tooth};showWant();$('#book').scrollIntoView()}}
$('#pick').onchange=e=>choose(e.target.value);$('#feel').onchange=e=>{if(J)J.cur.p=0;feel=e.target.value;tell();pose()};
$('#fU').onclick=()=>{choose(0);side=side==='up'?'':'up';pose();look()};$('#fL').onclick=()=>{choose(0);side=side==='low'?'':'low';pose();look()};const look=()=>{$('#fU').setAttribute('aria-pressed',side==='up');$('#fL').setAttribute('aria-pressed',side==='low')};
/* ---------- prices ---------- */
const qty={};
$('#list').innerHTML=PRICES.map(([k,n,p,t])=>`<li id="l-${k}"><div><b>${n}</b><small>${t}</small></div><span class="pr num">${rs(p)}</span><div class="step"><button data-k="${k}" data-d="-1" aria-label="Remove ${n}" disabled>−</button><output aria-label="${n} added">0</output><button data-k="${k}" data-d="1" aria-label="Add ${n}">+</button></div></li>`).join('');
$('#list').onclick=e=>{const b=e.target.closest('button');if(!b)return;const k=b.dataset.k;qty[k]=cl((qty[k]||0)+ +b.dataset.d,0,32);const l=$('#l-'+k);l.classList.toggle('on',qty[k]>0);l.querySelector('output').textContent=qty[k];l.querySelector('[data-d="-1"]').disabled=!qty[k];if(!qty[k]&&b.dataset.d==='-1')l.querySelector('[data-d="1"]').focus();
 const L=PRICES.filter(p=>qty[p[0]]),s=L.reduce((a,p)=>a+p[2]*qty[p[0]],0),n=L.reduce((a,p)=>a+qty[p[0]],0);$('#tot').textContent=rs(s);$('#totN').textContent=n?`${n} ${n>1?'treatments':'treatment'}. Pay after each visit, not all at once.`:'Nothing added yet';$('#pBook').disabled=!n};
$('#pBook').onclick=()=>{const L=PRICES.filter(p=>qty[p[0]]);want={k:'list',t:L.map(p=>(qty[p[0]]>1?qty[p[0]]+' x ':'')+p[1]).join(', '),sum:L.reduce((a,p)=>a+p[2]*qty[p[0]],0)};showWant();$('#book').scrollIntoView()};
/* ---------- booking ---------- */
let want=null;const showWant=()=>{$('#want').hidden=!want;if(want)$('#wantT').innerHTML=`<b>For:</b> ${esc(want.t)}${want.sum?`, <span class="num">${rs(want.sum)}</span>`:''}`};
$('#wantX').onclick=()=>{want=null;showWant();$('[name=who]').focus()};
const radios=(id,n,L)=>$(id).innerHTML=L.map(([v,t],i)=>`<label><input type="radio" name="${n}" value="${v}"${i?'':' checked'}><span>${t}</span></label>`).join('');
radios('#whoFor','who',[['Me','Me'],['My child','My child'],['My parent','My parent'],['Someone else','Someone else']]);radios('#dr','dr',[['Any dentist','First available'],['Lady dentist','Lady dentist'],['Gentleman dentist','Gentleman dentist']]);
const now=new Date(),D=[];for(let i=0;D.length<7&&i<14;i++){const d=new Date(now.getFullYear(),now.getMonth(),now.getDate()+i),h=C.open[d.getDay()];if(!h||(i===0&&now.getHours()>=h[1]-1))continue;D.push(d)}
$('#days').innerHTML=D.map((d,i)=>{const n=Math.round((d-new Date(now.getFullYear(),now.getMonth(),now.getDate()))/864e5);return`<label><input type="radio" name="day" value="${day(d)}"${i?'':' checked'}><span><small>${n===0?'Today':n===1?'Tomorrow':d.toLocaleDateString('en-GB',{weekday:'short'})}</small><b>${d.getDate()} ${d.toLocaleDateString('en-GB',{month:'short'})}</b></span></label>`}).join('');
function times(){const v=$('[name=day]:checked').value,d=D.find(x=>day(x)===v),[a,b]=C.open[d.getDay()],td=v===day(now),h0=now.getHours()+now.getMinutes()/60+.5,T=[];for(let h=a;h<b;h++)T.push(h);const keep=$('[name=t]:checked')?.value;$('#times').innerHTML=T.map(h=>`<label><input type="radio" name="t" value="${h}"${td&&h<h0?' disabled':''}${String(h)===keep&&!(td&&h<h0)?' checked':''}><span>${hour(h)}</span></label>`).join('')}
$('#days').onchange=times;times();
const bad=(i,e,m)=>{$(i).setAttribute?.('aria-invalid',m?'true':'false');$(e).textContent=m;return!!m};
$('#f').onsubmit=e=>{e.preventDefault();const t=$('[name=t]:checked'),n=$('#nm').value.trim(),p=$('#ph').value.replace(/\D/g,'').replace(/^(0092|92)/,'0');const b=[[$('[name=t]:not(:disabled)'),(()=>{$('#eT').textContent=t?'':'Choose a time';return!t})()],[$('#nm'),bad('#nm','#eN',n.length<2?'Write your name':'')],[$('#ph'),bad('#ph','#eP',/^03\d{9}$/.test(p)?'':'Write an 11 digit number that starts with 03')]].filter(x=>x[1]);if(b.length){b[0][0].focus();return}
 const d=D.find(x=>day(x)===$('[name=day]:checked').value),who=$('[name=who]:checked').value,dr=$('[name=dr]:checked').value,when=`${d.toLocaleDateString('en-GB',{weekday:'long',day:'numeric',month:'long'})}, ${hour(+t.value)}`;
 const msg=[`Assalam o alaikum ${name}, I would like to book a visit.`,'',`When: ${when}`,`For: ${who}`,`Dentist: ${dr}`,want?`Reason: ${want.t}`:'Reason: Check-up',want?.sum?`List total: ${rs(want.sum)}`:'',`Name: ${n}`,`Mobile: ${p}`].filter((x,i)=>x||i===1).join('\n');
 const V=load();V.push({id:'w'+Date.now(),date:day(d),t:+t.value,name:n,phone:p,who,dr,why:want?want.t:'Check-up',tooth:want?.tooth||0,sum:want?.sum||C.checkup,st:'new',web:1});save(V);$('#done').innerHTML=`WhatsApp is opening for ${esc(when)}. Press send there to finish. <a href="${esc(wa(msg))}" target="_blank" rel="noopener">Open it again</a>`;window.open(wa(msg),'_blank','noopener')};
['nm','ph'].forEach(i=>$('#'+i).oninput=()=>{const e=$(i==='nm'?'#eN':'#eP');if(e.textContent){e.textContent='';$('#'+i).removeAttribute('aria-invalid')}});$('#times').onchange=()=>$('#eT').textContent='';
/* ---------- the polish ---------- */
function meter(){clean=J.clean();if(!finished){const p=Math.round(cl(clean/.86)*100);$('#mT').textContent=p<3?'Years of chai':p<100?`${p}% clean`:'Clean';if(p>=3&&p<100)$('#mS').textContent=p<45?'Keep going, the back ones too':'Nearly there'}
 if(clean>.86&&!finished){finished=true;sweep(1,700)}if(at===0)bg()}
function done(){$('#mT').textContent='That was 40 minutes.';$('#mS').textContent=`A real polish is ${rs(P.polish[2])}`;$('#auto').textContent='Stain it again'}
let sw=null;function sweep(to,ms){const s0=J.teeth.map(t=>t.mesh.geometry.attributes.stain.array.slice()),t0=performance.now();sw=t=>{const k=calm?1:cl((t-t0)/ms);J.teeth.forEach((h,i)=>{const o=to?(h.sd*(h.i+1)+8)/16:0,f=to?cl((k*1.6-o*.6)):k,Z=h.mesh.geometry.attributes.stain.array,A=s0[i];for(let j=0;j<h.n;j++)Z[j]=to?A[j]*(1-f):A[j]+(h.s0[j]-A[j])*f;h.mesh.geometry.attributes.stain.needsUpdate=true});J.poke();clean=to?Math.max(clean,k):Math.min(clean,1-k);bg();if(k>=1){sw=null;J.wash(to?1:0);meter();if(to)done();else{finished=false;$('#mT').textContent='Years of chai';$('#mS').textContent='Rub anywhere on the teeth';$('#auto').textContent='Polish it for me'}}}}
$('#auto').onclick=()=>{if(!J||sw)return;if(finished)sweep(0,500);else{finished=true;sweep(1,1900)}};
/* ---------- start the model ---------- */
const cv=$('#jaw'),br=$('#brush'),secs=['#p1','#p2','#p3'].map($);
function where(){const y=innerHeight*.55;let n=0;secs.forEach((s,i)=>{if(s.getBoundingClientRect().top<y)n=i});if(n!==at){at=n;br.classList.remove('on');pose();bg()}}
addEventListener('scroll',where,{passive:true});
bg();braces();
async function start(){try{const{makeJaw}=await import('./jaw.js');J=await makeJaw(cv,{src:'jaw.bin',shadow:'#5a2400'})}catch(e){console.warn('3D is off:',e.message);document.documentElement.classList.add('flat');$('#p1 .lead').lastChild.textContent='. Know the price first, then book on WhatsApp.';$('#p3 .lead').textContent='Choose the tooth, then tell us how it feels.';$('#meter').hidden=true;$('.ask').querySelectorAll('button').forEach(b=>b.hidden=true);return}
 where();pose();J.frame(1);cv.classList.add('on');cv.addEventListener('webglcontextlost',e=>{e.preventDefault();cv.classList.remove('on')});
 let vis=true;new IntersectionObserver(e=>{vis=e[0].isIntersecting}).observe($('#stage'));
 /* a short demonstration: one tooth is polished by itself */
 let demo=calm||/[?&]still/.test(location.search)?0:1,dt0=0;const stopDemo=()=>{if(demo){demo=0;br.classList.remove('on')}};
 let last=performance.now();const loop=t=>{requestAnimationFrame(loop);const dt=Math.min(.05,(t-last)/1000);last=t;if(!vis||document.hidden)return;if(sw)sw(t);
  if(demo&&at===0){dt0+=dt;const k=(dt0-.7)/1.7;if(k>1)stopDemo();else if(k>0){const a=J.screen(11),b=J.screen(21),bx=cv.getBoundingClientRect(),w=Math.abs(b[0]-a[0]),x=a[0]+Math.sin(k*15)*w*.36,y=a[1]+(k-.5)*w*.9;move(x,y,bx);br.classList.add('on');const h=J.pick(x,y);if(h){J.rub(h.point,4.6);meter()}}}
  J.frame(calm?1:dt)};requestAnimationFrame(loop);
 const move=(x,y,b=cv.getBoundingClientRect())=>br.style.transform=`translate(${x-b.left}px,${y-b.top}px)`;
 let drag=null;const isTooth=h=>h&&h.object.userData.t;
 const rubAt=e=>{const h=J.pick(e.clientX,e.clientY);if(h){J.rub(h.point,phone()?6.4:5.4);meter()}return h};
 cv.addEventListener('pointermove',e=>{if(at===0){stopDemo();const h=J.pick(e.clientX,e.clientY),on=!!h;if(e.pointerType==='mouse'||drag){br.classList.toggle('on',on);move(e.clientX,e.clientY)}if(h&&(e.pointerType==='mouse'||drag)&&!sw){const n=drag?Math.ceil(Math.hypot(e.clientX-drag.x,e.clientY-drag.y)/14):1;for(let i=1;i<n;i++){const q=J.pick(drag.x+(e.clientX-drag.x)*i/n,drag.y+(e.clientY-drag.y)*i/n);if(q)J.rub(q.point,phone()?6.4:5.4)}J.rub(h.point,phone()?6.4:5.4);meter()}cv.style.cursor=on?'none':'';if(drag){drag.x=e.clientX;drag.y=e.clientY}}
  else if(at===2){if(drag){yaw=drag.yaw+(e.clientX-drag.x0)*.006;pitch=cl(drag.pitch+(e.clientY-drag.y0)*.004,-.5,.5);if(Math.hypot(e.clientX-drag.x0,e.clientY-drag.y0)>8)drag.far=1;if(drag.far)pose()}else if(e.pointerType==='mouse')cv.style.cursor=isTooth(J.pick(e.clientX,e.clientY))?'pointer':'grab'}else cv.style.cursor=''});
 cv.addEventListener('pointerdown',e=>{if(at===0){stopDemo();const h=J.pick(e.clientX,e.clientY);if(h){drag={x:e.clientX,y:e.clientY};cv.setPointerCapture(e.pointerId);br.classList.add('on');move(e.clientX,e.clientY);if(!sw)rubAt(e)}}else if(at===2){drag={x0:e.clientX,y0:e.clientY,yaw,pitch,h:J.pick(e.clientX,e.clientY)};if(drag.h)cv.setPointerCapture(e.pointerId)}});
 const up=e=>{if(at===2&&drag&&!drag.far){const t=isTooth(drag.h);if(t)choose(t.no)}drag=null;if(e.pointerType!=='mouse')br.classList.remove('on')};cv.addEventListener('pointerup',up);cv.addEventListener('pointercancel',()=>{drag=null;br.classList.remove('on')});cv.addEventListener('pointerleave',()=>{if(!drag)br.classList.remove('on')});
 /* a finger that starts on the model works the model; anywhere else it scrolls the page */
 cv.addEventListener('touchstart',e=>{if(at===1||e.touches.length>1)return;const t=e.touches[0];if(J.pick(t.clientX,t.clientY))e.preventDefault()},{passive:false});
 let rw=innerWidth,rh=innerHeight;addEventListener('resize',()=>{if(innerWidth===rw&&Math.abs(innerHeight-rh)<130&&phone())return;rw=innerWidth;rh=innerHeight;J.size();pose()});
 window.lab={J,pose,choose,go(n){at=n;pose();bg()}};document.documentElement.classList.add('ready')}
if(document.readyState==='complete')start();else addEventListener('load',start);
