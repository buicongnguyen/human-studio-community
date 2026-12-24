/* Human Studio Community · © 2026 Bui Cong Nguyen · SolluxLabs.com
 * SPDX-License-Identifier: MPL-2.0 */
// Fingers. The moves in web/signs.hands come from Handcraft by Kevin Ngo (MIT), see tools/hands/make.mjs. Each finger
// part is a turn seen in the frame of a hand: x along the middle finger, y to the index finger, and the palm looks to
// -z on a right hand. A left hand is the mirror image. So one list of turns fits every hand of every person.
import * as T from 'three';
export const handFile='signs.hands';
const FINGERS=['Thumb','Index','Middle','Ring','Pinky'],Q=T.Quaternion,V=T.Vector3,RAD=Math.PI/180;
const X=new V(1,0,0),Y=new V(0,1,0),Z=new V(0,0,1);
export function readHands(bytes){
 const line=bytes.indexOf(10),head=JSON.parse(new TextDecoder().decode(bytes.subarray(0,line)));
 if(head.format!=='hs-hands/1')throw Error('Unknown hand file');
 const data=bytes.subarray(line+1),half=data.length/2,moves={};let at=0;
 for(const [name,n] of Object.entries(head.clips)){
  const rows=Array.from({length:n},()=>Array.from({length:15},()=>new Q()));
  for(let j=0;j<15;j++){
   const sum=[0,0,0,0];
   for(const row of rows){for(let k=0;k<4;k++,at++)sum[k]+=(data[at]|data[at+half]<<8)<<16>>16;row[j].set(...sum).normalize()}
  }
  moves[name]={rows,seconds:(n-1)/head.fps};
 }
 if(at!==half)throw Error('Incomplete hand file');
 return {rest:head.rest.map(v=>new V(...v).normalize()),moves};
}
/** The turns of a hand move, where `k` goes from 0 to 1. */
export function handAt(pack,name,k){
 const {rows}=pack.moves[name],f=T.MathUtils.clamp(k,0,1)*(rows.length-1),i=Math.min(rows.length-2,Math.floor(f));
 return rows[i].map((q,j)=>q.clone().slerp(rows[i+1][j],f-i));
}
export const blend=(a,b,k)=>a.map((q,j)=>q.clone().slerp(b[j],k));
// Our own hands: how far each finger part is bent from the flat hand, in degrees, and how far the finger is spread.
const bent=([a,b,c],spread=0)=>[a,b,c].map(v=>new Q().setFromAxisAngle(Z,spread*RAD).multiply(new Q().setFromAxisAngle(Y,v*RAD)));
const straight=[2,5,8],folded=[80,172,232];
// `thumb` names a hand of the library and its moment, or says where its three parts point. The other fingers are [bend, spread].
const own={
 // Palm on palm. Fingers at rest curl a little. Here they go back until they are parallel to the palm.
 Flat:{thumb:['Stop',.75],Index:[[-16,-14,-12],0],Middle:[[-16,-14,-12],0],Ring:[[-16,-14,-12],0],Pinky:[[-16,-14,-12],0]},
 Rock:{thumb:['Peace',.5],Index:[straight,3],Middle:[folded],Ring:[folded],Pinky:[straight,-6]},
 CallMe:{thumb:['ThumbsUp',.45],Index:[folded],Middle:[folded],Ring:[folded],Pinky:[straight,-14]},
 FingerHeart:{thumb:[[.85,.2,-.45],[.9,0,-.4],[.93,-.05,.3]],Index:[[55,72,60],3],Middle:[folded],Ring:[folded],Pinky:[folded]},
 HalfHeart:{thumb:[[.45,.3,-.84],[.2,.22,-.95],[.05,.2,-.98]],Index:[[24,78,122],0],Middle:[[25,80,124],0],Ring:[[27,82,126],0],Pinky:[[30,85,129],0]},
 // Around a back or a waist.
 Hold:{thumb:['Stop',.75],Index:[[-4,8,16],2],Middle:[[-4,9,18],0],Ring:[[-3,10,20],-2],Pinky:[[-2,12,22],-5]}
};
const made=new WeakMap();
export function ownHand(pack,name){
 let all=made.get(pack);if(!all)made.set(pack,all={});
 return all[name]??=FINGERS.flatMap(f=>f==='Thumb'?own[name].thumb.length===2?handAt(pack,...own[name].thumb).slice(0,3):own[name].thumb.map((v,i)=>new Q().setFromUnitVectors(pack.rest[i],new V(...v).normalize())):bent(...own[name][f]));
}
export const isOwn=name=>Object.hasOwn(own,name);
/** Puts turns on the fingers of one person. */
export function handWearer(joints,pack){
 const parts={};
 for(const side of ['Left','Right']){
  const hand=joints.get(side+'Hand')[0],turn=new Map([[hand,new Q()]]),spot=new Map([[hand,new V()]]);
  // The hand at rest, seen from the wrist.
  hand.traverse(b=>{
   const e=joints.get(b.name);if(b===hand||e?.[0]!==b||!turn.has(b.parent))return;
   spot.set(b,b.position.clone().applyQuaternion(turn.get(b.parent)).add(spot.get(b.parent)));turn.set(b,turn.get(b.parent).clone().multiply(e[1]));
  });
  const bone=n=>joints.get(side+'Hand'+n)[0],way=(a,b)=>spot.get(bone(b)).clone().sub(spot.get(bone(a))).normalize();
  const x=way('Middle1','Middle2'),y=spot.get(bone('Index1')).clone().sub(spot.get(bone('Pinky1')));y.addScaledVector(x,-y.dot(x)).normalize();
  const frame=new Q().setFromRotationMatrix(new T.Matrix4().makeBasis(x,y,x.clone().cross(y))),left=side==='Left';
  parts[side]=FINGERS.flatMap((f,n)=>[1,2,3].map(i=>{
   const b=bone(f+i),flat=pack.rest[3*n+i-1].clone();if(left)flat.z*=-1;flat.applyQuaternion(frame);
   // The last joint has no end point. It goes on like the one before.
   const dir=i<3?way(f+i,f+(i+1)):way(f+2,f+3);
   return {bone:b,first:i===1,after:frame.clone().invert().multiply(new Q().setFromUnitVectors(dir,flat)).multiply(turn.get(b))};
  }));
  parts[side].frame=frame;parts[side].hand=hand;
 }
 const full=new Q(),up=new Q(),d=new Q();
 return (side,turns,weight=1)=>{
  const list=parts[side],left=side==='Left';
  list.forEach(({bone,first,after},j)=>{
   if(first){up.identity();for(let b=bone.parent;b!==list.hand;b=b.parent)up.premultiply(b.quaternion)}
   d.copy(turns[j]);if(left){d.x*=-1;d.y*=-1}
   full.copy(list.frame).multiply(d).multiply(after);
   const next=up.invert().multiply(full);
   bone.quaternion.slerp(next,weight);
   // The next part is seen from where this one would be with the full weight.
   up.copy(full);
  });
 };
}
