/* Human Studio Community · Original code © 2026 Bui Cong Nguyen · SolluxLabs.com
 * SPDX-License-Identifier: MPL-2.0
 * This Source Code Form is subject to the terms of the Mozilla Public
 * License, v. 2.0. If a copy of the MPL was not distributed with this
 * file, You can obtain one at https://mozilla.org/MPL/2.0/. */
import {routine} from './club.js';
import {lookup} from './catalog.js';
import * as T from 'three';
import {GLTFExporter} from 'three/addons/exporters/GLTFExporter.js';
import {dressed} from './wardrobe.js';
import {tPose,straighten,vrmBlob} from './vrm.js';
import {sample} from './motion.js';
import {bakeSkinTint} from './finish.js';

export function download(blob,name){
 const a=document.createElement('a');
 a.href=URL.createObjectURL(blob);a.download=name;a.click();
 setTimeout(()=>URL.revokeObjectURL(a.href),60000);
}

// Sample a separate public rig. Never serialize the viewport, imported
// models, user clips, lights, rig helpers or the editor's display scale.
export async function exportRig({src,profile,style,move,gaze,keys,animated,vrm=false,rest='Still'}){
 if(!lookup(src)?.public||move==='Custom')throw Error('Unsupported model or action');
 const actor=await dressed(src,style);
 try{
  const model=actor.model,animations=[];
  actor.fit(profile);actor.applyStyle(style);
  if(animated){
   const bindings=[];
   model.traverse(o=>{
    if(o.isBone)bindings.push([o,'quaternion',T.QuaternionKeyframeTrack,[]]);
    if(o.name==='Hips')bindings.push([o,'position',T.VectorKeyframeTrack,[]]);
    if(o.morphTargetInfluences?.length)bindings.push([o,'morphTargetInfluences',T.NumberKeyframeTrack,[]]);
   });
   const duration=routine(move)?.seconds??4;
   const frames=Math.ceil(duration*24);
   const times=[...new Set([...Array.from({length:frames+1},(_,i)=>i*duration/frames),...keys.map(k=>k[0]*duration/4)].map(Math.fround))].sort((a,b)=>a-b);
   for(const t of times){
    actor.pose(sample(keys,Math.min(4,t*4/duration)),t,{profile,gaze,move,shape:[],mode:'Studio'});
    for(const [obj,prop,,data] of bindings){
     const v=obj[prop];
     if(Array.isArray(v))data.push(...v);
     else v.toArray(data,data.length);
    }
   }
   const tracks=bindings.map(([o,p,Track,data])=>new Track(o.uuid+'.'+p,times,data));
   animations.push(new T.AnimationClip('Studio '+move,duration,tracks));
   model.traverse(o=>o.morphTargetInfluences?.fill(0));
   for(const [bone,q] of actor.joints.values())bone.quaternion.copy(q);
   actor.joints.get('Hips')[0].position.copy(actor.home);
   model.position.set(0,0,0);
  }
  bakeSkinTint(model);
  model.removeFromParent();
  model.updateMatrixWorld(true);
  model.userData={studio:'Human Studio Community',action:animated?move:'Rest'};
  if(animated){
   const res=await fetch('motion-credits.txt');
   if(!res.ok)throw Error('Missing motion credits');
   model.userData.credits=await res.text();
  }
  if(actor.android)model.userData.body='Android shell adapted from Body-chan and Body-kun by vinchau, https://blendswap.com/blend/23521 (CC0)';
  if(actor.clay)model.userData.body='White Clay surface made from the MakeHuman base mesh (CC0)';
  // Hidden parts were needed for the fit and the motion. A file holds only what can be seen.
  actor.strip?.();
  // VRM always starts in a T-pose. A moving file only turns its joints: baking the surface
  // in a T-pose would pull the shoulders in by up to 2 cm once the arms come down.
  if(vrm||rest==='TPose'&&!animated)tPose(model);
  else if(rest==='TPose')straighten(model);
  const bytes=await new GLTFExporter().parseAsync(model,{binary:true,animations,trs:true});
  if(vrm)return vrmBlob(bytes,"Human Studio "+src.split(".")[0]);
  return new Blob([bytes],{type:'model/gltf-binary'});
 }finally{actor.dispose()}
}
