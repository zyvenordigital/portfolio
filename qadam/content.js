/* ===== CLIENT CONTENT: change names, prices, rooms and words here ===== */
const SITE={
  name:'Qadam',               // ?for=Client%20Name replaces it
  whatsapp:'923141949269',    // country code first, no plus sign
  note:'Design sample by Zyvenor Digital. Qadam is a concept seller and this house is computer made. Sizes match the model; the price and terms are examples.'
};
const HOUSE={title:'Courtyard house, 1 kanal',place:'DHA Phase 6, Lahore',price:'Rs 8.5 crore',status:'For sale'};   // status: 'For sale' or 'Sold'
/* rooms: name, size in feet, one line, and the plan rectangle in metres [left, right, front, back] */
const ROOMS=[
  {id:'street', name:'The street',    size:'49 ft front',     text:'Brick, timber, and a lit jaali beside the gate.',                 at:[-7.5,7.5,-3,0],img:'street'},
  {id:'garden', name:'Front garden',  size:'49 × 19 ft',      text:'Covered parking on the left. A small garden on the right.',       at:[-7.4,7.4,0.1,6],img:'path'},
  {id:'foyer',  name:'Entrance',      size:'10 × 10 ft',      text:'Open the front door and you already see the trees at the back.',  at:[-1.6,1.6,6.1,9.1],img:'door'},
  {id:'sehan',  name:'Sehan',         size:'21 × 22 ft',      text:'Open to the sky, with a tree, a pool and every room around it.',  at:[-3.3,3.3,9.2,15.9],img:'sehan'},
  {id:'bedroom',name:'Bedroom',       size:'12 × 21 ft',      text:'Slide the glass back and the sehan joins the room.',              at:[-7.2,-3.4,9.2,15.8],img:'bedroom'},
  {id:'lounge', name:'Lounge',        size:'23 × 23 ft',      text:'Seating for eight, with the back garden behind the glass.',       at:[-7.2,0,16,23.1],img:'lounge'},
  {id:'kitchen',name:'Kitchen and dining',size:'23 × 23 ft',  text:'A nine foot island, and a table for six by the window.',          at:[0,7.2,16,23.1],img:'kitchen'},
  {id:'stairs', name:'Stairs',        size:'20 steps',        text:'Low, wide steps with a light at every second one.',               at:[3.4,5.7,9.2,15.9],img:'stairs'},
  {id:'roof',   name:'Roof terrace',  size:'18 × 14 ft',      text:'Chai up here, with the whole neighbourhood at your feet.',        at:[1.6,7.3,4.7,9.1],img:'roof'}
];
const PAY=[['Token','Rs 5 lakh','Holds the house for 15 days. Returned if the papers are not right.'],['Agreement','20 percent','Signed with your lawyer present.'],['Transfer','The balance','Paid on the day the house moves to your name.']];
const PAPERS=['Allotment or transfer letter','Approved building plan','Completion certificate','No demand certificate','Paid electricity, gas and water bills'];
const TIMES=['11:00','14:00','17:00','20:00'];
