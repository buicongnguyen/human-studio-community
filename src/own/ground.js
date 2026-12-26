/* Human Studio Community · © 2026 Bui Cong Nguyen · SolluxLabs.com
 * SPDX-License-Identifier: MPL-2.0 */
// Two things that a file does not say: which way is up, and where the floor is.
import {Quaternion} from 'three/src/math/Quaternion.js';
import {Vector3} from 'three/src/math/Vector3.js';
import {CONTACTS,STANDING} from '../contacts.js';
const V=Vector3,SIDES=['Left','Right'];
const part=(list,k)=>list.length?list.slice().sort((a,b)=>a-b)[Math.min(list.length-1,Math.floor(list.length*k))]:0;

/** The direction that is up in the movement. The pose at rest can point somewhere else: some skeletons lie at rest, or stand
 *  on their head, and only the movement puts them on their feet. But a movement can also be somebody who lies. `rest` is up
 *  at rest, `spot(joint,picture)` gives a place, `leg` is the length of a leg, and `sure` that up is y by the rules of the format. */
export function upOf({n,rest,spot,joints,leg,fps,sure}){
 if(sure&&rest.y>.9)return rest;
 const seen=Array.from({length:Math.min(n,120)+1},(_,k,l)=>Math.round(k*n/Math.min(n,120))),mid=(a,b,i)=>spot(a,i).clone().add(spot(b,i)).multiplyScalar(.5);
 const body=seen.map(i=>{const hips=mid('LeftUpLeg','RightUpLeg',i);return [mid('LeftArm','RightArm',i).sub(hips).normalize(),hips.sub(mid('LeftFoot','RightFoot',i)).normalize()]});
 const [y,z]=[new V(0,1,0),new V(0,0,1)],stands=u=>body.filter(l=>l.every(v=>v.dot(u)>.7)).length/body.length;
 // Whether a floor below could not carry the person: the lowest joint changes its height a lot, or glides along with the hips.
 // Somebody who moves on the spot says nothing.
 const floats=u=>{
  const low=[],slide=[],way=(r,i)=>{const d=spot(r,i).clone().sub(spot(r,i-2));return d.addScaledVector(u,-d.dot(u)).length()/leg*fps/2};
  for(let i=0;i<=n;i+=2){
   let at=null,h=Infinity;for(const r of joints){const d=spot(r,i).dot(u);if(d<h){h=d;at=r}}
   low.push(h/leg);if(i>=2)slide.push(Math.min(way(at,i),way('Hips',i)))
  }
  return part(low,.9)-part(low,.1)>.5||part(slide,.5)>.6;
 };
 const [first,other]=rest.dot(z)>.9?[z,y]:[y,z],share=[first,other].map(stands),own=stands(rest);
 // Somebody who stands the way the skeleton does at rest, at least now and then.
 if(own>=.1&&own>=Math.max(...share)/3)return rest;
 // Up is y in nearly all files, and z in some. The pose at rest agrees with one of them, but the person never stands that way.
 if(rest.dot(first)>.9){
  if(share[1]<.5||share[0]>=.1)return first;
  // Somebody who lies, or a file with another up? The floor tells. Without an answer it is y, as in most files.
  return floats(y)&&!floats(z)?z:y;
 }
 return share[1]>share[0]?other:first;
}

/** Where the floor is under every picture. `y(joint,i)` is a height, `turned(joint,i)` how a joint is turned, `feet` the joints
 *  of the feet, `parts` the names of the others in the file. Gives how high a foot is over the floor, and the lowest part of
 *  the body, all by the height of the hips `tall`. */
export function ground({n,tall,feet,y,turned,parts,fps}){
 const kind=r=>r.endsWith('Foot')?'Foot':'ToeBase',v=new V(),q=new Quaternion(),frames=Array.from({length:n+1},(_,i)=>i);
 const list=CONTACTS.filter(([r])=>parts.has(r)),rest=frames.map(i=>Math.min(...list.map(([r,size,up,ahead])=>y(parts.get(r),i)+((up||ahead?v.set(0,up,ahead).applyQuaternion(turned(parts.get(r),i,q)).y:0)-size)*tall)));
 // In the pictures in which the feet carry somebody, the low ones are on the floor.
 const soles=i=>Math.min(...feet.map(r=>y(r,i)-STANDING[kind(r)]*tall)),stand=frames.filter(i=>soles(i)<rest[i]-.1*tall),base={};let floor;
 if(stand.length>=Math.max(3,.05*n)){
  for(const k of new Set(feet.map(kind)))base[k]=part(feet.filter(r=>kind(r)===k).flatMap(r=>stand.map(i=>y(r,i))),.05);
  const l=Object.entries(base).map(([k,h])=>h-STANDING[k]*tall);floor=l.reduce((a,b)=>a+b)/l.length;
 }else{floor=part(frames.map(i=>Math.min(rest[i],soles(i))),.05);for(const k of ['Foot','ToeBase'])base[k]=floor+STANDING[k]*tall}
 const over=(r,i)=>(y(r,i)-base[kind(r)])/tall-(drift?.[i]??0),low=i=>Math.min(rest[i]-floor,...feet.map(r=>y(r,i)-base[kind(r)]))/tall;let drift=null;
 // Hands or the head can be lower than the feet ever are.
 const deep=part(frames.map(low),.05);if(deep<-.06){floor+=deep*tall;for(const k in base)base[k]+=deep*tall}
 drift=follow(frames.map(low),fps);
 return {over,lift:frames.map(i=>low(i)-drift[i]),
  /** Whether something else than a foot is ever the lowest part. */
  whole:frames.some(i=>rest[i]-floor<feet.reduce((m,r)=>Math.min(m,y(r,i)-base[kind(r)]),Infinity))};
}
/** Recorded floors slope and wander a little. Where the lowest part keeps still for a moment, somebody stands on the floor. What
 *  is much higher than the last such place is a jump or a step, and stays. */
export function follow(low,fps){
 const n=low.length,w=Math.max(1,Math.round(fps/15)),steady=low.map((h,i)=>{const l=low.slice(Math.max(0,i-w),i+w+1);return Math.max(...l)-Math.min(...l)<.012});
 // From the first place that is near the floor, to both ends.
 let from=-1;for(let i=0;i<n;i++)if(steady[i]&&Math.abs(low[i])<.05&&(from<0||Math.abs(low[i])<Math.abs(low[from])-.01))from=i;
 if(from<0)return low.map(()=>0);
 const on=Array(n).fill(false);for(const step of [1,-1])for(let i=from,last=low[from];i>=0&&i<n;i+=step)if(steady[i]&&Math.abs(low[i]-last)<.05){on[i]=true;last+=(low[i]-last)*.3}
 // A smooth line through all of them. Each counts for about a quarter of a second to both sides.
 const keep=Math.exp(-4/fps),sum=new Float64Array(n),all=new Float64Array(n);
 for(const back of [false,true])for(let k=0,s=0,a=0;k<n;k++){const i=back?n-1-k:k;s*=keep;a*=keep;if(back){sum[i]+=s;all[i]+=a}if(on[i]){s+=low[i];a++}if(!back){sum[i]+=s;all[i]+=a}}
 return low.map((_,i)=>sum[i]/all[i]);
}
