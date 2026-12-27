import * as T from 'three';
import {GLTFLoader} from './vendor/loaders/GLTFLoader.js';
const {sin,cos,PI,max,min,abs,floor}=Math,mix=(a,b,t)=>a+(b-a)*t,cv=$('c'),st=$('st'),still=matchMedia('(prefers-reduced-motion:reduce)').matches,manual=location.hash==='#manual';
const R=new T.WebGLRenderer({canvas:cv,antialias:true,alpha:true,preserveDrawingBuffer:manual});R.toneMapping=T.ACESFilmicToneMapping;R.shadowMap.enabled=true;R.shadowMap.type=T.PCFSoftShadowMap;
const scene=new T.Scene,cam=new T.PerspectiveCamera(24,1,.1,60);
{const s=new T.Scene;s.background=new T.Color('#3a4352');const b=(w,h,x,y,z,c,k)=>{const m=new T.Mesh(new T.PlaneGeometry(w,h),new T.MeshBasicMaterial({color:new T.Color(c).multiplyScalar(k),side:T.DoubleSide}));m.position.set(x,y,z);m.lookAt(0,0,0);s.add(m)};b(8,5,-3,7,3,'#fff',4.5);b(4,6,7,3,1,'#fff',3);b(3,5,-7,2,-2,'#fff',2.2);b(10,2,0,1,8,'#fff',.9);const p=new T.PMREMGenerator(R);scene.environment=p.fromScene(s,.03,.1,60).texture;p.dispose()}
const key=new T.DirectionalLight('#fff',2.4),rim=new T.DirectionalLight('#fff',2),fill=new T.DirectionalLight('#fff',0);key.castShadow=true;key.shadow.mapSize.set(1024,1024);Object.assign(key.shadow.camera,{left:-1.7,right:1.7,top:1.7,bottom:-1.7,near:1,far:14});key.shadow.normalBias=.02;key.shadow.radius=6;scene.add(key,rim,fill);
const ground=new T.Mesh(new T.PlaneGeometry(14,14).rotateX(-PI/2),new T.ShadowMaterial({opacity:.5}));ground.receiveShadow=true;scene.add(ground);
const ct=(()=>{const c=document.createElement('canvas');c.width=256;c.height=128;const x=c.getContext('2d');x.scale(1,.5);const g=x.createRadialGradient(128,128,8,128,128,126);g.addColorStop(0,'rgba(0,0,0,.95)');g.addColorStop(.55,'rgba(0,0,0,.6)');g.addColorStop(1,'rgba(0,0,0,0)');x.fillStyle=g;x.fillRect(0,0,256,256);return new T.CanvasTexture(c)})();
const contact=new T.Mesh(new T.PlaneGeometry(2.5,1.2).rotateX(-PI/2),new T.MeshBasicMaterial({map:ct,transparent:true,depthWrite:false}));contact.position.y=.003;scene.add(contact);
const shoe=new T.Group,mirror=new T.Group,body=new T.Group;shoe.add(body);scene.add(shoe,mirror);
const gl=await new GLTFLoader().loadAsync('model/shoe.glb'),src=gl.scene.getObjectByProperty('isMesh',true),mats=await Promise.all([0,1,2].map(i=>gl.parser.getDependency('material',i)));
mats.forEach(m=>{[m.map,m.normalMap,m.roughnessMap].forEach(t=>t&&(t.anisotropy=8));m.envMapIntensity=1});
gl.scene.updateMatrixWorld(true);const g=src.geometry.clone().applyMatrix4(src.matrixWorld);g.computeBoundingBox();const bb=g.boundingBox,sz=bb.getSize(new T.Vector3),ce=bb.getCenter(new T.Vector3);g.translate(-ce.x,-bb.min.y,-ce.z);const K=2/max(sz.x,sz.z);g.scale(K,K,K);if(sz.z>sz.x)g.rotateY(PI/2);
const mesh=new T.Mesh(g,mats[S.c]);mesh.castShadow=mesh.receiveShadow=true;mesh.position.y=-.45;body.add(mesh);body.position.y=.45;
/* wet road: the same shoe, upside down and faded with depth */
const ref=mats.map(m=>{const r=m.clone();r.transparent=true;r.depthWrite=true;r.onBeforeCompile=s=>{s.uniforms.uO=RO;s.vertexShader=s.vertexShader.replace('#include <common>','#include <common>\nvarying float vY;').replace('#include <project_vertex>','#include <project_vertex>\nvY=(modelMatrix*vec4(transformed,1.)).y;');s.fragmentShader=s.fragmentShader.replace('#include <common>','#include <common>\nvarying float vY;uniform float uO;').replace('#include <opaque_fragment>','#include <opaque_fragment>\ngl_FragColor.a=uO*clamp(1.+vY*1.15,0.,1.);if(vY>.0)discard;')};return r}),RO={value:0};
const mm=new T.Mesh(g,ref[S.c]);mm.position.y=-.45;const mb=new T.Group;mb.add(mm);mb.position.y=.45;const ms=new T.Group;ms.add(mb);mirror.add(ms);mirror.scale.y=-1;mirror.renderOrder=-1;
on3d.colour=i=>{mesh.material=mats[i];mm.material=ref[i];dirty=true};
/* scenes: y lift, rx ry rz turn, s size, px py place on screen (computer, phone), light */
const K5=[
 {y:0,rx:0,ry:-.42,rz:0,s:1,px:.7,py:.8,mx:.5,my:.84,ms:.86,d:0,n:0,g:1,f:0},
 {y:.42,rx:-1.12,ry:-.5,rz:.42,s:.98,px:.69,py:.84,mx:.5,my:.93,ms:.82,d:0,n:0,g:.25,f:0},
 {y:.12,rx:.1,ry:-2.35,rz:-.12,s:1.15,px:.7,py:.8,mx:.5,my:.87,ms:.86,d:0,n:0,g:.7,f:0},
 {y:0,rx:0,ry:.36,rz:0,s:1.04,px:.69,py:.8,mx:.5,my:.84,ms:.88,d:1,n:1,g:1,f:0},
 {y:.16,rx:.16,ry:-.6,rz:.08,s:1.08,px:.7,py:.7,mx:.5,my:.36,ms:.82,d:1,n:0,g:.45,f:1}];
let W=0,H=0,small=false,dirty=true,P=-1,drag=0,v=0,px=null,ry=0;const col=(a,b,t)=>new T.Color(a).lerp(new T.Color(b),t);
function size(){const w=cv.clientWidth,h=cv.clientHeight;if(w===W&&h===H)return;W=w;H=h;small=innerWidth<=820;R.setPixelRatio(min(devicePixelRatio,small?1.75:2));R.setSize(w,h,false);cam.aspect=w/h;dirty=true}
function pose(q,t){size();const i=min(3,floor(q)),f=q-i,a=K5[i],b=K5[i+1],k=n=>mix(a[n],b[n],f);const hop=(i===2||i===0)?sin(f*PI)*.35:sin(f*PI)*.12;
 const n=k('n'),fl=k('f'),y=k('y')+hop,bob=still?0:sin(t*1.3)*.02*min(1,y*3);
 for(const o of[shoe,ms]){o.position.y=y+bob;o.rotation.set(0,0,0)}body.rotation.set(k('rx'),0,k('rz'));mb.rotation.copy(body.rotation);const yaw=k('ry')+drag;shoe.rotation.y=ms.rotation.y=yaw;
 const wpx=small?W*.96*k('ms'):min(W*.52,H*.98)*k('s'),D=2*W/wpx/(2*Math.tan(12*PI/180)*cam.aspect),el=.17;cam.position.set(0,.4+sin(el)*D,cos(el)*D);cam.lookAt(0,.4,0);const X=(small?k('mx'):k('px'))*W,Y=(small?k('my'):k('py'))*H;const gy=.4*cos(el)/(2*Math.tan(12*PI/180)*D)*H;cam.setViewOffset(W,H,W/2-X,H/2+gy-Y,W,H);cam.updateProjectionMatrix();
 /* dawn: pink from behind, blue above. night: street lamp on the right, shop light on the left */
 key.position.set(mix(mix(2.5,3.6,n),-2,fl),mix(5,4.6,n),mix(mix(1.8,-1.2,n),3.4,fl));key.color=col(col('#ffd2b8','#ffb347',n),'#fff',fl);key.intensity=mix(mix(2.1,3.6,n),2.6,fl);
 rim.position.set(mix(3,2,n),2,-4);rim.color=col(col('#ff9d7a','#ffa32b',n),'#fff',fl);rim.intensity=mix(mix(3.4,5,n),1.2,fl);fill.position.set(-4,1.6,2.6);fill.color=col('#a9c4ff','#4f86ff',n);fill.intensity=mix(mix(1.1,2.2,n),.5,fl);
 scene.environmentIntensity=mix(mix(.62,.3,n),1,fl);R.toneMappingExposure=mix(1.08,1.15,n);RO.value=n*.5;mirror.visible=n>.02;
 const near=1/(1+y*3.2);ground.material.opacity=mix(.42,.5,n)*k('g')*(1-fl*.85);contact.material.opacity=k('g')*near*mix(.95,1,n);contact.scale.setScalar(1+y*.5);contact.rotation.y=yaw;
 R.render(scene,cam)}
cv.addEventListener('pointerdown',e=>{px=e.clientX;cv.setPointerCapture(e.pointerId)});cv.addEventListener('pointermove',e=>{if(px===null)return;const d=(e.clientX-px)*.009;drag+=d;v=d*50;px=e.clientX;dirty=true});const up=()=>px=null;cv.addEventListener('pointerup',up);cv.addEventListener('pointercancel',up);
let last=0,seen=0;function loop(t){requestAnimationFrame(loop);if(scrollY>$('run').offsetTop+$('run').offsetHeight)return;const dt=min(.05,(t-last)/1000);last=t;const go=stepPos(pos());P=P<0||still?go:P+(go-P)*(1-Math.pow(.0009,dt));if(abs(P-go)<.0008)P=go;if(go!==seen){seen=go}if(px===null){v*=Math.pow(.1,dt);drag+=v*dt;if(abs(P-go)>.01)drag*=Math.pow(.05,dt)}words(P);pose(P,t/1000)}
document.documentElement.classList.add('ready');
window.lab={go(q,c){if(c!=null){S.c=c;paint()}words(q);pose(q,0)},R,scene,cam,cv,ground,contact};
if(manual)lab.go(0);else requestAnimationFrame(loop);
