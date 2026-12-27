/* Human Studio Community · © 2026 Bui Cong Nguyen · SolluxLabs.com
 * SPDX-License-Identifier: MPL-2.0 */
import test from 'node:test';
import assert from 'node:assert/strict';
import * as T from 'three';
import './canvas.mjs';
import {dressed,pose} from './actor.mjs';
import {arm} from '../src/weapons.js';
import {meet} from '../src/duet.js';
import {strike,react,still,strikesOn,setStrikes} from '../src/strikes.js';
import {partOf,routine,strikes,weaponFor} from '../src/actions.js';
import {entries} from '../src/languages.js';
const camera=new T.PerspectiveCamera();camera.position.set(0,1,6);
const air=scene=>scene.children.filter(o=>o.name==='air'),gusts=scene=>air(scene).flatMap(a=>a.children.filter(o=>o.isGroup&&o.visible));
const faces=a=>{const out=[];a.model.traverse(o=>{if(o.morphTargetInfluences)out.push(...o.morphTargetInfluences)});return out};
function run(people,move,each,step=1/60,scene=new T.Scene()){
 for(const a of people)scene.add(a.root);
 for(let t=0;t<routine(move).once;t+=step){
  people.forEach((a,i)=>{pose(a,'Studio',{},{move:partOf(move,i===1),t});arm(a,weaponFor(move))});if(people[1])meet(...people,move,t);
  people.forEach((a,i)=>strike(a,{time:t,move,foe:people[1-i],scene,camera,size:a.model.getWorldScale(new T.Vector3()).y}));
  const plain=people.map(faces);
  const hit=people[1]?[react(people[1],people[0]),react(people[0],people[1])]:[];
  each(t,hit,scene,plain);
 }
 return scene;
}
test('punches, kicks and cuts make air; a guard makes none',async()=>{
 const a=await dressed('c06-lite.glb');
 for(const [move,some] of [['Jab',true],['Cross',true],['FrontKick',true],['SideKick',true],['Roundhouse',true],['SwordLunge',true],['Guard',false]]){
  let seen=0;const scene=run([a],move,(t,h,s)=>{seen=Math.max(seen,gusts(s).length)});
  assert.equal(seen>0,some,move);
  for(const m of air(scene)[0].children)if(m.isMesh)assert.ok(m.geometry.attributes.position.array.every(Number.isFinite),move);
  still(a);assert.equal(air(scene).length,0);
 }
 a.dispose();
});
test('a gust reaches the face of the other person, and leaves nothing behind',async()=>{
 const people=[await dressed('m01-lite.glb'),await dressed('m02-lite.glb')];
 for(const step of [1/60,1/25]){
  let most=0,moved=0;
  run(people,'BoxingMatch',(t,hit,s,plain)=>{
   const h=Math.max(...hit);most=Math.max(most,h);
   const change=Math.max(...people.flatMap((a,i)=>faces(a).map((x,k)=>Math.abs(x-plain[i][k]))));
   if(h>.1)moved=Math.max(moved,change);
   if(!h)assert.ok(change<1e-6,'face at '+t);
   for(const a of people)assert.ok(faces(a).every(x=>x>=-1e-6&&x<=1.5),'range at '+t);
  },step);
  assert.ok(most>.4,'hit '+most);assert.ok(moved>.2,'face '+moved);
  const before=people.map(a=>a.joints.get('Head')[0].quaternion.clone());
  people.forEach(still);people.forEach((a,i)=>{pose(a,'Studio',{},{move:'Still'});assert.ok(faces(a).every(x=>x<.6));assert.ok(before[i])});
 }
 people.forEach(a=>a.dispose());
});
test('only fights have strike effects, they can be switched off, and the words are translated',()=>{
 for(const id of ['Jab','Combo','SwordDuel','SwordDuel~2','Sparring'])assert.ok(strikes(id),id);
 for(const id of ['Idle','Handshake','SalsaCouple','Salsa','Backflip','nothing'])assert.ok(!strikes(id),id);
 setStrikes(false);assert.equal(strikesOn(),false);setStrikes(true);assert.equal(strikesOn(),true);
 for(const w of ['Strike effects','On','Off'])assert.ok(entries.has(w),w);
});
test('who leaves for good gives the air back, and who only stops keeps it',async()=>{
 const a=await dressed('c06-lite.glb'),scene=new T.Scene(),blow=()=>{pose(a,'Studio',{},{move:'Jab',t:.2});strike(a,{time:.2,move:'Jab',scene,camera});return air(scene)[0]},first=blow(),all=new Set(),given=new Set();
 first.traverse(o=>{for(const v of [o.geometry,o.material])if(v){all.add(v);v.addEventListener('dispose',()=>given.add(v))}});assert.ok(all.size>8);
 still(a);assert.equal(given.size,0);assert.equal(blow(),first);still(a,true);assert.equal(given.size,all.size);assert.notEqual(blow(),first);a.dispose();
});
