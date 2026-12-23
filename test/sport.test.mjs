/* Human Studio Community · © 2026 Bui Cong Nguyen · SolluxLabs.com
 * SPDX-License-Identifier: MPL-2.0 */
import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {gunzipSync} from 'node:zlib';
import {Vector3} from 'three';
import {dressed} from './actor.mjs';
import {readSport} from '../src/sport.js';
import {neckPairs} from '../src/wardrobe.js';
import {cheekTone} from '../src/portrait.js';
import {builds,readBuild,supported} from '../src/body.js';
import {readStyle} from '../src/project.js';

test('skin sample uses agreeing cheeks, never glare or a single cheek',()=>{
 const marks=[{x:20,y:20},{x:120,y:20},{x:5,y:48},{x:175,y:48}];
 const ctx=v=>({getImageData:x=>({data:new Uint8ClampedArray([x>60?v:150,92,78,255])})});
 assert.equal(cheekTone(ctx(160),marks),'#9b5c4e');
 assert.equal(cheekTone(ctx(211),marks),undefined);
 const style={outfit:'tank',footwear:'bare',portrait:{width:.02,length:0,skin:'#9b5c4e'}};
 assert.deepEqual(readStyle(style,'f01'),style);
 assert.throws(()=>readStyle(style,'m01'));
 assert.throws(()=>readStyle({...style,outfit:'s'},'s06'));
});
test('support is reversible, H is a preset, male profiles reject support',()=>{
 const shape=Object.freeze({cupsize:118,support:1}),input={format:'hs-body/1',shape};
 assert.deepEqual(readBuild(input,'f01'),shape);
 assert.throws(()=>readBuild(input,'m01'));
 assert.throws(()=>readBuild({...input,shape:{cupsize:119}},'c06'));
 assert.ok(supported(shape).bustSpacing<0);
 assert.equal(shape.bustSpacing,undefined);
});
for(const id of ['c06','c08','s06','s08','f01'])for(const suffix of ['','-lite']){
 const key=id+suffix,src=key+'.glb';
 test(key+' • neck seam, walking, supported fit and footwear',async()=>{
  const data=gunzipSync(readFileSync(new URL('../web/'+key+'.sport',import.meta.url)));
  for(const [outfit,footwear] of [['tank','bare'],['tank','shoes'],['s'],['c']]){
   const actor=await dressed(src,{outfit,footwear,portrait:{width:.04,length:.03,skin:'#ae805a'}});
   try{
    const get=part=>actor.model.getObjectByName('mesh_'+part);
    const body=get('body'),head=get('head'),top=get('base-top');
    assert.equal(body.skeleton,head.skeleton);assert.equal(body.skeleton.bones.length,112);
    assert.equal(!!get('sneakers-white'),footwear!=='bare');
    assert.ok(head.material.color.equals(body.material.color));
    actor.fit({});
    const pairs=neckPairs(head.geometry.attributes.position,body.geometry.attributes.position);
    assert.ok(pairs.length>=60);
    if(outfit==='tank'){
     const {parts,covered,seam}=readSport(data,key,actor.sliders);
     assert.ok(seam.length>=60);assert.ok(covered.length<parts[0].index.length);
     const low=Math.min(...parts[1].p.filter((_,i)=>i%3===1));
     assert.ok(Math.abs(top.geometry.boundingBox.min.y-low+.05)<.003);
     const hem=get('shorts-denim').geometry.boundingBox.min.y;
     for(const side of [-1,1])assert.ok(parts[0].p.some((x,i,p)=>i%3===0&&x*side>.05&&x*side<.16&&p[i+1]>hem+.055&&p[i+1]<hem+.105));
     if(footwear==='bare')assert.throws(()=>readSport(data.subarray(0,-1),key,actor.sliders));
    }
    const p=new Vector3(),q=new Vector3();
    const bind=top?.geometry.attributes.position.array.slice();
    for(const [t,profile] of [[.25,{...builds.Fuller,cupsize:118,support:1}],[.75,{...builds.Balanced,height:56,cupsize:-100,neckGirth:50}],[.56,{}]]){
     actor.pose([.4,0,.32,.3,.98,.86,.1],t,{move:'Walk',profile,gaze:0,shape:[],mode:'Studio'});
     actor.model.updateMatrixWorld(true);
     for(const [i,j] of pairs)assert.ok(body.getVertexPosition(i,p).distanceTo(head.getVertexPosition(j,q))<.00005);
     if(top)assert.ok(top.geometry.attributes.position.array.every(Number.isFinite));
    }
    if(top){
     const diff=top.geometry.attributes.position.array.reduce((worst,v,i)=>Math.max(worst,Math.abs(v-bind[i])),0);
     assert.ok(diff<1e-6,'Bind drift '+diff);
    }
   }finally{actor.dispose()}
  }
 });
}
