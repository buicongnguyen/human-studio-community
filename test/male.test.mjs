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
  "m03-lite.glb": "259c19a3b5bae7e769323a943a3fa1771ab509829cb03b9da225df27226633b7",
  "m03.glb": "d1b1d88b01a547144e9de96c069528778f0a8e6b2bff55c8b75011d29edd172f",
  "m03alt-lite.glb": "0415b2d4cb9ccac5182b471bdaef6ecbceb2eebd4cdf7d882d70835d531b2331",
  "m03alt.glb": "a7265869d09231f1eaf29a2545c8202caa4de399cecc60348d3e363ff0257f9a",
  "m01-lite.glb": "6dc27e1fc6b2e6c6d30ec506350506f4ab9edf7d39451915ca8f8008cef33319",
  "m01.glb": "f36f1dcb62c7b36e80f830a3bb1050fd10a511255f88c74c250c6f2812df29db",
  "m01alt-lite.glb": "7b72f80ea9b038abfa6ea037665e0ad08266da59cc24adfe0f9693d5f86dde3e",
  "m01alt.glb": "f0b35e85953633e4a778a309ec9b7767e70c36c1826ad63a160e9327b780a94f",
  "m02-lite.glb": "3d0e298cf4205c710a227cd936cfe63065a28253d5e6094932e5e949c87d0da4",
  "m02.glb": "02bd57955da050a8783da7a7c874f9f31877f264a62aba9c749ad71238e6457c",
  "m02alt-lite.glb": "1d5d72e86460dfd7421db457c95ba2f2aec96f228767427611c28db82b0da9a2",
  "m02alt.glb": "3109f57337857aa604953a093ce97b25af19aebe68a4ae57beae2ed8d31c6bd4"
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
