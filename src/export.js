/* Human Studio Community · Original code © 2026 Bui Cong Nguyen · SolluxLabs.com
 * SPDX-License-Identifier: MPL-2.0
 * This Source Code Form is subject to the terms of the Mozilla Public
 * License, v. 2.0. If a copy of the MPL was not distributed with this
 * file, You can obtain one at https://mozilla.org/MPL/2.0/. */
import {routine,fights,weaponFor,moment} from './actions.js';
import {arm} from './weapons.js';
import {lookup} from './catalog.js';
import * as T from 'three';
import {GLTFExporter} from 'three/addons/exporters/GLTFExporter.js';
import {dressed} from './wardrobe.js';
import {lined} from './lining.js';
import {tPose,straighten,vrmBlob} from './vrm.js';
import {sample} from './motion.js';
import {bakeSkinTint} from './finish.js';
import {springRig,ribbonFlight} from './springs.js';

export function download(blob,name){
 const a=document.createElement('a');
 a.href=URL.createObjectURL(blob);a.download=name;a.click();
 setTimeout(()=>URL.revokeObjectURL(a.href),60000);
}

/** The end of a turn that repeats becomes its beginning, in the last 0.6 seconds. Ribbons go there straight. What lies on the
 *  body goes on moving with it: after a whole round the end is almost the beginning, and only the rest is spread. */
export function settle(data,times,duration,lies=false){
 const first=new T.Quaternion().fromArray(data),q=new T.Quaternion(),none=new T.Quaternion(),rest=new T.Quaternion().fromArray(data,4*(times.length-1)).invert().multiply(first),part=new T.Quaternion();
 for(const [i,t] of times.entries()){const w=T.MathUtils.smoothstep(t,duration-Math.min(.6,duration/3),duration);if(!w)continue;q.fromArray(data,4*i);(lies?q.multiply(part.slerpQuaternions(none,rest,w)):q.slerp(first,w)).toArray(data,4*i)}
}
/** What a file with one move, or with all fighting moves, holds: for each clip its length in seconds and in pictures. */
export const clipsOf=(move,pack=false)=>(pack?fights.map(f=>f.id):[move]).map(act=>{
 const known=routine(act),whole=known?.seconds??4,duration=known&&known.kind!=='dance'?known.once:whole;
 return {act,known,whole,duration,frames:Math.round(duration*(known?30:24))};
});
// Sample a separate public rig. Never serialize the viewport, imported
// models, user clips, lights, rig helpers or the editor's display scale.
export async function exportRig({src,profile,style,move,weapon,gaze,feeling=null,keys,animated,vrm=false,rest='Still',pack=false,fine=true}){
 if(!lookup(src)?.public||/^my:/.test(move)&&!routine(move))throw Error('Unsupported model or action');
 // Clothes that hang and soft parts have joints of their own, which only the movement in the file can turn.
 const actor=await dressed(src,style,{fine,file:animated&&!vrm?'moving':'still'});
 try{
  // The file is a whole person, also where the clothes cover the skin. Without that part it is still worth saving.
  await lined(actor,src,style,{apart:true}).catch(err=>console.error(err));
  await actor.natural?.complete();actor.natural?.trim();
  const model=actor.model,animations=[];
  actor.fit(profile);actor.applyStyle(style);
  const springs=vrm||animated?springRig(actor):null,flight=animated&&springs?ribbonFlight(actor,springs.chains):null,swinging=actor.natural?.joints()??[],lying=new Set(swinging),loose=new Set([...springs?.chains.flatMap(c=>c.bones)??[],...swinging]);
  if(animated){
   const bindings=[];
   arm(actor,pack?weapon:weaponFor(move,weapon));
   model.traverse(o=>{
    if(o.isBone)bindings.push([o,'quaternion',T.QuaternionKeyframeTrack,[]]);
    if(o.name==='Hips')bindings.push([o,'position',T.VectorKeyframeTrack,[]]);
    if(o.morphTargetInfluences?.length)bindings.push([o,'morphTargetInfluences',T.NumberKeyframeTrack,[]]);
   });
   // A game repeats a fighting move itself, so save one pass of it. The face keeps its own speed.
   for(const {act,known,whole,duration,frames} of clipsOf(move,pack)){
   for(const b of bindings)b[3]=[];
   const times=[...new Set([...Array.from({length:frames+1},(_,i)=>i*duration/frames),...keys.map(k=>k[0]*whole/4).filter(t=>t<=duration)].map(Math.fround))].sort((a,b)=>a-b);
   // Ribbons and clothes need a run-up: a motion that repeats goes round once before it is saved.
   const show=t=>actor.pose(sample(keys,Math.min(4,t*4/whole)),moment(act,t),{profile,gaze,feeling,move:act,shape:[],mode:'Studio'}),repeats=!known||known.kind==='dance';
   if(flight||swinging.length){flight?.rest();show(0);if(flight)for(let i=0;i<20;i++)flight.follow(1/30);if(repeats)for(let i=1;i<times.length;i++){show(times[i]);flight?.follow(times[i]-times[i-1])}}
   for(const [n,t] of times.entries()){
    show(t);flight?.follow(n?t-times[n-1]:1e-6);
    arm(actor,pack?weapon:weaponFor(act,weapon));
    for(const [obj,prop,,data] of bindings){
     const v=obj[prop];
     if(Array.isArray(v))data.push(...v);
     else v.toArray(data,data.length);
    }
   }
   // The end of a repeated motion leads back to its first picture.
   if(repeats)for(const [obj,prop,,data] of bindings)if(prop==='quaternion'&&loose.has(obj))settle(data,times,duration,lying.has(obj));
   const tracks=bindings.map(([o,p,Track,data])=>new Track(o.uuid+'.'+p,times,data));
   animations.push(new T.AnimationClip(pack?act:'Studio '+(known?.own?known.label:act),duration,tracks));
   }
   model.traverse(o=>o.morphTargetInfluences?.fill(0));
   for(const [bone,q] of actor.joints.values())bone.quaternion.copy(q);
   actor.joints.get('Hips')[0].position.copy(actor.home);
   model.position.set(0,0,0);flight?.rest();actor.natural?.rest();
  }
  model.removeFromParent();
  model.updateMatrixWorld(true);
  model.userData={studio:'Human Studio Community',action:animated?pack?'Fighting':routine(move)?.own?'Own movement: '+routine(move).label:move:'Rest'};
  if(animated){
   const res=await fetch('motion-credits.txt');
   if(!res.ok)throw Error('Missing motion credits');
   model.userData.credits=(routine(move)?.own&&!pack?'The movement comes from the person who saved this file. These credits are for other parts.\n\n':'')+await res.text();
  }
  if(actor.wearing)model.userData.outfit=actor.wearing.credits.map(c=>c.name+' by '+c.author+', '+c.license+', MakeHuman community, fitted and recolored').join('\n');
  if(actor.faceCredit)model.userData.face=actor.faceCredit;
  if(actor.android)model.userData.body='Android shell adapted from Body-chan and Body-kun by vinchau, https://blendswap.com/blend/23521 (CC0)';
  if(actor.clay)model.userData.body='White Clay surface made from the MakeHuman base mesh (CC0)';
  await actor.natural?.save(vrm);bakeSkinTint(model);
  // Hidden parts were needed for the fit and the motion. A file holds only what can be seen.
  actor.strip?.();
  // VRM always starts in a T-pose. A moving file only turns its joints: baking the surface
  // in a T-pose would pull the shoulders in by up to 2 cm once the arms come down.
  if(vrm||rest==='TPose'&&!animated)tPose(model);
  else if(rest==='TPose')straighten(model);
  const bytes=await new GLTFExporter().parseAsync(model,{binary:true,animations,trs:true});
  if(vrm)return vrmBlob(bytes,"Human Studio "+src.split(".")[0],springs);
  return new Blob([bytes],{type:'model/gltf-binary'});
 }finally{actor.dispose()}
}
