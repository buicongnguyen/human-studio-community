/* Human Studio Community · Original code © 2026 Bui Cong Nguyen · SolluxLabs.com
 * SPDX-License-Identifier: MPL-2.0
 * This Source Code Form is subject to the terms of the Mozilla Public
 * License, v. 2.0. If a copy of the MPL was not distributed with this
 * file, You can obtain one at https://mozilla.org/MPL/2.0/. */
import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {gunzipSync,gzipSync} from 'node:zlib';
import * as T from 'three';
import {readClay,collarLine} from '../src/clay.js';
import {lookup} from '../src/catalog.js';
import {tPose} from '../src/vrm.js';
import {page,dressed,pose} from './actor.mjs';
import {setNatural} from '../src/natural.js';
// The clay is compared with the head as it comes in the file.
setNatural(false);
const NAMES=['c06','c06-lite','m01','m01-lite'],SIDES=['Left','Right'];
const raw=name=>gunzipSync(readFileSync(new URL('../web/'+name+'.clay',import.meta.url)));
const rig=name=>{const b=readFileSync(new URL('../web/'+name+'.glb',import.meta.url)),j=JSON.parse(b.toString('utf8',20,20+b.readUInt32LE(12)));return j.skins[0].joints.map(i=>j.nodes[i].name)};
const sliders=name=>{const b=gunzipSync(readFileSync(new URL('../web/'+name+'.body',import.meta.url)));return JSON.parse(b.subarray(0,b.indexOf(10))).controls};
const open=(name,data=raw(name))=>readClay(new Uint8Array(data),lookup(name+'.glb'),rig(name),sliders(name));
// Takes a file apart, lets the test change it, and puts it together again.
function broken(name,change){
 const data=raw(name),end=data.indexOf(10),meta=JSON.parse(data.subarray(0,end)),n=meta.points,body=data.buffer.slice(data.byteOffset+end+1,data.byteOffset+data.length);
 const at=[0,n*6,n*6+meta.corners*2,n*10+meta.corners*2,n*14+meta.corners*2],parts={position:new Int16Array(body,0,n*3),index:new Uint16Array(body,at[1],meta.corners),joint:new Uint8Array(body,at[2],n*4),weight:new Uint8Array(body,at[3],n*4)};
 change({meta,...parts,led:joint=>{const j=meta.joints.indexOf(joint);for(let i=meta.rim;i<n;i++)for(let k=0;k<4;k++)if(parts.joint[i*4+k]===j&&parts.weight[i*4+k]>200)return i;throw Error(joint)}});
 return Buffer.concat([Buffer.from(JSON.stringify(meta)+'\n'),Buffer.from(body)]);
}
// Where the page would draw a point: the skinning that the graphics card does.
const drawn=(mesh,i,out=new T.Vector3())=>mesh.applyBoneTransform(i,out.fromBufferAttribute(mesh.geometry.attributes.position,i));
const settle=actor=>{actor.root.updateMatrixWorld(true);actor.model.getObjectByName('mesh_head').skeleton.update()};

test('the four clay bodies are one closed surface with one opening and sound weights',()=>{
 for(const name of NAMES){
  const shell=open(name);
  assert.ok(shell.rim>40&&shell.points<(name.endsWith('lite')?3000:9500),name);
  assert.equal(shell.joint.length,shell.weight.length);
  // Nails, chest and navel are plain, but every finger and toe area still has its own points.
  for(const side of SIDES)for(const n of ['Hand','Foot','ToeBase','HandThumb3','HandPinky3'])assert.ok(shell.joints.includes(side+n),name+' '+side+n);
 }
});
test('damaged clay files are refused before anything is shown',()=>{
 const id=new Map([['format',m=>{m.format='hs-clay/2'}],['other character',m=>{m.id='m02'}],['other detail',m=>{m.lod='-tiny'}],['bones',m=>{m.bones=65}],
  ['no unit',m=>{m.unit=0}],['negative unit',m=>{m.unit*=-1}],['text unit',m=>{m.unit=String(m.unit)}],['step',m=>{m.step=1}],['joint',m=>{m.joints[3]='Tail'}],['same joint twice',m=>{m.joints[3]=m.joints[4]}],
  ['slider',m=>{m.controls[0]='wings'}],['fewer sliders',m=>{m.controls.pop()}],['huge',m=>{m.points=4e9}],['fraction',m=>{m.points-=.5}],['corners',m=>{m.corners-=1}],['no rim',m=>{m.rim=0}],
  ['no neck',m=>{delete m.neck}],['odd neck',m=>{m.neck.line[0]=null}],['long neck',m=>{m.neck.line.push(0)}]]);
 for(const [why,edit] of id)assert.throws(()=>open('c06-lite',broken('c06-lite',({meta})=>edit(meta))),/^Error: (Wrong|Incomplete|Broken) clay/,why);
 const whole=raw('c06-lite');
 assert.throws(()=>open('c06-lite',whole.subarray(0,-2)),/Incomplete/);
 assert.throws(()=>open('c06-lite',Buffer.concat([whole,Buffer.alloc(2)])),/Broken/);
 for(const data of [Buffer.alloc(0),Buffer.from('{}\n'),Buffer.from('no header')])assert.throws(()=>open('c06-lite',data));
 assert.throws(()=>open('c06',raw('c06-lite')),/Wrong clay body/);
 const surface=[['hole',({index})=>{index.copyWithin(300,303,306)}],['flipped triangle',({index})=>{[index[300],index[301]]=[index[301],index[300]]}],['point out of range',({index})=>{index[300]=65535}],
  ['inside out',({index})=>{for(let i=0;i<index.length;i+=3)[index[i],index[i+1]]=[index[i+1],index[i]]}],['flat',({position})=>{for(let i=2;i<position.length;i+=3)position[i]=0}],
  ['off the floor',({position})=>{for(let i=1;i<position.length;i+=3)position[i]=Math.min(32767,position[i]+400)}]];
 for(const [why,edit] of surface)assert.throws(()=>open('c06-lite',broken('c06-lite',edit)),/^Error: Wrong clay surface/,why);
});
test('weights across the body, between fingers or on a missing finger are refused',()=>{
 const mix=(a,b)=>({meta,joint,weight,led})=>{const i=led(a)*4;joint.set([meta.joints.indexOf(a),meta.joints.indexOf(b),0,0],i);weight.set([200,55,0,0],i)};
 for(const [why,edit,message] of [
  ['arms',mix('LeftForeArm','RightForeArm'),/sides/],['legs',mix('LeftLeg','RightLeg'),/sides/],['fingers',mix('LeftHandIndex3','LeftHandMiddle3'),/fingers/],
  ['sum',({weight,meta})=>{weight[meta.rim*4]^=1},/sum/],['joint',({joint,meta})=>{joint[meta.rim*4]=200},/joint/],
  ['joint in an empty slot',({joint,weight,meta})=>{const i=weight.indexOf(0,meta.rim*4);joint[i]=200},/joint/],
  ['stiff thumb',({meta,joint})=>{const a=meta.joints.indexOf('RightHandThumb2'),b=meta.joints.indexOf('RightHandThumb1');joint.forEach((j,i)=>{if(j===a)joint[i]=b})},/RightHandThumb2/]])
  assert.throws(()=>open('m01-lite',broken('m01-lite',edit)),message,why);
});
test('a slider that does nothing or that tears the body apart is refused',()=>{
 for(const value of [0,32767]){
  const data=broken('c06-lite',()=>{}),end=data.indexOf(10),meta=JSON.parse(data.subarray(0,end)),each=meta.points*12,from=end+1+meta.points*14+meta.corners*2+each*meta.controls.indexOf('waist');
  for(let i=from;i<from+each;i+=2)data.writeInt16LE(value,i);
  assert.throws(()=>open('c06-lite',data),/Wrong clay slider: waist/);
 }
});
test('White Clay shows only the person\'s head, neck and the clay, on the person\'s own joints',async()=>{
 for(const name of NAMES){
  page.requests.length=0;
  const actor=await dressed(name+'.glb',{bodyMode:'white-clay',outfit:name.startsWith('m')?'sport':'s',shirt:'#ff0000'}),human=await dressed(name+'.glb',{});
  assert.deepEqual(page.requests.filter(n=>/alt|s06|\.android/.test(n)),[],name+' loads no clothes and no other body');
  pose(actor);pose(human);
  const seen=actor.model.children.filter(o=>o.isMesh&&o.visible).map(o=>o.name),face=human.model.children.filter(o=>/^mesh_(head|eyes|cornea|teeth|tongue|brows|lashes|hair)/.test(o.name));
  assert.deepEqual(seen.filter(n=>!/^mesh_(clay|neck)$/.test(n)).sort(),face.map(o=>o.name).sort());
  const {mesh}=actor.clay;
  assert.equal(mesh.skeleton,actor.model.getObjectByName('mesh_head').skeleton);
  assert.equal(mesh.material.transparent,false);
  for(const o of face){
   const same=actor.model.getObjectByName(o.name);
   for(const key of ['position','normal','skinWeight'])assert.deepEqual(same.geometry.attributes[key].array,o.geometry.attributes[key].array,name+' '+o.name+' '+key);
   assert.equal(same.morphTargetInfluences?.length,o.morphTargetInfluences?.length);
  }
  // A tint for skin or clothes must not reach the clay.
  const color=mesh.material.color.getHex();actor.applyStyle({hair:'#112233',shirt:'#ff0000',bottom:'#00ff00'});
  assert.equal(mesh.material.color.getHex(),color);
  actor.dispose();human.dispose();
 }
});
test('clay follows every slider like the person does, and comes back exactly',async()=>{
 for(const name of ['c06-lite','m01-lite']){
  const actor=await dressed(name+'.glb',{bodyMode:'white-clay'}),{mesh}=actor.clay,p=mesh.geometry.attributes.position;
  const body=actor.model.getObjectByName('mesh_body').geometry.attributes.position;
  actor.fit({});const rest=p.array.slice(),skin=body.array.slice();
  // The person under the clay, dressed. A slider has to move both about as far, in about the same place.
  const parts=actor.model.children.filter(o=>/^mesh_(body|head|tee|jeans|shorts|leggings|sneakers)/.test(o.name)).map(o=>o.geometry.attributes.position),before=parts.map(a=>a.array.slice());
  const moved=(now,was)=>{let far=0,sum=0,at=[0,0];now.forEach((a,k)=>{for(let i=0;i<a.length;i+=3){const d=Math.hypot(a[i]-was[k][i],a[i+1]-was[k][i+1],a[i+2]-was[k][i+2]);far=Math.max(far,d);sum+=d*d;at[0]+=d*d*was[k][i+1];at[1]+=d*d*Math.abs(was[k][i])}});return [far,at[0]/sum,at[1]/sum]};
  // Bare forearms and hands are the same surface in both, so the same slider has to move both alike.
  const pairs=[];
  for(let i=actor.clay.shell.rim;i<p.count;i++){
   if(Math.abs(rest[i*3])<.36)continue;
   for(let k=0;k<body.count;k++)if(Math.hypot(skin[k*3]-rest[i*3],skin[k*3+1]-rest[i*3+1],skin[k*3+2]-rest[i*3+2])<.0012){pairs.push([i,k]);break}
  }
  assert.ok(pairs.length>60,name+' '+pairs.length);
  for(const control of [...sliders(name).filter(n=>n!=='firmness'),'height'])for(const v of [-100,100]){
   actor.fit({[control]:v});
const [far,high]=moved([p.array],[rest]),[asked,there]=moved(parts.map(a=>a.array),before);
   assert.ok(far>asked*.5&&far<asked*1.2+.003,`${name} ${control} ${v} moves the clay ${(far*1000).toFixed(1)} mm and the person ${(asked*1000).toFixed(1)}`);
   assert.ok(control==='height'||Math.abs(high-there)<.13,`${name} ${control} ${v} at ${high.toFixed(2)}, not ${there.toFixed(2)} m`);
   let worst=0,low=Infinity;
   for(const [i,k] of pairs)worst=Math.max(worst,Math.hypot(...[0,1,2].map(c=>(p.array[i*3+c]-rest[i*3+c])-(body.array[k*3+c]-skin[k*3+c]))));
   for(let i=1;i<p.array.length;i+=3)low=Math.min(low,p.array[i]);
   assert.ok(worst<.002,name+' '+control+v+' arm differs by '+(worst*1000).toFixed(2)+' mm');
   assert.ok(Math.abs(low)<.001,name+' '+control+v+' sole at '+(low*1000).toFixed(2)+' mm');
   assert.ok(p.array.every(Number.isFinite));
  }
  actor.fit({});assert.deepEqual(p.array,rest,name+' no drift');
  actor.dispose();
 }
});
test('no neck skin comes out through the clay when the head turns far',async()=>{
 for(const name of NAMES){
  const actor=await dressed(name+'.glb',{bodyMode:'white-clay'}),{mesh,neck,shell}=actor.clay,g=neck.geometry,p=g.attributes.position,v=new T.Vector3();
  const height=i=>(v.fromBufferAttribute(p,i),v.y-collarLine(shell.neck,v.x,v.z)),faces=[];
  for(let i=0;i<g.index.count;i+=3){const t=[0,1,2].map(k=>g.index.getX(i+k));if(t.reduce((s,k)=>s+height(k)/3,0)<-.007)faces.push(t)}
  assert.ok(faces.length>20,name);
  for(let i=0;i<p.count;i++){let sum=0;for(let k=0;k<4;k++)sum+=g.attributes.skinWeight.getComponent(i,k);assert.ok(Math.abs(sum-1)<1e-6,name+' weights '+sum)}
  for(const turn of [{Neck:[0,.5,0],Head:[0,.5,0]},{Neck:[0,-.5,0],Head:[0,-.5,0]},{Neck:[.35,0,0],Head:[.3,0,0]},{Neck:[0,0,.35],Head:[0,0,.3]}]){
   pose(actor,'Studio',{});
   for(const [bone,r] of Object.entries(turn))actor.joints.get(bone)[0].quaternion.multiply(new T.Quaternion().setFromEuler(new T.Euler(...r)));
   settle(actor);
   const clay=Array.from({length:mesh.geometry.attributes.position.count},(_,i)=>drawn(mesh,i,new T.Vector3()).clone()),skin=Array.from({length:p.count},(_,i)=>drawn(neck,i,new T.Vector3()).clone());
   const near=[],middle=new T.Vector3();for(let i=0;i<shell.rim;i++)middle.addScaledVector(clay[i],1/shell.rim);
   for(let i=0;i<shell.index.length;i+=3){const t=[0,1,2].map(k=>clay[shell.index[i+k]]);if(t.some(q=>q.distanceTo(middle)<.2))near.push(new T.Triangle(...t))}
   const at=new T.Vector3(),normal=new T.Vector3();let worst=0;
   for(const t of faces){
    const q=new T.Vector3();for(const k of t)q.addScaledVector(skin[k],1/3);
    // Outside means in front of the clay that is nearest.
    let best=1,out=0;for(const s of near){s.closestPointToPoint(q,at);const d=at.distanceTo(q);if(d<best){best=d;s.getNormal(normal);out=q.clone().sub(at).dot(normal)}}
    worst=Math.max(worst,out);
   }
   assert.ok(worst<.0012,name+' '+JSON.stringify(turn)+' '+(worst*1000).toFixed(1)+' mm outside');
  }
  actor.dispose();
 }
});
test('the collar stays closed around the neck when the head turns and the arms go up',async()=>{
 for(const name of NAMES){
  const actor=await dressed(name+'.glb',{bodyMode:'white-clay'}),{mesh,neck,shell}=actor.clay,{index}=mesh.geometry,start=index.count-shell.rim*6;
  const edge=[...new Set(index.array.subarray(start).filter(v=>v>=shell.rim))];
  assert.equal(edge.length,shell.rim);
  for(const profile of [{},{neckLength:100,shoulderWidth:100},{neckGirth:-100,neckLength:-100},{height:100,weight:100}]){
   actor.fit(profile);pose(actor,'Studio',profile);
   const rest=[],near=[],p=neck.geometry.attributes.position,v=new T.Vector3(),q=new T.Vector3();
   for(const i of edge){let best=1;v.fromBufferAttribute(mesh.geometry.attributes.position,i);let at;for(let k=0;k<p.count;k++){const d=q.fromBufferAttribute(p,k).distanceTo(v);if(d<best){best=d;at=k}}rest.push(best);near.push(at)}
   assert.ok(Math.max(...rest)<.03,name+' '+Math.max(...rest));
   for(const turn of [{Neck:[.35,0,0],Head:[.3,0,0]},{Neck:[0,.5,0],Head:[0,.5,0]},{LeftArm:[0,0,2],RightArm:[0,0,-2]}]){
    pose(actor,'Studio',profile);
    for(const [bone,r] of Object.entries(turn))actor.joints.get(bone)[0].quaternion.multiply(new T.Quaternion().setFromEuler(new T.Euler(...r)));
    settle(actor);
    edge.forEach((i,n)=>{const d=drawn(mesh,i,v).distanceTo(drawn(neck,near[n],q))-rest[n];assert.ok(d<.012,name+' '+Object.keys(turn)+' opens by '+(d*1000).toFixed(1)+' mm')});
   }
  }
  assert.ok(Math.abs(collarLine(shell.neck,0,.05)-collarLine(shell.neck,1e-6,.05))<1e-4);
  actor.dispose();
 }
});
test('exports keep the clay, all joints and nothing hidden, and a T-pose bakes cleanly',async()=>{
 const actor=await dressed('m01-lite.glb',{bodyMode:'white-clay'});pose(actor);actor.strip();
 const parts=[];actor.model.traverse(o=>{if(o.isMesh&&o.isSkinnedMesh)parts.push(o.name)});
 assert.ok(parts.includes('mesh_clay')&&parts.includes('mesh_neck')&&!parts.some(n=>/^mesh_(body|tee-|jeans|sneakers)/.test(n)),parts.join());
 let bones=0;actor.model.traverse(o=>bones+=!!o.isBone);assert.equal(bones,112);
 actor.model.removeFromParent();actor.model.position.set(0,0,0);actor.model.updateMatrixWorld(true);tPose(actor.model);actor.model.updateMatrixWorld(true);
 const {mesh}=actor.clay,{position,normal}=mesh.geometry.attributes;
 settle(actor);
 // The baked normals look the same as in the view: outer skin only, so no crease along the collar.
 const outer=new T.BufferGeometry(),n=new T.Vector3(),m=new T.Vector3(),{rim}=actor.clay.shell;
 outer.setAttribute('position',position);outer.setIndex(new T.BufferAttribute(mesh.geometry.index.array.slice(0,-rim*6),1));outer.computeVertexNormals();
 for(let i=rim;i<position.count;i++)assert.ok(n.fromBufferAttribute(normal,i).angleTo(m.fromBufferAttribute(outer.attributes.normal,i))<.02,'shading at '+i);
 for(let i=0;i<rim;i++)assert.equal(normal.getY(i),1);
 const v=new T.Vector3(),w=new T.Vector3();let worst=0;
 for(let i=0;i<position.count;i++){worst=Math.max(worst,drawn(mesh,i,v).distanceTo(w.fromBufferAttribute(position,i)));assert.ok(Math.abs(w.fromBufferAttribute(normal,i).length()-1)<.01,'normal '+i)}
 assert.ok(worst<1e-4,'moves by '+worst*1000+' mm');
 actor.dispose();
});
test('a clay file that fails leaves nothing behind',async()=>{
 const images=page.images;
 for(const edit of [()=>new Response(null,{status:404}),data=>new Response(data.subarray(0,5000)),
  // Complete and sound, but made for a neck two centimetres higher.
  ()=>new Response(gzipSync(broken('c06',({position,meta})=>{for(let i=0;i<meta.rim;i++)position[i*3+2]+=600})))]){
  page.change.set('c06.clay',edit);
  await assert.rejects(dressed('c06.glb',{bodyMode:'white-clay'}));
  assert.equal(page.images,images);
 }
 page.change.clear();
 (await dressed('c06.glb',{bodyMode:'white-clay'})).dispose();assert.equal(page.images,images);
});
