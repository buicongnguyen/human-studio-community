/* Human Studio Community · © 2026 Bui Cong Nguyen · SolluxLabs.com
 * SPDX-License-Identifier: MPL-2.0 */
// The mouth of a grown-up in speech and song, with the movements of GNM. The sounds and their times come from mouth.js; here each
// sound has a mouth and a tongue of its own. Jaw, lips and tongue are mixed apart: a t belongs to the tongue, so the lips keep the
// shape of the vowels around it. Lips move a little before the sound is heard. m, b, p always close, f and v reach the teeth, and
// the tongue touches the palate for t, d, n, l, k, g, also in fast speech.
import * as T from 'three';
import {isSong,names} from './mouth.js';
const {smoothstep:ramp,clamp}=T.MathUtils,vowel=v=>'AEIOU@'.includes(v);
/** How round the lips are, from 0 to 1. The O and the U of speech are all of it, and a little, as in surprise, counts as it is. */
export const rounded=(pucker=0,funnel=0)=>{const both=pucker+funnel;return clamp(both+.56*Math.max(0,both-.3),0,1)};
/** The upper teeth stand a little farther to the front, as in GNM. That is a movement of its own, all of it as soon as the lips do
 *  anything: the calm face stays as it was, also what one sees between its slightly open lips. */
export const PLACE='teethPlace';
/** The names that the tongue has, and one more for the lips: their corners stick together for a moment. */
export const TONGUE=['tongueTip','tongueTeeth','tongueBack'],STICK='mouthStick';
/** For each sound: the mouth in calm speech. [strength of jaw, lips, tongue] says how much it asks for its own way next to others. */
export const SOUNDS={
 P:[[.5,1,.1],{mouthPress:.32,mouthSeal:1}],
 F:[[.7,1,.1],{jawOpen:.03,mouthRaise:1,mouthUpperUp:.25,mouthSmile:.12}],
 S:[[1,.75,.8],{jawOpen:.03,mouthOpenLips:.42,mouthStretch:.26,mouthSmile:.05,tongueTip:.45}],
 C:[[.9,1,.7],{jawOpen:.05,mouthFunnel:.32,mouthPucker:.45,tongueTip:.4}],
 T:[[.8,.12,1],{jawOpen:.12,mouthOpenLips:.2,tongueTip:1}],
 D:[[.7,.45,1],{jawOpen:.16,mouthOpenLips:.3,tongueTeeth:1}],
 K:[[.65,.12,1],{jawOpen:.18,mouthOpenLips:.18,tongueBack:1}],
 R:[[.6,.7,.7],{jawOpen:.13,mouthPucker:.45,mouthFunnel:.16,tongueTip:.4}],
 A:[[1,1,1],{jawOpen:.55,mouthOpenLips:.14,mouthUpperUp:.28}],
 E:[[1,1,1],{jawOpen:.36,mouthOpenLips:.32,mouthStretch:.4,mouthSmile:.1,mouthUpperUp:.05}],
 I:[[1,1,1],{jawOpen:.12,mouthOpenLips:.46,mouthStretch:.45,mouthSmile:.36,tongueBack:.35}],
 O:[[1,1,1],{jawOpen:.34,mouthFunnel:.45,mouthPucker:.3}],
 U:[[1,1,1],{jawOpen:.08,mouthPucker:.5,mouthFunnel:.25,mouthStick:.3,tongueBack:.3}],
 '@':[[1,1,1],{jawOpen:.26,mouthOpenLips:.22,mouthUpperUp:.14}],
 _:[[0,0,0],{}]
};
/** Every name that speech may set. */
export const SPEECH=[...new Set([...Object.values(SOUNDS).flatMap(([,s])=>Object.keys(s)),STICK])];
const part=n=>n==='jawOpen'?0:n.startsWith('tongue')?2:1,PARTS=SPEECH.map(part),LEAD=[.02,.045,.015],SONG=1.35;
/** A round mouth does not open much more when it gets loud or sings. The lower lip would hang down, and an O is a round hole at any strength. */
const opens=(k,funnel)=>1+(k-1)*(1-.75*ramp(funnel,.15,.4)),FUNNEL=SPEECH.indexOf('mouthFunnel');
const none=()=>Object.fromEntries(SPEECH.map(n=>[n,0])),smooth=v=>ramp(v,0,1);
// A sum that never gets below `least`, without a corner in its curve: far from any sound the mouth goes to rest.
const floor=(v,least)=>(v**4+least**4)**.25;
// This runs five times for everybody who speaks, in each picture. So a shape is a row of numbers in the order of SPEECH, and one moment
// is written over the one before.
const ROWS=new Map(Object.entries(SOUNDS).map(([v,[own,shape]])=>[v,[own,SPEECH.flatMap((n,k)=>shape[n]?[[k,PARTS[k],shape[n]]]:[])]])),TIP=TONGUE.map(n=>SPEECH.indexOf(n));
const moment=new Float64Array(SPEECH.length),total=new Float64Array(SPEECH.length),pull=[0,0,0],sum=[0,0,0],touch=[0,0,0],lifted=[0,0,0];let shut=0,kind='',after=0;
// These must touch, however short they are.
const hold=(s,time,lead,least,edge)=>smooth(1-(Math.abs(time+lead-(s.t+s.e)/2)-Math.max(least,(s.e-s.t)/2-.01))/edge);
function at(list,time){
 moment.fill(0);sum.fill(0);touch.fill(0);shut=after=0;kind='';
 let a=0,b=list.length;while(a<b){const m=a+b>>1;if(list[m].e<time-.35)a=m+1;else b=m}
 for(let i=a;i<list.length&&list[i].t<time+.4;i++){
  const s=list[i],{v}=s,[own,shape]=ROWS.get(v);
  for(let g=0;g<3;g++){
   const t=time+LEAD[g],before=g===1&&(v==='O'||v==='U'||v==='C')?.13:.09,d=t<s.t?(s.t-t)/before:t>s.e?(t-s.e)/.1:0;
   pull[g]=own[g]*Math.exp(-((1.5*d)**2));sum[g]+=pull[g];
  }
  for(const [k,g,x] of shape)moment[k]+=x*pull[g];
  if(v==='P'||v==='F'){const k=hold(s,time,.015,.036,.06);if(k>shut){shut=k;kind=v}if(v==='P')after=Math.max(after,smooth(1-Math.abs(time+.015-s.e-.03)/.09))}
  const n='TDK'.indexOf(v);if(n>=0)touch[n]=Math.max(touch[n],hold(s,time,LEAD[2],.028,.05));
 }
 const rest=sum.map(x=>floor(x,.6));for(let k=0;k<moment.length;k++)moment[k]/=rest[PARTS[k]];
}
// The mean of a few moments close together: no corners in the movement, so nothing trembles.
const NEAR=[[-.024,.1],[-.012,.24],[0,.32],[.012,.24],[.024,.1]];
/** The weights for a moment of a list of sounds. */
export function speak(list,t,loud=.55){
 const out={};let press=0,bite=0,late=0;total.fill(0);lifted.fill(0);
 for(const [d,w] of NEAR){
  at(list,t+d);for(let k=0;k<total.length;k++)total[k]+=w*moment[k];late+=w*after;
  if(kind==='P')press+=w*shut;else bite+=w*shut;for(let n=0;n<3;n++)lifted[n]+=w*touch[n];
 }
 // Loudness opens the jaw more or less. In silence the mouth rests.
 const song=isSong(list),gate=ramp(loud,0,.1),open=gate*opens(song?SONG*(.55+.45*clamp(loud,0,1)):.75+.45*clamp(loud,0,1),total[FUNNEL]),wide=gate*(.9+.2*clamp(loud,0,1)),closed=Math.min(1,press+bite),[,P]=SOUNDS.P,[,F]=SOUNDS.F;
 for(let k=0;k<total.length;k++){
  const n=SPEECH[k],free=total[k]*(PARTS[k]?PARTS[k]===1?wide:gate:open);
  out[n]=clamp(PARTS[k]===2?Math.max(free,lifted[TIP.indexOf(k)]*gate):free*(1-closed)+press*(P[n]||0)+bite*(F[n]||0),0,1);
 }
 // Lips part in the middle first, the corners a moment later.
 out[STICK]=Math.max(out[STICK],late*gate*(1-press)*(1-bite)*(1-ramp(out.jawOpen,.25,.5)));
 return ruled(out);
}
/** Known only as a mixture of sounds, for example from a microphone. */
export function mixed(parts,song=SONG){
 const out=none();for(const [v,w] of Object.entries(parts))for(const [n,x] of Object.entries(SOUNDS[v][1]))out[n]+=x*w;
 out.jawOpen*=opens(song,out.mouthFunnel);
 for(const n of SPEECH)out[n]=clamp(out[n],0,1);return ruled(out);
}
/** The tongue needs room, as in the rules of GNM: between the teeth only when they are far enough apart, and one place at a time. */
export function ruled(out){
 out.tongueTeeth=Math.min(out.tongueTeeth,ramp(out.jawOpen,.03,LEAST));
 out.tongueTip*=1-out.tongueTeeth;out.tongueBack*=1-Math.max(out.tongueTeeth,.8*out.tongueTip);return out;
}
export const LEAST=.12;
// The names of speech and of mouth.js, with those of the face that they move.
const BOTH=[...new Set([...SPEECH,...names])].flatMap(n=>/Smile|Stretch/.test(n)?[[n,n+'Left'],[n,n+'Right']]:[[n,n]]);
/** What the grown-up says, in new weights. `had` are the weights of everybody, of which the mouth of mouth.js is taken away again. */
export function spoken(had,said,out={}){
 const now=said.list?speak(said.list,said.t,said.loud):mixed(said.parts,said.song),old=said.mouth;
 for(const [n,m] of BOTH)out[m]=clamp((had[m]||0)-(old[n]||0)+(now[n]||0),0,1);
 return out;
}
/** The mouths of a saved VRM figure, aa ih ou ee oh, as they are here. Changes the list of its expressions; false when it has another face. */
export function visemes(file,all){
 let found=false;
 for(const [key,v] of Object.entries({aa:'A',ih:'I',ou:'U',ee:'E',oh:'O'})){
  const w=spoken({},{mouth:{},parts:{[v]:1},song:1}),binds=[];
  file.nodes.forEach((n,node)=>{const names=file.meshes[n.mesh]?.extras?.targetNames;if(!names)return;const own=names.includes(TONGUE[0])?lies(w)/(w.jawOpen||1):n.name?.startsWith('mesh_teeth')&&!n.extras?.from?BEHIND:1;
   if(names.includes(TONGUE[0])||names.includes(STICK))found=true;names.forEach((slot,index)=>{const weight=(w[slot]||0)*(slot==='jawOpen'?own:1);if(weight>0)binds.push({node,index,weight})})});
  if(!found)return false;all[key]={morphTargetBinds:binds};
 }
 return found;
}
/** The lips stick at the corners: the shape that closes them, without its middle. */
export function corners(seal,position){const out=Float32Array.from(seal);for(let i=0;i<out.length;i+=3){const k=1.5*ramp(Math.abs(position[i]),.005,.017);for(let c=0;c<3;c++)out[i+c]*=k}return out}

// ---- The tongue
/** How low the palate and the upper teeth hang (`side` -1), or how high the lower row stands (1), above a place. Null outside. */
export function row(position,index,mine,side){
 // Strips one millimetre wide from side to side, each with the triangles that reach into it.
 const strips=new Map(),strip=x=>Math.floor(1e3*x);
 for(let t=0;t<index.length;t+=3){const [a,b,c]=[index[t],index[t+1],index[t+2]].map(i=>3*i);if(!mine(a/3)||!mine(b/3)||!mine(c/3))continue;
  const face=[position[a],position[a+2],position[b],position[b+2],position[c],position[c+2],position[a+1],position[b+1],position[c+1]];
  for(let k=strip(Math.min(face[0],face[2],face[4]));k<=strip(Math.max(face[0],face[2],face[4]));k++)strips.has(k)?strips.get(k).push(face):strips.set(k,[face])}
 return (x,z)=>{let best=null;for(const [ax,az,bx,bz,cx,cz,ay,by,cy] of strips.get(strip(x))??[]){
  if(x<Math.min(ax,bx,cx)||x>Math.max(ax,bx,cx)||z<Math.min(az,bz,cz)||z>Math.max(az,bz,cz))continue;
  const D=(bx-ax)*(cz-az)-(cx-ax)*(bz-az);if(Math.abs(D)<1e-14)continue;const u=((x-ax)*(cz-az)-(cx-ax)*(z-az))/D,v=((bx-ax)*(z-az)-(x-ax)*(bz-az))/D;if(u<0||v<0||u+v>1)continue;
  const y=ay+u*(by-ay)+v*(cy-ay);if(best===null||side*y>side*best)best=y}
  return best};
}
/** Three places of the tongue for this mouth: the tip behind the upper teeth, the tip between the teeth, the back at the palate. */
export function places(tongue,teeth,index,jaw){
 let far=0;for(let i=0;i<jaw.length;i+=3)far=Math.max(far,Math.abs(jaw[i+1]));const upper=i=>Math.hypot(jaw[3*i],jaw[3*i+1],jaw[3*i+2])<.02*far,above=row(teeth,index,upper,-1);
 let near=-Infinity,back=Infinity;for(let i=2;i<tongue.length;i+=3){near=Math.max(near,tongue[i]);back=Math.min(back,tongue[i])}const long=near-back,n=tongue.length;
 // The front teeth: the lowest point of the upper row, and where its edge is.
 let edge=Infinity,edgeZ=0;for(let i=0;i<teeth.length;i+=3)if(upper(i/3)&&Math.abs(teeth[i])<.004&&teeth[i+2]>near-.004&&teeth[i+1]<edge){edge=teeth[i+1];edgeZ=teeth[i+2]}
 // Up as far as the palate allows: the most that keeps every point below it. A point that touches at rest stays where it is.
 const raise=(profile,most,shift)=>{let k=most;const out=new Float32Array(n),room=new Float32Array(n/3).fill(most);
  for(let i=0;i<n;i+=3){const s=(tongue[i+2]-back)/long,p=profile(s);if(p<.06)continue;const y=above(tongue[i],tongue[i+2]+shift(s));if(y===null)continue;const free=room[i/3]=Math.max(0,y-tongue[i+1]-3e-4);if(free)k=Math.min(k,free/p)}
  for(let i=0;i<n;i+=3){const s=(tongue[i+2]-back)/long;out[i+1]=Math.min(room[i/3],k*profile(s));out[i+2]=shift(s)}return out};
 const tip=raise(s=>ramp(s,.45,.97),.012,s=>.0008*ramp(s,.7,1)),root=raise(s=>Math.exp(-(((s-.5)/.22)**2)),.014,s=>-.004*ramp(s,.6,1));
 // Flat and forward, just under the edge of the upper teeth.
 const flat=new Float32Array(n),mid=(z,x)=>{let a=-Infinity,b=Infinity;for(let i=0;i<n;i+=3)if(Math.abs(tongue[i+2]-z)<.0035&&Math.abs(Math.abs(tongue[i])-Math.abs(x))<.004){a=Math.max(a,tongue[i+1]);b=Math.min(b,tongue[i+1])}return [(a+b)/2,(a-b)/2]};
 for(let i=0;i<n;i+=3){const s=(tongue[i+2]-back)/long,k=ramp(s,.6,.9);if(!k)continue;const [m,h]=mid(tongue[i+2],tongue[i]),y=edge-.0026+.45*(tongue[i+1]-m)*Math.min(1,.0045/Math.max(h,.001));
  flat[i]=-.12*k*tongue[i];flat[i+1]=k*(y-tongue[i+1]);flat[i+2]=ramp(s,.45,1)*(edgeZ+.0025-near)}
 return {tongueTip:tip,tongueTeeth:flat,tongueBack:root};
}
/** Gives the tongue of a grown-up its places. Called when the teeth are where they stay. */
export function tongues(tongue,teeth){
 const slots=tongue?.morphTargetDictionary,jaw=teeth?.geometry.morphAttributes.position?.[teeth.morphTargetDictionary?.jawOpen];
 if(slots?.tongueTip==null||!jaw)return;const g=tongue.geometry,t=teeth.geometry,own=t.morphAttributes.position[teeth.morphTargetDictionary[PLACE]]?.array,made=places(g.attributes.position.array,t.attributes.position.array.map((v,i)=>v+(own?.[i]??0)),t.index.array,jaw.array);
 for(const n in made)g.morphAttributes.position[slots[n]].array.set(made[n]);g.dispose();
}
/** While somebody speaks our own lower teeth stay behind the lip, so they go down a little more than in a laugh. Those of GNM stand deep enough. */
export const BEHIND=1.4;
/** While the tongue touches something above, it does not go down with the jaw. */
const held=w=>1-.92*Math.max(w.tongueTip||0,.9*(w.tongueBack||0),.75*(w.tongueTeeth||0));
/** How far the tongue lies down. Behind round open lips, in an O and in surprise, it is as low as in an A: one looks into the dark, not at the tongue. */
export const lies=w=>(w.jawOpen+.25*ramp(w.mouthFunnel||0,.1,.3)*ramp(w.jawOpen,.1,.25))*held(w);
