/* Human Studio Community · Original code © 2026 Bui Cong Nguyen · SolluxLabs.com
 * SPDX-License-Identifier: MPL-2.0
 * This Source Code Form is subject to the terms of the Mozilla Public
 * License, v. 2.0. If a copy of the MPL was not distributed with this
 * file, You can obtain one at https://mozilla.org/MPL/2.0/. */
import test from 'node:test';
import assert from 'node:assert/strict';
import * as T from 'three';
import {readFileSync} from 'node:fs';
import {club,dancer} from '../src/club.js';
import {codes} from '../src/catalog.js';
import {project} from '../src/project.js';
import {hello} from '../src/motion.js';

test('distinct eight-bar routines and editable projects',()=>{
 assert.equal(new Set(club.map(c=>c.id)).size,12);
 for(const {id:move,bpm,seconds} of club){
  assert.ok(Math.abs(seconds*bpm/60-32)<1e-6);
  for(const id of codes)assert.equal(project({format:'hs-project/1',id,move,time:0,keys:hello,style:{},shape:{},gaze:0}).move,move);
 }
});
for(const id of codes)for(const lod of ['','-lite'])test(id+lod+' Club loops on actual skeleton',()=>{
 const buf=readFileSync(new URL('../web/'+id+lod+'.glb',import.meta.url));
 const {nodes}=JSON.parse(buf.toString('utf8',20,20+buf.readUInt32LE(12)));
 const model=new T.Group(),joints=new Map();
 const bones=nodes.slice(0,112).map(n=>{
   const b=new T.Bone();b.position.fromArray(n.translation);b.quaternion.fromArray(n.rotation);
   joints.set(n.name,[b,b.quaternion.clone()]);return b;
 });
 bones.forEach((b,i)=>{for(const j of nodes[i].children||[])if(bones[j])b.add(bones[j])});
 for(const b of bones)if(!b.parent)model.add(b);
 const hips=joints.get('Hips')[0],home=hips.position.clone(),run=dancer({model,joints,home});
 for(const c of club){
  let first;
  for(let i=0;i<=128;i++){
   for(const [b,q] of joints.values())b.quaternion.copy(q);
   run(c,i*c.seconds/128);
   const state=[...hips.position,...joints.get('LeftHand')[0].getWorldPosition(new T.Vector3()),...joints.get('RightFoot')[0].getWorldPosition(new T.Vector3())];
   assert.ok(state.every(Number.isFinite));
   if(!i)first=state;
   if(i===128)assert.ok(state.every((x,j)=>Math.abs(x-first[j])<1e-5));
  }
 }
});
