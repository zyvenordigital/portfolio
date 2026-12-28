// The society model: every wall, window and tree is drawn in code. It only redraws when something moves.
import * as T from 'three';
const {sin,cos,PI,abs,min,max}=Math,mix=(a,b,t)=>a+(b-a)*t,cv=$('c'),box=$('map'),still=matchMedia('(prefers-reduced-motion:reduce)').matches;
let seed=5;const rnd=()=>{seed=seed*16807%2147483647;return seed/2147483647};
const B=[],add=(x,y,z,w,h,d,c)=>B.push([x,y+h/2,z,w,h,d,c]),WALL=['#f3f2ee','#e9e8e4','#f7f6f3','#dfe1e0'],GLASS='#4d6672',STONE='#b9bab6',WOOD='#9a6b4c';
/* a house on a lot. f=1 faces the viewer, f=-1 faces away */
function house(x,z,w,f,o={}){const d=2.55,c=o.wall||WALL[rnd()*4|0],s=o.second||STONE,a=(X,Y,Z,W,H,D,C)=>add(x+X,Y,z+Z*f,W,H,D,C),bw=w-.14,g=.62,H=.62;
 a(0,.02,0,w-.05,.05,d,'#cfd3cf');a(-w/2+.05,.05,.0,.05,.3,d-.05,c);a(w/2-.05,.05,0,.05,.3,d-.05,c);a(-w*.27,.05,d/2-.04,w*.42,.32,.05,c);a(w*.22,.05,d/2-.04,w*.44,.28,.04,o.gate||WOOD);
 const bd=d-.95,bz=-d/2+bd/2+.08;a(0,.05,bz,bw,H,bd,c);const uw=bw*(.6+rnd()*.16),l=o.id||rnd()>.5?-1:1;a(l*(bw-uw)/2,.05+H,bz+.09,uw,H,bd+.18,s===STONE&&!o.id&&rnd()>.45?c:s);a(-l*(uw)/2,.05+H,bz-bd*.18,bw-uw,H*.94,bd*.6,c);a(0,.05+H-.02,bz+.08,bw+.06,.05,bd+.2,'#fff');a(l*(bw-uw)/2,.05+2*H,bz+.09,uw+.07,.05,bd+.26,'#fff');a(-l*bw*.25,.05+2*H,bz-.2,bw*.34,.26,bd*.35,c);
 const fz=bz+bd/2;a(l*bw*.22,.2,fz+.005,bw*.34,.36,.03,GLASS);a(-l*bw*.26,.06,fz+.005,bw*.2,.48,.03,WOOD);a(l*(bw-uw)/2-uw*.16,.8,fz+.185,uw*.42,.36,.03,GLASS);a(l*(bw-uw)/2+uw*.3,.8,fz+.185,uw*.16,.36,.03,GLASS);a(-l*uw/2,.05+H+.03,fz+.02,(bw-uw)*.94,.16,.02,'#9fb4bb');
 for(const q of[-1,1])a(q*(bw/2+.005),.85,bz,.03,.3,.5,GLASS)}
function plot(x,z,w){add(x,.02,z,w-.05,.05,2.55,'#93ab7c');for(const i of[-1,1])for(const j of[-1,0,1])add(x+i*(w/2-.07),.05,z+j*1.2,.07,.16,.07,'#fff')}
/* ground, roads and paths */
add(0,-.3,-.6,34,.3,24,'#a9bd97');for(const z of[-11,-4.3,2.4,9.1]){add(0,0,z,34,.02,1.25,'#8d979a');for(const s of[-1,1])add(0,0,z+s*.72,34,.045,.16,'#dcdfdd');for(let x=-16;x<17;x+=1.3)add(x,.018,z,.5,.008,.035,'#fff')}
for(const x of[-5.6,5.6]){add(x,.003,-.95,1.15,.022,20,'#8d979a')}
const used=HOMES.map(h=>[h.at[0]-h.at[2]/2,h.at[0]+h.at[2]/2,h.at[1]]);
for(const[z,f]of[[-9,-1],[-6.3,1],[-2.3,-1],[.4,1],[4.4,-1],[7.1,1]])for(const[a,b]of[[-16.6,-6.35],[-4.85,4.85],[6.35,16.6]]){if(z>3&&(a===-4.85||a===-16.6&&false))continue;const free=[];let c=a;const here=used.filter(u=>abs(u[2]-z)<2.2&&u[0]>=a-.6&&u[1]<=b+.6).sort((p,q)=>p[0]-q[0]);for(const u of here){free.push([c,u[0]]);c=u[1]}free.push([c,b]);
 for(const[p,q]of free){let x=p;const L=q-p;if(L<1.1)continue;const n=Math.round(L/1.55),w=L/n;for(let i=0;i<n;i++,x+=w){const r=rnd();r<.1&&a>0?plot(x+w/2,z,w):house(x+w/2,z,w,f)}}}
/* the park */
add(0,.01,5.75,9.4,.05,5.1,'#8fb070');add(0,.045,5.75,9.4,.03,.4,'#e4dfd2');add(0,.045,5.75,.4,.03,5.1,'#e4dfd2');
const parts={};let mark=B.length;
for(const h of HOMES){const[x,z,w,f]=h.at,s=B.length;
 if(h.k==='House')house(x,z,w,f,h.id==='brick'?{id:1,wall:'#ece9e3',second:'#b0593c'}:{id:1,second:h.id==='kanal'?'#a3a8a8':'#cdb79c'});
 if(h.k==='Plot')plot(x,z,w);
 if(h.k==='Flat'){add(x,.02,z,4.6,.06,4.4,'#d5d9d7');for(let i=0;i<8;i++){add(x,.08+i*.58,z,w,.58,2.2,i%2?'#f3f2ee':'#eceae5');add(x,.08+i*.58,z,w+.3,.05,2.6,'#fff');for(let j=-1;j<=1;j++){add(x+j*w*.31,.22+i*.58,z+1.1,w*.24,.34,.03,GLASS);add(x+j*w*.31,.22+i*.58,z-1.1,w*.24,.34,.03,GLASS)}for(const s of[-1,1])add(x+s*w/2,.22+i*.58,z,.03,.32,1.3,GLASS);add(x-w*.31,.13+i*.58,z+1.28,w*.28,.16,.02,'#9fb4bb');add(x+w*.31,.13+i*.58,z+1.28,w*.28,.16,.02,'#9fb4bb')}add(x,4.72,z,1.1,.45,.9,'#e4e5e2')}
 if(h.k==='Shop'){add(x,.02,z,6,.06,4.4,'#d5d9d7');for(let i=0;i<4;i++){add(x,.08+i*.66,z-.2,w,.66,2.3,'#e7e8e6');add(x,.08+i*.66,z-.2,w+.12,.06,2.45,'#8c9394');for(let j=0;j<4;j++)add(x+(j-1.5)*w*.24,.16+i*.66,z+.96,w*.2,.5,.03,i?GLASS:'#7fa0ac');for(const s of[-1,1])add(x+s*w/2,.18+i*.66,z-.2,.03,.44,1.8,GLASS)}add(x,2.72,z-.2,w+.12,.12,2.45,'#8c9394')}
 parts[h.id]=[s,B.length]}
const scene=new T.Scene,geo=new T.BoxGeometry(1,1,1),im=new T.InstancedMesh(geo,new T.MeshStandardMaterial({roughness:.82}),B.length),o=new T.Object3D,col=new T.Color;im.castShadow=im.receiveShadow=true;
B.forEach((b,i)=>{o.position.set(b[0],b[1],b[2]);o.scale.set(b[3],b[4],b[5]);o.updateMatrix();im.setMatrixAt(i,o.matrix);im.setColorAt(i,col.set(b[6]))});im.frustumCulled=false;scene.add(im);
/* trees */
const tr=[];for(let i=0;i<34;i++){const x=(rnd()-.5)*8.8,z=5.75+(rnd()-.5)*4.6;if(abs(x)>.5&&abs(z-5.75)>.5)tr.push([x,z,.7+rnd()*.6])}for(const z of[-11.95,-3.45,1.55,3.3,10.05,-5.15])for(let x=-15.8;x<16;x+=1.9+rnd()*1.4)if(abs(abs(x)-5.6)>1&&rnd()>.3)tr.push([x,z,.4+rnd()*.35]);
const tg=new T.SphereGeometry(.42,18,13),tp=tg.attributes.position;for(let i=0;i<tp.count;i++){const x=tp.getX(i),y=tp.getY(i),z=tp.getZ(i),n=1+.16*sin(x*13+y*7)*cos(z*11);tp.setXYZ(i,x*n,y*n*1.1,z*n)}tg.computeVertexNormals();
const tm=new T.InstancedMesh(tg,new T.MeshStandardMaterial({roughness:.95}),tr.length),tk=new T.InstancedMesh(new T.CylinderGeometry(.035,.05,.5,6),new T.MeshStandardMaterial({color:'#7b6250'}),tr.length);tr.forEach(([x,z,s],i)=>{o.rotation.set(0,rnd()*6,0);o.position.set(x,.62*s+.1,z);o.scale.setScalar(s);o.updateMatrix();tm.setMatrixAt(i,o.matrix);tm.setColorAt(i,col.setHSL(.27+rnd()*.04,.26+rnd()*.08,.34+rnd()*.1));o.position.y=.2*s;o.updateMatrix();tk.setMatrixAt(i,o.matrix)});tm.castShadow=tm.receiveShadow=tk.castShadow=true;scene.add(tm,tk);
/* outline on the ground around the chosen property */
const ring=new T.Mesh(new T.BoxGeometry(1,1,1),new T.MeshBasicMaterial({color:'#b23c20'}));ring.visible=false;scene.add(ring);
scene.add(new T.HemisphereLight('#e6f2f8','#a7ad95',1.75));const sun=new T.DirectionalLight('#ffe9cc',3.1);sun.position.set(-13,17,12);sun.castShadow=true;sun.shadow.mapSize.set(4096,4096);Object.assign(sun.shadow.camera,{left:-20,right:20,top:16,bottom:-16,near:1,far:50});sun.shadow.normalBias=.03;sun.shadow.radius=3;scene.add(sun);scene.fog=new T.Fog('#c4dbe3',38,64);
const R=new T.WebGLRenderer({canvas:cv,antialias:true,preserveDrawingBuffer:location.hash==='#manual'});R.setClearColor('#c4dbe3');R.toneMapping=T.NeutralToneMapping;R.toneMappingExposure=1.02;R.shadowMap.enabled=true;R.shadowMap.type=T.PCFSoftShadowMap;R.shadowMap.autoUpdate=false;R.shadowMap.needsUpdate=true;
const cam=new T.PerspectiveCamera(26,1,.5,90),v=new T.Vector3;let W=0,H=0,dirty=true;
const home=()=>{const a=W/H;return{x:a<1.1?-.3:0,y:.3,z:-.2,d:a<1.1?39/Math.max(.72,a)*.82:33,az:.42,el:.72}};let cur=null,tgt=null,drag=0,px=null,vel=0;
function size(){const w=box.clientWidth,h=box.clientHeight;if(w===W&&h===H)return;W=w;H=h;R.setPixelRatio(min(devicePixelRatio,2));R.setSize(w,h,false);cam.aspect=w/h;cam.updateProjectionMatrix();if(!S.sel){tgt=home();if(!cur)cur={...tgt}}dirty=true}
function paint(){for(const h of HOMES){const[a,b]=parts[h.id],y=ok(h);for(let i=a;i<b;i++)im.setColorAt(i,y?col.set(B[i][6]):col.set(B[i][6]).lerp(new T.Color('#b9c6c4'),.55))}im.instanceColor.needsUpdate=true;dirty=true}
const topOf={House:1.75,Plot:.35,Flat:5.3,Shop:3};
function draw(){size();const az=cur.az+drag;cam.position.set(cur.x+sin(az)*cos(cur.el)*cur.d,cur.y+sin(cur.el)*cur.d,cur.z+cos(az)*cos(cur.el)*cur.d);cam.lookAt(cur.x,cur.y,cur.z);scene.fog.near=cur.d+6;scene.fog.far=cur.d+34;R.render(scene,cam);
 const rects=[];[...$('tags').children].map(b=>{const h=HOMES.find(q=>q.id===b.dataset.id);v.set(h.at[0],topOf[h.k],h.at[1]).project(cam);return[b,(v.x+1)/2*W,(1-v.y)/2*H]}).sort((a,b)=>b[2]-a[2]).forEach(([b,x,y])=>{const w=b.offsetWidth;b.style.visibility=x<-w/2||x>W+w/2||y<-10||y>H+40?'hidden':'';x=min(W-w/2-6,max(w/2+6,x));y=max(58,y);b.style.transform=`translate(${x-w/2}px,${y-50}px)`})}
map.sync=()=>{paint();ring.visible=!!S.sel};map.go=h=>{if(h){const[x,z,w]=h.at,big=h.k==='Flat'?[4.9,4.7]:h.k==='Shop'?[6.3,4.7]:[w+.16,2.72];ring.position.set(x,.008,z);ring.scale.set(big[0]+.14,.09,big[1]+.14);ring.visible=true;const n=W/H<1.1;tgt={x,y:h.k==='Flat'?2.1:h.k==='Shop'?1:.5,z,d:(h.k==='Flat'?19:h.k==='Shop'?16:12.5)*(n?1.15:1),az:h.at[3]<0?PI-.55:.5,el:.5}}else{ring.visible=false;tgt=home()}drag=vel=0;if(still||location.hash==='#manual')cur={...tgt};R.shadowMap.needsUpdate=true;paint()};
box.addEventListener('pointerdown',e=>{if(e.target.closest('button'))return;px=e.clientX;box.setPointerCapture(e.pointerId)});box.addEventListener('pointermove',e=>{if(px===null)return;vel=-(e.clientX-px)*.005;drag+=vel;px=e.clientX;dirty=true});const up=()=>px=null;box.addEventListener('pointerup',up);box.addEventListener('pointercancel',up);
let last=0;function loop(t){requestAnimationFrame(loop);const dt=min(.05,(t-last)/1000);last=t;if(scrollY>innerHeight)return;size();const k=1-Math.pow(.012,dt);let mv=0;for(const q in tgt){const d=tgt[q]-cur[q];if(abs(d)>.001){cur[q]+=d*k;mv=1}}if(px===null&&abs(vel)>.0002){vel*=Math.pow(.04,dt);drag+=vel;mv=1}if(mv||dirty){dirty=false;draw()}}
size();map.sync();draw();document.documentElement.classList.add('ready');new ResizeObserver(()=>{dirty=true}).observe(box);
window.lab={draw,cv,open(id){open(id);draw()},R};if(location.hash!=='#manual')requestAnimationFrame(loop);
