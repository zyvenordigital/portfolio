/* ===== CHANGE THE BUSINESS, PEOPLE, ANSWERS AND ADS HERE ===== */
const SHOP={name:'Rabta',shop:'Roshan Solar',agent:'Abdullah',city:'Multan',
  note:'Design sample by Zyvenor Digital, shown with an invented solar company. People, messages and numbers are examples. Everything you change is kept only in this browser. A real one can receive messages from your ads by itself.'};
/* Ready answers. words = if the last message has one of these, this answer is offered first. {name} {shop} {agent} {worth} are filled in. */
const ANSWERS=[
  {id:'price',name:'Price',words:['price','kitna','kitne','rate','cost','lakh','quotation'],text:'Assalam o Alaikum {name}! Aap ke system ka andaza {worth} hai, panels, inverter aur fitting ke saath. Pakki price ke liye hum chhat dekhte hain, is ka koi charge nahi. Kal shaam 5 baje theek rahega?'},
  {id:'qist',name:'Instalments',words:['qist','kist','installment','instalment','easy'],text:'Ji {name}, 6 aur 12 mahine ki qistein ho sakti hain. Aadhi raqam fitting par, baqi har mahine. Aap 6 mahine chahenge ya 12?'},
  {id:'warranty',name:'Warranty',words:['warranty','guarantee','garanti','kharab'],text:'{name}, panels par 12 saal aur inverter par 5 saal ki company warranty hai. Koi masla ho to hamari team {shop} se khud aati hai. Kya main aap ko warranty card ki photo bhej doon?'},
  {id:'place',name:'Address',words:['kahan','address','location','office','dukaan'],text:'{name}, hamara office Bosan Road, Multan par hai, subah 10 se raat 8 baje tak. Aap aaj aa rahe hain ya kal? Main chai ke saath intezar karunga.'},
  {id:'first',name:'First hello',words:[],text:'Assalam o Alaikum {name}! Main {agent}, {shop} se. Aap ka mahine ka bijli ka bill kitna aata hai? Main usi hisaab se sahi system bata deta hoon.'},
  {id:'soft',name:'Gentle reminder',words:[],text:'{name}, umeed hai aap theek hain. Aap ne solar ke baare mein poocha tha. Koi sawal reh gaya ho to bata dein, main yahin hoon.'},
  {id:'offer',name:'Easy next step',words:[],text:'{name}, agar abhi faisla mushkil hai to pehle sirf chhat dikha dein. Muft hai aur 20 minute lagte hain. Jumma ya hafta, kaunsa din theek hai?'},
  {id:'last',name:'Last message',words:[],text:'{name}, main aap ko baar baar tang nahi karna chahta. Jab bhi solar lagwana ho, isi number par message kar dein. Allah Hafiz, {agent}'}
];
/* chat: [0 = they wrote, 1 = we wrote, the words, hours ago]. due: days from today */
const PEOPLE=[
  {name:'Asif Raza',city:'Multan',worth:890000,ad:'Bijli ka bill',due:0,chat:[[0,'Assalam o Alaikum, 7 kW ka kitna price hai?',.4]]},
  {name:'Mrs Saadia Khan',city:'Bahawalpur',worth:1250000,ad:'Bijli ka bill',due:0,chat:[[0,'Hamare ghar 3 AC hain, 10 kW theek rahega?',26],[1,'Ji bilkul, 10 kW par 3 AC aaram se chalenge.',25],[0,'Qist par mil sakta hai?',2]]},
  {name:'Ghulam Abbas',city:'Khanewal',worth:2400000,ad:'Tube well',due:0,chat:[[0,'Tube well ke liye 20 HP ka system chahiye',52],[1,'Ji, 20 HP ke liye taqreeban 24 lakh. Zameen kahan hai?',50],[0,'Khanewal road par. Warranty kitni hai?',20]]},
  {name:'Hina Tariq',city:'Multan',worth:640000,ad:'Free survey',due:0,chat:[[0,'Free survey kab hota hai?',30],[1,'Aap kal shaam 5 baje free hain?',29]]},
  {name:'Kashif Mehmood',city:'Muzaffargarh',worth:780000,ad:'Bijli ka bill',due:0,chat:[[0,'5 kW aur 7 kW mein kya farq hai',98],[1,'7 kW par 2 AC, 5 kW par 1 AC. Quotation bhej di hai.',96]]},
  {name:'Dr Imran Haider',city:'Multan',worth:3100000,ad:'Referral',due:0,chat:[[0,'Clinic aur ghar dono ke liye quotation chahiye',150],[1,'Doctor sahib quotation bhej di hai: clinic 18 lakh, ghar 13 lakh.',146],[0,'Shukriya, dekh kar batata hoon',145],[1,'Ji zaroor, main intezar karunga.',144]]},
  {name:'Bushra Naz',city:'Vehari',worth:560000,ad:'Free survey',due:0,chat:[[0,'Info please',220],[1,'Assalam o Alaikum! Aap ka mahine ka bill kitna hai?',219],[1,'Bushra sahiba, koi sawal ho to bata dein.',120]]},
  {name:'Rana Shoaib',city:'Lodhran',worth:1800000,ad:'Tube well',due:0,chat:[[0,'Rate zyada hai, doosri company 16 lakh keh rahi hai',340],[1,'Rana sahib, un ke panels ki warranty zaroor pooch lein.',338]]},
  {name:'Noman Yousaf',city:'Multan',worth:720000,ad:'Bijli ka bill',due:1,chat:[[0,'Kal chhat dekhne aa jayein, 4 baje',8],[1,'Ji 4 baje pohanch jayenge.',7]]},
  {name:'Ayesha Rehman',city:'Multan',worth:940000,ad:'Referral',due:2,chat:[[0,'Husband se baat kar ke bataungi',46],[1,'Ji zaroor, jumme ko message karun?',45],[0,'Theek hai',44]]},
  {name:'Malik Farooq',city:'Mailsi',worth:1500000,ad:'Tube well',due:3,chat:[[0,'Gandum ki katai ke baad lagwana hai',200],[1,'Theek hai Malik sahib, main yaad rakhunga.',199]]},
  {name:'Sana Iqbal',city:'Multan',worth:460000,ad:'Free survey',due:5,chat:[[0,'Abhi ghar ban raha hai',290],[1,'Chhat pad jaye to bata dein.',288]]}
];
/* finished months, by ad: money spent, people who wrote, people who bought, sales in rupees */
const ADS={'Bijli ka bill':[36000,58,9,7900000],'Tube well':[24000,21,5,9600000],'Free survey':[42000,74,3,1950000],'Referral':[0,16,6,6400000]};
/* people answered within an hour: [people, bought]; answered later: [people, bought] */
const SPEED=[[61,17],[108,6]];
