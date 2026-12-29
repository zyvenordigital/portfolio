/* ===== CHANGE THESE FOR EACH CLIENT ===== */
window.SHOP = {
  name: 'Rawana', tag: 'Rent a car', city: 'Islamabad',
  whatsapp: '',            // e.g. '923001234567'. Empty = WhatsApp asks who to send to
  fuelPrice: 260,          // rupees per litre, sample figure
  driverNight: 2500        // driver's stay and food, per night out of city
};
/* rate = rupees per day without fuel. level: 1 motorway and city, 2 also northern tarmac, 3 also rough mountain road */
window.CARS = [
  {id:'corolla',  name:'Toyota Corolla',  type:'Sedan', seats:4, bags:3, rate:8000,  kmpl:13,  level:2, self:true},
  {id:'civic',    name:'Honda Civic',     type:'Sedan', seats:4, bags:3, rate:11000, kmpl:12,  level:1, self:true},
  {id:'swift',    name:'Suzuki Swift',    type:'Small', seats:4, bags:2, rate:5500,  kmpl:16,  level:1, self:true},
  {id:'voxy',     name:'Toyota Voxy',     type:'Family',seats:7, bags:3, rate:14000, kmpl:11,  level:2, self:false},
  {id:'fortuner', name:'Toyota Fortuner', type:'4x4',   seats:6, bags:4, rate:24000, kmpl:8.5, level:3, self:false},
  {id:'prado',    name:'Toyota Prado',    type:'4x4',   seats:6, bags:4, rate:26000, kmpl:8,   level:3, self:false},
  {id:'revo',     name:'Toyota Hilux Revo',type:'4x4',  seats:4, bags:5, rate:18000, kmpl:10,  level:3, self:false}
];
/* road: [km from Islamabad, height in metres, place]. Distances and heights are rounded. */
window.TRIPS = [
  {id:'city',   name:'Islamabad and Pindi', short:'In the city', km:0,   time:'10-hour day', days:1, level:1, self:true,
   note:'Office runs, shopping, airport and family events. 10 hours and 80 km a day.',
   road:[[0,540,'Blue Area'],[18,510,'Saddar'],[35,540,'Airport'],[60,600,'Margalla'],[80,540,'Home']]},
  {id:'murree', name:'Murree', km:65,  time:'2 hours', days:1, level:1, self:true,
   note:'Short climb on the expressway. In snow, take a 4x4.', winter:'Snow is likely. We fit chains and may ask you to take a 4x4.',
   road:[[0,540,'Islamabad'],[14,640,'Bhara Kahu'],[38,1400,'Lower Topa'],[52,1900,'Jhika Gali'],[65,2290,'Murree']]},
  {id:'lahore', name:'Lahore', km:375, time:'4 to 5 hours', days:1, level:1, self:true,
   note:'Motorway all the way. Tolls are extra.', winter:'Fog can close the motorway at night. Start after sunrise.',
   road:[[0,540,'Islamabad'],[90,480,'Chakri'],[135,700,'Kallar Kahar'],[190,220,'Bhera'],[290,200,'Pindi Bhattian'],[375,217,'Lahore']]},
  {id:'swat',   name:'Kalam, Swat', short:'Swat', km:360, time:'8 hours', days:3, level:2, self:false,
   note:'Motorway to Swat, then a river road up to Kalam.', winter:'The upper road can be icy above Bahrain.',
   road:[[0,540,'Islamabad'],[90,340,'Swabi'],[170,700,'Chakdara'],[245,975,'Mingora'],[310,1400,'Bahrain'],[360,2000,'Kalam']]},
  {id:'naran',  name:'Naran', km:280, time:'7 hours', days:3, level:3, self:false,
   note:'Saif-ul-Malook needs a local jeep from Naran.', winter:'Snow usually closes the Naran road from about December to April. Please ask before you book.',
   road:[[0,540,'Islamabad'],[120,1250,'Abbottabad'],[145,1090,'Mansehra'],[180,980,'Balakot'],[240,2100,'Kaghan'],[280,2400,'Naran']]},
  {id:'hunza',  name:'Hunza', km:660, time:'2 days each way', days:6, level:2, self:false,
   note:'Karakoram Highway through Besham. One night on the way.', winter:'Landslides and ice can stop the road. Keep a spare day.',
   road:[[0,540,'Islamabad'],[120,1250,'Abbottabad'],[250,600,'Besham'],[325,780,'Dasu'],[455,1250,'Chilas'],[570,1500,'Gilgit'],[660,2400,'Karimabad']]},
  {id:'skardu', name:'Skardu', km:640, time:'2 days each way', days:6, level:3, self:false,
   note:'The last stretch follows the Indus gorge. Narrow in places.', winter:'Very cold, and the road can close. Keep a spare day.',
   road:[[0,540,'Islamabad'],[120,1250,'Abbottabad'],[250,600,'Besham'],[325,780,'Dasu'],[455,1250,'Chilas'],[545,1300,'Jaglot'],[640,2230,'Skardu']]}
];
window.PACKAGES = [
  {name:'Airport pick or drop', price:'Rs 3,500', text:'Corolla with driver, 45 minutes waiting included.', msg:'I need an airport pick or drop.'},
  {name:'Wedding car', price:'Rs 18,000', text:'Civic for 8 hours with a driver in uniform. Flower decoration is extra.', msg:'I need a wedding car.'},
  {name:'Monthly, for office', price:'Rs 140,000', text:'Corolla, 26 days, 10 hours a day. Fuel is extra.', msg:'I need a car monthly for office.'}
];
