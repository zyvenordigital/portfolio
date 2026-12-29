/* ===== CHANGE NAMES, PRICES, WEEKS AND WORDS HERE ===== */
const SHOP={
  name:'Naap',                          // ?for=Studio%20Name replaces the name
  whatsapp:'923141949269',              // country code first, no plus sign
  advance:50, spare:7,                  // advance in percent; days kept free before the wedding
  note:'Design sample by Zyvenor Digital. Naap is a concept studio; its designs, prices and times are examples. The photographs are free stock photos from Unsplash, cut out and recoloured for this website. The people in them have no link to this studio.'
};
/* bg and ink = the colour of the room and of the words. ar = width / height of the picture. size = height in the room. work = usual handwork (0 to 2) */
const LOOKS=[
  {id:'bride',name:'Noor Jahan bridal lehenga',short:'Noor Jahan',line:'A full skirt, a fitted choli and two dupattas, one for the head.',price:285000,weeks:12,ar:.4446,size:1,cloth:'velvet',work:2,bg:'#cdd6ad',ink:'#2b1026',colours:[['Bridal red','#a3131c',''],['Emerald','#0c6b3f','emerald'],['Midnight','#1c3d86','midnight'],['Rani pink','#a80f5e','rani']]},
  {id:'gold',name:'Zarmina walima gown',short:'Zarmina',line:'A long embroidered gown with a frilled hem and a net dupatta.',price:195000,weeks:9,ar:.4762,size:1,cloth:'chiffon',work:2,bg:'#5a1a2b',ink:'#ffffff',colours:[['Old gold','#c09a63','']]},
  {id:'red',name:'Anarkali evening lehenga',short:'Anarkali',line:'Forty panels of plain cloth, so the cut does all the talking.',price:145000,weeks:6,ar:.7223,size:.97,cloth:'silk',work:0,bg:'#c6d3d3',ink:'#2b1026',colours:[['Crimson','#8f1420',''],['Bottle green','#0d5a37','bottle'],['Midnight','#1c3d86','midnight'],['Rani pink','#a80f5e','rani']]},
  {id:'gharara',name:'Mehndi kurta and gharara',short:'Mehndi',line:'A hand-embroidered kurta over a gharara you can dance in.',price:85000,weeks:5,ar:.3792,size:.96,cloth:'silk',work:1,bg:'#f4c0a6',ink:'#2b1026',colours:[['Parrot green','#0b9a53',''],['Marigold','#d59a24','marigold'],['Rani pink','#b8447f','rani'],['Peacock','#0c7ea6','peacock']]},
  {id:'mint',name:'Shabnam nikkah dress',short:'Shabnam',line:'Net over silk, with sequins scattered by hand.',price:125000,weeks:7,ar:.5815,size:.95,cloth:'chiffon',work:1,bg:'#4b2948',ink:'#ffffff',colours:[['Mint','#b9d6cb',''],['Blush','#e3bdb0','blush'],['Ice blue','#b4cfe0','ice'],['Champagne','#d8c79d','champagne']]},
  {id:'plum',name:'Banarsi formal saree',short:'Banarsi',line:'Woven gold borders, a velvet blouse, and pleats sewn in place.',price:98000,weeks:4,ar:.3962,size:.99,cloth:'silk',work:0,bg:'#ead3cb',ink:'#2b1026',colours:[['Plum','#4a2556',''],['Peacock','#0d5768','peacock'],['Maroon','#5d1f26','maroon'],['Bottle green','#0e5135','bottle']]}
];
/* add = extra price, weeks = extra weeks */
const CLOTHS=[{id:'silk',name:'Raw silk',add:0,line:'Holds its shape and glows softly.'},{id:'velvet',name:'Velvet',add:22000,line:'Deep colour and warmth. Best from November to February.'},{id:'chiffon',name:'Chiffon',add:9000,line:'Light, floating and cool for summer.'}];
const WORKS=[{name:'Plain',add:0,weeks:0,line:'The cut and the cloth only.'},{name:'Borders',add:30000,weeks:2,line:'Gold thread on the neck, sleeves and hem.'},{name:'Full handwork',add:95000,weeks:5,line:'Motifs worked by hand over the whole piece.'}];
/* id, name, smallest and largest normal value in inches, line on the photo [x1,y1,x2,y2] as shares of the picture, how to measure */
const MEASURES=[
  ['shoulder','Shoulder to shoulder',12,20,[.185,.182,.70,.182],'Across the back, from the edge of one shoulder to the other.'],
  ['chest','Chest',28,56,[.215,.262,.665,.262],'Around the fullest part, with the tape level and one finger inside it.'],
  ['waist','Waist',22,54,[.225,.352,.655,.352],'Around the narrowest part, usually a little above the navel.'],
  ['hips','Hips',32,60,[.19,.452,.70,.452],'Around the fullest part, with the feet together.'],
  ['sleeve','Sleeve',6,26,[.745,.195,.845,.385],'From the edge of the shoulder to where the sleeve should end.'],
  ['shirt','Shirt length',12,62,[.44,.165,.44,.695],'From the top of the shoulder down to where the shirt should end.'],
  ['lower','Waist to floor',34,48,[.60,.352,.60,.985],'From the waist to the floor, wearing the shoes you will wear.'],
  ['height','Your height',54,76,[.965,.004,.965,.985],'Without shoes, against a wall.']
];
