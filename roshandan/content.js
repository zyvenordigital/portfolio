/* ===== CLIENT CONTENT: change names, numbers, prices and photos here ===== */
const SITE={
  name:'Roshandan',            // shown everywhere; ?for=Client%20Name replaces it
  whatsapp:'923141949269',     // country code first, no plus sign
  note:'Design sample by Zyvenor Digital. The properties, prices and pictures are examples, and this is not the official website of any company.'
};
/* price is in rupees. deal: buy or rent. kind: house, flat, plot, shop */
const HOMES=[
  {id:'villa',deal:'buy',kind:'house',name:'Two kanal villa with pool',area:'Corner plot, park facing',price:145000000,img:'east',facts:['5 bedrooms','6 bathrooms','2 kanal'],text:'A long, low house around a pool. Glass on the garden side, a brick jaali that glows at night, and deep timber-lined roofs that keep the afternoon sun out.',more:['Living and dining open to the pool','Servant quarter with its own door','Parking for four cars','Solar-ready roof'],wide:1},
  {id:'ten',deal:'buy',kind:'house',name:'Ten marla brick house',area:'40 ft road, near mosque and market',price:42500000,img:'ten',facts:['4 bedrooms','5 bathrooms','10 marla'],text:'Brick frame, covered car porch and a stair behind a brick screen, so the house stays cool and private.',more:['Two kitchens','Covered porch for two cars','Separate drawing room door','Terrace on both floors']},
  {id:'five',deal:'buy',kind:'house',name:'Five marla house in a new row',area:'Gated street, ready to move',price:18500000,img:'five',facts:['3 bedrooms','4 bathrooms','5 marla'],text:'Three levels on a small plot, with a balcony off the main bedroom and a roof terrace.',more:['Car porch','Roof terrace','Gas, water and electricity connected','One year repair cover']},
  {id:'tower',deal:'rent',kind:'flat',name:'Two bedroom flat, seventh floor',area:'Main boulevard, lift and backup power',price:95000,img:'tower',facts:['2 bedrooms','2 bathrooms','1,150 sq ft'],text:'A bright flat with a full-width balcony, in a building with two lifts and backup power.',more:['Reserved parking','Two lifts','Backup power','Guard at the gate']},
  {id:'plot',deal:'buy',kind:'plot',name:'One kanal plot, 50 x 90 ft',area:'60 ft road, services laid',price:38500000,img:'plot',facts:['1 kanal','50 ft front','Possession open'],text:'A level plot with the boundary marked and services at the road. You can start building after the transfer.',more:['Boundary marked','Road, water and power laid','Possession open','Built houses on both sides']},
  {id:'plaza',deal:'rent',kind:'shop',name:'Ground floor shop in a new plaza',area:'Main market, front parking',price:180000,img:'plaza',facts:['620 sq ft','18 ft front','Sign space'],text:'A glass-front shop on the main road, with room for a sign above the door.',more:['Front parking','Three-phase power','Washroom inside','Shutter and glass front']}
];
const REEL=[
  {img:'inside',title:'Living room at dusk',text:'Both glass walls slide open to the garden.'},
  {img:'jaali',title:'The brick jaali at night',text:'Air and light come through. The street cannot see in.'},
  {img:'east',title:'From the garden',text:'Deep roofs shade the glass through the summer.'}
];
const PAPERS={
  'Society plot or house':['Allotment or transfer letter in the seller\'s name','Seller\'s CNIC matches the society record','No demand certificate, all dues cleared','Society\'s approval status with the development authority','Site visit with the plot number confirmed','Possession status in writing'],
  'Registry property':['Registry (sale deed) in the seller\'s name','Fresh fard from the land record centre','Mutation (intiqal) entered in the record','No loan or court case on the property','Approved building map and completion certificate','Utility bills paid to date'],
  'Flat':['Allotment or sub-lease in the seller\'s name','Builder\'s NOC for the transfer','Approved building plan','Maintenance dues cleared','Parking space written in the agreement','Utility meters in the flat\'s name']
};
const HOURS=[['0830','9:00 am'],['1230','12:30 pm'],['1600','4:00 pm'],['1730','5:30 pm'],['1815','6:30 pm']];
