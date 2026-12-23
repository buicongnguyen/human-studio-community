/* Human Studio Community · Original code © 2026 Bui Cong Nguyen · SolluxLabs.com
 * SPDX-License-Identifier: MPL-2.0
 * This Source Code Form is subject to the terms of the Mozilla Public
 * License, v. 2.0. If a copy of the MPL was not distributed with this
 * file, You can obtain one at https://mozilla.org/MPL/2.0/. */
import {Vector3} from 'three';
import {GLTFLoader} from 'three/addons/loaders/GLTFLoader.js';
import {head} from '../../src/fit/engine.js';
import {packed} from '../../src/fit/export.js';
export async function inspect(row,actor,vrm){
 const blob=await packed(row,vrm);
 const buffer=await blob.arrayBuffer();
 const n=new DataView(buffer).getUint32(12,true);
 const doc=JSON.parse(new TextDecoder().decode(new Uint8Array(buffer,20,n)));
 if(vrm&&(!doc.extensions?.VRMC_vrm||Object.keys(doc.extensions.VRMC_vrm.expressions.preset).length!==9))throw Error('Incomplete VRM');
 if(vrm&&Object.keys(doc.extensions.VRMC_vrm.humanoid.humanBones).length!==54)throw Error('VRM joints');
 if(doc.images.some(i=>i.uri||i.bufferView==null))throw Error('External texture');
 if(doc.skins[0].joints.length!==112)throw Error('Rig size');
 const scene=(await new GLTFLoader().parseAsync(buffer,'')).scene;
 const geom=head({model:scene});
 const meshes=[],textures=new Set(),rigs=new Set();
 scene.traverse(o=>{if(o.isMesh){meshes.push(o);rigs.add(o.skeleton);for(const k of Object.values(o.material))if(k?.isTexture)textures.add(k)}});
 const restore=[];
 try{
  const changed=new Set();
  for(const o of meshes){
   const source=actor.model.getObjectByName(o.name).material;
   if(source.color.toArray().some((v,k)=>Math.abs(v-o.material.color.toArray()[k])>.00001))throw Error('Material tint '+o.name);
   const current=source.map?.image;
   if(!(current instanceof HTMLCanvasElement))continue;
   changed.add(current);const saved=o.material.map.image;
   if(saved.width!==current.width||saved.height!==current.height)throw Error('Map size '+o.name);
   const c=document.createElement('canvas');c.width=saved.width;c.height=saved.height;
   const ctx=c.getContext('2d');ctx.drawImage(saved,0,0);
   const a=current.getContext('2d').getImageData(0,0,c.width,c.height).data,b=ctx.getImageData(0,0,c.width,c.height).data;
   let peak=0;
   for(let j=0;j<a.length;j+=4){
    if(a[j+3]!==b[j+3])throw Error('Alpha changed on '+o.name);
    if(a[j+3]>240)for(let k=0;k<3;k++)peak=Math.max(peak,Math.abs(a[j+k]-b[j+k]));
   }
   if(peak>2)throw Error('Texture '+o.name+' differs by '+peak);
   c.width=c.height=1;
  }
  const expected=2+Number(row.appearance.hasIris)+Number(row.appearance.hasHair);
  if(changed.size!==expected)throw Error('Missing baked maps');
  if(vrm){
   // Transfer the decoded T-pose arm rotations to the separate live model.
   // Even the lower neck has ArmRoot weights. No part of the mesh is excluded.
   for(const side of ['Left','Right'])for(const part of ['Arm','ForeArm','Hand']){
    const bone=actor.model.getObjectByName(side+part),other=scene.getObjectByName(side+part);
    restore.push([bone,bone.quaternion.clone()]);bone.quaternion.copy(other.quaternion);
   }
  }
  if(geom.morphAttributes.position.length!==30)throw Error('Expressions lost');
  let max=0,worst='';
  const x=new Vector3(),y=new Vector3();
  actor.model.updateMatrixWorld(true);scene.updateMatrixWorld(true);
  if(meshes.length!==actor.model.children.filter(o=>o.isMesh).length)throw Error('Missing surface');
  for(const o of meshes){
   const a=o.geometry.attributes,base=actor.model.getObjectByName(o.name)?.geometry.attributes;
   if(!base||base.position.count!==a.position.count||!a.position.array.every(Number.isFinite)||!a.normal.array.every(Number.isFinite))throw Error('Mesh layout: '+o.name);
   // VRM bakes the posed joints (including the root's floor offset) into its vertices.
   // Test the actual visible face, not the unposed bind coordinates.
   const src=actor.model.getObjectByName(o.name);
   {
    for(let i=0;i<a.position.count;i++){
     const d=src.getVertexPosition(i,x).applyMatrix4(src.matrixWorld).distanceTo(o.getVertexPosition(i,y).applyMatrix4(o.matrixWorld));
     if(!Number.isFinite(d))throw Error('Non-finite vertex');
     if(d>max){max=d;worst=o.name+' y='+base.position.getY(i).toFixed(3)}
    }
   }
   for(let i=0;i<a.skinIndex.array.length;i+=4){
    let sum=0;
    for(let j=0;j<4;j++){
     if(a.skinIndex.array[i+j]>=112)throw Error('Invalid bone index');
     const w=a.skinWeight.getComponent(i/4,j);
     if(!Number.isFinite(w)||w<0)throw Error('Invalid skin weight on '+o.name);
     sum+=w;
    }
    if(Math.abs(sum-1)>.001)throw Error('Skin weights drifted: '+o.name+' '+sum);
   }
  }
  if(max>.00001)throw Error('Geometry mismatch '+worst+': '+max);
  return {maxMM:max*1000,bytes:buffer.byteLength};
 }finally{
  for(const [bone,q] of restore)bone.quaternion.copy(q);
  actor.model.updateMatrixWorld(true);
  for(const o of meshes){o.geometry.dispose();o.material.dispose()}
  for(const t of textures){t.dispose();t.image?.close?.()}
  for(const r of rigs)r.dispose();
 }
}
