/* shared by the shop and the owner's page */
const store={get(k,d){try{return JSON.parse(localStorage.getItem('subah-'+k))??d}catch{return d}},set(k,v){try{localStorage.setItem('subah-'+k,JSON.stringify(v))}catch{}},del(k){try{localStorage.removeItem('subah-'+k)}catch{}}};
const who=new URLSearchParams(location.search).get('for');const NAME=(who||SHOP.name).trim().slice(0,32);
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c])),rs=n=>'Rs\u00a0'+Math.round(n).toLocaleString('en-US');
let P=ITEMS.map(([id,page,name,ur,unit,price])=>({id,page,name,ur,unit,price,has:true}));
/* rows of {id, price, has} laid over the list above */
function lay(rows){for(const r of rows){const p=P.find(x=>x.id===r.id);if(!p)continue;if(Number.isFinite(r.price)&&r.price>0)p.price=r.price;if(typeof r.has==='boolean')p.has=r.has}}
/* the owner's Google Sheet: first row is id, price, hai. "nahi", "no" or "khatam" in the last column hides the item */
function csv(t){const L=t.replace(/\r/g,'').split('\n').filter(l=>l.trim()).map(l=>(l.match(/("([^"]|"")*"|[^,]*)(,|$)/g)||[]).map(c=>c.replace(/,$/,'').trim().replace(/^"|"$/g,''))),h=L.shift().map(x=>x.toLowerCase()),i=h.indexOf('id'),p=h.indexOf('price'),s=h.indexOf('hai');if(i<0||p<0)return[];return L.map(r=>({id:r[i]?.toLowerCase(),price:Number(String(r[p]).replace(/[^\d.]/g,'')),has:s<0?true:!/^(nahi|no|n|khatam|0|false)$/i.test(r[s]||'')}))}
lay(store.get('sheet',[]));lay(store.get('owner',[]));
document.querySelectorAll('[data-brand]').forEach(e=>e.textContent=NAME);
