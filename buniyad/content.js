/* ===== CLIENT CONTENT: change names, numbers, rates and stages here ===== */
const SITE={
  name:'Buniyad',              // ?for=Client%20Name replaces it
  whatsapp:'923141949269',     // country code first, no plus sign
  note:'Design sample by Zyvenor Digital. Buniyad is a concept builder. The film is computer made, and the rates, months and reports are examples.'
};
const FRAMES=73;
/* the film: where each stage starts (0 to 1), its name, and what is said over it */
const STAGES=[
  {at:0,   name:'Plot',       pay:0, months:0,  title:'',                              text:''},
  {at:.075,name:'Digging',    pay:10,months:.08,title:'We mark it, then we dig',        text:'The boundary is checked against your papers before a machine starts.'},
  {at:.215,name:'Foundation', pay:20,months:.14,title:'The part you never see again',   text:'You are called to look at the steel before any concrete covers it.'},
  {at:.36, name:'Structure',  pay:25,months:.26,title:'Floor by floor, it climbs',      text:'Each slab is kept wet and left to gain strength before the next one.'},
  {at:.545,name:'Walls',      pay:15,months:.16,title:'Brick, pipes and wires',         text:'Pipes are tested under pressure while the walls are still open.'},
  {at:.68, name:'Finishing',  pay:20,months:.26,title:'Now it looks like the drawing',  text:'Stone, glass, paint and tiles, from the samples you signed.'},
  {at:.82, name:'Handover',   pay:10,months:.10,title:'Lights on, doors open',          text:'You walk through with a checklist. The last payment waits until it is done.'}
];
/* sample rates in rupees a covered square foot: [low, high] */
const RATES={
  house:{name:'House',grey:[2600,2950],standard:[5200,5800],premium:[8000,10000],pace:1},
  plaza:{name:'Shops or plaza',grey:[3600,4500],standard:[6500,8000],premium:[9500,12000],pace:1.25}
};
const LEVELS={grey:['Grey structure','Foundation, frame, brick, roof and plaster'],standard:['Complete, standard','Everything, with good local tiles and fittings'],premium:['Complete, premium','Everything, with imported tiles, fittings and glass']};
/* plot: marla, and how much of the plot each floor covers */
const PLOTS=[[5,.9],[7,.8],[10,.7],[20,.6],[40,.55]],SQFT=225;
/* a sample of the weekly reports: week, frame of the film, percent done, what happened, what is next */
const REPORTS=[
  [6,14,14,'Digging finished to 11 feet. Soil sent for testing.','Footing steel arrives on Monday.'],
  [14,23,29,'All 38 footings poured. Steel checked and photographed.','Ground slab, once the walls are waterproofed.'],
  [26,33,48,'First floor columns up. Slab two gaining strength.','Shuttering for the second floor.'],
  [38,44,66,'Brickwork at 70 percent. Water pipes tested.','Electric conduits on the top floor.'],
  [52,58,90,'Glass front fixed. Outside paving started.','Lights, plants and the final checklist.']
];
