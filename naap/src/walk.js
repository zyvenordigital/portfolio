/* The walk. Photographs on flat planes, drawn with plain WebGL 2: near ones sharp, far ones soft, and the cloth moves with the air. */
const V=`#version 300 es
in vec2 p;out vec2 u;uniform vec4 r;uniform float k;void main(){u=vec2(p.x,1.-p.y);vec2 q=r.xy+vec2((p.x-.5)*r.z+k*p.y*r.w,p.y*r.w);gl_Position=vec4(q*2.-1.,0,1);}`,
F=`#version 300 es
precision highp float;in vec2 u;out vec4 o;uniform sampler2D t,t2;uniform float mx,lod,wind,ar,ph,fog,al,sh;uniform vec3 bg;uniform float tm;
void main(){if(sh>0.){float d=length((u-.5)*2.);float a=pow(max(0.,1.-d),1.6)*sh;o=vec4(vec3(.1,.04,.08)*a,a);return;}
float low=smoothstep(.36,1.,u.y);low*=low;vec2 q=u;q.x+=wind*low*(sin(u.y*9.+tm*2.1+ph)*.011+sin(u.y*17.-tm*3.1+u.x*7.+ph)*.0045)*(.4+1.6*abs(u.x-.5));
if(q.x<0.||q.x>1.){o=vec4(0);return;}vec4 c=vec4(0);float e=exp2(lod)*.0011*step(1.6,lod);for(int i=0;i<9;i++){vec2 k=q+(i==0?vec2(0):vec2(cos(float(i)*.785)/ar,sin(float(i)*.785))*e*(i%2==0?1.:1.7));c+=mix(textureLod(t,k,lod),textureLod(t2,k,lod),mx);if(e==0.){c*=9.;break;}}c/=9.;c.rgb=mix(c.rgb,bg*c.a,fog);o=c*al;}`;
const PAD=.12; // empty room around each picture, so the blur is never cut off
export function makeWalk(cv,LOOKS,pic){
  const g=cv.getContext('webgl2',{alpha:true,premultipliedAlpha:true,antialias:false});if(!g)throw 0;
  const sh=(t,s)=>{const x=g.createShader(t);g.shaderSource(x,s);g.compileShader(x);if(!g.getShaderParameter(x,g.COMPILE_STATUS))throw Error(g.getShaderInfoLog(x));return x},pr=g.createProgram();
  g.attachShader(pr,sh(g.VERTEX_SHADER,V));g.attachShader(pr,sh(g.FRAGMENT_SHADER,F));g.linkProgram(pr);g.useProgram(pr);
  const U=Object.fromEntries('r k t t2 mx ar lod wind ph fog al sh bg tm'.split(' ').map(n=>[n,g.getUniformLocation(pr,n)]));g.uniform1i(U.t,0);g.uniform1i(U.t2,1);
  g.bindBuffer(g.ARRAY_BUFFER,g.createBuffer());g.bufferData(g.ARRAY_BUFFER,new Float32Array([0,0,1,0,0,1,1,1]),g.STATIC_DRAW);const loc=g.getAttribLocation(pr,'p');g.enableVertexAttribArray(loc);g.vertexAttribPointer(loc,2,g.FLOAT,false,0,0);
  g.enable(g.BLEND);g.blendFunc(g.ONE,g.ONE_MINUS_SRC_ALPHA);g.pixelStorei(g.UNPACK_PREMULTIPLY_ALPHA_WEBGL,true);
  const tex={},get=src=>tex[src]||(tex[src]=new Promise((ok,no)=>{const i=new Image();i.onload=()=>{const m=Math.round(i.height*PAD),c=document.createElement('canvas');c.width=i.width+2*m;c.height=i.height+2*m;c.getContext('2d').drawImage(i,m,m);const t=g.createTexture();g.activeTexture(g.TEXTURE0);g.bindTexture(g.TEXTURE_2D,t);g.texImage2D(g.TEXTURE_2D,0,g.RGBA,g.RGBA,g.UNSIGNED_BYTE,c);g.generateMipmap(g.TEXTURE_2D);g.texParameteri(g.TEXTURE_2D,g.TEXTURE_MIN_FILTER,g.LINEAR_MIPMAP_LINEAR);g.texParameteri(g.TEXTURE_2D,g.TEXTURE_WRAP_S,g.CLAMP_TO_EDGE);g.texParameteri(g.TEXTURE_2D,g.TEXTURE_WRAP_T,g.CLAMP_TO_EDGE);ok(t)};i.onerror=no;i.src=src}));
  const N=LOOKS.length,it=LOOKS.map((p,i)=>({p,i,c:0,a:null,b:null,m:0,in:0})),st={p:0,bg:[1,1,1],wind:1,speed:0};let W=1,H=1,wide=true,tm=0;
  async function load(i,c=0){const x=it[i],t=await get(pic(i,c));if(!x.a){x.a=x.b=t;x.c=c}return t}
  async function colour(i,c){const x=it[i];x.c=c;const t=await load(i,c);if(x.c!==c||x.b===t)return;if(x.m>=1)x.a=x.b;x.b=t;x.m=0}
  function size(q=1){const r=cv.getBoundingClientRect();if(!r.width)return;W=r.width;H=r.height;wide=W>820;const d=Math.min(devicePixelRatio,2)*q;cv.width=Math.round(W*d);cv.height=Math.round(H*d);g.viewport(0,0,cv.width,cv.height)}
  const mix=(a,b,t)=>a+(b-a)*t,near=d=>((d+1.5)%N+N)%N-1.5;
  // where a woman stands: 0 is in front of you, 1 and more wait behind on the right, below 0 she has walked past
  function spot(d){const z=d>=0?1+d*.62:1+d*.55,s=1/Math.max(.3,z),x=d>=0?.5+(wide?.60:.66)*(1-1/(1+d*.62)):.5+d*(wide?1.05:1.25),f=wide?.2:.405,hz=wide?.60:.72;return{x,s,y:hz-(hz-f)*s,h:(wide?.73:.52)*s,lod:d>=0?Math.min(3.5,d*1.6):-d*3.2,fog:d>0?Math.min(.62,d*.17):0,al:d>0?Math.min(1,Math.max(0,(3.6-d)*1.2)):Math.min(1,Math.max(0,(1.05+d)*2.4))}}
  let hits=[];
  function tick(dt){tm+=dt/1000;g.clearColor(0,0,0,0);g.clear(g.COLOR_BUFFER_BIT);hits=[];const L=it.map(x=>({x,d:near(x.i-st.p)})).filter(o=>o.x.a&&o.d>-1.4&&o.d<4.4).sort((a,b)=>b.d-a.d),ds=Math.min(devicePixelRatio,2);
    g.uniform1f(U.tm,tm);g.uniform3fv(U.bg,st.bg);
    for(const{x,d}of L){const s=spot(d),h=s.h*x.p.size,w=h*x.p.ar*H/W,step=Math.abs(st.speed);x.m=Math.min(1,x.m+dt/420);x.in=Math.min(1,x.in+dt/500);const al=s.al*x.in,bob=Math.sin(d*Math.PI*5)*.006*Math.min(1,step*1.4);
      g.uniform1f(U.sh,.5*al*Math.max(0,1-Math.max(0,d)*.34));g.uniform1f(U.k,0);g.uniform4f(U.r,s.x,s.y-h*.032,w*1.35,h*.07);g.drawArrays(g.TRIANGLE_STRIP,0,4);g.uniform1f(U.sh,0);
      g.activeTexture(g.TEXTURE0);g.bindTexture(g.TEXTURE_2D,x.a);g.activeTexture(g.TEXTURE1);g.bindTexture(g.TEXTURE_2D,x.b);g.uniform1f(U.mx,x.m);const base=Math.max(0,Math.log2(1300/(h*cv.height))-.35);
      g.uniform1f(U.lod,base+s.lod);g.uniform1f(U.wind,st.wind*(.75+Math.min(3,step*2.4)));g.uniform1f(U.ph,x.i*1.7);g.uniform1f(U.fog,s.fog);g.uniform1f(U.al,al);g.uniform1f(U.k,-st.speed*.018);const P=1+2*PAD,wp=(x.p.ar+2*PAD)*h*H/W;g.uniform1f(U.ar,x.p.ar+2*PAD);g.uniform4f(U.r,s.x,s.y+bob-h*PAD,wp,h*P);g.drawArrays(g.TRIANGLE_STRIP,0,4);
      hits.push([x.i,(s.x-w/2)*W,(s.x+w/2)*W,(1-s.y-h)*H,(1-s.y)*H])}}
  const hit=(x,y)=>{const r=cv.getBoundingClientRect();x-=r.left;y-=r.top;for(const h of hits.slice().reverse())if(x>h[1]&&x<h[2]&&y>h[3]&&y<h[4])return h[0];return-1};
  return{st,it,load,colour,size,tick,hit,get wide(){return wide}}
}
