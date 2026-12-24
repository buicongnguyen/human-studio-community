/* Human Studio Community · © 2026 Bui Cong Nguyen · SolluxLabs.com
 * SPDX-License-Identifier: MPL-2.0 */
import test from 'node:test';
import assert from 'node:assert/strict';
import * as T from 'three';
import './canvas.mjs';
import {dressed,pose} from './actor.mjs';
import {hairs,wardrobe} from '../src/catalog.js';
import {closedHand} from '../src/fist.js';
import {arm} from '../src/weapons.js';
import {glasses} from '../src/glasses.js';
import {children} from '../src/story/list.js';
import {children as people} from '../src/story/people.js';
import {readStyle} from '../src/project.js';
import {hairTones} from '../src/outfit-ui.js';
import {entries} from '../src/languages.js';
const part=(a,n)=>a.model.children.find(o=>o.name.startsWith('mesh_'+n));
const box=o=>{o.geometry.computeBoundingBox();return o.geometry.boundingBox};
/** Triangles of the hair that stand before the pupils. */
function before(a){
 const eyes=part(a,'eyes'),e=box(eyes).getCenter(new T.Vector3()),wide=box(eyes).max.x-.012,g=part(a,'hair-').geometry,p=g.attributes.position,ix=g.index.array,v=[0,1,2].map(()=>new T.Vector3()),ray=new T.Ray(),hit=new T.Vector3();let n=0;
 for(const side of [-1,1]){ray.origin.set(side*wide,e.y,e.z+.4);ray.direction.set(0,0,-1);
  for(let t=0;t<ix.length;t+=3){v.forEach((q,k)=>q.fromBufferAttribute(p,ix[t+k]));if(ray.intersectTriangle(...v,false,hit)&&hit.z>e.z)n++}}
 return n;
}
for(const id of ['c06','m02','f01-lite'])test('every new hairstyle fits '+id+' and leaves the eyes free',async()=>{
 const family=id[0]==='m'?'male':'female';
 for(const haircut of hairs.filter(h=>Object.hasOwn(wardrobe[family].haircut,h))){
  const a=await dressed(id+'.glb',{haircut,hair:'#f2ca74'}),hair=part(a,'hair-');
  try{
   assert.equal(hair.name,'mesh_hair-'+haircut);assert.equal(a.model.children.filter(o=>o.name.startsWith('mesh_hair-')).length,1);
   assert.equal(hair.material.color.getHexString(),'f2ca74');
   for(const profile of [{},{height:60,weight:70}]){
    a.fit(profile);const p=hair.geometry.attributes.position.array;
    assert.ok(p.every(Number.isFinite));assert.equal(before(a),0,haircut);
    assert.ok(box(hair).max.y>box(part(a,'eyes')).max.y+.05,'on the head');
   }
  }finally{a.dispose()}
 }
});
test('a fist closes on every hand: tips at the palm, fingers side by side, the thumb across them',async()=>{
 for(const id of ['c06','c08','m01','m03']){
  const a=await dressed(id+'.glb',{});
  try{for(const side of ['Left','Right']){
   const hand=a.joints.get(side+'Hand')[0],fist=closedHand(a.joints,side),at=n=>{const list=[];for(let b=a.joints.get(side+'Hand'+n)[0];b!==hand;b=b.parent)list.push(b);const v=new T.Vector3();for(const b of list)v.applyQuaternion(fist.get(b)??a.joints.get(b.name)[1]).add(b.position);return v};
   assert.equal(fist.size,15);
   const size=at('Middle1').length();
   for(const f of ['Index','Middle','Ring','Pinky'])assert.ok(at(f+3).distanceTo(at(f+1))<.5*size,id+side+f);
   // The little finger used to stick out to the side.
   const across=at('Index1').sub(at('Pinky1')).normalize(),wide=n=>at(n).dot(across);
   assert.ok(wide('Pinky1')-wide('Pinky3')<.12*size,id+' little finger');
   assert.ok(wide('Thumb3')<wide('Index1')+.12*size,id+' thumb');
  }}finally{a.dispose()}
 }
});
test('glasses sit before the eyes, follow the face, and come off again',async()=>{
 for(const id of ['c08','m01-lite']){
  const a=await dressed(id+'.glb',{});
  try{for(const kind of Object.keys(glasses)){
   a.applyStyle({glasses:kind,frame:'#a5242c'});pose(a);
   const frame=part(a,'glasses-frame'),e=box(part(a,'eyes')),b=box(frame);
   assert.equal(a.model.children.filter(o=>o.name.startsWith('mesh_glasses-')).length,2);assert.equal(frame.material.color.getHexString(),'a5242c');
   assert.ok(b.max.z>e.max.z+.004&&b.max.z<e.max.z+.045,kind);assert.ok(b.min.y<e.min.y&&b.max.y>e.max.y-.004,kind);assert.ok(Math.abs(b.max.x+b.min.x)<.002);
  }
  a.applyStyle({});assert.ok(!part(a,'glasses-frame'));
  }finally{a.dispose()}
 }
});
test('settings keep glasses and hair, and refuse unknown ones',()=>{
 const style={glasses:'round',frame:'#1c1b1f',haircut:'curls-long',hair:'#f2ca74'};
 assert.deepEqual(readStyle(style,'c06'),style);
 for(const bad of [{glasses:'constructor'},{frame:'#123456'},{haircut:'braid01'}])assert.throws(()=>readStyle(bad,'m01'));
 for(const n of [...Object.values(glasses),...Object.keys(hairTones),...Object.values(wardrobe.female.haircut),...Object.values(wardrobe.male.haircut),...children.map(c=>c[1])])assert.ok(entries.has(n),n);
 assert.deepEqual(people.map(p=>p.id),children.map(c=>c[0]));
});
test('a handle lies in the hollow of the hand, clear of the finger bones, on every body',async()=>{
 for(const id of ['c06','f01','m01','m02']){
  const a=await dressed(id+'.glb');arm(a,'sword');a.root.updateMatrixWorld(true);
  const at=n=>new T.Vector3().setFromMatrixPosition(a.joints.get('Right'+n)[0].matrixWorld),size=a.model.getWorldScale(new T.Vector3()).x;
  const sword=a.model.getObjectByName('weapon_sword'),middle=sword.getWorldPosition(new T.Vector3()),axis=new T.Vector3(0,1,0).transformDirection(sword.matrixWorld);
  for(const f of ['Index','Middle','Ring'])for(const [from,to] of [[1,2],[2,3]])for(let k=0;k<=4;k++){
   const p=at('Hand'+f+from).lerp(at('Hand'+f+to),k/4).sub(middle),gap=p.addScaledVector(axis,-p.dot(axis)).length()/size;
   assert(gap>.011&&gap<.05,`${id} ${f}${from} ${gap}`);
  }
 }
});
