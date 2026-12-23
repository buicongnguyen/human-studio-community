/* Human Studio Community · Original code © 2026 Bui Cong Nguyen · SolluxLabs.com
 * SPDX-License-Identifier: MPL-2.0
 * This Source Code Form is subject to the terms of the Mozilla Public
 * License, v. 2.0. If a copy of the MPL was not distributed with this
 * file, You can obtain one at https://mozilla.org/MPL/2.0/. */
import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import * as T from 'three';
import {straighten} from '../src/vrm.js';
import {retarget} from '../src/import-motion.js';
import {keepVisible} from '../src/neckline.js';
import {project} from '../src/project.js';
import {assets} from '../src/catalog.js';
import {translate} from '../src/languages.js';

const open=name=>{
 const b=readFileSync(new URL('../web/'+name,import.meta.url)),end=20+b.readUInt32LE(12);
 const j=JSON.parse(b.subarray(20,end)),bin=b.subarray(end+8);
 const read=n=>{
  const a=j.accessors[n],v=j.bufferViews[a.bufferView],size={SCALAR:1,VEC3:3,MAT4:16}[a.type];
  const [bytes,get]={5126:[4,'readFloatLE'],5125:[4,'readUInt32LE'],5123:[2,'readUInt16LE']}[a.componentType];
  const at=(v.byteOffset||0)+(a.byteOffset||0),step=v.byteStride||bytes*size;
  return Array.from({length:a.count*size},(_,i)=>bin[get](at+Math.floor(i/size)*step+i%size*bytes));
 };
 return {j,read};
};
// The skeleton alone, without a browser.
function rig(name){
 const {j}=open(name),nodes=j.nodes.map(n=>{
  const o=new T.Object3D();o.name=n.name||'';
  if(n.translation)o.position.fromArray(n.translation);
  if(n.rotation)o.quaternion.fromArray(n.rotation);
  return o;
 });
 j.nodes.forEach((n,i)=>n.children?.forEach(c=>nodes[i].add(nodes[c])));
 const model=new T.Group();for(const i of j.scenes[j.scene??0].nodes)model.add(nodes[i]);
 const joints=new Map(j.skins[0].joints.map(i=>[nodes[i].name,[nodes[i],nodes[i].quaternion.clone()]]));
 model.updateMatrixWorld(true);
 return {model,joints};
}
const way=(model,from,to)=>{
 const at=n=>model.getObjectByName(n).getWorldPosition(new T.Vector3());
 return at(to).sub(at(from)).normalize();
};
const parts=[['Arm','ForeArm'],['ForeArm','Hand'],['Hand','HandMiddle1']];
test('T-pose arms are level, also when the model is turned in the view',()=>{
 for(const name of ['c06.glb','m02-lite.glb'])for(const turn of [0,1.1]){
  const {model}=rig(name),view=new T.Group();
  view.rotation.set(.3,turn,0);view.scale.setScalar(2.4);view.add(model);view.updateMatrixWorld(true);
  assert.ok(way(model,'LeftArm','LeftForeArm').angleTo(new T.Vector3(1,0,0).applyQuaternion(view.quaternion))>.5,'starts in an A-pose');
  const head=way(model,'Neck','Head');
  straighten(model);
  for(const [side,x] of [['Left',1],['Right',-1]])for(const [a,b] of parts)
   assert.ok(way(model,side+a,side+b).angleTo(new T.Vector3(x,0,0).applyQuaternion(view.quaternion))<.001,name+' '+side+a);
  assert.ok(head.angleTo(way(model,'Neck','Head'))<1e-6);
 }
});
test('a motion that starts in a T-pose opens with the arms where they belong',()=>{
 const clip=pose=>{
  const {model,joints}=rig('c06.glb');if(pose==='T')straighten(model);
  const own=new Map([...joints].map(([n,[b]])=>[n,b.getWorldQuaternion(new T.Quaternion())]));
  // One key: both people reach down and forward by the same whole-body directions.
  const goal=new Map(rig('c06.glb').joints);
  const aim=new T.Quaternion().setFromEuler(new T.Euler(-.4,.2,-.5));
  const tracks=[...joints].filter(([n])=>!n.endsWith('Eye')).map(([n,[b]])=>{
   const q=goal.get(n)[1].clone();if(n==='LeftArm')q.premultiply(aim);
   const next={LeftArm:'LeftForeArm',LeftForeArm:'LeftHand',LeftHand:'LeftHandMiddle1',RightArm:'RightForeArm',RightForeArm:'RightHand',RightHand:'RightHandMiddle1'}[n];
   return {name:n,track:{times:[0],values:Float32Array.from(q.toArray())},parent:b.parent.getWorldQuaternion(new T.Quaternion()),world:own.get(n),
    points:next?joints.get(next)[0].position.clone().applyQuaternion(own.get(n)).normalize():null};
  });
  const actor=rig('c06.glb');
  for(const t of retarget(actor,tracks).tracks)actor.joints.get(t.name.split('.')[0])[0].quaternion.fromArray(t.values);
  actor.model.updateMatrixWorld(true);return actor.model;
 };
 const a=clip('A'),t=clip('T');
 for(const [name] of rig('c06.glb').joints){
  const [p,q]=[a,t].map(m=>m.getObjectByName(name).getWorldPosition(new T.Vector3()));
  assert.ok(p.distanceTo(q)<1e-4,name+' '+p.distanceTo(q));
 }
});
test('only hidden skin between the neckline and the arms is left out',()=>{
 for(const name of assets.filter(f=>f.endsWith('.glb'))){
  const {j,read}=open(name);
  const mesh=re=>{const p=j.meshes[j.nodes.find(n=>re.test(n.name)&&n.mesh!=null).mesh].primitives[0];return {position:read(p.attributes.POSITION),index:read(p.indices)}};
  const skin=mesh(/^mesh_body$/),shirt=mesh(/^mesh_tee-/),{joints}=rig(name);
  const at=n=>joints.get(n)[0].getWorldPosition(new T.Vector3()),neck=at('Neck').y,arm=at('LeftArm').x;
  const kept=keepVisible(skin,shirt,neck,arm),key=(l,t)=>l.slice(t,t+3).join();
  const left=new Set();for(let t=0;t<kept.length;t+=3)left.add(key(kept,t));
  let gone=0;
  for(let t=0;t<skin.index.length;t+=3){
   if(left.has(key(skin.index,t)))continue;
   gone++;
   for(const i of skin.index.slice(t,t+3)){
    const x=Math.abs(skin.position[3*i]),y=skin.position[3*i+1];
    assert.ok(x<arm&&y>neck-.16&&y<neck+.05,name+' removed skin away from the shoulders');
   }
  }
  assert.ok(gone>=4&&gone<skin.index.length/3*.06,name+' '+gone);
 }
 const skin={position:[0,0,0,1,0,0,0,1,0],index:[0,1,2]};
 assert.equal(keepVisible(skin,{position:[],index:[]},0,2),skin.index,'no neckline, no change');
});
test('projects and menus know the T-pose',()=>{
 const data={format:'hs-project/1',id:'c06',shape:{},style:{},move:'TPose',gaze:0,time:1,keys:[[0,0,0,0,0,.5,.5,0],[4,0,0,0,0,.5,.5,0]]};
 assert.equal(project(data).move,'TPose');
 const page=readFileSync(new URL('../web/index.html',import.meta.url),'utf8');
 assert.ok(page.includes('id="rest"'));
 for(const text of ['A-pose','T-pose','Starting pose'])for(const lang of ['fr','ja','ko','vi','es','pt','zh'])assert.notEqual(translate(text,lang),text,text+' '+lang);
});
