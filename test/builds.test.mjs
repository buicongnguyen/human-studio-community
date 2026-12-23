/* Human Studio Community · Original code © 2026 Bui Cong Nguyen · SolluxLabs.com
 * SPDX-License-Identifier: MPL-2.0
 * This Source Code Form is subject to the terms of the Mozilla Public
 * License, v. 2.0. If a copy of the MPL was not distributed with this
 * file, You can obtain one at https://mozilla.org/MPL/2.0/. */
import {test} from 'node:test';
import assert from 'node:assert/strict';
import {bustLevels,maleBuilds,builds,readBuild,saved,codes} from '../src/body.js';

test('every preset is distinct and can be shared as a build',()=>{
 const unique=new Set();
 for(const shape of Object.values(builds)){
  assert.deepEqual(readBuild({format:'hs-body/1',shape}),shape);
  unique.add(JSON.stringify(Object.entries(shape).sort()));
 }
 assert.equal(unique.size,10);
 assert.deepEqual(builds.Original,{});
});
test('fresh profiles use Balanced, explicit originals and custom builds survive',t=>{
 const data=new Map();
 const old=Object.getOwnPropertyDescriptor(globalThis,'localStorage');
 Object.defineProperty(globalThis,'localStorage',{configurable:true,value:{getItem:k=>data.get(k)??null}});
 t.after(()=>{if(old)Object.defineProperty(globalThis,'localStorage',old);else delete globalThis.localStorage});
 for(const id of codes){
  assert.deepEqual(saved(id),(id.startsWith("m")?maleBuilds:builds).Balanced);
  data.set('body62-'+id,'{}');
  assert.deepEqual(saved(id),{});
  data.set('body62-'+id,'{"waist":-4}');
  assert.deepEqual(saved(id),{waist:-4});
 }
});
test('bust levels increase, round-trip and preserve unrelated shape controls',()=>{
 assert.equal(Object.keys(bustLevels).join(''),'ABCDEFGH');
 assert.equal(bustLevels.G,100);
 assert.equal(bustLevels.H,118);
 assert.equal(bustLevels.C,0);
 assert.equal(bustLevels.D,builds.Balanced.cupsize);
 let previous=-101;
 for(const cupsize of Object.values(bustLevels)){
  assert.ok(cupsize>previous);
  previous=cupsize;
  const shape=readBuild({format:'hs-body/1',shape:{...builds.Athletic,cupsize}});
  assert.equal(shape.cupsize??0,cupsize);
  assert.equal(shape.muscle,builds.Athletic.muscle);
 }
});
