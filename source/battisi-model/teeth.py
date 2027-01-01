import numpy as np,json,gzip
from skimage.measure import marching_cubes
from scipy.ndimage import map_coordinates
from scipy.spatial import cKDTree
R=np.random.default_rng(5)
def smax(a,b,k):h=np.clip(.5+.5*(a-b)/k,0,1);return b*(1-h)+a*h+k*h*(1-h)
def smin(a,b,k):return -smax(-a,-b,k)
ss=lambda a,b,x:(lambda t:t*t*(3-2*t))(np.clip((x-a)/(b-a),0,1))
# width, depth, height
U=[(8.6,7.4,10.8),(6.7,6.3,9.3),(7.7,8,10.3),(7.1,9.1,8.4),(6.8,9,7.7),(10.3,11,7.3),(9.6,10.8,6.9),(8.6,10,6.2)]
D=[(5.4,6,9),(5.9,6.3,9.2),(6.9,7.6,10.6),(7,7.8,8.6),(7.1,8.2,7.9),(11,10.3,7.3),(10.4,10,6.9),(9.8,9.4,6.4)]
def field(up,i,x,y,z):
    """inside < 0. x toward the back of the mouth, y toward the cheek, z toward the biting edge"""
    W,B,H=(U if up else D)[i];t=z/H;tc=np.clip(t,-.6,1.05)
    if i<3:
        flare=[.27,.26,.25][i] if up else [.24,.25,.24][i]
        a=W/2*1.045*((1-flare)+flare*ss(-.05,.70,tc))
        a=a*(1-.28*np.clip(-tc,0,1));u=np.clip(x/a,-1.4,1.4)
        yl=B*(.41+.085*np.sin(np.pi*np.clip(tc*1.5+.1,0,1))-.235*np.clip(tc,0,1.1)**1.7)
        yl=yl-(.085 if i<2 else .13)*B*np.abs(u)**2.2-.05*B*np.abs(u)**5
        if i==2:yl=yl+.35*np.exp(-(u/.35)**2)*np.clip(tc+.1,0,1)
        else:yl=yl-.10*(np.exp(-((u-.34)/.13)**2)+np.exp(-((u+.34)/.13)**2))*ss(.25,.8,tc)
        yb=B*(-.46*np.clip(1-tc,0,1.3)**1.25+.035*np.clip(tc,0,1))+.06*B*np.abs(u)**2
        if i==0:h=H-.55*np.clip(u,0,2)**4*1.5-.45*np.clip(-u,0,2)**6-.10*np.cos(u*7)
        elif i==1:h=H-1.15*np.clip(u,0,2)**3.-.8*np.clip(-u,0,2)**4
        else:h=H-np.where(u>0,2.5,1.9)*np.sqrt(u*u+.02)**1.25
        k=1.25 if i<2 else 1.5
        f=smax(np.abs(x)-a,y-yl,k*1.25);f=smax(f,yb-y,k);f=smax(f,z-h,.75 if i<2 else 1.1)
    else:
        mol=i>=5;bul=np.sin(np.pi*np.clip(tc*.72+.24,0,1))
        a=W/2*(.80+.20*bul-.07*ss(.75,1.05,tc));a=a*(1-.18*np.clip(-tc,0,1))
        buc=B/2*(.84+.16*np.sin(np.pi*np.clip(tc*.9+.28,0,1))-(.20 if up else .30)*ss(.35,1.1,tc));lin=B/2*(.84+.16*np.sin(np.pi*np.clip(tc*.8+.2,0,1))-(.20 if up else .10)*ss(.5,1.1,tc))
        b=np.where(y>0,buc,lin)*(1-.18*np.clip(-tc,0,1));p=2.9 if mol else 2.35
        r=((np.abs(x)/a)**p+(np.abs(y)/b)**p)**(1/p);body=(r-1)*np.minimum(a,b)
        if mol:body=body+.28*np.exp(-((x-(.05*W))/.75)**2)*ss(.1,.75,tc)*(y>0)+.2*np.exp(-(x/.7)**2)*ss(.3,.85,tc)*(y<0)
        if not mol:cs=[(0,.27*B,0),(0,-.25*B,-.7 if up else -1.7)]
        elif up:cs=[(-.25*W,.27*B,0),(.25*W,.27*B,-.25),(-.20*W,-.26*B,.1),(.27*W,-.25*B,-.8)]
        else:cs=[(-.28*W,.25*B,-.1),(.08*W,.27*B,-.2),(.36*W,.16*B,-.8),(-.24*W,-.27*B,.1),(.22*W,-.27*B,-.05)]
        h=None
        for cx,cy,cz in cs:
            q=H+cz+.35-.60*np.sqrt((x-cx)**2*(1.0 if mol else .55)+(y-cy)**2+.55);h=q if h is None else smax(h,q,.28)
        h=np.maximum(h,H-3.1)
        # rims at the two ends
        rim=H-1.25-1.1*np.abs(np.abs(x)-.40*W);h=smax(h,rim,.5)
        f=smax(body,z-h,1.0)
    bottom=-6.5-z;return smax(f,bottom,2.5)
def mesh(fn,lo,hi,s):
    ax=[np.arange(l,h+s,s) for l,h in zip(lo,hi)];G=np.meshgrid(*ax,indexing='ij');F=fn(*G).astype(np.float32)
    v,f,_,_=marching_cubes(F,0);g=np.stack(np.gradient(F),-1);n=np.stack([map_coordinates(g[...,k],v.T,order=1) for k in range(3)],1);n/=np.linalg.norm(n,axis=1)[:,None]+1e-9
    v=v*s+np.array(lo);a=v[f[:,1]]-v[f[:,0]];b=v[f[:,2]]-v[f[:,0]]
    if (np.cross(a,b)*n[f[:,0]]).sum()<0:f=f[:,::-1]
    return v,n,f
# the arch: a squarer front, the way real jaws are
def arch(up):
    c=.0060 if up else .0074;X=np.linspace(0,40,8000);Y=-c*X**2.7;S=np.concatenate([[0],np.cumsum(np.hypot(np.diff(X),np.diff(Y)))]);return X,Y,S
TILT={1:[15,14,7,2,1,-1,-3,-4],0:[14,13,6,0,-4,-9,-12,-14]} # degrees, edge toward the lips
DROP={1:[0,-.8,.35,0,0,-.1,-.5,-1.2],0:[0,.05,.7,.2,.1,.15,.5,1.1]}
def places(up):
    X,Y,S=arch(up);T=U if up else D;s=0;out=[]
    for i,(w,b,h) in enumerate(T):
        q=.925 if i<3 else .95;c=s+w/2*q;s+=w*q;x=np.interp(c,S,X);y=np.interp(c,S,Y);tx,ty=np.interp(c+.5,S,X)-np.interp(c-.5,S,X),np.interp(c+.5,S,Y)-np.interp(c-.5,S,Y);q=np.hypot(tx,ty);tx/=q;ty/=q;nx,ny=-ty,tx
        o=(.40*b-2.9 if i<2 else .44*b-3.1 if i==2 else .47*b-3.6)
        out.append((x-nx*o,y-ny*o,tx,ty,nx,ny,np.radians(TILT[up][i]),-h+DROP[up][i]))
    return out
def M(pl):
    """tooth space to jaw space"""
    x,y,tx,ty,nx,ny,a,z0=pl;t=np.array([tx,ty,0]);n=np.array([nx,ny,0]);z=np.array([0,0,1.]);c,s=np.cos(a),np.sin(a);return np.stack([t,n*c-z*s,n*s+z*c],1),np.array([x,y,z0])
def gum(up):
    X,Y,S=arch(up);T=U if up else D;P=[M(p) for p in places(up)];step=.75
    # the bone runs under the roots: narrow at the front, wide under the molars
    C2=np.array([o+R_@np.array([0,0,-7.]) for R_,o in P])[:,:2];C2=np.concatenate([C2[:2][::-1]*[-1,1],C2,[C2[-1]+[1.,-5.5]]]);cu=np.concatenate([[0],np.cumsum(np.linalg.norm(np.diff(C2,axis=0),axis=1))]);uu=np.linspace((cu[1]+cu[2])/2,cu[-1],900);from scipy.interpolate import Akima1DInterpolator as PI_
    line=np.stack([PI_(cu,C2[:,k])(uu) for k in(0,1)],1);tree=cKDTree(line);thick=np.interp((uu-uu[0])/(uu[-1]-uu[0]),[0,.3,.55,1],[4.3,4.9,6.2,6.6])
    bz=-9.0 if 1 else 0
    def fn(x,y,z):
        ax=np.abs(x);f=None;q=np.stack([ax,y,z],-1);low=-18.5
        for i,(R_,o) in enumerate(P):
            W,B,H=T[i];l=(q-o)@R_;lx,ly,lz=l[...,0],l[...,1],l[...,2]
            far=np.hypot(lx/(W*1.6),ly/(B*1.6))>1.6
            u=np.clip(lx/(W/2),-1.5,1.5);pap=[3.8,3.5,2.7,2.3,2.1,1.9,1.8,1.5][i]
            m=.25+pap*np.abs(u)**2.6*(.95 if up else .9);dep=np.clip(-lz,0,12)
            a=W/2+.30+.03*dep;b=B/2*[.90,.88,.80,.84,.86,.90,.90,.90][i]+.60+.045*dep;r=((np.abs(lx)/a)**2.3+(np.abs(ly)/b)**2.3)**(1/2.3);body=(r-1)*np.minimum(a,b)+.16*np.clip(dep-3.5,0,9)**1.3*.55
            g=smax(body,lz-m,.9);g=np.where(far,9.,g);f=g if f is None else smin(f,g,1.15)
        d,j=tree.query(np.stack([ax.ravel(),y.ravel()],1));d=(d-thick[j]).reshape(x.shape)+.05*np.clip(z+8,-20,0)
        f=smin(f,smax(d,z+5.2,3.6),3.0);return smax(f,low-z,2.6)
    lo=(-37,-62,-24);hi=(37,9,3);v,n,f=mesh(fn,lo,hi,step)
    # which teeth carry each point
    C=[];
    for sd in(1,-1):
        for R_,o in P:c=o+R_@np.array([0,0,-1.]);C.append([c[0]*sd,c[1],c[2]])
    C=np.array(C);dd=np.linalg.norm(v[:,None]-C[None],axis=2)-np.array([t[0]/2 for t in T]*2);id_=np.argsort(dd,1)[:,:3];w=np.exp(-np.take_along_axis(dd,id_,1).clip(0)*.75);free=.12;w=w/(w.sum(1,keepdims=True)+free)*np.exp(-np.clip(-v[:,2]-11,0,20)*.35)[:,None]
    return v,n,f,id_,w
if __name__=='__main__':
    import time;B=bytearray();J={'t':[],'g':[]}
    def put(a):
        while len(B)%4:B.append(0)
        o=len(B);B.extend(a.tobytes());return o
    jaws=[]
    for up in(1,0):
        T=U if up else D;P=places(up);ms=[]
        for i,(W,b,H) in enumerate(T):ms.append(mesh(lambda x,y,z:field(up,i,x,y,z),(-W/2-1.5,-b/2-1.5,-4.6),(W/2+1.5,b/2+1.5,H+1.5),.40))
        t=time.time();g=gum(up);print('gum',len(g[0]),len(g[2]),round(time.time()-t))
        # soft shade where surfaces sit close together
        allp=[g[0]];
        for (v,n,f),p in zip(ms,P):
            R_,o=M(p);q=v@R_.T+o;allp+=[q,q*[-1,1,1]]
        tr=cKDTree(np.concatenate(allp))
        def ao(p,n):
            s=np.zeros(len(p));W_=0
            for d,w in((.9,.35),(2.2,.35),(4.5,.3)):s+=w*np.clip(tr.query(p+n*d)[0]/d,0,1);W_+=w
            return s/W_
        for i,((v,n,f),p) in enumerate(zip(ms,P)):
            R_,o=M(p);A=ao(v@R_.T+o,n@R_.T);keep=v[:,2]>-4.55
            S=2000;J['t'].append(dict(up=up,i=i,n=len(v),f=len(f),p=put(np.round(v*S).astype('<i2')),q=put(np.round(n*127).astype('i1')),a=put(np.round(A*255).astype('u1')),x=put(f.astype('<u2')),m=[round(float(z),4) for z in list(R_.T.ravel())+list(o)],d=T[i]))
        v,n,f,ids,w=g;A=ao(v,n);J['g'].append(dict(up=up,n=len(v),f=len(f),p=put(np.round(v*500).astype('<i2')),q=put(np.round(n*127).astype('i1')),a=put(np.round(A*255).astype('u1')),x=put(f.astype('<u4')),id=put(ids.astype('u1')),w=put(np.round(w*255).astype('u1'))))
    h=json.dumps(J,separators=(',',':')).encode();h+=b' '*(-len(h)%4);raw=len(h).to_bytes(4,'little')+h+bytes(B);open('jaw.bin','wb').write(raw);z=gzip.compress(raw,9,mtime=0);open('jaw.bin.gz','wb').write(z);print(len(raw)//1024,len(z)//1024,'KB',sum(t['f'] for t in J['t'])*2+sum(g['f'] for g in J['g']),'triangles')
