/* Human Studio Community · Original code © 2026 Bui Cong Nguyen · SolluxLabs.com
 * SPDX-License-Identifier: MPL-2.0
 * This Source Code Form is subject to the terms of the Mozilla Public
 * License, v. 2.0. If a copy of the MPL was not distributed with this
 * file, You can obtain one at https://mozilla.org/MPL/2.0/. */
// Local-only motion import. Ignore geometry, textures, root travel and scales.
import * as T from 'three';
import {FBXLoader} from 'three/addons/loaders/FBXLoader.js';
import {GLTFLoader} from 'three/addons/loaders/GLTFLoader.js';
const canonical=name=>name.split(/[|:]/).pop().replace(/^mixamorig\d*_?/i,'');
function parseFBX(manager,data){
 // Three creates URLs for *all* embedded videos before asking the manager
 // for textures. Unreferenced images never reach the manager at all.
 // Scope tracking to the synchronous parse only; never span an await.
 const create=URL.createObjectURL,owned=new Set();
 URL.createObjectURL=function(blob){
  const url=create.call(this,blob);owned.add(url);return url;
 };
 try{
  // Rotation import doesn't use materials. Validate references without
  // triggering image decodes or requests for files next to the clip.
  manager.addHandler(/./,{
   setPath(path){this.path=path},
   load(url){manager.resolveURL(url);return new T.Texture()}
  });
  return new FBXLoader(manager).parse(data,'');
 }finally{
  URL.createObjectURL=create;
  for(const url of owned)URL.revokeObjectURL(url);
 }
}
export async function readMotion(file){
 if(file.size>60e6)throw Error('Motion file exceeds 60 MB.');
 const manager=new T.LoadingManager();
 manager.setURLModifier(url=>{
   if(!/^(blob:|data:)/i.test(url))throw Error('Use a self-contained file.');
   return url;
 });
 const data=await file.arrayBuffer();
 const glb=/\.glb$/i.test(file.name);
 const result=glb?await new GLTFLoader(manager).parseAsync(data,''):parseFBX(manager,data);
 const root=glb?result.scene:result,source=new Map(),tracks=[];
 try{
   root.updateMatrixWorld(true);
   root.traverse(b=>{if(b.isBone)source.set(canonical(b.name),b)});
   const clip=result.animations.find(a=>a.tracks.some(t=>t.name.endsWith('.quaternion')));
   if(!clip)throw Error('No skeletal rotation clip.');
   for(const t of clip.tracks){
     if(!t.name.endsWith('.quaternion'))continue;
     const name=canonical(t.name.slice(0,-11)),bone=source.get(name);
     if(!bone||t.values.length!==4*t.times.length||!t.values.every(Number.isFinite)||!t.times.every(Number.isFinite))continue;
     const world=bone.getWorldQuaternion(new T.Quaternion()),next=source.get(armNext(name));
     tracks.push({name,track:t,parent:bone.parent.getWorldQuaternion(new T.Quaternion()),world,
      points:next?.parent===bone?next.position.clone().applyQuaternion(world).normalize():null});
   }
   return tracks;
 }finally{
   root.traverse(o=>{o.geometry?.dispose();for(const m of [].concat(o.material||[])){for(const item of Object.values(m))if(item?.isTexture)item.dispose();m.dispose()}});
 }
}
// The next joint along the arm shows which way a part points.
function armNext(name){
 const [,side,part]=/^(Left|Right)(Arm|ForeArm|Hand)$/.exec(name)||[];
 return part&&side+{Arm:'ForeArm',ForeArm:'Hand',Hand:'HandMiddle1'}[part];
}
export function retarget(actor,tracks){
 const mapped=[],world=new Map(),q=new T.Quaternion();
 const points=new Map(tracks.map(t=>[t.name,t.points]));
 for(const [b,rest] of actor.joints.values()){
   const parent=world.get(b.parent)||new T.Quaternion();
   // Files often start in a T-pose and our people in an A-pose. Match the arms first,
   // or every arm would hang too low by the difference.
   const own=parent.clone().multiply(rest);
   const goal=points.get(b.name),next=goal&&actor.joints.get(armNext(b.name))?.[0];
   if(next){
    const from=next.position.clone().applyQuaternion(own).normalize();
    if(from.angleTo(goal)>.02)own.premultiply(new T.Quaternion().setFromUnitVectors(from,goal));
   }
   world.set(b,own);
 }
 for(const {name,track,parent,world:src} of tracks){
   const b=actor.joints.get(name)?.[0];if(!b||name.endsWith('Eye'))continue;
   const l=(world.get(b.parent)||new T.Quaternion()).clone().invert().multiply(parent);
   const r=src.clone().invert().multiply(world.get(b));
   const values=track.values.slice();
   for(let i=0;i<values.length;i+=4)q.fromArray(values,i).premultiply(l).multiply(r).normalize().toArray(values,i);
   mapped.push(new T.QuaternionKeyframeTrack(name+'.quaternion',track.times,values));
 }
 if(mapped.length<6)throw Error('Use Mixamo or Human Studio bone names.');
 return new T.AnimationClip('Custom',-1,mapped);
}
