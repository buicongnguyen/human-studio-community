/* Human Studio Community · Original code © 2026 Bui Cong Nguyen · SolluxLabs.com
 * SPDX-License-Identifier: MPL-2.0
 * This Source Code Form is subject to the terms of the Mozilla Public
 * License, v. 2.0. If a copy of the MPL was not distributed with this
 * file, You can obtain one at https://mozilla.org/MPL/2.0/. */
// Reads recordings, and writes them as one small file for every character of the Studio.
// Two kinds of files work:
//   .bvh  Ohio State recordings of real people (needs the Stand take of the same person)
//   .fbx  armatures with Mixamo bone names, 30 fps, and rest-pose.fbx next to them
import {readFileSync} from 'node:fs';
import {gzipSync} from 'node:zlib';
import {join,dirname} from 'node:path';
import * as T from 'three';
globalThis.window??=globalThis;globalThis.self??=globalThis;
globalThis.document??={createElementNS:()=>({}),createElement:()=>({})};
const {FBXLoader}=await import('three/addons/loaders/FBXLoader.js');
const {BVHLoader}=await import('three/addons/loaders/BVHLoader.js');
const plain=n=>n.split(/[|:]/).pop().replace(/^mixamorig\d*_?/i,'');
const FEET=['LeftFoot','LeftToeBase','RightFoot','RightToeBase'],FPS=30,UNIT=4096;
const FINGERS=['Thumb','Index','Middle','Ring','Pinky'].flatMap(f=>[1,2,3].map(i=>f+i));
export const JOINTS=['Hips','Spine','Spine1','Spine2','Neck','Head',...['Left','Right'].flatMap(s=>['UpLeg','Leg','Foot','ToeBase','Shoulder','Arm','ForeArm','Hand',...FINGERS.map(f=>'Hand'+f)].map(n=>s+n))];
// Where people touch each other.
export const SPOTS=['LeftHand','RightHand','LeftArm','RightArm'];
const round=(v,n)=>Math.round(v*n)/n,Q=T.Quaternion,V=T.Vector3,UP=new V(0,1,0);
const at=b=>b.getWorldPosition(new V()),turn=b=>b.getWorldQuaternion(new Q());
// Where each arm and leg part points while the source stands in its reference pose.
const next=named=>Object.fromEntries(['Left','Right'].flatMap(side=>[['Arm','ForeArm'],['ForeArm','Hand'],['Hand','HandMiddle1'],['UpLeg','Leg'],['Leg','Foot']].map(([a,b])=>{
 const end=named.get(side+b)||named.get(side+a).children[0];
 return [side+a,at(end).sub(at(named.get(side+a))).normalize().toArray().map(v=>round(v,1e4))];
})));
export const heading=q=>{const y=new Q(0,q.y,0,q.w);return y.lengthSq()<1e-9?y.identity():y.normalize()};
const cache=new Map(),once=(key,make)=>{if(!cache.has(key))cache.set(key,make());return cache.get(key)};

function openFbx(path){
 const root=new FBXLoader().parse(readFileSync(path).buffer.slice(0),''),named=new Map();
 root.traverse(o=>{if(o.isBone)named.set(plain(o.name),o)});
 root.updateMatrixWorld(true);
 return {root,named,hips:named.get('Hips'),clip:root.animations[0]};
}
// Some takes say 120 pictures per second but fall as if they had 60. Then the recipe gives the real number.
function openBvh(path,fps){
 const text=readFileSync(path,'utf8'),{skeleton,clip}=new BVHLoader().parse(text),root=new T.Group();root.add(skeleton.bones[0]);
 if(fps){const k=1/fps/+/Frame Time:\s*(\S+)/.exec(text)[1];for(const t of clip.tracks)t.times=t.times.map(v=>v*k);clip.duration*=k}
 const named=new Map(skeleton.bones.filter(b=>b.name!=='ENDSITE').map(b=>[b.name,b]));
 root.updateMatrixWorld(true);
 return {root,named,hips:named.get('Hips'),clip};
}
// Every frame as world turns and world places.
function frames({root,named,clip}){
 const mixer=new T.AnimationMixer(root),action=mixer.clipAction(clip);action.setLoop(T.LoopOnce);action.clampWhenFinished=true;action.play();
 const n=Math.max(1,Math.round(clip.duration*FPS)),list=[];
 for(let i=0;i<=n;i++){
  mixer.setTime(Math.min(clip.duration,i/FPS));root.updateMatrixWorld(true);
  list.push({hips:at(named.get('Hips')),spots:SPOTS.map(n=>named.has(n)?at(named.get(n)):null),feet:FEET.map(f=>at(named.get(f)).y),turns:new Map([...named].map(([k,b])=>[k,turn(b)]))});
 }
 return list;
}
// One take in the form of the Studio: how far each joint turns away from a person who stands
// straight, the way of the hips in hip heights, and how high the lower foot is above the floor.
export function read(folder,file,fps){
 const path=join(folder,file);
 if(/\.fbx$/i.test(file)){
  const rest=once(dirname(path),()=>{const r=openFbx(join(dirname(path),'rest-pose.fbx'));return {next:next(r.named),home:at(r.hips),feet:FEET.map(f=>at(r.named.get(f)).y),turns:new Map([...r.named].map(([k,b])=>[k,turn(b).invert()]))}});
  const list=frames(openFbx(path)),size=rest.home.y;
  return {next:rest.next,move:list.map(f=>f.hips.divideScalar(size)),lift:list.map(f=>Math.min(...f.feet.map((y,k)=>y-rest.feet[k]))/size),
   turns:new Map(JOINTS.map(n=>[n,list.map(f=>f.turns.get(n).multiply(rest.turns.get(n)))]))};
 }
 const take=openBvh(path,fps),aims=next(take.named),list=frames(take),fingers=n=>/Hand./.test(n);
 if(take.named.has('LowerBack')){
  // Carnegie Mellon. The rest pose has straight arms and open legs. The floor is where each foot
  // joint is when it stands: near its lowest place. The feet are level at those moments too.
  const low=k=>list.map(f=>f.feet[k]).sort((a,b)=>a-b)[Math.floor(list.length*.08)],floor=FEET.map((_,k)=>low(k));
  const size=['LeftLeg','LeftFoot'].reduce((s,n)=>s+take.named.get(n).position.length(),0)-take.named.get('LeftUpLeg').position.y+floor[0];
  FEET.forEach((n,k)=>{
   const up=new V();for(const f of list)if(f.feet[k]<floor[k]+size*.012)up.add(UP.clone().applyQuaternion(f.turns.get(n).clone().invert()));
   const level=new Q().setFromUnitVectors(UP,up.normalize());for(const f of list)f.turns.get(n).multiply(level);
  });
  const from={Spine:'LowerBack',Spine1:'Spine',Spine2:'Spine1',Neck:'Neck1'};
  return {next:aims,size,spots:list.map(f=>f.spots.map(v=>v.divideScalar(size))),move:list.map(f=>f.hips.divideScalar(size)),lift:list.map(f=>Math.min(...f.feet.map((y,k)=>y-floor[k]))/size),
   turns:new Map(JOINTS.map(n=>[n,list.map(f=>f.turns.get(from[n]||(fingers(n)?n.replace(/Hand.*/,'Hand'):n)).clone())]))};
 }
 // Ohio State. These skeletons rest in a scrambled pose. Use how the person really stands, in the
 // Stand take, as the reference for every joint, for the hip height and for the floor.
 const who=file.split('/').pop().split('_')[0],stand=once(who,()=>{
  const still=openBvh(join(folder,dirname(file),who==='Male2'?'Male2_A1_Stand.bvh':'Female1_A01_Stand.bvh')),list=frames(still),mean=k=>list.reduce((s,f)=>s+k(f),0)/list.length;
  const mixer=new T.AnimationMixer(still.root);mixer.clipAction(still.clip).play();mixer.setTime(still.clip.duration/2);still.root.updateMatrixWorld(true);
  const left=at(still.named.get('LeftUpLeg')).sub(at(still.named.get('RightUpLeg'))),face=new Q().setFromAxisAngle(UP,-Math.atan2(left.z,left.x)),back=face.clone().invert();
  const goal=next(still.named);for(const n in goal)goal[n]=new V(...goal[n]).applyQuaternion(back).toArray().map(v=>round(v,1e4));
  return {size:mean(f=>f.hips.y),feet:FEET.map((_,k)=>mean(f=>f.feet[k])),next:goal,fix:new Map([...still.named].map(([n,b])=>[n,turn(b).invert().multiply(face)]))};
 });
 for(const f of list)for(const [n,q] of f.turns)q.multiply(stand.fix.get(n));
 const pick=n=>{
  if(n==='Spine1')return f=>f.turns.get('Spine').clone().slerp(f.turns.get('Spine1'),.5);
  if(n==='Spine2')return f=>f.turns.get('Spine1').clone();
  return f=>f.turns.get(fingers(n)?n.replace(/Hand.*/,'Hand'):n).clone();
 };
 return {next:stand.next,move:list.map(f=>f.hips.divideScalar(stand.size)),lift:list.map(f=>Math.min(...f.feet.map((y,k)=>y-stand.feet[k]))/stand.size),turns:new Map(JOINTS.map(n=>[n,list.map(pick(n))]))};
}
export function encode(clips){
 const joints=JOINTS.filter(n=>!/Hand./.test(n)),head={format:'hs-actions/3',fps:FPS,unit:UNIT,joints,clips:{}},data=[];
 for(const [id,c] of Object.entries(clips)){
  head.clips[id]={frames:c.lift.length-1,next:c.next,move:c.move.flatMap(v=>v.toArray().map(x=>round(x,1e4))),lift:c.lift.map(v=>round(v,1e4)),...(c.open?{open:true}:{}),...(c.touch?.length?{touch:c.touch}:{})};
  // Fingers keep their place on the hand for a whole move, so one turn is enough for each.
  head.clips[id].fingers=Object.fromEntries(JOINTS.filter(n=>/Hand./.test(n)).map(n=>[n,c.turns.get(n.replace(/Hand.*/,'Hand'))[0].clone().invert().multiply(c.turns.get(n)[0]).normalize().toArray().map(v=>round(v,1e3))]));
  for(const n of joints){
   let last;const rows=[];
   for(const q of c.turns.get(n)){
    // The same turn has two signs. Keep neighbors on one side, so they can be blended.
    if(last&&last.dot(q)<0)q.set(-q.x,-q.y,-q.z,-q.w);last=q;
    rows.push(q.toArray().map(v=>Math.round(v*UNIT)));
   }
   // Steps between frames are small numbers, and small numbers pack well.
   for(let k=0;k<4;k++)rows.forEach((r,i)=>data.push(r[k]-(rows[i-1]?.[k]??0)));
  }
 }
 // First all low bytes, then all high bytes.
 const raw=Buffer.from(Int16Array.from(data).buffer),planes=Buffer.alloc(raw.length);
 raw.forEach((v,i)=>{planes[(i>>1)+(i&1)*data.length]=v});
 return gzipSync(Buffer.concat([Buffer.from(JSON.stringify(head)+'\n'),planes]),{level:9});
}
