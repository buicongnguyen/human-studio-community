/* Human Studio Community · Original code © 2026 Bui Cong Nguyen · SolluxLabs.com
 * SPDX-License-Identifier: MPL-2.0
 * This Source Code Form is subject to the terms of the Mozilla Public
 * License, v. 2.0. If a copy of the MPL was not distributed with this
 * file, You can obtain one at https://mozilla.org/MPL/2.0/. */
// The edits between a raw take and a move of the Studio.
import * as T from 'three';
import {heading,SPOTS} from './pack.mjs';
const Q=T.Quaternion,V=T.Vector3,FPS=30,MAIN=['Hips','Spine2','Head','LeftArm','LeftForeArm','RightArm','RightForeArm','LeftUpLeg','LeftLeg','RightUpLeg','RightLeg'];
const angle=(a,b)=>2*Math.acos(Math.min(1,Math.abs(a.dot(b))));
const mapTurns=(c,fn)=>{for(const [n,list] of c.turns)c.turns.set(n,fn(list,n))};
const cut=(c,a,b)=>({next:c.next,size:c.size,spots:c.spots?.slice(a,b+1).map(l=>l.map(v=>v?.clone())),move:c.move.slice(a,b+1).map(v=>v.clone()),lift:c.lift.slice(a,b+1),turns:new Map([...c.turns].map(([n,l])=>[n,l.slice(a,b+1).map(q=>q.clone())]))});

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
export function findLoop(one,[from,to],[least,most]){
 const people=[one].flat();
 let best=[Infinity];
 const cost=(a,b)=>{
  let s=0;
  for(const c of people){
   for(const n of MAIN){
    const l=c.turns.get(n);s+=angle(l[a],l[b])**2;
    s+=(angle(l[a],l[a+2])-angle(l[b],l[b+2]))**2*4+angle(l[a+2],l[b+2])**2;
   }
   // Ending on another spot would have to be hidden by sliding feet.
   s+=(c.lift[a]-c.lift[b])**2*20+((c.move[a].x-c.move[b].x)**2+(c.move[a].z-c.move[b].z)**2)*12;
  }
  return s;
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
  const along=new V(...c.next[side+'Hand']);
  // Some skeletons end at the wrist.
  if(!along.lengthSq())along.set(...c.next[side+'ForeArm']);
  const across=new V(0,0,1),palm=new V().crossVectors(along,across).multiplyScalar(s).normalize(),bend=new V().crossVectors(palm,along).normalize();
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
// In fast flips the markers of a foot get lost for some frames. Seen from the leg, a foot cannot turn 70 degrees
// from one picture to the next. Leave those pictures out, and bend from the last good one to the next.
const PARENT={Spine:'Hips',Spine1:'Spine',Spine2:'Spine1',Neck:'Spine2',Head:'Neck'};
for(const s of ['Left','Right'])Object.assign(PARENT,{[s+'UpLeg']:'Hips',[s+'Leg']:s+'UpLeg',[s+'Foot']:s+'Leg',[s+'ToeBase']:s+'Foot',[s+'Shoulder']:'Spine2',[s+'Arm']:s+'Shoulder',[s+'ForeArm']:s+'Arm',[s+'Hand']:s+'ForeArm'});
function clean(c){
 const old=new Map([...c.turns].map(([n,l])=>[n,l.map(q=>q.clone())])),n=c.lift.length;
 for(const [j,up] of Object.entries(PARENT)){
  // Toes are the first to go. Keep them straight.
  if(/Toe/.test(j)){c.turns.set(j,c.turns.get(up).map(q=>q.clone()));continue}
  const local=old.get(j).map((q,i)=>old.get(up)[i].clone().invert().multiply(q)),jump=[];
  for(let i=1;i<n;i++)if(angle(local[i-1],local[i])>1.2)jump.push(i);
  for(let k=0;k<jump.length;){
   let e=k;while(e+1<jump.length&&jump[e+1]-jump[e]<7)e++;
   const a=Math.max(0,jump[k]-3),b=Math.min(n-1,jump[e]+2),from=local[a].clone(),to=local[b].clone();
   for(let i=a;i<=b;i++)local[i].copy(from).slerp(to,T.MathUtils.smoothstep(i,a,b));
   k=e+1;
  }
  c.turns.set(j,local.map((q,i)=>c.turns.get(up)[i].clone().multiply(q)));
 }
 for(const [n] of c.turns)if(/Hand./.test(n))c.turns.set(n,c.turns.get(n.replace(/Hand.*/,'Hand')).map(q=>q.clone()));
}
// A foot seen from its own leg: how far it turns in or out, points down, and tips to the side. In fast flips the
// markers of a foot get lost, and the recording then shows it back to front. Those pictures are left out: between
// two good ones the foot goes straight from one to the other, and in long gaps it is level under an upright leg and
// hangs loose otherwise. What is left stays inside what an ankle can do.
const soft=(v,lo,hi,room=12)=>v>hi-room?hi-room*Math.exp(-(v-hi+room)/room):v<lo+room?lo+room*Math.exp((v-lo-room)/room):v;
export const ANKLE={turn:[-38,38],point:[-34,56],tip:[-22,22]};
function feet(c){
 const D=180/Math.PI,X=new V(1,0,0),Y=new V(0,1,0),Z=new V(0,0,1),n=c.lift.length,q=new Q();
 const made=(turn,point,tip)=>new Q().setFromAxisAngle(Y,turn/D).multiply(q.setFromAxisAngle(X,point/D)).multiply(q.setFromAxisAngle(Z,tip/D));
 const seen=d=>{
  const f=Z.clone().applyQuaternion(d),turn=Math.atan2(f.x,f.z)*D,point=Math.asin(T.MathUtils.clamp(-f.y,-1,1))*D,rest=made(turn,point,0).invert().multiply(d);
  let tip=2*Math.atan2(rest.z,rest.w)*D;if(tip>180)tip-=360;if(tip<-180)tip+=360;
  return [turn,point,tip];
 };
 for(const s of ['Left','Right']){
  const down=new Q().setFromUnitVectors(new V(0,-1,0),new V(...c.next[s+'Leg']).normalize()),foot=c.turns.get(s+'Foot'),toe=c.turns.get(s+'ToeBase');
  const shin=c.turns.get(s+'Leg').map(t=>t.clone().multiply(down)),d=foot.map((t,i)=>shin[i].clone().invert().multiply(t));
  const odd=d.map(t=>{const [turn,point,tip]=seen(t);return Math.abs(turn)>55||point>70||point<-52||Math.abs(tip)>50}),bad=odd.map((_,i)=>odd.slice(Math.max(0,i-2),i+3).some(Boolean));
  // A few good pictures between bad ones are luck.
  for(let i=0;i<n;){let e=i;while(e<n&&bad[e]===bad[i])e++;if(!bad[i]&&e-i<5&&(i||e<n))bad.fill(true,i,e);i=e}
  if(bad.filter(Boolean).length>n*.7)bad.fill(true);
  const guess=i=>{
   const up=Y.clone().applyQuaternion(shin[i]),f=Z.clone().applyQuaternion(shin[i]).setY(0).normalize(),level=shin[i].clone().invert().multiply(new Q().setFromAxisAngle(Y,Math.atan2(f.x,f.z)));
   return made(0,18,0).slerp(level,T.MathUtils.smoothstep(up.y,.55,.85));
  };
  for(let i=0;i<n;){
   if(!bad[i]){i++;continue}
   let e=i;while(e<n&&bad[e])e++;
   const a=i?d[i-1].clone():null,b=e<n?d[e].clone():null;
   for(let k=i;k<e;k++){
    const g=guess(k),t=a&&b?a.clone().slerp(b,T.MathUtils.smoothstep(k,i-1,e)):(a||b||g).clone();
    d[k].copy(t.slerp(g,T.MathUtils.smoothstep(Math.min(a?k-i+1:99,b?e-k:99),1,8)));
   }
   i=e;
  }
  d.forEach((t,i)=>{
   const [turn,point,tip]=seen(t),bend=foot[i].clone().invert().multiply(toe[i]),next=shin[i].clone().multiply(made(soft(turn,...ANKLE.turn),soft(point,...ANKLE.point),soft(tip,...ANKLE.tip)));
   if(bad[i])bend.identity();
   const far=angle(bend,new Q())*D;
   foot[i]=next;toe[i]=next.clone().multiply(new Q().slerp(bend.w<0?bend.set(-bend.x,-bend.y,-bend.z,-bend.w):bend,far>1?soft(far,-99,38)/far:1));
  });
 }
 return c;
}
// Bridge a short stretch, in seconds of the take.
function mend(c,[a,b]){
 a=Math.round(a*FPS);b=Math.round(b*FPS);
 mapTurns(c,l=>l.map((q,i)=>i>a&&i<b?l[a].clone().slerp(l[b],T.MathUtils.smoothstep(i,a,b)):q));
}
export function build(recipe,source){
 const read=(...a)=>feet(source(...a));
 const out={};
 for(const [id,r] of Object.entries(recipe.moves)){
  const raw=read(r.file,r.fps),n=raw.lift.length-1;
  for(const range of r.mend||[])mend(raw,range);
  let range=r.cut?r.cut.map(s=>Math.min(n,Math.round(s*FPS))):[0,n];
  if(r.loop)range=findLoop(raw,range,r.loop.map(s=>Math.round(s*FPS)));
  else if(!r.cut)range=trim(raw,r.trim);
  const c=cut(raw,...range);if(r.clean)clean(c);const bad=fault(c);
  if(bad)throw Error(id+': broken recording, '+bad);
  if(r.speed){const m=Math.round((c.lift.length-1)/r.speed);resample(c,m)}
  const face=front(c,r.face);if(r.turn)face.premultiply(new Q().setFromAxisAngle(new V(0,1,0),r.turn*Math.PI/180));mapTurns(c,l=>l.map(q=>q.premultiply(face)));
  const start=c.move[0].clone();
  c.move=c.move.map(v=>v.sub(start).applyQuaternion(face));
  smooth(c,r.smooth??.9);
  hands(c,r.hands||'loose');
  // A flip lands somewhere else. It starts again from the beginning instead of sliding back.
  if(r.open)c.open=true;else closeLoop(c,r.blend??(r.loop?12:10));
  // A dancer moves around the middle of the stage. A fighter starts and ends on the same spot.
  if(r.loop||r.open){const mid=new T.Box3().setFromPoints(c.move).getCenter(new V());for(const v of c.move){v.x-=mid.x;v.z-=mid.z}}
  c.range=range.map(f=>+(f/FPS).toFixed(2));out[id]=c;
 }
 return out;
}
// Leave out the way over the floor. It goes while the body travels, so standing feet do not slide.
function stay(c){
 const run=[0];for(let i=1;i<c.move.length;i++)run.push(run[i-1]+Math.max(0,Math.hypot(c.move[i].x-c.move[i-1].x,c.move[i].z-c.move[i-1].z)-.002));
 const last=run.at(-1)||1,a=c.move[0].clone(),way=c.move.at(-1).clone().sub(a);
 c.move.forEach((v,i)=>v.sub(a).addScaledVector(way,-run[i]/last));
}
const spin=(c,q)=>{mapTurns(c,l=>l.map(p=>p.premultiply(q)));c.move.forEach(v=>v.applyQuaternion(q));c.spots?.forEach(l=>l.forEach(v=>v?.applyQuaternion(q)))};
const yaw=a=>new Q().setFromAxisAngle(new V(0,1,0),a);
// Two people. `a` and `b` are either one take recorded together, or two takes put opposite each other.
export function buildPairs(recipe,source){
 const read=(...a)=>feet(source(...a));
 const out={};
 for(const [id,r] of Object.entries(recipe.pairs||{})){
  const two=r.stage?staged(r,read):together(r,read);
  two.forEach((c,k)=>{
   const bad=fault(c);if(bad)throw Error(id+': broken recording, '+bad);
   smooth(c,r.smooth??.9);hands(c,r.hands||'loose');
   if(r.loop||r.stage)closeLoop(c,12);else c.open=true;
   out[id+(k?'~2':'')]=c;
  });
 }
 return out;
}
function together(r,read){
 let two=[read(r.a,r.fps),read(r.b,r.fps)];
 const size=(two[0].size+two[1].size)/2,n=Math.min(...two.map(c=>c.lift.length))-1;
 // One scale for both, so that hands still meet.
 for(const c of two){const k=c.size/size;c.move.forEach(v=>v.multiplyScalar(k));c.spots.forEach(l=>l.forEach(v=>v.multiplyScalar(k)))}
 let range=r.cut.map(s=>Math.min(n,Math.round(s*FPS)));
 if(r.loop)range=findLoop(two,range,r.loop.map(s=>Math.round(s*FPS)));
 two=two.map(c=>cut(c,...range));if(r.clean)two.forEach(clean);two.forEach(c=>c.range=range.map(f=>+(f/FPS).toFixed(2)));
 // The first person stands on the left, the second on the right.
 const [a,b]=two,line=new V(),mid=new V();
 const m=Math.min(a.move.length,r.face?Math.round(r.face*FPS):1e9);
 for(let i=0;i<a.move.length;i++){if(i<m)line.add(b.move[i]).sub(a.move[i]);mid.add(a.move[i]).add(b.move[i])}
 mid.divideScalar(2*a.move.length);mid.y=0;
 const q=yaw(Math.atan2(line.z,line.x)+(r.turn||0)*Math.PI/180);
 for(const c of two){c.move.forEach(v=>v.sub(mid));c.spots.forEach(l=>l.forEach(v=>v.sub(mid)));spin(c,q)}
 // Hands that touch the other person keep their place on the other person, whoever performs it.
 a.touch=[];
 SPOTS.forEach((n,i)=>SPOTS.forEach((o,k)=>{
  if(i>1&&k>1||r.only&&(n!==r.only||o!==r.only))return;
  const v=a.spots.map((l,f)=>{const d=l[i].clone().sub(b.spots[f][k]),far=d.length(),w=1-T.MathUtils.smoothstep(far,...(r.near||[.3,.4]));if(far>.25)d.setLength(.25);return [d.x,d.y,d.z,w]});
  // Both ends of a repeating move have to agree.
  if(v.some(x=>x[3]>.5))a.touch.push({a:n,b:o,v:v.flat().map(x=>Math.round(x*1e3)/1e3)});
 }));
 return two;
}
function staged(r,read){
 const n=Math.round(r.seconds*FPS),ease=6;
 return ['a','b'].map((side,k)=>{
  const part=r[side],raw=read(part.file,part.fps),whole=part.loop?findLoop(raw,[0,raw.lift.length-1],part.loop.map(s=>Math.round(s*FPS))):part.cut.map(s=>Math.round(s*FPS));
  const base=cut(raw,...whole);spin(base,front(base,'head'));stay(base);
  if(part.loop)closeLoop(base,12);
  const len=base.lift.length-1,c={next:base.next,range:[0,r.seconds],move:[],lift:[],turns:new Map([...base.turns].map(([j])=>[j,[]]))};
  for(let i=0;i<=n;i++){const f=part.loop?(i+(k?9:0))%len:Math.min(len,i);c.move.push(base.move[f].clone());c.lift.push(base.lift[f]);for(const [j,l] of base.turns)c.turns.get(j).push(l[f].clone())}
  // `land` is the moment of the hit in the take, `when` the same moment in the scene.
  for(const act of part.acts||[]){
   const take=read(act.file),last=take.lift.length-1,start=Math.max(0,Math.round((act.land-(act.before??.65))*FPS)),t=cut(take,start,Math.min(last,Math.round((act.land+(act.after??.8))*FPS)));spin(t,front(t,'head'));stay(t);
   const m=t.lift.length-1,from=Math.round(act.when*FPS)-Math.round(act.land*FPS)+start;
   if(from<0||from+m>n)throw Error(act.file+' does not fit');
   for(let i=0;i<=m;i++){
    const w=T.MathUtils.smoothstep(i,0,ease)*(1-T.MathUtils.smoothstep(i,m-ease,m)),f=from+i;
    c.move[f].lerp(t.move[i],w);c.lift[f]+=(t.lift[i]-c.lift[f])*w;for(const [j,l] of t.turns)c.turns.get(j)[f].slerp(l[i],w);
   }
  }
  spin(c,yaw(k?-Math.PI/2:Math.PI/2));
  c.move.forEach(v=>v.x+=(k?.5:-.5)*r.gap);
  return c;
 });
}
function resample(c,m){
 const last=c.lift.length-1,at=i=>{const f=i*last/m,k=Math.min(last-1,Math.floor(f));return [k,f-k]},all=Array.from({length:m+1},(_,i)=>at(i));
 mapTurns(c,l=>all.map(([k,f])=>l[k].clone().slerp(l[k+1],f)));
 c.move=all.map(([k,f])=>c.move[k].clone().lerp(c.move[k+1],f));c.lift=all.map(([k,f])=>c.lift[k]*(1-f)+c.lift[k+1]*f);
}
