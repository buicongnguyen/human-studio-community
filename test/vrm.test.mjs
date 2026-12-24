/* Human Studio Community · Original code © 2026 Bui Cong Nguyen · SolluxLabs.com
 * SPDX-License-Identifier: MPL-2.0
 * This Source Code Form is subject to the terms of the Mozilla Public
 * License, v. 2.0. If a copy of the MPL was not distributed with this
 * file, You can obtain one at https://mozilla.org/MPL/2.0/. */
import {test} from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {metadata,vrmBlob} from '../src/vrm.js';
import {readStyle} from '../src/project.js';
import {codes} from '../src/catalog.js';
for(const id of codes)for(const variant of ['','-lite']){
 const name=id+variant;
 test(name+' VRM humanoid, expressions and binary chunk',async()=>{
  const input=readFileSync('web/'+name+'.glb');
  const bytes=input.buffer.slice(input.byteOffset,input.byteOffset+input.length);
  const out=Buffer.from(await vrmBlob(bytes,name).arrayBuffer());
  assert.deepEqual(Buffer.from(bytes),input,'VRM packing must not modify the input GLB');
  assert.equal(out.readUInt32LE(8),out.length);
  const end=20+out.readUInt32LE(12);
  assert.deepEqual(out.subarray(end),input.subarray(20+input.readUInt32LE(12)));
  const j=JSON.parse(out.subarray(20,end));
  const vrm=j.extensions.VRMC_vrm;
  assert.equal(vrm.specVersion,'1.0');
  assert.equal(new Set(Object.values(vrm.humanoid.humanBones).map(x=>x.node)).size,54);
  for(const key of ['blink','blinkLeft','blinkRight','aa','ih','ou','ee','oh','happy','surprised','sad','relaxed']){
   const binds=vrm.expressions.preset[key].morphTargetBinds;
   assert.ok(binds.length);
   for(const b of binds)assert.ok(j.meshes[j.nodes[b.node].mesh].primitives[0].targets[b.index]);
  }
  j.nodes.find(n=>n.name==='Head').name='Unknown';
  assert.throws(()=>metadata(j,name),/Missing Head/);
 });
}
test('wardrobe only accepts the two built-in kits and hair meshes',()=>{
 const style={haircut:'long01',outfit:'s',shirt:'#ff0000'};
 assert.deepEqual(readStyle(style),style);
 assert.throws(()=>readStyle({outfit:'../../local'}));
 assert.throws(()=>readStyle({haircut:'https://example.com'}));
});
