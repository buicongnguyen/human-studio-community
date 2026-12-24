/* Human Studio Community · © 2026 Bui Cong Nguyen · SolluxLabs.com
 * SPDX-License-Identifier: MPL-2.0 */
// A closed hand for any of our people, measured on their own finger bones. One bend for all fingers around one
// axis let the little finger stick out, because fingers spread at rest and every hand spreads differently.
import * as T from 'three';
const FINGERS=['Index','Middle','Ring','Pinky'],RAD=Math.PI/180;
// How far each part of a finger is turned from the flat hand, in degrees.
const CLOSED={fist:[82,182,248],grip:[62,142,196]};
/** Turns of the finger joints of one hand, each seen from the joint above it. */
export function closedHand(joints,side,kind='fist'){
 const hand=joints.get(side+'Hand')[0],turn=new Map([[hand,new T.Quaternion()]]),spot=new Map([[hand,new T.Vector3()]]),out=new Map();
 // Rest pose, seen from the hand.
 hand.traverse(b=>{
  const e=joints.get(b.name);if(b===hand||e?.[0]!==b||!turn.has(b.parent))return;
  spot.set(b,b.position.clone().applyQuaternion(turn.get(b.parent)).add(spot.get(b.parent)));turn.set(b,turn.get(b.parent).clone().multiply(e[1]));
 });
 const bone=n=>joints.get(side+'Hand'+n)[0],at=n=>spot.get(bone(n)),way=(a,b)=>at(b).clone().sub(at(a)).normalize();
 const long=way('Middle1','Middle2'),across=at('Index1').clone().sub(at('Pinky1'));across.addScaledVector(long,-across.dot(long)).normalize();
 // Out of the palm.
 const palm=long.clone().cross(across).multiplyScalar(side==='Left'?1:-1).normalize();
 const now=new Map([[hand,new T.Quaternion()]]),place=new Map([[hand,new T.Vector3()]]);
 const seat=b=>{
  if(now.has(b))return;seat(b.parent);
  place.set(b,b.position.clone().applyQuaternion(now.get(b.parent)).add(place.get(b.parent)));now.set(b,now.get(b.parent).clone().multiply(joints.get(b.name)[1]));
 };
 const set=(b,q)=>{seat(b);now.set(b,q);out.set(b,now.get(b.parent).clone().invert().multiply(q))};
 const q=new T.Quaternion();
 for(const f of FINGERS){
  // Closed fingers lie side by side.
  const own=way(f+1,f+2),flat=own.clone().addScaledVector(palm,-own.dot(palm)).normalize().lerp(long,.75).normalize(),axis=flat.clone().cross(palm).normalize();
  for(let i=0;i<3;i++){
   const b=bone(f+(i+1)),dir=i<2?way(f+(i+1),f+(i+2)):way(f+2,f+3);
   set(b,q.setFromAxisAngle(axis,CLOSED[kind][i]*RAD).clone().multiply(new T.Quaternion().setFromUnitVectors(dir,flat)).multiply(turn.get(b)));
  }
 }
 // The thumb lies across the closed fingers, its soft side on them.
 const thick=.42*at('Index1').distanceTo(at('Middle1'))+.42*at('Middle1').distanceTo(at('Ring1'));
 const over=(f,k,lift)=>place.get(bone(f+2)).clone().lerp(place.get(bone(f+3)),k).addScaledVector(palm,lift*thick);
 const goals=[[over('Index',.6,.35).addScaledVector(across,.45*thick),.6],[over('Index',.62,.95),1],[over('Middle',.6,1),1]];
 for(let i=0;i<3;i++){
  const b=bone('Thumb'+(i+1)),dir=i<2?way('Thumb'+(i+1),'Thumb'+(i+2)):way('Thumb2','Thumb3');
  seat(b);
  const goal=goals[i][0].clone().sub(place.get(b)).normalize(),to=dir.clone().lerp(goal,goals[i][1]).normalize();
  const swing=new T.Quaternion().setFromUnitVectors(dir,to);
  // The soft side at rest looks to the other fingers. Turn it to the palm a little more with each part.
  const soft=across.clone().multiplyScalar(-.8).addScaledVector(palm,.6).applyQuaternion(swing);soft.addScaledVector(to,-soft.dot(to)).normalize();
  const aim=palm.clone().negate();aim.addScaledVector(to,-aim.dot(to)).normalize();
  const angle=T.MathUtils.clamp(Math.atan2(soft.clone().cross(aim).dot(to),soft.dot(aim)),-[15,35,45][i]*RAD,[15,35,45][i]*RAD);
  now.delete(b);place.delete(b);
  set(b,q.setFromAxisAngle(to,angle).clone().multiply(swing).multiply(turn.get(b)));
 }
 return out;
}
