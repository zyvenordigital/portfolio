/* ===== CLIENT CONTENT: change names, numbers and prices here ===== */
const SITE={
  name:'Manzil',               // ?for=Client%20Name replaces it
  whatsapp:'923141949269',     // country code first, no plus sign
  note:'Design sample by Zyvenor Digital. Manzil is a concept building, and its flats, prices and pictures are examples.'
};
/* the four flats on every floor. rate is rupees a square foot; each floor up adds "step" */
const FLATS={
  A:{name:'Corner flat',beds:2,baths:2,sqft:690,rate:17800,sees:'the road and the evening sun',plan:'0,0 12,0 12,6 6,6 6,4 0,4',at:[5,3]},
  B:{name:'Long balcony flat',beds:2,baths:2,sqft:775,rate:16900,sees:'the road and the palms',plan:'12,0 24,0 24,6 12,6',at:[18,3]},
  C:{name:'One bedroom',beds:1,baths:1,sqft:515,rate:16400,sees:'the old town',plan:'0,4 6,4 6,12 0,12',at:[3,8]},
  D:{name:'One bedroom and study',beds:1,baths:2,sqft:690,rate:15900,sees:'the old town and the hills',plan:'0,12 8,12 8,20 0,20',at:[4,16]}
};
const STEP=140,FLOORS=18;
/* flats already gone, written as floor and flat */
const SOLD='1A 1C 2B 2D 3A 3B 4C 5A 5D 6B 7A 7C 8D 9B 9A 10C 11A 12B 12D 13A 14C 15B 16A 17A 18A 18B'.split(' ');
const PAY={booking:20,months:30,handover:20};   // percent, months, percent
/* where each floor and flat sits in the picture. Made with the 3D files; do not edit by hand */
const GEO={"cols":{"D":[0.208125,0.2775],"C":[0.2775,0.355],"A":[0.355,0.558125],"B":[0.558125,0.695625]},"corner":[-0.011865349465883005,0.9365023886374836],"right":[-0.010384800208166033,0.9113323831592349]};
