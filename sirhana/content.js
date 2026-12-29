/* ===== SHOP CONTENT: change names, prices, colours and words here ===== */
const SHOP={
  name:'Sirhana',            // ?for=Shop%20Name replaces the name
  tag:'Bed linen from Faisalabad',
  whatsapp:'',               // country code first, no plus sign. Empty: the customer picks the chat
  freeFrom:8000,             // delivery is free from this total
  delivery:250,
  samples:200,               // price of a set of cloth samples
  days:'3 to 5 days'
};
/* every plain cloth is dyed in these colours */
const COLOURS=[
  {id:'safaid',name:'White',hex:'#f3f2ee'},
  {id:'badami',name:'Almond',hex:'#cfb596'},
  {id:'haldi',name:'Turmeric',hex:'#dda536'},
  {id:'gulabi',name:'Rose',hex:'#d6959a'},
  {id:'anar',name:'Maroon',hex:'#8d2b3c'},
  {id:'pista',name:'Pistachio',hex:'#a3b78c'},
  {id:'neel',name:'Indigo',hex:'#2f4272'}
];
/* beds that look good together: sheet, pillowcases, throw */
const MATCHES=[['neel','safaid','haldi'],['pista','safaid','anar'],['anar','gulabi','badami'],['safaid','neel','gulabi'],['haldi','badami','neel'],['gulabi','safaid','anar'],['badami','pista','neel']];
/* sheet sizes in inches, width by length */
const SIZES=[{id:'single',name:'Single',in:[70,104]},{id:'double',name:'Double',in:[92,104]},{id:'king',name:'King',in:[108,110]}];
/* price: one figure, or one for each size. colour:false means the pattern is fixed */
const ITEMS=[
  {id:'sheet',name:'Cotton sheet',price:{Single:3900,Double:4900,King:5900},start:'neel',at:'50% 60%',line:'Plain weave cotton that gets softer with every wash. Pillowcases are sold separately, so you can mix colours.',facts:['300 threads to the inch','One flat sheet, deep enough to tuck in','Machine wash warm, dry in the shade']},
  {id:'pillow',name:'Pair of pillowcases',price:1600,start:'gulabi',at:'70% 40%',line:'Fine woven stripes with an overlap at the back, so the pillow never slides out.',facts:['Two cases, 20 by 30 inches','Overlap closing, no buttons or zip','Machine wash warm']},
  {id:'duvet',name:'Duvet cover',price:{Single:6200,Double:7600,King:8900},start:'pista',at:'50% 45%',line:'Washed at the mill first, so it is soft and relaxed from the first night. No ironing.',facts:['Ties inside hold the corners','Buttons along the foot','Machine wash warm']},
  {id:'razai',name:'Quilted bedspread',price:{Single:8500,Double:10500,King:12500},start:'anar',at:'50% 45%',line:'A light quilt, stitched all over. Enough on its own in March, and a warm top layer in January.',facts:['Cotton outside, cotton filling','Bound by hand at the edges','Wash alone the first time']},
  {id:'throw',name:'Woven throw',price:5400,start:'haldi',at:'50% 80%',line:'A thick, raised weave for the foot of the bed or the arm of the sofa.',facts:['50 by 70 inches','Cotton with a raised pattern','Hand wash, dry flat']},
  {id:'towel',name:'Honeycomb towel',price:{Hand:900,Bath:2200},start:'neel',at:'50% 50%',line:'Small woven pockets hold the water, so it dries you quickly and then dries itself.',facts:['Hand 16 by 28 inches, bath 28 by 55','Loops for hanging','Skip fabric softener, it blocks the pockets']},
  {id:'prints',name:'Printed sheet',price:{Single:4400,Double:5400,King:6500},colour:false,at:'70% 50%',line:'Flowers and borders in four patterns. Tell us which one you like when we confirm your order.',facts:['Four patterns, one sheet','Printed on the same cotton','Wash inside out']},
  {id:'patch',name:'Patchwork quilt',price:{Double:14500,King:16500},colour:false,at:'50% 60%',line:'Small squares pieced together and quilted. No two are the same, so yours will differ from the photo.',facts:['Made to order, about 3 weeks','Cotton outside, cotton filling','Dry clean, or hand wash cold']}
];
const ASK=[
  ['Will the colour run?','Dark colours can lose a little dye in the first wash. Wash them alone once in cold water with a spoon of salt.'],
  ['Can I pay when it arrives?','Yes. Pay the rider in cash, or choose bank transfer and we send the details on WhatsApp.'],
  ['What if the size is wrong?','Send it back unwashed within 7 days and we change it. You pay the courier one way.'],
  ['Do you make other sizes?','Yes, for round beds, cots and guest houses. Send the measurements on WhatsApp for a price.']
];
