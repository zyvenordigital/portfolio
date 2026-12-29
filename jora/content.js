/* ===== SHOP CONTENT: change names, prices, colours and words here ===== */
const SHOP={
  name:'Jora', urdu:'جوڑا',            // ?for=Shop%20Name replaces the name
  whatsapp:'923141949269',              // country code first, no plus sign
  delivery:250, freeOver:8000, days:'3 to 5 days', stampDays:2, exchange:7,
  note:'Design sample by Zyvenor Digital. Jora is a concept shop; its shoes, prices and terms are examples. The 3D shoes were made for this website.'
};
/* bg = page colour, ink = text on it. colours: name, dot, and the colour of each part. sizes: EU */
const PAIRS=[
  {id:'peshawari',name:'Peshawari',urdu:'پشاوری',price:5900,line:'Two broad straps, a buckle at the heel and a sole you can walk all day on.',facts:[['Upper','Buffalo leather'],['Sole','Rubber, stitched on'],['Wear with','Shalwar kameez, jeans']],sizes:[39,40,41,42,43,44,45],bg:'#e3a92f',ink:'#241505',
    colours:[{name:'Walnut',dot:'#6a3518',leather:'#6d3515',leather2:'#3c1c0d'},{name:'Black',dot:'#1f1c1b',leather:'#1d1a19',leather2:'#120f0e',stitch:'#8d8478'},{name:'Natural',dot:'#c07f45',leather:'#b8733a',leather2:'#7b4420'}]},
  {id:'khussa',name:'Khussa',urdu:'کھسہ',price:7400,line:'A curled toe and gold thread, for the groom and his brothers.',facts:[['Upper','Leather, thread work'],['Sole','Leather, hand stitched'],['Wear with','Sherwani, prince coat']],sizes:[39,40,41,42,43,44,45],bg:'#f0bfae',ink:'#3a0d10',
    colours:[{name:'Maroon',dot:'#6f1a1b',base:'#6b1518',leather2:'#35130f'},{name:'Black',dot:'#1c1a1d',base:'#1b181b',leather2:'#1a1210'},{name:'Ivory',dot:'#ead9b8',base:'#e6d3ae',leather2:'#6d4524'}]},
  {id:'mirwah',name:'Mehr',urdu:'مہر',price:6200,line:'A ladies’ khussa with thread flowers, flat enough to dance in until the last song.',facts:[['Upper','Fabric on leather, thread work'],['Sole','Leather, padded inside'],['Wear with','Mehndi, Eid, a plain kurta']],sizes:[36,37,38,39,40,41],bg:'#d2356a',ink:'#fff',
    colours:[{name:'Teal',dot:'#0d5f59',base:'#0a5a54',leather2:'#3a1d18'},{name:'Plum',dot:'#4a1c4f',base:'#451a4c',leather2:'#2a1024'},{name:'Cream',dot:'#f0e4cc',base:'#efe0c4',leather2:'#7a4a2a'}]},
  {id:'kolhapuri',name:'Kolhapuri',urdu:'کولہاپوری',price:3900,line:'A plaited strap and a toe loop. The one that lives by the front door.',facts:[['Upper','Leather, plaited by hand'],['Sole','Layered leather and rubber'],['Wear with','Anything, at home or out']],sizes:[39,40,41,42,43,44,45],bg:'#2f438c',ink:'#fff',
    colours:[{name:'Tan',dot:'#a9602b',leather:'#8a4a1f',leather2:'#4b2611'},{name:'Dark brown',dot:'#432213',leather:'#3f1f11',leather2:'#24110a'},{name:'Black',dot:'#1f1c1b',leather:'#1b1817',leather2:'#141110',plait0:'#3a332e',plait1:'#8b7a64'}]},
  {id:'loafer',name:'Loafer',urdu:'لوفر',price:9800,line:'A hand-sewn front and a low heel, from the office to a wedding.',facts:[['Upper','Polished calf leather'],['Sole','Leather with a rubber heel'],['Wear with','Trousers, a suit, a waistcoat']],sizes:[39,40,41,42,43,44,45],bg:'#b7c68b',ink:'#1b2410',
    colours:[{name:'Chestnut',dot:'#7a3a1c',leather:'#6f3015',leather2:'#3b190b'},{name:'Oxblood',dot:'#5a1518',leather:'#551216',leather2:'#2d090c'},{name:'Black',dot:'#1a1819',leather:'#161415',leather2:'#0e0c0d',stitch2:'#4a4644'}]}
];
/* foot length in centimetres for each EU size */
const FOOT={36:22.6,37:23.3,38:24,39:24.6,40:25.3,41:26,42:26.6,43:27.3,44:28,45:28.6};
