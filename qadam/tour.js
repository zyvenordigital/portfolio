/* The walk-through viewer. Each 360° picture is thrown back onto the real shape of the house,
   so the camera can move freely between pictures. Plain WebGL 2, no library. */
const Tour=(()=>{
const D=Math.PI/180,sub=(a,b)=>[a[0]-b[0],a[1]-b[1],a[2]-b[2]],add=(a,b,k=1)=>[a[0]+b[0]*k,a[1]+b[1]*k,a[2]+b[2]*k],cross=(a,b)=>[a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]],dot=(a,b)=>a[0]*b[0]+a[1]*b[1]+a[2]*b[2],len=a=>Math.hypot(...a),norm=a=>{const l=len(a)||1;return a.map(v=>v/l)};
const dirOf=(yaw,pitch)=>{const y=yaw*D,p=pitch*D;return[Math.sin(y)*Math.cos(p),Math.cos(y)*Math.cos(p),Math.sin(p)]};
const basis=(yaw,pitch)=>{const f=dirOf(yaw,pitch),r=[Math.cos(yaw*D),-Math.sin(yaw*D),0];return{f,r,u:cross(r,f)}};
const proj=(b,p,tx,ty,n,f)=>{const{r,u,f:w}=b,a=(f+n)/(n-f),c=2*f*n/(n-f),t=[-dot(r,p),-dot(u,p),dot(w,p)];// column major
  return new Float32Array([r[0]/tx,u[0]/ty,-a*w[0],w[0],r[1]/tx,u[1]/ty,-a*w[1],w[1],r[2]/tx,u[2]/ty,-a*w[2],w[2],t[0]/tx,t[1]/ty,a*t[2]+c,-t[2]])};
const VS=`#version 300 es
in vec3 p;uniform mat4 M;out vec3 w;void main(){w=p;gl_Position=M*vec4(p,1.);}`;
const DEPTH=`#version 300 es
precision highp float;in vec3 w;uniform vec3 N;out vec4 o;void main(){float d=clamp(length(w-N)/800.,0.,.999999);vec3 e=fract(d*vec3(1.,255.,65025.));e-=e.yzz*vec3(1./255.,1./255.,0.);o=vec4(e,1.);}`;
const COMMON=`#version 300 es
precision highp float;precision highp samplerCube;
uniform vec3 N0,N1,N2;uniform sampler2D P0,P1,P2,S0,S1,S2;uniform samplerCube D0,D1,D2;uniform mat4 Q0,Q1,Q2;uniform float T,H2;uniform vec3 HS;out vec4 o;
float dep(samplerCube c,vec3 d){return dot(textureLod(c,d,0.).rgb,vec3(1.,1./255.,1./65025.))*800.;}
vec3 pan(sampler2D s,vec3 d){d=normalize(d);return textureLod(s,vec2(.5+atan(d.x,d.y)/6.2831853,.5-asin(clamp(d.z,-1.,1.))/3.1415927),0.).rgb;}
vec3 sharp(vec3 c,sampler2D s,mat4 q,vec3 d,float h){if(h<.5)return c;vec4 v=q*vec4(d,1.);if(v.w<=0.)return c;vec2 u=v.xy/v.w;vec2 e=smoothstep(vec2(1.),vec2(.9),abs(u));return mix(c,texture(s,vec2(u.x,-u.y)*.5+.5).rgb,e.x*e.y);}
`;
const MAIN=COMMON+`in vec3 w;
float vis(samplerCube c,vec3 d){float l=length(d);vec3 q=abs(d.z)<l*.9?vec3(0.,0.,1.):vec3(1.,0.,0.),s=normalize(cross(d,q))*l*.004,u=normalize(cross(s,d))*l*.004;float z=dep(c,d);z=min(z,min(min(dep(c,d+s),dep(c,d-s)),min(dep(c,d+u),dep(c,d-u))));return 1.-smoothstep(.06+l*.02,.13+l*.045,l-z);}
void main(){vec3 a=w-N0,b=w-N1;float na=smoothstep(.14,0.,T),nb=smoothstep(.86,1.,T),va=max(vis(D0,a),na),vb=max(vis(D1,b),nb);vec3 ca=sharp(pan(P0,a),S0,Q0,a,HS.x),cb=sharp(pan(P1,b),S1,Q1,b,HS.y);
 float x=(1.-T)*va+.0015*(1.-T),y=T*vb+.0015*T;vec3 c=ca*x+cb*y;float s=x+y;
 if(H2>.5&&max((1.-T)*va,T*vb)<.35){vec3 e=w-N2;float v=vis(D2,e)*(.35-max((1.-T)*va,T*vb));c+=pan(P2,e)*v;s+=v;}
 o=vec4(c/max(s,1e-5),1.);}`;
const SKYV=`#version 300 es
in vec3 p;uniform vec3 R,U,F;uniform vec2 K;out vec3 d;void main(){d=F+R*p.x*K.x+U*p.y*K.y;gl_Position=vec4(p.xy,1.,1.);}`;
const SKY=COMMON+`in vec3 d;void main(){vec3 e=normalize(d);float a=max(step(700.,dep(D0,e)),smoothstep(.14,0.,T)),b=max(step(700.,dep(D1,e)),smoothstep(.86,1.,T));vec3 g=pan(P2,e);vec3 ca=sharp(pan(P0,e),S0,Q0,e,HS.x),cb=sharp(pan(P1,e),S1,Q1,e,HS.y);float x=(1.-T)*a,y=T*b,s=x+y;vec3 c=ca*x+cb*y;float k=max(0.,.02-s);o=vec4((c+g*k)/max(s+k,1e-5),1.);}`;
/* footsteps of light on the floor */
const FV=`#version 300 es
in vec4 q;in vec4 i;in vec2 j;uniform mat4 M;out vec2 u;out float a,s;void main(){float g=mod(i.w,2.)<.5?-1.:1.;vec2 f=j,r=vec2(f.y,-f.x);vec2 l=q.xy*vec2(.066,.165);vec2 c=i.xy+r*(g*.115+l.x)+f*l.y;u=vec2(q.x*-g,q.y);s=i.w;a=1.;gl_Position=M*vec4(c,i.z+.012,1.);}`;
const FF=`#version 300 es
precision highp float;in vec2 u;in float a,s;uniform float A,B,G;out vec4 o;float el(vec2 p,vec2 c,vec2 r){return length((p-c)/r);}
void main(){float m=min(el(u,vec2(.02+.1*u.y,.36),vec2(.86,.6)),el(u,vec2(0.,-.62),vec2(.62,.36)));float w=el(u,vec2(.1,-.14),vec2(.6,.62));m=min(m,w);float k=smoothstep(1.02,.78,m);float d=s-A;float f=smoothstep(1.2,2.4,d)*(1.-smoothstep(9.,15.,d));float p=.62+.38*exp(-pow((d-2.-G*11.)*.55,2.));o=vec4(vec3(1.,.9,.7),k*f*p*.95*B);}`;

function make(cv,opt){
  const gl=cv.getContext('webgl2',{antialias:true,alpha:false,powerPreference:'high-performance'});if(!gl)return null;
  const prog=(v,f,at)=>{const p=gl.createProgram();[[gl.VERTEX_SHADER,v],[gl.FRAGMENT_SHADER,f]].forEach(([k,s])=>{const h=gl.createShader(k);gl.shaderSource(h,s);gl.compileShader(h);if(!gl.getShaderParameter(h,gl.COMPILE_STATUS))throw Error(gl.getShaderInfoLog(h));gl.attachShader(p,h)});at.forEach((n,i)=>gl.bindAttribLocation(p,i,n));gl.linkProgram(p);if(!gl.getProgramParameter(p,gl.LINK_STATUS))throw Error(gl.getProgramInfoLog(p));const u={},n=gl.getProgramParameter(p,gl.ACTIVE_UNIFORMS);for(let i=0;i<n;i++){const a=gl.getActiveUniform(p,i);u[a.name]=gl.getUniformLocation(p,a.name)}return{p,u}};
  const pd=prog(VS,DEPTH,['p']),pm=prog(VS,MAIN,['p']),ps=prog(SKYV,SKY,['p']),pf=prog(FV,FF,['q','i','j']);
  let geo=null,house=null,air=null;const node={},CR=opt.small?384:512,SW=opt.small?3072:4096;
  const fb=gl.createFramebuffer(),rb=gl.createRenderbuffer();gl.bindRenderbuffer(gl.RENDERBUFFER,rb);gl.renderbufferStorage(gl.RENDERBUFFER,gl.DEPTH_COMPONENT24,CR,CR);
  const quad=gl.createVertexArray();gl.bindVertexArray(quad);const qb=gl.createBuffer();gl.bindBuffer(gl.ARRAY_BUFFER,qb);gl.bufferData(gl.ARRAY_BUFFER,new Float32Array([-1,-1,0,3,-1,0,-1,3,0]),gl.STATIC_DRAW);gl.enableVertexAttribArray(0);gl.vertexAttribPointer(0,3,gl.FLOAT,false,0,0);
  let feet=null;
  const tex=(im,wrap)=>{const t=gl.createTexture();gl.bindTexture(gl.TEXTURE_2D,t);gl.texImage2D(gl.TEXTURE_2D,0,gl.RGB8,gl.RGB,gl.UNSIGNED_BYTE,im);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,gl.LINEAR);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MAG_FILTER,gl.LINEAR);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_S,wrap?gl.REPEAT:gl.CLAMP_TO_EDGE);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_T,gl.CLAMP_TO_EDGE);im.close?.();return t};
  const pic=u=>fetch(u).then(r=>{if(!r.ok)throw Error(u);return r.blob()}).then(b=>createImageBitmap(b));
  async function shape(){pic('tour/sky.webp').then(b=>{air=tex(b,true);self.dirty=true}).catch(()=>{});
    const h=await(await fetch('tour/house.json')).json(),r=await fetch('tour/house.bin.gz');let buf=await r.arrayBuffer();const m=new Uint8Array(buf,0,2);/* some hosts unpack it on the way */if(m[0]===31&&m[1]===139)buf=await new Response(new Blob([buf]).stream().pipeThrough(new DecompressionStream('gzip'))).arrayBuffer();
    let o=0,vo=0;const V=[],I=[];h.parts.forEach(q=>{const a=new Uint16Array(buf,o,q.v*3);o+=q.v*6;const d=new DataView(buf,o,q.t*12);o+=q.t*12;const p=new Float32Array(q.v*3);for(let k=0;k<3;k++){const s=(q.hi[k]-q.lo[k])/65535;for(let i=0;i<q.v;i++)p[i*3+k]=q.lo[k]+a[k*q.v+i]*s}const ix=new Uint32Array(q.t*3);let c=0;for(let i=0;i<ix.length;i++){c+=d.getInt32(i*4,true);ix[i]=c+vo}V.push(p);I.push(ix);vo+=q.v});
    const P=new Float32Array(vo*3);let k=0;V.forEach(v=>{P.set(v,k);k+=v.length});const X=new Uint32Array(I.reduce((s,a)=>s+a.length,0));k=0;I.forEach(v=>{X.set(v,k);k+=v.length});
    const vao=gl.createVertexArray();gl.bindVertexArray(vao);const vb=gl.createBuffer(),ib=gl.createBuffer();gl.bindBuffer(gl.ARRAY_BUFFER,vb);gl.bufferData(gl.ARRAY_BUFFER,P,gl.STATIC_DRAW);gl.enableVertexAttribArray(0);gl.vertexAttribPointer(0,3,gl.FLOAT,false,0,0);gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER,ib);gl.bufferData(gl.ELEMENT_ARRAY_BUFFER,X,gl.STATIC_DRAW);gl.bindVertexArray(null);geo={vao,n:X.length};house={P,X,near:h.parts[0].t}}
  /* what each picture could see: a cube of distances around the place it was taken */
  const FACE=[[[1,0,0],[0,-1,0]],[[-1,0,0],[0,-1,0]],[[0,1,0],[0,0,1]],[[0,-1,0],[0,0,-1]],[[0,0,1],[0,-1,0]],[[0,0,-1],[0,-1,0]]];
  function cube(p){const t=gl.createTexture();gl.bindTexture(gl.TEXTURE_CUBE_MAP,t);gl.texStorage2D(gl.TEXTURE_CUBE_MAP,1,gl.RGBA8,CR,CR);for(const[a,b]of[[gl.TEXTURE_MIN_FILTER,gl.NEAREST],[gl.TEXTURE_MAG_FILTER,gl.NEAREST]])gl.texParameteri(gl.TEXTURE_CUBE_MAP,a,b);gl.bindFramebuffer(gl.FRAMEBUFFER,fb);gl.framebufferRenderbuffer(gl.FRAMEBUFFER,gl.DEPTH_ATTACHMENT,gl.RENDERBUFFER,rb);gl.viewport(0,0,CR,CR);gl.enable(gl.DEPTH_TEST);gl.disable(gl.BLEND);gl.useProgram(pd.p);gl.uniform3fv(pd.u.N,p);gl.bindVertexArray(geo.vao);
    FACE.forEach(([f,u],i)=>{gl.framebufferTexture2D(gl.FRAMEBUFFER,gl.COLOR_ATTACHMENT0,gl.TEXTURE_CUBE_MAP_POSITIVE_X+i,t,0);gl.clearColor(1,1,1,1);gl.clear(gl.COLOR_BUFFER_BIT|gl.DEPTH_BUFFER_BIT);gl.uniformMatrix4fv(pd.u.M,false,proj({f,u,r:cross(f,u)},p,1,1,.04,1500));gl.drawElements(gl.TRIANGLES,geo.n,gl.UNSIGNED_INT,0)});gl.bindFramebuffer(gl.FRAMEBUFFER,null);return t}
  const need=k=>{let n=node[k];if(n)return n;const v=NODES[k];n=node[k]={k,p:v.slice(0,3),ok:false,used:0,q:new Float32Array(16)};const w=Math.min(SW,v[3]);
    n.wait=pic(`tour/${k}-${w}.webp`).then(b=>{n.pan=tex(b,true);n.cube=cube(n.p);n.ok=true;self.dirty=true;const s=STILLS[k];if(s&&!opt.save)return pic(`img/${k}.webp`).then(b=>{const a=b.height/b.width;n.q=proj(basis(...s),[0,0,0],1,a,.01,10);n.still=tex(b);self.dirty=true})}).catch(()=>{n.failed=true;setTimeout(()=>{delete node[k];self.dirty=true},4000)});return n};
  const drop=keep=>{const L=Object.values(node).filter(n=>n.ok&&n.p&&!keep.includes(n.k)).sort((a,b)=>a.used-b.used);while(L.length>(opt.small?2:4)){const n=L.shift();gl.deleteTexture(n.pan);gl.deleteTexture(n.cube);n.still&&gl.deleteTexture(n.still);delete node[n.k]}};
  function setFeet(L){const v=gl.createVertexArray();gl.bindVertexArray(v);const a=gl.createBuffer();gl.bindBuffer(gl.ARRAY_BUFFER,a);gl.bufferData(gl.ARRAY_BUFFER,new Float32Array([-1,-1,0,0,1,-1,0,0,-1,1,0,0,1,1,0,0]),gl.STATIC_DRAW);gl.enableVertexAttribArray(0);gl.vertexAttribPointer(0,4,gl.FLOAT,false,0,0);const b=gl.createBuffer();gl.bindBuffer(gl.ARRAY_BUFFER,b);gl.bufferData(gl.ARRAY_BUFFER,new Float32Array(L.flat()),gl.STATIC_DRAW);gl.enableVertexAttribArray(1);gl.vertexAttribPointer(1,4,gl.FLOAT,false,24,0);gl.vertexAttribDivisor(1,1);gl.enableVertexAttribArray(2);gl.vertexAttribPointer(2,2,gl.FLOAT,false,24,16);gl.vertexAttribDivisor(2,1);gl.bindVertexArray(null);feet={v,n:L.length}}
  let cam={p:[0,0,0],b:basis(0,0),tx:1,ty:1};let clock=0;
  function draw(v){ /* v: p, yaw, pitch, a, b, c (picture names), t, step, glow */
    const W=cv.width,H=cv.height,asp=W/H,vf=asp>1.2?58:asp>.8?66:72,ty=Math.tan(vf/2*D),tx=ty*asp;const b=basis(v.yaw,v.pitch);cam={p:v.p,b,tx,ty};if(!geo)return false;
    let A=need(v.a),B=need(v.b),C=v.c&&node[v.c];clock++;[A,B].forEach(n=>n.used=clock);if(!A.ok&&!B.ok)return false;let t=v.t;if(!A.ok){A=B;t=1}if(!B.ok){B=A;t=0}if(!(C&&C.ok))C=null;else C.used=clock;
    gl.viewport(0,0,W,H);gl.bindFramebuffer(gl.FRAMEBUFFER,null);gl.disable(gl.BLEND);gl.enable(gl.DEPTH_TEST);gl.depthMask(true);gl.clear(gl.DEPTH_BUFFER_BIT);
    const M=proj(b,v.p,tx,ty,.05,1500),set=q=>{gl.useProgram(q.p);const u=q.u,E=[A,B,q===ps&&air?{pan:air,cube:A.cube,p:A.p,q:A.q}:C||A];E.forEach((n,i)=>{gl.activeTexture(gl.TEXTURE0+i);gl.bindTexture(gl.TEXTURE_2D,n.pan);gl.uniform1i(u['P'+i],i);gl.activeTexture(gl.TEXTURE3+i);gl.bindTexture(gl.TEXTURE_2D,n.still||n.pan);gl.uniform1i(u['S'+i],3+i);gl.activeTexture(gl.TEXTURE6+i);gl.bindTexture(gl.TEXTURE_CUBE_MAP,n.cube);gl.uniform1i(u['D'+i],6+i);u['N'+i]&&gl.uniform3fv(u['N'+i],n.p);u['Q'+i]&&gl.uniformMatrix4fv(u['Q'+i],false,n.q)});gl.uniform1f(u.T,t);u.H2&&gl.uniform1f(u.H2,C?1:0);gl.uniform3f(u.HS,A.still?1:0,B.still?1:0,0)};
    set(pm);gl.uniformMatrix4fv(pm.u.M,false,M);gl.bindVertexArray(geo.vao);gl.drawElements(gl.TRIANGLES,geo.n,gl.UNSIGNED_INT,0);
    set(ps);gl.uniform3fv(ps.u.R,b.r);gl.uniform3fv(ps.u.U,b.u);gl.uniform3fv(ps.u.F,b.f);gl.uniform2f(ps.u.K,tx,ty);gl.depthFunc(gl.LEQUAL);gl.bindVertexArray(quad);gl.drawArrays(gl.TRIANGLES,0,3);gl.depthFunc(gl.LESS);
    if(feet&&v.feet>.01){gl.useProgram(pf.p);gl.enable(gl.BLEND);gl.blendFunc(gl.SRC_ALPHA,gl.ONE);gl.depthMask(false);gl.enable(gl.POLYGON_OFFSET_FILL);gl.polygonOffset(-4,-40);gl.uniformMatrix4fv(pf.u.M,false,M);gl.uniform1f(pf.u.A,v.step);gl.uniform1f(pf.u.B,v.feet);gl.uniform1f(pf.u.G,v.glow);gl.bindVertexArray(feet.v);gl.drawArraysInstanced(gl.TRIANGLE_STRIP,0,4,feet.n);gl.disable(gl.POLYGON_OFFSET_FILL);gl.depthMask(true);gl.disable(gl.BLEND)}
    drop([v.a,v.b,v.c]);return true}
  /* measuring: find the surface under a point of the screen, and put a place in the house back on the screen */
  const ray=(x,y)=>norm(add(add(cam.b.f,cam.b.r,(x*2-1)*cam.tx),cam.b.u,(1-y*2)*cam.ty));
  function hit(x,y){if(!house)return null;const o=cam.p,d=ray(x,y),{P,X,near}=house;let best=60;for(let i=0;i<near*3;i+=3){const a=X[i]*3,b=X[i+1]*3,c=X[i+2]*3,ax=P[a],ay=P[a+1],az=P[a+2],e1x=P[b]-ax,e1y=P[b+1]-ay,e1z=P[b+2]-az,e2x=P[c]-ax,e2y=P[c+1]-ay,e2z=P[c+2]-az,px=d[1]*e2z-d[2]*e2y,py=d[2]*e2x-d[0]*e2z,pz=d[0]*e2y-d[1]*e2x,det=e1x*px+e1y*py+e1z*pz;if(Math.abs(det)<1e-9)continue;const f=1/det,sx=o[0]-ax,sy=o[1]-ay,sz=o[2]-az,u=f*(sx*px+sy*py+sz*pz);if(u<0||u>1)continue;const qx=sy*e1z-sz*e1y,qy=sz*e1x-sx*e1z,qz=sx*e1y-sy*e1x,v=f*(d[0]*qx+d[1]*qy+d[2]*qz);if(v<0||u+v>1)continue;const t=f*(e2x*qx+e2y*qy+e2z*qz);if(t>.1&&t<best)best=t}return best<60?add(o,d,best):null}
  const screen=q=>{const d=sub(q,cam.p),z=dot(d,cam.b.f);return z<.08?null:[(dot(d,cam.b.r)/z/cam.tx+1)/2,(1-dot(d,cam.b.u)/z/cam.ty)/2]};
  const size=()=>{const r=Math.min(devicePixelRatio||1,opt.small?1.6:1.75)*self.q,w=Math.round(cv.clientWidth*r),h=Math.round(cv.clientHeight*r);if(cv.width!==w||cv.height!==h){cv.width=w;cv.height=h}self.dirty=true};
  const self={dirty:true,q:1,draw,need,shape,setFeet,hit,screen,size,node,get cam(){return cam}};return self}
return{make}})();
