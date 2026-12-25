/* Human Studio Community · © 2026 Bui Cong Nguyen · SolluxLabs.com
 * SPDX-License-Identifier: MPL-2.0 */
// Living eyes, and lids that follow them and always close.
import './canvas.mjs';
import test from 'node:test';
import assert from 'node:assert/strict';
import * as T from 'three';
import {lidsOver} from './lids.mjs';
import {eyeLife,seedOf,upTo} from '../src/live-eyes.js';
import {pupils} from '../src/live-face.js';
import {living} from '../src/mouth.js';
globalThis.matchMedia??=()=>({matches:false});
const {dressed}=await import('./actor.mjs');
const {codes}=await import('../src/catalog.js');
const {adult}=await import('../src/story/people.js');
const RAD=Math.PI/180,calm=[0,0,0,0,.5,.5,0],now={shape:[0,0,0,0,0],mode:'Studio',move:'Still',gaze:0,profile:{}};
const made=async(code='c06',style={})=>{const a=await dressed(code+'.glb',style);assert.equal(await a.natural.complete(['face']),true);a.head=a.model.getObjectByName('mesh_head');a.w=(n,o=a.head)=>o.morphTargetInfluences[o.morphTargetDictionary[n]];a.turns=()=>['LeftEye','RightEye'].map(n=>a.joints.get(n)[0].quaternion.toArray());a.hairs=a.model.children.filter(o=>/^mesh_(brows|lashes)-/.test(o.name));return a};
// Which way the eyes look, seen from the face, in degrees: to the person's left, and down.
const face=new T.Matrix4(),v=new T.Vector3(),ways=a=>{a.root.updateMatrixWorld(true);const s=a.model.getObjectByName('mesh_head').skeleton;return ['LeftEye','RightEye'].map(n=>{const k=s.bones.findIndex(b=>b.name===n),h=s.bones.findIndex(b=>b.name==='Head');
 face.copy(s.bones[h].matrixWorld).multiply(s.boneInverses[h]).invert().multiply(s.bones[k].matrixWorld).multiply(s.boneInverses[k]);v.set(0,0,1).transformDirection(face);return [Math.atan2(v.x,v.z)/RAD,-Math.asin(v.y)/RAD]})};

test('the life of the eyes: same time, same look; two people differ; quick jumps, uneven rests, blinks at large jumps',()=>{
 const a=eyeLife(5),b=eyeLife(5),c=eyeLife(6),at=(l,t,...x)=>({...l.at(t,...x)});assert.deepEqual(at(a,0),{yaw:0,pitch:0,blink:0,since:0});
 const late=at(a,100.3);for(const t of [3,55,29.9])a.at(t);assert.deepEqual(at(a,100.3),late);assert.deepEqual(at(b,100.3),late);assert.notDeepEqual([20.3,31.1,44].map(t=>at(a,t)),[20.3,31.1,44].map(t=>at(c,t)));
 let x=0,y=0,blinks=0,away=0,shut=false,near=0;const jumps=[],N=300*240;
 for(let i=0;i<N;i++){const o=a.at(i/240),d=Math.hypot(o.yaw-x,o.pitch-y);if(d>.12&&(!jumps.length||i-jumps.at(-1)>24))jumps.push(i);assert.ok(Math.abs(o.yaw)<21&&o.pitch>-9&&o.pitch<11);if(o.blink>.5&&!shut){blinks++;if(i-jumps.at(-1)<48)near++}shut=o.blink>.5;if(Math.abs(o.yaw)>5)away++;x=o.yaw;y=o.pitch}
 const rests=jumps.slice(1).map((j,i)=>(j-jumps[i])/240).sort((p,q)=>p-q);assert.ok(rests.length>200&&rests.length<500,'jumps '+rests.length);assert.ok(rests[rests.length*.9|0]>3*rests[rests.length*.1|0]);
 assert.ok(blinks>45&&blinks<100,'blinks '+blinks);assert.equal(near,blinks);assert.ok(away/N>.03&&away/N<.2,'away '+away/N);
 // One who may not look away stays on the face. A movement that repeats ends as it began.
 for(let t=0;t<60;t+=.1)assert.ok(Math.abs(a.at(t,0).yaw)<3.5&&a.at(t,0).blink===0);
 for(const end of [4,7.3,12]){const o=a.at(end,1,end);assert.ok(Math.hypot(o.yaw,o.pitch)<1e-9&&o.blink===0)}
});
test('nobody stares: a blink at least every six seconds, one in the first three, and one in every movement that repeats',()=>{
 for(const name of codes){const life=eyeLife(seedOf(name+'.glb')),run=(T,end)=>{const all=[];let on=false;for(let t=0;t<T;t+=1/60){const b=life.at(t,1,end).blink;if(b>.5&&!on)all.push(t);on=b>.5}return all};
  const long=run(300,0);assert.ok(long[0]<3.2,name+' first '+long[0]);long.slice(1).forEach((t,i)=>assert.ok(t-long[i]<6.4,name+' rests '+(t-long[i])));
  for(const end of [4,5.5,7,10,13])assert.ok(run(end,end).length,name+' in '+end+' s')}
});
test('at time 0 the face is calm; the eyes then live, lids, lashes and brows follow; the same time gives the same picture',async()=>{
 const a=await made();a.pose(calm,0,{...now,face:{}});for(const w of a.head.morphTargetInfluences)assert.equal(w,0);const rest=a.turns();let most=0;
 const seen=new Set();for(let t=0;t<14;t+=.2){a.pose(calm,t,now);seen.add(a.turns()[0].map(q=>q.toFixed(3)).join());const [l,r]=ways(a);assert.ok(Math.abs(l[0]-r[0])<.01&&Math.abs(l[1]-r[1])<.01);
  if(a.w('eyeBlinkLeft')<.01)assert.ok(Math.abs(a.w('eyeLookDownLeft')-Math.max(0,l[1])/30)<.002);
  for(const o of a.hairs)for(const n of ['eyeLookDownLeft','eyeLookOutRight','eyeBlinkLeft'])if(o.morphTargetDictionary[n]!=null){assert.ok(Math.abs(a.w(n,o)-a.w(n))<1e-6,n+' '+o.name);most=Math.max(most,a.w(n,o))}}
 assert.ok(seen.size>8&&most>.1,'places '+seen.size+', hairs '+most);a.pose(calm,9.4,now);const one=a.turns();a.pose(calm,2,now);a.pose(calm,9.4,now);assert.deepEqual(a.turns(),one);a.pose(calm,0,now);a.turns().flat().forEach((q,i)=>assert.ok(Math.abs(q-rest.flat()[i])<1e-6));a.dispose();
});
test('somebody who turns the eyes with the slider gets just that, and still blinks; the T-pose looks ahead; blinks of the time bar stay',async()=>{
 const a=await made(),still=(c,lids=true)=>{const seen=[1.1,5.3,9.7].map(t=>{a.pose(calm,t,{...now,...c});return [...a.turns().flat(),lids&&a.w('eyeBlinkLeft')]});assert.deepEqual(seen[0],seen[1]);assert.deepEqual(seen[0],seen[2])};
 still({gaze:.2},false);let most=0;for(let t=0;t<4;t+=.02){a.pose(calm,t,{...now,gaze:.2});most=Math.max(most,a.w('eyeBlinkLeft'))}assert.ok(most>.9,'they blink');a.pose(calm,1.1,{...now,gaze:.2});assert.ok(a.w('eyeLookOutLeft')>.2&&a.w('eyeLookInRight')>.25&&a.w('eyeLookOutRight')===0);still({move:'TPose'});
 for(let t=0;t<14;t+=.3){a.pose(calm.with(1,1),t,now);assert.equal(a.w('eyeBlinkLeft'),1);assert.equal(a.w('eyeLookDownLeft'),0)}
 a.pose(calm,0,{...now,face:living({smile:.9})});assert.equal(a.w('eyeBlinkLeft'),0,'a smile has its own lids, and looks sly if they sink more');a.dispose();
});
test('eye contact: around the camera, never far from it for long, and the lids follow',async()=>{
 const a=await made('m02'),cam=new T.PerspectiveCamera();a.pose(calm,0,now);a.root.updateMatrixWorld(true);
 const eye=a.joints.get('LeftEye')[0].getWorldPosition(new T.Vector3());cam.position.copy(eye).add(new T.Vector3(.8,1.1,4));cam.updateMatrixWorld();let far=0,n=0;a.contact(cam);const [[yaw,pitch]]=ways(a);assert.ok(yaw>5&&pitch<-8,yaw+' '+pitch);assert.ok(a.w('eyeLookUpLeft')>.5);
 for(let t=0;t<28;t+=.1,n++){a.pose(calm,t,now);a.root.updateMatrixWorld(true);a.contact(cam);const [[x,y]]=ways(a);if(Math.hypot(x-yaw,y-pitch)>5)far++;assert.ok(Math.abs(x)<=35.01&&y>=-15.01)}
 assert.ok(far/n<.15,'away '+far/n);a.dispose();
});
test('all adults: a bowed head that keeps eye contact shows the iris, not only white, also with half closed lids; in the story too',async()=>{
 assert.ok(upTo(0)<=12&&upTo(.3)<7&&upTo(.7)===0&&upTo(1)===0);
 for(const code of codes){
  const a=await made(code),cam=new T.PerspectiveCamera();a.pose(calm,0,now);a.root.updateMatrixWorld(true);cam.position.copy(a.joints.get('LeftEye')[0].getWorldPosition(new T.Vector3())).add(new T.Vector3(0,1.6,4));cam.updateMatrixWorld();
  for(const lids of [0,.35,.6]){a.pose(calm.with(1,lids),0,now);a.root.updateMatrixWorld(true);a.contact(cam);const shut=a.w('eyeBlinkLeft');for(const [,down] of ways(a))assert.ok(-down<=upTo(shut)+.01&&-down>upTo(shut)-.5,code+' '+shut+': '+down);assert.ok(Math.abs(a.w('eyeLookUpLeft')-upTo(shut)/15*(1-shut))<.02)}
  // Down is as free as before.
  cam.position.y-=2.7;cam.updateMatrixWorld();a.pose(calm,0,now);a.root.updateMatrixWorld(true);a.contact(cam);assert.ok(ways(a)[0][1]>14,code+' '+ways(a)[0][1]);a.dispose();
 }
 const a=await adult('m02');await a.complete();a.root.updateMatrixWorld(true);const point=a.eyes().clone().add(new T.Vector3(0,1.2,.6));for(const blink of [0,.4]){a.pose({list:[['Listen',1,1]],time:1,face:living({blink}),point,glance:[0,0],amount:.8});for(const [,down] of ways(a))assert.ok(-down<=upTo(blink)+.01,'story '+down)}a.dispose();
});
test('no eyeball comes through a lid and closed eyes are closed, in every direction, for all adults',async()=>{
 for(const code of codes){
  const a=await made(code),see=lidsOver(T,a),face=a.natural.part('face'),[l,r]=['LeftEye','RightEye'].map(n=>a.joints.get(n)[0]);a.pose(calm,0,{...now,face:{}});const rest=[0,1].map(s=>see(s,0,0)),ahead=[l,r].map(b=>b.quaternion.clone()),s=a.head.skeleton,turn=new T.Quaternion();
  // How the parent of an eye lies in the calm face: turns are seen from the face.
  const levels=[l,r].map(b=>new T.Quaternion().setFromRotationMatrix(new T.Matrix4().extractRotation(s.boneInverses[s.bones.indexOf(b.parent)])).invert());
  for(const [blink,smile] of [[0,0],[0,.9],[.5,0],[1,0]])for(const pitch of [-15,0,15,30])for(const yaw of [-30,0,30]){
   a.pose(calm,0,{...now,face:living({blink,smile})});turn.setFromEuler(new T.Euler(pitch*RAD,yaw*RAD,0,'YXZ'));
   [l,r].forEach((b,i)=>b.quaternion.copy(levels[i]).invert().multiply(turn).multiply(levels[i]).multiply(ahead[i]));face.lids();for(const [x,y] of ways(a))assert.ok(Math.abs(x-yaw)<.1&&Math.abs(y-pitch)<.1);
   for(const i of [0,1]){const o=see(i,yaw,pitch),name=[code,i?'right':'left',yaw,pitch,blink,smile].join(' ');assert.ok(o.poke<2.5&&(o.poke<.5||o.deep<.25),name+': '+o.poke+' mm2, '+o.deep+' mm at '+o.where);assert.ok(o.up-rest[i].up<3&&o.low-rest[i].low<3,name+': gap');if(blink===1)assert.equal(o.open,0,name)}}
  a.dispose();
 }
});
test('all adults: eyes that a slider opens or makes larger still close, and open again as before',async()=>{
 for(const code of codes){
  const a=await made(code),see=lidsOver(T,a),shut=()=>{a.pose(calm,0,{...now,face:living({blink:1})});return [0,1].map(s=>see(s,0,0).open)};a.pose(calm,0,{...now,face:{}});for(const s of [0,1])see(s,0,0);
  const slot=a.head.geometry.morphAttributes.position[a.head.morphTargetDictionary.eyeBlinkLeft].array,first=slot.slice(),place=a.head.geometry.attributes.position.array.slice();
  for(const face of [{open:100},{eyeSize:100},{open:100,eyeSize:100},{open:-100}]){a.applyStyle({face});a.fit({});assert.deepEqual(shut(),[0,0],code+' '+JSON.stringify(face))}
  a.applyStyle({});a.fit({});slot.forEach((w,i)=>assert.ok(Math.abs(w-first[i])<1e-6,code+' the blink wanders'));a.head.geometry.attributes.position.array.forEach((w,i)=>assert.ok(Math.abs(w-place[i])<1e-6,code+' the face wanders'));a.dispose();
 }
});
test('all adults look straight ahead in the calm face: hardly inward, not past the viewer',async()=>{
 for(const code of codes){
  const a=await made(code),eyes=a.model.getObjectByName('mesh_eyes').geometry,{bones,boneInverses}=a.head.skeleton,middle=n=>new T.Vector3().setFromMatrixPosition(boneInverses[bones.findIndex(b=>b.name===n)].clone().invert()).toArray();
  for(const face of [{},{eyeSpace:100,eyeSize:60},{}]){a.applyStyle({face});a.fit({});const at=pupils(eyes.attributes.position.array,eyes.attributes.uv,eyes.index.array);
   ['LeftEye','RightEye'].forEach((n,s)=>{const c=middle(n),[x,y,z]=at[s](eyes.attributes.position.array).map((w,k)=>w-c[k]),inward=(s?1:-1)*Math.atan2(x,z)/RAD,down=-Math.atan2(y,Math.hypot(x,z))/RAD;assert.ok(inward>-.05&&inward<1.55&&down>-.05&&down<2.05,code+' '+inward.toFixed(2)+' '+down.toFixed(2))})}
  a.dispose();
 }
});
test('a person of the Family Story looks at the other one, around the face, with lids that follow',async()=>{
 const a=await adult('c06');assert.equal(await a.complete(),true);a.root.updateMatrixWorld(true);const point=a.eyes().clone().add(new T.Vector3(.3,-.35,.8)),head=a.model.getObjectByName('mesh_head'),w=n=>head.morphTargetInfluences[head.morphTargetDictionary[n]],seen=new Set();let down=0;
 for(let time=0;time<6;time+=.2){a.pose({list:[['Listen',1,time]],time,face:living({blink:0}),point,glance:[9,9],amount:.8});down=Math.max(down,w('eyeLookDownLeft'));const [l]=ways(a);seen.add(l[0].toFixed(0));assert.ok(Math.abs(l[0])<26&&Math.abs(l[1])<16,l.join());if(w('eyeBlinkLeft')<.01)assert.ok(Math.abs(w('eyeLookDownLeft')-Math.max(0,l[1])/30)<.005)}
 assert.ok(down>.05&&seen.size>2,down+' '+seen.size);a.dispose();
});
test('nobody blinks twice in a moment: a blink of the eyes alone waits .7 s after one of the time bar',async()=>{
 const a=await made('c06'),life=eyeLife(seedOf('c06.glb')),own=[];let was=0;for(let t=0;t<120;t+=.01){const b=life.at(t,1,4).blink;if(b>.5&&was<=.5)own.push(t);was=b}
 // One of its own blinks, once alone and once shortly after a blink that was given.
 const at=own.find(t=>t>8),see=given=>{let most=0;for(let t=at-.6;t<at+.3;t+=1/60){a.pose(calm.with(1,given&&t<at-.4?1:0),t,now);if(t>at-.35)most=Math.max(most,a.w('eyeBlinkLeft'))}return most};
 assert.ok(see(false)>.5,'alone '+see(false));assert.ok(see(true)<.05,'again '+see(true));a.dispose();
});
