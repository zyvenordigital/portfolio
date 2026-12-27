// The 3D glass: liquid that drains, pours and sloshes, with toppings and falling ingredients. All shapes are made in code.
import * as T from 'three';
import {RoomEnvironment} from 'three/addons/environments/RoomEnvironment.js';
import {mergeGeometries} from 'three/addons/utils/BufferGeometryUtils.js';
const {sin,cos,PI,max,min,abs,floor,pow,sqrt}=Math,TAU=PI*2,mix=(a,b,t)=>a+(b-a)*t,cl=(x,a=0,b=1)=>min(b,max(a,x)),sm=t=>t*t*(3-2*t);
let seed=11;const rnd=()=>{seed=seed*16807%2147483647;return seed/2147483647};
const still=matchMedia('(prefers-reduced-motion:reduce)').matches,manual=location.hash==='#manual';
/* ---------- geometry helpers ---------- */
const hash=(x,y,z)=>{const s=sin(x*127.1+y*311.7+z*74.7)*43758.5453;return s-floor(s)};
function noise(x,y,z){const X=floor(x),Y=floor(y),Z=floor(z),u=sm(x-X),v=sm(y-Y),w=sm(z-Z),h=(a,b,c)=>hash(X+a,Y+b,Z+c);return mix(mix(mix(h(0,0,0),h(1,0,0),u),mix(h(0,1,0),h(1,1,0),u),v),mix(mix(h(0,0,1),h(1,0,1),u),mix(h(0,1,1),h(1,1,1),u),v),w)*2-1}
function warp(g,f){const p=g.attributes.position;for(let i=0;i<p.count;i++)p.setXYZ(i,...f(p.getX(i),p.getY(i),p.getZ(i)));g.computeVertexNormals();return g}
const lump=(g,f,a)=>warp(g,(x,y,z)=>{const n=1+noise(x*f+9,y*f+5,z*f+3)*a+noise(x*f*2.6,y*f*2.6,z*f*2.6)*a*.4;return[x*n,y*n,z*n]});
function surf(nu,nv,f,wrap=true){const P=[],U=[],I=[],w=nu+1;for(let j=0;j<=nv;j++)for(let i=0;i<=nu;i++){P.push(...f(i/nu,j/nv));U.push(i/nu,j/nv)}
 for(let j=0;j<nv;j++)for(let i=0;i<nu;i++){const a=j*w+i;I.push(a,a+1,a+w,a+1,a+w+1,a+w)}
 const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(P,3));g.setAttribute('uv',new T.Float32BufferAttribute(U,2));g.setIndex(I);g.computeVertexNormals();
 if(wrap){const n=g.attributes.normal,v=new T.Vector3;for(let j=0;j<=nv;j++){const a=j*w,b=a+nu;v.set(n.getX(a)+n.getX(b),n.getY(a)+n.getY(b),n.getZ(a)+n.getZ(b)).normalize();n.setXYZ(a,v.x,v.y,v.z);n.setXYZ(b,v.x,v.y,v.z)}}return g}
const around=(r,y,a)=>[cos(-a)*r,y,sin(-a)*r]; // outward faces when v goes up
function rbox(s,r=.22,n=5){const g=new T.BoxGeometry(1,1,1,n*2,n*2,n*2),h=.5-r*.5;return warp(g,(x,y,z)=>{const c=[x,y,z].map(q=>cl(q,-h,h)),d=[x-c[0],y-c[1],z-c[2]],l=Math.hypot(...d)||1,k=min(1,(r*.5)/l*(l>0?1:0));return[0,1,2].map(i=>(c[i]+d[i]*(l>1e-6?min(1,r*.5/l):0))*s)})}
const M=(c,o={})=>new T.MeshPhysicalMaterial({color:c,roughness:.55,...o});
const mesh=(g,m,x=0,y=0,z=0)=>{const o=new T.Mesh(g,m);o.position.set(x,y,z);o.castShadow=o.receiveShadow=true;return o};
const group=(...a)=>{const g=new T.Group;g.add(...a);return g};
/* ---------- glass profile ---------- */
const GH=2.5,FULL=2.12,BASE=.2,rOut=y=>mix(.6,.86,pow(y/GH,.9)),rIn=y=>rOut(y)-.05;
const flute=(y,a)=>-.022*pow(abs(sin(a*11)),.7)*cl((1.18-y)*7)*cl((y-.05)*14);
const outer=surf(352,70,(u,v)=>{const a=u*TAU,y=v*GH;let r=rOut(y);if(v<.03)r-=.05*(1-v/.03);return around(r+flute(y,a)+(v>.985?-.012*(v-.985)/.015:0),y,a)});
const inner=surf(120,40,(u,v)=>around(rIn(mix(BASE,GH,v)),mix(BASE,GH,v),-u*TAU));
const lip=new T.TorusGeometry(rOut(GH)-.026,.028,14,140).rotateX(PI/2).translate(0,GH,0);
/* additive layer = reflections only; edge layer = the darker rim you see in real glass */
const shine=new T.MeshPhysicalMaterial({color:'#000',roughness:.045,metalness:0,specularIntensity:1,envMapIntensity:1.5,transparent:true,blending:T.AdditiveBlending,depthWrite:false});
const edgeU={c:{value:new T.Color('#fff')}};
const edge=new T.ShaderMaterial({uniforms:edgeU,transparent:true,depthWrite:false,vertexShader:'varying vec3 n,v;void main(){n=normalize(normalMatrix*normal);vec4 p=modelViewMatrix*vec4(position,1.);v=-p.xyz;gl_Position=projectionMatrix*p;}',fragmentShader:'varying vec3 n,v;uniform vec3 c;void main(){float f=1.-abs(dot(normalize(n),normalize(v)));gl_FragColor=vec4(mix(vec3(1.),c,smoothstep(.75,1.,f)*.55),.05+.5*pow(f,3.));}'});
/* ---------- liquid ---------- */
const LU={lvl:{value:0},tilt:{value:new T.Vector2},amp:{value:0},t:{value:0},c0:{value:new T.Color},c1:{value:new T.Color},c2:{value:new T.Color},c3:{value:new T.Color},streak:{value:1},seeds:{value:0},ice:{value:0}};
const GL=`uniform float lvl,amp,t,streak,seeds,ice;uniform vec2 tilt;uniform vec3 c0,c1,c2,c3;
float surfY(vec2 p){float r=length(p);return lvl+dot(tilt,p)+amp*(.05*sin(p.x*9.+t*9.)+.04*cos(p.y*11.-t*11.)+.03*sin(r*22.-t*16.));}
float h3(vec3 p){return fract(sin(dot(p,vec3(127.1,311.7,74.7)))*43758.5453);}
float n3(vec3 p){vec3 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(mix(h3(i),h3(i+vec3(1,0,0)),f.x),mix(h3(i+vec3(0,1,0)),h3(i+vec3(1,1,0)),f.x),f.y),mix(mix(h3(i+vec3(0,0,1)),h3(i+vec3(1,0,1)),f.x),mix(h3(i+vec3(0,1,1)),h3(i+vec3(1,1,1)),f.x),f.y),f.z);}
vec3 liquid(vec3 p){vec3 q=p*vec3(2.2,1.1,2.2);float w=n3(q+vec3(0,t*.05,0)),w2=n3(q*2.3+w*2.+7.);float y=p.y/2.2+(w-.5)*.42;
 vec3 c=mix(c0,c1,smoothstep(.08,.42,y));c=mix(c,c2,smoothstep(.62,1.02,y));
 float a=atan(p.z,p.x);float s=abs(n3(vec3(cos(a)*2.4,p.y*1.15+w2*.9,sin(a)*2.4)+3.)-.5);c=mix(c,c3,streak*(1.-smoothstep(.015,.075,s))*smoothstep(.25,.9,p.y)*.8);
 if(seeds>0.){vec3 g=p*vec3(17.),i=floor(g);float d=length(fract(g)-.5-.42*(vec3(h3(i+3.),h3(i+5.),h3(i+9.))-.5));c=mix(c,vec3(.03,.015,.02),(1.-smoothstep(.26,.34,d))*step(.45,h3(i))*(1.-smoothstep(.55,.95,p.y+(w-.5)*.4))*seeds);}
 c*=1.-ice*.22*(n3(p*26.)-.35);return c;}`;
function liqMat(top){const m=M('#fff',{roughness:.3,clearcoat:.5,clearcoatRoughness:.15,side:top?T.DoubleSide:T.FrontSide});m.onBeforeCompile=s=>{Object.assign(s.uniforms,LU);
 s.vertexShader=s.vertexShader.replace('#include <common>','#include <common>\nvarying vec3 vP;'+GL).replace('#include <begin_vertex>',top?`float R=mix(.6,.86,pow(max(lvl,.2)/2.5,.9))-.056;vec3 transformed=vec3(position.x*R,0.,position.z*R);transformed.y=surfY(transformed.xz);vP=transformed;`:'vec3 transformed=position;vP=position;');
 s.fragmentShader=s.fragmentShader.replace('#include <common>','#include <common>\nvarying vec3 vP;'+GL).replace('#include <color_fragment>',(top?'':'if(vP.y>surfY(vP.xz))discard;')+(top?'diffuseColor.rgb=mix(liquid(vP),c2,.75);':'diffuseColor.rgb=liquid(vP);')).replace('#include <emissivemap_fragment>','totalEmissiveRadiance+=diffuseColor.rgb*.2;')};m.customProgramCacheKey=()=>top?'lt':'ls';return m}
const body=mesh(mergeGeometries([surf(140,60,(u,v)=>{const y=mix(BASE,GH,v);return around(rIn(y)-.006,y,u*TAU)}),surf(60,3,(u,v)=>around(max(.001,v*(rIn(BASE)-.006)),BASE,u*TAU))]),liqMat(false));
const top=mesh(surf(90,22,(u,v)=>around(max(.001,v),0,-u*TAU)),liqMat(true));body.castShadow=top.castShadow=false;top.frustumCulled=false;
/* ---------- shared materials ---------- */
const cream=M('#fff4e2',{roughness:.42,sheen:.4,sheenColor:new T.Color('#ffd9b0')}),nut=M('#93aa3f',{roughness:.75}),nutshell=M('#d9b483',{roughness:.6,side:T.DoubleSide}),mango=M('#ffa800',{roughness:.3,clearcoat:.5,emissive:'#ff9000',emissiveIntensity:.4}),leaf=M('#3f9a2c',{roughness:.5,side:T.DoubleSide,sheen:.5,sheenColor:new T.Color('#d4ff9a')}),petalM=M('#ef5f86',{roughness:.6,side:T.DoubleSide,sheen:.6,sheenColor:new T.Color('#ffd0d8')}),bean=M('#3a180a',{roughness:.35,clearcoat:.4}),jam=M('#2c0f42',{roughness:.22,clearcoat:.9,clearcoatRoughness:.2,sheen:.6,sheenColor:new T.Color('#9a7bd0')}),choc=M('#3b190c',{roughness:.4}),pistaCream=M('#dfe8b2',{roughness:.45}),kulfi=M('#ffe9c4',{roughness:.6}),sc=document.createElement('canvas'),st=new T.CanvasTexture(sc),paper=M('#fff',{map:st,roughness:.55,side:T.DoubleSide});sc.width=sc.height=128;st.colorSpace=T.SRGBColorSpace;st.wrapS=st.wrapT=T.RepeatWrapping;st.repeat.set(1,9);
function stripes(c){const x=sc.getContext('2d');x.fillStyle='#fffaf0';x.fillRect(0,0,128,128);x.fillStyle=c;for(const k of[-128,0,128]){x.beginPath();x.moveTo(0,k);x.lineTo(128,k+128);x.lineTo(128,k+186);x.lineTo(0,k+58);x.fill()}st.needsUpdate=true}

const iceM=new T.MeshPhysicalMaterial({color:'#eaf7ff',roughness:.08,transparent:true,opacity:.42,clearcoat:1,envMapIntensity:1.6,depthWrite:false});
/* ---------- ingredient shapes ---------- */
const nutG=lump(new T.IcosahedronGeometry(1,3),2,.12).scale(.055,.045,.085);
const petalG=surf(12,10,(u,v)=>{const x=(u-.5)*2,w=pow(sin(PI*(.03+v*.94)),.55)*.135;return[x*w,.06*x*x+.13*(v-.5)**2+.01*sin(x*5+v*4),(v-.5)*.3]},false);
const leafG=surf(14,44,(u,v)=>{const x=(u-.5)*2,w=pow(sin(PI*pow(v*.97+.015,.8)),.85)*.13*(1+.05*sin(v*48)*abs(x));return[x*w,.05*abs(x)-.016*sin((v*9-abs(x)*2.5)*PI)*abs(x)-.09*(v-.4)**2*2,(v-.5)*.46]},false);
const beanG=warp(new T.SphereGeometry(1,36,28),(x,y,z)=>{const g=y>0?.35*Math.exp(-((x+.12*sin(z*3))**2)/.012):0;return[x*.085,(y*(1-g)*.8)*.07,z*.12]});
const jamG=lump(new T.SphereGeometry(1,28,22),1.4,.05).scale(.1,.1,.15);
const cubeG=lump(rbox(.21,.26),6,.03),mangoG=lump(rbox(.2,.3),7,.05);
const shellG=lump(new T.SphereGeometry(1,20,12,0,PI),2,.05).scale(.075,.075,.11);
const curlG=surf(40,4,(u,v)=>{const a=u*7,r=.035+.012*u;return[cos(a)*r,(u-.5)*.2+(v-.5)*.045,sin(a)*r]},false);
const lemonT=(()=>{const c=document.createElement('canvas');c.width=c.height=256;const x=c.getContext('2d');x.fillStyle='#7fae1c';x.fillRect(0,0,256,256);x.translate(128,128);x.fillStyle='#f4f8d6';x.beginPath();x.arc(0,0,118,0,TAU);x.fill();for(let i=0;i<9;i++){x.save();x.rotate(i/9*TAU);const g=x.createRadialGradient(0,0,10,0,0,106);g.addColorStop(0,'#e9f3a0');g.addColorStop(1,'#bcd843');x.fillStyle=g;x.beginPath();x.moveTo(0,-9);x.lineTo(33,-93);x.quadraticCurveTo(0,-118,-33,-93);x.closePath();x.fill();x.restore()}const t=new T.CanvasTexture(c);t.colorSpace=T.SRGBColorSpace;return t})();
const lemon=()=>{const f=M('#fff',{map:lemonT,roughness:.3,clearcoat:.6}),g=mesh(new T.CylinderGeometry(.3,.3,.055,48),[M('#7fae1c',{roughness:.4}),f,f]);return g};
const swirl=(R,h,m,tw=2.6)=>mesh(surf(150,90,(u,v)=>{const a=u*TAU,t=v*tw*TAU+a,env=R*pow(1-v,.72)+.012,r=max(.002,env*(1+.14*cos(t))+.03*cos(a*8+v*18)*(1-v)*R);return around(r,v*h,a)}),m);
const nuts=(n,f)=>{const im=new T.InstancedMesh(nutG,nut,n),o=new T.Object3D,c=new T.Color;for(let i=0;i<n;i++){const[x,y,z]=f(i,n);o.position.set(x,y,z);o.rotation.set(rnd()*6,rnd()*6,rnd()*6);o.scale.setScalar(.35+rnd()*.5);o.updateMatrix();im.setMatrixAt(i,o.matrix);im.setColorAt(i,c.setHSL(.19+rnd()*.04,.45,.62+rnd()*.3))}im.castShadow=true;return im};
const at=(o,x,y,z,rx=0,ry=0,rz=0,s=1)=>{o.position.set(x,y,z);o.rotation.set(rx,ry,rz);o.scale.setScalar(s);return o};
/* ---------- toppings: y=0 is the liquid surface ---------- */
const RT=rIn(FULL)-.03;
const dome=(h,m)=>mesh(lump(surf(90,30,(u,v)=>around(max(.002,RT*sin((1-v)*PI/2+.0001)),h*sin(v*PI/2)*1-.02,u*TAU)),3,.035),m);
const TOP=[
 ()=>{const g=group(dome(.34,cream));for(let i=0;i<9;i++){const a=i*2.4,r=.1+.5*sqrt(i/9);g.add(at(mesh(mangoG,mango),cos(a)*r,.4-r*r*.42,sin(a)*r,rnd()*3,rnd()*3,0,.95))}g.add(nuts(60,()=>{const a=rnd()*TAU,r=.7*sqrt(rnd());return[cos(a)*r,.345*sqrt(max(0,1-(r/RT)**2))+.012,sin(a)*r]}));return g},
 ()=>{const g=group(dome(.12,cream),at(mesh(lump(new T.SphereGeometry(.44,48,36),4,.05),kulfi),-.1,.42,.02),mesh(lump(new T.TorusGeometry(.38,.1,14,70).rotateX(PI/2),6,.05),kulfi,-.1,.2,.02));const sev=M('#fff3d6',{roughness:.35});for(let i=0;i<15;i++){const a=rnd()*TAU,p=[...Array(5)].map((_,k)=>new T.Vector3(cos(a+k*.38)*(.5+.16*rnd()),.13+.09*sin(k*1.7+i)+rnd()*.05,sin(a+k*.38)*(.5+.16*rnd())));g.add(mesh(new T.TubeGeometry(new T.CatmullRomCurve3(p),24,.016,6),sev))}
  g.add(nuts(40,()=>{const a=rnd()*TAU,b=rnd()*.9;return[-.1+sin(b)*cos(a)*.45,.42+cos(b)*.45,.02+sin(b)*sin(a)*.45]}));g.add(at(mesh(petalG,petalM),.36,.3,.38,.5,1,.3,1.25),at(mesh(petalG,petalM),.5,.26,.05,.3,2.2,-.5,1.15),at(mesh(petalG,petalM),-.02,.9,.08,.2,.4,.2,1));return g},
 ()=>{const g=new T.Group;for(let i=0;i<20;i++){const a=i*2.4,r=.62*sqrt(i/20);g.add(at(mesh(cubeG,iceM),cos(a)*r,.02+.16*(1-r)+rnd()*.06,sin(a)*r,rnd()*3,rnd()*3,0,.8+rnd()*.3))}for(let i=0;i<8;i++){const a=i/8*TAU;g.add(at(mesh(leafG,leaf),.02+cos(a)*.17,.4+.12*(i%2),.1+sin(a)*.17,-.75+.3*(i%2),-a+PI/2,0,1.15-.2*(i%2)))}const l=lemon();at(l,.7,.36,.42,PI/2,0,-.55,1.12);g.add(l);return g},
 ()=>{const g=group(mesh(new T.CylinderGeometry(RT,RT,.05,80),cream,0,-.01,0),swirl(.7,.86,cream));for(let i=0;i<16;i++){const a=i*2.4,h=rnd()*.55,r=.64*pow(1-h/.86,.72)+.03;g.add(at(mesh(curlG,choc),cos(a)*r,h+.05,sin(a)*r,rnd()*3,rnd()*3,rnd()*3,1))}g.add(at(mesh(beanG,bean),.2,.62,.3,.6,.4,.2,1.25),at(mesh(beanG,bean),-.12,.72,.24,.9,-.7,.3,1.2));return g},
 ()=>{const g=new T.Group;const slush=dome(.32,M('#a657c4',{roughness:.35,clearcoat:.8}));lump(slush.geometry,9,.07);g.add(slush);for(let i=0;i<9;i++){const a=i*2.4,r=.1+.45*sqrt(i/9);g.add(at(mesh(jamG,jam),cos(a)*r,.4-r*r*.4,sin(a)*r,rnd()*3,rnd()*3,0,1.15))}for(let i=0;i<9;i++){const a=i*2.1+1,r=.3+.3*rnd();g.add(at(mesh(cubeG,iceM),cos(a)*r,.3-r*.2,sin(a)*r,rnd()*3,rnd()*3,0,.7))}g.add(at(mesh(leafG,leaf),.12,.58,.3,-.6,.6,0,1),at(mesh(leafG,leaf),-.12,.58,.3,-.6,-.7,0,1));return g},
 ()=>{const g=group(mesh(new T.CylinderGeometry(RT,RT,.05,80),pistaCream,0,-.01,0),swirl(.7,.84,pistaCream,2.4));g.add(nuts(130,()=>{const a=rnd()*TAU,h=pow(rnd(),1.4)*.7,r=.68*pow(1-h/.84,.72);return[cos(a)*r,h+.03,sin(a)*r]}));for(const[x,y,z,r]of[[.24,.5,.36,.4],[-.24,.46,.38,-.5],[.02,.68,.24,.1]])g.add(at(mesh(nutG,nut),x,y,z,.6,r,0,1.7));return g}];
/* ---------- falling ingredients ---------- */
const pist=()=>group(mesh(nutG,nut),at(mesh(shellG,nutshell),0,-.01,0,0,PI/2,0),at(mesh(shellG,nutshell),0,.02,0,.35,-PI/2,.5));
const KIND=[[()=>mesh(mangoG,mango),()=>mesh(mangoG,mango),()=>at(mesh(leafG,leaf),0,0,0)],[()=>mesh(petalG,petalM)],[()=>mesh(leafG,leaf),()=>mesh(cubeG,iceM),lemon],[()=>mesh(beanG,bean)],[()=>mesh(jamG,jam),()=>mesh(jamG,jam),()=>mesh(leafG,leaf)],[pist]];
const SPOT=[[-1.25,2.55,.3,1.5],[1.12,2.35,-.5,1.5],[-1.45,1.3,-.8,1.5],[1.17,1.25,.3,1.6],[-1.2,.2,.7,2],[1.02,.12,.8,1.6],[-1.75,2.1,-1.6,1.4],[1.35,3.05,-1.4,1.4],[-.9,3.25,-.9,1.3],[1.05,-.35,-1.2,1.4]];
/* ---------- scene ---------- */
const scene=new T.Scene,rig=new T.Group,pivot=new T.Group;pivot.position.y=.1;
const crown=new T.Group,falls=[],tops=TOP.map(f=>{const g=f();g.visible=false;crown.add(g);return g});
KIND.forEach((k,i)=>{const g=new T.Group;SPOT.forEach((p,j)=>{const o=group(k[j%k.length]());o.userData={p,r:[rnd()*6,rnd()*6,rnd()*6],s:p[3]*(k[j%k.length]===lemon?.75:1)};g.add(o)});g.visible=false;falls.push(g);scene.add(g)});
const cubes=[...Array(9)].map((_,i)=>{const o=mesh(cubeG,iceM);const a=i*2.4,r=i?.2+.34*sqrt(i/9):.05;o.userData={x:cos(a)*r,z:sin(a)*r,a:rnd()*6};return o});
const straw=at(mesh(new T.CylinderGeometry(0.052,.052,2.95,28,1,true),paper),-.27,1.85,-.18,-.1,0,.17);
/* printed name */
const lc=document.createElement('canvas');lc.width=1024;lc.height=360;const lt=new T.CanvasTexture(lc);lt.colorSpace=T.SRGBColorSpace;lt.anisotropy=8;
const label=new T.Mesh(surf(60,10,(u,v)=>{const y=mix(1.24,1.86,v),a=(u-.5)*1.86;return[sin(a)*(rOut(y)+.006),y,cos(a)*(rOut(y)+.006)]},false),new T.MeshPhysicalMaterial({map:lt,transparent:true,roughness:.4,depthWrite:false,emissive:'#fff',emissiveMap:lt,emissiveIntensity:.35}));
let blank=false;
function print(){const x=lc.getContext('2d'),n=blank?'':S.brand||SHOP;x.clearRect(0,0,1024,360);x.fillStyle='#fff';x.textAlign='center';x.textBaseline='middle';let s=330;const w=n.split(' '),two=n.length>10&&w.length>1;let L=[n];if(two){let k=1,b=1e9;for(let i=1;i<w.length;i++){const d=abs(w.slice(0,i).join(' ').length-w.slice(i).join(' ').length);if(d<b){b=d;k=i}}L=[w.slice(0,k).join(' '),w.slice(k).join(' ')]}
 do{s-=6;x.font=`${s}px Lalezar,Impact,sans-serif`}while(s>40&&(max(...L.map(l=>x.measureText(l).width))>970||s*L.length*.86>330));L.forEach((l,i)=>x.fillText(l,512,190+(i-(L.length-1)/2)*s*.84));lt.needsUpdate=true}
/* cold droplets */
const drops=(()=>{const im=new T.InstancedMesh(new T.SphereGeometry(1,10,8),shine,150),o=new T.Object3D;for(let i=0;i<150;i++){const a=rnd()*TAU,y=.95+rnd()*1.4;if(abs(((a+PI)%TAU)-PI-PI/2)<.95&&y>1.2&&y<1.9){o.scale.setScalar(0)}else{const s=.006+pow(rnd(),3)*.022;o.scale.set(s,s*(1+rnd()*.7),s*.6)}const r=rOut(y);o.position.set(cos(a)*r,y,sin(a)*r);o.rotation.set(0,PI/2-a,0);o.updateMatrix();im.setMatrixAt(i,o.matrix)}return im})();
const gBack=new T.Mesh(inner,edge),gEdge=new T.Mesh(outer,edge),gShine=new T.Mesh(outer,shine),gLip=new T.Mesh(lip,shine),gBase=mesh(new T.CylinderGeometry(rIn(BASE)-.01,rIn(.03),.13,60),iceM,0,.1,0);
gBack.renderOrder=0;crown.renderOrder=1;gEdge.renderOrder=5;gShine.renderOrder=6;gLip.renderOrder=6;drops.renderOrder=7;label.renderOrder=8;
rig.add(body,top,straw,crown,...cubes,gBase,gBack,gEdge,gShine,gLip,drops,label);
/* pour stream and splash */
const stream=mesh(surf(24,60,(u,v)=>{const a=u*TAU,y=v*6;return around(.085+.022*noise(cos(a)*1.4,y*2.4,sin(a)*1.4)+.01*y,y,a)}),M('#fff',{roughness:.18,clearcoat:1}));stream.visible=false;
const SP=46,splash=new T.InstancedMesh(new T.SphereGeometry(1,12,9),stream.material,SP),sp=[...Array(SP)].map(()=>({l:0,p:new T.Vector3,v:new T.Vector3,s:0}));splash.frustumCulled=false;rig.add(stream,splash);
pivot.add(rig);scene.add(pivot);
/* page colour lives in the scene, so the new colour can rise like liquid */
const BU={a:{value:new T.Vector3},b:{value:new T.Vector3},l:{value:0},t:{value:0},asp:{value:1},fx:{value:1},cx:{value:new T.Vector2(.6,.5)}};
const bg=new T.Mesh(new T.PlaneGeometry(2,2),new T.ShaderMaterial({uniforms:BU,depthTest:false,depthWrite:false,vertexShader:'varying vec2 u;void main(){u=uv;gl_Position=vec4(position.xy,1.,1.);}',fragmentShader:`varying vec2 u;uniform vec3 a,b;uniform float l,t,asp,fx;uniform vec2 cx;void main(){float w=l*1.16-.08+.022*sin(u.x*asp*5.+t*4.)+.014*sin(u.x*asp*11.-t*6.);float k=smoothstep(w+.0015,w-.0015,u.y);vec3 c=mix(a,b,k);float rim=smoothstep(.02,.0,abs(u.y-w+.006))*step(.001,l)*step(l,.999)*.16;float d=length((u-cx)*vec2(asp,1.));c=mix(c,vec3(1.),fx*.17*exp(-d*d*5.)+rim);c*=1.-fx*.16*smoothstep(.55,1.5,d);gl_FragColor=vec4(c,1.);}`}));bg.frustumCulled=false;bg.renderOrder=-10;scene.add(bg);
const shT=(()=>{const c=document.createElement('canvas');c.width=c.height=128;const x=c.getContext('2d'),g=x.createRadialGradient(64,64,4,64,64,64);g.addColorStop(0,'rgba(0,0,0,.62)');g.addColorStop(.38,'rgba(0,0,0,.36)');g.addColorStop(1,'rgba(0,0,0,0)');x.fillStyle=g;x.fillRect(0,0,128,128);return new T.CanvasTexture(c)})();
const shadow=new T.Mesh(new T.PlaneGeometry(4.2,3.4).rotateX(-PI/2),new T.MeshBasicMaterial({map:shT,transparent:true,depthWrite:false,opacity:.6}));shadow.renderOrder=-5;scene.add(shadow);
const key=new T.DirectionalLight('#fff4e4',2.4);key.position.set(-2.6,6,4);key.castShadow=true;key.shadow.mapSize.set(1024,1024);Object.assign(key.shadow.camera,{left:-1.8,right:1.8,top:3.8,bottom:-1,near:1,far:13});key.shadow.normalBias=.025;key.shadow.bias=-.0006;const back=new T.DirectionalLight('#fff',1.6);back.position.set(3,3.5,-4);scene.add(key,back);
/* ---------- renderer ---------- */
const canvas=$('c'),hero=$('top'),R=new T.WebGLRenderer({canvas,antialias:true,powerPreference:'high-performance',preserveDrawingBuffer:manual});
R.toneMapping=T.NeutralToneMapping;R.shadowMap.enabled=true;R.shadowMap.type=T.PCFSoftShadowMap;
{const p=new T.PMREMGenerator(R);scene.environment=p.fromScene(new RoomEnvironment,.02).texture;p.dispose()}scene.environmentIntensity=.72;
const cam=new T.PerspectiveCamera(26,1,.1,60),EL=.2;let W=0,H=0,small=false;
function aim(w,h,px,py,gpx){ // put a glass gpx tall with its middle at px,py (pixels)
 const d=3.45*h/gpx/(2*Math.tan(13*PI/180)),ty=1.62;cam.aspect=w/h;cam.position.set(0,ty+sin(EL)*d,cos(EL)*d);cam.lookAt(0,ty,0);cam.setViewOffset(w,h,w/2-px,h/2-py,w,h);cam.updateProjectionMatrix();BU.asp.value=w/h;BU.cx.value.set(px/w,1-py/h)}
function view(){if(small)aim(W,H,W*.5,innerHeight*.33,min(innerHeight*.44,W*1.1));else aim(W,H,W*.595,H*.5,min(H*.8,W*.52))}
function size(force){const w=hero.clientWidth,h=hero.clientHeight;if(!force&&w===W&&abs(h-H)<2)return;W=w;H=h;small=innerWidth<=860;R.setPixelRatio(min(devicePixelRatio,small?1.6:1.8));R.setSize(W,H,false);view()}
/* ---------- drink state ---------- */
const V3=h=>{const n=parseInt(h.slice(1),16);return[(n>>16)/255,(n>>8&255)/255,(n&255)/255]};
let cur=-1,want=0,phase='idle',ph=0,from=0,level=0,crownK=0,dirSpin=0,skinned=true;
const LV=()=>S.size?FULL:FULL-.0;
function load(i){cur=i;const d=DRINKS[i];['c0','c1','c2','c3'].forEach((k,j)=>LU[k].value.set(d.liq[j]));LU.streak.value=[.55,.75,.35,.9,.5,.6][i];LU.seeds.value=i===1?1:0;LU.ice.value=i===2||i===4?1:0;stream.material.color.set(d.liq[1]);tops.forEach((g,j)=>g.visible=j===i);stripes(d.straw);label.material.color.set(d.print);label.material.emissive.set(d.print);edgeU.c.value.set(d.bg).multiplyScalar(.55)}
on3d.go=(i,dir)=>{if(i===want&&phase==='idle')return true;want=i;dirSpin+=(dir||1)*1.1;if(still){settle(i);skin();return true}if(phase!=='drain'){phase='drain';ph=0;from=level}skinned=false;return true};
function settle(i){want=i;load(i);phase='idle';level=1;crownK=1;falls.forEach((g,j)=>{g.visible=j===i;g.userData.k=j===i?1:0});BU.a.value.set(...V3(DRINKS[i].bg));BU.b.value.copy(BU.a.value);BU.l.value=0}
let iceN=1,sizeK=1;on3d.opt=()=>{};on3d.brand=()=>{print();lazy()};
/* ---------- drag: tip the glass ---------- */
let px=null,tip=0,tipV=0,spin=0,spinV=0,drag0=0;const tilt=new T.Vector2,tv=new T.Vector2;
hero.addEventListener('pointerdown',e=>{if(e.target.closest('a,button,label,form'))return;px=drag0=e.clientX;hero.style.cursor='grabbing'});
addEventListener('pointermove',e=>{if(px===null)return;const d=(e.clientX-px)/innerWidth;px=e.clientX;spinV+=d*2.2;tip=cl(tip-d*(small?1.3:1.9),-.62,.62)});
const up=()=>{if(px===null)return;const d=px-drag0;px=null;hero.style.cursor='';if(abs(d)>(small?54:90))pick(S.i+(d<0?1:-1),d<0?-1:1)};addEventListener('pointerup',up);addEventListener('pointercancel',()=>{px=null;hero.style.cursor=''});
addEventListener('keydown',e=>{if(e.target.closest('input,textarea')||scrollY>H*.6)return;if(e.key==='ArrowRight')pick(S.i+1,-1);if(e.key==='ArrowLeft')pick(S.i-1,1)});
const back1=t=>{const c=1.4;return 1+(c+1)*pow(t-1,3)+c*pow(t-1,2)},o3=new T.Object3D;
/* ---------- one step of the world ---------- */
function step(dt,time){
 if(phase==='drain'){ph+=dt/.42;level=from*(1-sm(cl(ph)));crownK=max(0,crownK-dt/.2);if(ph>=1){load(want);phase='pour';ph=0;BU.a.value.copy(BU.l.value>.5?BU.b.value:BU.a.value);BU.b.value.set(...V3(DRINKS[cur].bg));BU.l.value=0;falls.forEach((g,j)=>{if(j===cur){g.visible=true;g.userData.k=0}})}}
 else if(phase==='pour'){ph+=dt/1.15;level=pow(cl(ph),.85);BU.l.value=sm(cl(ph*1.05));if(ph>.5&&!skinned){skinned=true;skin()}if(ph>.8)crownK=min(1,crownK+dt/.42);if(ph>=1&&crownK>=1){phase='idle';level=1;BU.a.value.copy(BU.b.value);BU.l.value=0}}
 falls.forEach((g,j)=>{const on=j===cur&&phase!=='drain',k=g.userData.k||0;g.userData.k=cl(k+(on?dt/1.3:-dt/.5));if(!on&&g.userData.k<=0)g.visible=false;g.userData.on=on});
 /* springs */
 if(px===null){tipV+=(-tip*46-tipV*6.5)*dt;tip+=tipV*dt}spinV*=pow(.02,dt);spin+=spinV*dt*3;spin+=(0-spin)*min(1,dt*1.4);dirSpin*=pow(.03,dt);
 const g=tip+dirSpin*.12;tv.x+=((-g*1.05-tilt.x)*70-tv.x*3.4)*dt+(-spinV*.5)*dt;tv.y+=((0-tilt.y)*60-tv.y*3.4)*dt;tilt.addScaledVector(tv,dt);tilt.clampScalar(-.5,.5);
 const pouring=phase==='pour'&&ph<.9;LU.amp.value+=((pouring?1:min(.5,tv.length()*.16))-LU.amp.value)*min(1,dt*6);
 for(const q of sp){if(q.l>0){q.v.y-=9.5*dt;q.p.addScaledVector(q.v,dt);q.l-=dt}else if(pouring&&ph>.06&&rnd()<dt*34){const a=rnd()*TAU,s=.35+rnd()*.95;q.p.set(cos(a)*.12,LU.lvl.value+.03,sin(a)*.12);q.v.set(cos(a)*s,1.7+rnd()*2.1,sin(a)*s);q.l=.55+rnd()*.5;q.s=.018+rnd()*.038}}
 LU.t.value=BU.t.value=time}
/* ---------- place everything from the state ---------- */
function pose(time){
 const lv=BASE+(FULL-BASE)*level;LU.lvl.value=lv;LU.tilt.value.copy(tilt);body.visible=top.visible=level>.005;
 pivot.rotation.set(0,0,tip+(still?0:sin(time*.7)*.012));rig.rotation.y=spin+dirSpin*.5;
 sizeK+=((S.size?1.09:1)-sizeK)*(manual||still?1:.12);pivot.scale.set(1+(sizeK-1)*.5,sizeK,1+(sizeK-1)*.5);
 crown.position.y=lv+(1-crownK)*1.5;const ck=crownK<=0?0:max(.001,back1(crownK));crown.scale.setScalar(max(.001,ck));crown.visible=crownK>.001;crown.rotation.set(tilt.y*.5,0,tilt.x*.5);
 const n=[0,4,9][S.ice];cubes.forEach((o,i)=>{const u=o.userData,k=(u.k=(u.k||0)+((i<n?1:0)-(u.k||0))*(manual||still?1:.12))*cl(level*4);o.visible=k>.02;const y=lv+u.x*tilt.x+u.z*tilt.y;o.position.set(u.x,y-.0+.04*sin(time*2+i)*(still?0:1)+(1-cl(u.k))*.8,u.z);o.rotation.set(u.a+sin(time+i)*.1,u.a*2,0);o.scale.setScalar(max(.001,k*1.1))});
 const p=phase==='pour'&&ph<.93;stream.visible=p;if(p){const head=cl(ph/.1);stream.position.y=lv+(1-head)*4.5;stream.rotation.y=time*9;const thin=ph>.8?1-(ph-.8)/.13:1;stream.scale.set(max(.01,thin),1,max(.01,thin))}
 sp.forEach((q,i)=>{o3.position.copy(q.p);o3.scale.setScalar(q.l>0?q.s*cl(q.l*6):.0001);o3.updateMatrix();splash.setMatrixAt(i,o3.matrix)});splash.instanceMatrix.needsUpdate=true;
 const wide=small?.74:1;falls.forEach(g=>{if(!g.visible)return;const k=g.userData.k||0;g.children.forEach((o,j)=>{const u=o.userData,e=cl(k*1.9-j*.09),f=g.userData.on?(1-back1(e))*4.6:-(1-k)*(1-k)*7,a=still?0:time;o.position.set(u.p[0]*wide,u.p[1]+(small&&u.p[1]<.5?.42:0)+f+sin(a*.8+j*1.7)*.07,u.p[2]);o.rotation.set(u.r[0]+a*.16+f*.6,u.r[1]+a*.13,u.r[2]+f*.4);o.scale.setScalar(u.s*(small?.85:1))})});
 shadow.scale.setScalar(sizeK)}
/* ---------- stills with the visitor's shop name, for the menu and the offer ---------- */
const pics=[...document.querySelectorAll('.s .pic')].map(b=>{const c=el('canvas');c.width=460;c.height=820;b.append(c);c.style.opacity=0;return c}),pc=$('pc');
function snap(i,c,w,h,gpx,py,bgc){const keep=[cur,phase,ph,level,crownK,tip,spin,dirSpin,S.ice,S.size,small,want],kt=tilt.clone(),bs=[BU.a.value.clone(),BU.b.value.clone(),BU.l.value],fk=falls.map(g=>[g.visible,g.userData.k,g.userData.on]),ck=cubes.map(o=>o.userData.k),am=LU.amp.value,sk=sizeK,uk=straw.visible;
 load(i);phase='idle';level=crownK=1;tip=.0;spin=dirSpin=0;S.ice=1;S.size=0;tilt.set(0,0);LU.amp.value=0;sizeK=1;cubes.forEach((o,j)=>o.userData.k=j<4?1:0);falls.forEach(g=>g.visible=false);BU.a.value.set(...V3(bgc));BU.b.value.copy(BU.a.value);BU.l.value=0;const sl=sp.map(q=>q.l);sp.forEach(q=>q.l=0);
 R.setPixelRatio(1);R.setSize(w,h,false);aim(w,h,w/2,h*py,gpx);pose(2);BU.fx.value=0;shadow.scale.setScalar(.6);R.render(scene,cam);c.width=w;c.height=h;c.getContext('2d').drawImage(canvas,0,0);c.style.opacity=1;
 let l;[l,phase,ph,level,crownK,tip,spin,dirSpin,S.ice,S.size,small,want]=keep;if(l>=0)load(l);tilt.copy(kt);BU.a.value.copy(bs[0]);BU.b.value.copy(bs[1]);BU.l.value=bs[2];falls.forEach((g,j)=>[g.visible,g.userData.k,g.userData.on]=fk[j]);cubes.forEach((o,j)=>o.userData.k=ck[j]);LU.amp.value=am;sizeK=sk;sp.forEach((q,j)=>q.l=sl[j]);
 BU.fx.value=1;size(true);pose(LU.t.value);R.render(scene,cam)}
const jobs=new Set;let timer=0;const doJob=j=>{if(j===9){const w=min(900,pc.clientWidth*1.5|0)||700,h=pc.clientHeight*1.5|0||900;snap(S.i,pc,w,h,h*1.02,.56,'#101c4c')}else snap(j,pics[j],460,820,660,.53,DRINKS[j].bg)};
function lazy(){clearTimeout(timer);jobs.add(9);if(manual)return;const run=()=>{if(phase!=='idle')return timer=setTimeout(run,300);const j=[...jobs][0];if(j===undefined)return;const box=(j===9?pc:pics[j]).getBoundingClientRect();doJob(j);jobs.delete(j);if(jobs.size)timer=setTimeout(run,60)};timer=setTimeout(()=>{for(let i=0;i<6;i++)jobs.add(i);run()},document.activeElement===$('shop')?120:900)}
/* ---------- go ---------- */
size();settle(S.i);await document.fonts.load('80px Lalezar').catch(()=>{});print();
let last=0;function frame(ms){const t=ms/1000,dt=min(.04,t-last);last=t;size();if(scrollY<H){step(dt,t);pose(t);R.render(scene,cam)}requestAnimationFrame(frame)}
pose(2);R.render(scene,cam);document.documentElement.classList.add('ready');
if(!still&&!manual){level=0;crownK=0;phase='pour';ph=0;BU.b.value.copy(BU.a.value);falls[S.i].userData.k=0}
if(manual){window.lab={T,settle,pose,step,snap,doJob,pics,pc,draw(t=2){size();pose(t);R.render(scene,cam)},run(sec,t0=2){for(let i=0;i<sec*60;i++)step(1/60,t0+i/60);pose(t0+sec);size();R.render(scene,cam)},set(o){if('tip' in o)tip=o.tip;if('blank' in o){blank=o.blank;print()}if('spin' in o)spin=o.spin},get phase(){return phase}}}else{lazy();requestAnimationFrame(t=>{last=t/1000;frame(t)})}
