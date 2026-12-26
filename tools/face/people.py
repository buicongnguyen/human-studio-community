# Human Studio Community - (c) 2026 Bui Cong Nguyen - SolluxLabs.com
# SPDX-License-Identifier: MPL-2.0
"""How src/fit/people.js is made: what faces of people have in common and how they differ, for a fit to one photo.

It comes from GNM Head v4 (Generative aNthropometric Model), Copyright 2026 Google LLC, Apache License 2.0, https://github.com/google/GNM.
The licence text is web/GNM-LICENSE.txt. No skin, no points and no face of GNM are kept: 500 faces are drawn from the model, laid over the
head of A06, and only their mean and the 40 main ways in which they differ go on, as movements of a coarse lattice. So the file is a changed work.

Everybody can make it again. Needed: Node, Python with numpy and scipy, and in one work folder
    gnm_openxr_head.npz, gnm_head.npz    of head v4, https://huggingface.co/google/gnm-v4
Then
    node tools/face/people.mjs heads <work folder>      the heads of the Studio
    python tools/face/people.py <work folder>           this file: people.f32, the mean and the ways on our 4420 points, in millimetres
    node tools/face/people.mjs lattice <work folder>    src/fit/people.js
"""
import json,sys,numpy as np
from pathlib import Path
from scipy.interpolate import RBFInterpolator
from scipy.spatial import cKDTree
from scipy.sparse import coo_matrix,diags
from scipy.sparse.linalg import splu
if len(sys.argv)<2:sys.exit('Name the work folder.')
WORK=Path(sys.argv[1]);mm=.001
def normals(v,t):
    f=np.cross(v[t[:,1]]-v[t[:,0]],v[t[:,2]]-v[t[:,0]]);o=np.zeros_like(v)
    for k in range(3):np.add.at(o,t[:,k],f)
    return o/np.maximum(np.linalg.norm(o,axis=1,keepdims=True),1e-12)
def areas(v,t):
    f=np.linalg.norm(np.cross(v[t[:,1]]-v[t[:,0]],v[t[:,2]]-v[t[:,0]]),axis=1)/6;o=np.zeros(len(v))
    for k in range(3):np.add.at(o,t[:,k],f)
    return o
# 1. The head of GNM is laid over ours, both with the middle between the eyes at the origin.
x=np.load(WORK/'gnm_openxr_head.npz');vg=dict(zip([str(a) for a in x['vertex_group_names']],x['vertex_groups']));tr=x['triangles'];n=x['template_vertex_positions'].astype(float)
e=n[vg['left_eye']>.5];c=(e.max(0)+e.min(0))/2;n=n-np.array([0,c[1],c[2]]);ways=np.load(WORK/'gnm_head.npz')['vertex_identity_basis'][:170].astype(float)
drop=x['expression_basis'][[str(a) for a in x['expression_names']].index('jaw_drop')].astype(float)
heads=json.load(open(WORK/'heads.json'));h=heads['f01'];p=np.array(h['p']).reshape(-1,3)-np.array([0,h['left'][1],h['left'][2]]);ix=np.array(h['ix']).reshape(-1,3);jaw=np.array(h['jaw']).reshape(-1,3);uv=np.array(h['uv']).reshape(-1,2)
# One point for all copies of a place that also move alike.
key=np.round(np.concatenate([p*2e4,jaw*2e3],1)).astype(int);_,first,weld=np.unique(key,axis=0,return_index=True,return_inverse=True);weld=weld.ravel()
P=p[first];J=jaw[first];T=weld[ix];T=T[(T[:,0]!=T[:,1])&(T[:,1]!=T[:,2])&(T[:,0]!=T[:,2])]
ids=np.where(vg['skin_exterior']>.5)[0];tri=tr[(vg['skin_exterior']>.5)[tr].all(1)]
def seam(v,j):
    "The line between the lips: places that lie together and part when the jaw opens."
    mouth=(v[:,2]>.005)&(np.abs(v[:,0])<.04)&(v[:,1]<-.05);U=np.where((np.abs(j[:,1])<4e-3)&mouth&(v[:,1]>-.08))[0];L=np.where((j[:,1]<-6e-3)&mouth&(v[:,1]>-.085))[0]
    d,k=cKDTree(v[U]).query(v[L]);ok=d<.0016;return (v[U][k[ok]]+v[L][ok])/2
A,B=[q[q[:,0].argmax()] for q in(seam(n,drop),seam(P,J))]
# Places that belong together: forehead, nose, lips and chin on the middle line, corners of the mouth, eyes.
S=np.array([(0,2,24),(0,-35,47),(0,-47,34.5),(0,-64,35),(0,-70,30),(0,-77,34),(0,-87,29),(0,-99,29),(0,-118,11),(30.8,0,0),(-30.8,0,0)])*mm
D=np.array([(0,4,31),(0,-28.5,49),(0,-45,35.5),(0,-55,37),(0,-62.5,30),(0,-69,31),(0,-79.5,22.8),(0,-89,24),(0,-103,11),(29.6,0,0),(-29.6,0,0)])*mm
flip=np.array([-1,1,1]);S=np.vstack([S[:9],A,A*flip,S[9:]]);D=np.vstack([D[:9],B,B*flip,D[9:]])
rough=RBFInterpolator(S,D,kernel='linear',degree=1);W=rough(n[ids]);S1=rough(S)
loc=-np.ones(len(n),int);loc[ids]=np.arange(len(ids));lt=loc[tri]
Np=normals(P,T);front=(P[:,2]>-.05)&(P[:,1]>-.115)&(P[:,1]<.075);near=np.abs(P[:,1]+.0625)<.016
# Upper and lower lip stay apart, or points jump between them.
low_g=drop[ids][:,1]<-8e-3;low_p=J[:,1]<-6e-3;side=[np.where(front&np.where(near,low_p==bool(k),True))[0] for k in(0,1)];tree=[cKDTree(P[i]) for i in side]
fg=(n[ids][:,2]>-.045)&(n[ids][:,1]>-.12)&(n[ids][:,1]<.07)
# Closer and closer: each place of GNM to the plane of the nearest place that looks the same way, spread smoothly.
for r in range(10):
    Ng=normals(W,lt);hit=[];to=[]
    for k in(0,1):
        q0=np.where(fg&(low_g==bool(k)))[0];d,q=tree[k].query(W[q0],k=6);d=np.where((Np[side[k][q]]*Ng[q0][:,None]).sum(2)>.6,d,9)
        g=d.min(1)<(.008 if r<4 else .004);best=side[k][q[np.arange(len(q0)),d.argmin(1)]];no=Np[best];hit.append(q0[g]);to.append((W[q0]+no*((P[best]-W[q0])*no).sum(1,keepdims=True))[g])
    hit=np.concatenate(hit);to=np.concatenate(to);pick=np.random.default_rng(r).permutation(len(hit))[:1500]
    X=np.vstack([W[hit[pick]],S1]);Y=np.vstack([to[pick],D]);W=W+RBFInterpolator(X,Y-X,kernel='thin_plate_spline',smoothing=1e-6 if r>5 else 1e-5,neighbors=60)(W)
print('distance after lining up, mm',round(float(np.linalg.norm(to-W[hit],axis=1).mean()*1000),3))
# 2. Where our points are on the mean head of GNM, and how far they go in each of its ways.
Ng=normals(W,lt);fields=np.concatenate([n[ids][:,:,None],np.moveaxis(ways[:,ids],0,2)],2);val=np.zeros((len(P),3,171));fix=~front;seen=np.zeros(len(P),bool)
for k in(0,1):
    q0=np.where(low_g==bool(k))[0];m=np.where(low_p==bool(k))[0];d,q=cKDTree(W[q0]).query(P[m],k=8)
    w=np.where((Ng[q0[q]]*Np[m][:,None]).sum(2)>.3,1/np.maximum(d,2e-4)**2,0);good=(d[:,0]<.0045)&(w.sum(1)>0);w/=np.maximum(w.sum(1,keepdims=True),1e-12)
    val[m]=np.einsum('ij,ijkl->ikl',w,fields[q0[q]]);seen[m[good]]=True
fix|=seen;seen&=front;val[~front]=0
E=np.vstack([T[:,[0,1]],T[:,[1,2]],T[:,[2,0]]]);G=coo_matrix((np.ones(len(E)),(E[:,0],E[:,1])),(len(P),)*2).tocsr();G=((G+G.T)>0).astype(float);deg=np.asarray(G.sum(1)).ravel()
free=np.where(~fix)[0];lu=splu(((diags(deg)-G).tocsr()[free][:,free]+1e-6*diags(np.ones(len(free)))).tocsc());R=val.reshape(len(P),-1);R[free]=lu.solve(np.asarray(G[free][:,np.where(fix)[0]]@R[fix]))
R=R.reshape(len(P),3,-1)[weld]*1000;seen=seen[weld];mean,ways=R[:,:,0],np.moveaxis(R[:,:,1:],2,0)
# 3. 500 people on the points of A06's face, as large as A06 and with the same place between the eyes.
h=heads['c06'];eyes=np.array(h['eyes'])*1000;q=(np.array(h['p']).reshape(-1,3)*1000-[0,eyes[0,1],eyes[0,2]]);scale=59.2/abs(eyes[0,0]-eyes[1,0]);q=q*scale
same=np.unique(np.round(q*20).astype(int),axis=0,return_index=True,return_inverse=True);one=np.zeros(len(q),bool);one[same[1]]=True;key=same[2].ravel()
N=normals(np.array([q[i] for i in same[1]]),key[ix])[key];inside=(uv[:,0]>.755)&(uv[:,0]<.925)&(uv[:,1]>.855)
F=np.where(seen&one&~inside&(q[:,1]<100)&(q[:,1]>-112)&(q[:,2]>-60)&(np.abs(q[:,0])<80)&(N[:,2]>-.6))[0];w=areas(q,ix)[F];w/=w.sum()
lids=[np.where((np.abs(q[:,1])<9)&(np.abs(s*q[:,0]-29.6)<14)&seen&one&~inside&(q[:,2]>-30))[0] for s in(1,-1)]
def home(P):a,b=[P[i].mean(0) for i in lids];a0,b0=[q[i].mean(0) for i in lids];return (P-(a+b)/2)*np.linalg.norm(a0-b0)/np.linalg.norm(a-b)+(a0+b0)/2
# The camera finds how a head is held. Only what is left after the best turn about the eyes is shape.
def held(x):U,_,V=np.linalg.svd((q[F]*w[:,None]).T@x);return x@(U@np.diag([1,1,np.sign(np.linalg.det(U@V))])@V).T
P=np.stack([held(home(np.tensordot(c,ways,1)+mean)[F]) for c in np.random.default_rng(21).normal(size=(500,170))])-q[F]
# Both sides of people are alike on the whole: every person once more, mirrored.
twin=cKDTree(q[F]).query(q[F]*flip)[1];P=np.r_[P,P[:,twin]*flip];mu=P.mean(0);s=np.repeat(np.sqrt(w),3);X=(P-mu).reshape(len(P),-1)*s
_,size,vt=np.linalg.svd(X/np.sqrt(len(P)),full_matrices=False);M=40;print(len(F),'points; the ways hold',round(float((size[:M]**2).sum()/(size**2).sum()),3),'of all differences')
V=(size[:M,None]*vt[:M]/s).reshape(M,-1,3);V*=np.sign(V[:,np.argmax(q[F][:,2]),2]+1e-9)[:,None,None]
np.concatenate([a.astype('<f4').ravel() for a in(q[F]/scale+[0,0,eyes[0,2]],w,mu/scale,V/scale)]).tofile(WORK/'people.f32')
