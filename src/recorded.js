/* Human Studio Community · Original code © 2026 Bui Cong Nguyen · SolluxLabs.com
 * SPDX-License-Identifier: MPL-2.0
 * This Source Code Form is subject to the terms of the Mozilla Public
 * License, v. 2.0. If a copy of the MPL was not distributed with this
 * file, You can obtain one at https://mozilla.org/MPL/2.0/. */
// Recorded dances and fighting moves. One small file (tools/moves/pack.mjs) serves every character:
// it holds how far each joint turns away from its rest pose, seen in the frame of the body.
import * as T from 'three';
import {skinHelpers} from './skin-helpers.js';
import {closedHand} from './fist.js';
import {CONTACTS} from './contacts.js';
const END={Arm:'ForeArm',ForeArm:'Hand',Hand:'HandMiddle1',UpLeg:'Leg',Leg:'Foot',Foot:'ToeBase'};
const SIDES=['Left','Right'];
const FEET=['LeftFoot','LeftToeBase','RightFoot','RightToeBase'];

export function readPack(bytes){
 const line=bytes.indexOf(10),head=JSON.parse(new TextDecoder().decode(bytes.subarray(0,line)));
 if(head.format!=='hs-actions/3')throw Error('Unknown motion file');
 // Low bytes of all numbers, then high bytes. Each number is a step from the frame before.
 const data=bytes.subarray(line+1),half=data.length/2,turns=new Int16Array(half);
 let from=0,start=0;
 for(const clip of Object.values(head.clips)){
  const n=clip.frames+1;
  clip.turns=turns;clip.start=start;clip.seconds=clip.frames/head.fps;
  for(let j=0;j<head.joints.length;j++,start+=4*n)for(let k=0;k<4;k++)for(let i=0,sum=0;i<n;i++,from++){
   sum+=(data[from]|data[from+half]<<8)<<16>>16;
   turns[start+4*i+k]=sum;
  }
 }
 if(from!==half)throw Error('Incomplete motion file');
 for(const clip of Object.values(head.clips))for(const n in clip.fingers)clip.fingers[n]=new T.Quaternion(...clip.fingers[n]).normalize();
 return {...head,turns};
}

// How far a dancer has moved over the floor, in the scene.
const from=new T.Vector3();
export function travelled(actor,out){
 const hips=actor.joints.get('Hips')[0];
 hips.parent.updateWorldMatrix(true,false);
 out.copy(hips.position).applyMatrix4(hips.parent.matrixWorld).sub(from.copy(actor.home).applyMatrix4(hips.parent.matrixWorld));
 out.y=0;return out;
}
// The camera leaves small steps alone and goes along with long ways.
export const along=(way,loose=.5)=>way.multiplyScalar(way.length()/(way.length()+loose));
export function recorded(actor,pack){
 const {joints}=actor,order=[],still=new Map(),rests=new Map();
 const id=new T.Quaternion(),q=new T.Quaternion(),b=new T.Quaternion(),v=new T.Vector3(),helpers=skinHelpers(actor);
 const hips=joints.get('Hips')[0];
 // Parents come before children.
 hips.traverse(bone=>{
  const entry=joints.get(bone.name);
  if(entry?.[0]!==bone)return;
  still.set(bone,(still.get(bone.parent)||id).clone().multiply(entry[1]));
  if(!/Eye$|(Joint|Root|Twist|Tip)$/.test(bone.name))order.push({bone,rest:entry[1],row:pack.joints.indexOf(bone.name),hand:/^(Left|Right)Hand(?=.)/.exec(bone.name)?.[0],now:new T.Quaternion()});
 });
 // Our people rest in an A-pose and the recordings start from a T-pose. Match the direction of
 // arms and legs first, or every arm would hang too low by the difference.
 const matched=clip=>{
  const key=JSON.stringify(clip.next);
  if(!rests.has(key)){
   const own=new Map();
   rests.set(key,order.map(({bone,rest})=>{
    const start=(own.get(bone.parent)||id).clone().multiply(rest),goal=clip.next[bone.name];
    const next=goal&&joints.get(/Hand.+[12]$/.test(bone.name)?bone.name.slice(0,-1)+(+bone.name.at(-1)+1):bone.name.replace(/(Fore)?Arm$|Hand$|(Up)?Leg$|Foot$/,m=>END[m]))?.[0];
    if(next)start.premultiply(q.setFromUnitVectors(v.copy(next.position).applyQuaternion(start).normalize(),new T.Vector3(...goal)));
    // Files of visitors also say where the palm looks. The forearm turns with it, not only the wrist.
    const side=/^(Left|Right)(Fore|Hand$)/.exec(bone.name)?.[1];if(side&&clip.palm?.[side+'Hand']&&goal)roll(start,bone,side,clip);
    own.set(bone,start);return start;
   }));
  }
  return rests.get(key);
 };
 // Turn a forearm or a hand around itself until the way from the index to the little finger is the one of the file.
 const roll=(start,bone,side,clip)=>{
  const hand=joints.get(side+'Hand')[0],at=n=>{const out=new T.Vector3();for(let b=joints.get(side+'Hand'+n)[0];b!==hand;b=b.parent)out.applyQuaternion(joints.get(b.name)[1]).add(b.position);return out},way=new T.Vector3(...clip.next[side+'Hand']),own=start.clone();
  if(bone!==hand){own.multiply(still.get(bone).clone().invert()).multiply(still.get(hand));own.premultiply(q.setFromUnitVectors(v.copy(at('Middle1')).applyQuaternion(own).normalize(),way))}
  const now=at('Pinky1').sub(at('Index1')).applyQuaternion(own).projectOnPlane(way),want=new T.Vector3(...clip.palm[side+'Hand']).projectOnPlane(way);
  start.premultiply(q.setFromAxisAngle(bone===hand?way:v.set(...clip.next[bone.name]),Math.atan2(now.clone().cross(want).dot(way),now.dot(want))));
 };
 // Hands before the match with our rest pose. Fingers start from here.
 let stands=1;
 const palms={LeftHand:new T.Quaternion(),RightHand:new T.Quaternion()};
 const world=new Map(order.map(o=>[o.bone,o.now]));
 // Where a foot is below the hips. Only the leg joints are needed for that.
 const drop=(name,world)=>{
  let y=0;
  for(let bone=joints.get(name)[0];bone!==hips;bone=bone.parent)y+=v.copy(bone.position).applyQuaternion(world.get(bone.parent)).y;
  return y;
 };
 // Where a joint is, from the turns alone.
 const place=(name,out)=>{
  out.copy(hips.position);
  for(let bone=joints.get(name)[0];bone!==hips;bone=bone.parent)out.add(v.copy(bone.position).applyQuaternion(world.get(bone.parent)));
  return out;
 };
 // A smooth curve through the frames. Straight lines between them make every hand twitch.
 const curve=(n,i,k,open)=>{
  const at=j=>open?T.MathUtils.clamp(j,0,n):((j%n)+n)%n,k2=k*k,k3=k2*k;
  return [[at(i-1),(-k+2*k2-k3)/2],[at(i),(2-5*k2+3*k3)/2],[at(i+1),(k+4*k2-3*k3)/2],[at(i+2),(k3-k2)/2]];
 };
 // Moves with fists close the hand the way this person's fingers bend.
 const closed=new Map(),hand=(side,kind)=>{const k=side+kind;if(!closed.has(k))closed.set(k,closedHand(joints,side,kind));return closed.get(k)};
 const fists=clip=>clip.fist??=Math.abs(clip.fingers.LeftHandMiddle2?.w??1)<.7;
 const mix=(list,row,size,n)=>row.reduce((sum,[j,w])=>sum+list[size*j+n]*w,0);
 // Turn all joints and set the hips. Nothing is written to the skeleton yet, except the hips.
 const turn=(clip,row)=>{
  const {home}=actor,own=matched(clip);
  for(const [n,o] of order.entries()){
   if(o.hand&&fists(clip)&&(b.copy(hand(o.hand.slice(0,-4),'fist').get(o.bone)??o.rest))){o.now.copy(world.get(o.bone.parent)).multiply(b);continue}
   if(o.hand&&clip.fingers[o.bone.name]){o.now.copy(palms[o.hand]).multiply(clip.fingers[o.bone.name]).multiply(own[n]);continue}
   if(o.row<0){o.now.copy(world.get(o.bone.parent)||id).multiply(o.rest);continue}
   const base=clip.start+o.row*(clip.frames+1)*4;b.fromArray(clip.turns,base+row[1][0]*4);o.now.set(0,0,0,0);
   for(const [j,w] of row){
    q.fromArray(clip.turns,base+j*4);const s=q.dot(b)<0?-w:w;
    o.now.x+=q.x*s;o.now.y+=q.y*s;o.now.z+=q.z*s;o.now.w+=q.w*s;
   }
   o.now.normalize();
   palms[o.bone.name]?.copy(o.now);
   o.now.multiply(own[n]);
  }
  hips.position.set(home.x+mix(clip.move,row,3,0)*home.y,0,home.z+mix(clip.move,row,3,2)*home.y);
  // Legs differ in length. Set the height from the lower foot, so that nobody floats or sinks.
  let low=Infinity;for(const n of FEET)low=Math.min(low,drop(n,world)-drop(n,still));
  // A file of a visitor can have somebody who lies, crawls or stands on the head. Then that part is on the floor. The feet
  // carry nobody any more when they are three centimetres higher.
  if(clip.whole){
   const feet=low;for(const [n,size,up,ahead] of CONTACTS){const b=joints.get(n)[0];low=Math.min(low,home.y*(1-size)+(b===hips?0:drop(n,world))+(up||ahead?v.set(0,up*home.y,ahead*home.y).applyQuaternion(q.copy(still.get(b)).invert().premultiply(world.get(b))).y:0))}
   stands=1-T.MathUtils.smoothstep(feet-low,0,.03*home.y);
  }else stands=1;
  hips.position.y=home.y*(1+Math.max(0,mix(clip.lift,row,1,0)))-low;
 };
 // A foot that carries weight stays where it is, on every body. For each frame: how far the foot has to be
 // moved to stand still. Between two steps the foot travels from one correction to the next.
 const locks=new Map();
 const locked=clip=>{
  if(locks.has(clip))return locks.get(clip);
  const {home}=actor,size=home.y;
  const n=clip.frames,paths=[[],[]];
  // Somebody who walks on the spot has no foot that stands still.
  if(clip.free){const none=paths.map(()=>new Float32Array(2*n));locks.set(clip,none);return none}
  for(let i=0;i<n;i++){turn(clip,curve(n,i,0,clip.open));for(const [f,side] of SIDES.entries())paths[f].push(place(side+'ToeBase',new T.Vector3()))}
  const list=paths.map((path,f)=>{
   const floor=home.y+drop(SIDES[f]+'ToeBase',still),far=(a,b)=>Math.hypot(a.x-b.x,a.z-b.z),at=i=>path[clip.open?T.MathUtils.clamp(i,0,n-1):((i%n)+n)%n];
   const down=path.map((p,i)=>p.y-floor<.045*size&&far(at(i+1),at(i-1))*15<.85*size);
   const steps=[],free=down.indexOf(false),begin=clip.open||free<0?0:free;
   for(let i=begin;i<begin+n;){
    if(!down[i%n]){i++;continue}
    let to=i;const mid=at(i).clone();
    // A foot that really glides gets a new spot after a short way.
    while(to+1<begin+n&&down[(to+1)%n]&&far(at(to+1),mid)<.09*size){to++;mid.lerp(at(to),1/(to-i+1))}
    if(to-i>=2)steps.push({i,to,mid});
    i=to+1;
   }
   const out=new Float32Array(2*n);
   for(const [s,{i,to,mid}] of steps.entries()){
    for(let j=i;j<=to;j++){out[2*(j%n)]=mid.x-at(j).x;out[2*(j%n)+1]=mid.z-at(j).z}
    if(clip.open&&s+1===steps.length){for(let j=to+1;j<n;j++){out[2*j]=out[2*to];out[2*j+1]=out[2*to+1]}break}
    const next=steps[(s+1)%steps.length],end=next.i+(s+1===steps.length?n:0),a=at(to),z=at(next.i);
    for(let j=to+1;j<end;j++){
     const k=T.MathUtils.smoothstep(j,to,end);
     out[2*(j%n)]=(mid.x-a.x)*(1-k)+(next.mid.x-z.x)*k;out[2*(j%n)+1]=(mid.z-a.z)*(1-k)+(next.mid.z-z.z)*k;
    }
   }
   if(clip.open&&steps.length)for(let j=0;j<steps[0].i;j++){out[2*j]=out[2*steps[0].i];out[2*j+1]=out[2*steps[0].i+1]}
   return out;
  });
  locks.set(clip,list);return list;
 };
 const hip=new T.Vector3(),knee=new T.Vector3(),foot=new T.Vector3(),goal=new T.Vector3(),way=new T.Vector3(),pole=new T.Vector3();
 // Bend the leg so that the foot reaches its spot. The foot itself keeps its direction.
 const step=(side,x,z)=>{
  place(side+'UpLeg',hip);place(side+'Leg',knee);place(side+'Foot',foot);
  const thigh=knee.clone().sub(hip),shin=foot.clone().sub(knee),a=thigh.length(),c=shin.length();
  way.copy(foot).sub(hip);const before=way.length();way.x+=x;way.z+=z;
  // Never straighten the leg further than the dancer did, unless there is room.
  const far=Math.min(way.length(),Math.max(before,(a+c)*.998));way.normalize();
  const up=world.get(joints.get(side+'UpLeg')[0]),low=world.get(joints.get(side+'Leg')[0]);
  pole.copy(thigh).addScaledVector(way,-thigh.dot(way));
  if(pole.length()<1e-5)return;
  pole.normalize();
  const along=(a*a-c*c+far*far)/(2*far),out=Math.sqrt(Math.max(0,a*a-along*along));
  goal.copy(way).multiplyScalar(along).addScaledVector(pole,out);
  up.premultiply(q.setFromUnitVectors(thigh.normalize(),v.copy(goal).normalize()));
  goal.negate().addScaledVector(way,far);
  low.premultiply(q.setFromUnitVectors(shin.normalize(),goal.normalize()));
 };
 const play=(name,time)=>{
  const clip=pack.clips[name],lock=locked(clip),f=T.MathUtils.euclideanModulo(time/clip.seconds,1)*clip.frames,i=Math.min(clip.frames-1,Math.floor(f)),row=curve(clip.frames,i,f-i,clip.open);
  turn(clip,row);
  const steps=clip.open?row.map(([j,w])=>[Math.min(j,clip.frames-1),w]):row;
  for(const [n,side] of SIDES.entries())step(side,mix(lock[n],steps,2,0),mix(lock[n],steps,2,1));
  for(const o of order)o.bone.quaternion.copy(world.get(o.bone.parent)||id).invert().multiply(o.now);
  helpers();
 };
 // Where the hands of two people meet: how strongly, and how far apart, in hip heights.
 // The way into a touch and out of it takes a moment: longer than the recording says, and smooth.
 const eased=clip=>(clip.touch||[]).map(t=>{
  if(t.w)return t;
  const n=t.v.length/4,at=i=>clip.open?T.MathUtils.clamp(i,0,n-1):T.MathUtils.euclideanModulo(i,n-1),five=[-2,-1,0,1,2];
  const wide=Array.from({length:n},(_,i)=>Math.max(...five.map(d=>t.v[4*at(i+d)+3])));
  const soft=l=>l.map((_,i)=>five.reduce((a,d)=>a+l[at(i+d)],0)/5);
  t.w=soft(wide);return t;
 });
 play.touch=(name,time)=>{
  const clip=pack.clips[name],f=T.MathUtils.euclideanModulo(time/clip.seconds,1)*clip.frames,i=Math.min(clip.frames-1,Math.floor(f)),k=f-i;
  return eased(clip).map(({a,b,v,w})=>{const at=n=>v[4*i+n]*(1-k)+v[4*i+4+n]*k;return {a,b,way:new T.Vector3(at(0),at(1),at(2)),weight:w[i]*(1-k)+w[i+1]*k}}).filter(t=>t.weight>.001);
 };
 // A closed hand, as turns of the finger joints: a fist, or a grip with room for a stick. Or the hand of a clip.
 play.fist=(side,name='fist')=>{
  if(!pack.clips[name])return hand(side,name);
  const clip=pack.clips[name],own=matched(clip),out=new Map(),seen=new Map();
  for(const [n,o] of order.entries()){
   if(o.bone.name===side+'Hand')seen.set(o.bone,own[n]);
   if(o.hand!==side+'Hand')continue;
   // The palm has bones that the recordings do not know.
   if(!clip.fingers[o.bone.name]){seen.set(o.bone,seen.get(o.bone.parent).clone().multiply(o.rest));continue}
   const full=clip.fingers[o.bone.name].clone().multiply(own[n]);seen.set(o.bone,full);
   out.set(o.bone,seen.get(o.bone.parent).clone().invert().multiply(full));
  }
  return out;
 };
 /** How much of the weight is on the feet in the pose that was shown last: 1 for all moves of the Studio. */
 play.stands=()=>stands;
 play.closed=name=>fists(pack.clips[name]);
 // Another body shape moves the joints: measure rest directions and steps again.
 play.refresh=()=>{rests.clear();locks.clear();closed.clear()};
 return play;
}
