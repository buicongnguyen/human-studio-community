/* Human Studio Community · Original code © 2026 Bui Cong Nguyen · SolluxLabs.com
 * SPDX-License-Identifier: MPL-2.0
 * This Source Code Form is subject to the terms of the Mozilla Public
 * License, v. 2.0. If a copy of the MPL was not distributed with this
 * file, You can obtain one at https://mozilla.org/MPL/2.0/. */
// Several front views from a video or the camera, joined to one measurement.
import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {clarity,calm,problem,pick,worth,progress,fuse,blendLooks,times,hints} from '../src/fit/frames.js';
import {ratios} from '../src/fit/measure.js';

const text=name=>readFileSync(new URL('../'+name,import.meta.url),'utf8');
const saved=JSON.parse(text('test/data/fitted-f01-render.json')).fit;
const face=(saved.ref?.points||Array.from({length:478},(_,i)=>[Math.sin(i*2.4)*Math.sqrt(i/478)*1.1,Math.cos(i*2.4)*Math.sqrt(i/478)*1.4])).map((p,i)=>i===1?[0,p[1]]:p.slice(0,2));
const view=(time=0,{expression={},points=face,yaw=0,pitch=0,...rest}={})=>{
 const matrix=Array(16).fill(0);matrix[8]=Math.sin(yaw*Math.PI/180);matrix[9]=Math.sin(pitch*Math.PI/180);
 const e={jawOpen:0};for(const k of ['eyeBlink','eyeSquint','mouthSmile'])for(const s of ['Left','Right'])e[k+s]=expression[k]??.05;
 return {time,points,matrix,expression:{...e,jawOpen:expression.jawOpen??0},open:false,size:120,light:150,clipped:0,sharp:.6,fit:{a:1},metrics:ratios(points),...rest};
};
const at=frames=>pick(frames).map(f=>f.time);

test('each unsuitable view has a reason, and each reason a hint',()=>{
 const wrong={closer:{size:40},light:{light:20},bright:{light:240},front:{yaw:12},eyes:{expression:{eyeBlink:.7}},mouth:{open:true}};
 for(const [reason,change] of Object.entries(wrong)){assert.equal(problem(view(0,change)),reason);assert.ok(hints[reason])}
 assert.equal(problem(view(0,{yaw:-12})),'front');assert.equal(problem(view(0,{pitch:30})),'front');assert.equal(problem(view(0,{clipped:.5})),'bright');
 assert.equal(problem(view()),null);assert.ok(hints.none&&hints.good);
});
test('naturally narrow eyes are not taken for closed eyes',()=>{
 // Readings of character M01 with open eyes: a steady squint of .6 and hardly any blink.
 const open=t=>view(t,{expression:{eyeSquint:.6,eyeBlink:.08}}),shut=t=>view(t,{expression:{eyeSquint:.8,eyeBlink:.6}});
 const clip=[open(0),open(1),shut(2),open(3),open(4)];
 assert.equal(problem(open(0)),null);
 assert.deepEqual(at(clip).sort(),[0,1,3,4]);
 // The same squint is a passing one for a person whose eyes are wide open in the rest of the clip.
 assert.equal(problem(open(1),calm([view(0),view(1),view(2),open(3)])),'eyes');
 assert.deepEqual(at([shut(0),shut(1),shut(2)]),[],'eyes that never open');
});
test('blurred views and views close in time are left out, the best comes first',()=>{
 assert.deepEqual(at([view(0,{sharp:.1}),view(1,{yaw:-6}),view(2),view(2.05),view(3,{yaw:-3})]),[2,3,1]);
 assert.equal(pick(Array.from({length:12},(_,i)=>view(i))).length,5);
 assert.deepEqual(at([view(0,{canvas:null}),view(1,{canvas:{}})]),[1],'a picture that was let go');
 assert.deepEqual(pick([]),[]);
});
test('another person in the clip is not mixed in',()=>{
 const other=face.map(([x,y])=>[x*1.25,y*.85]);
 assert.deepEqual(at([view(0,{points:other,sharp:.9}),view(1),view(2),view(3)]).sort(),[1,2,3]);
});
test('the person seen most wins, also when somebody else came first or is sharper',()=>{
 const other=face.map(([x,y])=>[x*1.25,y*.85]),first=[0,1].map(t=>view(t,{points:other,sharp:1.6})),second=Array.from({length:22},(_,i)=>view(2+i));
 assert.ok(at([...first,...second]).every(t=>t>=2));
 // Views whose picture was let go still count as seen, but cannot be chosen.
 const gone=second.map((f,i)=>i<19?{...f,canvas:null}:{...f,canvas:{}});
 assert.deepEqual(at([...first.map(f=>({...f,canvas:{}})),...gone]).sort(),[21,22,23]);
});
test('a camera that sees two people keeps pictures of both, and ends with the one seen most',()=>{
 const other=face.map(([x,y])=>[x*1.25,y*.85]),found=[];
 let most=0;
 for(let i=0;i<34;i++){
  found.push(view(i*.2,{points:i<12?other:face,canvas:{}}));
  const keep=worth(found);for(const f of found)if(f.canvas&&!keep.has(f))f.canvas=null;
  most=Math.max(most,found.filter(f=>f.canvas).length);
 }
 assert.ok(most<=8,'pictures in memory: '+most);
 assert.equal(pick(found).length,5);assert.ok(pick(found).every(f=>f.points===face&&f.canvas));
});
test('the camera counts only views that can be used',()=>{
 const gone=Array.from({length:9},(_,i)=>view(i,{canvas:null})),kept=[view(20,{canvas:{}}),view(21,{canvas:{}})];
 assert.equal(progress(gone),0);assert.ok(progress([...gone,...kept])<=.4);
 assert.equal(progress(Array.from({length:8},(_,i)=>view(i,{canvas:{}}))),1);
 const other=face.map(([x,y])=>[x*1.25,y*.85]);
 assert.ok(progress(Array.from({length:8},(_,i)=>view(i,{canvas:{},points:i%2?other:face})))<1,'two people are not eight views of one');
});
test('the joined measurement is the middle one, so one bad view cannot pull it',()=>{
 const bad=face.map(([x,y],i)=>i%2?[x*1.4,y]:[x,y*.8]),refs=[view(0,{points:bad,canvas:'first',fit:{a:9}}),view(1),view(2)],one=fuse(refs);
 assert.deepEqual(one.points,face);assert.deepEqual(one.metrics,ratios(face));assert.equal(one.fit.a,1);assert.equal(one.canvas,'first');
 assert.equal(fuse([refs[0]]),refs[0]);
});
test('colors are joined without views where the part could not be read',()=>{
 const look=(skin,iris,hasIris,hasHair=true)=>({palette:{skin,iris,hair:iris},hasIris,hasHair,density:1,contrast:1,patch:skin});
 const out=blendLooks([look('#806040','#000000',false,false),look('#c0a080','#000000',false,false),look('#c0a080','#604020',true),look('#c2a282','#604020',true)]);
 assert.equal(out.palette.skin,'#c0a080');assert.equal(out.palette.iris,'#604020');assert.equal(out.palette.hair,'#604020');
 assert.equal(out.hasIris,true);assert.equal(out.hasHair,true);assert.equal(out.patch,'#806040');
});
test('sharpness falls with blur and does not depend on light',()=>{
 const n=32,make=(soft,k=1)=>{const d=new Uint8ClampedArray(n*n*4);for(let y=0;y<n;y++)for(let x=0;x<n;x++){const v=soft?128+60*Math.sin(x/6):(x>>1)%2?188:68;d.set([v*k,v*k,v*k,255],4*(y*n+x))}return clarity(d,n)};
 assert.ok(make(false).sharp>4*make(true).sharp);assert.ok(Math.abs(make(false).sharp-make(false,.5).sharp)<.05);
 const t=times(10,5);assert.deepEqual(t,[1,3,5,7,9]);
});
test('the page offers photo, video and camera, and keeps the picture on the device',()=>{
 const html=text('web/fit.html'),video=text('src/fit/video.js');
 for(const id of ['choose','chooseVideo','useCamera','videoFile','frames','camera','live','cameraHint','cameraBar','closeCamera'])assert.ok(html.includes(`id="${id}"`),id);
 assert.match(html,/media-src 'self' blob:/);
 assert.match(html,/id="live" muted playsinline/);
 assert.doesNotMatch(video,/MediaRecorder|fetch\(|XMLHttp|localStorage|indexedDB/);
 assert.match(video,/audio:false/);
});
