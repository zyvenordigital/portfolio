(()=>{
const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)],root=document.documentElement;
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const q=new URLSearchParams(location.search),who=q.get('for'),NAME=(who||SITE.name).trim().slice(0,40),calm=matchMedia('(prefers-reduced-motion:reduce)').matches;
$$('[data-brand]').forEach(e=>e.textContent=NAME);document.title=NAME+', choose your flat on the building';$('#note').textContent=SITE.note;
const big=$('.big'),fit=()=>{big.style.setProperty('--fs','100px');const pad=innerWidth<861?40:88,cs=getComputedStyle(big),w=big.offsetWidth-parseFloat(cs.paddingLeft);big.style.setProperty('--fs',100*(innerWidth-pad)/w+'px')};document.fonts?.ready.then(fit);
const wa=t=>`https://wa.me/${SITE.whatsapp}?text=${encodeURIComponent(t)}`,clamp=(v,a=0,b=1)=>Math.min(b,Math.max(a,v)),ss=(a,b,v)=>{const t=clamp((v-a)/(b-a));return t*t*(3-2*t)},mix=(a,b,t)=>a+(b-a)*t;
const rs=n=>{const f=(x,u)=>`Rs ${+x.toFixed(2)} ${u}`;return n>=1e7?f(n/1e7,'crore'):n>=1e5?f(n/1e5,'lakh'):'Rs '+Math.round(n).toLocaleString('en-US')};
const ord=n=>n+(n%100>10&&n%100<14?'th':['th','st','nd','rd'][n%10]||'th');
const KEYS=Object.keys(FLATS),sold=new Set(SOLD),price=(f,u)=>Math.round(FLATS[u].sqft*(FLATS[u].rate+STEP*f)/5e4)*5e4;
const S={f:9,u:'C',beds:0,max:0};

/* menu */
const nav=$('#nav'),bg=$('.burger');bg.onclick=()=>bg.setAttribute('aria-expanded',nav.classList.toggle('open'));$('#menu').onclick=()=>{nav.classList.remove('open');bg.setAttribute('aria-expanded',false)};

/* ---------- picture of the building ---------- */
const stage=$('#stage'),cv=$('#gl'),small=innerWidth<861||(navigator.connection?.saveData),dir=small?'img/s-':'img/';
const NAMES=['site','concrete','day','dusk','lines','zmap'];
let G=null,W=0,H=0,p=0,want=0,dirty=true,Z=null;
const zAt=v=>(v-GEO.corner[1])/GEO.corner[0],vAt=z=>GEO.corner[0]*z+GEO.corner[1];
const FS=`precision highp float;varying vec2 v;uniform sampler2D T0,T1,T2,T3,T4,T5,T6;uniform vec4 V;uniform float h1,h2,n,r,pk;uniform vec2 sel;uniform vec4 c0;uniform float c1,px;
void main(){vec2 u=vec2((v.x-V.x)/V.z,((1.-v.y)-V.y)/V.w);vec3 sheet=vec3(.106,.247,.612);
if(u.x<0.||u.x>1.||u.y>1.){gl_FragColor=vec4(sheet,1.);return;}
float up=step(u.y,0.);if(u.y<0.)u.y=min(-u.y,.09);
vec4 m=texture2D(T5,u);float z=m.r*74.,t=smoothstep(.4,.6,m.g)*(1.-up);
vec3 day=texture2D(T2,u).rgb,fin=mix(day,texture2D(T3,u).rgb,n),site=texture2D(T0,u).rgb;float L=texture2D(T4,u).r*(1.-up);
float b1=step(z,h1),b2=step(z,h2);
vec3 tw=mix(mix(site,texture2D(T1,u).rgb,b1),fin,b2);
float real=smoothstep(r-.12,r+.12,u.y);
vec3 col=mix(mix(fin,site,(1.-b2)*0.),tw,t);
float un=t*(1.-b1);
col=mix(col,vec3(1.),un*L*.9);col=mix(col,vec3(1.),t*(1.-smoothstep(0.,.22,abs(z-h1)))*step(.5,h1)*step(h1,70.)*.9);
vec3 dr=sheet+vec3(.78,.82,.9)*L*.8*(1.-.35*step(.5,1.-t));
col=mix(dr,col,real);
if(pk>0.&&t>.5){float f=floor((z-5.4)/3.3);float k=u.x<c0.x?-1.:u.x<c0.y?0.:u.x<c0.z?1.:u.x<c0.w?2.:u.x<c1?3.:-1.;
 if(k>=0.&&f>=0.&&f<18.){float a=texture2D(T6,vec2((k+.5)/4.,(f+.5)/18.)).r;col*=mix(1.,mix(.34,1.12,a),pk);
  if(f==sel.y&&k==sel.x){float e=k<.5?min(u.x-c0.x,c0.y-u.x):k<1.5?min(u.x-c0.y,c0.z-u.x):k<2.5?min(u.x-c0.z,c0.w-u.x):min(u.x-c0.w,c1-u.x);float fz=fract((z-5.4)/3.3);col=mix(col*1.25+vec3(.10,.06,.0),vec3(1.),step(e,px*1.6)*pk);col=mix(col,vec3(1.),(step(fz,.05)+step(.95,fz))*pk);}
 }else col*=mix(1.,.5,pk);}
else if(pk>0.)col*=mix(1.,.8,pk);
gl_FragColor=vec4(col,1.);}`;
function start(){
  const gl=cv.getContext('webgl',{alpha:true,premultipliedAlpha:true,antialias:false});if(!gl||gl.getParameter(gl.MAX_TEXTURE_SIZE)<2400)return null;
  const sh=(t,s)=>{const o=gl.createShader(t);gl.shaderSource(o,s);gl.compileShader(o);if(!gl.getShaderParameter(o,gl.COMPILE_STATUS))throw gl.getShaderInfoLog(o);return o},P=gl.createProgram();
  gl.attachShader(P,sh(gl.VERTEX_SHADER,'attribute vec2 a;varying vec2 v;void main(){v=a*.5+.5;gl_Position=vec4(a,0.,1.);}'));gl.attachShader(P,sh(gl.FRAGMENT_SHADER,FS));gl.linkProgram(P);gl.useProgram(P);
  gl.bindBuffer(gl.ARRAY_BUFFER,gl.createBuffer());gl.bufferData(gl.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),gl.STATIC_DRAW);const l=gl.getAttribLocation(P,'a');gl.enableVertexAttribArray(l);gl.vertexAttribPointer(l,2,gl.FLOAT,false,0,0);
  const U=n=>gl.getUniformLocation(P,n),set=(i,src,near,w,h)=>{gl.activeTexture(gl.TEXTURE0+i);gl.bindTexture(gl.TEXTURE_2D,T[i]);if(w)gl.texImage2D(gl.TEXTURE_2D,0,gl.LUMINANCE,w,h,0,gl.LUMINANCE,gl.UNSIGNED_BYTE,src);else gl.texImage2D(gl.TEXTURE_2D,0,gl.RGB,gl.RGB,gl.UNSIGNED_BYTE,src);for(const[a,b]of[[gl.TEXTURE_WRAP_S,gl.CLAMP_TO_EDGE],[gl.TEXTURE_WRAP_T,gl.CLAMP_TO_EDGE],[gl.TEXTURE_MIN_FILTER,near?gl.NEAREST:gl.LINEAR],[gl.TEXTURE_MAG_FILTER,near?gl.NEAREST:gl.LINEAR]])gl.texParameteri(gl.TEXTURE_2D,a,b);dirty=true};
  gl.pixelStorei(gl.UNPACK_ALIGNMENT,1);gl.pixelStorei(gl.UNPACK_COLORSPACE_CONVERSION_WEBGL,gl.NONE);const T=[];for(let i=0;i<7;i++){T.push(gl.createTexture());set(i,new Uint8Array([0]),1,1,1);gl.uniform1i(U('T'+i),i)}
  const c=GEO.cols;gl.uniform4f(U('c0'),c.D[0],c.C[0],c.A[0],c.B[0]);gl.uniform1f(U('c1'),c.B[1]);const u={};for(const n of['V','h1','h2','n','r','pk','sel','px'])u[n]=U(n);
  cv.addEventListener('webglcontextlost',e=>{e.preventDefault();G=null;flat()});
  return{set,size(){const r=Math.min(devicePixelRatio||1,small?2:1.5);cv.width=W*r;cv.height=H*r;gl.viewport(0,0,cv.width,cv.height)},draw(o){gl.uniform4f(u.V,o.x/W,o.y/H,o.s/1.5/W,o.s/H);gl.uniform1f(u.h1,o.h1);gl.uniform1f(u.h2,o.h2);gl.uniform1f(u.n,o.n);gl.uniform1f(u.r,o.r);gl.uniform1f(u.pk,o.pk);gl.uniform2f(u.sel,ORDER.indexOf(S.u),S.f-1);gl.uniform1f(u.px,1/(o.s/1.5));gl.drawArrays(gl.TRIANGLES,0,3)}}
}
const ORDER=['D','C','A','B'],ready=new Set;
const flat=()=>{root.classList.add('flat');$('#choose').style.top='0'};
/* where the picture sits: x, y and height in pixels, for each part of the scroll */
function look(){const m=W<861,cover=Math.max(W*1.5,H);let K;
  if(m){const s=Math.max(H*1.34,W*1.5),x=s=>W/2-s/1.5*.452,e=H-$('#pick').offsetHeight-58;K=[[0,x(H*.84),H*.24,H*.84],[.10,x(H*.84),H*.24,H*.84],[.24,x(s),H-s,s],[.70,x(s),-.03*s,s],[.86,W/2-e*1.16/3,58-e*.12,e*1.16],[1,W/2-e*1.16/3,58-e*.12,e*1.16]]}
  else{const e=Math.min(H,(W*.495-68)*1.5);K=[[0,W*.27,-cover*.06,cover],[.05,W*.27,-cover*.06,cover],[.24,0,H-cover,cover],[.70,0,-cover*.05,cover],[.86,W*.045,H-e,e],[1,W*.045,H-e,e]]}
  let i=0;while(i<K.length-2&&p>K[i+1][0])i++;const t=ss(K[i][0],K[i+1][0],p),a=K[i],b=K[i+1];
  const rise=clamp((p-.24)/.42);return{x:mix(a[1],b[1],t),y:mix(a[2],b[2],t),s:mix(a[3],b[3],t),h1:rise*76,h2:clamp((p-.30)/.42)*76,n:ss(.72,.84,p),r:mix(1.15,-.15,ss(.09,.25,p)),pk:ss(.86,.92,p)}}
let V=null;const caps=$$('.cap'),op=$('#open'),lev=$('#level'),pick=$('#pick');
const hero=o=>{op.style.opacity=o;op.style.pointerEvents=o>.02?'':'none';op.lastElementChild.style.visibility=o>.02?'':'hidden'};
function show(e,o){e.style.opacity=o;e.style.visibility=o>.02?'visible':'hidden'}
function draw(){V=look();G.draw(V);
  const o=1-ss(.05,.12,p);hero(o);caps.forEach(c=>{const a=+c.dataset.a,b=+c.dataset.b;show(c,Math.min(ss(a,a+.03,p),1-ss(b-.03,b,p)))});show(pick,ss(.88,.93,p));pick.inert=p<.9;
  const f=Math.floor((V.h1-5.4)/3.3)+1,lo=p>.245&&p<.67;show(lev,lo?1:0);if(lo){const y=V.y+vAt(Math.min(V.h1,64.8))*V.s,x=V.x+GEO.cols.A[0]*V.s/1.5;const xr=V.x+GEO.cols.B[1]*V.s/1.5,yr=V.y+(GEO.right[0]*Math.min(V.h1,64.8)+GEO.right[1])*V.s;lev.style.transform=`translate(${Math.min(xr+10,W-150)}px,${yr}px)`;lev.style.width=(W<861?0:40)+'px';lev.firstChild.textContent=f<1?'Ground':f>18?'Roof':'Floor '+f}
}
function measure(){W=$('.pin').clientWidth;H=$('.pin').clientHeight;G?.size();const T=stage.offsetHeight-H;$('#choose').style.top=(G&&!calm?0:0)+'px';ankor=stage.offsetTop+T*.94;dirty=true;fit();onScroll()}
let ankor=0;function onScroll(){const T=stage.offsetHeight-H;want=calm?1:clamp((scrollY-stage.offsetTop)/T);nav.classList.toggle('on',scrollY>stage.offsetTop+T+H*.9)}
addEventListener('scroll',onScroll,{passive:true});
$$('a[href="#choose"]').forEach(a=>a.addEventListener('click',e=>{if(!G)return;e.preventDefault();scrollTo({top:ankor,behavior:'auto'});p=want=.94;dirty=true;setTimeout(()=>pick.querySelector('button')?.focus({preventScroll:true}),60)}));
function loop(){requestAnimationFrame(loop);if(!G||scrollY>stage.offsetTop+stage.offsetHeight)return;if(Math.abs(want-p)>.0002){p+=(want-p)*(root.dataset.lab?1:.16);dirty=true}else if(p!==want){p=want;dirty=true}if(dirty&&ready.size>1){dirty=false;draw()}}
try{G=q.has('no3d')?null:start()}catch(e){console.warn(e);G=null}
if(!G)flat();else{
  const get=(n,i)=>new Promise((ok,no)=>{const m=new Image;m.onload=()=>{G?.set(i,m);if(n==='zmap'){const c=document.createElement('canvas');c.width=m.width;c.height=m.height;const x=c.getContext('2d',{willReadFrequently:true});x.drawImage(m,0,0);Z={d:x.getImageData(0,0,c.width,c.height).data,w:c.width,h:c.height}}ready.add(n);ok()};m.onerror=no;m.src=dir+n+'.webp'});
  Promise.all([get('lines',4),get('zmap',5)]).then(()=>{root.classList.add('drawn');dirty=true;return Promise.all([get('site',0),get('day',2),get('dusk',3),get('concrete',1)])}).then(()=>root.classList.add('ready')).catch(flat);
  if(calm)stage.style.height='100svh';
}
/* tap a flat on the picture */
function hit(e){if(!Z||!V||p<.86)return null;const r=cv.getBoundingClientRect(),u=(e.clientX-r.left-V.x)/(V.s/1.5),v=(e.clientY-r.top-V.y)/V.s;if(u<0||u>1||v<0||v>1)return null;const i=(Math.floor(v*Z.h)*Z.w+Math.floor(u*Z.w))*4;if(Z.d[i+1]<128)return null;const f=Math.floor((Z.d[i]/255*74-5.4)/3.3)+1,k=ORDER.find(k=>u>=GEO.cols[k][0]&&u<GEO.cols[k][1]);return k&&f>0&&f<=FLOORS?{f,u:k}:null}
$('.pin').addEventListener('click',e=>{if(e.target!==cv)return;const h=hit(e);if(h){Object.assign(S,h);upd()}});cv.addEventListener('mousemove',e=>cv.style.cursor=hit(e)?'pointer':'');

/* ---------- picker ---------- */
const BUD=[0,9e6,12e6,15e6],ok=(f,u)=>!sold.has(f+u)&&(!S.beds||FLATS[u].beds===S.beds)&&(!S.max||price(f,u)<=S.max);
pick.innerHTML=`<h2>${G?'Tap a flat on the building':'Choose your flat'}</h2><div class="fil" id="fb">${[[0,'Any size'],[1,'1 bedroom'],[2,'2 bedrooms']].map(([v,t])=>`<button type="button" data-b="${v}">${t}</button>`).join('')}${BUD.slice(1).map(v=>`<button type="button" data-m="${v}">Up to ${rs(v).slice(3)}</button>`).join('')}</div><p id="cnt" aria-live="polite"></p><div class="sheet" id="sheet"></div>`;
$('#fb').onclick=e=>{const b=e.target.closest('button');if(!b)return;if('b'in b.dataset)S.beds=+b.dataset.b;else S.max=S.max===+b.dataset.m?0:+b.dataset.m;if(!ok(S.f,S.u)){let best=null;for(let f=1;f<=FLOORS;f++)for(const u of KEYS)if(ok(f,u)&&(!best||Math.abs(f-S.f)<Math.abs(best.f-S.f)))best={f,u};if(best)Object.assign(S,best)}upd()};
function upd(){
  const F=FLATS[S.u],gone=sold.has(S.f+S.u),pr=price(S.f,S.u);let c=0;const st=new Uint8Array(72);for(let f=1;f<=FLOORS;f++)ORDER.forEach((u,k)=>{const o=ok(f,u);c+=o;st[(f-1)*4+k]=o?255:0});G?.set(6,st,1,4,18);
  $$('#fb button').forEach(b=>b.setAttribute('aria-pressed','b'in b.dataset?+b.dataset.b===S.beds:+b.dataset.m===S.max));$('#cnt').textContent=c?`${c} flats free.${G?' They are lit on the building.':''}`:'No free flat matches. Try a higher budget.';
  const foc=document.activeElement?.dataset?.go;
  $('#sheet').innerHTML=`<h3>${F.name}</h3><p class="pr">${gone?'<span class="gone">Sold</span>':rs(pr)}</p><p class="fx">${F.beds} bed, ${F.baths} bath, ${F.sqft} sq ft<br>Looks over ${F.sees}</p><div class="fl"><button type="button" data-go="-1" aria-label="One floor down">\u2212</button><b aria-live="polite">Floor ${S.f}</b><button type="button" data-go="1" aria-label="One floor up">+</button></div><div class="act">${gone?`<button class="btn" type="button" data-near>Nearest free flat</button>`:`<a class="btn" target="_blank" rel="noopener" href="${wa(`Assalam o Alaikum ${NAME}. I like flat ${S.f}${S.u}: ${F.name}, floor ${S.f}, ${F.sqft} sq ft, ${rs(pr)}. Is it still free?`)}">Hold this flat</a>`}<a class="btn q" href="#view">See the view</a></div>
  <svg viewBox="-.3 -.3 24.6 20.6" role="group" aria-label="Floor plan">${KEYS.map(k=>`<polygon tabindex="0" role="button" aria-label="Flat ${k}, ${FLATS[k].name}" data-u="${k}" class="${k===S.u?'on':''}" points="${FLATS[k].plan}"/><text x="${FLATS[k].at[0]}" y="${FLATS[k].at[1]+.6}" class="${k===S.u?'t':''}">${k}</text>`).join('')}<polygon class="core" points="8,8 18,8 18,14 8,14"/><text x="13" y="11.6">Lifts</text><polygon class="core" points="0,0 24,0 24,20 0,20"/></svg>`;
  if(foc)$(`[data-go="${foc}"]`)?.focus({preventScroll:true});
  $('#lift').value=S.f;view(S.f);pay();dirty=true;const h=$('#book [name=flat]');if(h)h.value=`${S.f}${S.u}, ${F.name}`;
}
$('#sheet').onclick=e=>{const g=e.target.closest('[data-go]'),u=e.target.closest('[data-u]');if(g){S.f=clamp(S.f+ +g.dataset.go,1,FLOORS);upd()}else if(u){S.u=u.dataset.u;upd()}else if(e.target.closest('[data-near]')){let b=null;for(let f=1;f<=FLOORS;f++)for(const k of KEYS)if(!sold.has(f+k)){const d=Math.abs(f-S.f)+(k===S.u?0:.5);if(!b||d<b.d)b={f,u:k,d}}Object.assign(S,{f:b.f,u:b.u});upd()}};
$('#sheet').onkeydown=e=>{const u=e.target.closest('[data-u]');if(u&&(e.key==='Enter'||e.key===' ')){e.preventDefault();S.u=u.dataset.u;upd();$(`[data-u="${S.u}"]`).focus()}};

/* ---------- view from each floor: five pictures, blended ---------- */
const VF=[1,5,9,13,17],[va,vb]=$$('#win img');function view(f){let i=0;while(i<3&&f>VF[i+1])i++;const t=clamp((f-VF[i])/(VF[i+1]-VF[i]));const a=`img/v${VF[i]}.webp`,b=`img/v${VF[i+1]}.webp`;if(va.getAttribute('src')!==a)va.src=a;if(vb.getAttribute('src')!==b)vb.src=b;vb.style.opacity=t;$('#lo').textContent='Floor '+f;$('#vt').textContent=`What you see from the ${ord(f)} floor`;$('#lift').setAttribute('aria-valuetext','Floor '+f)}
$('#lift').oninput=e=>{S.f=+e.target.value;upd()};

/* ---------- payment ---------- */
function pay(){const pr=price(S.f,S.u),a=pr*PAY.booking/100,h=pr*PAY.handover/100,m=(pr-a-h)/PAY.months;$('#pn').textContent=`Flat ${S.f}${S.u}, ${rs(pr)}. A sample plan with no bank markup.`;$('#line').style.setProperty('--cols',innerWidth<861?'minmax(0,1fr)':`minmax(0,${PAY.booking}fr) minmax(0,${100-PAY.booking-PAY.handover}fr) minmax(0,${PAY.handover}fr)`);
 $('#line').innerHTML=`<div>On booking<b>${rs(a)}</b></div><div>${PAY.months} monthly instalments<b>${rs(m)} a month</b></div><div>With your keys<b>${rs(h)}</b></div>`;$('#pw').href=wa(`Assalam o Alaikum ${NAME}. Please send the payment plan for flat ${S.f}${S.u}: ${rs(pr)}, ${rs(a)} on booking, ${PAY.months} months at about ${rs(m)}, and ${rs(h)} with the keys.`)}

/* ---------- visit ---------- */
const days=[...Array(6)].map((_,i)=>{const d=new Date;d.setDate(d.getDate()+i+1);return d.toLocaleDateString('en-GB',{weekday:'short',day:'numeric',month:'short'})});let day=0;
$('#book').innerHTML=`<fieldset><legend>Day</legend><div class="days">${days.map((d,i)=>`<button type="button" aria-pressed="${!i}">${esc(d)}</button>`).join('')}</div></fieldset><label>Your name<input name="name" required maxlength="50" autocomplete="name"></label><label>Phone<input name="phone" type="tel" required maxlength="20" autocomplete="tel" inputmode="tel" placeholder="03xx xxxxxxx"></label><label style="grid-column:1/-1">Flat<input name="flat" readonly></label><button class="btn">Book on WhatsApp</button><p class="ok" role="status"></p>`;
$('.days').onclick=e=>{const b=e.target.closest('button');if(b){day=[...b.parentNode.children].indexOf(b);$$('.days button').forEach((x,i)=>x.setAttribute('aria-pressed',i===day))}};
$('#book').onsubmit=e=>{e.preventDefault();const d=new FormData(e.target);$('.ok').textContent=`WhatsApp is opening with your visit on ${days[day]}. Press send to book.`;open(wa(`Assalam o Alaikum ${NAME}. I want to visit the site on ${days[day]}.\nFlat: ${d.get('flat')}\nName: ${d.get('name')}\nPhone: ${d.get('phone')}`),'_blank','noopener')};

upd();measure();let rw=innerWidth;addEventListener('resize',()=>{if(innerWidth!==rw||innerWidth>860){rw=innerWidth;measure();pay()}});addEventListener('load',measure);loop();if(location.hash==='#choose'&&G)setTimeout(()=>{scrollTo(0,ankor)},80);
window.lab={go(v){root.dataset.lab=1;scrollTo(0,stage.offsetTop+(stage.offsetHeight-H)*v);onScroll();dirty=true},S,upd,hit,box:()=>V};
})();
