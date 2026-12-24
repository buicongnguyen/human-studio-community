/* Human Studio Community · © 2026 Bui Cong Nguyen · SolluxLabs.com
 * SPDX-License-Identifier: MPL-2.0 */
import test from 'node:test';
import assert from 'node:assert/strict';
import * as T from 'three';
import './canvas.mjs';
import {dressed,pose,page} from './actor.mjs';
import {costumes,costumesFor,extrasOf,grown} from '../src/costumes.js';
import {readStyle} from '../src/project.js';
import {entries} from '../src/languages.js';
import {secondaryMotion} from '../src/secondary-motion.js';

const names=Object.keys(costumes),family=id=>id[0]==='m'?'male':'female',gown=(id,name)=>id[0]==='m'?null:costumesFor('female')[name].dress,mesh=(a,part)=>a.model.children.find(o=>o.name.startsWith('mesh_'+part));
const sound=o=>{
 const {position:p,normal:n,skinIndex:b,skinWeight:w}=o.geometry.attributes,ix=o.geometry.index.array;
 assert.ok(p.array.every(Number.isFinite)&&n.array.every(Number.isFinite),o.name+' numbers');
 assert.ok(ix.length&&ix.every(i=>i<p.count),o.name+' triangles');
 for(let i=0;i<p.count;i++){let s=0;for(let k=0;k<4;k++){s+=w.getComponent(i,k);assert.ok(b.getComponent(i,k)<112)}assert.ok(Math.abs(s-1)<.002,o.name+' weight '+s)}
};
for(const id of ['c06','m02','f01-lite','m01-lite'])test('every costume fits '+id+', also after the body changes',async()=>{
 for(const name of Object.keys(costumesFor(id[0]==='m'?'male':'female'))){
  const a=await dressed(id+'.glb',{outfit:name});
  try{
   assert.equal(a.model.children.filter(o=>o.name.startsWith('mesh_costume-')).length,(gown(id,name)?.extras??extrasOf(name)).length,name);
   assert.equal(a.wearing?.id,gown(id,name)?undefined:name);
   if(a.wearing)assert.equal(a.model.children.filter(o=>/^mesh_(wear|shoes)-/.test(o.name)).length,a.wearing.parts.length,name);
   assert.ok(!mesh(a,'tee-')&&!mesh(a,'leggings-')&&(!!gown(id,name)||!mesh(a,'shorts-')),'the first clothes are gone');
   const parts=a.model.children.filter(o=>/^mesh_(costume-|wear-|shoes-|sweater|jeans|sneakers|body|base-top|shorts-)/.test(o.name));parts.forEach(sound);
   const before=parts.map(o=>o.geometry.attributes.position.array.slice());
   assert.ok(parts.length>2);a.fit({weight:80,height:50,waist:40});parts.forEach(sound);
   for(const [i,o] of parts.entries())assert.notDeepEqual(o.geometry.attributes.position.array,before[i],name+' '+o.name+' follows the body');
   a.fit({});
   for(const [i,o] of parts.entries()){let far=0;const now=o.geometry.attributes.position.array;for(let k=0;k<now.length;k++)far=Math.max(far,Math.abs(now[k]-before[i][k]));assert.ok(far<5e-5,name+' '+o.name+' returns, '+far)}
  }finally{a.dispose()}
 }
 assert.equal(page.images,0,'no image stays in memory');
});
test('a belt lies on the clothes',async()=>{
 const a=await dressed('m01-lite.glb',{outfit:'knight'}),kit=a.costume.kit();
 const width=(o,y,h)=>{const p=o.geometry.attributes.position;let r=0;for(let i=0;i<p.count;i++)if(Math.abs(p.getY(i)-y)<h&&Math.abs(kit.armOf(o.geometry.attributes,i))<.3)r=Math.max(r,Math.abs(p.getX(i)));return r};
 assert.ok(width(mesh(a,'costume-belt'),kit.waist,.05)>width(mesh(a,'wear-rehmanpolanski_viking_tunic'),kit.waist,.02)-.012);
 a.dispose();
});
test('a cape stays behind the back, hangs still in a pause and swings with a run',async()=>{
 const a=await dressed('c06-lite.glb',{outfit:'hero'}),cape=mesh(a,'costume-cape'),p=cape.geometry.attributes.position,settings={mode:'Studio',profile:{},move:'Run'};
 const back=a.costume.kit().joint('Spine2').z;
 let least=Infinity,most=-Infinity;
 for(let i=0;i<90;i++){
  const t=i/30;pose(a,'Studio',{},{move:'Run',t});secondaryMotion(a,t,settings,0,1e6);
  for(let k=30;k<p.count;k++)assert.ok(p.getZ(k)<back,'in front of the spine');
  const low=p.getZ(p.count-8);if(i>10){least=Math.min(least,low);most=Math.max(most,low)}
 }
 assert.ok(most-least>.01,'swing '+(most-least));
 const still=p.array.slice();secondaryMotion(a,89/30,settings,0,0);assert.deepEqual(p.array,still);
 a.dispose();
});
test('game heroes are for grown-ups, and every part of them can be built',async()=>{
 for(const id of grown){assert.ok(!(id in costumes));assert.ok(entries.has(costumesFor('female')[id].label));assert.equal(id in costumesFor('male'),id!=='kungfu')}
 for(const who of ['c06-lite.glb','m02-lite.glb'])for(const outfit of grown){
  if(!(outfit in costumesFor(family(who))))continue;
  const a=await dressed(who,{outfit});
  try{
   pose(a,'Studio',{},{move:'Run',t:.4});a.model.updateMatrixWorld(true);
   // The commando wears nothing that flies.
   assert.equal(a.costume.ribbons().length>1,outfit!=='commando',outfit);
   a.model.traverse(o=>{if(o.isMesh&&o.visible)for(const v of o.geometry.attributes.position.array)if(!Number.isFinite(v))assert.fail(outfit+' '+o.name)});
  }finally{a.dispose()}
 }
});
test('saved looks and links accept only known costumes',()=>{
 for(const name of names)assert.deepEqual(readStyle({outfit:name},'m02'),{outfit:name});
 for(const bad of ['constructor','__proto__','toString','ninja',7])assert.throws(()=>readStyle({outfit:bad},'c06'));
 for(const c of Object.values(costumes))assert.ok(entries.has(c.label),c.label+' has translations');
});
test('another body hides the costume and does not load it',async()=>{
 page.requests.length=0;const a=await dressed('c06-lite.glb',{outfit:'pirate',bodyMode:'android'});
 assert.ok(!a.costume&&!page.requests.some(n=>n.endsWith('.costume')));a.dispose();
});
test('a costume keeps the chosen hair',async()=>{
 const a=await dressed('c06-lite.glb',{outfit:'chef',haircut:'ponytail01'});assert.ok(mesh(a,'hair-ponytail01')&&mesh(a,'wear-elvs_unisex_chef_hat_1'));a.dispose();
});
