/* Human Studio Community · © 2026 Bui Cong Nguyen · SolluxLabs.com
 * SPDX-License-Identifier: MPL-2.0 */
import * as T from 'three';
import {reach} from './arms.js';
import {isEmbrace,embrace} from './embrace.js';
// Two people recorded together. Our characters have other arms than the recorded people, so
// their hands would miss each other. The recording says when hands meet. How they meet is solved
// here, on the hands that we have: palm on palm, turned to each other, with the fingers closed.
// A hand of the first person, a hand of the second person, and how they hold.
const holds={
 Handshake:[['RightHand','RightHand','clasp']],HighFive:[['RightHand','RightHand','flat']],
 TugOfWar:[['RightHand','RightHand','clasp']],SpinTogether:[['RightHand','RightHand','clasp']],
 SalsaCouple:[['LeftHand','RightHand','clasp'],['RightHand','LeftHand','clasp']],
 Protect:[['RightHand','LeftHand','clasp'],['LeftHand','LeftHand','clasp']],Comfort:[['LeftArm','RightHand','rest']]
};
// Where the recorded people had longer arms, ours stand a little closer, all the time, so that no foot slides.
const closer={TugOfWar:.82,SpinTogether:.95};
const V=()=>new T.Vector3(),inverse=new T.Quaternion(),turn=new T.Quaternion(),all=new T.Quaternion(),none=new T.Quaternion();
const bone=(actor,name)=>actor.joints.get(name)[0],at=(actor,name)=>V().setFromMatrixPosition(bone(actor,name).matrixWorld);
// The middle of the palm on the skin, where the palm looks, and where the fingers point.
export function palm(actor,hand){
 const wrist=at(actor,hand),long=at(actor,hand+'Middle1').sub(wrist),size=long.length();
 const out=at(actor,hand+'Index1').sub(wrist).cross(at(actor,hand+'Pinky1').sub(wrist)).normalize();
 if(hand.startsWith('Left'))out.negate();
 return {point:wrist.clone().addScaledVector(long,.72).addScaledVector(out,.17*size),out,fingers:long.normalize(),wrist,size};
}
export function rotate(actor,hand,by,weight){
 const b=bone(actor,hand);b.parent.getWorldQuaternion(inverse);
 turn.slerpQuaternions(none,by,weight);
 b.quaternion.premultiply(all.copy(inverse).invert().multiply(turn).multiply(inverse));b.updateWorldMatrix(false,true);
}
const between=(a,b)=>new T.Quaternion().setFromUnitVectors(a,b);
// A hand that lies on a shoulder.
function rest(one,two,a,b,weight){
 const centre=at(one,a),p=palm(two,b),way=p.point.clone().sub(centre).normalize();
 rotate(two,b,between(p.out,way.clone().negate()),weight);
 const now=palm(two,b),size=.07*one.home.y*one.model.getWorldScale(V()).y;
 reach(two,b.slice(0,-4),now.wrist.addScaledVector(centre.addScaledVector(way,size).sub(now.point),weight));
}
export function hold(one,two,a,b,kind,weight){
 const sides=[[one,a],[two,b]],[p,q]=sides.map(s=>palm(...s));
 // The two palms look at each other along one line, half way between what both hands do already.
 const line=p.out.clone().sub(q.out);
 if(line.length()<.5)line.addScaledVector(q.point.clone().sub(p.point).normalize(),1);
 line.normalize();
 for(const [i,s] of sides.entries())rotate(...s,between(i?q.out:p.out,line.clone().multiplyScalar(i?-1:1)),weight);
 if(kind==='flat'){
  // Fingers side by side.
  const [f,g]=sides.map(s=>palm(...s).fingers),mean=f.clone().add(g).projectOnPlane(line).normalize();
  for(const [i,s] of sides.entries())rotate(...s,between((i?g:f).clone().projectOnPlane(line).normalize(),mean),weight);
 }
 // Both arms go to the middle. When one arm is too short, the other one comes further.
 const start=sides.map(s=>palm(...s).point);
 for(let i=0;i<6;i++){
  const now=sides.map(s=>palm(...s)),middle=now[0].point.clone().add(now[1].point).multiplyScalar(.5);
  if(now[0].point.distanceTo(now[1].point)<.002*now[0].size)break;
  for(const [k,[actor,hand]] of sides.entries())reach(actor,hand.slice(0,-4),now[k].wrist.add(middle).sub(now[k].point));
 }
 if(weight<1)for(const [k,[actor,hand]] of sides.entries()){
  const now=palm(actor,hand);reach(actor,hand.slice(0,-4),now.wrist.add(start[k].lerp(now.point,weight)).sub(now.point));
 }
 if(kind==='clasp')for(const [actor,hand] of sides)for(const [b,fist] of actor.fist(hand.slice(0,-4),'grip'))b.quaternion.slerp(fist,(/Thumb/.test(b.name)?.35:.5)*weight);
}
export function meet(one,two,move,time){
 bring(one,two,move,time);
 // Clothes that hang stay outside the legs of the other one.
 one.natural?.beside(two);two.natural?.beside(one);
}
function bring(one,two,move,time){
 const before=[one,two].map(c=>c.natural?.again());
 together(one,two,move,time);
 // Natural shoulders go with the arms, and the arms have just moved. So the hands look for each other once more.
 if(!before.some(b=>b?.moved()))return;
 for(const b of before)b?.back();
 together(one,two,move,time);
}
function together(one,two,move,time){
 if(isEmbrace(move))return embrace(one,two,move,time);
 const list=one.touch(move,time);
 for(const c of [one,two]){
  const hips=bone(c,'Hips'),k=closer[move]||1;
  hips.position.x=c.home.x+(hips.position.x-c.home.x)*k;hips.position.z=c.home.z+(hips.position.z-c.home.z)*k;
  c.model.updateWorldMatrix(true,true);
 }
 const held=new Map();
 for(const [a,b,kind] of holds[move]||[]){
  const weight=list.find(t=>t.a===a&&t.b===b)?.weight;
  if(!weight)continue;
  // A hand holds one hand at a time.
  const free=weight*(1-Math.max(held.get('1'+a)||0,held.get('2'+b)||0));
  if(free>.001&&kind==='rest')rest(one,two,a,b,free);else if(free>.001)hold(one,two,a,b,kind,free);
  for(const k of ['1'+a,'2'+b])held.set(k,Math.max(weight,held.get(k)||0));
 }
 one.settle();two.settle();
}
