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
import {readShell,throatGap,WEAK} from '../src/android.js';
import {readClay} from '../src/clay.js';
import {bodyOf} from '../src/bodies.js';
import {assets,catalog,lookup,bodies} from '../src/catalog.js';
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
  const position=data.subarray(at,at+n*6);at+=n*6+corners*2;
  const joint=data.subarray(at,at+n*4),weight=data.subarray(at+n*4,at+n*8);at+=n*9;
  return {position,joint,weight};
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
// Position, joints and weights of the head and the neck skin, straight from the character's file.
function throat(name){
 const b=file(name+'.glb'),end=20+b.readUInt32LE(12),j=JSON.parse(b.subarray(20,end));
 return ['mesh_head','mesh_body'].map(n=>{
  const {POSITION,JOINTS_0,WEIGHTS_0}=j.meshes[j.nodes.find(x=>x.name===n).mesh].primitives[0].attributes;
  return [POSITION,JOINTS_0,WEIGHTS_0].map(i=>{
   const a=j.accessors[i],v=j.bufferViews[a.bufferView],size=a.type==='VEC3'?3:4,Type={5126:Float32Array,5123:Uint16Array,5121:Uint8Array}[a.componentType];
   const at=b.byteOffset+end+8+(v.byteOffset||0)+(a.byteOffset||0);
   return new T.BufferAttribute(new Type(b.buffer.slice(at,at+a.count*size*Type.BYTES_PER_ELEMENT)),size,!!a.normalized);
  });
 });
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
test('a header with a wrong scale, count, range or name is refused before anything is built',()=>{
 const refuse=(name,why,change)=>{
  const names=skeleton(name).bones.map(b=>b.name);
  assert.throws(()=>readShell(broken(name,change),lookup(name+'.glb'),names),/android|part|Broken|Flat|Missing|Wrong neighbour/i,name+' '+why);
 };
 for(const name of NAMES){
  for(const unit of [0,-1/16000,'0.0000625','x',null,undefined,1/1600,1e-9,[1/16000]])refuse(name,'unit '+unit,({meta})=>{meta.unit=unit});
  for(const [why,change] of Object.entries({
   'other version':({meta})=>{meta.format='hs-android/2'},'other detail':({meta})=>{meta.lod=meta.lod?'':'-lite'},
   'negative count':({meta})=>{meta.counts[0][0]*=-1},'huge count':({meta})=>{meta.counts[0][1]=3e8},'fraction':({meta})=>{meta.counts[1][0]+=.5},'text count':({meta})=>{meta.counts[0][0]=String(meta.counts[0][0])},
   'fewer layers':({meta})=>{meta.counts.pop()},'other materials':({meta})=>{meta.materials.reverse()},'unknown group':({meta})=>{meta.groups[0]='nowhere'},'repeated joint':({meta})=>{meta.joints[1]=meta.joints[0]},
   'range outside':({part})=>{part('Chest').ranges[0][2]+=60000},'negative range':({part})=>{part('Chest').ranges[0][1]=-1},'range in no layer':({part})=>{part('Chest').ranges[0][0]=7},
   'pivot':({part})=>{part('LeftKneeBall').pivot='nowhere'},'neck limits':({meta})=>{meta.neck.front='1.4'},'neck too high':({meta})=>{meta.neck.front=meta.neck.back=2},'narrow neck':({meta})=>{meta.neck.reach=.02},
   'extra bytes':({meta})=>{meta.counts[0][1]-=3},'no hand plate':({meta,part})=>{part('LeftRing2').kind='ball'},'no neck':({meta})=>{delete meta.neck},'no parts':({meta})=>{meta.parts=[]},'part twice':({meta})=>{meta.parts[1].name=meta.parts[0].name},
   'flat body':({skins})=>{for(const s of skins)s.position.fill(0)},'flat panel':({skins,part})=>{const [m,s,c]=part('LeftForeArm').ranges[0];skins[m].position.fill(0,s*6,(s+c)*6)}
  }))refuse(name,why,change);
 }
});
test('every plate and ball is a closed body',()=>{
 for(const name of NAMES){
  const raw=gunzipSync(file(name+'.android')),end=raw.indexOf(10),meta=JSON.parse(raw.subarray(0,end));let at=end+1;
  const layers=meta.counts.map(([p,c])=>{const b=raw.buffer.slice(raw.byteOffset+at,raw.byteOffset+at+p*15+c*2);at+=p*15+c*2;return {p:new Int16Array(b,0,p*3),i:new Uint16Array(b.slice(p*6,p*6+c*2))}});
  for(const part of meta.parts.filter(p=>p.kind!=='sleeve')){
   const sides=new Map();
   for(const [m,,,first,count] of part.ranges)for(let q=first;q<first+count;q+=3){
    const t=[0,1,2].map(k=>layers[m].p.subarray(layers[m].i[q+k]*3,layers[m].i[q+k]*3+3).join());
    for(let k=0;k<3;k++){const a=t[k],b=t[(k+1)%3];if(a!==b){const key=a<b?a+'|'+b:b+'|'+a;sides.set(key,(sides.get(key)||0)+(a<b?1:-1))}}
   }
   assert.equal([...sides.values()].filter(Boolean).length,0,name+' '+part.name+' is open');
  }
 }
});
test('the boot around the throat has to bend with the neck',()=>{
 for(const name of NAMES){
  const {bones}=skeleton(name),names=bones.map(b=>b.name),open=change=>readShell(broken(name,change),lookup(name+'.glb'),names);
  const pin=owner=>({meta,skins,part})=>{
   const [m,start,count]=part('NeckBoot').ranges[0],k=meta.joints.indexOf(owner);
   for(let i=start*4;i<(start+count)*4;i+=4){skins[m].joint.set([k,0,0,0],i);skins[m].weight.set([255,0,0,0],i)}
  };
  for(const [part_,change] of [['LeftKneeBall',p=>{p.pivot='Head'}],['LeftKneeBall',p=>{delete p.pivot}],['LeftForeArm',(p,m)=>{p.groups[0]=m.groups.indexOf('RightShin')}],['LeftElbowCuff',p=>{p.joints=['LeftUpLeg','LeftLeg']}],['LeftForeArm',p=>{p.pivot='LeftHand'}]])
   assert.throws(()=>open(({meta,part})=>change(part(part_),meta)),/Wrong (neighbour|group|joint): Left/,name+' '+part_+' '+change);
  assert.throws(()=>open(({meta,skins,part})=>{
   const {ranges:[[m,start]],rings:[rings,seg]}=part('NeckBoot'),k=meta.joints.indexOf('Head');
   for(let i=(start+2*seg)*4;i<(start+(rings-1)*seg)*4;i+=4){skins[m].joint.set([k,0,0,0],i);skins[m].weight.set([255,0,0,0],i)}
  }),/Loose throat/,name+' middle rings');
  for(const owner of ['Spine2','Neck','Head'])assert.throws(()=>open(pin(owner)),/Loose (throat|sleeve): NeckBoot/,name+' '+owner);
  // Three joints are for the boot alone. Another part cannot borrow its exception.
  assert.throws(()=>open(({part})=>{part('LeftElbowCuff').joints.push('Neck')}),/Wrong binding: LeftElbowCuff/);
  assert.throws(()=>open(({part})=>{part('NeckBoot').name='NeckTube'}),/Wrong binding: NeckTube/);
  assert.throws(()=>open(({part})=>{part('NeckBoot').joints=['Spine2','Head','Neck']}),/Wrong binding: NeckBoot/);
  assert.throws(()=>open(({part})=>{part('Collar').joints=['Neck']}),/Wrong binding: Collar/);
 }
});
test('when the head turns, the top of the boot stays on the skin it covers',()=>{
 for(const name of NAMES){
  const rest=skeleton(name),names=rest.bones.map(b=>b.name),shell=shellOf(name),skin=throat(name);
  const boot=shell.parts.find(p=>p.name==='NeckBoot'),[rings,seg]=boot.rings;
  const gap=throatGap(shell,names,skin);
  assert.ok(gap.mean<.12&&gap.worst<.3,name+' '+JSON.stringify(gap));
  // Skin points right under the ring, moved with their own weights.
  const [material,start]=boot.ranges[0],p=new T.Vector3(),q=new T.Vector3(),m=new T.Matrix4();
  const place=(who,at,js,ws)=>{who.root.updateMatrixWorld(true);who.rig.update();const s=new T.Vector3();js.forEach((j,c)=>{if(ws[c])s.addScaledVector(q.copy(at).applyMatrix4(m.fromArray(who.rig.boneMatrices,j*16)),ws[c])});return s};
  const pairs=Array.from({length:seg},(_,i)=>{
   const v=start+(rings-1)*seg+i,at=p.fromArray(shell.layers[material].position,v*3).clone();let best=Infinity,near;
   for(const [P,J,W] of skin)for(let k=0;k<P.count;k++){const d=(P.getX(k)-at.x)**2+(P.getY(k)-at.y)**2+(P.getZ(k)-at.z)**2;if(d<best){best=d;near=[[0,1,2,3].map(c=>J.getComponent(k,c)),[0,1,2,3].map(c=>W.getComponent(k,c))]}}
   return {at,boot:[[0,1,2,3].map(c=>shell.layers[material].joint[v*4+c]),[0,1,2,3].map(c=>shell.layers[material].weight[v*4+c]/255)],near};
  });
  const pinned=[[names.indexOf('Spine2')],[1]];
  let worst=0,loose=0;
  for(const [x,y,z] of [[.3,0,0],[-.25,0,0],[0,.4,0],[0,-.4,0],[0,0,.25],[.2,.3,.1]]){
   const bent=skeleton(name);turn(bent.by.Neck,x/2,y/2,z/2);turn(bent.by.Head,x/2,y/2,z/2);
   for(const {at,boot:b,near} of pairs){
    const skinAt=place(bent,at,...near);
    worst=Math.max(worst,place(bent,at,...b).distanceTo(skinAt)*1000);loose=Math.max(loose,place(bent,at,...pinned).distanceTo(skinAt)*1000);
   }
  }
  assert.ok(worst<4,name+' leaves the skin by '+worst.toFixed(2)+' mm');
  assert.ok(loose>worst*2,name+': a pinned boot would leave it by '+loose.toFixed(2)+' mm');
 }
});
test('only A06 and M01 have other bodies, and their files are listed for the build',()=>{
 assert.deepEqual({...bodies},{c06:['white-clay','android'],m01:['white-clay','android']});
 for(const type of ['.android','.clay'])assert.deepEqual(assets.filter(a=>a.endsWith(type)).sort(),NAMES.map(n=>n+type).sort());
 for(const {id,alt} of catalog)for(const lod of ['','-lite']){
  for(const bodyMode of ['android','white-clay']){
   assert.equal(bodyOf(id+lod+'.glb',{bodyMode}),bodies[id]?bodyMode:'human');
   if(!bodies[alt])assert.equal(bodyOf(alt+lod+'.glb',{bodyMode}),'human');
  }
  for(const style of [undefined,{},{bodyMode:'human'},{bodyMode:'clay'},{bodyMode:'constructor'}])assert.equal(bodyOf(id+lod+'.glb',style),'human');
 }
 for(const id in bodies)for(const name of WEAK[id])assert.ok(controlsFor(id).includes(name),name);
});
test('the body mode is stored with the look, and Human stays the unwritten default',()=>{
 assert.deepEqual(readStyle({bodyMode:'android',haircut:'ponytail01'},'c06'),{bodyMode:'android',haircut:'ponytail01'});
 assert.deepEqual(readStyle({bodyMode:'human',shirt:'#112233'},'m01'),{shirt:'#112233'});
 for(const [id,mode] of [['s06','android'],['m02','android'],['m01alt','android'],['c06','robot'],['c06',true],['c06',null],['c06','clay'],['s06','white-clay'],['c06','../m01.android']])
  assert.throws(()=>readStyle({bodyMode:mode},id),undefined,id+' '+mode);
 const base={format:'hs-project/1',id:'m01',shape:{thigh:20},gaze:.1,move:'Walk',time:1,keys:hello};
 const style={bodyMode:'android',outfit:'sport',haircut:'short04',hair:'#993322'};
 assert.deepEqual(project(JSON.parse(JSON.stringify(project({...base,style})))),{...base,style});
 assert.deepEqual(project({...base,style:{outfit:'sport'}}).style,{outfit:'sport'},'older projects open as Human');
 assert.deepEqual(project(JSON.parse(JSON.stringify({...base,style:{...style,bodyMode:'white-clay'}}))).style,{...style,bodyMode:'white-clay'});
 for(const bodyMode of ['android','white-clay'])assert.throws(()=>project({...base,id:'f01',shape:{},style:{bodyMode}}));
 assert.deepEqual(withMode({hair:'#993322'},'android'),{hair:'#993322',bodyMode:'android'});
 assert.deepEqual(withMode(style,'white-clay'),{...style,bodyMode:'white-clay'});
 assert.deepEqual(withMode({hair:'#993322'},undefined),{hair:'#993322'});
 assert.deepEqual(withMode(style,'human'),{outfit:'sport',haircut:'short04',hair:'#993322'});
 assert.equal(style.bodyMode,'android','the given look is not changed');
});
test('a link can ask for a body with known words only',()=>{
 assert.equal(linkedMode('c06','?body=android'),'android');
 for(const id of ['constructor','toString','__proto__','nosuch']){assert.equal(linkedMode(id,'?body=android'),null);assert.throws(()=>readStyle({bodyMode:'android'},id))}
 assert.equal(linkedMode('m01','?x=1&body=human'),'human');
 assert.equal(linkedMode('m01','?body=white-clay'),'white-clay');
 for(const [id,search] of [['s06','?body=android'],['f01','?body=white-clay'],['c06','?body=clay'],['c06',''],['c06','?body=Android'],['c06','?body=https://example.com/x.android'],['','?body=android'],[undefined,'?body=android']])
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
 for(const text of ['Body mode','Human','White Clay','Android','A smooth, plain figure on the same skeleton. Face, hair, motion and songs stay the same.','This body hides clothes. Your outfit is kept for Human.','Could not load the White Clay body. Choose it again in Body.','Changing the body…','Body changed.','Could not load the Android body. Choose it again in Body.'])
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
// Outline of a set of triangles at one height: [width, depth]. Only the piece around the middle.
function outline(tris,y){
 const list=[];
 for(const t of tris){
  const hit=[];
  for(let k=0;k<3;k++){const p=t[k],q=t[(k+1)%3];if((p.y-y)*(q.y-y)<0)hit.push(p.clone().lerp(q,(p.y-y)/(p.y-q.y)))}
  if(hit.length===2)list.push(hit);
 }
 let low=0,high=0;
 for(let i=0;i<list.length;i++){
  const near=list.filter(h=>Math.min(h[0].x,h[1].x)<=high+.006&&Math.max(h[0].x,h[1].x)>=low-.006).flat().map(p=>p.x),a=Math.min(...near),b=Math.max(...near);
  if(a===low&&b===high)break;
  low=a;high=b;
 }
 const z=list.flat().filter(p=>p.x>=low-.001&&p.x<=high+.001&&Math.abs(p.x)<.075).map(p=>p.z);
 return [high-low,Math.max(...z)-Math.min(...z)];
}
test('the trunk panels have the proportions of the character, not of the shirt',()=>{
 for(const name of ['c06','m01']){
  const {rig,by}=skeleton(name),bones=rig.bones,shell=shellOf(name),clay=readClay(new Uint8Array(gunzipSync(file(name+'.clay'))),lookup(name+'.glb'),bones.map(b=>b.name),
   JSON.parse(gunzipSync(file(name+'.body')).toString('utf8').split('\n')[0]).controls);
  const tris=(position,index)=>Array.from({length:index.length/3},(_,i)=>[0,1,2].map(k=>new T.Vector3().fromArray(position,index[i*3+k]*3)));
  const skin=tris(clay.position,clay.index),panels=shell.parts.filter(p=>/^(Chest|UpperAbdomen|LowerAbdomen|Pelvis)$/.test(p.name)).flatMap(p=>p.ranges.flatMap(([m,,,from,count])=>tris(shell.layers[m].position,shell.layers[m].index.subarray(from,from+count))));
  const at=n=>new T.Vector3().setFromMatrixPosition(by[n].matrixWorld).y,hip=at('LeftUpLeg'),arm=at('LeftArm');
  // Between two seams, so that a gap between panels is not measured.
  let checked=0;
  for(let k=.25;k<.75;k+=.05){
   const y=hip+(arm-hip)*k,a=outline(skin,y),b=outline(panels,y);
   if(a[0]>.45||!(b[0]>.1))continue; // The hands hang beside the body here, or this is a seam.
   checked++;
   for(const n of [0,1])assert.ok(b[n]/a[n]>.93&&b[n]/a[n]<1.07,`${name} at ${y.toFixed(2)}: ${(b[n]/a[n]).toFixed(2)} of the ${n?'depth':'width'}`);
  }
  assert.ok(checked>5,name+' heights '+checked);
 }
});
test('the toe seal stays under the toe panel instead of showing between the toes',()=>{
 for(const name of NAMES){
  const {by}=skeleton(name),shell=shellOf(name);
  for(const side of SIDES){
   const {ranges:[[m,start,count]]}=shell.parts.find(p=>p.name===side+'ToeSeal'),z=Array.from({length:count},(_,i)=>shell.layers[m].position[(start+i)*3+2]);
   const joint=new T.Vector3().setFromMatrixPosition(by[side+'ToeBase'].matrixWorld).z;
   assert.ok(Math.max(...z)<joint+.016,name+side+' '+((Math.max(...z)-joint)*1000).toFixed(1));
  }
 }
});
