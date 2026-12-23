/* Human Studio Community · Original code © 2026 Bui Cong Nguyen · SolluxLabs.com
 * SPDX-License-Identifier: MPL-2.0
 * This Source Code Form is subject to the terms of the Mozilla Public
 * License, v. 2.0. If a copy of the MPL was not distributed with this
 * file, You can obtain one at https://mozilla.org/MPL/2.0/. */
// The edits between a raw take and a move of the Studio.
import * as T from 'three';
import {heading} from './pack.mjs';
const Q=T.Quaternion,V=T.Vector3,FPS=30,MAIN=['Hips','Spine2','Head','LeftArm','LeftForeArm','RightArm','RightForeArm','LeftUpLeg','LeftLeg','RightUpLeg','RightLeg'];
const angle=(a,b)=>2*Math.acos(Math.min(1,Math.abs(a.dot(b))));
const mapTurns=(c,fn)=>{for(const [n,list] of c.turns)c.turns.set(n,fn(list,n))};
const cut=(c,a,b)=>({next:c.next,move:c.move.slice(a,b+1).map(v=>v.clone()),lift:c.lift.slice(a,b+1),turns:new Map([...c.turns].map(([n,l])=>[n,l.slice(a,b+1).map(q=>q.clone())]))});

// How fast the body moves around each frame, in radians per second of all main joints together.
export function energy(c){
 const n=c.lift.length;
 return Array.from({length:n},(_,i)=>{const a=Math.max(0,i-1),b=Math.min(n-1,i+1);return MAIN.reduce((s,j)=>s+angle(c.turns.get(j)[a],c.turns.get(j)[b]),0)*FPS/(b-a)});
}
// Leave out the waiting before and after the action.
export function trim(c,{lead=6,tail=9,quiet=.16}={}){
 const e=energy(c),top=Math.max(...e),a=e.findIndex(v=>v>top*quiet),b=e.findLastIndex(v=>v>top*quiet);
 return [Math.max(0,a-lead),Math.min(e.length-1,b+tail)];
}
// The two moments that look and move most alike make the best loop.
export function findLoop(c,[from,to],[least,most]){
 let best=[Infinity];
 const cost=(a,b)=>{
  let s=0;
  for(const n of MAIN){
   const l=c.turns.get(n);s+=angle(l[a],l[b])**2;
   s+=(angle(l[a],l[a+2])-angle(l[b],l[b+2]))**2*4+angle(l[a+2],l[b+2])**2;
  }
  // Ending on another spot would have to be hidden by sliding feet.
  return s+(c.lift[a]-c.lift[b])**2*20+((c.move[a].x-c.move[b].x)**2+(c.move[a].z-c.move[b].z)**2)*12;
 };
 for(let a=from;a<to-least;a++)for(let b=a+least;b<=Math.min(to-3,a+most);b++){const s=cost(a,b);if(s<best[0])best=[s,a,b]}
 return best.slice(1);
}
// Smooth without delay. Fast parts keep more of their sharpness: a punch must still land.
function smooth(c,amount){
 const n=c.lift.length,e=energy(c),top=Math.max(...e),wide=e.map(v=>amount*(1-.75*Math.min(1,v/top*1.4)));
 const around=(i,add)=>{const s=Math.max(.05,wide[i]),r=Math.ceil(3*s);let sum=0;for(let k=Math.max(0,i-r);k<=Math.min(n-1,i+r);k++){const w=Math.exp(-.5*((k-i)/s)**2);sum+=w;add(k,w)}return sum};
 mapTurns(c,list=>list.map((q,i)=>{const o=new Q(0,0,0,0);around(i,(k,w)=>{const p=list[k],s=p.dot(q)<0?-w:w;o.x+=p.x*s;o.y+=p.y*s;o.z+=p.z*s;o.w+=p.w*s});return o.normalize()}));
 c.move=c.move.map((_,i)=>{const o=new V();const s=around(i,(k,w)=>o.addScaledVector(c.move[k],w));return o.divideScalar(s)});
 c.lift=c.lift.map((_,i)=>{let o=0;const s=around(i,(k,w)=>{o+=c.lift[k]*w});return o/s});
}
// Turn the person to the front. Fighters look at their opponent, dancers show their body.
function front(c,by){
 const mean=new Q(0,0,0,0),list=c.turns.get(by==='head'?'Head':'Hips'),n=by==='head'?Math.min(8,list.length):list.length;
 for(let i=0;i<n;i++){const h=heading(list[i].clone()),s=mean.dot(h)<0?-1:1;mean.y+=h.y*s;mean.w+=h.w*s}
 return mean.normalize().invert();
}
// Lead the end back to the start. The way over the floor is evened out over the whole move.
function closeLoop(c,frames){
 const last=c.lift.length-1,n=Math.min(frames,last>>1),ease=i=>T.MathUtils.smootherstep(i,last-n,last),q=new Q();
 const way=c.move[0].clone().sub(c.move[last]);
 c.move.forEach((v,i)=>v.addScaledVector(way,i/last));
 mapTurns(c,list=>{
  const gap=list[0].clone().multiply(list[last].clone().invert());if(gap.w<0)gap.set(-gap.x,-gap.y,-gap.z,-gap.w);
  return list.map((p,i)=>i<last-n?p:p.clone().premultiply(q.identity().slerp(gap,ease(i))));
 });
 const drop=c.lift[0]-c.lift[last];c.lift=c.lift.map((v,i)=>v+drop*ease(i));
}
// The recordings have no fingers. Close them to a fist or let them hang loose.
// Angles are for one finger joint each, around the axis across the palm.
function hands(c,fist){
 const curl={fist:[1.25,1.6,1.1],loose:[.22,.3,.2],open:[.05,.08,.05]}[fist],thumb={fist:[.35,.55,.75],loose:[.08,.15,.15],open:[0,0,0]}[fist];
 for(const [side,s] of [['Left',1],['Right',-1]]){
  // The palm looks down when the arm points sideways, and to the body when it hangs.
  const along=new V(...c.next[side+'Hand']),across=new V(0,0,1),palm=new V().crossVectors(along,across).multiplyScalar(s).normalize(),bend=new V().crossVectors(palm,along).normalize();
  for(const f of ['Index','Middle','Ring','Pinky','Thumb'])for(let i=0;i<3;i++){
   const total=(f==='Thumb'?thumb:curl).slice(0,i+1).reduce((a,b)=>a+b,0)*(f==='Thumb'?1:{Index:.94,Middle:1,Ring:1.02,Pinky:1.04}[f]);
   // Fingers close toward the palm. The thumb closes across it.
   const turn=f==='Thumb'?new Q().setFromAxisAngle(palm.clone().multiplyScalar(s).addScaledVector(across,-s*.5).normalize(),-total):new Q().setFromAxisAngle(bend,-total);
   c.turns.set(side+'Hand'+f+(i+1),c.turns.get(side+'Hand').map(q=>q.clone().multiply(turn)));
  }
 }
}
// Markers were mixed up for a moment in some takes: a joint turns more than 100 degrees in one frame.
const fault=c=>{for(const [n,l] of c.turns)for(let i=1;i<l.length;i++)if(angle(l[i-1],l[i])>1.75)return n+' at frame '+i};
// Bridge a short stretch, in seconds of the take.
function mend(c,[a,b]){
 a=Math.round(a*FPS);b=Math.round(b*FPS);
 mapTurns(c,l=>l.map((q,i)=>i>a&&i<b?l[a].clone().slerp(l[b],T.MathUtils.smoothstep(i,a,b)):q));
}
export function build(recipe,read){
 const out={};
 for(const [id,r] of Object.entries(recipe.moves)){
  const raw=read(r.file),n=raw.lift.length-1;
  for(const range of r.mend||[])mend(raw,range);
  let range=r.cut?r.cut.map(s=>Math.min(n,Math.round(s*FPS))):[0,n];
  if(r.loop)range=findLoop(raw,range,r.loop.map(s=>Math.round(s*FPS)));
  else if(!r.cut)range=trim(raw,r.trim);
  const c=cut(raw,...range),bad=fault(c);
  if(bad)throw Error(id+': broken recording, '+bad);
  if(r.speed){const m=Math.round((c.lift.length-1)/r.speed);resample(c,m)}
  const face=front(c,r.face);if(r.turn)face.premultiply(new Q().setFromAxisAngle(new V(0,1,0),r.turn*Math.PI/180));mapTurns(c,l=>l.map(q=>q.premultiply(face)));
  const start=c.move[0].clone();
  c.move=c.move.map(v=>v.sub(start).applyQuaternion(face));
  smooth(c,r.smooth??.9);
  hands(c,r.hands||'loose');
  closeLoop(c,r.blend??(r.loop?12:10));
  // A dancer moves around the middle of the stage. A fighter starts and ends on the same spot.
  if(r.loop){const mid=new T.Box3().setFromPoints(c.move).getCenter(new V());for(const v of c.move){v.x-=mid.x;v.z-=mid.z}}
  c.range=range.map(f=>+(f/FPS).toFixed(2));out[id]=c;
 }
 return out;
}
function resample(c,m){
 const last=c.lift.length-1,at=i=>{const f=i*last/m,k=Math.min(last-1,Math.floor(f));return [k,f-k]},all=Array.from({length:m+1},(_,i)=>at(i));
 mapTurns(c,l=>all.map(([k,f])=>l[k].clone().slerp(l[k+1],f)));
 c.move=all.map(([k,f])=>c.move[k].clone().lerp(c.move[k+1],f));c.lift=all.map(([k,f])=>c.lift[k]*(1-f)+c.lift[k+1]*f);
}
