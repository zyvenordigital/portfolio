(()=>{'use strict';
const S=window.SHOP,CARS=window.CARS,TRIPS=window.TRIPS,$=id=>document.getElementById(id);
const rs=n=>'Rs '+Math.round(n).toLocaleString('en-PK');
const forName=(new URLSearchParams(location.search).get('for')||'').trim().slice(0,28);
const NAME=forName||S.name;
document.querySelectorAll('[data-name]').forEach(e=>e.textContent=NAME);
if(forName){document.querySelector('[data-tag]').textContent=/rent|car|travel|tour/i.test(forName)?'':S.tag;document.title=NAME+': see the road and the fare first';}
const wa=t=>'https://wa.me/'+S.whatsapp+'?text='+encodeURIComponent(t);
$('topWa').href=$('footWa').href=wa('Assalam o Alaikum '+NAME+', I want to rent a car.');

let trip=TRIPS[1],car=CARS[0],filter='All',ownDates=false;
const iso=d=>new Date(d-d.getTimezoneOffset()*6e4).toISOString().slice(0,10);
const day=n=>{const d=new Date();d.setDate(d.getDate()+n);return iso(d)};
const from=$('from'),to=$('to'),today=day(0);
from.min=to.min=today;from.value=day(1);to.value=day(1);

const why=(c,t)=>c.level>=t.level?'':(t.level===3?'This road needs a 4x4.':'This car sits low for that road.');
const nDays=()=>{const a=Date.parse(from.value),b=Date.parse(to.value);return a&&b&&b>=a?Math.round((b-a)/864e5)+1:0};
const selfOK=()=>car.self&&trip.self;
const driver=()=>document.querySelector('[name=drv]:checked').value;

function fare(){
  const d=nDays();if(!d)return null;
  const km=trip.km?trip.km*2+40*Math.max(0,d-1):80*d;
  const lines=[[car.name+', '+d+(d>1?' days':' day'),car.rate*d]];
  if(driver()==='with'&&trip.km&&d>1)lines.push(['Driver nights, '+(d-1),S.driverNight*(d-1)]);
  lines.push(['Fuel, about '+km+' km at Rs '+S.fuelPrice+' a litre',Math.round(km/car.kmpl*S.fuelPrice/100)*100]);
  return{d,km,lines,total:lines.reduce((s,l)=>s+l[1],0)};
}
function money(){
  const self=document.querySelector('[value=self]');
  self.disabled=!selfOK();if(self.disabled&&self.checked)document.querySelector('[value=with]').checked=true;
  const f=fare();
  $('fare').textContent=f?rs(f.total):'';
  $('days').textContent=!f?'Choose a return date on or after the start date.':'About, for '+f.d+(f.d>1?' days':' day');
  const dl=$('lines');dl.textContent='';
  (f?f.lines:[]).forEach(([a,b])=>{const r=document.createElement('div'),t=document.createElement('dt'),v=document.createElement('dd');t.textContent=a;v.textContent=rs(b);r.append(t,v);dl.append(r)});
  const m=+(from.value.slice(5,7)),cold=m===12||m<=3;
  $('winter').textContent=cold&&trip.winter?trip.winter:'';
  const w=why(car,trip),fit=$('fit');
  let text=w?w+' Try the Fortuner or Prado.':trip.km?'Suits the road to '+(trip.short||trip.name)+'.':'Good for city work.';
  if(!w&&trip.level===3&&car.level===3)text='Built for the road to '+trip.name+'.';
  if(!w&&f&&f.d<trip.days)text='Plan at least '+trip.days+' days for '+(trip.short||trip.name)+'.';
  if(!w&&cold&&trip.id==='naran')text='Naran is usually closed by snow now. Ask us first.';
  fit.textContent=text;fit.classList.toggle('no',!!w||(f&&f.d<trip.days)||(cold&&trip.id==='naran'));
}
function replay(el,cls){el.classList.remove(cls);void el.offsetWidth;el.classList.add(cls)}
function showCar(anim){
  const img=$('heroCar');img.src='img/'+car.id+'.webp';img.alt=car.name;
  if(anim){replay(img,'in');replay($('asphalt'),'roll')}
  $('carName').textContent=car.name;
  $('carFacts').textContent=car.seats+' seats, '+car.bags+' bags, '+rs(car.rate)+' a day';
  money();fleet();
}
function showTrip(user){
  [...$('trips').querySelectorAll('button')].forEach(b=>b.setAttribute('aria-pressed',b.dataset.id===trip.id));
  $('bigName').textContent=trip.id==='city'?'Islamabad':(trip.short||trip.name);
  if(user){
    const d=ownDates?Math.max(nDays()||1,trip.days):trip.days,s=new Date(from.value||day(1));s.setDate(s.getDate()+d-1);to.value=iso(s);
    if(why(car,trip))car=CARS.find(c=>c.level>=trip.level&&c.seats>=car.seats)||CARS.find(c=>c.level>=trip.level);
  }
  $('rh').textContent=trip.km?'The road to '+(trip.short||trip.name):'A day in the city';
  $('roadNote').textContent=trip.note;
  const p=$('placeImg');p.src='img/to-'+trip.id+'.webp';p.alt=trip.km?trip.name:'Faisal Mosque, Islamabad';
  $('fKm').textContent=trip.km?trip.km+' km':'80 km a day';
  $('fTime').textContent=trip.time;
  $('fHigh').textContent=Math.max(...trip.road.map(r=>r[1])).toLocaleString('en')+' m';
  $('fDays').textContent=trip.days+(trip.days>1?' days':' day');
  $('scrub').value=0;profile();showCar(user);
}

/* ---- road profile ---- */
const NS='http://www.w3.org/2000/svg';
const mk=(t,a,text)=>{const e=document.createElementNS(NS,t);for(const k in a)e.setAttribute(k,a[k]);if(text!=null)e.textContent=text;return e};
let pts=[],marker;
function profile(){
  const svg=$('prof'),W=svg.clientWidth||900,H=svg.clientHeight||260,pad=34,end=trip.road.at(-1)[0];
  const top=Math.max(2600,...trip.road.map(r=>r[1]));
  svg.setAttribute('viewBox',`0 0 ${W} ${H}`);svg.textContent='';
  pts=trip.road.map(([km,m,n])=>({x:pad+(W-pad*2)*km/end,y:H-34-(H-100)*m/top,km,m,n}));
  const d=pts.map((p,i)=>(i?'L':'M')+p.x+' '+p.y).join('');
  svg.append(mk('path',{class:'ground',d:d+`L${pts.at(-1).x} ${H}L${pts[0].x} ${H}Z`}),mk('path',{class:'way',d}));
  let lastX=-999;
  pts.forEach((p,i)=>{
    const last=i===pts.length-1;
    svg.append(mk('circle',{class:'stop',cx:p.x,cy:p.y,r:5}));
    if(i&&!last&&(p.x-lastX<96||pts.at(-1).x-p.x<96))return;
    lastX=p.x;const a=i===0?'start':last?'end':'middle';
    svg.append(mk('text',{x:p.x,y:H-8,'text-anchor':a},p.n));if(i)svg.append(mk('text',{class:'alt',x:p.x,y:p.y-(last?34:14),'text-anchor':a},p.m.toLocaleString('en')+' m'));
  });
  marker=mk('g',{});
  marker.append(mk('path',{d:'M-24-8v-8l7-2 7-9h18l9 9 8 2v8z',fill:'#fff'}),mk('path',{d:'M-8-24h7v7h-13zM2-24h6l6 7H2z',fill:'#22282a'}),
    mk('circle',{cx:-13,cy:-7,r:6,fill:'#0f1613',stroke:'#fff','stroke-width':2}),mk('circle',{cx:14,cy:-7,r:6,fill:'#0f1613',stroke:'#fff','stroke-width':2}));
  svg.append(marker);
  svg.setAttribute('aria-label','Height of the road: '+trip.road.map(r=>r[2]+' '+r[1]+' metres').join(', ')+'.');
  drive();
}
function drive(){
  const end=trip.road.at(-1)[0],km=end*$('scrub').value/1000;
  let i=1;while(i<pts.length-1&&pts[i].km<km)i++;
  const a=pts[i-1],b=pts[i],t=(km-a.km)/(b.km-a.km||1);
  const x=a.x+(b.x-a.x)*t,y=a.y+(b.y-a.y)*t,ang=Math.max(-30,Math.min(30,Math.atan2(b.y-a.y,b.x-a.x)*180/Math.PI));
  marker.setAttribute('transform',`translate(${x} ${y}) rotate(${ang})`);
  const near=t<.5?a:b,m=Math.round((a.m+(b.m-a.m)*t)/10)*10;
  const msg=Math.round(km)+' km gone, '+m.toLocaleString('en')+' m high, near '+near.n+'.';
  $('now').textContent=msg;$('scrub').setAttribute('aria-valuetext',msg);
}

/* ---- fleet ---- */
const FILTERS={All:()=>true,'For this trip':c=>c.level>=trip.level,'6 seats or more':c=>c.seats>=6,'4x4':c=>c.type==='4x4','Self-drive':c=>c.self};
function fleet(){
  const ul=$('fleet');ul.textContent='';
  CARS.filter(FILTERS[filter]).forEach(c=>{
    const li=document.createElement('li');if(c===car)li.className='sel';
    li.innerHTML=`<img src="img/${c.id}.webp" alt="" loading="lazy"><h3>${c.name}</h3><p class="meta">${c.seats} seats, ${c.bags} bags, ${c.self?'driver or self-drive':'with driver only'}</p><p class="price">${rs(c.rate)} <small>a day</small></p><button type="button">${c===car?'Chosen':'Choose'}<span class="sr"> ${c.name}</span></button>`;
    li.querySelector('button').onclick=()=>{car=c;showCar(true);document.querySelector('.stage').scrollIntoView({block:'center'});$('next').focus({preventScroll:true})};
    ul.append(li);
  });
}
Object.keys(FILTERS).forEach(k=>{const b=document.createElement('button');b.type='button';b.textContent=k;b.setAttribute('aria-pressed',k===filter);b.onclick=()=>{filter=k;[...$('filters').children].forEach(x=>x.setAttribute('aria-pressed',x===b));fleet()};$('filters').append(b)});

TRIPS.forEach(t=>{const li=document.createElement('li'),b=document.createElement('button');b.type='button';b.dataset.id=t.id;b.innerHTML=`<span>${t.short||t.name}</span><small>${t.km||''}</small>`;b.onclick=()=>{trip=t;showTrip(true)};li.append(b);$('trips').append(li)});
window.PACKAGES.forEach(p=>{const li=document.createElement('li');li.innerHTML=`<h3>${p.name}</h3><p>${p.text}</p><p>${p.price}</p><a target="_blank" rel="noopener">Ask<span class="sr"> about ${p.name}</span></a>`;li.querySelector('a').href=wa('Assalam o Alaikum '+NAME+'. '+p.msg+' ('+p.price+')');$('packs').append(li)});
const step=n=>{car=CARS[(CARS.indexOf(car)+n+CARS.length)%CARS.length];showCar(true)};
$('prev').onclick=()=>step(-1);$('next').onclick=()=>step(1);
$('scrub').oninput=drive;
from.onchange=()=>{ownDates=true;if(to.value<from.value)to.value=from.value;to.min=from.value;money()};
to.onchange=()=>{ownDates=true;money()};
document.querySelectorAll('[name=drv]').forEach(r=>r.onchange=money);
$('book').onsubmit=e=>{
  e.preventDefault();const f=fare(),err=$('err');
  if(!f||from.value<today){err.textContent='Choose a start date from today, and a return date after it.';from.focus();return}
  err.textContent='';
  const msg=['Assalam o Alaikum '+NAME+', I want to book:','Trip: '+trip.name,'Car: '+car.name+(driver()==='self'?' (self-drive)':' with driver'),'Dates: '+from.value+' to '+to.value+' ('+f.d+(f.d>1?' days)':' day)'),'Pick-up: '+($('place').value.trim()||'I will tell you'),'Estimate on website: '+rs(f.total),'Please confirm.'].join('\n');
  window.open(wa(msg),'_blank','noopener');
};
let t;addEventListener('resize',()=>{clearTimeout(t);t=setTimeout(profile,150)});
showTrip(false);
})();
