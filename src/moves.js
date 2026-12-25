/* Human Studio Community · Original code © 2026 Bui Cong Nguyen · SolluxLabs.com
 * SPDX-License-Identifier: MPL-2.0
 * This Source Code Form is subject to the terms of the Mozilla Public
 * License, v. 2.0. If a copy of the MPL was not distributed with this
 * file, You can obtain one at https://mozilla.org/MPL/2.0/. */
import {routine,packFile,coupleFile} from './actions.js';
import {isEmbrace,fingersOf} from './embrace.js';
import {readPack,recorded} from './recorded.js';
import {skinHelpers} from './skin-helpers.js';
import {lookup} from './catalog.js';
import * as T from 'three';
import {unpack,fitBody} from './body.js';
import {clearance} from './clearance.js';
import {gait} from './gait.js';
import {readHands,handFile,handWearer,handAt,ownHand,isOwn,blend} from './hands.js';
import {signer} from './signs.js';
let hands;
const fingers=()=>hands??=unpack(handFile).then(readHands).catch(e=>{hands=null;throw e});
// One recording serves everybody, so load it once. Try again after a failure.
let pack;
const recording=()=>pack??=Promise.all([packFile,coupleFile].map(f=>unpack(f).then(readPack))).then(([a,b])=>({...a,clips:{...a.clips,...b.clips}})).catch(e=>{pack=null;throw e});
export async function prepare(actor,src){
 const [body,tracks,moves,handPack]=await Promise.all([
   unpack(lookup(src).body),unpack(lookup(src).moves),recording(),fingers()
 ]);
 actor.home=actor.joints.get('Hips')[0].position.clone();
 actor.fit=fitBody(actor,body,src);
 const target=new T.Group(),copies=[];
 for(const [b,q] of actor.joints.values()){
   const copy=new T.Object3D();copy.name=b.name;copy.position.copy(b.position);copy.quaternion.copy(q);
   target.add(copy);copies.push([b,copy]);
 }
 const mixer=new T.AnimationMixer(target),actions={};
 const hips=actor.joints.get('Hips')[0],origin=actor.home.clone();
 const rest=new Map();
 for(const [name,[b,q]] of actor.joints)rest.set(name,q);
 for(const [id,channels] of Object.entries(JSON.parse(new TextDecoder().decode(tracks)))){
   const list=[];
   for(const [name,type,times,values] of channels){
     if(!rest.has(name)||name.endsWith('Eye'))continue;
     const rotation=type==='rotation';
     const Track=rotation?T.QuaternionKeyframeTrack:T.VectorKeyframeTrack;
     list.push(new Track(name+(rotation?'.quaternion':'.position'),times,values));
   }
   actions[id]=mixer.clipAction(new T.AnimationClip(id,-1,list));
 }
 const perform=recorded(actor,moves),helpers=skinHelpers(actor),clear=clearance(actor);
 const wear=handWearer(actor.joints,handPack),still=new Map();
 const steps=gait(actor,/^m/.test(src)),stepping={Walk:false,Run:true};
 actor.steps=steps;
 // Explore goes from one move to the next without a cut: fade from the last picture of the old one.
 const seen=new Map(),spot=new T.Vector3(),away=new T.Vector3();let fade=0,moving;
 actor.touch=(name,time)=>perform.touch(routine(name).id,time);
 actor.fist=(side,kind)=>perform.fist(side,kind);
 // Call this after an arm was moved by hand.
 actor.settle=helpers;
 /** Takes hands out of the hips and the thighs. The shoulders of natural.js change where a hand is. */
 actor.clear=()=>clear?.apply();
 /** Turns one joint around an axis of the body. */
 actor.lean=(name,axis,angle)=>{
  const b=actor.joints.get(name)[0];b.parent.getWorldQuaternion(parent);actor.model.getWorldQuaternion(world);
  turn.setFromAxisAngle(goal.copy(axis).applyQuaternion(world),angle);
  b.quaternion.premultiply(turn.premultiply(world.copy(parent).invert()).multiply(parent));b.updateWorldMatrix(false,true);
 };
 const sign=signer(actor,handPack,wear);
 // Between an easy hand and a fist: a little curled for a walk, half closed for a run.
 let grips;
 const curl=fast=>{
  grips??=['Left','Right'].flatMap(side=>{const fist=perform.fist(side);return Array.from(perform.fist(side,'Salsa'),([b,q])=>[b,q,fist.get(b)])});
  for(const [b,easy,fist] of grips)b.quaternion.slerpQuaternions(easy,fist,fast?.55:.2);
 };
 actor.stamp=0;
 // How the head stands at rest, turned back.
 actor.headRest=actor.joints.get('Head')[0].getWorldQuaternion(new T.Quaternion()).premultiply(actor.model.getWorldQuaternion(new T.Quaternion()).invert()).invert();
 actor.refreshReach=()=>{actor.stamp++;clear?.refresh();perform.refresh();steps.refresh();grips=null};
 // Use the model frame for gestures. Bone-local axes differ between arms;
 // applying mirrored angles to them can drive one wrist through the shirt.
 const parent=new T.Quaternion(),world=new T.Quaternion(),turn=new T.Quaternion();
 const dir=new T.Vector3(),goal=new T.Vector3();
 function aim(from,to,x,y,z){
   const b=actor.joints.get(from)[0],child=actor.joints.get(to)[0];
   b.parent.getWorldQuaternion(parent).invert();
   goal.set(x,y,z).normalize().applyQuaternion(world).applyQuaternion(parent);
   dir.copy(child.position).normalize().applyQuaternion(b.quaternion);
   b.quaternion.premultiply(turn.setFromUnitVectors(dir,goal));
 }
 let active=null;
 // Easy standing: a little of the recorded one. It ends where it began.
 let ground;
 function standing(time,seconds){
  ground??=actions.Idle.getClip().tracks.map(t=>({to:t.name.endsWith('position')?hips.position:actor.joints.get(t.name.split('.')[0])[0].quaternion,at:t.createInterpolant(),size:t.getValueSize(),end:t.times.at(-1)}));
  const k=T.MathUtils.smoothstep(time,seconds-1,seconds);
  for(const {to,at,size,end} of ground){
   const read=t=>size===4?new T.Quaternion().fromArray(at.evaluate(T.MathUtils.euclideanModulo(t,end))).normalize():new T.Vector3().fromArray(at.evaluate(T.MathUtils.euclideanModulo(t,end)));
   const first=read(0),now=read(time);
   if(size===4)to.copy(first).slerp(now.slerp(read(time-seconds),k),.3);
   else to.copy(first).lerp(now.lerp(read(time-seconds),k),.3).sub(origin).multiplyScalar(actor.home.y/origin.y).add(actor.home);
  }
 }
 // Hands are never quite still. The fingers breathe, the two hands not at the same time, and open when the arm goes up.
 const elbow=new T.Vector3(),wrist=new T.Vector3();
 function alive(time,period,weight=1,wide){
  actor.model.updateWorldMatrix(true,true);
  const rounds=Math.max(1,Math.round(period/3.7)),ready=ownHand(handPack,'Hold'),flat=handAt(handPack,'Stop',.5);
  for(const [side,shift] of [['Left',.37],['Right',0]]){
   let easy=handAt(handPack,'Rest',T.MathUtils.euclideanModulo(time/period*rounds+shift,1));
   elbow.setFromMatrixPosition(actor.joints.get(side+'ForeArm')[0].matrixWorld);wrist.setFromMatrixPosition(actor.joints.get(side+'Hand')[0].matrixWorld).sub(elbow).normalize();
   const open=side===wide?1:.75*T.MathUtils.smoothstep(wrist.y,-.75,.5);
   if(open)easy=blend(easy,side===wide?flat:ready,open);
   wear(side,easy,weight);
  }
 }
 function reset(){
   mixer.stopAllAction();
   for(const [b,q] of actor.joints.values())b.quaternion.copy(q);
   hips.position.copy(actor.home);
   active=null;moving=null;
 }
 actor.stopMotion=reset;
 actor.playMotion=(name,time,dt,phase)=>{
   const known=routine(name);
   if(known){
     mixer.stopAllAction();active=null;
     if(known.kind==='sign'){
       standing(time%known.seconds,known.seconds);alive(time,known.seconds);
       sign(known.id.slice(4),time);helpers();clear?.apply();return;
     }
     perform(known.id,time);
     if(!perform.closed(known.id))alive(time,known.once);
     const second=known.id.endsWith('~2'),name=second?known.id.slice(0,-2):known.id;
     if(isEmbrace(name))for(const [side,hand,w] of fingersOf(name,second,time)){
       if(hand!=='fist')wear(side,isOwn(hand)?ownHand(handPack,hand):handAt(handPack,hand,.5),w);
       else for(const [b,q] of perform.fist(side,'fist'))b.quaternion.slerp(q,w);
     }
     // The recorded people were slimmer than some of ours.
     clear?.apply();
     return;
   }
   const gesture=['Wave','Sing'].includes(name);
   const action=actions[gesture?(name==='Sing'?'Talk':'Idle'):name];
   if(!action)return;
   if(active!==action){
     action.reset().play();
     if(active&&dt)action.crossFadeFrom(active,.19,false);
     else if(active)active.stop();
     active=action;
   }
   if(dt){
     if(moving&&moving!==name&&(name in stepping||moving in stepping)){fade=1;for(const [b,q] of seen)q.from.copy(q.now);away.copy(spot)}
     if(phase!=null)action.time=phase*action.getClip().duration-dt;
     mixer.update(dt);
   }else{
     const duration=action.getClip().duration;
     // The four-second editor shows a continuous excerpt for longer clips.
     // Three.js does not wrap a time step of zero. Wrap here, or short clips freeze on their last key.
     const at=duration>4?time:time/4*Math.max(1,Math.round(4/duration))*duration,rest=at%duration;
     action.time=at&&!rest?duration:rest;
     mixer.update(0);
   }
   for(const [b,copy] of copies)if(!b.name.endsWith('Eye'))b.quaternion.copy(copy.quaternion);
   hips.position.copy(target.getObjectByName('Hips').position).sub(origin).multiplyScalar(actor.home.y/origin.y).add(actor.home);
   if(name!=='Custom'&&!(name in stepping))alive(time,4,name==='SitIdle'?.5:1,name==='Wave'&&'Right');
   if(name in stepping){
     const fast=stepping[name];curl(fast);
     steps(fast,dt?phase??time/steps.cycle(fast).seconds:time/4*Math.max(1,Math.round(4/steps.cycle(fast).seconds)));
     clear?.apply();soften(name,dt);
     return;
   }
   const cycle=time*Math.PI*2;
   const rotate=(bone,x,y,z)=>actor.joints.get(bone)[0].rotateX(x).rotateY(y).rotateZ(z);
   if(name==='Wave')actor.model.getWorldQuaternion(world);
   if(name==='Wave'){
     aim('RightArm','RightForeArm',-.82,-.08,.5);
     aim('RightForeArm','RightHand',.32*Math.sin(2*cycle),1,.25);
     helpers();
   }
   if(name==='Sing')rotate('Head',.05*Math.sin(cycle),.09*Math.cos(cycle*.5),0);
   // Imported moves keep their own arms, and do not know our extra joints.
   if(name==='Custom')helpers();else clear?.apply();
   soften(name,dt);
 };
 function soften(name,dt){
   moving=dt?name:null;
   if(!dt){fade=0;return}
   fade=Math.max(0,fade-dt/.24);
   const k=1-T.MathUtils.smoothstep(fade,0,1);
   for(const [b] of actor.joints.values()){
     let q=seen.get(b);if(!q)seen.set(b,q={now:new T.Quaternion(),from:new T.Quaternion()});
     if(fade)b.quaternion.slerpQuaternions(q.from,b.quaternion.clone(),k);
     q.now.copy(b.quaternion);
   }
   if(fade)hips.position.lerpVectors(away,hips.position.clone(),k);
   spot.copy(hips.position);
 }
 // Hold the sitting pose for a moment to fit clothes to it. Returns the way back.
 actor.seatedPose=()=>{
   const kept=Array.from(actor.joints.values(),([b])=>[b,b.quaternion.clone()]);
   for(const [b,q] of actor.joints.values())b.quaternion.copy(q);
   for(const track of actions.SitIdle.getClip().tracks){
     const [name,type]=track.name.split('.');
     if(type==='quaternion')actor.joints.get(name)[0].quaternion.fromArray(track.createInterpolant().evaluate(0)).normalize();
   }
   return ()=>{for(const [b,q] of kept)b.quaternion.copy(q);actor.model.updateMatrixWorld(true)};
 };
 actor.hasMotion=name=>!!routine(name)||!!actions[name]||['Wave','Sing'].includes(name);
 actor.setCustom=clip=>{
   reset();
   const tracks=clip.tracks.filter(t=>t.name.endsWith('.quaternion')&&rest.has(t.name.split('.')[0]));
   if(tracks.length<6)throw Error('A compatible rig is required');
   if(actions.Custom)mixer.uncacheAction(actions.Custom.getClip());
   actions.Custom=mixer.clipAction(new T.AnimationClip('Custom',-1,tracks));
 };
}
