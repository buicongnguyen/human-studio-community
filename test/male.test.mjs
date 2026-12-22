/* Human Studio Community · Original code © 2026 Bui Cong Nguyen · SolluxLabs.com
 * SPDX-License-Identifier: MPL-2.0
 * This Source Code Form is subject to the terms of the Mozilla Public
 * License, v. 2.0. If a copy of the MPL was not distributed with this
 * file, You can obtain one at https://mozilla.org/MPL/2.0/. */
import {test} from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {gunzipSync} from 'node:zlib';
import {assets,codes,lookup,pairFor} from '../src/catalog.js';
import {readBuild,controlsFor,maleBuilds} from '../src/body.js';
import {readStyle} from '../src/project.js';
import {createHash} from 'node:crypto';
const approved={
  "m03-lite.glb": "53e54361b185236c7338937596320e275daf51cdd7bbb5bcee920b6d490aceed",
  "m03.glb": "2df8fd0dc2d5b2595cfa718fef59a26db674c3900d3ba30414677be152c4eb0e",
  "m03alt-lite.glb": "870d6ce541eca79c138a08a31a59ab42fc074c2fe12a76373414f84c6b1eb3d4",
  "m03alt.glb": "1fa383be81fd71e1d7759db3de37bbb68cb99f6f4ccadade76213bb230827698",
  "m01-lite.glb": "5744d3e4de9ecaa47e3574b060003eee32aac2029eb735183e595b312b1f75af",
  "m01.glb": "11a1fb6dad9664d228f6d69f50ba446c85960bdf0a6bfe0abbc15114f0ef7e05",
  "m01alt-lite.glb": "84ad91b0d3c1f556e3767a8b884f16b27a5309f3e95ea5c506077c1a3f899dc5",
  "m01alt.glb": "19e33212497403a42276d4f3bdfca7ef689a5b927e7a8533cb60841988985732",
  "m02-lite.glb": "440c8d8c9e47bebe2ac7d0e0566a877eb74983ff8d0de008f0c1884cea388f49",
  "m02.glb": "0ae7a8b173376181e8d2e6d207ae4f707806b4db88a32cd952b15328a504b580",
  "m02alt-lite.glb": "ffb1ef9256d356b312bf1d43352a7513d9317fa4654176615f89ddbd381a3312",
  "m02alt.glb": "b3648cb9ed8286f2dec7780194ab72b0d7b629638bf508e657b18733f61fd7f8"
};
const get=name=>readFileSync(new URL('../web/'+name,import.meta.url));

test('pairs, wardrobe and builds cannot escape their family',()=>{
 assert.deepEqual(pairFor(6),[5,6]);
 assert.deepEqual(pairFor(7),[7,8]);
 assert.deepEqual(pairFor(9),[9,7]);
 assert.deepEqual(pairFor(10),[10,3]);
 assert.equal(lookup('f01alt-lite.glb').moves,'f01.moves');
 assert.equal(lookup('f01alt.glb').public,false);
 assert.equal(assets.length,new Set(assets).size);
 for(const name of assets)assert.ok(get(name).length);
 assert.throws(()=>readStyle({haircut:'short01'},'s06'));
 assert.throws(()=>readStyle({outfit:'c'},'m01'));
 assert.throws(()=>readBuild({format:'hs-body/1',shape:{cupsize:10}},'m01'));
 assert.throws(()=>readBuild({format:'hs-body/1',shape:{pectoral:10}},'c06'));
 assert.equal(lookup('m01alt-lite.glb').public,false);
 assert.equal(lookup('m01alt-lite.glb').moves,'m01.moves');
 assert.equal(lookup('../m01.glb'),undefined);
});

for(const file of assets.filter(f=>f.endsWith('.glb')&&lookup(f).family==='male')){
 test(file+' | rig, materials, rest and 100 mixed displacement checks',()=>{
  const info=lookup(file),id=info.motion||info.id;
  assert.ok(codes.includes(id));
  const raw=get(file),end=20+raw.readUInt32LE(12);
  const j=JSON.parse(raw.subarray(20,end));
  assert.equal(createHash('sha256').update(raw).digest('hex'),approved[file]);
  assert.equal(j.skins[0].joints.length,112);
  assert.equal(j.meshes.find(m=>m.name==='head').extras.targetNames.length,30);
  assert.ok([...j.images,...j.buffers].every(x=>!x.uri));
  const pack=gunzipSync(get(info.body)),offset=pack.indexOf(10);
  const {parts,controls}=JSON.parse(pack.subarray(0,offset));
  const delta=new Int16Array(Uint8Array.from(pack.subarray(offset+1)).buffer);
  const stride=parts.reduce((n,[,size])=>n+size,336);
  assert.equal(delta.length,stride*2*controls.length);
  const original=new Float32Array(stride);
  let cursor=0;
  for(const [i,[name,count]] of parts.entries()){
   const mesh=j.meshes[i],a=j.accessors[mesh.primitives[0].attributes.POSITION];
   assert.equal(mesh.name,name);assert.equal(a.count*3,count);
   original.set(new Float32Array(raw.buffer,raw.byteOffset+end+8+(j.bufferViews[a.bufferView].byteOffset||0)+(a.byteOffset||0),count),cursor);
   cursor+=count;
  }
  // Rest-space clearance of the front hair cards, not the sideburns.
  const vertices=name=>{
   const mesh=j.meshes.find(m=>m.name.startsWith(name));
   const a=j.accessors[mesh.primitives[0].attributes.POSITION];
   return new Float32Array(raw.buffer,raw.byteOffset+end+8+(j.bufferViews[a.bufferView].byteOffset||0)+(a.byteOffset||0),3*a.count);
  };
  const eyes=vertices('eyes'),hair=vertices('hair-');
  const eyeTop=Math.max(...eyes.filter((_,i)=>i%3===1));
  const eyeFront=Math.max(...eyes.filter((_,i)=>i%3===2));
  const fringe=hair.filter((_,i)=>i%3===1&&Math.abs(hair[i-1])<.055&&hair[i+1]>eyeFront-.04);
  assert.ok(fringe.length&&Math.min(...fringe)>eyeTop+.015,'hair must clear the eyes by 15 mm');
  original.set(j.nodes.slice(0,112).flatMap(n=>n.translation),cursor);
  const shapes=Object.values(maleBuilds),keys=controlsFor(id);
  let seed=271828;
  const rand=()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/2**32);
  for(let i=0;i<100;i++){
   const shape={};
   for(let k=0;k<7;k++)shape[keys[Math.floor(rand()*keys.length)]]=Math.round(rand()*160-80);
   shapes.push(shape);
  }
  for(const shape of shapes){
   const target=original.slice();
   for(const [key,val] of Object.entries(readBuild({format:'hs-body/1',shape},id))){
    if(key==='height')continue;
    const index=controls.indexOf(key);
    assert.ok(index>=0);
    const off=(2*index+Number(val>0))*stride;
    for(let i=0;i<stride;i++)target[i]+=delta[off+i]*Math.abs(val)/2000000;
   }
   let peak=0;
   for(let i=0;i<stride;i++)peak=Math.max(peak,Math.abs(target[i]-original[i]));
   assert.ok(peak<.4,'invalid displacement '+peak);
   if(shape===maleBuilds.Original)assert.deepEqual(target,original);
  }
 });
}
