/* Human Studio Community · Original code © 2026 Bui Cong Nguyen · SolluxLabs.com
 * SPDX-License-Identifier: MPL-2.0
 * This Source Code Form is subject to the terms of the Mozilla Public
 * License, v. 2.0. If a copy of the MPL was not distributed with this
 * file, You can obtain one at https://mozilla.org/MPL/2.0/. */
import test from 'node:test';
import assert from 'node:assert/strict';
import {readBuild} from '../src/body.js';
import {expression,expressions,hello,validate,put} from '../src/motion.js';

test('build files transfer only supported proportions and restore omitted defaults',()=>{
 const format='hs-body/1';
 assert.deepEqual(readBuild({format,shape:{height:-45,thigh:0,waist:92}}),{height:-45,waist:92});
 for(const shape of [{height:101},{height:'2'},{jaw:1},null,[]])assert.throws(()=>readBuild({format,shape}));
 assert.throws(()=>readBuild({format:'hs-motion/1',shape:{}}));
});
test('expressions preserve head and arm channels and fit the existing timeline',()=>{
 const keys=structuredClone(hello);
 const pose=keys[2].slice(1);
 for(const name of Object.keys(expressions)){
  const next=expression(name,pose);
  assert.deepEqual(next.slice(4),pose.slice(4));
  put(keys,.74,next);
  validate({format:'hs-motion/1',keys});
 }
 assert.deepEqual(pose,hello[2].slice(1));
});
