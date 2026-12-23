/* Human Studio Community · Original code © 2026 Bui Cong Nguyen · SolluxLabs.com
 * SPDX-License-Identifier: MPL-2.0
 * This Source Code Form is subject to the terms of the Mozilla Public
 * License, v. 2.0. If a copy of the MPL was not distributed with this
 * file, You can obtain one at https://mozilla.org/MPL/2.0/. */
import test from 'node:test';
import assert from 'node:assert/strict';
import {project} from '../src/project.js';
import {hello} from '../src/motion.js';
import {codes} from '../src/body.js';
const data={format:'hs-project/1',id:'s06',style:{shirt:'#294aff',hair:'#993322',bottom:'#ffff00'},shape:{thigh:20},gaze:.12,move:'Salsa',time:1,keys:hello};
test('projects restore all public humans without including arbitrary fields or imported files',()=>{
 for(const id of codes){
  const input={...data,id,source:'local.glb',audio:'private.wav'};
  const result=project(input);
  assert.deepEqual(result,{...data,id});
  assert.notEqual(result.keys[0],hello[0]);
 }
});
test('reject incompatible project data before changing the editor',()=>{
 for(const bad of [{id:'../file'},{move:'Custom'},{time:5},{gaze:1},{keys:[]},{shape:{waist:300}},{style:{hair:'url(x)'}},{style:{teeth:'#ff0011'}},{style:null}]){
  assert.throws(()=>project({...data,...bad}));
 }
});
