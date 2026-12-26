/* Human Studio Community · © 2026 Bui Cong Nguyen · SolluxLabs.com
 * SPDX-License-Identifier: MPL-2.0 */
import test from 'node:test';
import assert from 'node:assert/strict';
import {skinLift,legMask} from '../src/finish.js';
import {softenHair} from '../src/hair-map.js';
import {catalog} from '../src/catalog.js';
import {dressed} from './actor.mjs';

test('leg correction uses the arms as reference and skips missing, already matched or implausible samples',()=>{
 const map=new Uint8ClampedArray(256*256*4);
 const measure=()=>skinLift(map,256,256);
 assert.equal(measure(),null);
 map.fill(184);
 for(let i=3;i<map.length;i+=4)map[i]=255;
 assert.equal(measure(),null);
 const legs=v=>{
  for(let i=map.length/2;i<map.length;i+=4)map[i]=map[i+1]=map[i+2]=v;
  return measure();
 };
 assert.equal(legs(208),null);
 assert.equal(legs(67),null);
 assert.deepEqual(legs(160),Array(3).fill(.94*24));
 assert.deepEqual(legs(135),[36,36,36]);
});
test('leg mask includes both shins but excludes the mouth, arms and every bundled head vertex',async()=>{
 for(const x of [.19,.572])assert.equal(legMask(x,.72),1);
 for(const [u,v] of [[.158,.174],[.381,.75],[.64,.64],[.16,.91]])assert.equal(legMask(u,v),0);
 for(const {id} of catalog)for(const suffix of ['','-lite']){
  const a=await dressed(id+suffix+'.glb');
  try{
   const uv=a.model.getObjectByName('mesh_head').geometry.attributes.uv;
   for(let i=0;i<uv.count;i++)assert.equal(legMask(uv.getX(i),uv.getY(i)),0,id+' head '+i);
  }finally{a.dispose()}
 }
});
test('hair rolloff preserves roots, opacity and ordering, and compresses bright streaks',()=>{
 const data=Uint8ClampedArray.from({length:1024},(_,i)=>i%4===3?128:i>>2);
 data.set([245,245,245,0],0);
 softenHair(data);
 assert.deepEqual([...data.slice(0,4)],[245,245,245,0]);
 for(let i=1;i<256;i++){
  assert.equal(data[4*i+3],128);
  if(i<120)assert.equal(data[4*i],i);
  if(i>1)assert.ok(data[4*i]>=data[4*i-4]);
 }
 assert.ok(data[1020]<212&&data[1020]>170);
});
