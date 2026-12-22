/* Human Studio Community · Original code © 2026 Bui Cong Nguyen · SolluxLabs.com
 * SPDX-License-Identifier: MPL-2.0
 * This Source Code Form is subject to the terms of the Mozilla Public
 * License, v. 2.0. If a copy of the MPL was not distributed with this
 * file, You can obtain one at https://mozilla.org/MPL/2.0/. */
import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {fit} from '../src/auto-rig.js';

for(const id of ['f01','m01','c06','c08','m02','m03']){
 test('Auto Rig Lite: '+id+' positions only',()=>{
  const buf=readFileSync(new URL('../web/'+id+'-lite.glb',import.meta.url));
  const end=20+buf.readUInt32LE(12),doc=JSON.parse(buf.toString('utf8',20,end));
  const positions=[];
  for(const mesh of doc.meshes)for(const primitive of mesh.primitives){
   const a=doc.accessors[primitive.attributes.POSITION],v=doc.bufferViews[a.bufferView];
   assert.equal(a.componentType,5126);assert.ok(!v.byteStride||v.byteStride===12);
   const offset=buf.byteOffset+end+8+(v.byteOffset||0)+(a.byteOffset||0);
   positions.push(...new Float32Array(buf.buffer,offset,3*a.count));
  }
  const {bones,indices,weights}=fit(Float32Array.from(positions));
  assert.equal(bones.length,21);
  assert.equal(indices.length,positions.length/3*4);
  bones.forEach((b,i)=>assert.ok(b.parent<i&&b.p.every(Number.isFinite)));
  for(let i=0;i<weights.length;i+=4){
   let sum=0;
   for(let j=i;j<i+4;j++){
    assert.ok(weights[j]>=0&&indices[j]<bones.length);
    sum+=weights[j];
   }
   assert.ok(Math.abs(sum-1)<1e-6);
  }
 });
}
test('Reject incomplete or invalid input',()=>{
 for(const data of [[],[NaN,0,0],[0,0,0,1,1,0]])assert.throws(()=>fit(data));
});
