(()=>{const $=s=>document.querySelector(s),q=who?'?for='+encodeURIComponent(NAME):'';$('#back').href='../'+q;document.title=NAME+', malik ka page';
const save=()=>store.set('owner',P.map(({id,price,has})=>({id,price,has})));
function draw(){$('#ol').innerHTML=P.map(p=>`<li><img src="../img/${p.id}.webp" alt="" width="56" height="56"><div><b>${esc(p.name)}</b><span>${esc(p.unit)}</span></div><label>Rs<input inputmode="numeric" maxlength="5" data-p="${p.id}" value="${p.price}" aria-label="${esc(p.name)} ki qeemat"></label><button type="button" class="st" data-s="${p.id}" aria-pressed="${!p.has}">${p.has?'Mil raha hai. Khatam ho gaya?':'Aaj khatam. Wapas lagayein?'}</button></li>`).join('')}
$('#ol').onchange=e=>{const p=P.find(x=>x.id===e.target.dataset.p),n=+e.target.value.replace(/\D/g,'');if(p){if(n>0)p.price=n;e.target.value=p.price;save()}};
$('#ol').onclick=e=>{const b=e.target.closest('[data-s]');if(b){const p=P.find(x=>x.id===b.dataset.s);p.has=!p.has;save();draw();$(`[data-s="${p.id}"]`).focus()}};
$('#reset').onclick=()=>{store.del('owner');location.reload()};
const g=id=>P.find(p=>p.id===id),L=[['doodh',2],['anday',1],['doubleroti',1]].map(([id,n])=>({...g(id),n})),s=L.reduce((a,l)=>a+l.price*l.n,0),f=s>=SHOP.freeOver?0:SHOP.delivery;
$('#msg').textContent=`Naya order #4821\n${NAME}\n\n${L.map(l=>`${l.n} x ${l.name} (${l.unit}) = ${rs(l.price*l.n)}`).join('\n')}\n\nSaman: ${rs(s)}\nDelivery: ${f?rs(f):'Muft'}\nKul: ${rs(s+f)}\n\nGhar par delivery\nNaam: Ali\nMobile: 0300 1234567\nPata: Ghar 12, Gali 4, masjid ke saamne`;
const u=new URL('../'+q,location.href).href,c=qrcode(0,'M');c.addData(u);c.make();$('#qr').innerHTML=c.createSvgTag({scalable:true,margin:0});$('#qr svg').setAttribute('role','img');$('#qr svg').setAttribute('aria-label','Dukaan ki website ka QR code');
$('#print').onclick=()=>print();draw()})();
