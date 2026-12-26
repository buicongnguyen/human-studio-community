/* Human Studio Community · Original code © 2026 Bui Cong Nguyen · SolluxLabs.com
 * SPDX-License-Identifier: MPL-2.0
 * This Source Code Form is subject to the terms of the Mozilla Public
 * License, v. 2.0. If a copy of the MPL was not distributed with this
 * file, You can obtain one at https://mozilla.org/MPL/2.0/. */
import {both,living} from './mouth.js';
import {faces} from './live-face.js';
import * as T from 'three';
import {springExtension} from './springs.js';
import {joinNormals,smoothJoins} from './seams.js';
import {hairSprings} from './hair-springs.js';

// Turn both arms level with the palms down. The model itself may be turned in the view.
export function straighten(model){
 model.updateMatrixWorld(true);
 const facing=model.getWorldQuaternion(new T.Quaternion());
 // Ribbons on an arm keep hanging down when the arm is raised.
 const hanging=[];model.traverse(b=>{if(b.hangs)hanging.push([b,b.getWorldQuaternion(new T.Quaternion())])});
 for(const [side,x] of [['Left',1],['Right',-1]]){
  for(const [from,to] of [['Arm','ForeArm'],['ForeArm','Hand'],['Hand','HandMiddle1']]){
   const bone=model.getObjectByName(side+from);
   const delta=model.getObjectByName(side+to).getWorldPosition(new T.Vector3())
    .sub(bone.getWorldPosition(new T.Vector3())).normalize();
   const parent=bone.parent.getWorldQuaternion(new T.Quaternion());
   const rot=new T.Quaternion().setFromUnitVectors(delta,new T.Vector3(x,0,0).applyQuaternion(facing));
   bone.quaternion.premultiply(parent.clone().invert().multiply(rot).multiply(parent));
   model.updateMatrixWorld(true);
  }
 }
 for(const [b,q] of hanging)b.quaternion.copy(b.parent.getWorldQuaternion(new T.Quaternion()).invert().multiply(q));
 if(hanging.length)model.updateMatrixWorld(true);
}
// Bake the arm pose into a disposable export rig, not into the editor.
export function tPose(model){
 straighten(model);
 const rigs=new Set();
 model.traverse(mesh=>{
  if(!mesh.isSkinnedMesh)return;
  rigs.add(mesh.skeleton);
  const g=mesh.geometry,p=g.attributes.position,v=new T.Vector3();
  const soft=!mesh.shade&&/^mesh_(tee-|sweater-|costume-|base-top|body|android-)/.test(mesh.name);
  const joins=soft&&smoothJoins([p.array,g.attributes.normal.array]);
  for(let i=0;i<p.count;i++){
   mesh.applyBoneTransform(i,v.fromBufferAttribute(p,i));
   p.setXYZ(i,v.x,v.y,v.z);
  }
  if(mesh.shade)mesh.shade(); // White Clay leaves out the hidden part of its collar.
  else if(soft){g.computeVertexNormals();joinNormals(joins,g.attributes.normal.array)}
  if(mesh.material.normalMap&&g.index&&g.attributes.uv){
   g.computeTangents();
   // Flat UV strips on the jersey have no derivative. Supply an orthogonal basis.
   const {normal,tangent}=g.attributes,axis=new T.Vector3();
   for(let i=0;i<tangent.count;i++){
    if(v.fromBufferAttribute(tangent,i).lengthSq()>.999)continue;
    v.fromBufferAttribute(normal,i);
    if(Math.abs(v.x)<.9)axis.set(1,0,0);else axis.set(0,0,1);
    axis.cross(v).normalize();
    tangent.setXYZW(i,axis.x,axis.y,axis.z,1);
   }
  }
  g.computeBoundingBox();g.computeBoundingSphere();
 });
 for(const rig of rigs)rig.calculateInverses();
}

export function metadata(j,name){
 const humanBones={},preset={};
 function add(key,bone){
  const node=j.nodes.findIndex(n=>n.name===bone);
  if(node<0)throw Error('Missing '+bone);
  humanBones[key]={node};
 }
 for(const [key,bone] of Object.entries({hips:'Hips',spine:'Spine',chest:'Spine1',upperChest:'Spine2',neck:'Neck',head:'Head'}))add(key,bone);
 for(const side of ['Left','Right']){
  const prefix=side.toLowerCase();
  for(const [key,bone] of Object.entries({Eye:'Eye',Shoulder:'Shoulder',UpperArm:'Arm',LowerArm:'ForeArm',Hand:'Hand',UpperLeg:'UpLeg',LowerLeg:'Leg',Foot:'Foot',Toes:'ToeBase'}))add(prefix+key,side+bone);
  for(const finger of ['Thumb','Index','Middle','Ring','Little']){
   const parts=finger==='Thumb'?['Metacarpal','Proximal','Distal']:['Proximal','Intermediate','Distal'];
   parts.forEach((part,i)=>add(prefix+finger+part,side+'Hand'+(finger==='Little'?'Pinky':finger)+(i+1)));
  }
 }
 for(const [key,weights] of Object.entries({
  blink:{eyeBlinkLeft:1,eyeBlinkRight:1},blinkLeft:{eyeBlinkLeft:1},blinkRight:{eyeBlinkRight:1},
  happy:{mouthSmileLeft:.88,mouthSmileRight:.88,eyeSquintLeft:.24,eyeSquintRight:.24},
  // The same mouth as in the Studio.
  aa:both('A'),ih:both('I'),ou:both('U'),ee:both('E'),oh:both('O'),
  surprised:living({brow:.9,wide:1,mouth:{jawOpen:.25,mouthOpenLips:.2}}),sad:living({worry:1,brow:.2}),relaxed:living({smile:.45})
 })){
  const morphTargetBinds=[];
  j.nodes.forEach((n,node)=>{
   const names=j.meshes[n.mesh]?.extras?.targetNames;
   names?.forEach((slot,index)=>{if(weights[slot])morphTargetBinds.push({node,index,weight:weights[slot]})});
  });
  if(!morphTargetBinds.length)throw Error('Missing expression '+key);
  preset[key]={morphTargetBinds};
 }
 // The natural face has its own mouths and feelings.
 faces(j,preset);
 return {specVersion:'1.0',meta:{name,authors:['Bui Cong Nguyen'],licenseUrl:'https://vrm.dev/licenses/1.0/',
  avatarPermission:'everyone',commercialUsage:'personalNonProfit',allowRedistribution:false,modification:'allowModification',
  otherLicenseUrl:'https://buicongnguyen.github.io/human-studio-community/EXPORT_LICENSE.md'},
  humanoid:{humanBones},expressions:{preset}};
}
export function vrmBlob(bytes,name,springs){
 const header=bytes.slice(0,20);
 const view=new DataView(header),end=20+view.getUint32(12,true);
 const json=JSON.parse(new TextDecoder().decode(new Uint8Array(bytes,20,end-20)));
 // Skinned nodes should not inherit a second transform from the export group.
 const roots=json.scenes[json.scene??0].nodes,group=json.nodes[roots[0]];
 if(group.children&&!group.matrix&&!group.rotation&&!group.translation&&!group.scale){
  group.children=group.children.filter(i=>{
   if(json.nodes[i].skin===undefined)return true;
   roots.push(i);return false;
  });
 }
 (json.extensionsUsed??=[]).push('VRMC_vrm');
 (json.extensions??={}).VRMC_vrm=metadata(json,name);
 if(springs){json.extensionsUsed.push('VRMC_springBone');json.extensions.VRMC_springBone=springExtension(json,springs)}
 hairSprings(json);
 const payload=new TextEncoder().encode(JSON.stringify(json));
 const padded=new Uint8Array(Math.ceil(payload.length/4)*4).fill(32);
 padded.set(payload);
 view.setUint32(8,bytes.byteLength-end+20+padded.length,true);
 view.setUint32(12,padded.length,true);
 return new Blob([header,padded,new Uint8Array(bytes,end)],{type:'model/gltf-binary'});
}
