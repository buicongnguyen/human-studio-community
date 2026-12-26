# Human Studio Community - (c) 2026 Bui Cong Nguyen - SolluxLabs.com
# SPDX-License-Identifier: MPL-2.0
"""How web/gnm.face is made, the natural face of the grown-ups.

Its movements come from GNM Head v4 (Generative aNthropometric Model), Copyright 2026 Google LLC, Apache License 2.0,
https://github.com/google/GNM. The licence text is web/GNM-LICENSE.txt. Here we take no skin and no points of GNM, only how far each place
of a face goes, carry it over to the heads of the Studio and mix it into our own channels. So web/gnm.face is a changed work.

Everybody can make it again. Needed: Node, Python with numpy and scipy, and in one work folder
    gnm_openxr_head.npz, gnm_head.npz    of head v4, https://huggingface.co/google/gnm-v4
    sticky_lips.py                       gnm/prediction/fitter/losses/sticky_lips.py of https://github.com/google/GNM; it is only read
Then
    node tools/face/heads.mjs <work folder>        the head of the Studio
    python tools/face/whole.py <work folder>       the whole expressions of GNM; needs its package and tensorflow
    python tools/face/carry.py <work folder>       this file: carried.npz, every movement on our 4420 points, in metres
    python tools/face/mix.py <work folder>         web/gnm.face and test/data/happy.json
The teeth and gums have a file of their own, web/gnm.teeth: see teeth.py. It needs only whole.py before it.
"""
import json,sys,re,numpy as np
from pathlib import Path
from scipy.interpolate import RBFInterpolator
from scipy.spatial import cKDTree
from scipy.sparse import coo_matrix,diags
from scipy.sparse.linalg import splu
if len(sys.argv)<2:sys.exit('Name the work folder.')
WORK=Path(sys.argv[1])
GNM=WORK/'gnm_openxr_head.npz' # 68 named movements
WHOLE=WORK/'whole.npz'         # 20 whole expressions, 383 values each ...
BASIS=WORK/'gnm_head.npz'      # ... for the shapes in this file
STICKY=WORK/'sticky_lips.py'
mm=.001
def normals(v,t):
    f=np.cross(v[t[:,1]]-v[t[:,0]],v[t[:,2]]-v[t[:,0]]);o=np.zeros_like(v)
    for k in range(3):np.add.at(o,t[:,k],f)
    return o/np.maximum(np.linalg.norm(o,axis=1,keepdims=True),1e-12)
x=np.load(GNM);vg=dict(zip([str(a) for a in x['vertex_group_names']],x['vertex_groups']));tr=x['triangles'];n=x['template_vertex_positions'].astype(float)
e=n[vg['left_eye']>.5];c=(e.max(0)+e.min(0))/2;n=n-np.array([0,c[1],c[2]])      # both heads start between the eyes
F={str(k):x['expression_basis'][i].astype(float) for i,k in enumerate(x['expression_names']) if not str(k).startswith('tongue')}
s=np.load(WHOLE);b=np.load(BASIS);E=b['expression_basis'];F.update({'whole_'+k:np.tensordot(s[k],E,1).astype(float) for k in s.files})
def lips_closed():
    "The likeliest expression of GNM's lower face in which both edges of the lips come .5 mm towards each other all along, and the chin stays."
    low=E[[i for i,k in enumerate(b['expression_names']) if str(k).startswith('lower_face')]]
    # The points at the edges of the lips, 29 for each, stand in the program of Google that makes lips stick. Row 3 is the line where they meet.
    L=np.array([[int(a) for a in q.split(',')] for q in re.findall(r'\[((?:\d+, ){7}\d+)\]',open(STICKY).read())]).T;up,lo=L[3,:29],L[3,29:][::-1]
    k=np.where((vg['skin_exterior']>.5)&(np.abs(n[:,0])<.002)&(np.abs(n[:,1]+.099)<.002)&(n[:,2]>0))[0];tip=k[n[k][:,2].argmax()];rows=[low[:,tip,1]];t=[0]
    for c in range(4,25,2):rows+=[low[:,up[c],1],low[:,lo[c],1],low[:,up[c],2],low[:,lo[c],2]];t+=[-.5,.5,0,0]
    M=np.stack(rows)*1e3;return np.tensordot(M.T@np.linalg.solve(M@M.T+1e-3*np.eye(len(M)),np.array(t)),low,1).astype(float)
F['lips_closed']=lips_closed()
h=json.load(open(WORK/'f01.json'));e=h['left'];p=np.array(h['p']).reshape(-1,3)-np.array([0,e[1],e[2]]);ix=np.array(h['ix']).reshape(-1,3);jaw=np.array(h['jaw']).reshape(-1,3)
# One point for all copies of a place that also move alike.
key=np.round(np.concatenate([p*2e4,jaw*2e3],1)).astype(int);_,first,weld=np.unique(key,axis=0,return_index=True,return_inverse=True);weld=weld.ravel()
P=p[first];J=jaw[first];T=weld[ix];T=T[(T[:,0]!=T[:,1])&(T[:,1]!=T[:,2])&(T[:,0]!=T[:,2])]
ids=np.where(vg['skin_exterior']>.5)[0];tri=tr[(vg['skin_exterior']>.5)[tr].all(1)];drop=F['jaw_drop']
def seam(v,j):
    "The line between the lips: places that lie together and part when the jaw opens."
    mouth=(v[:,2]>.005)&(np.abs(v[:,0])<.04)&(v[:,1]<-.05);U=np.where((np.abs(j[:,1])<4e-3)&mouth&(v[:,1]>-.08))[0];L=np.where((j[:,1]<-6e-3)&mouth&(v[:,1]>-.085))[0]
    d,k=cKDTree(v[U]).query(v[L]);ok=d<.0016;return (v[U][k[ok]]+v[L][ok])/2
def carry(A,B):
    "All movements at our points. A and B: the corner of the mouth on both heads."
    # Places that belong together: forehead, nose, lips and chin on the middle line, corners of the mouth, eyes.
    S=np.array([(0,2,24),(0,-35,47),(0,-47,34.5),(0,-64,35),(0,-70,30),(0,-77,34),(0,-87,29),(0,-99,29),(0,-118,11),(30.8,0,0),(-30.8,0,0)])*mm
    D=np.array([(0,4,31),(0,-28.5,49),(0,-45,35.5),(0,-55,37),(0,-62.5,30),(0,-69,31),(0,-79.5,22.8),(0,-89,24),(0,-103,11),(29.6,0,0),(-29.6,0,0)])*mm
    flip=np.array([-1,1,1]);S=np.vstack([S[:9],A,A*flip,S[9:]]);D=np.vstack([D[:9],B,B*flip,D[9:]])
    first_=RBFInterpolator(S,D,kernel='linear',degree=1);W=first_(n[ids]);S1=first_(S)
    loc=-np.ones(len(n),int);loc[ids]=np.arange(len(ids));lt=loc[tri]
    Np=normals(P,T);front=(P[:,2]>-.03)&(P[:,1]>-.115)&(P[:,1]<.05);near=np.abs(P[:,1]+.0625)<.016
    # Upper and lower lip stay apart, or points jump between them.
    low_g=drop[ids][:,1]<-8e-3;low_p=J[:,1]<-6e-3;side=[np.where(front&np.where(near,low_p==bool(k),True))[0] for k in(0,1)];tree=[cKDTree(P[i]) for i in side]
    fg=(n[ids][:,2]>-.02)&(n[ids][:,1]>-.12)&(n[ids][:,1]<.045)
    # Closer and closer: each place of GNM to the plane of the nearest place that looks the same way, spread smoothly.
    for r in range(10):
        Ng=normals(W,lt);hit=[];to=[]
        for k in(0,1):
            q0=np.where(fg&(low_g==bool(k)))[0];d,q=tree[k].query(W[q0],k=6);d=np.where((Np[side[k][q]]*Ng[q0][:,None]).sum(2)>.6,d,9)
            g=d.min(1)<(.008 if r<4 else .004);best=side[k][q[np.arange(len(q0)),d.argmin(1)]];no=Np[best];hit.append(q0[g]);to.append((W[q0]+no*((P[best]-W[q0])*no).sum(1,keepdims=True))[g])
        hit=np.concatenate(hit);to=np.concatenate(to);pick=np.random.default_rng(r).permutation(len(hit))[:1500]
        X=np.vstack([W[hit[pick]],S1]);Y=np.vstack([to[pick],D]);W=W+RBFInterpolator(X,Y-X,kernel='thin_plate_spline',smoothing=1e-6 if r>5 else 1e-5,neighbors=60)(W)
    print('distance after lining up, mm',round(float(np.linalg.norm(to-W[hit],axis=1).mean()*1000),3))
    Ng=normals(W,lt);names=list(F);fields=np.stack([F[k][ids] for k in names],2);val=np.zeros((len(P),3,len(F)));fix=~front
    for k in(0,1):
        q0=np.where(low_g==bool(k))[0];m=np.where(low_p==bool(k))[0];d,q=cKDTree(W[q0]).query(P[m],k=8)
        w=np.where((Ng[q0[q]]*Np[m][:,None]).sum(2)>.3,1/np.maximum(d,2e-4)**2,0);good=(d[:,0]<.0045)&(w.sum(1)>0);w/=np.maximum(w.sum(1,keepdims=True),1e-12)
        val[m]=np.einsum('ij,ijkl->ikl',w,fields[q0[q]]);fix[m[good]]=True
    val[~front]=0
    # Everything inside the mouth, nose and eyes goes along with its neighbours.
    E_=np.vstack([T[:,[0,1]],T[:,[1,2]],T[:,[2,0]]]);G=coo_matrix((np.ones(len(E_)),(E_[:,0],E_[:,1])),(len(P),)*2).tocsr();G=((G+G.T)>0).astype(float);deg=np.maximum(np.asarray(G.sum(1)).ravel(),1)
    free=np.where(~fix)[0];lu=splu(((diags(deg)-G).tocsr()[free][:,free]+1e-6*diags(np.ones(len(free)))).tocsc());R=val.reshape(len(P),-1);R[free]=lu.solve(np.asarray(G[free][:,np.where(fix)[0]]@R[fix]))
    for _ in range(2):R=.6*R+.4*(G@R)/deg[:,None]  # a little smoothing, and none across the lips
    return R.reshape(len(P),3,-1),names
# The corner of the mouth is where the line between the lips ends on the skin: in the list of Google for lips that stick, and on our mesh. seam() ends
# inside the mouth in GNM, and before the corner in ours. With that the lips came out 4 mm too narrow: an O had a point below, an U was closed.
L=np.array([[int(a) for a in q.split(',')] for q in re.findall(r'\[((?:\d+, ){7}\d+)\]',open(STICKY).read())]).T
val,names=carry(np.abs(n[[L[3,0],L[3,28],L[3,29],L[3,57]]]).mean(0)*[1,-1,1],p[2673])
# The corner matters for the lips only. Eyes, nose, cheeks and chin fit already, and so does the calm face: they stay with the seam.
calm,_=carry(*[q[q[:,0].argmax()] for q in(seam(n,drop),seam(P,J))])
far=np.hypot(np.maximum(np.abs(P[:,0])-.024,0),P[:,1]+.0625);k=np.clip((.030-far)/.018,0,1);k=(k*k*(3-2*k))[:,None,None]
val=calm+k*(val-calm);val[:,:,names.index('lips_closed')]=calm[:,:,names.index('lips_closed')]
out={k:val[:,:,i][weld] for i,k in enumerate(names)}
np.savez(WORK/'carried.npz',**out);print(len(out),'movements in',WORK/'carried.npz')
