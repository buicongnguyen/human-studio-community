# Human Studio Community - (c) 2026 Bui Cong Nguyen - SolluxLabs.com
# SPDX-License-Identifier: MPL-2.0
"""How web/gnm.teeth is made, the teeth and gums of the grown-ups. src/gnm-teeth.js puts them into a mouth.

They come from GNM Head v4 (Generative aNthropometric Model), Copyright 2026 Google LLC, Apache License 2.0,
https://github.com/google/GNM. The licence text is web/GNM-LICENSE.txt. The file is a changed work:
    from Google   the form of the teeth and gums of its mean head, how the jaw carries them (jaw_drop, jaw_thrust, jaw_sideways), and an even
                  upper row, which is a mixture of its 80 values for teeth
    changed       each row turned level, fuller corners and necks of the front teeth, no parts that nobody sees, the lower edge of the lower gum set
                  back, colors with a painted shade
The tongue of GNM only gives its shadow here. The tongue of the Studio is another one.

    python tools/face/teeth.py <work folder>       about a minute; gnm_openxr_head.npz, gnm_head.npz and whole.npz as in carry.py

A damaged calculation would show as a dark mouth: then nothing is written.
"""
import gzip,json,sys,numpy as np
from pathlib import Path
from scipy.optimize import minimize
from scipy.spatial import cKDTree
if len(sys.argv)<2:sys.exit('Name the work folder.')
HERE,WORK=Path(__file__).resolve().parents[2],Path(sys.argv[1]);OUT=Path(sys.argv[2]) if len(sys.argv)>2 else HERE/'web/gnm.teeth'
g=np.load(WORK/'gnm_head.npz');x=np.load(WORK/'gnm_openxr_head.npz');happy=np.load(WORK/'whole.npz')['happy']
group={str(a):b>.5 for a,b in zip(g['vertex_group_names'],g['vertex_groups'])};T=g['triangles'];V=g['template_vertex_positions'].astype(float)*1000;E=g['expression_basis'].astype(float)*1000
X=dict(zip([str(a) for a in x['expression_names']],x['expression_basis'].astype(float)*1000));names=[str(a) for a in g['expression_names']]
UP,LO,TO,TE,SOCK,SKIN=[group[k] for k in('upper_teeth_and_gums','lower_teeth_and_gums','tongue','teeth','mouth_sock','skin_exterior')];drop=X['jaw_drop']
ramp=lambda v,a,b:(lambda t:t*t*(3-2*t))(np.clip((np.asarray(v,float)-a)/(b-a),0,1));inside=lambda m:m[T].all(1)
# --- The place of a mouth: the line where the lips meet, at the middle and two places to each side. All numbers start from its mean, in mm.
e=V[group['left_eye']];c=(e.max(0)+e.min(0))/2;EYES=2*abs(c[0]);V=V-[0,c[1],c[2]]
s=np.r_[T[:,:2],T[:,1:],T[:,[0,2]]];a=SOCK[s[:,0]]&SKIN[s[:,1]];b=SOCK[s[:,1]]&SKIN[s[:,0]];rim=np.unique(np.r_[s[a][:,1],s[b][:,0]])
def line(ids,half,at=(0,.23,.46)):
    q=V[ids];o=np.argsort(q[:,0]);return np.array([[np.interp(k*u*half,q[o,0],q[o,c]) for c in(1,2)] for u in at for k in(-1,1)]).mean(0)
half=np.abs(V[rim][:,0]).max();HOME=np.r_[0,(line(rim[drop[rim][:,1]>-13.5],half)+line(rim[drop[rim][:,1]<-13.6],half))/2];V=V-HOME
print('eyes',EYES.round(2),'mm apart, mouth',2*half.round(2),'mm wide')
# --- The rows of the mean head hang a little to one side. Each is turned by the small angle that makes it most like its mirror image.
def level(m):
    q=V[m];q=q[np.abs(q[:,0])<30]
    def off(v):
        c,n=np.cos(v[0]),np.sin(v[0]);r=np.c_[c*q[:,0]-n*q[:,1]+v[1],n*q[:,0]+c*q[:,1],q[:,2]];return np.minimum(cKDTree(r).query(r*[-1,1,1])[0],1.5).mean()
    v=minimize(off,[0,0],method='Nelder-Mead',options=dict(xatol=1e-5,fatol=1e-6)).x;c,n=np.cos(v[0]),np.sin(v[0]);V[m]=V[m]@np.array([[c,-n,0],[n,c,0],[0,0,1]]).T+[v[1],0,0];print('row turned by',np.degrees(v[0]).round(2),'degrees and moved',v[1].round(2),'mm');return np.array([[c,-n,0],[n,c,0],[0,0,1]])
RU,RL=level(UP),level(LO)
# --- An even row. The mean of many people has short side teeth and long pointed ones, and rounds every corner: while speaking, when
# only the tips show, that looked like dark holes between white points. Google's own 80 values for teeth make the row even; they stay far inside of what people have.
def single(m):
    "The teeth of a row, one list of points each, from one side to the other"
    p=np.arange(len(V))
    def root(i):
        while p[i]!=i:p[i]=p[p[i]];i=p[i]
        return i
    for a,b,c in T[inside(m)]:p[root(b)]=root(a);p[root(c)]=root(a)
    r=np.array([root(i) for i in range(len(V))]);return sorted([np.where(m&(r==k))[0] for k in np.unique(r[m])],key=lambda q:np.arctan2(V[q][:,0].mean(),V[q][:,2].mean()+60))
own=[i for i,n in enumerate(g['identity_names']) if str(n).startswith('teeth')];BI=g['vertex_identity_basis'].astype(float)[own]*1000
for m,R in((UP,RU),(LO,RL)):BI[:,m]=BI[:,m]@R.T
CROWNS=single(UP&TE);front=CROWNS[4:12];free=lambda q:np.sort(V[q][:,1])[:3].mean() # the height of its tip
def even(want,corners=.5,calm=.1):
    A,b=[],[];mid=np.mean([free(front[3]),free(front[4])])
    for q,w in zip(front,want):
        t,o=free(q),np.argsort(V[q][:,1])[:3];A.append(BI[:,q[o],1].mean(1)*4);b.append((mid+w-t)*4)
        for k in(0,2):A.append(BI[:,q,k].mean(1));b.append(0)
        for i in q:
            h=V[i,1]-t
            if .3<h<1.8 and V[i,2]>V[q][:,2].max()-4:A.append(BI[:,i,1]*corners);b.append((mid+w+.5*h-V[i,1])*corners)
    for q in single(LO&TE)[2:14]:
        for k in range(3):A.append(BI[:,q,k].mean(1)*2);b.append(0)
    A,b=np.array(A),np.array(b);return np.linalg.solve(A.T@A+calm*np.eye(len(own)),A.T@b)
was=[free(q) for q in front];v=even([.45,.12,.3,0,0,.3,.12,.45]);move=np.tensordot(v,BI,1);V[UP|LO]+=move[UP|LO]
print('tips of the eight front teeth',np.round(was,1),'now',np.round([free(q) for q in front],1),f'with a length of {np.linalg.norm(v):.1f} (people have about {np.sqrt(len(own)):.0f}), largest {np.abs(v).max():.1f}')
# Nobody has corners as round and necks as narrow as the mean of many people: the corners come half of the way down to the tip, the two
# middle teeth touch each other, and the necks are a quarter wider, so that less dark and less gum shows between them.
centres=[V[q].mean(0) for q in CROWNS]
for k,q in enumerate(CROWNS[3:13],3):
    h=V[q,1]-free(q);t=centres[k+1]-centres[k-1];t[1]=0;t/=np.linalg.norm(t);x=V[q,0]
    V[q]+=(.25*ramp(h/h.max(),.5,.8)*((V[q]-centres[k])@t))[:,None]*t
    if abs(centres[k][0])<6:V[q,0]-=np.where(np.abs(x)<1.6,.85*(1-ramp(h,5,9))*np.sign(centres[k][0])*np.maximum(0,np.abs(x)-.06),0)
    if q[0] in np.concatenate(front):V[q,1]-=np.where(h>0,h*.5*(1-ramp(h,.9,2.4)),0)
TIPS=np.mean([free(q) for q in front[1:7]])
# --- The jaw carries the lower row as one piece.
def piece(d,m):
    A=V[m];B=A+d[m];ca,cb=A.mean(0),B.mean(0);U,_,W=np.linalg.svd((A-ca).T@(B-cb));R=W.T@np.diag([1,1,np.sign(np.linalg.det(W.T@U.T))])@U.T;t=cb-R@ca;left=np.sqrt(((A@R.T+t-B)**2).sum(1).mean());return R,t,left
JAW={}
for n,k in(('jawOpen','jaw_drop'),('jawForward','jaw_thrust'),('jawLeft','jaw_sideways_left')):
    R,t,left=piece(X[k],LO)
    if n!='jawLeft':R[0,1:]=R[1:,0]=0;R[0,0]=1;t[0]=0;U,_,W=np.linalg.svd(R);R=U@W
    JAW[n]=np.c_[R,t];print(n,'turns',np.degrees(np.arccos(np.clip((np.trace(R)-1)/2,-1,1))).round(1),'degrees, differs from GNM by',left.round(2),'mm')
# --- What is left out: gums more than a few millimetres away from the teeth on the side of the lips, and under the lower row.
neck=np.zeros(len(V),bool);tt,gt=inside(TE),(inside(UP)|inside(LO))&~inside(TE);neck[np.intersect1d(T[tt],T[gt])]=True
far=np.zeros(len(V))
for m in(UP,LO):far[m]=cKDTree(V[m&neck]).query(V[m])[0]
centre=V[T].mean(1);f=np.cross(V[T[:,1]]-V[T[:,0]],V[T[:,2]]-V[T[:,0]]);out=f[:,0]*centre[:,0]+f[:,2]*(centre[:,2]+30)>0
keep=tt|(gt&np.where(inside(UP),~out|(far[T].min(1)<6),far[T].min(1)<np.where(out,2.6,7)))
back=centre[:,2]+HOME[2]<np.where(inside(UP),-36,-30);keep&=~(back&gt)
print('teeth and gums',int((tt|gt).sum()),'triangles, kept',int(keep.sum()))
# Below the lower row the gum leans in: a slim chin has little room there.
w=V+[0,0,30];w[:,1]=0;w/=np.linalg.norm(w,axis=1,keepdims=True)+1e-9;n=np.zeros_like(V)
for k in range(3):np.add.at(n,T[gt][:,k],f[gt])
g_=LO&~TE&((n*w).sum(1)>0);V[g_]-=(w*np.minimum(.55*np.maximum(far-.6,0),2.5)[:,None])[g_]
# Teeth and gums get points of their own where they meet, so that the edge of the gum is sharp.
def apart(sel):
    ids=np.unique(T[sel]);n=-np.ones(len(V),int);n[ids]=np.arange(len(ids));return ids,n[T[sel]]
ia,ta=apart(tt&keep);ib,tb=apart(gt&keep);teeth=np.r_[ia,ib];TT=np.r_[ta,tb+len(ia)];tooth=np.arange(len(teeth))<len(ia);low=LO[teeth]
def normals(P,I):
    f=np.cross(P[I[:,1]]-P[I[:,0]],P[I[:,2]]-P[I[:,0]]);o=np.zeros_like(P)
    for k in range(3):np.add.at(o,I[:,k],f)
    return o/np.maximum(np.linalg.norm(o,axis=1,keepdims=True),1e-9)
# --- The tongue lies on the floor of an open mouth, its tip behind the lower teeth, and keeps some light away from the teeth. This is a mixture of
# Google's 32 values for a tongue, near to the mean: no value over 3, all together no farther than a usual person, 5.7. Its root sinks as a whole.
ton,TI=apart(inside(TO));Q=V[ton];z=Q[:,2]+HOME[2];lift_=[i for i,n in enumerate(names) if n.startswith('tongue')];BT=E[lift_][:,ton]
top=np.where((normals(Q,TI)[:,1]>.25)&(Q[:,1]>-10))[0];sel=lambda m:top[m[top]];tip=np.where(z>13)[0]
def values(rows,calm=.05):
    A=np.vstack([BT[:,p,c].T*np.sqrt(w/len(p)) for p,c,_,w in rows]);b=np.concatenate([np.broadcast_to(v,len(p))*np.sqrt(w/len(p)) for p,_,v,w in rows])
    while True:
        v=np.linalg.solve(A.T@A+calm*np.eye(len(lift_)),A.T@b)
        if np.abs(v).max()<=3 and np.linalg.norm(v)<=5.7:return v
        calm*=1.15
f1,f2=sel(z<8),sel(z>=8);v=values([(f1,1,-11*ramp(8-z[f1],0,16)*ramp(z[f1]+50,0,14),30),(f2,1,-2.6,8),(tip,2,-.5,4),(tip,0,0,2)])
DOWN=drop[ton]+(np.tensordot(v,BT,1)-np.c_[0*z,7*ramp(-z,5,38)*ramp(Q[:,1],-14,-6),0*z])/.886
# --- Light. How much of the sky each place sees through the open lips, in a smile, a laugh and an A of GNM's own head.
def sky(P,N,at,ways=220,cell=.5):
    i=np.arange(ways)+.5;h=i/ways;an=np.pi*(1+5**.5)*i;D=np.c_[np.sqrt(1-h*h)*np.cos(an),np.sqrt(1-h*h)*np.sin(an),h] # only from the front
    n=np.maximum(1,np.ceil(np.linalg.norm(np.stack([P[WALL[:,1]]-P[WALL[:,0]],P[WALL[:,2]]-P[WALL[:,1]],P[WALL[:,0]]-P[WALL[:,2]]]),axis=2).max(0)/.36)).astype(int);S=[]
    for q in np.unique(n):
        t=WALL[n==q];u,v=np.meshgrid(np.arange(q+1),np.arange(q+1));o=u+v<=q;u,v=u[o]/q,v[o]/q;S.append((P[t[:,0]][:,None]*(1-u-v)[None,:,None]+P[t[:,1]][:,None]*u[None,:,None]+P[t[:,2]][:,None]*v[None,:,None]).reshape(-1,3))
    S=np.concatenate(S);assert np.isfinite(S).all() and np.isfinite(at+N).all();R=at+N*.45;got=np.zeros(len(at));W=240
    for d in D:
        a=np.cross(d,[0,1,0]);a/=np.linalg.norm(a);b=np.cross(a,d);u=((S@a)/cell+W/2).astype(int);v=((S@b)/cell+W/2).astype(int);o=(u>=0)&(u<W)&(v>=0)&(v<W);deep=np.full(W*W,-1e9);np.maximum.at(deep,u[o]*W+v[o],(S@d)[o])
        u=((R@a)/cell+W/2).astype(int);v=((R@b)/cell+W/2).astype(int);o=(u>=0)&(u<W)&(v>=0)&(v<W);seen=np.zeros(len(R),bool);seen[o]=(R@d)[o]>deep[u[o]*W+v[o]]-.35;got+=seen*np.maximum(N@d,0)
    return got*2/ways # a free place that looks to the front has 1
WALL=T[(SKIN|SOCK|UP|LO|TO)[T].all(1)&(centre[:,2]+HOME[2]>-60)&(np.abs(centre[:,0])<48)&(np.abs(centre[:,1])<48)]
smile=np.tensordot(happy,E,1);lift=sum(X[k] for k in('upper_lip_raiser_l','upper_lip_raiser_r'))*.2+sum(X[k] for k in('lower_lip_depressor_l','lower_lip_depressor_r'))*.1;light=np.zeros(len(teeth))
for jaw,more in((0,smile),(.32,smile),(.5,lift)):
    P=V+jaw*drop+more;P[ton]=V[ton]+jaw*DOWN;light=np.maximum(light,sky(P,normals(P[teeth],TT),P[teeth]))
A=np.r_[TT[:,:2],TT[:,1:],TT[:,[2,0]]];A=np.r_[A,A[:,::-1]];light=.5*light+.5*np.bincount(A[:,0],light[A[:,1]],len(teeth))/np.maximum(np.bincount(A[:,0],minlength=len(teeth)),1)
bright=light[tooth&(V[teeth][:,2]>-6)].mean();print('light: front teeth',bright.round(2),'last teeth',light[tooth&(V[teeth][:,2]<-40)].mean().round(2));assert .25<bright<.31,bright
# --- Colors, as a screen shows them (0..255). Teeth a little warm, more so at the gum and to the back; gums dull.
def mix(a,b,t):return np.array(a)*(1-t)[:,None]+np.array(b)*t[:,None]
P=V[teeth];t=1-ramp(cKDTree(V[neck]).query(P)[0],0,5.5);white=mix((207,197,181),(194,179,152),.8*t);gum=mix((190,112,108),(164,84,84),ramp(far[teeth],.5,5))
lin=lambda c:np.where(c<=.04045,c/12.92,((c+.055)/1.055)**2.4);srgb=lambda c:np.where(c<=.0031308,c*12.92,1.055*np.maximum(c,1e-9)**(1/2.4)-.055)
FLESH=np.array([1,.66,.68]);WARM=np.array([1,.66,.5]) # the little light that is left deep in the mouth comes from red walls; without it the back teeth looked green
def shaded(c,l,least,full):
    l=np.clip(l/full,0,1)[:,None]**1.15;return c*(l+(1-l)*least*FLESH)
code=lambda c:np.clip(np.round(255*srgb(c)),0,255).astype(np.uint8)
# Teeth fade evenly from the pointed one to the last. With the calculated light alone the back ones were one flat gray lump beside white ones.
# The upper row fades a little earlier, so that it ends softly at the corner of the lips.
fall=np.exp(-np.maximum(0,-P[:,2]-np.where(low,15,12))/np.where(low,34,28));much=fall*(.8+.2*np.clip(light/.3,0,1)**1.15)
# In the dark gnm-teeth.js turns every surface to the lips, so there the form of a tooth is painted: light from the lips, dark grooves.
N=normals(P,TT);n=np.maximum(np.bincount(A[:,0],minlength=len(P)),1)[:,None]
flat=np.stack([np.bincount(A[:,0],P[A[:,1],k],len(P)) for k in range(3)],1)/n-P;groove=(flat*N).sum(1)/.6
face=np.clip(N@np.array([0,.45,.89]),0,1)*low+np.clip(N@np.array([0,-.3,.95]),0,1)*~low;form=(.78+.34*face)*(1-.45*np.clip(groove,0,1)+.12*np.clip(-groove,0,1));dim=1-ramp(much*.78,.12,.7);much=much*(1+dim*(form-1))
hue=1-(1-fall)[:,None]*(1-WARM);C=code(np.where(tooth[:,None],lin(white/255)*much[:,None]*hue,shaded(lin(gum/255),light,(.07+.25*(1-ramp(-P[:,2],2,24)))[:,None],.3)))
# From the side one looks past the tongue at the lower row of the other cheek, and one back tooth stood there alone, as a gray ball in the middle of a
# surprised mouth. In people tongue and cheek take its light away. So the farther back a lower tooth stands, the more it has the dark red of the
# cheek behind it (CHEEK in src/mouth-lining.js), all of it alike: point by point it became a jagged piece, and darker than the cheek it was a black one.
deep=-P[:,2];at={k:i for i,k in enumerate(teeth[:len(ia)])}
for q in single(LO&TE):i=[at[k] for k in q if k in at];deep[i]=deep[i].mean()
c=lin(C/255);C=code(np.where(low[:,None],c+(np.minimum(c,[.16,.03,.027])-c)*.95*ramp(deep,3,19)[:,None],c))
# In a laugh the lower edge of the lower gum came to the skin of a slim chin. Nobody sees this edge, so it leans to the middle of the mouth.
under=P[low,1].max()-P[:,1];out=P*[1,0,1]+[0,0,30];P=P-(1.5*ramp(under,9,14)*(low&~tooth)/np.linalg.norm(out,axis=1))[:,None]*out
# --- Written: a line of JSON, then whole numbers as the step from the one before, 0 -1 1 -2 2 ... as 0 1 2 3 4 ..., all low bytes and then all high bytes:
# x, y, z in steps of 0.01 mm, three points of each triangle, red, green, blue, and 1 for a point that goes with the jaw. The points come in the order in which the
# triangles use them, so the steps are small.
STEP=.01
seq,at=np.unique(TT.ravel(),return_index=True);order=seq[np.argsort(at)];new=np.empty(len(P),int);new[order]=np.arange(len(P));TT=new[TT]
rows=[*np.round(P[order]/STEP).astype(int).T,TT.ravel(),*C[order].T.astype(int),low[order].astype(int)]
n=np.concatenate([np.diff(r,prepend=0) for r in rows]);n=np.where(n<0,-2*n-1,2*n);assert n.max()<65536
about='Teeth and gums from GNM Head v4, Copyright 2026 Google LLC, Apache License 2.0 (https://github.com/google/GNM, GNM-LICENSE.txt), changed: turned level, an even upper row, without the parts that nobody sees, with colors. Made by tools/face.'
head=json.dumps({'about':about,'step':STEP,'points':len(P),'triangles':len(TT),'eyes':round(EYES,3),'tips':round(TIPS,3),'jaw':{k:[float(f'{q:.5g}') for q in v.ravel()] for k,v in JAW.items()}},separators=(',',':'))
data=gzip.compress(head.encode()+b'\n'+(n&255).astype('u1').tobytes()+(n>>8).astype('u1').tobytes(),9,mtime=0);OUT.write_bytes(data);print(len(P),'points',len(TT),'triangles',len(data),'bytes')
