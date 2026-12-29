/* ===== SHOP CONTENT: change names, prices, colours and words here ===== */
const SHOP={
  name:'Baithak',                       // ?for=Shop%20Name replaces the name
  whatsapp:'923141949269',              // country code first, no plus sign
  delivery:[{id:'standard',name:'Standard',price:0,line:'5 to 7 days, carried to your room',days:7},{id:'express',name:'Express',price:3500,line:'Within 2 days, in the cities below',days:2}],
  cities:['Lahore','Karachi','Islamabad','Rawalpindi','Faisalabad','Multan','Peshawar','Sialkot'],
  bank:'We send the bank details on WhatsApp after you order.',
  note:'Design sample by Zyvenor Digital. Baithak is a concept shop; its pieces, prices, customers and sales figures are examples. The room and product pictures were made on a computer for this website.'
};
/* the sitting room on the first screen. bar = colour beside the picture, ink = text on it */
const WALLS=[{name:'Neem',dot:'#6d8a63',bar:'#3f5a3d',ink:'#fff'},{name:'Gulabi',dot:'#d49c85',bar:'#e0ab95',ink:'#2a1510'},{name:'Neel',dot:'#4d7290',bar:'#2f526d',ink:'#fff'}];
const FABRICS=[{name:'Dove',dot:'#c3c0bb'},{name:'Pistachio',dot:'#7f9a69'},{name:'Rust',dot:'#ad4a28'}];
/* where each piece stands in that picture, in percent */
const SPOTS={sofa:[47,64],armchair:[78,70],coffee:[46,79],mirror:[47.3,33],stand:[65.7,65],vase:[65.7,49],pendant:[60.6,17],drawers:[81,47],rocking:[13,69]};
/* cm = width, depth, height. wall = colour behind the photo. fit:false keeps it out of "Will it fit?" */
const PIECES=[
  {id:'sofa',name:'Chiniot sofa',cat:'Seating',price:145000,stock:4,cm:[157,66,80],line:'Two seats in a hand-carved frame, with cushions firm enough for guests who stay.',close:'One curve, cut from solid wood',made:'Sheesham, dark polish',care:'Covers come off for dry cleaning',finish:FABRICS},
  {id:'armchair',name:'Begum armchair',cat:'Seating',price:68000,stock:6,cm:[85,77,107],line:'Deep, rounded and high at the back. The chair everyone reaches first.',close:'A carved crest over linen weave',made:'Sheesham, dark polish',care:'Vacuum weekly, spot clean',finish:FABRICS},
  {id:'chesterfield',name:'Mall Road sofa',cat:'Seating',price:165000,stock:2,cm:[181,82,71],line:'Buttoned black leather on slim wooden legs, for a sitting room or an office.',close:'Buttons pulled and tied by hand',made:'Leather over a wooden frame',care:'Wipe dry, wax twice a year',finish:[{name:'Black',dot:'#24211f'}]},
  {id:'lounge',name:'Murree lounge chair',cat:'Seating',price:92000,stock:3,cm:[101,119,117],line:'Leans back, turns round and holds your head. Best near a window.',close:'Leather that creases like a jacket',made:'Leather, bent wood, steel base',care:'Wipe dry, wax twice a year',finish:[{name:'Brown',dot:'#5d3a26'}]},
  {id:'easy',name:'Gulberg easy chair',cat:'Seating',price:54000,stock:8,cm:[82,99,102],line:'A plain wooden frame with two loose leather cushions.',close:'Rounded arms, open joints',made:'Teak finish, leather cushions',care:'Cushions lift out for cleaning',finish:[{name:'Black',dot:'#24211f'}]},
  {id:'rocking',name:'Nani’s rocking chair',cat:'Seating',price:38500,stock:5,cm:[71,83,99],line:'Turned spindles, a wide seat and a slow, quiet rock.',close:'Spindles turned on the lathe',made:'Solid sheesham',care:'Dust, then oil once a year',finish:[{name:'Sheesham',dot:'#4c2a1f'}]},
  {id:'dining',name:'Dastarkhwan round table',cat:'Tables',price:78000,stock:3,cm:[140,140,101],line:'One turned leg in the middle, so nobody sits against a corner.',close:'A single turned column',made:'Solid sheesham',care:'Use mats under hot dishes',finish:[{name:'Sheesham',dot:'#5b2c1e'}]},
  {id:'coffee',name:'Chai table',cat:'Tables',price:32000,stock:9,cm:[120,60,39],line:'Low and long, with a dark top that forgives tea rings.',close:'Two woods set into one top',made:'Oak finish, stone-look top',care:'Wipe with a damp cloth',finish:[{name:'Oak',dot:'#b0743c'}]},
  {id:'bench',name:'Study bench',cat:'Tables',price:24500,stock:7,cm:[92,44,53],line:'A small table with a deep apron. Use it for homework, or by the bed.',close:'Edges rounded by hand',made:'Oak finish',care:'Wipe with a damp cloth',finish:[{name:'Oak',dot:'#7a5a3a'}]},
  {id:'stand',name:'Guldaan stand',cat:'Tables',price:14500,stock:11,cm:[38,38,76],line:'A tall round stand for a vase, a lamp or the wifi router.',close:'Small brass flowers on the rim',made:'Sheesham, brass inlay',care:'Dust with a dry cloth',finish:[{name:'Sheesham',dot:'#4c2420'}]},
  {id:'media',name:'Jaali media unit',cat:'Storage',price:88000,stock:4,cm:[244,52,68],line:'Eight feet long, with slatted doors that slide and let the remote work through.',close:'Slats that hide the wires',made:'Walnut finish, steel feet',care:'Dust with a soft brush',finish:[{name:'Walnut',dot:'#4a2f22'}]},
  {id:'drawers',name:'Kitab shelf with drawers',cat:'Storage',price:64000,stock:5,cm:[114,49,188],line:'Four deep drawers below and three open shelves above.',close:'Drawer fronts cut from one board',made:'Oak finish, black steel',care:'Fix it to the wall, we include the bracket',finish:[{name:'Oak',dot:'#a87443'}]},
  {id:'console',name:'Haveli console',cat:'Storage',price:46000,stock:3,cm:[172,34,66],line:'Slim enough for a corridor, carved at both ends.',close:'Carved brackets under the top',made:'Solid sheesham',care:'Dust, then oil once a year',finish:[{name:'Sheesham',dot:'#6a3a22'}]},
  {id:'pendant',name:'Chaand lamp',cat:'Light and decor',price:12500,stock:14,cm:[43,43,95],line:'A white glass globe that gives soft light over a table.',close:'Milk glass, steel cap',made:'Glass and steel, E27 bulb',care:'Wipe when cool',fit:false,finish:[{name:'White',dot:'#eeeae2'}]},
  {id:'mirror',name:'Sheesha arch mirror',cat:'Light and decor',price:18500,stock:6,cm:[49,3,74],line:'An arched mirror in a thin brass-coloured frame.',close:'Flowers along the top',made:'Glass, cast frame',care:'Glass cleaner on a cloth',fit:false,finish:[{name:'Brass',dot:'#a5803c'}]},
  {id:'vase',name:'Peetal guldaan',cat:'Light and decor',price:6800,stock:18,cm:[23,23,69],line:'A tall brass vase that looks right empty.',close:'Spun and polished brass',made:'Solid brass',care:'Lemon and a soft cloth',fit:false,finish:[{name:'Brass',dot:'#9b7f38'}]}
];
/* sample customers for the owner's desk */
const PEOPLE=[['Ayesha Malik','Lahore'],['Bilal Ahmed','Karachi'],['Sana Tariq','Islamabad'],['Usman Ghani','Faisalabad'],['Hina Raza','Multan'],['Kamran Shah','Peshawar'],['Maryam Iqbal','Lahore'],['Faisal Mehmood','Sialkot'],['Nadia Hussain','Rawalpindi'],['Zain Abbas','Karachi'],['Rabia Noor','Lahore'],['Imran Butt','Lahore']];
