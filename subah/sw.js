/* keeps the shop working on weak internet. Change V after every update */
const V='subah-1',CORE=['./','style.css','content.js','shop.js','app.js','fonts/latin.woff2','fonts/urdu.woff2','img/shelf.webp'];
self.addEventListener('install',e=>e.waitUntil(caches.open(V).then(c=>c.addAll(CORE)).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('subah-')&&x!==V).map(x=>caches.delete(x)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{const u=new URL(e.request.url);if(e.request.method!=='GET'||u.origin!==location.origin)return;
  const fixed=/\.(webp|woff2|png)$/.test(u.pathname),net=()=>fetch(e.request).then(r=>{if(r.ok){const c=r.clone();caches.open(V).then(x=>x.put(e.request,c))}return r});
  /* photos and fonts from the phone first; prices and pages from the internet first */
  e.respondWith(fixed?caches.match(e.request).then(r=>r||net()):net().catch(()=>caches.match(e.request,{ignoreSearch:true}).then(r=>r||caches.match('./'))))});
