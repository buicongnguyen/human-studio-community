/* Human Studio Community · Original code © 2026 Bui Cong Nguyen · SolluxLabs.com
 * SPDX-License-Identifier: MPL-2.0
 * This Source Code Form is subject to the terms of the Mozilla Public
 * License, v. 2.0. If a copy of the MPL was not distributed with this
 * file, You can obtain one at https://mozilla.org/MPL/2.0/. */
import test from 'node:test';
import assert from 'node:assert/strict';
import {portraitFit} from '../src/portrait.js';
import {eyeAim} from '../src/rig.js';
import {readStyle} from '../src/project.js';
import {Euler,Vector3} from 'three';
test('camera reach and yaw sign',()=>{
 for(const angle of [0,15,28,35,60,180,-60,-15]){
  const t=angle*Math.PI/180;
  const v=eyeAim(new Vector3(Math.sin(t),0,Math.cos(t)),new Euler());
  if(Math.abs(angle)>=35)assert.ok(Math.abs(v.y)<1e-8);
  else assert.ok(Math.abs(v.y)<=Math.abs(t)+1e-8&&Math.abs(v.y-t)<.24);
 }
 assert.ok(!eyeAim(new Vector3(0,1,1),new Euler()).x);
});
test('bounded photo fit and invalid inputs',()=>{
 const p=[[100,70],[200,70],[38,100],[262,100],[150,210]].map(([x,y])=>({x,y}));
 const v=portraitFit(p);
 assert.ok(v.width>0&&v.length===-.065);
 assert.deepEqual(readStyle({portrait:v}).portrait,v);
 assert.throws(()=>readStyle({portrait:{width:1,length:0}}));
 assert.equal(portraitFit([p[1],p[0],...p.slice(2)]),null);
});
