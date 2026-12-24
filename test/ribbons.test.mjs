/* Human Studio Community · © 2026 Bui Cong Nguyen · SolluxLabs.com
 * SPDX-License-Identifier: MPL-2.0 */
import test from 'node:test';
import assert from 'node:assert/strict';
import * as T from 'three';
import './canvas.mjs';
import {dressed,pose} from './actor.mjs';
import {secondaryMotion} from '../src/secondary-motion.js';
import {costumes,costumesFor} from '../src/costumes.js';
import {readStyle} from '../src/project.js';
import {entries} from '../src/languages.js';

const mesh=(a,part)=>a.model.children.find(o=>o.name==='mesh_costume-'+part),settings=move=>({mode:'Studio',profile:{},move});
const play=(a,move,from,to,each)=>{for(let i=from;i<to;i++){const t=i/30;pose(a,'Studio',{},{move,t});a.model.updateMatrixWorld(true);secondaryMotion(a,t,settings(move),0,1e6);each?.(i)}};
// The middle of a ribbon in the scene, in the size of the person.
const line=(a,o)=>{const v=new T.Vector3(),out=[],n=o.geometry.attributes.position.count/3,size=a.joints.get('Hips')[0].getWorldScale(new T.Vector3()).x;for(let i=0;i<n;i++){o.getVertexPosition(3*i,v);const p=v.clone();o.getVertexPosition(3*i+2,v);out.push(p.add(v).multiplyScalar(.5).applyMatrix4(o.matrixWorld).divideScalar(size))}return out};
const length=p=>p.slice(1).reduce((s,x,i)=>s+x.distanceTo(p[i]),0);
for(const id of ['c06-lite','s08'])test('ribbons of '+id+' fly, keep their length and stay on',async()=>{
 const a=await dressed(id+'.glb',{outfit:'ribbon'}),names=['sash-left','sash-right','side-left','hair-right','scarf'],own=Object.fromEntries(names.map(n=>[n,mesh(a,n)]));
 a.model.updateMatrixWorld(true);const rest=Object.fromEntries(names.map(n=>[n,length(line(a,own[n]))])),low={},high={};
 play(a,'Run',0,75,i=>{
  if(i<15||i%4)return;
  for(const n of names){
   const p=line(a,own[n]);assert.ok(p.every(q=>Number.isFinite(q.x+q.y+q.z)),n);
   assert.ok(Math.abs(length(p)/rest[n]-1)<.12,n+' length '+length(p)/rest[n]);
   const z=p.at(-1).z;low[n]=Math.min(low[n]??9,z);high[n]=Math.max(high[n]??-9,z);
  }
 });
 for(const n of names)assert.ok(high[n]-low[n]>.02,n+' moves '+(high[n]-low[n]));
 // The scarf lies on both forearms.
 const p=line(a,own.scarf),size=a.joints.get('Hips')[0].getWorldScale(new T.Vector3()).x;
 for(const side of ['Left','Right']){const at=new T.Vector3().setFromMatrixPosition(a.joints.get(side+'ForeArm')[0].matrixWorld).divideScalar(size);assert.ok(Math.min(...p.map(q=>q.distanceTo(at)))<.16,side)}
 a.dispose();
});
test('a paused ribbon is still, the same pose gives the same picture, and a file gets the resting shape',async()=>{
 const a=await dressed('c08-lite.glb',{outfit:'ribbon'}),p=mesh(a,'scarf').geometry.attributes.position,first=p.array.slice();
 play(a,'Walk',0,20);const moving=p.array.slice();assert.notDeepEqual(moving,first);
 secondaryMotion(a,19/30,settings('Walk'),0,0);assert.deepEqual(p.array.slice(),moving);
 const still=()=>{pose(a,'Studio',{},{move:'Walk',t:.4});a.model.updateMatrixWorld(true);a.costume.flow(0);return p.array.slice()};
 const one=still();play(a,'Walk',20,30);assert.deepEqual(still(),one);
 a.costume.rest();assert.deepEqual(p.array.slice(),first);a.dispose();
});
test('ribbons stay outside the chest',async()=>{
 const a=await dressed('c06-lite.glb',{outfit:'ribbon'}),v=new T.Vector3(),m=new T.Matrix4(),kit=a.costume.kit(),[chest]=a.joints.get('Spine2'),i=chest&&mesh(a,'scarf').skeleton.bones.indexOf(chest);let worst=9;
 play(a,'Run',0,60,k=>{if(k%5)return;for(const n of ['scarf','hair-left','hair-right'])for(const q of line(a,mesh(a,n))){const size=chest.getWorldScale(new T.Vector3()).x;m.multiplyMatrices(chest.matrixWorld,mesh(a,'scarf').skeleton.boneInverses[i]).invert();v.copy(q).multiplyScalar(size).applyMatrix4(m);if(v.y>kit.waist+.03&&v.y<kit.top-.35*kit.s)worst=Math.min(worst,Math.hypot(v.x,v.z-kit.hips.z))}});
 assert.ok(worst>.07,'nearest '+worst);a.dispose();
});
test('the ribbon dancer is for women of the Studio only, in three translated colors',()=>{
 assert.ok(!('ribbon' in costumes)&&!('ribbon' in costumesFor('male')));
 const c=costumesFor('female').ribbon;for(const t of [c.label,c.main,...Object.values(c.colors).map(x=>x.label)])assert.ok(entries.has(t),t);
 assert.deepEqual(readStyle({outfit:'ribbon',variant:'night'},'c06'),{outfit:'ribbon',variant:'night'});assert.throws(()=>readStyle({outfit:'ribbon'},'m01'));
});
