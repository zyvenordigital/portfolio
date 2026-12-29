/* ===== CHANGE TRIPS, PEOPLE AND PRICES HERE ===== */
const SHOP={name:'Safar',agent:'Usman',phone:'0300 ••• 5512',
  note:'Design sample by Zyvenor Digital. The travel agency, travellers, prices and flights are invented. Everything you change is kept only in this browser. Never put real passports in a sample; a real one keeps them behind a login.'};
const PAPERS=['Passport','Photo','Visa','Ticket','Vaccine card'];
/* day: days from today. fam: [name of the family head, phone, paid in rupees, [person, m or f, papers, months the passport stays valid]]
   papers: one number each for PAPERS. 0 = missing, 1 = here, 2 = checked */
const TRIPS=[
  {id:'UM-41',to:'Jeddah',name:'Umrah, 15 nights',day:9,time:'03:40',seats:14,price:285000,hotel:'Makkah hotel, 450 m from the Haram',fam:[
    ['Rafiq Ahmed','0301 ••• 2214',855000,[['Rafiq Ahmed','m','22222'],['Shamim Akhtar','f','22222'],['Zain Rafiq','m','22212']]],
    ['Bilal Hussain','0333 ••• 8841',400000,[['Bilal Hussain','m','22020'],['Mehwish Bilal','f','20010']]],
    ['Haji Karam Din','0345 ••• 1127',570000,[['Haji Karam Din','m','22222',4],['Zubaida Bibi','f','22222']]],
    ['Farhan Ali','0312 ••• 9930',285000,[['Farhan Ali','m','22222']]],
    ['Tahir Mahmood','0300 ••• 6673',700000,[['Tahir Mahmood','m','22222'],['Rukhsana Tahir','f','22222'],['Hira Tahir','f','21222']]],
    ['Saleem Akram','0321 ••• 4456',285000,[['Saleem Akram','m','22220']]]]},
  {id:'BK-12',to:'Baku',name:'Family tour, 6 nights',day:17,time:'14:15',seats:10,price:215000,hotel:'Old City hotel, 4 star',fam:[
    ['Danish Iqbal','0334 ••• 7718',430000,[['Danish Iqbal','m','22222'],['Sara Danish','f','22222']]],
    ['Omer Farooq','0302 ••• 3345',500000,[['Omer Farooq','m','22120'],['Nida Omer','f','22120'],['Ayaan Omer','m','21020']]]]},
  {id:'IS-08',to:'Istanbul',name:'City and Cappadocia, 8 nights',day:26,time:'06:05',seats:12,price:365000,hotel:'Sultanahmet hotel, 4 star',fam:[
    ['Dr Kamal Shah','0336 ••• 9021',730000,[['Dr Kamal Shah','m','22100'],['Lubna Kamal','f','22100']]],
    ['Adnan Sheikh','0315 ••• 5567',200000,[['Adnan Sheikh','m','21000']]],
    ['Maria Yousaf','0322 ••• 1908',365000,[['Maria Yousaf','f','22100']]]]},
  {id:'UM-42',to:'Madinah',name:'Ramadan Umrah, 21 nights',day:43,time:'22:30',seats:20,price:495000,hotel:'Makkah and Madinah hotels, 5 star',fam:[
    ['Ch Nazir','0300 ••• 7789',990000,[['Ch Nazir','m','22000'],['Naseem Nazir','f','22000']]],
    ['Imtiaz Ahmed','0344 ••• 2360',300000,[['Imtiaz Ahmed','m','11000'],['Kausar Imtiaz','f','10000'],['Ali Imtiaz','m','00000']]]]},
  {id:'DX-20',to:'Dubai',name:'Long weekend, 4 nights',day:3,time:'09:50',seats:4,price:145000,hotel:'Deira hotel, 4 star',fam:[
    ['Hamid Raza','0313 ••• 6612',290000,[['Hamid Raza','m','22222'],['Iqra Hamid','f','22222']]],
    ['Waleed Khan','0331 ••• 4090',290000,[['Waleed Khan','m','22222'],['Sana Waleed','f','22222']]]]}
];
/* rooms at the hotel for each trip: beds in each room. Trips not listed get rooms for two. */
const ROOMS={'UM-41':[3,3,2,2,2,2],'BK-12':[3,2,2],'IS-08':[2,2,2],'UM-42':[4,3,2,2],'DX-20':[2,2]};
/* price of one person: flight + nights x bed price. bed price depends on the stars and on how many share a room */
const QUOTE={flight:{Umrah:142000,Baku:98000,Istanbul:165000,Dubai:62000},night:{3:9500,4:16500,5:31000},visa:{Umrah:38000,Baku:9000,Istanbul:26000,Dubai:21000}};
const ASKS=[
  {name:'Naila Aslam',phone:'0335 ••• 7021',want:'Umrah',people:4,nights:15,stars:4,share:4,said:'Ammi abbu ke saath Umrah karna hai, hotel Haram ke qareeb ho'},
  {name:'Junaid Tariq',phone:'0307 ••• 3318',want:'Baku',people:2,nights:6,stars:4,share:2,said:'Honeymoon package chahiye February mein'},
  {name:'Mrs Rehana Bashir',phone:'0341 ••• 8806',want:'Umrah',people:2,nights:21,stars:3,share:2,said:'Sab se sasta package kaunsa hai?'},
  {name:'Fahad Mirza',phone:'0320 ••• 5174',want:'Istanbul',people:5,nights:8,stars:4,share:3,said:'5 dost, budget 3 lakh per person'}
];
