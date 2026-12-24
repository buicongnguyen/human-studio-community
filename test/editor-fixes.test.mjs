/* Human Studio Community · Original code © 2026 Bui Cong Nguyen · SolluxLabs.com
 * SPDX-License-Identifier: MPL-2.0
 * This Source Code Form is subject to the terms of the Mozilla Public
 * License, v. 2.0. If a copy of the MPL was not distributed with this
 * file, You can obtain one at https://mozilla.org/MPL/2.0/. */
import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {runInNewContext} from 'node:vm';
import {FBXLoader} from 'three/addons/loaders/FBXLoader.js';
import * as T from 'three';
import {onPress} from '../src/press.js';
import {readMotion} from '../src/import-motion.js';
import {gunzipSync} from 'node:zlib';
import {prepare} from '../src/moves.js';
import {editor,builds} from '../src/body.js';
const web=new URL('../web/',import.meta.url);
function stage(file){
 const buf=readFileSync(new URL(file,web)),end=20+buf.readUInt32LE(12),j=JSON.parse(buf.toString('utf8',20,end));
 const read=i=>{const a=j.accessors[i],v=j.bufferViews[a.bufferView],o=buf.byteOffset+end+8+(v.byteOffset||0)+(a.byteOffset||0);return new T.BufferAttribute(new Float32Array(buf.buffer.slice(o,o+a.count*12)),3)};
 const model=new T.Group(),bones=j.nodes.slice(0,112).map(n=>{const b=new T.Bone();b.name=n.name;b.position.fromArray(n.translation);b.quaternion.fromArray(n.rotation);return b});
 bones.forEach((b,i)=>{for(const c of j.nodes[i].children||[])if(bones[c])b.add(bones[c])});
 for(const b of bones)if(!b.parent)model.add(b);
 model.updateMatrixWorld(true);const skeleton=new T.Skeleton(bones);
 for(const n of j.nodes)if(n.mesh!=null){
  const p=j.meshes[n.mesh].primitives[0].attributes,g=new T.BufferGeometry();
  g.setAttribute('position',read(p.POSITION));g.setAttribute('normal',read(p.NORMAL));g.computeBoundingBox();
  const m=new T.SkinnedMesh(g);m.name=n.name;model.add(m);m.bind(skeleton,new T.Matrix4());
 }
 return {model,joints:new Map(bones.map(b=>[b.name,[b,b.quaternion.clone()]]))};
}
test('short motions repeat over the four-second timeline and long ones over a song',async t=>{
 const old=globalThis.fetch;t.after(()=>{globalThis.fetch=old});
 globalThis.fetch=async u=>new Response(readFileSync(new URL(u,web)));
 const actor=stage('c06-lite.glb');await prepare(actor,'c06-lite.glb');actor.fit({});
 const clips=JSON.parse(gunzipSync(readFileSync(new URL('c06.moves',web))));
 const at=(move,time,bone)=>{actor.playMotion(move,time);return actor.joints.get(bone)[0].quaternion.toArray()};
 const far=(a,b)=>Math.max(...a.map((v,i)=>Math.abs(v-b[i])));
 for(const move of ['Walk','Run','Skip']){
  const long=move==='Skip'?Math.max(...clips[move].map(c=>c[2].at(-1))):actor.steps.cycle(move==='Run').seconds,span=4/Math.round(4/long);
  for(const f of [.15,.4,.65])assert.ok(far(at(move,f*span,'LeftUpLeg'),at(move,(f+1)*span,'LeftUpLeg'))<1e-4,move+' second cycle matches the first');
  assert.ok(far(at(move,4-.7*span,'LeftUpLeg'),at(move,4-.2*span,'LeftUpLeg'))>.02,move+' still moves at the end');
 }
 const first=at('Sing',20,'RightForeArm');
 assert.ok(Math.max(...[21,22,23,24,25,26,27].map(k=>far(first,at('Sing',k,'RightForeArm'))))>.01,'Sing keeps moving through a song');
});
test('an imported clip that holds a single pose shows that pose at any time',async t=>{
 const old=globalThis.fetch;t.after(()=>{globalThis.fetch=old});
 globalThis.fetch=async u=>new Response(readFileSync(new URL(u,web)));
 const actor=stage('c06-lite.glb');await prepare(actor,'c06-lite.glb');actor.fit({});
 const pose=new T.Quaternion().setFromEuler(new T.Euler(.5,.1,0)).toArray();
 const bones=['LeftArm','RightArm','LeftForeArm','RightForeArm','LeftUpLeg','RightUpLeg'];
 actor.setCustom(new T.AnimationClip('Custom',-1,bones.map(b=>new T.QuaternionKeyframeTrack(b+'.quaternion',[0],pose))));
 for(const time of [0,1,3.9])for(const b of bones){
  actor.playMotion('Custom',time);
  const seen=actor.joints.get(b)[0].quaternion.toArray();
  assert.ok(seen.every((v,i)=>Math.abs(v-pose[i])<1e-6),b+' at '+time+' s: '+seen);
 }
});
test('a slider drag that returns to its start does not corrupt the next Undo',t=>{
 const saved=Object.fromEntries(['document','localStorage','requestAnimationFrame','cancelAnimationFrame'].map(k=>[k,Object.getOwnPropertyDescriptor(globalThis,k)]));
 t.after(()=>{for(const [k,d] of Object.entries(saved))if(d)Object.defineProperty(globalThis,k,d);else delete globalThis[k]});
 const ids=new Map();
 const node=()=>{const n={value:'0',hidden:false,options:[{}],dataset:{},append(...kids){n.kids.push(...kids)},kids:[],replaceChildren(){n.kids=[]},querySelectorAll:()=>[],setAttribute(){},click(){},
  querySelector(){const i=node();i.parentElement=n;i.nextElementSibling={};return n.input=i}};n.parentElement??={hidden:false};return n};
 const define=(k,value)=>Object.defineProperty(globalThis,k,{configurable:true,writable:true,value});
 define('document',{getElementById:id=>{if(!ids.has(id))ids.set(id,node());return ids.get(id)},createElement:()=>{const n=node(),q=n.querySelector;n.querySelector=s=>{const i=q(s);Object.defineProperty(i,'id',{set:v=>ids.set(v,i)});return i};return n}});
 define('localStorage',{getItem:()=>null,setItem(){}});define('requestAnimationFrame',()=>0);define('cancelAnimationFrame',()=>{});
 const body=editor(()=>{}),height=ids.get('fit-height'),weight=ids.get('fit-weight'),preset=ids.get('buildPreset');
 // Chrome fires input, but no change, when the thumb is released where it started.
 height.value=20;height.oninput();height.value=0;height.oninput();
 preset.kids[Object.keys(builds).indexOf('Athletic')].onclick();
 weight.value=30;weight.oninput();weight.onchange();
 assert.equal(body.get(0).weight,30);
 ids.get('undoBody').onclick();
 assert.deepEqual(body.get(0),builds.Athletic);
});
const second={pointerType:'touch',pointerId:5,isPrimary:false,button:0,clientX:10,clientY:20};
test('Run responds once to a second finger and immediately to keyboard activation',()=>{
 const b={};let n=0;onPress(b,()=>n++);
 b.onpointerdown(second);b.onpointerup({...second,timeStamp:60});assert.equal(n,1,'no click needed');
 b.onclick({...second,detail:1,timeStamp:65});assert.equal(n,1,'duplicate touch click');
 b.onclick({detail:0,timeStamp:80});assert.equal(n,2,'keyboard click');
 for(const pointerType of ['touch','mouse']){
  const event={...second,isPrimary:true,pointerType};
  b.onpointerdown(event);b.onpointerup(event);b.onclick({...event,detail:1});
 }
 assert.equal(n,4);
 b.onpointerdown({button:2});assert.equal(n,4,'right button');
});
test('Run ignores cancelled, interrupted or dragged second touches',()=>{
 const b={};let n=0;const clear=onPress(b,()=>n++);
 const far={...second,clientX:50};
 for(const stop of [clear,b.onpointercancel,b.onlostpointercapture,()=>b.onpointermove(far),()=>b.onpointerup(far)]){
  b.onpointerdown(second);stop(second);b.onpointerup(second);
  b.onclick({...second,detail:1});
  assert.equal(n,0);
 }
 b.onpointerdown(second);b.onpointerup(second);assert.equal(n,1);
});
test('Space plays after the character was dragged, and Share keeps its name',async()=>{
 const nodes=new Map(),keys=[],timers=[];
 const node=id=>{if(!nodes.has(id))nodes.set(id,{id,textContent:id==='share'?'Link':id,clicks:0,click(){this.clicks++}});return nodes.get(id)};
 const document={body:{classList:{toggle:()=>false,contains:()=>false}},getElementById:node,addEventListener:(k,f)=>keys.push(f)};
 runInNewContext(readFileSync(new URL('../web/shell.js',import.meta.url),'utf8'),{document,localStorage:{},window:{},URL,
  location:{pathname:'/',href:'https://example.test/'},navigator:{clipboard:{writeText:async()=>{}}},setTimeout:f=>timers.push(f)});
 const press=target=>keys[0]({code:'Space',key:' ',target,preventDefault(){}});
 press(document.body);press({tagName:'CANVAS'});assert.equal(node('play').clicks,2);
 press({tagName:'INPUT'});press({tagName:'BUTTON'});assert.equal(node('play').clicks,2);
 const classes=new Set();
 node('share').classList={add:name=>classes.add(name),remove:name=>classes.delete(name)};
 await node('share').onclick();assert.equal(node('share').textContent,'Copied');
 assert.ok(classes.has('copied'));
 timers[0]();assert.equal(node('share').textContent,'Link');
 assert.equal(classes.has('copied'),false);
});
test('an FBX import releases only its own embedded images, even on parse errors',async t=>{
 const parse=FBXLoader.prototype.parse,create=URL.createObjectURL,revoke=URL.revokeObjectURL,released=[];
 t.after(()=>{FBXLoader.prototype.parse=parse;URL.revokeObjectURL=revoke});
 URL.revokeObjectURL=u=>{released.push(u);revoke.call(URL,u)};
 let owned;
 FBXLoader.prototype.parse=function(){
  owned=URL.createObjectURL(new Blob(['embedded']));
  this.manager.resolveURL(owned);this.manager.resolveURL('blob:https://example.test/1');
  this.manager.resolveURL('data:image/png;base64,AA');
  const root=new T.Group(),bone=new T.Bone();bone.name='mixamorigHips';root.add(bone);
  root.animations=[new T.AnimationClip('a',1,[new T.QuaternionKeyframeTrack('mixamorigHips.quaternion',[0],[0,0,0,1])])];
  return root;
 };
 const file={name:'a.fbx',size:4,arrayBuffer:async()=>new ArrayBuffer(4)};
 const tracks=await readMotion(file);
 assert.equal(tracks.length,1);assert.deepEqual(released,[owned]);assert.equal(URL.createObjectURL,create);
 FBXLoader.prototype.parse=function(){
  owned=URL.createObjectURL(new Blob(['unused']));
  this.manager.getHandler('.png').load('external.png');
 };
 await assert.rejects(readMotion(file),/self-contained/);
 assert.equal(released.length,2);assert.equal(released[1],owned);assert.equal(URL.createObjectURL,create);
});
test('real binary FBX parser frees unreferenced Video content before rejecting a missing clip',async t=>{
 const data=Buffer.alloc(1024);
 data.write('Kaydara FBX Binary  \x00\x1a\x00');data.writeUInt32LE(7400,23);
 let pos=27;
 function node(name,items,kids){
  const at=pos;pos+=13;data[at+12]=name.length;pos+=data.write(name,pos);
  const start=pos;
  for(const x of items){
   const type=typeof x==='string'?'S':typeof x==='number'?'I':'R';
   data.write(type,pos++);data.writeUInt32LE(type==='I'?x:x.length,pos);pos+=4;
   if(type!=='I')pos+=Buffer.from(x).copy(data,pos);
  }
  data.writeUInt32LE(items.length,at+4);data.writeUInt32LE(pos-start,at+8);
  kids?.();data.writeUInt32LE(pos,at);
 }
 node('Objects',[],()=>node('Video',[1,'unused','Clip'],()=>{
  node('Filename',['sample.png']);node('Content',[Buffer.from([137,80,78,71])]);
 }));
 const original=globalThis.window;
 t.after(()=>{if(original===undefined)delete globalThis.window;else globalThis.window=original});
 globalThis.window={URL};
 const revoke=t.mock.method(URL,'revokeObjectURL');
 const size=pos+173;
 await assert.rejects(readMotion({name:'unused.fbx',size,arrayBuffer:async()=>data.buffer.slice(0,size)}),/No skeletal rotation clip/);
 assert.equal(revoke.mock.callCount(),1);
});
