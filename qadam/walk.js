/* The walk. Metres: x to the right, y into the plot, z up. Pictures were taken at NODES. */
const NODES={street:[.35,-7.6,1.62,4096],gate:[0,-1.3,1.62,3072],path:[0,2.7,1.62,3072],door:[0,6.7,1.72,4096],sehan:[0,9.9,1.72,4096],bedroom:[-4.75,12.3,1.68,4096],court:[0,13.4,1.72,4096],threshold:[0,16.9,1.72,3072],lounge:[-1.35,19.5,1.66,4096],kitchen:[3,18.4,1.68,4096],stairs:[4.6,16.55,1.72,4096],climb:[4.6,12.9,3.42,3072],landing:[4.6,9.35,5.42,3072],roof:[3.9,6.4,5.42,4096]};
/* sharp pictures for the direction you face at each stop: yaw (clockwise from straight ahead), pitch */
const STILLS={street:[0,8],path:[0,2],door:[0,2],sehan:[-6,4],bedroom:[-88,-6],court:[0,2],lounge:[-52,-3],kitchen:[52,-5],stairs:[180,13],roof:[-14,3]};
/* stops along the way: node name or [x,y,z], yaw, pitch, room shown, floor height */
const KEYS=[
  ['street',0,8,'street',.05],['gate',0,3,'garden',.06],['path',0,2,'garden',.09],['door',0,2,'foyer',.15],['sehan',-6,4,'sehan',.15],
  [[-3.05,11.45,1.7],-62,0,'bedroom',.15],['bedroom',-88,-6,'bedroom',.15],['bedroom',62,3,'bedroom',.15],[[-3.05,11.45,1.7],66,3,'sehan',.15],[[-.35,11.35,1.72],20,3,'sehan',.15],['court',0,2,'sehan',.15],
  ['threshold',-12,0,'lounge',.15],['lounge',-52,-3,'lounge',.15],['lounge',8,0,'lounge',.15],['kitchen',52,-5,'kitchen',.15],
  ['stairs',180,13,'stairs',.15],['climb',180,8,'stairs',1.85],['landing',172,-2,'roof',3.8],['roof',160,-3,'roof',3.8],['roof',84,-6,'roof',3.8],['roof',-14,3,'roof',3.8]
];
