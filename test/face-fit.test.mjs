/* Human Studio Community · Original code © 2026 Bui Cong Nguyen · SolluxLabs.com
 * SPDX-License-Identifier: MPL-2.0
 * This Source Code Form is subject to the terms of the Mozilla Public
 * License, v. 2.0. If a copy of the MPL was not distributed with this
 * file, You can obtain one at https://mozilla.org/MPL/2.0/. */
import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import * as T from 'three';
import {styleHair,crownLift,liftOnly} from '../src/fit/hair.js';
import {field,zero} from '../src/fit/solve.js';
import {align,ratios} from '../src/fit/measure.js';

function groom(code){
 const b=readFileSync(new URL('../web/'+code+'.glb',import.meta.url));
 const n=b.readUInt32LE(12),doc=JSON.parse(b.toString('utf8',20,20+n));
 const m=doc.meshes.find(m=>m.name.startsWith('hair-')).primitives[0];
 const eye=doc.accessors[doc.meshes.find(m=>m.name==='eyes').primitives[0].attributes.POSITION];
 const attr=id=>{
  const a=doc.accessors[id],v=doc.bufferViews[a.bufferView];
  const type=({5121:Uint8Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array})[a.componentType];
  const k=({SCALAR:1,VEC2:2,VEC3:3,VEC4:4})[a.type];
  return new T.BufferAttribute(new type(b.buffer,b.byteOffset+28+n+(v.byteOffset||0)+(a.byteOffset||0),k*a.count).slice(),k,!!a.normalized);
 };
 const geometry=new T.BufferGeometry();
 for(const [key,id] of Object.entries(m.attributes)){
  const name=({JOINTS_0:'skinIndex',WEIGHTS_0:'skinWeight',POSITION:'position',NORMAL:'normal',TEXCOORD_0:'uv'})[key];
  if(name)geometry.setAttribute(name,attr(id));
 }
 geometry.setIndex(attr(m.indices));
 const skeleton={bones:doc.skins[0].joints.map(i=>doc.nodes[i])};
 return {geometry,skeleton,eye:(eye.min[1]+eye.max[1])/2};
}
test('crown offset is in metres with no change below the roots',()=>{
 assert.equal(crownLift(.11),.002);
 assert.equal(crownLift(.11,12),.006);
 assert.equal(crownLift(.11,-12),0);
 assert.equal(crownLift(.05),0);
 assert.ok(crownLift(.08)>0&&crownLift(.08)<.002);
});
for(const code of ['c06','s06'])test(code+' crown and trimmed weights survive 0, 2 and 6 mm',()=>{
 const g=groom(code),pulled=code==='s06';
 const styled=lift=>{
  const mesh={geometry:g.geometry.clone(),skeleton:g.skeleton,normalizeSkinWeights:T.SkinnedMesh.prototype.normalizeSkinWeights};
  styleHair(mesh,g,{center:0,spread:1,crown:0,length:.14,pulled,lift},1);
  return mesh.geometry;
 };
 const original=styled(0);
 for(const lift of [2,6]){
  const out=styled(lift);
  assert.deepEqual(out.index.array,original.index.array);
  const {position:p,skinWeight:w,skinIndex:j}=out.attributes,base=original.attributes.position;
  let high=0,low=0;
  for(let i=0;i<p.count;i++){
   const y=base.getY(i),dy=p.getY(i)-y;
   assert.equal(p.getX(i),base.getX(i));assert.equal(p.getZ(i),base.getZ(i));
   if(y<g.eye+.04){assert.equal(dy,0);low++}
   if(y>g.eye+.105){assert.ok(Math.abs(dy-.001*lift)<1e-6);high++}
   let sum=0;
   for(let k=0;k<4;k++){
    sum+=w.getComponent(i,k);assert.ok(j.getComponent(i,k)<112);
   }
   assert.ok(Math.abs(1-sum)<.001);
  }
  assert.ok(high&&low);
 }
 const copy=g.geometry.clone();liftOnly(copy,g.eye,0);
 assert.deepEqual(copy.attributes.position.array,g.geometry.attributes.position.array);
});
test('cut hair hangs only from the head, neck and upper back',()=>{
 const g=groom('c06'),near=new Set(['Head','Neck','Spine2']);
 for(const length of [.14,.18,.22,.30,.38]){
  const mesh={geometry:g.geometry.clone(),skeleton:g.skeleton,normalizeSkinWeights:T.SkinnedMesh.prototype.normalizeSkinWeights};
  styleHair(mesh,g,{center:0,spread:1,crown:0,length,pulled:false,lift:2},1);
  const {skinIndex:j,skinWeight:w}=mesh.geometry.attributes,wrong=new Set();
  for(let i=0;i<j.count;i++)for(let k=0;k<4;k++){
   const name=g.skeleton.bones[j.getComponent(i,k)].name.replace(/^mixamorig:?/,'');
   if(w.getComponent(i,k)>.001&&!near.has(name))wrong.add(name);
  }
  assert.deepEqual([...wrong],[],'length '+length);
 }
});
test('the zero field is neutral; a strong fit cannot move the neck',()=>{
 const neutral=field(zero()),full=field({...zero(),arc:Array(13).fill(6),chin:7});
 for(const pt of [[40,23,104],[29,80,113],[11,12,118]]){
  assert.ok(neutral(...pt,'mesh_head').every(v=>v===0));
 }
 assert.deepEqual(full(10,115,112,'mesh_head'),[0,0,0]);
});
test('pupil normalization cancels image position, rotation and magnification',()=>{
 const p=Array.from({length:478},(_,i)=>({x:i%27,y:i%15}));
 const a=ratios(align(p)),b=ratios(align(p.map(({x,y})=>({x:70-2*y,y:120+2*x}))));
 assert.deepEqual(a,b);
});
