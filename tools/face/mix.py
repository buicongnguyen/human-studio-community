# Human Studio Community - (c) 2026 Bui Cong Nguyen - SolluxLabs.com
# SPDX-License-Identifier: MPL-2.0
"""Step 4 of the natural face, see carry.py: mixes the movements of GNM into the channels of the Studio. Change the mixtures here.

    python tools/face/mix.py <work folder>      writes web/gnm.face and test/data/happy.json

The movements are from GNM Head v4, Copyright 2026 Google LLC, Apache License 2.0, https://github.com/google/GNM, changed.

web/gnm.face is packed with gzip. First one line of JSON: the notice, `step` in metres, how many `points` a head has and how many a
`light` one, and the `shapes` with their names and how many points move. Then whole numbers of 16 bits, first the lower byte of all,
then the upper byte of all. Each number is the difference to the one before it, and minus numbers are the odd ones (-1 is 1, 1 is 2).
  the light head: which point of a full head each of its points is
  each shape:     its points, then how far they go in steps, all x, all y, all z
"""
import sys,json,gzip,base64,numpy as np
from pathlib import Path
if len(sys.argv)<2:sys.exit('Name the work folder.')
WORK,HERE=Path(sys.argv[1]),Path(__file__).resolve().parents[2]
LEAST,STEP=2e-5,2e-5 # metres: what moves less is left out; the size of one step in the file
z=np.load(WORK/'carried.npz');R={}
two=lambda n,w:{f'{n}_l':w,f'{n}_r':w}
# --- The channels that every character of the Studio has
for s,c in(('Left','l'),('Right','r')):
    # Google's "happy" is as much dimple as corner pull. The rest of the dimple comes with the size of the smile, see alive() in src/live-face.js.
    R['mouthSmile'+s]={} # see smile()
    # "squint" of GNM closes the upper lid as well, by 3 mm. The lid tightener alone hardly moves it.
    R['eyeSquint'+s]={f'lid_tightener_{c}':.5,f'eyes_closed_{c}':.3,f'cheek_raiser_{c}':.25}
    R['eyeWide'+s]={f'upper_lid_raiser_{c}':.95}
    R['browDown'+s]={f'brow_lowerer_{c}':.85}
    R['browOuterUp'+s]={f'outer_brow_raiser_{c}':1}
    R['mouthFrown'+s]={f'lip_corner_depressor_{c}':1.1}
    R['mouthStretch'+s]={f'lip_stretcher_{c}':.85}
    R['noseSneer'+s]={f'nose_wrinkler_{c}':.6}
R['browInnerUp']=two('inner_brow_raiser',.9)
R['jawOpen']={'jaw_drop':.85}
R['mouthPucker']=two('lip_pucker',.95)
R['mouthFunnel']={} # see round_()
R['mouthPress']=two('lip_pressor',1.4)
R['mouthOpenLips']={**two('upper_lip_raiser',.21),**two('lower_lip_depressor',.38)} # as in "happy", with a little more of the lower lip
R['mouthUpperUp']=two('upper_lip_raiser',.65)
R['mouthLowerDown']=two('lower_lip_depressor',.9)
R['mouthRaise']={}  # see bite()
# --- New ones, with the usual names of the 52 ARKit shapes, which other programs know. Each one takes about 140 KB of graphics memory and
# is written into saved files, so there are only those that the Studio uses: no puffed cheeks, no jaw or mouth that goes to a side.
for s,c,out,into in(('Left','l','left','right'),('Right','r','right','left')):
    R['mouthDimple'+s]={f'dimpler_{c}':1}
    R['eyeLookUp'+s]={f'eyes_look_up_{c}':1}
    R['eyeLookDown'+s]={f'eyes_look_down_{c}':1}
    R['eyeLookOut'+s]={f'eyes_look_{out}_{c}':1}
    R['eyeLookIn'+s]={f'eyes_look_{into}_{c}':1}
R['mouthRollUpper']={'lip_suck_lt':1,'lip_suck_rt':1}
R['mouthClose']={'lips_toward':.85} # only for an open jaw: as much of it as of jawOpen brings the lips together
R['mouthTight']=two('lip_tightener',1)
R['mouthShrugLower']={'chin_raiser_b':1,'chin_raiser_t':1}
# --- Where a point lies on the head of F01, in mm from the middle between the eyes. The mesh is the same for all eight adults.
h=json.load(open(WORK/'f01.json'));at=np.array(h['p']).reshape(-1,3);e=h['left'];P=(at-[0,e[1],e[2]])*1000;X,Y,Z=P.T;AX=np.abs(X)
old=np.array(h['jaw']).reshape(-1,3)[:,1]<-6e-3;uv=np.array(h['uv']).reshape(-1,2)
def ramp(v,a,b):t=np.clip((v-a)/(b-a),0,1);return t*t*(3-2*t)
LOW=ramp(-z['jaw_drop'][:,1],.004,.010) # 1 on the lower lip and the chin, 0 above; soft at the corners of the mouth
def smile(C):
    # The full smile IS the whole expression "happy". alive() in src/live-face.js adds the lips that part, the dimples and the lids at their own time
    # (WITH_SMILE, the same numbers stand there: change both together); the corners bring all the rest. A corner puller by itself drew the chin and the lower lip up by 4 mm.
    d=z['whole_happy']-sum(w*C[n] for n,w in WITH_SMILE.items());left=ramp(X,-12,12)[:,None];return d*left,d*(1-left)
WITH_SMILE={'mouthOpenLips':1,'mouthUpperUp':.2,'jawOpen':.06,'mouthDimpleLeft':.3,'mouthDimpleRight':.3,'eyeSquintLeft':.5,'eyeSquintRight':.5}
def round_():
    # The whole expression "funneler" without its jaw: the upper lip makes an arc. Beside the middle the edge of the lower lip goes as low
    # as in the middle, or an O is a V. Below that edge the lip is fuller than in GNM, so there it goes less far down, or it hangs like a spout.
    d=(z['whole_funneler']-.2*z['jaw_drop'])*ramp(-Y,15,35)[:,None];e=ramp(Y,-71,-65);k=LOW*(np.interp(AX,[0,5.5,10.4,14,18,24],[-.12,.35,.8,.5,.1,0])*e+np.interp(AX,[0,5,12,24],[-.3,-.25,0,0])*(1-e));d[:,1]*=np.where(d[:,1]<0,1+k,1);return d
def bite():
    # For f and v the lower lip goes back under the upper teeth, as far as "lip_suck" goes, but it is not rolled in: its red part stays, and the chin too.
    s=z['lip_suck_lb']+z['lip_suck_rb'];d=np.zeros_like(P);d[:,0]=.7*s[:,0];d[:,1]=1.2e-3*ramp(Y,-82,-70)*(1-ramp(AX,12,26));d[:,2]=.7*s[:,2]*(.45+.55*ramp(Y,-80,-70));return d*LOW[:,None]
def seal():
    # One of our own. The lips of our heads are up to a millimetre open at rest. This brings each edge 1 mm towards the other; live-face.js makes it as large as each head needs.
    d=np.zeros_like(P);line=-62.5;d[:,1]=np.where(old,1,-1)*1e-3*np.exp(-((Y-line)/4.5)**2)*(1-ramp(AX,21,25.5))*(Z>4)*(Y>-80)*(Y<-46);return d
def wink(c,side):
    # The whole wink, with more of "eyes closed": in the wink of GNM the lids do not quite meet on our eyes. live-face.js lays it on the eyeball and
    # takes our own blink out of it, which goes along at the same strength. So other programs still know the closed eye by its usual name.
    return z['whole_wink_'+side]+.6*z['eyes_closed_'+c]
def around(C):
    # How the skin around the eye goes along when GNM closes its lids, without the lids: ours fit our own eyeballs. And the lower lid of eyes that look
    # down: GNM leaves it high, on our eyes it would hide half of the pupil. It goes down by a part of what lid_tightener lifts it.
    for side,c,k in(('Left','l','left'),('Right','r','right')):
        q=(at-np.array(h[k]))*1000;front=q[:,2]>0;u=np.clip((np.hypot(q[:,0]/20,q[:,1]/13)-.8)/.25,0,1) # an oval around the lids, in mm
        C['aroundBlink'+side]=z[f'eyes_closed_{c}']*(.7*u*u*(3-2*u)*front)[:,None]
        C['lowerLid'+side]=z[f'lid_tightener_{c}']*[-.08,-.4,-.4]*(np.clip((-q[:,1]-1.5)/2,0,1)*np.clip((15-np.abs(q[:,0]))/6,0,1)*front)[:,None]
def channels():
    C={k:sum(z[n]*w for n,w in r.items()) for k,r in R.items()}
    C['mouthSmileLeft'],C['mouthSmileRight']=smile(C)
    C['mouthFunnel']=round_();C['mouthRaise']=bite();C['mouthSeal']=seal()
    C['faceWinkLeft']=wink('l','left');return C # one wink is enough for the Studio
def pack(shapes):
    numbers,names=[np.diff(h['light'],prepend=0)],[]
    for name,d in shapes.items():
        i=np.where(np.linalg.norm(d,axis=1)>LEAST)[0];q=np.round(d[i]/STEP).astype(int);names.append([name,len(i)])
        print(f'{name:18}{len(i):5} points, up to {np.linalg.norm(d,axis=1).max()*1000:4.1f} mm, wrong by up to {np.linalg.norm(q*STEP-d[i],axis=1).max()*1000:.3f}')
        numbers+=[np.diff(i,prepend=0),*np.diff(q,axis=0,prepend=0).T]
    n=np.concatenate(numbers);n=np.where(n<0,-2*n-1,2*n);assert n.max()<65536
    about='Movements of the face from GNM Head v4, Copyright 2026 Google LLC, Apache License 2.0 (https://github.com/google/GNM, GNM-LICENSE.txt), changed: carried over to the heads of Human Studio Community and mixed. Made by tools/face.'
    head=json.dumps({'about':about,'step':STEP,'points':len(P),'light':len(h['light']),'shapes':names},separators=(',',':'))
    return gzip.compress(head.encode()+b'\n'+(n&255).astype('u1').tobytes()+(n>>8).astype('u1').tobytes(),9,mtime=0)
if __name__=='__main__':
    shapes=channels();shapes['lipsClosed']=z['lips_closed'] # the lips of GNM meet at rest, ours do not
    around(shapes);data=pack(shapes);(HERE/'web/gnm.face').write_bytes(data);print(len(shapes),'shapes',len(data),'bytes')
    # For the test of the smile: the whole expression "happy" on the visible points of the head, each place once and without the lining of the mouth.
    p=at-[0,e[1],e[2]];one=np.zeros(len(p),bool);one[np.unique(np.round(p*2e4).astype(int),axis=0,return_index=True)[1]]=True
    i=np.where(one&(p[:,2]>-.03)&(p[:,1]>-.115)&(p[:,1]<.06)&~((uv[:,0]>.755)&(uv[:,0]<.925)&(uv[:,1]>.855)))[0]
    text=json.dumps({'about':'The whole expression "happy" of GNM (Copyright 2026 Google LLC, Apache License 2.0, https://github.com/google/GNM), carried over to the visible points of our head: which points, then x y z in 0.002 mm.',
     'at':base64.b64encode(i.astype('<u2').tobytes()).decode(),'way':base64.b64encode(np.round(z['whole_happy'][i]/2e-6).astype('<i2').tobytes()).decode()},indent=1)
    (HERE/'test/data').mkdir(exist_ok=True);(HERE/'test/data/happy.json').write_text(text+'\n',encoding='utf8',newline='\n')
