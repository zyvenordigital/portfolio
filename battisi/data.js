/* ====== CHANGE THESE FOR EACH CLINIC ====== */
export const CLINIC={name:'Battisi',urdu:'بتیسی',area:'Johar Town, Lahore',address:'Main Boulevard, Johar Town, Lahore',whatsapp:'923141949269',phone:'0314 1949269',
 open:{0:null,1:[11,21],2:[11,21],3:[11,21],4:[11,21],5:[15,21],6:[11,21]},/* Sunday closed, Friday from 3 pm */
 checkup:1500};
/* sample prices in rupees */
export const PRICES=[
 ['check','Check-up and X-ray',1500,'20 minutes'],['polish','Scaling and polish',6000,'40 minutes'],['filling','Filling',5000,'30 minutes, each tooth'],['rct','Root canal',18000,'2 visits, each tooth'],
 ['crown','Zirconia crown',28000,'2 visits, each tooth'],['out','Tooth removal',4000,'30 minutes'],['wisdom','Wisdom tooth removal',15000,'1 hour'],['white','Whitening',25000,'1 hour'],['implant','Implant with crown',130000,'3 to 6 months'],['denture','Full denture',45000,'4 visits, each jaw']];
export const BRACES={metal:{n:'Metal braces',p:120000,m:18},ceramic:{n:'Ceramic braces',p:180000,m:18},clear:{n:'Clear aligners',p:280000,m:14}};
/* ========================================== */
export const rs=n=>'Rs '+n.toLocaleString('en-PK');
const KIND=['front tooth','second front tooth','pointed tooth','first small molar','second small molar','first big molar','second big molar','wisdom tooth'];
export const toothName=no=>{const q=no/10|0,i=no%10-1;return `${q<3?'Upper':'Lower'} ${q===1||q===4?'right':'left'}, ${KIND[i]}`};
export const hour=h=>{const m=Math.round(h%1*60);h=h|0;return `${(h+11)%12+1}:${String(m).padStart(2,'0')} ${h<12?'am':'pm'}`};
export const KEY='battisi-visits';
export const load=()=>{try{return JSON.parse(localStorage.getItem(KEY))||[]}catch{return[]}};
export const save=v=>{try{localStorage.setItem(KEY,JSON.stringify(v))}catch{}};
export const day=d=>`${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,'0')}-${String(d.getDate()).padStart(2,'0')}`;
export const clinicName=()=>(new URLSearchParams(location.search).get('for')||'').trim().slice(0,32)||CLINIC.name;
