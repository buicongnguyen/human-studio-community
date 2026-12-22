/* Human Studio Community · Original code © 2026 Bui Cong Nguyen · SolluxLabs.com
 * SPDX-License-Identifier: MPL-2.0
 * This Source Code Form is subject to the terms of the Mozilla Public
 * License, v. 2.0. If a copy of the MPL was not distributed with this
 * file, You can obtain one at https://mozilla.org/MPL/2.0/. */
import test from 'node:test';
import assert from 'node:assert/strict';
import {sample,put,validate,hello,listen} from '../src/motion.js';
for (const [name,clip] of Object.entries({hello,listen})){
 test(name+' has bounded, looping expression samples',()=>{
  const {keys}=validate({format:'hs-motion/1',keys:clip});
  assert.deepEqual(sample(keys,0),sample(keys,4));
  for(let k=0;k<=400;k++)assert(sample(keys,k/100).every(n=>n>=0&&n<=1));
 });
}
test('replace, insert and round trip without hidden fields',()=>{
 const keys=structuredClone(hello);
 const p=Array(7).fill(.25);
 put(keys,1.22,p);assert.equal(keys.length,hello.length);
 put(keys,1.39,p);assert.equal(keys.length,hello.length+1);
 const saved=validate(JSON.parse(JSON.stringify({format:'hs-motion/1',keys,other:123})));
 assert.equal(saved.other,undefined);assert.deepEqual(sample(saved.keys,1.39),p);
});
test('reject unknown, malformed and out-of-range input',()=>{
 for(const data of [null,{},[hello[0]],[...hello,hello.at(-1)],hello.slice(1),Array(242).fill(hello[0]),[[0,0],hello.at(-1)],...[-1,1.1,NaN,Infinity,'1'].map(v=>[[0,v,0,0,0,0,0,0],hello.at(-1)])]){
  assert.throws(()=>validate({format:'hs-motion/1',keys:data}));
 }
 assert.throws(()=>validate({format:'hs-motion/2',keys:hello}));
});
