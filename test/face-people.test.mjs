/* Human Studio Community · Original code © 2026 Bui Cong Nguyen · SolluxLabs.com
 * SPDX-License-Identifier: MPL-2.0
 * This Source Code Form is subject to the terms of the Mozilla Public
 * License, v. 2.0. If a copy of the MPL was not distributed with this
 * file, You can obtain one at https://mozilla.org/MPL/2.0/. */
// The depth of a face from one photo: what is usual for people, laid under the fit from the front.
import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {people} from '../src/fit/people.js';
import {COLS,ROWS,SIZE,lattice,knot} from '../src/fit/lattice.js';
import {typical,lean,advance,pack,unpack} from '../src/fit/sums.js';
import {field,zero} from '../src/fit/solve.js';
import {usual} from '../src/fit/views.js';
// What the simple settings do at each knot, see settled() in views.js.
const base=c=>{const f=field(c);return Array.from({length:SIZE/3},(_,i)=>f(...knot(i%COLS,Math.floor(i/COLS)),'mesh_head')).flat()},flat=Array(SIZE).fill(0);
const front={R:[1,0,0,0,1,0,0,0,1],far:900},one={...usual,people:.25,base:flat},none=[{marks:[],spots:[],r:[],w:[],hand:[]}];
test('the numbers of people are complete, alike on both sides and of a sensible size',()=>{
 const {mean,ways}=people(),mirror=(v,s)=>v.every((x,j)=>{const i=Math.floor(j/3),k=j%3,c=i%COLS;return Math.abs(x-s*(k?1:-1)*v[3*(i-c+COLS-1-c)+k])<1e-9});
 assert.equal(ways.length,40);assert.equal(mean.length,SIZE);assert.ok(mirror(mean,1)&&ways.every(w=>mirror(w,1)||mirror(w,-1)));
 const size=v=>Math.sqrt(v.reduce((s,x)=>s+x*x,0)/v.length),all=ways.map(size);assert.ok(all[0]>1&&all[0]<5&&all[39]<.5,all.join());
 // Where the mean ends, above the brows and at the edge of the jaw, it must not press the skin into a fold.
 const at=lattice(mean);for(let x=-50;x<=50;x+=5)for(const [from,to] of [[-65,-8],[85,115]])for(let y=from;y<to;y+=2){const z=100-x*x/60;assert.ok((at(x,y+2,z)[1]-at(x,y,z)[1])/2>-.45,`fold at ${x},${y}`)}
 // A06 has a flat nose. The mean of people is several millimetres further forward there, and leaves the hairline alone.
 const move=lattice(mean),[,,nose]=move(0,38,142);assert.ok(nose>3&&nose<12,'nose '+nose);for(const x of [-40,0,40])assert.ok(Math.hypot(...move(x,-62,100))<1.5);
});
test('without a photo the usual face comes out, whatever the simple settings are',()=>{
 const c={...zero(),chin:3,nose:1};c.arc[8]=2;const own={...one,base:base(c)},start=typical(own.base),x=pack({...c,views:Array(SIZE).fill(0)}),next=advance({x,cams:[front]},none,own,1),got=unpack(next.x);
 assert.ok(lean({x:next.x,cams:next.cams},own)<1e-3);
 assert.equal(got.chin.toFixed(6),'3.000000');assert.equal(got.arc[8].toFixed(6),'2.000000');
 assert.ok(got.views.every((v,i)=>Math.abs(v-start[i])<=.1001));
 // Both parts together make the mean of people.
 const {mean}=people(),simple=field(c),at=knot(8,12),want=mean[3*(12*COLS+8)+1]-simple(...at,'mesh_head')[1];assert.ok(Math.abs(start[3*(12*COLS+8)+1]-want)<.06);
});
test('an unusual face costs more than a usual one of the same size',()=>{
 const {mean,ways}=people(),state=v=>({x:pack({...zero(),views:Array.from(mean,(m,i)=>m+v[i])}),cams:[front]}),way=ways[0],size=Math.hypot(...way),rough=Array.from(way,(_,i)=>(i*7919%13-6));const k=size/Math.hypot(...rough);
 const usualWay=lean(state(way),one);assert.ok(usualWay>.5&&usualWay<1.5,'one usual step '+usualWay);assert.ok(lean(state(rough.map(v=>v*k)),one)>100*usualWay);
});
test('three photos do not lean on it, and its source is named',()=>{
 assert.equal(usual.people,undefined);const photos=readFileSync(new URL('../src/fit/photos.js',import.meta.url),'utf8');assert.equal(photos.match(/people:/g).length,1);
 for(const f of ['src/fit/people.js','tools/face/people.py','THIRD_PARTY_NOTICES.md','ASSET_LICENSE.md','EXPORT_LICENSE.md'])assert.match(readFileSync(new URL('../'+f,import.meta.url),'utf8'),/GNM Head v4[^]*Copyright 2026 Google LLC[^]*Apache License 2\.0/,f);
});
