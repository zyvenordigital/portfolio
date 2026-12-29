/* ===== DUKAAN KI MALOOMAT: change the shop here ===== */
const SHOP={
  name:'Subah Bakery',            // ?for=Shop%20Name replaces it in the demo
  whatsapp:'923141949269',        // orders arrive here. Country code first, no plus sign
  phone:'+923141949269',          // the call button
  open:7, close:23,               // 24 hour clock, Pakistan time
  delivery:50, freeOver:1000, least:300,   // rupees
  minutes:'30 se 45 minute',
  area:'Dukaan se 3 km tak',
  sheet:'',                       // link to the owner's published Google Sheet (CSV). Empty = prices below
  note:'Demo website, Zyvenor Digital. Qeematein, delivery aur auqaat misal ke taur par hain.'
};
/* id, page, name, Urdu name, unit, price */
const ITEMS=[
  ['doodh','saman','Doodh','دودھ','1 litre',220],
  ['anday','saman','Anday','انڈے','1 darjan',280],
  ['doubleroti','saman','Double roti','ڈبل روٹی','Chhoti',130],
  ['dahi','saman','Dahi','دہی','1 kilo',260],
  ['papay','saman','Papay','پاپے','1 packet',180],
  ['bun','saman','Bun','بن','4 adad',120],
  ['biscuit','saman','Nan khatai','نان خطائی','250 gram',250],
  ['sandwich','saman','Chicken sandwich','سینڈوچ','1 adad',150],
  ['chai','chai','Doodh patti chai','چائے','1 cup',80],
  ['paratha','chai','Sada paratha','پراٹھا','1 adad',70],
  ['aloo','chai','Aloo paratha','آلو پراٹھا','1 adad',130],
  ['anda','chai','Anda paratha','انڈا پراٹھا','1 adad',150],
  ['omelette','chai','Masala omelette','آملیٹ','2 andon ka',140]
];
/* one tap adds all of these */
const SET={name:'Do logon ka nashta',has:{paratha:2,omelette:1,chai:2}};
