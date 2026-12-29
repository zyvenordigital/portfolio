/* ===== SHOP CONTENT: change names, prices, colours and words here ===== */
const SHOP={
  name:'Jhoola',                        // ?for=Shop%20Name replaces the name
  whatsapp:'923141949269',              // country code first, no plus sign
  delivery:200, freeOver:5000, days:'3 to 5 days', exchange:10, wrap:150,
  note:'Design sample by Zyvenor Digital. Jhoola is a concept shop; its clothes, prices and terms are examples. The photographs are free stock photos from Unsplash, cut out and recoloured for this website.'
};
/* the sizes, with the height of the child in centimetres */
const SIZES=[['6 to 12 months',66,76],['1 to 2 years',77,88],['2 to 3 years',89,98],['3 to 4 years',99,106],['5 to 6 years',107,118]];
/* ar = width / height of the cut-out, h = height on the merry-go-round, start = the colour it wears on the ride (0 is the first), up = share of the child's height where the piece starts, long = how much of it the piece covers */
const PIECES=[
  {id:'dress',name:'Night garden frock',price:2450,ar:.825,h:5.50,line:'Pleated cotton with a small collar and real buttonholes.',made:'Printed cotton, cotton lining',up:.82,long:.46,colours:[['Night garden','#24386e']]},
  {id:'knit',start:1,name:'Big sleeve jumper',price:2900,ar:.9313,h:4.56,line:'Chunky and soft. Roll the sleeves this year, unroll them next year.',made:'Cotton and acrylic knit',up:.83,long:.40,colours:[['Cocoa','#76624f'],['Mustard','#d3a02b'],['Rose','#c67d86'],['Sea','#4f8791']]},
  {id:'tee',start:1,name:'Plain good tee',price:890,ar:1.0281,h:4.09,roll:.1,line:'Goes under everything and survives everything.',made:'Combed cotton, 180 gsm',up:.82,long:.38,colours:[['Milk','#f4f1ec'],['Coral','#ee8a72'],['Mint','#9fd0b6'],['Butter','#f3d272']]},
  {id:'teddy',name:'Bhalu the teddy',price:1650,ar:.7417,h:5.38,toy:1,line:'Fifty centimetres of hug, with a rust scarf that comes off.',made:'Plush, washable',colours:[['Bhalu','#c39f74']]},
  {id:'play',name:'Beach day playsuit',price:1750,ar:.5938,h:5.73,line:'Terry cotton that dries fast, with straps that cross at the back.',made:'Cotton terry',up:.80,long:.50,colours:[['Grass','#4f9a6b'],['Tomato','#cf5540'],['Sky','#5f9cc9']]},
  {id:'hearts',name:'Tiny hearts shirt',price:1950,ar:1.2812,h:3.86,line:'Soft denim with hearts so small you find them later.',made:'Cotton chambray',up:.83,long:.38,colours:[['Denim hearts','#4a6079']]},
  {id:'body',name:'Star bodysuit',price:990,ar:.3906,h:5.03,line:'Snaps underneath, stars everywhere else.',made:'Cotton rib',up:.80,long:.44,max:2,colours:[['Stars','#e9e9e9']]},
  {id:'cap',name:'Star cap',price:750,ar:.7312,h:3.39,line:'Soft peak, stretchy back, hard to lose.',made:'Cotton twill',up:1.02,long:.16,colours:[['Stars','#dedede']]}
];
