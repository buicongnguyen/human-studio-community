/* Human Studio Community · Original code © 2026 Bui Cong Nguyen · SolluxLabs.com
 * SPDX-License-Identifier: MPL-2.0
 * This Source Code Form is subject to the terms of the Mozilla Public
 * License, v. 2.0. If a copy of the MPL was not distributed with this
 * file, You can obtain one at https://mozilla.org/MPL/2.0/. */
import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {gunzipSync} from 'node:zlib';
import * as T from 'three';
import {readShell,hasAndroid,isAndroid,WEAK} from '../src/android.js';
import {assets,catalog,lookup,shells} from '../src/catalog.js';
import {controlsFor} from '../src/body.js';
import {project,readStyle,savedStyle,linkedMode,withMode} from '../src/project.js';
import {entries} from '../src/languages.js';
import {hello} from '../src/motion.js';

const file=name=>readFileSync(new URL('../web/'+name,import.meta.url));
const NAMES=['c06','c06-lite','m01','m01-lite'],SIDES=['Left','Right'];
// The skeleton of the character's own GLB, with its own inverse binds.
function skeleton(name){
 const b=file(name+'.glb'),end=20+b.readUInt32LE(12),j=JSON.parse(b.subarray(20,end)),skin=j.skins[0];
 const bones=skin.joints.map(i=>{
  const {name,translation,rotation}=j.nodes[i],bone=new T.Bone();
  bone.name=name;bone.position.fromArray(translation);if(rotation)bone.quaternion.fromArray(rotation);
  return bone;
 });
 skin.joints.forEach((i,k)=>j.nodes[i].children?.forEach(c=>{const n=skin.joints.indexOf(c);if(n>=0)bones[k].add(bones[n])}));
 const a=j.accessors[skin.inverseBindMatrices],v=j.bufferViews[a.bufferView],at=end+8+(v.byteOffset||0)+(a.byteOffset||0);
 const inverses=bones.map((_,k)=>new T.Matrix4().fromArray(Array.from({length:16},(_,i)=>b.readFloatLE(at+k*64+i*4))));
 const root=new T.Group();for(const bone of bones)if(!bone.parent)root.add(bone);
 root.updateMatrixWorld(true);
 return {root,bones,rig:new T.Skeleton(bones,inverses),by:Object.fromEntries(bones.map(b=>[b.name,b]))};
}
const raw=name=>new Uint8Array(gunzipSync(file(name+'.android')));
const shellOf=(name,data=raw(name),bones=skeleton(name).bones)=>readShell(data,lookup(name+'.glb'),bones.map(b=>b.name));
// Changes a copy of a file. The callback gets the header and live views of the skinning bytes.
function broken(name,change){
 const data=raw(name),end=data.indexOf(10),meta=JSON.parse(new TextDecoder().decode(data.subarray(0,end)));
 let at=end+1;
 const skins=meta.counts.map(([n,corners])=>{
  at+=n*6+corners*2;
  const joint=data.subarray(at,at+n*4),weight=data.subarray(at+n*4,at+n*8);at+=n*9;
  return {joint,weight};
 });
 const part=n=>meta.parts.find(p=>p.name===n);
 change({meta,skins,part});
 const head=new TextEncoder().encode(JSON.stringify(meta)+'\n'),out=new Uint8Array(head.length+data.length-end-1);
 out.set(head);out.set(data.subarray(end+1),head.length);
 return out;
}
// Evaluated positions of one part, in the space of its owner, in model metres.
function follow(shell,part,{root,bones,rig}){
 root.updateMatrixWorld(true);rig.update();
 const home=new T.Matrix4().copy(bones.find(b=>b.name===part.joints[0]).matrixWorld).invert(),out=[];
 const p=new T.Vector3(),q=new T.Vector3(),sum=new T.Vector3(),m=new T.Matrix4();
 for(const [material,start,count] of part.ranges){
  const {position,joint,weight}=shell.layers[material];
  for(let i=start;i<start+count;i++){
   p.fromArray(position,i*3);sum.set(0,0,0);
   for(let k=i*4;k<i*4+4;k++)if(weight[k])sum.addScaledVector(q.copy(p).applyMatrix4(m.fromArray(rig.boneMatrices,joint[k]*16)),weight[k]/255);
   out.push(sum.clone().applyMatrix4(home));
  }
 }
 return out;
}
const drift=(a,b)=>Math.max(...a.map((p,i)=>p.distanceTo(b[i])))*1000;
const turn=(bone,x,y,z)=>bone.quaternion.multiply(new T.Quaternion().setFromEuler(new T.Euler(x,y,z)));

test('every hard piece has one owner on its own side, and all 30 finger joints carry a panel',()=>{
 for(const name of NAMES){
  const {bones}=skeleton(name),shell=shellOf(name,undefined,bones);
  assert.equal(bones.length,112);
  const kinds=k=>shell.parts.filter(p=>p.kind===k);
  assert.deepEqual([kinds('plate').length,kinds('ball').length,kinds('sleeve').length],[51,42,50],name);
  assert.equal(new Set(shell.parts.map(p=>p.name)).size,shell.parts.length);
  for(const side of SIDES)for(const finger of ['Thumb','Index','Middle','Ring','Pinky'])for(const n of [1,2,3])
   assert.ok(kinds('plate').some(p=>p.joints[0]===side+'Hand'+finger+n),name+' '+side+finger+n);
  // Nothing hangs on a helper joint, because only recorded clips move those.
  assert.ok(shell.parts.every(p=>p.joints.every(j=>!/(Joint|Root|Twist|Tip)$/.test(j))));
  // Left pieces lie on the left. The character faces the viewer, so left is +x.
  for(const part of shell.parts.filter(p=>p.side)){
   const [material,start,count]=part.ranges[0];
   let x=0;for(let i=start;i<start+count;i++)x+=shell.layers[material].position[i*3]/count;
   assert.ok(x*(part.side==='Left'?1:-1)>.02,name+' '+part.name);
  }
  // Every flexible piece bridges two different joints, and one of them leads to the other.
  const by=Object.fromEntries(bones.map(b=>[b.name,b]));
  for(const {name:n,joints:[a,b]} of kinds('sleeve')){
   let up=by[b];while(up&&up.name!==a)up=up.parent;
   assert.ok(a!==b&&up,n);
  }
 }
});
test('panels stay rigid while the joints next to them bend, and sleeves follow both ends',()=>{
 for(const name of NAMES){
  const rest=skeleton(name),bent=skeleton(name),shell=shellOf(name);
  for(const side of SIDES){
   const s=side==='Left'?1:-1;
   turn(bent.by[side+'Shoulder'],.1,0,.2*s);turn(bent.by[side+'Arm'],.4,.3*s,.9*s);turn(bent.by[side+'ForeArm'],1.4,.2,.3*s);turn(bent.by[side+'Hand'],.5,.3,.2*s);
   turn(bent.by[side+'UpLeg'],-1.1,.2,.2*s);turn(bent.by[side+'Leg'],1.7,0,0);turn(bent.by[side+'Foot'],.4,0,.1*s);turn(bent.by[side+'ToeBase'],.4,0,0);
   for(const f of ['Thumb','Index','Middle','Ring','Pinky'])for(const n of [1,2,3])turn(bent.by[side+'Hand'+f+n],.6,.1,.4);
  }
  for(const [n,x,y,z] of [['Hips',.1,.4,.1],['Spine',.2,.1,.05],['Spine1',.2,.2,.05],['Spine2',.1,.2,.1],['Neck',.2,.3,.1],['Head',.2,.4,.1]])turn(bent.by[n],x,y,z);
  let worst=0;
  for(const part of shell.parts.filter(p=>p.kind!=='sleeve')){
   const mm=drift(follow(shell,part,rest),follow(shell,part,bent));
   worst=Math.max(worst,mm);assert.ok(mm<.1,name+' '+part.name+' '+mm);
  }
  assert.ok(worst<.01,'far below the limit: '+worst);
  for(const part of shell.parts.filter(p=>p.kind==='sleeve'&&p.name!=='NeckBoot')){
   const [rings,seg]=part.rings,ends=who=>[...part.joints].map((j,k)=>{
    const all=follow(shell,{...part,joints:[j]},who);return k?all.slice((rings-1)*seg):all.slice(0,seg);
   });
   const [a,b]=[ends(rest),ends(bent)];
   assert.ok(drift(a[0],b[0])<.1&&drift(a[1],b[1])<.1,name+' '+part.name);
   // Seen from the first joint, the far end has to move, or the sleeve bridges nothing.
   const far=who=>follow(shell,part,who).slice((rings-1)*seg);
   assert.ok(drift(far(rest),far(bent))>.5,name+' '+part.name+' does not flex');
  }
 }
});
test('damaged shells are refused, and the rigidity check itself notices a blended panel',()=>{
 for(const name of ['c06','m01-lite']){
  const {bones}=skeleton(name),names=bones.map(b=>b.name),open=data=>readShell(data,lookup(name+'.glb'),names);
  const blended=broken(name,({meta,skins,part})=>{
   const [material,start]=part('LeftForeArm').ranges[0],{joint,weight}=skins[material];
   joint[start*4+1]=meta.joints.indexOf('LeftArm');weight[start*4]=200;weight[start*4+1]=55;
  });
  assert.throws(()=>open(blended),/Wrong (joint|weights): LeftForeArm/);
  assert.throws(()=>open(broken(name,({meta,part})=>{part('RightShin').joints=['LeftLeg']})),/Wrong side: RightShin/);
  assert.throws(()=>open(broken(name,({meta,skins,part})=>{
   const [material,start,count]=part('RightShin').ranges[0];
   for(let i=start;i<start+count;i++)skins[material].joint[i*4]=meta.joints.indexOf('LeftLeg');
  })),/Wrong joint: RightShin/);
  assert.throws(()=>open(broken(name,({meta,skins,part})=>{
   const p=part('LeftElbowCuff'),[material,start,count]=p.ranges[0],[a]=p.joints.map(n=>meta.joints.indexOf(n));
   for(let i=start*4;i<(start+count)*4;i+=4){skins[material].joint.set([a,0,0,0],i);skins[material].weight.set([255,0,0,0],i)}
  })),/Loose sleeve: LeftElbowCuff/);
  assert.throws(()=>open(broken(name,({part})=>{part('Chest').ranges[0][2]--})),/Shared triangle|Unnamed geometry/);
  assert.throws(()=>open(raw(name).slice(0,-9)),/Incomplete android body/);
  assert.throws(()=>readShell(raw(name),lookup(name==='c06'?'m01.glb':'c06-lite.glb'),names),/Wrong android body/);
  assert.throws(()=>readShell(raw(name),lookup(name+'.glb'),names.slice(1)),/Wrong android body/);
  assert.throws(()=>readShell(raw(name),lookup(name+'.glb'),names.map(n=>n==='LeftHandRing2'?'Other':n)),/Wrong android rig/);

  // The same blended vertex, past the reader: the motion check must see it move.
  const shell=open(raw(name)),part=shell.parts.find(p=>p.name==='LeftForeArm'),[material,start]=part.ranges[0];
  const rest=skeleton(name),bent=skeleton(name);turn(bent.by.LeftForeArm,1.4,0,0);
  assert.ok(drift(follow(shell,part,rest),follow(shell,part,bent))<.01);
  shell.layers[material].weight.set([200,55,0,0],start*4);shell.layers[material].joint[start*4+1]=names.indexOf('LeftArm');
  assert.ok(drift(follow(shell,part,rest),follow(shell,part,bent))>1);
 }
});
test('only A06 and M01 have an android body, and its files are listed for the build',()=>{
 assert.deepEqual(shells,['c06','m01']);
 assert.deepEqual(assets.filter(a=>a.endsWith('.android')).sort(),NAMES.map(n=>n+'.android').sort());
 for(const {id,alt} of catalog)for(const lod of ['','-lite']){
  assert.equal(hasAndroid(id+lod+'.glb'),shells.includes(id));
  if(!shells.includes(alt))assert.equal(isAndroid(alt+lod+'.glb',{bodyMode:'android'}),false);
  assert.equal(isAndroid(id+lod+'.glb',{}),false);
 }
 for(const id of shells)for(const name of WEAK[id])assert.ok(controlsFor(id).includes(name),name);
});
test('the body mode is stored with the look, and Human stays the unwritten default',()=>{
 assert.deepEqual(readStyle({bodyMode:'android',haircut:'ponytail01'},'c06'),{bodyMode:'android',haircut:'ponytail01'});
 assert.deepEqual(readStyle({bodyMode:'human',shirt:'#112233'},'m01'),{shirt:'#112233'});
 for(const [id,mode] of [['s06','android'],['m02','android'],['m01alt','android'],['c06','robot'],['c06',true],['c06',null],['c06','../m01.android']])
  assert.throws(()=>readStyle({bodyMode:mode},id),undefined,id+' '+mode);
 const base={format:'hs-project/1',id:'m01',shape:{thigh:20},gaze:.1,move:'Walk',time:1,keys:hello};
 const style={bodyMode:'android',outfit:'sport',haircut:'short04',hair:'#993322'};
 assert.deepEqual(project(JSON.parse(JSON.stringify(project({...base,style})))),{...base,style});
 assert.deepEqual(project({...base,style:{outfit:'sport'}}).style,{outfit:'sport'},'older projects open as Human');
 assert.throws(()=>project({...base,id:'f01',shape:{},style:{bodyMode:'android'}}));
 assert.deepEqual(withMode({hair:'#993322'},'android'),{hair:'#993322',bodyMode:'android'});
 assert.deepEqual(withMode(style,'human'),{outfit:'sport',haircut:'short04',hair:'#993322'});
 assert.equal(style.bodyMode,'android','the given look is not changed');
});
test('a link can ask for a body with known words only',()=>{
 assert.equal(linkedMode('c06','?body=android'),'android');
 assert.equal(linkedMode('m01','?x=1&body=human'),'human');
 for(const [id,search] of [['s06','?body=android'],['c06',''],['c06','?body=Android'],['c06','?body=https://example.com/x.android'],['','?body=android'],[undefined,'?body=android']])
  assert.equal(linkedMode(id,search),null);
});
test('a look saved by hand with a wrong body falls back instead of failing',t=>{
 const old=globalThis.localStorage,store={'look-c06':'{"bodyMode":"android"}','look-s06':'{"bodyMode":"android"}'};
 Object.defineProperty(globalThis,'localStorage',{configurable:true,value:{getItem:k=>store[k]??null}});
 t.after(()=>Object.defineProperty(globalThis,'localStorage',{configurable:true,value:old}));
 assert.deepEqual(savedStyle('c06'),{bodyMode:'android'});
 assert.deepEqual(savedStyle('s06'),{});
});
test('the switch sits above the body presets and speaks all languages',()=>{
 const page=file('index.html').toString();
 assert.ok(page.indexOf('id="bodyMode"')>page.indexOf('data-tool="Body"')&&page.indexOf('id="bodyMode"')<page.indexOf('id="buildPreset"'));
 for(const text of ['Body mode','Human','Android','Changing the body…','Body changed.','Could not load the Android body. Choose it again in Body.'])
  assert.equal(entries.get(text)?.length,8,text);
});

test('the soles rest on the floor and the rigid toes curve up like a shoe',()=>{
 // The recorded steps never bend the toe joint. A flat toe panel went 37 mm into the ground at push-off.
 for(const name of NAMES){
  const shell=shellOf(name);
  for(const side of SIDES){
   const points=kind=>shell.parts.find(p=>p.name===side+kind).ranges.flatMap(([m,start,count])=>
    Array.from({length:count},(_,i)=>new T.Vector3().fromArray(shell.layers[m].position,(start+i)*3)));
   const toe=points('Toe'),low=list=>Math.min(...list.map(p=>p.y))*1000,tip=Math.max(...toe.map(p=>p.z));
   assert.ok(Math.abs(low([...points('Foot'),...toe]))<.5,name+side+' sole '+low([...points('Foot'),...toe]));
   assert.ok(low(toe.filter(p=>p.z>tip-.01))>10,name+side+' toe tip '+low(toe.filter(p=>p.z>tip-.01)));
  }
 }
});
