// Builds dist/index.html and dist/shots/. Run: node build.mjs
import { readFileSync as rd, writeFileSync, mkdirSync, copyFileSync, cpSync, existsSync, rmSync } from 'node:fs';
import { SAMPLES, WHATSAPP, INSTAGRAM, HERO } from './samples.mjs';
const meta = JSON.parse(rd('shots/meta.json'));
const used = new Set(), shot = (k) => { used.add(k); return `shots/${k}.webp`; };
// Phones get an 800 pixel picture, computers 1200. The list of websites uses a 400 pixel one.
const set = (k) => { shot(`${k}-800`); return `shots/${k}-800.webp 800w, shots/${k}.webp 1200w`; }, slug = (c) => c.toLowerCase().replace(/ /g, '-'), STEP = 5;
const LOGO = rd('logo.svg', 'utf8').match(/ d="([^"]+)"/)[1];
const esc = (t) => t.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/"/g, '&quot;');
// A real capture of the live site, with the site name set as live text in the same place.
const screen = (s, view, d, first) => { const m = meta[`${s.key}-${view}-${d}`], W = m.w;
  return `<div class="screen ${d}" data-screen="${d}" style="aspect-ratio:${W}/${m.vh}"><img src="${shot(`${s.key}-${view}-${d}`)}"${d === 'd' ? ` srcset="${set(`${s.key}-${view}-d`)}" sizes="${first ? '(max-width:760px) 120vw,62vw' : '(max-width:760px) 92vw,74vw'}"` : ''} width="${W}" height="${m.vh}"${first ? ' fetchpriority="high"' : ' loading="lazy"'} alt="${esc(s.name)} ${d === 'd' ? 'on a computer' : 'on a phone'}"><b class="mark" data-name="${esc(s.name)}" data-max="${d === 'd' ? s.room : s.roomM}" style="left:${m.x / W * 100}%;top:${(m.y + m.h / 2) / m.vh * 100}%;--fs:${m.size / W * 100};color:${m.color};font-family:${s.font},sans-serif;font-weight:${s.weight};letter-spacing:${s.track};${s.style || ''}">${esc(s.name)}</b></div>`; };
// A sample can sit in more than one category: its own trade, and E-commerce when it has a bag and takes orders.
const catsOf = (s) => [s.cat, ...(s.also || []), ...(s.shop ? ['E-commerce'] : [])];
const band = (s, i) => `<section class="band ${i % 2 ? 'flip' : ''}" id="${s.id}"${i < STEP ? '' : ' hidden'} data-sample="${s.id}" data-cat="${catsOf(s).join('|')}" style="--bg:${s.bg};--fg:${s.ink};--btn:${s.btn};--btn-ink:${s.btnInk}" aria-labelledby="${s.id}-t">
<div class="show">${screen(s, s.views[0][0], 'd')}${screen(s, s.views[0][0], 'm')}</div>
<div class="views" role="group" aria-label="${esc(s.viewsLabel)}"><span>${s.viewsLabel}</span>${s.views.map(([v, l], n) => `<button type="button" data-view="${v}" aria-pressed="${!n}">${l}</button>`).join('')}</div>
<div class="about"><div><h2 id="${s.id}-t">${s.type}</h2><p class="line">${s.line}</p><a class="btn" href="${s.url}"${s.takesName ? ' data-named' : ''} target="_blank" rel="noopener">${s.open}</a><button type="button" class="tx" data-want="${s.id}">I want one like this</button></div>
<div><h3>What customers can do</h3><ul>${s.can.map((c) => `<li>${c}</li>`).join('')}</ul></div><div><h3>Test it yourself</h3><p>${s.test}</p></div></div></section>`;
const START = ['battisi', 'marla', 'sirhana', 'roshandan', 'rawana', 'zargul']; // shown first, one from each kind of business
SAMPLES.sort((a, b) => (START.indexOf(a.id) + 1 || 99) - (START.indexOf(b.id) + 1 || 99));
const [A, B] = HERO.map(([id]) => SAMPLES.find((s) => s.id === id)), ORDER = ['E-commerce', 'Real estate', 'Clothing', 'Food and drink', 'CRM', 'Health', 'Travel', 'Furniture', 'Home textiles', 'Jewellery', 'Shoes', 'Beauty', 'Construction'];
const all = [...new Set(SAMPLES.flatMap(catsOf))], cats = [...ORDER.filter((c) => all.includes(c)), ...all.filter((c) => !ORDER.includes(c))];
for (const c of cats) if (!existsSync(`cats/${slug(c)}.webp`)) throw new Error(`Add a photo for "${c}": cats/${slug(c)}.webp (440 x 330)`);
const data = { wa: WHATSAPP, samples: SAMPLES.map((s) => ({ id: s.id, name: s.name, like: s.like, type: s.type, cats: catsOf(s), thumb: shot(`${s.key}-${s.views[0][0]}-d-400`), views: Object.fromEntries(s.views.map(([v, , ...c]) => [v, { c, d: { src: shot(`${s.key}-${v}-d`), set: set(`${s.key}-${v}-d`), color: meta[`${s.key}-${v}-d`].color }, m: { src: shot(`${s.key}-${v}-m`), color: meta[`${s.key}-${v}-m`].color } }])) })) };
const html = `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="utf-8">
<title>Zyvenor Digital: our work</title>
<meta name="claude:search" content="Portfolio of working website samples by Zyvenor Digital: a real estate CRM on a 3D map, a follow-up CRM for WhatsApp leads, a travel agency CRM, a dental clinic with 3D teeth, a real estate site with a CRM, groom and menswear, 3D jewellery, 3D running shoes, a skincare store, a 3D juice bar, a 3D bakery, a clothing store and e-commerce shops, with category filters. Type a business name to see it on every sample, switch views, open the live sites and write a message asking for a similar website. Work samples, web design portfolio.">
<meta name="description" content="Working websites you can open and test. Type your business name to see it on each one.">
<link rel="canonical" href="https://zyvenordigital.github.io/portfolio/">
<meta property="og:type" content="website">
<meta property="og:url" content="https://zyvenordigital.github.io/portfolio/">
<meta property="og:image" content="https://zyvenordigital.github.io/portfolio/preview.jpg">
<meta property="og:image:width" content="1200">
<meta property="og:image:height" content="630">
<meta name="twitter:card" content="summary_large_image">
<meta property="og:title" content="See your name on our work | Zyvenor Digital">
<meta property="og:description" content="Working websites you can open and test. Type your business name to see it on each one.">
<meta name="viewport" content="width=device-width, initial-scale=1">
<meta name="theme-color" content="#101C4C">
<link rel="icon" href="data:image/svg+xml,${encodeURIComponent(`<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 150 150'><rect width='150' height='150' rx='26' fill='#F3F3EB'/><g transform='translate(75 75) scale(1.3) translate(-75 -74.8)'><path d='${LOGO}' fill='#244ADD' stroke='#244ADD' stroke-width='2' stroke-linejoin='round'/></g></svg>`)}">
<link rel="preload" as="image" href="${shot(`${A.key}-${HERO[0][1]}-d`)}" imagesrcset="${set(`${A.key}-${HERO[0][1]}-d`)}" imagesizes="(max-width:760px) 120vw,62vw" fetchpriority="high">
<link rel="preload" href="fonts/page.woff2" as="font" type="font/woff2" crossorigin>
<style>
${rd('fonts/fonts.css', 'utf8')}
:root{--navy:#101C4C;--pad:clamp(18px,4vw,72px);color-scheme:light}
*{box-sizing:border-box;min-width:0}
html{scroll-behavior:smooth;-webkit-text-size-adjust:100%}
body{margin:0;background:var(--navy);color:#fff;font:400 18px/1.5 'Familjen Grotesk',system-ui,sans-serif;overflow-x:clip}
h1,h2,h3,p,ul,ol{margin:0;padding:0}ul,ol{list-style:none}img{display:block;width:100%;height:auto}a{color:inherit}
h1,h2{font-weight:500;letter-spacing:-.03em;line-height:1;text-wrap:balance}h2{font-size:clamp(38px,5.2vw,84px)}h3{font-size:18px;font-weight:700;margin-bottom:8px}
button,input{font:inherit;color:inherit}button{cursor:pointer}:focus-visible{outline:3px solid currentColor;outline-offset:3px}
.btn{display:inline-flex;align-items:center;justify-content:center;min-height:54px;padding:12px 26px;border:0;border-radius:10px;background:var(--btn,#fff);color:var(--btn-ink,#101C4C);font-weight:700;text-decoration:none;text-align:center}.btn:hover{box-shadow:inset 0 0 0 2px var(--btn-ink,#101C4C)}
.screen{position:relative;overflow:hidden;container-type:inline-size;background:#ddd}.screen img{position:absolute;inset:0;height:100%}.mark{position:absolute;transform:translateY(-50%);font-size:calc(var(--fs)*var(--fit,1)*1cqw);line-height:1.3;white-space:nowrap}
.screen.d{border-radius:clamp(6px,.8vw,12px);box-shadow:0 24px 60px rgb(0 0 0/.28)}.screen.m{border-radius:clamp(14px,1.8vw,26px);border:clamp(4px,.5vw,7px) solid #0b0b0f;box-shadow:0 20px 50px rgb(0 0 0/.35)}

.open{min-height:min(100svh,980px);display:grid;grid-template-columns:minmax(0,5fr) minmax(0,7fr);grid-template-rows:auto 1fr;gap:0 clamp(28px,4vw,72px);overflow:hidden}
.top{grid-column:1/-1;display:flex;justify-content:space-between;align-items:center;gap:20px;padding:22px var(--pad)}.top strong{display:flex;align-items:center;gap:12px;font-size:22px;letter-spacing:-.02em;line-height:1}.top svg{height:30px;width:auto;fill:#fff;stroke:#fff;stroke-width:2;stroke-linejoin:round}.top a{display:inline-flex;align-items:center;min-height:44px;font-weight:500;text-underline-offset:5px}
.say{padding:20px 0 64px var(--pad);align-self:center}h1{font-size:clamp(46px,6.3vw,116px)}.say>p{margin:22px 0 28px;font-size:20px;max-width:30ch}
label{display:block;font-weight:700;margin-bottom:8px}.name{display:block;width:100%;max-width:460px;min-height:68px;padding:0 20px;border:0;border-radius:10px;background:#fff;color:var(--navy);font-size:26px;font-weight:500;letter-spacing:-.01em}.name::placeholder{color:#5c6485;opacity:1}
.hint{margin-top:10px;min-height:27px;font-size:16px}
.stage{position:relative;align-self:center;margin-right:calc(-1*clamp(0px,7vw,140px));padding-bottom:64px}.stage .d{width:100%}.stage .m{position:absolute;left:-5%;bottom:0;width:25%}

.kinds{background:#fff;color:var(--navy);padding:clamp(44px,5vw,84px) var(--pad) clamp(28px,3vw,48px)}.kinds h2{margin-bottom:clamp(20px,2.6vw,40px)}
.cats{display:grid;grid-template-columns:repeat(6,minmax(0,1fr));gap:22px clamp(10px,1.3vw,22px);max-width:1776px}.cats button{background:none;border:0;padding:0;text-align:left;font-size:18px;line-height:1.25;font-weight:700}.cats span{display:block;font-weight:400;font-size:16px;color:#4b5478}.cats img{aspect-ratio:4/3;object-fit:cover;border-radius:10px;margin-bottom:10px;background:#dfe2ec}.cats button:hover{text-decoration:underline;text-underline-offset:4px}.cats [aria-pressed=true] img{outline:4px solid var(--navy);outline-offset:3px}.cats :focus-visible{outline-offset:6px}
.bar{position:sticky;top:0;z-index:5;background:#fff;color:var(--navy);padding:6px var(--pad);display:flex;align-items:center;gap:4px 28px;box-shadow:0 1px 0 #101c4c26}.bar p{margin-right:auto;font-weight:700}.bar p span{font-weight:400}.tx{background:none;border:0;padding:0;min-height:46px;display:inline-flex;align-items:center;font-weight:500;text-decoration:underline;text-underline-offset:5px;color:inherit}.tx:hover{text-decoration-thickness:2px}
.more{background:#fff;color:var(--navy);text-align:center;padding:clamp(36px,4vw,64px) var(--pad) 0}.more .btn{--btn:var(--navy);--btn-ink:#fff}
[hidden]{display:none!important}.band{scroll-margin-top:58px}
.band{background:var(--bg);color:var(--fg);padding:clamp(56px,7vw,120px) var(--pad);transition:background .45s,color .45s}
.show{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,.2885fr);gap:clamp(12px,2vw,32px);align-items:stretch;max-width:1500px;margin:auto}.flip .show{grid-template-columns:minmax(0,.2885fr) minmax(0,1fr)}.flip .show .m{order:-1}
.views{display:flex;flex-wrap:wrap;align-items:center;gap:4px 24px;margin:26px auto 0;max-width:1500px}.views span{font-weight:700;margin-right:4px}.views button{background:none;border:0;padding:0;min-height:46px;font-size:19px;color:inherit}.views button:hover,.views [aria-pressed=true]{text-decoration:underline;text-underline-offset:7px;text-decoration-thickness:2px}.views [aria-pressed=true]{font-weight:700}
.about{display:grid;grid-template-columns:minmax(0,6fr) minmax(0,3fr) minmax(0,3fr);gap:32px clamp(28px,4vw,64px);max-width:1500px;margin:clamp(36px,4.4vw,72px) auto 0}.line{font-size:clamp(20px,1.7vw,26px);line-height:1.35;margin:18px 0 26px;max-width:27ch}.about .btn+.tx{margin-left:22px}.about li+li{margin-top:8px}

.make{background:#fff;color:#141A33;padding:clamp(64px,8vw,130px) var(--pad)}.make h2{max-width:15ch}.make dl{margin:clamp(32px,4vw,60px) 0 0}.make dl div{display:grid;grid-template-columns:minmax(0,5fr) minmax(0,7fr);gap:4px clamp(28px,4vw,72px);padding:12px 0}.make dt{font-size:clamp(24px,2.4vw,38px);font-weight:500;letter-spacing:-.02em;line-height:1.15}.make dd{margin:0;max-width:46ch;align-self:center}
.ask{padding:clamp(64px,8vw,130px) var(--pad) 40px;display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1fr);gap:36px clamp(28px,5vw,90px);align-items:start}.ask .say2 p{margin-top:20px;font-size:20px;max-width:30ch}
.chosen{display:grid;grid-template-columns:minmax(0,200px) minmax(0,1fr);gap:20px;align-items:center;margin-bottom:22px}.chosen img,.chosen i{aspect-ratio:8/5;border-radius:8px;object-fit:cover}.chosen i{display:block;border:2px dashed #ffffff80}.chosen b{display:block;font-size:22px;line-height:1.2;font-weight:500}
#picker{border:0;padding:0;width:min(1080px,calc(100vw - 32px));max-width:none;height:min(820px,calc(100dvh - 32px));max-height:none;border-radius:16px;background:#fff;color:var(--navy)}#picker::backdrop{background:#070c22c9}#picker[open]{display:flex;flex-direction:column}
.ptop{display:grid;grid-template-columns:minmax(0,1fr) auto;gap:10px 20px;align-items:center;padding:18px clamp(16px,2.6vw,30px) 14px;box-shadow:0 1px 0 #101c4c26}.ptop h2{font-size:clamp(24px,2.6vw,34px)}.x{width:46px;height:46px;border:0;background:none;font-size:32px;line-height:1;margin-right:-10px}.ptop input{grid-column:1/-1;width:100%;min-height:52px;padding:0 16px;border:2px solid #6b7393;border-radius:10px;background:#fff}.ptop input::placeholder{color:#5c6485;opacity:1}
.plist{flex:1;overflow-y:auto;overscroll-behavior:contain;padding:20px clamp(16px,2.6vw,30px) 28px;display:grid;grid-template-columns:repeat(auto-fill,minmax(210px,1fr));gap:22px 18px;align-content:start}.plist button,.cats button{align-self:start}.plist button{border:0;background:none;padding:0;text-align:left;font-weight:700;line-height:1.25;font-size:17px}.plist span{display:block;font-weight:400;font-size:16px;color:#4b5478}.plist img{aspect-ratio:8/5;border-radius:8px;margin-bottom:8px;background:#dfe2ec}.plist button:hover{text-decoration:underline;text-underline-offset:4px}.plist [aria-pressed=true] img{outline:4px solid var(--navy);outline-offset:2px}.pend{padding:14px clamp(16px,2.6vw,30px);box-shadow:0 -1px 0 #101c4c26}
.msg{background:#DDF3D0;color:#16301A;border-radius:16px 16px 4px 16px;padding:22px 24px;font-size:19px;margin-bottom:18px;overflow-wrap:anywhere}.done{min-height:27px;margin-top:12px}
footer{grid-column:1/-1;display:flex;flex-wrap:wrap;justify-content:space-between;gap:8px 32px;margin-top:clamp(40px,6vw,90px);font-size:16px}footer p{max-width:62ch}footer a{display:inline-flex;min-height:44px;align-items:center}

@media(min-width:761px) and (max-width:1000px){.cats{grid-template-columns:repeat(4,minmax(0,1fr))}}
@media(max-width:900px){.about{grid-template-columns:1fr 1fr}.about>:first-child{grid-column:1/-1}}
@media(max-width:760px){
.cats{grid-template-columns:repeat(3,minmax(0,1fr));gap:18px 12px}.cats button{font-size:16px}.cats span{font-size:15px}.cats img{margin-bottom:7px;border-radius:8px}.bar{gap:4px 18px;font-size:16px}.about .btn+.tx{margin:8px 0 0}.chosen{grid-template-columns:minmax(0,120px) minmax(0,1fr);gap:16px}.chosen b{font-size:19px}.plist{grid-template-columns:repeat(2,minmax(0,1fr));gap:18px 12px}.plist button{font-size:16px}.plist span{font-size:15px}
.open{display:block;min-height:0}.top{padding-block:14px}.top strong{font-size:20px;gap:10px}.top svg{height:26px}.say{padding:18px var(--pad) 0}h1{font-size:clamp(44px,13.4vw,72px)}.say>p{margin:14px 0 20px;font-size:18px}.name{max-width:none;min-height:60px;font-size:22px}
.stage{margin:14px -34% 0 var(--pad);padding-bottom:44px}.stage .m{left:auto;right:36%;width:27%}
.band{padding-inline:0}.show,.flip .show{display:block;position:relative;padding:0 var(--pad) 0}.show .m,.flip .show .m{width:min(64%,270px);margin:-22px auto 0;position:relative}.views{flex-wrap:nowrap;overflow-x:auto;scrollbar-width:none;padding-inline:var(--pad);gap:4px 20px}.views>*{flex:none}.views span{display:none}.about{grid-template-columns:1fr;padding-inline:var(--pad)}
.make dl div,.ask{grid-template-columns:minmax(0,1fr)}.btn{width:100%}}
@media(max-width:370px){.top{gap:10px}.top strong{font-size:17px;gap:8px;white-space:nowrap}.top svg{height:22px}.top a{font-size:16px;white-space:nowrap}}
@media(prefers-reduced-motion:reduce){html{scroll-behavior:auto}*{transition:none!important}}
</style>
</head>
<body>
<header class="open"><div class="top"><strong><svg viewBox="32 33.600 86 82.400" aria-hidden="true"><path d="${LOGO}"/></svg>Zyvenor Digital</strong><a href="#ask">Ask for a website</a></div>
<div class="say"><h1>See your name on our work</h1><p>${SAMPLES.length} working websites you can open and test today.</p>
<label for="name">Your business name</label><input class="name" id="name" type="text" maxlength="24" autocomplete="organization" spellcheck="false" placeholder="Type it here"><p class="hint" id="hint" role="status">It appears on every screen below.</p></div>
<div class="stage" data-sample-static>${screen(A, HERO[0][1], 'd', true)}${screen(B, HERO[1][1], 'm', true)}</div></header>
<main>
<section class="kinds" id="kinds" aria-labelledby="kinds-t"><h2 id="kinds-t">What is your business?</h2>
<div class="cats" id="cats">${cats.map((c) => { const n = SAMPLES.filter((s) => catsOf(s).includes(c)).length; return `<button type="button" data-c="${c}" aria-pressed="false"><img src="cats/${slug(c)}.webp" width="440" height="330" alt="" loading="lazy">${c}<span>${n} ${n === 1 ? 'website' : 'websites'}</span></button>`; }).join('')}</div></section>
<div class="bar" id="bar"><p id="now" role="status">All websites <span>${SAMPLES.length}</span></p><button type="button" class="tx" id="clear" hidden>Show all</button><a class="tx" href="#kinds">Categories</a></div>
${SAMPLES.map(band).join('\n')}
<div class="more" id="more"><button type="button" class="btn"></button></div>
<section class="make" aria-labelledby="mk"><h2 id="mk">How we make yours</h2><dl>
<div><dt>Tell us about the business</dt><dd>What you sell, who buys it, and what a visitor should do first: order, book or call.</dd></div>
<div><dt>See the design first</dt><dd>You look at the design with your own name and products, and ask for changes before we build.</dd></div>
<div><dt>We build it for phones and computers</dt><dd>With WhatsApp ordering or enquiries, and the basics that help Google find you.</dd></div>
<div><dt>Test it, then go live</dt><dd>You try everything on your own phone. When you approve it, we put it on your web address.</dd></div></dl></section>
</main>
<section class="ask" id="ask" aria-labelledby="ask-t"><div class="say2"><h2 id="ask-t">Want one like these?</h2><p>Choose the website you liked. ${WHATSAPP ? 'We write the message, you press send.' : 'We write the message. Copy it and send it to us in your WhatsApp chat.'}</p></div>
<div><div class="chosen" id="chosen"></div>
<p class="msg" id="msg"></p>${WHATSAPP ? '<a class="btn" id="send" target="_blank" rel="noopener">Send on WhatsApp</a>' : '<button type="button" class="btn" id="send">Copy my message</button>'}<p class="done" id="done" role="status"></p></div>
<footer><p>The businesses on this page are concepts we made up to show our work. The websites are real; their products and prices are samples. Category photos are from Unsplash.</p><a href="https://www.instagram.com/${INSTAGRAM}/" target="_blank" rel="noopener">Instagram: @${INSTAGRAM}</a></footer></section>
<dialog id="picker" aria-labelledby="pk"><div class="ptop"><h2 id="pk">Which website did you like?</h2><button type="button" class="x" id="pkx" aria-label="Close">×</button><input type="search" id="find" aria-label="Search the websites" placeholder="Search, for example shoes"></div><div class="plist" id="plist"></div><div class="pend"><button type="button" class="tx" data-pick="">I want something different</button></div></dialog>
<script>
{
const D=${JSON.stringify(data)};
const $=(s,e=document)=>e.querySelector(s),$$=(s,e=document)=>[...e.querySelectorAll(s)];
const name=$('#name'),clean=t=>t.replace(/\\s+/g,' ').trim().slice(0,24);
// Shrinks a long name so that it stays clear of the menu, as it would on the real site.
const fit=m=>{m.style.setProperty('--fit',1);const box=m.parentElement.clientWidth,W=m.parentElement.dataset.screen==='d'?1440:390,max=m.dataset.max/W*box;if(m.scrollWidth>max)m.style.setProperty('--fit',(max/m.scrollWidth).toFixed(3))};
let liked='';
const message=()=>{const n=clean(name.value),s=D.samples.find(x=>x.id===liked);const t='Assalam o Alaikum! '+(s?'I liked your '+s.like+' sample ('+s.name+'). ':'I have seen your samples. ')+(n?'I would like a website for '+n+'.':'I would like a website for my business.');$('#msg').textContent=t;$('#done').textContent='';if(D.wa)$('#send').href='https://wa.me/'+D.wa+'?text='+encodeURIComponent(t)};
const choose=id=>{liked=id;const s=D.samples.find(x=>x.id===id);$('#chosen').innerHTML=(s?'<img src="'+s.thumb+'" width="400" height="250" alt="">':'<i></i>')+'<div><b>'+(s?s.type:'No website chosen yet')+'</b><button type="button" class="tx" id="pickBtn">'+(s?'Choose another':'Choose a website')+'</button></div>';message()};
const draw=()=>{const n=clean(name.value);$$('.mark').forEach(m=>{m.textContent=n||m.dataset.name;if(m.offsetParent)fit(m)});$$('[data-named]').forEach(a=>{const u=new URL(a.href);n?u.searchParams.set('for',n):u.searchParams.delete('for');a.href=u});$('#hint').textContent=n?'Scroll down to see '+n+' on each website.':'It appears on every screen below.';message()};
name.addEventListener('input',()=>{draw();try{const u=new URL(location.href);clean(name.value)?u.searchParams.set('for',clean(name.value)):u.searchParams.delete('for');history.replaceState(null,'',u)}catch{}});
name.addEventListener('keydown',e=>{if(e.key==='Enter'){name.blur();$('.band').scrollIntoView()}});
$$('.band').forEach(b=>{const s=D.samples.find(x=>x.id===b.dataset.sample);b.addEventListener('click',e=>{const k=e.target.closest('[data-view]');if(!k)return;const v=s.views[k.dataset.view];$$('[data-view]',b).forEach(x=>x.setAttribute('aria-pressed',x===k));$$('.screen',b).forEach(x=>{const o=v[x.dataset.screen],p=$('img',x);if(o.set)p.srcset=o.set;p.src=o.src;$('.mark',x).style.color=o.color});['--bg','--fg','--btn','--btn-ink'].forEach((p,i)=>v.c[i]&&b.style.setProperty(p,v.c[i]))})});
// Only a few websites are on the page at once, so it stays quick however many there are.
const STEP=${STEP};let cat='',room=STEP,all=$$('.band');
const own=b=>b.dataset.cat.split('|')[0]===cat?0:1,list=()=>cat?all.filter(b=>b.dataset.cat.split('|').includes(cat)).sort((a,b)=>own(a)-own(b)):all;
const lay=()=>{const l=list();$('#more').before(...l,...all.filter(b=>!l.includes(b)));all.forEach(b=>{b.hidden=true});l.forEach((b,i)=>{b.hidden=i>=room;b.classList.toggle('flip',i%2===1)});const left=l.length-room;$('#more').hidden=left<1;$('#more .btn').textContent='Show '+Math.min(STEP,left)+' more of '+l.length;$('#now').innerHTML=(cat||'All websites')+' <span>'+l.length+'</span>';$('#clear').hidden=!cat;$$('[data-c]').forEach(x=>x.setAttribute('aria-pressed',x.dataset.c===cat));$$('.band:not([hidden]) .mark').forEach(fit)};
const only=(c,go)=>{cat=c;room=STEP;lay();if(go)scrollTo({top:$('#kinds').offsetTop+$('#kinds').offsetHeight})};
$('#cats').addEventListener('click',e=>{const k=e.target.closest('[data-c]');if(k)only(k.dataset.c,true)});
$('#clear').addEventListener('click',()=>only('',true));
$('#more .btn').addEventListener('click',()=>{const n=list()[room];room+=STEP;lay();const b=$('.btn',n);b.focus({preventScroll:true});n.scrollIntoView()});
// Choosing the website someone liked: from its own section, or from a list that can be searched.
const words=s=>[s.type,s.name,s.like,...s.cats].join(' ').toLowerCase();
const show=()=>{const q=$('#find').value.toLowerCase().split(/\\s+/).filter(Boolean),l=D.samples.filter(s=>q.every(w=>words(s).includes(w)));$('#plist').innerHTML=l.length?l.map(s=>'<button type="button" data-pick="'+s.id+'" aria-pressed="'+(s.id===liked)+'"><img src="'+s.thumb+'" width="400" height="250" alt="" loading="lazy">'+s.type+'<span>'+s.cats[0]+'</span></button>').join(''):'<p>Nothing matches. Try another word, or choose “I want something different”.</p>'};
$('#chosen').addEventListener('click',e=>{if(e.target.id==='pickBtn'){$('#find').value='';show();$('#picker').showModal();document.body.style.overflow='hidden'}});
$('#picker').addEventListener('close',()=>{document.body.style.overflow='';$('#pickBtn').focus()});
$('#picker').addEventListener('click',e=>{const b=e.target.closest('[data-pick]');if(b)choose(b.dataset.pick);if(b||e.target.id==='pkx'||e.target.id==='picker')$('#picker').close()});
$('#find').addEventListener('input',show);
addEventListener('click',e=>{const w=e.target.closest('[data-want]');if(w){choose(w.dataset.want);$('#ask').scrollIntoView();$('#send').focus({preventScroll:true})}});
if(!D.wa)$('#send').addEventListener('click',async()=>{try{await navigator.clipboard.writeText($('#msg').textContent);$('#done').textContent='Copied. Now paste it in your WhatsApp chat with us.'}catch{getSelection().selectAllChildren($('#msg'));$('#done').textContent='The message is selected. Copy it, then paste it in WhatsApp.'}});
// Personal links: add ?for=Sana%20Bakery&show=parat to open with a name filled in and that sample first.
const q=new URLSearchParams(location.search);if(q.get('for'))name.value=clean(q.get('for'));
const first=q.get('show')&&document.getElementById(q.get('show')),lead=first?.matches('.band');if(lead)$('#bar').after(first);
all=$$('.band');choose(lead?first.id:'');lay();
// ?cat=real-estate opens one kind of business.
const ct=(q.get('cat')||'').toLowerCase().replace(/ /g,'-'),hit=ct&&$$('[data-c]').find(b=>b.dataset.c.toLowerCase().replace(/ /g,'-')===ct);if(hit)only(hit.dataset.c,true);
draw();document.fonts?.ready.then(draw);let w=innerWidth;addEventListener('resize',()=>{if(innerWidth!==w){w=innerWidth;$$('.band:not([hidden]) .mark,.stage .mark').forEach(fit)}});
}
</script>
</body>
</html>
`;
rmSync('dist', { recursive: true, force: true }); mkdirSync('dist/shots', { recursive: true }); for (const k of used) copyFileSync(/-(800|400)$/.test(k) ? `small/${k}.webp` : `shots/${k}.webp`, `dist/shots/${k}.webp`);
cpSync('fonts', 'dist/fonts', { recursive: true, filter: (f) => !f.endsWith('.css') }); mkdirSync('dist/cats'); for (const c of cats) copyFileSync(`cats/${slug(c)}.webp`, `dist/cats/${slug(c)}.webp`);
writeFileSync('dist/index.html', html); console.log((html.length / 1e3).toFixed(0) + ' KB page, ' + SAMPLES.length + ' websites');
