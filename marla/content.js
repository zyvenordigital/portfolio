/* ===== CHANGE NAMES, PRICES, PEOPLE AND PLOTS HERE ===== */
const SHOP={name:'Marla',colony:'Gulbahar Town',agent:'Bilal',commission:1,goal:900000,   // commission in percent of the price; goal per month in rupees
  note:'Design sample by Zyvenor Digital. The colony, people, prices and phone numbers are invented. House photos are free stock photos from Unsplash. Everything you change is kept only in this browser.'};
const STAGES=['New','Visit','Offer','Token','Transfer','Sold'];
/* the blocks of the colony. size in marla (20 = 1 kanal), w and d = plot on the map */
const BLOCKS=[{id:'A',size:20,x:-1,z:-1,w:4.1,d:4.6,n:6},{id:'B',size:10,x:1,z:-1,w:3.05,d:4.6,n:8},{id:'C',size:5,x:-1,z:1,w:2.05,d:3.6,n:12},{id:'D',size:10,x:1,z:1,w:3.05,d:3.6,n:8}];
/* our listings. kind house or plot, price in rupees, good = what is special (park, corner, main) */
const LISTED=[
  {id:'A-3',kind:'house',price:92000000,beds:5,photo:1,good:['main'],owner:'Col. Rauf',days:12},
  {id:'A-9',kind:'house',price:78500000,beds:5,photo:2,good:['park'],owner:'Mrs Nighat',days:31},
  {id:'A-12',kind:'plot',price:31000000,good:['corner','main'],owner:'Usman Traders',days:5},
  {id:'A-19',kind:'house',price:104000000,beds:6,photo:5,good:['corner'],owner:'Dr Waqar',days:48},
  {id:'B-2',kind:'house',price:42500000,beds:4,photo:3,good:['main'],owner:'Tariq Mehmood',days:9},
  {id:'B-7',kind:'house',price:38900000,beds:4,photo:4,good:[],owner:'Shazia Anwar',days:22},
  {id:'B-13',kind:'plot',price:14500000,good:['park'],owner:'Haji Aslam',days:3},
  {id:'B-18',kind:'house',price:46500000,beds:5,photo:7,good:['corner','park'],owner:'Kamran Butt',days:16},
  {id:'B-27',kind:'house',price:35500000,beds:4,photo:9,good:[],owner:'Farah Siddiqui',days:64},
  {id:'C-4',kind:'house',price:19800000,beds:3,photo:8,good:[],owner:'Nadeem Akhtar',days:7},
  {id:'C-11',kind:'house',price:23500000,beds:4,photo:6,good:['main'],owner:'Saima Yousaf',days:14},
  {id:'C-17',kind:'plot',price:6900000,good:[],owner:'Rehan Ali',days:40},
  {id:'C-26',kind:'house',price:18200000,beds:3,photo:10,good:['park'],owner:'Mrs Kausar',days:19},
  {id:'C-38',kind:'plot',price:7400000,good:['corner'],owner:'Imran Sheikh',days:2},
  {id:'D-5',kind:'house',price:40500000,beds:4,photo:11,good:['park'],owner:'Adeel Rana',days:11},
  {id:'D-14',kind:'plot',price:13200000,good:[],owner:'Zubair & Sons',days:27},
  {id:'D-22',kind:'house',price:44000000,beds:5,photo:12,good:['corner'],owner:'Lubna Tariq',days:6},
  {id:'D-30',kind:'plot',price:15800000,good:['corner','main'],owner:'Haji Aslam',days:8}
];
/* day: 0 = today, -1 = yesterday, 2 = in two days */
const BUYERS=[
  {id:1,name:'Hamza Qureshi',phone:'0300 ••• 4120',kind:'house',size:10,max:43000000,good:['park'],from:'Facebook ad',last:0,note:'Moving from Karachi in March. Wife wants to see the kitchen first.'},
  {id:2,name:'Dr Ayesha Malik',phone:'0321 ••• 7765',kind:'house',size:20,max:95000000,good:['main'],from:'Referral',last:-1,note:'Pays cash. Needs parking for three cars.'},
  {id:3,name:'Sajid Mahmood',phone:'0333 ••• 0918',kind:'plot',size:5,max:7500000,good:[],from:'Walk-in',last:-6,note:'Overseas, back in Lahore until the 15th.'},
  {id:4,name:'Rabia & Omar',phone:'0345 ••• 2207',kind:'house',size:5,max:21000000,good:['park'],from:'Facebook ad',last:-2,note:'First home. Bank loan is approved.'},
  {id:5,name:'Naveed Iqbal',phone:'0301 ••• 5583',kind:'plot',size:10,max:16000000,good:['corner'],from:'Property portal',last:-3,note:'Wants to build and sell.'},
  {id:6,name:'Mrs Tahira Shah',phone:'0322 ••• 6641',kind:'house',size:10,max:47000000,good:['corner','park'],from:'Referral',last:0,note:'Selling her old house in Model Town first.'},
  {id:7,name:'Faisal Chaudhry',phone:'0312 ••• 3390',kind:'house',size:10,max:36000000,good:[],from:'Property portal',last:-9,note:'Asked for the final price of B-27.'},
  {id:8,name:'Asma Javed',phone:'0334 ••• 8152',kind:'plot',size:20,max:32000000,good:['main'],from:'Walk-in',last:-4,note:'Buying with her brother.'},
  {id:9,name:'Waseem Abbas',phone:'0315 ••• 7004',kind:'house',size:5,max:20000000,good:[],from:'Referral',last:-6,note:'Bought C-4.'},
  {id:10,name:'Khalida Noor',phone:'0336 ••• 1185',kind:'plot',size:10,max:14000000,good:[],from:'Walk-in',last:-12,note:'Bought D-14.'}
];
const DEALS=[{buyer:6,plot:'B-18',stage:3,since:-3},{buyer:2,plot:'A-3',stage:2,since:-2},{buyer:1,plot:'D-5',stage:1,since:-1},{buyer:4,plot:'C-26',stage:4,since:-5},{buyer:7,plot:'B-27',stage:2,since:-9},{buyer:5,plot:'D-30',stage:1,since:-3},{buyer:8,plot:'A-12',stage:0,since:-4},{buyer:9,plot:'C-4',stage:5,since:-6},{buyer:10,plot:'D-14',stage:5,since:-12}];
/* what to do. type: call, visit or money */
const TASKS=[
  {type:'call',buyer:7,day:-2,time:'11:00',text:'Tell him the final price of B-27',plot:'B-27'},
  {type:'visit',buyer:1,day:0,time:'11:30',text:'Show the house',plot:'D-5'},
  {type:'visit',buyer:5,day:0,time:'13:00',text:'Show the corner plot',plot:'D-30'},
  {type:'visit',buyer:2,day:0,time:'16:30',text:'Second visit with her architect',plot:'A-3'},
  {type:'money',buyer:6,day:0,time:'18:00',text:'Collect the token receipt',plot:'B-18'},
  {type:'call',buyer:3,day:1,time:'10:00',text:'Send him two 5 marla plots',plot:'C-38'},
  {type:'money',buyer:4,day:2,time:'12:00',text:'Transfer at the society office',plot:'C-26'},
  {type:'call',buyer:8,day:3,time:'17:00',text:'Ask if her brother has decided',plot:'A-12'}
];
/* commission earned in the last eleven months, oldest first, in rupees */
const EARNED=[420000,610000,380000,745000,905000,560000,820000,1040000,690000,880000,1130000];
/* closed so far, by where the buyer came from: [people, bought] */
const SOURCES={'Facebook ad':[64,5],'Property portal':[41,2],'Walk-in':[23,4],'Referral':[17,7]};
