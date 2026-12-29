/* The 3D stage: pairs of shoes stand in a line and walk past. One of them can be picked up and turned. */
import * as THREE from 'three';
import {GLTFLoader} from 'three/examples/jsm/loaders/GLTFLoader.js';
import {MeshoptDecoder} from 'three/examples/jsm/libs/meshopt_decoder.module.js';
const {MathUtils:{clamp,lerp,degToRad}}=THREE,ease=t=>t*t*(3-2*t),C=h=>new THREE.Color(h);
const BASE={leather:'#6d3515',leather2:'#3c1c0d',lining:'#b98a58',insole:'#c79c66',sole:'#1d1815',welt:'#b8884f',stitch:'#e8d6ad',stitch2:'#9a7748',metal:'#cdb68a',gold:'#d9a944',trim:'#d9a944',plait0:'#a8622c',plait1:'#dcae70',heelblock:'#2f2621',tread:'#2b2622',slot:'#120b07',embm:'#6b1518',embf:'#0a5a54'};
export function makeStage(cv,PAIRS,opt){
  const R=new THREE.WebGLRenderer({canvas:cv,alpha:true,antialias:true,powerPreference:'high-performance'});R.toneMapping=THREE.NeutralToneMapping;R.toneMappingExposure=1.0;R.setClearColor(0,0);
  const S=new THREE.Scene(),cam=new THREE.PerspectiveCamera(26,1,.1,60),maxA=Math.min(8,R.capabilities.getMaxAnisotropy());
  /* a small photo studio: soft boxes around the shoes */
  {const r=new THREE.Scene(),box=(c,i,w,h,x,y,z)=>{const m=new THREE.Mesh(new THREE.PlaneGeometry(w,h),new THREE.MeshBasicMaterial({color:C(c).multiplyScalar(i),side:2}));m.position.set(x,y,z);m.lookAt(0,0,0);r.add(m)};r.background=C('#8d8a86').multiplyScalar(.62);
    box('#ffffff',7.5,5,3.2,-1.5,6,2.5);box('#fff3e2',5.5,2.2,5,-7,2.4,1.5);box('#eef4ff',4.2,1.6,5,7,2.6,-1);box('#ffffff',3,7,1,0,2.4,8);box('#fff',3.5,5,.7,2,3.2,-7);box('#6d655d',1,14,14,0,-5,0);
    const p=new THREE.PMREMGenerator(R);S.environment=p.fromScene(r,.03).texture;p.dispose()}
  S.environmentIntensity=1.05;const key=new THREE.DirectionalLight('#fff6ea',1.5);S.add(key);S.add(key.target);
  const TL=new THREE.TextureLoader(),tex=(u,srgb)=>{const t=TL.load(u,()=>dirty=true);t.wrapS=t.wrapT=THREE.RepeatWrapping;t.anisotropy=maxA;if(srgb)t.colorSpace=THREE.SRGBColorSpace;return t};
  const img=u=>new Promise((ok,no)=>{const i=new Image;i.onload=()=>ok(i);i.onerror=no;i.src=u});
  const leatherN=tex('img/leather-n.webp'),leatherR=tex('img/leather-r.webp');let dirty=true;
  /* the pattern under a rubber sole */
  const treadT=(()=>{const c=document.createElement('canvas');c.width=c.height=256;const x=c.getContext('2d');x.fillStyle='#fff';x.fillRect(0,0,256,256);x.strokeStyle='#000';x.lineWidth=9;x.lineJoin='miter';for(let i=-2;i<10;i++){x.beginPath();for(let k=0;k<=8;k++)x.lineTo(k*32,i*32+(k%2?22:0));x.stroke()}const t=new THREE.CanvasTexture(c);t.wrapS=t.wrapT=THREE.RepeatWrapping;t.repeat.set(1.5,1.5);t.anisotropy=maxA;return t})();
  const L=new GLTFLoader();L.setMeshoptDecoder(MeshoptDecoder);
  const stampCv=[0,1].map(()=>{const c=document.createElement('canvas');c.width=c.height=512;return c}),stampT=stampCv.map(c=>{const t=new THREE.CanvasTexture(c);t.colorSpace=THREE.SRGBColorSpace;t.anisotropy=maxA;t.flipY=false;return t});
  function stamp(text){stampCv.forEach((c,k)=>{const x=c.getContext('2d');x.setTransform(1,0,0,1,0,0);x.clearRect(0,0,512,512);if(!k){x.translate(512,0);x.scale(-1,1)}x.textAlign='center';x.fillStyle='#5b3214';x.strokeStyle='#5b3214';const t=(text||'').trim();let f=150;do{x.font=`700 ${f}px Gabarito,Arial`;f-=4}while(x.measureText(t).width>440&&f>40);x.textBaseline='middle';x.fillText(t,256,250);x.lineWidth=5;x.beginPath();x.moveTo(150,350);x.lineTo(362,350);x.moveTo(150,150);x.lineTo(362,150);x.stroke();stampT[k].needsUpdate=true});dirty=true}
  /* materials for one pair */
  function mats(P){const M={},emb={khussa:'embm',mirwah:'embf'}[P.id],mk=(n,o)=>{const phys=o.clearcoat!==undefined||o.sheen!==undefined;return M[n]=new (phys?THREE.MeshPhysicalMaterial:THREE.MeshStandardMaterial)({color:C(BASE[n]||'#888'),vertexColors:true,roughness:.6,...o})};
    const lea={normalMap:leatherN,normalScale:new THREE.Vector2(.75,.75),roughnessMap:leatherR};
    mk('leather',{...lea,roughness:.62,clearcoat:P.id==='loafer'||P.id==='peshawari'?.55:.18,clearcoatRoughness:P.id==='loafer'||P.id==='peshawari'?.22:.4});mk('leather2',{...lea,roughness:.7});mk('lining',{...lea,roughness:.95,side:2});mk('insole',{...lea,roughness:.9});mk('sole',{roughness:.86});mk('heelblock',{roughness:.6});{const soft=P.id==='loafer'||emb;const o=soft?{...lea,roughness:.8}:{bumpMap:treadT,bumpScale:6,roughness:.9};mk('tread',o);if(soft)M.tread.color=C('#a8703c')}mk('welt',{...lea,roughness:.95});mk('stitch',{roughness:.85});mk('stitch2',{roughness:.85});mk('metal',{metalness:1,roughness:.28});mk('gold',{metalness:.85,roughness:.38});mk('trim',{metalness:.85,roughness:.38});mk('plait0',{...lea,roughness:.75});mk('plait1',{...lea,roughness:.75});mk('slot',{roughness:.95,side:2});
    M.stamp=new THREE.MeshStandardMaterial({map:stampT[0],transparent:true,roughness:.7,polygonOffset:true,polygonOffsetFactor:-2});M.stampL=M.stamp.clone();M.stampL.map=stampT[1];
    if(emb)for(const q of['','_q']){const c=document.createElement('canvas'),m=document.createElement('canvas');c.width=m.width=1024;c.height=m.height=q?256:1024;const t=new THREE.CanvasTexture(c),r=new THREE.CanvasTexture(m);t.colorSpace=THREE.SRGBColorSpace;[t,r].forEach(t=>{t.wrapS=THREE.RepeatWrapping;t.anisotropy=maxA;t.flipY=true});const nm=tex(`img/${emb}-${q?'qn':'n'}.webp`);mk(emb+q,{map:t,normalMap:nm,normalScale:new THREE.Vector2(1.1,1.1),metalnessMap:r,roughnessMap:r,metalness:1,roughness:1,color:C('#fff')});M[emb+q].userData={c,m,t,r,u:`img/${emb}${q?'-q':''}.webp`}}
    M.paint=async base=>{for(const q of['','_q']){const m=M[emb+q];if(!m)continue;const d=m.userData;d.i=d.i||await img(d.u);const x=d.c.getContext('2d');x.globalCompositeOperation='source-over';x.fillStyle=base;x.fillRect(0,0,d.c.width,d.c.height);x.drawImage(d.i,0,0,d.c.width,d.c.height);const y=d.m.getContext('2d');y.globalCompositeOperation='source-over';y.clearRect(0,0,d.m.width,d.m.height);y.drawImage(d.i,0,0,d.m.width,d.m.height);y.globalCompositeOperation='source-in';y.fillStyle='rgb(0,92,120)';y.fillRect(0,0,d.m.width,d.m.height);y.globalCompositeOperation='destination-over';y.fillStyle='rgb(0,150,0)';y.fillRect(0,0,d.m.width,d.m.height);d.t.needsUpdate=d.r.needsUpdate=true}dirty=true};
    return M}
  const pairs=PAIRS.map(P=>({P,g:new THREE.Group(),feet:[],ok:false,colour:0,to:{}}));pairs.forEach(p=>S.add(p.g));
  const TOE=degToRad(180-24),dir=new THREE.Vector3(Math.cos(TOE),0,Math.sin(-TOE)*-1),side=new THREE.Vector3(-dir.z,0,dir.x),GAP=5.6;
  function load(i){const p=pairs[i];return p.wait=p.wait||new Promise((ok,no)=>L.load(`model/${p.P.id}.glb`,g=>{const M=p.M=mats(p.P);const root=g.scene;root.updateMatrixWorld(true);
      for(const k of[0,1]){const f=new THREE.Group(),b=root.clone(true);b.traverse(o=>{if(!o.isMesh)return;const n=(o.material.name||'').replace(/\.\d+$/,'');o.material=M[n==='stamp'&&k?'stampL':n]||M.leather;o.renderOrder=n==='stamp'?2:0;o.frustumCulled=false});if(k)b.scale.z*=-1;const tilt=new THREE.Group();tilt.add(b);f.add(tilt);
        const sh=new THREE.Mesh(new THREE.PlaneGeometry(4.655,2.327),new THREE.MeshBasicMaterial({map:tex(`model/${p.P.id}-s.webp`),color:p.P.ink==='#fff'?C(p.P.bg).multiplyScalar(.16):C(p.P.ink),transparent:true,depthWrite:false,opacity:.6}));sh.rotation.x=-Math.PI/2;sh.scale.y=k?-1:1;sh.material.side=2;sh.position.y=.004;sh.renderOrder=-1;f.add(sh);f.tilt=tilt;f.sh=sh;p.g.add(f);p.feet.push(f)}
      p.ok=true;colour(i,p.colour,true);dirty=true;ok()},undefined,no))}
  function colour(i,c,now){const p=pairs[i];p.colour=c;if(!p.M)return;const v=p.P.colours[c];p.to={};for(const n in BASE)if(p.M[n]&&n!=='tread'&&!n.startsWith('emb'))p.to[n]=C(v[n]||BASE[n]);if(v.base)p.M.paint(v.base);if(now)for(const n in p.to)p.M[n].color.copy(p.to[n]);dirty=true}
  /* state */
  const st={p:0,open:0,which:0,yaw:0,pitch:.2,dist:7,look:new THREE.Vector3(),shift:[0,0],W:1,H:1};
  function size(q=1){const w=cv.clientWidth,h=cv.clientHeight;if(!w)return;st.W=w;st.H=h;R.setPixelRatio(Math.min(devicePixelRatio||1,opt.small?1.75:2)*q);R.setSize(w,h,false);cam.aspect=w/h;cam.updateProjectionMatrix();dirty=true}
  const v=new THREE.Vector3(),w=new THREE.Vector3();
  function pose(){const o=ease(st.open),n=pairs.length;
    pairs.forEach((p,i)=>{let d=i-st.p;d-=Math.round(d/n)*n;p.d=d;const vis=Math.abs(d)<1.6&&p.ok;p.g.visible=vis&&!(st.open>.98&&i!==st.which);if(!p.g.visible)return;const s=-d*GAP;p.g.position.copy(dir).multiplyScalar(s-(i===st.which?0:o*Math.sign(d||1)*6));
      const fr=st.p-Math.round(st.p),env=Math.min(1,Math.abs(Math.sin(Math.PI*st.p))*1.6),ph=st.p*Math.PI*2*3;
      p.feet.forEach((f,k)=>{const g=k?-1:1,sw=Math.sin(ph)*g,up=Math.max(0,Math.cos(ph)*g)*env,rest=(1-env)*(k?-.32:.22),lone=i===st.which?o:0;let a=(sw*.72*env+rest)*(1-lone)-(k?lone*9:0),b=(k?-.62:.62)*(1-lone);
        /* side by side: the right shoe is on the walker's right */f.position.copy(dir).multiplyScalar(a).addScaledVector(side,b);f.rotation.y=Math.atan2(-dir.z,dir.x)+(k?.10:-.10)*(1-lone)*(1-env*.6);const lift=up*.5;f.tilt.position.y=lift;f.tilt.rotation.z=-up*.30+Math.max(0,-sw)*env*.10;f.sh.material.opacity=.62*(1-up*.6)*(1-clamp((Math.abs(d)-1)/.5,0,1))*(lone&&st.pitch<0?clamp(1+st.pitch*6,0,1):1);f.sh.scale.set(1+up*.12,(k?-1:1)*(1+up*.12),1);f.visible=!(k&&lone>.97)})})
    /* camera: standing back for the line, close for one shoe */
    const land=cam.aspect>1,base=land?clamp(8.7*1.5/Math.min(cam.aspect,1.9),7.7,12):clamp(8.5/cam.aspect,13,19),yaw=lerp(0,st.yaw,o),pit=lerp(.26,st.pitch,o),dist=lerp(base,st.dist,o);w.set(0,lerp(land?.52:.45,.42,o),0).lerp(st.look,o);v.set(Math.sin(yaw)*Math.cos(pit),Math.sin(pit),Math.cos(yaw)*Math.cos(pit)).multiplyScalar(dist).add(w);cam.position.copy(v);cam.up.set(0,1,0);cam.lookAt(w);
    const X=lerp(0,st.shift[0],o)*st.W,Y=lerp(land?-.045:-.09,st.shift[1],o)*st.H;cam.setViewOffset(st.W,st.H,-X,-Y,st.W,st.H);key.position.copy(v).add(new THREE.Vector3(-3,5,1));key.target.position.copy(w);key.target.updateMatrixWorld()}
  function tick(dt){let move=dirty;for(const p of pairs)if(p.M)for(const n in p.to){const c=p.M[n].color,t=p.to[n];if(Math.abs(c.r-t.r)+Math.abs(c.g-t.g)+Math.abs(c.b-t.b)>.002){c.lerp(t,1-Math.exp(-dt/120));move=true}else c.copy(t)}
    if(!move)return false;dirty=false;pose();R.render(S,cam);return true}
  return{load,colour,stamp,size,tick,st,pairs,poke(){dirty=true},R,cam,S}}
