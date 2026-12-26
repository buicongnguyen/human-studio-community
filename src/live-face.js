/* Human Studio Community · © 2026 Bui Cong Nguyen · SolluxLabs.com
 * SPDX-License-Identifier: MPL-2.0 */
// A face that smiles and talks like people do. The movements come from GNM Head v4 (see gnm.js), which was learned from scans of
// real people: in a smile the cheeks rise, the upper lip lifts and the fold beside the nose deepens; the lower lid closes the eye,
// not the upper one; the jaw, round lips, brows and nose move as in GNM too. The lids of a blink stay our own, they fit our
// eyeballs. At rest the lips meet and the eyes look straight ahead, as in GNM. A part of natural.js, so only for grown-ups.
import * as T from 'three';
import {CREDIT} from './gnm.js';
import {liveEyes,lidsFit,lidsFor,eyeball,seedOf,WAYS} from './live-eyes.js';
import {liveMouth} from './live-mouth.js';
import {gnmTeeth,remember} from './gnm-teeth.js';
import {SAID,WIDE,living} from './mouth.js';
import {hold,bar,astonished,feel,FEELINGS} from './feelings.js';
import {TONGUE,STICK,PLACE,corners,spoken,visemes,lies,rounded,BEHIND} from './live-speech.js';
import {APART} from './face-shape.js';
import {depthsOf,turnedOut,keptOut} from './mouth-lining.js';
const {smoothstep:ramp,clamp}=T.MathUtils,SIDES=['Left','Right'];

/** Hairs of the brows go with the skin they stand on: the mean of the three nearest points of the head. `far` says how near the nearest is. */
export function follow(position,head){
 const n=position.length/3,m=head.length,at=new Uint16Array(3*n),part=new Float32Array(3*n),far=new Float32Array(n);
 for(let i=0;i<n;i++){
  const x=position[3*i],y=position[3*i+1],z=position[3*i+2];let a=9,b=9,c=9,A=0,B=0,C=0;
  for(let j=0;j<m;j+=3){const d=(head[j]-x)**2+(head[j+1]-y)**2+(head[j+2]-z)**2;if(d>=c)continue;if(d<a){c=b;C=B;b=a;B=A;a=d;A=j}else if(d<b){c=b;C=B;b=d;B=j}else{c=d;C=j}}
  const w=[a,b,c].map(d=>1/(Math.sqrt(d)+2e-4)),sum=w[0]+w[1]+w[2];[A,B,C].forEach((j,k)=>{at[3*i+k]=j;part[3*i+k]=w[k]/sum});far[i]=Math.sqrt(a);
 }
 return Object.assign(shape=>{const out=new Float32Array(3*n);for(let i=0;i<n;i++)for(let k=0;k<3;k++)for(let c=0;c<3;c++)out[3*i+c]+=part[3*i+k]*shape[at[3*i+k]+c];return out},{far});
}
/** Lashes stand on the edge of the lid, and the skin behind their tips hardly moves. So each place of a hair goes where its root goes, and it
 *  turns as in the blink of the Studio, as far as the lid closes. `skin` and `own` are that blink of both eyes, of the head and of the lashes. */
export function lashes(position,index,head,skin,own){
 const n=position.length/3,strip=Uint16Array.from({length:n},(_,i)=>i),go=follow(position,head),shut=go(skin),roots=[];
 for(let more=true;more;){more=false;for(let t=0;t<index.length;t+=3){const three=[index[t],index[t+1],index[t+2]],least=Math.min(...three.map(i=>strip[i]));for(const i of three)if(strip[i]!==least){strip[i]=least;more=true}}}
 // A root lies on the skin and goes along with it in a blink. Several near ones count, so that a strip of hairs stays smooth.
 const good=Float64Array.from({length:n},(_,i)=>Math.exp(-((go.far[i]/.001)**2)-((shut[3*i+1]-own[3*i+1])/.001)**2)+1e-30);
 for(let i=0;i<n;i++){const all=[];let most=0;for(let j=0;j<n;j++)if(strip[j]===strip[i]){const w=good[j]/((position[3*i]-position[3*j])**2+(position[3*i+1]-position[3*j+1])**2+(position[3*i+2]-position[3*j+2])**2+2.5e-7)**2;most=Math.max(most,w);all.push([3*j,w])}
  const few=all.filter(([,w])=>w>.01*most),sum=few.reduce((s,[,w])=>s+w,0);roots.push(few.map(([j,w])=>[j,w/sum]))}
 const base=shape=>{const at=go(shape),out=new Float32Array(3*n);roots.forEach((few,i)=>{for(const [j,w] of few)for(let c=0;c<3;c++)out[3*i+c]+=w*at[j+c]});return out};
 const lid=base(skin),turn=own.map((v,k)=>v-lid[k]);
 return {base,go:shape=>{const out=base(shape);for(let i=0;i<out.length;i+=3){const all=lid[i+1],k=ramp(-all,.001,.003)*(all?clamp(out[i+1]/all,-.35,1):0);for(let c=0;c<3;c++)out[i+c]+=k*turn[i+c]}return out}};
}
/** How the direction of the skin changes with a shape. Points that lie at one place and look one way stay together. */
export function turned(position,normal,index){
 const n=position.length/3,ids=new Map(),own=new Uint16Array(n),corner=new Uint16Array(index.length);
 for(let i=0;i<n;i++){const k=[0,1,2].map(c=>Math.round(position[3*i+c]*5e4)+','+Math.round(normal[3*i+c]*8)).join();own[i]=ids.get(k)??(ids.set(k,ids.size),ids.size-1)}
 for(let i=0;i<index.length;i++)corner[i]=3*own[index[i]];
 const p=new Float32Array(position.length),look=(shape,sum)=>{
  if(shape)for(let i=0;i<p.length;i++)p[i]=position[i]+shape[i];else p.set(position);
  for(let t=0;t<index.length;t+=3){const a=3*index[t],b=3*index[t+1],c=3*index[t+2],x=p[b]-p[a],y=p[b+1]-p[a+1],z=p[b+2]-p[a+2],u=p[c]-p[a],v=p[c+1]-p[a+1],w=p[c+2]-p[a+2],nx=y*w-z*v,ny=z*u-x*w,nz=x*v-y*u;for(let q=t;q<t+3;q++){const k=corner[q];sum[k]+=nx;sum[k+1]+=ny;sum[k+2]+=nz}}
  for(let k=0;k<sum.length;k+=3){const l=Math.hypot(sum[k],sum[k+1],sum[k+2])||1;sum[k]/=l;sum[k+1]/=l;sum[k+2]/=l}return sum};
 const rest=look(null,new Float32Array(3*ids.size)),now=new Float32Array(rest.length);
 return shape=>{look(shape,now.fill(0));const out=new Float32Array(3*n);for(let i=0;i<n;i++)for(let c=0;c<3;c++)out[3*i+c]=now[3*own[i]+c]-rest[3*own[i]+c];return out};
}
/** The lips of these heads are up to a millimetre open at rest, each one in its own way. `unit` brings both edges 1 mm towards the
 *  other; here it gets as large as this head needs from the middle to the corners, and a little more so that the edges overlap. */
export function sealed(unit,position,size=1){
 const need=[],out=new Float32Array(unit.length);
 for(let x=0;x<=26;x+=2){let up=9,low=-9;
  for(let i=0;i<unit.length;i+=3){const u=unit[i+1];if(Math.abs(u)<2e-4||Math.abs(Math.abs(position[i])/size-x*.001)>.0022)continue;if(u<0)up=Math.min(up,position[i+1]);else low=Math.max(low,position[i+1])}
  need.push(up>8||low<-8?need.at(-1)??1:500*clamp(up-low,-5e-4,.003)+.2+.5*ramp(x,13,21))}
 for(let i=0;i<unit.length;i+=3)if(unit[i+1]){const x=Math.min(12.99,Math.abs(position[i])*500/size),k=Math.floor(x);out[i+1]=unit[i+1]*(need[k]+(x-k)*(need[k+1]-need[k]))}
 return out;
}
// The edge of the upper and of the lower lip in the middle. The heads of all adults have the same points.
export const EDGES=[[403,399,398,514,515,512,513,521],[694,701,706,715,718,728,731]];
/** How much of the movement that closes the lips a head needs at rest: some are a millimetre open, some two. */
export function closing(position,size=1,edges=EDGES){
 const [up,low]=edges.map((list,k)=>(k?Math.max:Math.min)(...list.map(i=>position[3*i+1])));return clamp(1300*(up-low)/size-.3,.75,1.5);
}
/** Where the pupils are in the picture of the eyes, and between which points of the eyeballs that is: the left one first. */
const PUPILS=[[.7058,.2954],[.2927,.7010]];
export function pupils(position,uv,index){
 const out=[];
 for(const [u,v] of PUPILS)for(let t=0;t<index.length;t+=3){
  const i=[index[t],index[t+1],index[t+2]],[a,b,c]=i.map(k=>[uv.getX(k),uv.getY(k)]),D=(b[0]-a[0])*(c[1]-a[1])-(c[0]-a[0])*(b[1]-a[1]);if(Math.abs(D)<1e-12)continue;
  const p=((u-a[0])*(c[1]-a[1])-(c[0]-a[0])*(v-a[1]))/D,q=((b[0]-a[0])*(v-a[1])-(u-a[0])*(b[1]-a[1]))/D;if(p<0||q<0||p+q>1)continue;
  out[position[3*i[0]]>0?0:1]=now=>[0,1,2].map(k=>(1-p-q)*now[3*i[0]+k]+p*now[3*i[1]+k]+q*now[3*i[2]+k]);break;
 }
 return out;
}
/** Which way an eye looks in its calm face, and how far it must turn to look straight ahead: [down, to the left] in degrees. Two
 *  of the men looked seven degrees past the viewer on both sides. The eyes of people who look at somebody are nearly parallel. */
export function straight(pupil,middle,side){
 const [x,y,z]=pupil.map((v,k)=>v-middle[k]),deg=180/Math.PI,left=Math.atan2(x,z)*deg,down=-Math.atan2(y,Math.hypot(x,z))*deg;
 return [clamp(down,0,2)-down,-side*clamp(-side*left,.3,1.5)-left];
}
/** How large a smile gets that is asked for: a small one larger, or it looks tense. A full smile of living() asks for .78; somebody
 *  who wants a stronger one gets a tenth more of the whole. */
export const grown=m=>1-(1-Math.min(1,m/.78))**1.8+.5*Math.max(0,m-.78);
/** What else a face does. `w` are the weights by name, `out` gets the changed ones and `extra` what comes on top. `told`: how much
 *  of the smile only belongs to a sound. */
export function alive(w,out={},extra={},told=0){
 const v=n=>w[n]||0,open=v('jawOpen'),round=rounded(v('mouthPucker'),v('mouthFunnel')),shut=ramp(v('mouthPress'),0,.3),sad=(v('mouthFrownLeft')+v('mouthFrownRight'))/2,full=m=>grown(m)*(1-.45*round);let smile=0,glad=0,wish=0;
 // The full smile is "happy" of GNM as it is, and a smaller one is a smaller "happy", as in people. The channel mouthSmile has what is
 // left of it without the numbers here: dimples .3, lids .5, lips 1, upper lip .2, jaw .06 (WITH_SMILE in tools/face/mix.py).
 for(const s of SIDES){
  const m=v('mouthSmile'+s),own=full(m);out['mouthSmile'+s]=own;smile+=own/2;glad+=full(Math.max(0,m-told))/2;wish+=Math.max(0,m-told)/2;
  // A real smile is in the eyes as well. A lid that closes needs its room.
  extra['mouthDimple'+s]=.3*own;out['eyeSquint'+s]=Math.max(v('eyeSquint'+s),.5*own)*(1-v('eyeBlink'+s));
 }
 // Up to a third the lips stay closed, which looks friendly and leaves them to speech. Then they part and show the upper teeth, but never
 // while they close for m, b and p or the lower lip goes to the teeth for f. The chin goes down with the smile from the start.
 const bite=ramp(v('mouthRaise'),.1,.5),free=glad*(1-round)*(1-shut)*(1-bite),apart=ramp(wish,.23,.47),part=free*apart;out.mouthOpenLips=Math.min(1,v('mouthOpenLips')+part);out.mouthUpperUp=Math.min(Math.max(1,v('mouthUpperUp')),v('mouthUpperUp')+.2*part);
 // In a small smile, in sorrow and for m, b and p the lips meet.
 const meet=(1-apart)*(1-ramp(open+v('mouthOpenLips')+v('mouthUpperUp')+v('mouthLowerDown'),0,.15))*(1-round)*(1-ramp(v('mouthRaise'),.1,.35));extra.mouthSeal=Math.max(ramp(Math.max(smile,sad),.03,.2)*meet,shut);
 out.jawOpen=open*(1-.12*smile)+.06*free*(1-open);extra.mouthClose=.06*free*meet;
 // A smile draws the lower lip back and makes it thinner already, so f, v, m, b and p need less of it.
 out.mouthPress=v('mouthPress')*(1-.5*ramp(smile,.1,.8));out.mouthRaise=v('mouthRaise')*(1-.7*ramp(smile,.1,.7)*(1-part));
 return out;
}
/** How many movements each part has when the file is there. Every other number needs a new program on the graphics card, and the page
 *  stood still for half a second while they were made. So the places are there from the start, empty and without a name. */
export const ROOM={head:47,teeth:31,tongue:33,brows:39,lashes:41};
const empty=new WeakSet(),vacant=list=>list.findIndex(a=>empty.has(a));
export function room({model}){
 remember(model.getObjectByName('mesh_head'));
 for(const o of model.children){
  const {position,normal}=o.morphTargetDictionary&&o.geometry.morphAttributes||{},most=ROOM[o.name.match(/^mesh_([a-z]+)/)?.[1]];if(!position||!most)continue;
  const none=new T.BufferAttribute(new Float32Array(3*o.geometry.attributes.position.count),3);empty.add(none);
  while(position.length<most){position.push(none);normal?.push(none);o.morphTargetInfluences.push(0)}
 }
}
/** A file has no empty movements. */
export function trim({model}){
 for(const o of model.children){const {position,normal}=o.morphTargetDictionary&&o.geometry.morphAttributes||{},n=position?vacant(position):-1;if(n>=0)position.length=o.morphTargetInfluences.length=n;if(n>=0&&normal)normal.length=n}
}
/** The mouths and the feelings of a saved VRM figure, as they are here. `all` is the list of its expressions. */
export function faces(file,all){
 if(!visemes(file,all))return;
 for(const [key,parts] of Object.entries({happy:FEELINGS.smile,relaxed:{mouthSmileLeft:.27,mouthSmileRight:.27},sad:FEELINGS.sad,angry:FEELINGS.anger,surprised:FEELINGS.surprise})){
  const w=feel(living({}),parts,1),out={},extra={},binds=[];alive(w,out,extra);for(const n in extra)out[n]=Math.min(1,(out[n]??w[n]??0)+extra[n]);const now={...w,...out};
  file.nodes.forEach((n,node)=>file.meshes[n.mesh]?.extras?.targetNames?.forEach((slot,index)=>{const names=file.meshes[n.mesh].extras.targetNames,weight=Math.min(1,slot==='jawOpen'&&names.includes(TONGUE[0])?lies(now):now[slot]||0);if(weight>1e-3)binds.push({node,index,weight})}));
  if(binds.length)all[key]={morphTargetBinds:binds};
 }
}
/** `data` comes from gnm.js, `shape` holds the sliders of the body. */
export function liveFace(actor,{src,data,shape:profile={}}){
 const {model}=actor,head=model.getObjectByName('mesh_head'),slots=head?.morphTargetDictionary,shapes=head?.geometry.morphAttributes.position,g=head?.geometry,count=g?.attributes.position.count;
 if(!data||!shapes||!head.visible||slots.mouthSmileLeft==null||count!==data.points&&count!==data.light)return null;
 // The middle of each eye, around which it turns. A taller person has larger bones but the same movements of the face.
 const {bones,boneInverses}=head.skeleton,ids=SIDES.map(s=>bones.findIndex(b=>b.name===s+'Eye')),middles=()=>ids.map(i=>new T.Vector3().setFromMatrixPosition(new T.Matrix4().copy(boneInverses[i]).invert()).toArray());
 // The slider for the distance of the eyes moves them, but the face around them keeps its size.
 const eyes=middles(),size=(Math.hypot(...eyes[0].map((v,k)=>v-eyes[1][k]))/(1+(profile.height||0)*.00075)-2*APART*(actor.portrait?.form?.eyeSpace||0))/.0592,movement=n=>data.shape(n,count,size);
 // The mouth of fine-mouth.js was for the time before.
 actor.natural?.part('mouth')?.leave?.();
 const fresh=Object.fromEntries(data.names.filter(n=>!/^(lipsClosed|aroundBlink|lowerLid)/.test(n)).map(n=>[n,movement(n)]));
 const place=g.attributes.position,at=place.array,light=g.attributes.normal,index=g.index.array,globes=['mesh_cornea','mesh_eyes'].map(n=>model.getObjectByName(n)?.geometry).filter(Boolean),balls=globes[0]?.attributes.position.array;
 // The calm face, with what is better in GNM: the lips meet and the eyes look straight ahead, with lids that fit. The Studio makes the
 // calm face anew after each change of a slider, so this is done again each time.
 const close=movement('lipsClosed'),edges=EDGES.map(list=>data.spots(list,count)),iris=globes.at(-1),pupil=iris&&pupils(iris.attributes.position.array,iris.attributes.uv,iris.index.array),looks=SIDES.map(s=>WAYS.map(k=>fresh['eyeLook'+k+s].slice())),turn=new T.Matrix3(),spot=new T.Vector3(),done=new Float32Array(at.length),deep=depthsOf(g);let made=-1;
 const settle=()=>{
  if(place.version===made)return;if(made>=0&&at.every((v,i)=>v===done[i])){made=place.version;return}
  const k=closing(at,size,edges),before=at.slice();for(let i=0;i<at.length;i++)at[i]+=k*close[i];
  if(pupil?.length===2)middles().forEach((middle,s)=>{
   const [down,left]=straight(pupil[s](iris.attributes.position.array),middle,s?-1:1),lid=new Float32Array(at.length);if(Math.hypot(down,left)<.05)return;
   lidsFor(left,down,s?-1:1,[]).forEach((w,k)=>{if(w)for(let i=0;i<lid.length;i++)lid[i]+=w*looks[s][k][i]});eyeball(at,balls,middle).lift(lid,[down,left]);for(let i=0;i<at.length;i++)at[i]+=lid[i];
   turn.setFromMatrix4(new T.Matrix4().makeRotationFromEuler(new T.Euler(down*Math.PI/180,left*Math.PI/180,0,'YXZ')));
   for(const {attributes:{position:p,normal:n}} of globes)for(let i=0;i<p.count;i++)if(p.array[3*i]>0===!s){spot.fromArray(p.array,3*i);for(let c=0;c<3;c++)spot.setComponent(c,spot.getComponent(c)-middle[c]);spot.applyMatrix3(turn);for(let c=0;c<3;c++)p.array[3*i+c]=spot.getComponent(c)+middle[c];spot.fromBufferAttribute(n,i).applyMatrix3(turn);n.setXYZ(i,spot.x,spot.y,spot.z)}
  });
  const bent=turned(before,light.array,index)(at.map((v,i)=>v-before[i]));for(let i=0;i<bent.length;i++)light.array[i]+=bent[i];turnedOut(light.array,deep);
  for(const {attributes:{position:p,normal:n}} of globes)p.needsUpdate=n.needsUpdate=true;place.needsUpdate=light.needsUpdate=true;made=place.version;done.set(at);
 };
 settle();
 fresh.mouthSeal=sealed(fresh.mouthSeal,at,size);fresh[STICK]=corners(fresh.mouthSeal,at);
 // In a blink the skin around our own lids goes along, and the lower lid makes room for eyes that look down.
 // The Studio makes a blink longer for eyes that a slider opened or made larger. So its own shapes are kept, and ours follow them.
 const blinks=SIDES.map(s=>{const n='eyeBlink'+s,from=shapes[slots[n]],more=movement('aroundBlink'+s);fresh[n]=from.array.map((v,k)=>v+more[k]);return {n,from,version:from.version,hairs:[]}}),both=o=>{const [a,b]=SIDES.map(s=>o.geometry.morphAttributes.position[o.morphTargetDictionary['eyeBlink'+s]].array);return a.map((v,k)=>v+b[k])},skin=both(head);
 for(const s of SIDES){const low=movement('lowerLid'+s),down=fresh['eyeLookDown'+s];for(let k=0;k<low.length;k++)down[k]+=low[k]}
 if(balls)for(const [i,s] of SIDES.entries()){
  const ball=eyeball(at,balls,eyes[i]);ball.lift(fresh['eyeSquint'+s]);ball.lift(fresh['eyeWide'+s]);lidsFit(fresh,ball,s);const wink=fresh['faceWink'+s];if(!wink)continue;
  // The blink goes along in a wink, so what it does already is taken out. Where the lids meet they stay as in the blink: the lids of GNM
  // would push into each other there and leave a crumpled strip.
  ball.lift(wink);const shut=fresh['eyeBlink'+s];for(let k=0;k<wink.length;k++){const [x,y]=[0,1].map(c=>at[k-k%3+c]-eyes[i][c]);wink[k]=(wink[k]-shut[k])*(.12+.88*ramp(Math.hypot(x/.018,y/.011)/size,.8,1.7))}
 }
 for(const b of blinks)b.more=fresh[b.n].map((v,k)=>v-b.from.array[k]);
 // Movements that the characters do not have come last. The lists stay the same objects: others hold them already.
 const added=new Set(),add=(o,n,array)=>{const list=o.geometry.morphAttributes.position,shape=new T.BufferAttribute(array,3),free=vacant(list),i=free<0?list.length:free;shape.name=n;o.morphTargetDictionary[n]=i;list[i]=shape;if(free<0)o.morphTargetInfluences.push(0);if(n!==PLACE)added.add(n)};
 const replace=(o,n,array)=>{const list=o.geometry.morphAttributes.position,i=o.morphTargetDictionary[n],{name}=list[i];list[i]=new T.BufferAttribute(array,3);list[i].name=name};
 for(const n in fresh)(slots[n]!=null?replace:add)(head,n,fresh[n]);
 for(const o of model.children)if(/^mesh_(brows|lashes)-/.test(o.name)&&o.morphTargetDictionary){
  const {attributes:{position},index:faces,morphAttributes}=o.geometry,lash=o.name.startsWith('mesh_lashes')?lashes(position.array,faces.array,at,skin,both(o)):null,go=lash?.go??follow(position.array,at);
  for(const n in fresh){
   // The blink of the lashes is the one of the Studio, which also knows the sliders. Only what the skin does more is added.
   const blink=blinks.find(b=>b.n===n),own=blink&&lash?morphAttributes.position[o.morphTargetDictionary[n]]:null,make=own?()=>{const more=lash.base(blink.more);return own.array.map((v,k)=>v+more[k])}:()=>go(fresh[n]),a=make();blink?.hairs.push([a,make,o.geometry]);if(o.morphTargetDictionary[n]!=null)replace(o,n,a);else if(a.some(v=>Math.abs(v)>5e-5))add(o,n,a)
  }
 }
 const row=gnmTeeth(actor,head,data.teeth);if(row)room(actor);
 const mouth=liveMouth(actor,head,{add,replace,size,row});
 // The light must see the shapes too, or a fold stays flat.
 {const bend=turned(at,light.array,index);g.morphAttributes.normal=shapes.map(s=>new T.BufferAttribute(keptOut(bend(s.array),deep),3))}
 // The shapes are in a picture on the graphics card. It is made anew.
 const parts=model.children.filter(o=>o.morphTargetDictionary&&o.geometry);for(const o of parts)o.geometry.dispose();
 // ---- What the face does in each pose. The weights of the last one are kept: somebody may move only the joints after it.
 const names=[...new Set([...Object.keys(slots),...added])],own=[...added],last=new Float32Array(names.length),w={},extra={},spots=names.map(n=>parts.flatMap(o=>{const i=o.morphTargetDictionary[n];return i==null?[]:[[o.morphTargetInfluences,i,n!=='jawOpen'?0:o.name==='mesh_teeth'&&!row?1:o.name==='mesh_tongue'?2:0]]}));
 const where=new Map(names.map((n,k)=>[n,spots[k]])),weights=head.morphTargetInfluences;let out={},drop=1,low=0,frown=0;
 const look=liveEyes(actor,head,seedOf(src),(n,v)=>{for(const [a,i] of where.get(n))a[i]=v},n=>weights[slots[n]]);
 const show=()=>{for(let k=0;k<names.length;k++){const v=last[k];for(const [a,i,kind] of spots[k])a[i]=kind===1?v*drop:kind===2?low:v}mouth?.pose();look.lids();actor.frown?.(frown)};
 return {
  fit(){
   settle();
   for(const b of blinks)if(b.version!==b.from.version){b.version=b.from.version;const a=fresh[b.n];for(let k=0;k<a.length;k++)a[k]=b.from.array[k]+b.more[k];for(const [hair,make,geometry] of b.hairs){hair.set(make());geometry.dispose()}}
   mouth?.fit();
  },
  undo(){actor.frown?.(0);mouth?.undo();for(const list of spots)for(const [a,i] of list)a[i]=0},
  pose(values,t,c){
   // Somebody has moved the joints after the pose. The face is the same.
   if(!c)return show();
   for(const n in slots)w[n]=weights[slots[n]];for(const n of own)w[n]=0;
   const {face}=actor,said=face?.[SAID],wide=face?.[WIDE];let told=0;out={};drop=1;
   if(said){
    // In speech the lower teeth go deeper. Only the part of the jaw that speaks does this, so nothing jumps when a laugh follows.
    const other=Math.max(0,w.jawOpen-(said.mouth.jawOpen||0)),mine=Math.max(0,w.mouthSmileLeft-(said.mouth.mouthSmile||0));Object.assign(w,spoken(w,said,out));told=Math.max(0,w.mouthSmileLeft-mine);if(w.jawOpen>0)drop=1+(BEHIND-1)*clamp(1-other/w.jawOpen,0,1);
   }
   const talk=said?Math.min(1,2*Math.max(0,...Object.values(said.mouth))):0;
   if(wide)astonished(w,wide,talk);if(c.feeling)hold(w,c.feeling,t,c.move,talk,told,bar(c.face,face));
   look.start(t,c);look.blink(w,out);alive(w,out,extra,told);for(const n of own)out[n]=Math.min(Math.max(1,w[n]),w[n]+(extra[n]??0));
   for(let k=0;k<names.length;k++)last[k]=out[names[k]]??w[names[k]]??0;
   low=lies(Object.assign(w,out));frown=(w.browDownLeft+w.browDownRight)/2;look.turn();show();
  },
  contact(){look.contact();look.lids()},
  /** After the eyes were turned by hand: `lids` follow them, `follow` also keeps them from looking up too far. */
  lids:look.lids,follow(){look.below();look.lids()},glance:look.glance,
  /** A saved file names the source, next to the one of a face from a photo. The light of the folds goes along: most programs do not find it themselves, and a smile looks flat. */
  save(vrm){mouth?.save(vrm);model.userData.face=[...new Set([...model.userData.face?.split('\n')??[],CREDIT])].join('\n')}
 };
}
