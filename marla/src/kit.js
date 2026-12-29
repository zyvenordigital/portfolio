/* Small helpers shared by the three CRMs. */
export const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)];
export const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
export const clamp=(v,a=0,b=1)=>Math.min(b,Math.max(a,v));
export const q=new URLSearchParams(location.search);
export const calm=matchMedia('(prefers-reduced-motion:reduce)').matches;
export const lab=q.has('lab');
const trim=n=>String(+n.toFixed(2));
export const money=n=>n>=1e7?trim(n/1e7)+' crore':n>=1e5?trim(n/1e5)+' lakh':Math.round(n).toLocaleString('en-PK');
export const rs=n=>'Rs '+money(n),full=n=>'Rs '+Math.round(n).toLocaleString('en-PK');
/* days are kept as numbers since 1970, in local time, so the sample always looks like today */
const Z=864e5,off=()=>new Date().getTimezoneOffset()*6e4;
export const today=()=>Math.floor((Date.now()-off())/Z);
export const date=d=>new Date(d*Z+off()+36e5*12);
export const day=(d,o={weekday:'short',day:'numeric',month:'short'})=>date(d).toLocaleDateString('en-GB',o);
export const when=d=>{const n=d-today();return n===0?'Today':n===1?'Tomorrow':n===-1?'Yesterday':n<0?`${-n} days late`:n<7?date(d).toLocaleDateString('en-GB',{weekday:'long'}):day(d)};
export const ago=d=>{const n=today()-d;return n<=0?'today':n===1?'yesterday':`${n} days ago`};
export const clock=t=>{const[h,m]=t.split(':').map(Number);return`${h%12||12}${m?':'+String(m).padStart(2,'0'):''} ${h<12?'am':'pm'}`};
export function store(ns,seed){let s;try{s=JSON.parse(localStorage.getItem(ns))}catch{}if(!s||s.v!==seed.v)s=structuredClone(seed);return{s,save(){try{localStorage.setItem(ns,JSON.stringify(s))}catch{}},reset(){try{localStorage.removeItem(ns)}catch{}location.reload()}}}
/* Demo numbers are invented, so WhatsApp opens with the text only and you choose who gets it. */
export const wa=t=>window.open('https://wa.me/?text='+encodeURIComponent(t),'_blank','noopener');
let tt;export function toast(text,undo){const e=$('#toast');e.innerHTML=`<span>${esc(text)}</span>${undo?'<button type="button">Undo</button>':''}`;e.classList.add('on');clearTimeout(tt);tt=setTimeout(()=>e.classList.remove('on'),undo?7000:3600);if(undo)$('button',e).onclick=()=>{e.classList.remove('on');undo()}}
export const initials=n=>n.replace(/^(Dr|Mrs|Mr|Haji|Ch)\.? /,'').split(' ').slice(0,2).map(w=>w[0]).join('');
/* Drag a card with a mouse, a pen or a finger (press and hold on a phone). */
export function dragging(root,item,zone,drop){let d=null,t;root.addEventListener('pointerdown',e=>{const el=e.target.closest(item);if(!el||e.button||e.target.closest('select,input'))return;d={el,x:e.clientX,y:e.clientY,id:e.pointerId,on:false};if(e.pointerType!=='mouse')t=setTimeout(()=>d&&start(),260)});
  const start=()=>{const r=d.el.getBoundingClientRect();d.on=true;d.g=d.el.cloneNode(true);d.g.removeAttribute('id');d.g.classList.add('ghost');d.g.style.cssText=`position:fixed;z-index:99;pointer-events:none;margin:0;width:${r.width}px;left:${r.left}px;top:${r.top}px`;document.body.append(d.g);d.el.classList.add('lifted');navigator.vibrate?.(8)};
  addEventListener('pointermove',e=>{if(!d||e.pointerId!==d.id)return;const m=Math.hypot(e.clientX-d.x,e.clientY-d.y);if(!d.on){if(e.pointerType==='mouse'&&m>6)start();else if(m>9){clearTimeout(t);d=null}return}d.g.style.transform=`translate(${e.clientX-d.x}px,${e.clientY-d.y}px) rotate(1.5deg)`;const z=document.elementFromPoint(e.clientX,e.clientY)?.closest(zone);if(z!==d.z){d.z?.classList.remove('over');z?.classList.add('over');d.z=z}
    const s=root.closest('[data-scroll]')||root,b=s.getBoundingClientRect();if(e.clientX>b.right-50)s.scrollLeft+=12;else if(e.clientX<b.left+50)s.scrollLeft-=12});
  addEventListener('touchmove',e=>{if(d?.on)e.preventDefault()},{passive:false});
  const end=e=>{clearTimeout(t);if(!d||e.pointerId!==d.id)return;const x=d;d=null;if(!x.on)return;x.g.remove();x.el.classList.remove('lifted');x.z?.classList.remove('over');if(e.type==='pointerup'&&x.z)drop(x.el,x.z);const stop=c=>{c.stopPropagation();c.preventDefault()};addEventListener('click',stop,{capture:true,once:true});setTimeout(()=>removeEventListener('click',stop,{capture:true}),60)};
  addEventListener('pointerup',end);addEventListener('pointercancel',end)}
