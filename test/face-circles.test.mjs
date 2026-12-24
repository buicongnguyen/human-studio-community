/* Human Studio Community · Original code © 2026 Bui Cong Nguyen · SolluxLabs.com
 * SPDX-License-Identifier: MPL-2.0
 * This Source Code Form is subject to the terms of the Mozilla Public
 * License, v. 2.0. If a copy of the MPL was not distributed with this
 * file, You can obtain one at https://mozilla.org/MPL/2.0/. */
// Circles on the face: they move the face sliders, and the glow shows where.
import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {dressed,pose} from './actor.mjs';
import {circles,controlsOf,dragged,nearest} from '../src/face-circles.js';
import {faceControls} from '../src/face-shape.js';
import {entries} from '../src/languages.js';
const by=id=>circles.find(c=>c.id===id);

test('every circle moves sliders that exist, and no slider has two circles',()=>{
 const used=circles.flatMap(controlsOf);assert.equal(new Set(used).size,used.length);
 assert.deepEqual(used.filter(k=>!faceControls.includes(k)),[]);
 for(const k of ['width','length','jaw','round','chin','eyes','open','brows','nose','bridge','mouth','lips'])assert.ok(used.includes(k),k);
});
test('a drag moves the face the way the finger goes',()=>{
 assert.deepEqual(dragged(by('jaw'),{},45,0),{jaw:50});
 assert.deepEqual(dragged(by('jaw'),{},45,0,{side:-1}),{jaw:-50},'the circle on the other half of the picture');
 assert.deepEqual(dragged(by('brow'),{},0,-45),{brows:50});assert.deepEqual(dragged(by('lip'),{},0,45),{lips:50});
 assert.deepEqual(dragged(by('bridge'),{},0,-45),{bridge:50},'from the front, up is higher');
 assert.deepEqual(dragged(by('bridge'),{},45,0,{profile:.9}),{bridge:50});assert.deepEqual(dragged(by('bridge'),{},45,0,{profile:-.9}),{bridge:-50});
});
test('a drag has limits, ignores a small slip and finds zero again',()=>{
 assert.deepEqual(dragged(by('jaw'),{},900,-900),{jaw:100,length:-100});
 assert.deepEqual(dragged(by('jaw'),{},45,5),{jaw:50},'only one direction was meant');
 assert.deepEqual(dragged(by('jaw'),{jaw:30},4,0),{});
 assert.deepEqual(dragged(by('jaw'),{jaw:30},-28,0),{jaw:0});
});
test('the nearest visible circle in reach is taken',()=>{
 const p=[{x:0,y:0,shown:true},{x:20,y:0,shown:true},{x:12,y:0,shown:false}];
 assert.equal(nearest(p,11,0,24),p[1]);assert.equal(nearest(p,8,0,24),p[0]);assert.equal(nearest(p,60,0,24),null);
});
for(const src of ['c06-lite.glb','m02-lite.glb'])test('the glow lies on the part that a slider moves: '+src,async()=>{
 const a=await dressed(src,{});pose(a);
 const p=a.model.getObjectByName('mesh_head').geometry.attributes.position.array.slice(),read=()=>a.model.getObjectByName('mesh_head').geometry.attributes.position.array;
 for(const c of circles)for(const k of controlsOf(c)){
  const w=a.faceReach(k);assert.equal(Math.max(...w),255,k);
  a.applyStyle({face:{[k]:100}});pose(a);const q=read();let far=0,seen=0;
  const moved=i=>Math.hypot(p[3*i]-q[3*i],p[3*i+1]-q[3*i+1],p[3*i+2]-q[3*i+2]);
  for(let i=0;i<w.length;i++)far=Math.max(far,moved(i));
  for(let i=0;i<w.length;i++){if(Math.abs(moved(i)/far-w[i]/255)>.02)seen++}
  assert.equal(seen,0,k+' glows elsewhere');
  // The circle is on or next to the strong part.
  let near=Infinity;const x=c.x,y=a.eye+c.y*(c.low&&src[0]==='m'?1.18:1);
  for(let i=0;i<w.length;i++)if(w[i]>128&&p[3*i+2]>.05)near=Math.min(near,Math.hypot(p[3*i]-x,p[3*i+1]-y));
  assert.ok(near<.016,c.id+' '+k+' '+near);
 }
 a.applyStyle({});pose(a);assert.deepEqual(read(),p,'asking for the glow changes nothing');
 a.dispose();
});
test('both pages have the switch, in every language',()=>{
 for(const page of ['index','playground']){const html=readFileSync(new URL('../web/'+page+'.html',import.meta.url),'utf8');assert.match(html,/<button id="dots" aria-pressed="true" title="Drag circles on the face to change its shape" hidden>/)}
 for(const text of ['Circles','Drag a circle to shape the face.','Drag circles on the face to change its shape'])assert.ok(entries.has(text),text);
});
