/* Human Studio Community · © 2026 Bui Cong Nguyen · SolluxLabs.com
 * SPDX-License-Identifier: MPL-2.0 */
import './canvas.mjs';
import test from 'node:test';
import assert from 'node:assert/strict';
import * as T from 'three';
const {dressed,pose}=await import('./actor.mjs');
const {springRig,springExtension,freeEnds}=await import('../src/springs.js');
const {bounce,setBounce}=await import('../src/secondary-motion.js');
test('a ribbon that is held in the middle has two free ends',()=>{
 const path=pins=>Array.from({length:6},(_,i)=>({pin:pins.includes(i)}));
 assert.deepEqual(freeEnds(path([0])),[[0,1,2,3,4,5]]);
 assert.deepEqual(freeEnds(path([2,3])),[[2,1,0],[3,4,5]]);
});
for(const [who,outfit] of [['c06-lite.glb','ribbon'],['m01-lite.glb','swordsman'],['m02-lite.glb','karate'],['c08-lite.glb','mage']])test('ribbons get chains of joints for VRM: '+who+' '+outfit,async()=>{
 const a=await dressed(who,{outfit});
 try{
  pose(a);a.model.updateMatrixWorld(true);
  const ribbons=a.costume.ribbons(),look=()=>ribbons.map(({mesh})=>{const v=new T.Vector3(),out=[];mesh.updateMatrixWorld(true);mesh.skeleton.update();for(let i=0;i<mesh.geometry.attributes.position.count;i++)out.push(mesh.getVertexPosition(i,v).clone());return out});
  for(const b of a.joints.values())b[0].quaternion.copy(b[1]);a.model.updateMatrixWorld(true);
  const before=look(),{springs,colliders}=springRig(a);a.model.updateMatrixWorld(true);
  look().forEach((l,r)=>l.forEach((p,i)=>assert.ok(p.distanceTo(before[r][i])<.004,ribbons[r].name+' keeps its shape')));
  const bones=new Map();a.model.traverse(o=>{if(o.isBone){assert.ok(!bones.has(o.name),o.name);bones.set(o.name,o)}});
  for(const s of springs){
   assert.ok(s.joints.length>2);
   s.joints.forEach((j,i)=>{assert.ok(bones.has(j.node));if(i)assert.equal(bones.get(j.node).parent.name,s.joints[i-1].node)});
  }
  for(const {node,shape:{capsule:c}} of colliders){assert.ok(bones.has(node));assert.ok([...c.offset,...c.tail,c.radius].every(Number.isFinite)&&c.radius>0)}
  for(const {mesh} of ribbons){const {skinIndex:x,skinWeight:w}=mesh.geometry.attributes;for(let i=0;i<w.count;i++){let sum=0;for(let k=0;k<4;k++){sum+=w.getComponent(i,k);assert.ok(x.getComponent(i,k)<mesh.skeleton.bones.length)}assert.ok(Math.abs(sum-1)<.01)}}
  const json={nodes:[...bones.keys()].map(name=>({name}))},x=springExtension(json,{springs,colliders});
  assert.equal(x.specVersion,'1.0');assert.equal(json.nodes[x.springs[0].joints[0].node].name,springs[0].joints[0].node);
  assert.throws(()=>springExtension({nodes:[]},{springs,colliders}),/Missing/);
 }finally{a.dispose()}
});
test('clothes without ribbons get no springs',async()=>{
 for(const style of [{},{outfit:'wolf'}]){const a=await dressed('c06-lite.glb',style);try{assert.equal(springRig(a),null)}finally{a.dispose()}}
});
test('hair and chest move strongly unless somebody chose another way',()=>{
 assert.equal(bounce(),'extra');assert.equal(bounce('natural'),'natural');
 for(const name of ['super','off','natural','extra']){setBounce(name);assert.equal(bounce('natural'),name)}
});
