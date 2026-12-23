/* Human Studio Community · Original code © 2026 Bui Cong Nguyen · SolluxLabs.com
 * SPDX-License-Identifier: MPL-2.0
 * This Source Code Form is subject to the terms of the Mozilla Public
 * License, v. 2.0. If a copy of the MPL was not distributed with this
 * file, You can obtain one at https://mozilla.org/MPL/2.0/. */
import {routine,packFile} from './actions.js';
import {readPack,recorded} from './recorded.js';
import {skinHelpers} from './skin-helpers.js';
import {lookup} from './catalog.js';
import * as T from 'three';
import {unpack,fitBody} from './body.js';
import {clearance} from './clearance.js';
// One recording serves everybody, so load it once. Try again after a failure.
let pack;
const recording=()=>pack??=unpack(packFile).then(readPack).catch(e=>{pack=null;throw e});
export async function prepare(actor,src){
 const [body,tracks,moves]=await Promise.all([
   unpack(lookup(src).body),unpack(lookup(src).moves),recording()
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
 actor.touch=(name,time)=>perform.touch(routine(name).id,time);
 actor.fist=side=>perform.fist(side);
 // Call this after an arm was moved by hand.
 actor.settle=helpers;
 actor.refreshReach=()=>{clear?.refresh();perform.refresh()};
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
 function reset(){
   mixer.stopAllAction();
   for(const [b,q] of actor.joints.values())b.quaternion.copy(q);
   hips.position.copy(actor.home);
   active=null;
 }
 actor.stopMotion=reset;
 actor.playMotion=(name,time,dt,phase)=>{
   const known=routine(name);
   if(known){
     mixer.stopAllAction();active=null;
     perform(known.id,time);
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
 };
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
