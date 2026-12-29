/* ===== SHOP CONTENT: change names, prices, colours and words here ===== */
const SHOP={
  name:'Khoonti',                       // ?for=Shop%20Name replaces the name
  whatsapp:'923141949269',              // country code first, no plus sign
  delivery:250, freeOver:6000, days:'3 to 5 days', exchange:7,
  note:'Design sample by Zyvenor Digital. Khoonti is a concept shop; its clothes, prices and terms are examples. The photographs are free stock photos from Unsplash, cut out and recoloured for this website.'
};
/* ar = width / height of the cut-out, hook = where the hanger's hook leaves it, cm = its height when hanging.
   chest and length: flat measurements in inches for S, M, L, XL. dots are the colours, in the order of the pictures */
const PIECES=[
  {id:'bomber',name:'Bomber jacket',price:6900,ar:.8077,hook:.4925,cm:84,line:'Light nylon with ribbed cuffs. For evenings that turn cold on the bike.',made:'Nylon shell, ribbed cotton',care:'Cold wash, no iron',chest:[21,22,23.5,25],length:[25.5,26.5,27.5,28.5],colours:[['Rust','#b9603f'],['Olive','#5b6b35'],['Midnight','#2b3348']]},
  {id:'tee',name:'Everyday tee',price:1650,ar:.6762,hook:.4749,cm:80,line:'Thick combed cotton that keeps its shape after the tenth wash.',made:'Cotton, 220 gsm',care:'Machine wash, dry in shade',chest:[19.5,20.5,22,23.5],length:[27,28,29,30],colours:[['White','#e8e9ee'],['Maroon','#7a2635'],['Forest','#2f4f3e'],['Sand','#d2bd92']]},
  {id:'denim',name:'Corduroy collar jacket',price:8400,ar:.9,hook:.5412,cm:84,line:'Raw denim, striped lining and a mustard collar. Heavy at first, yours after a month.',made:'Raw denim, corduroy, wool-blend lining',care:'Wash rarely, inside out',chest:[21.5,22.5,24,25.5],length:[25,26,27,28],colours:[['Indigo','#2c3b5e']]},
  {id:'shirt',name:'Office shirt',price:3200,ar:.66,hook:.4946,cm:98,line:'Soft cotton with a firm collar. Works with a tie, works without one.',made:'Cotton oxford',care:'Machine wash, warm iron',chest:[20.5,21.5,23,24.5],length:[29,30,31,32],colours:[['Chalk','#ecedec'],['Sky','#a9c4e2'],['Rose','#e8c4c6']]},
  {id:'full',name:'Full-sleeve tee',price:2100,ar:.6685,hook:.52,cm:88,line:'The black one you wear alone, or under everything else.',made:'Cotton jersey, 240 gsm',care:'Machine wash, inside out',chest:[19.5,20.5,22,23.5],length:[27.5,28.5,29.5,30.5],colours:[['Black','#1d1c1b']]},
  {id:'marl',name:'Marl tee',price:1450,ar:.7885,hook:.4893,cm:72,line:'Thin, washed and a little loose at the neck. For the hottest weeks.',made:'Cotton slub, 160 gsm',care:'Machine wash cold',chest:[19.5,20.5,22,23.5],length:[26.5,27.5,28.5,29.5],colours:[['Blue marl','#9fb9d3']]}
];
/* what hangs on the rail: piece, colour */
const RAIL=[['bomber',0],['tee',0],['denim',0],['shirt',1],['full',0],['tee',1],['bomber',1],['marl',0],['shirt',0],['tee',2]];
const SIZES=['S','M','L','XL'];
/* photographs of the clothes being worn */
const WORN=[['denim','A man in a washed denim jacket and white tee'],['tee','A man with a beard in a plain white tee'],['full','A man in a black tee and jeans'],['shirt','A man in a white shirt with rolled sleeves']];
