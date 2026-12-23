/* Human Studio Community · © 2026 Bui Cong Nguyen · SolluxLabs.com
 * SPDX-License-Identifier: MPL-2.0 */
import test from 'node:test';
import assert from 'node:assert/strict';
import * as T from 'three';
import {dressed,pose} from './actor.mjs';
import {secondaryMotion} from '../src/secondary-motion.js';
import {club} from '../src/club.js';
import {catalog} from '../src/catalog.js';

function compiled(o){
 const shader={...T.ShaderLib.standard,uniforms:{}};
 o.material.onBeforeCompile(shader);
 return shader;
}
function checks(a){
 const top=a.model.children.find(o=>/^mesh_(tee-|base-top)/.test(o.name));
 const hair=a.model.children.find(o=>o.name.startsWith('mesh_hair-'));
 const body=a.model.getObjectByName('mesh_body');
 return {hair,body,top};
}
const norm=v=>Math.hypot(v.x,v.y,v.z);
test('Dance keeps both wrists outside the torso across the cast, regardless of viewer rotation',async()=>{
 for(const {id} of catalog){
  const a=await dressed(id+'-lite.glb');
  try{
   const local=name=>a.model.worldToLocal(a.joints.get(name)[0].getWorldPosition(new T.Vector3()));
   for(let i=0;i<=120;i++){
    a.root.rotation.set(.3,i*.07,0);
    pose(a,'Studio',{}, {move:'Dance',t:i/30});
    const hips=local('Hips');
    for(const side of ['Left','Right']){
     const hand=local(side+'Hand').sub(hips);
     assert.ok(Math.hypot(hand.x,hand.z)>.12*a.height*.01,id+' '+side+' frame '+i);
    }
   }
  }finally{a.dispose()}
 }
});
function frame(a,t,move,profile={},heading=0){
 pose(a,'Studio',profile,{move,t});
 secondaryMotion(a,t,{move,profile},heading);
}
test('secondary motion is preview-only, keyed per material, reversible and bounded',async()=>{
 for(const id of ['f01','c06','s06','c08','s08'])for(const suffix of ['','-lite']){
  const style={outfit:'tank',haircut:suffix?'long01':'ponytail01'};
  const a=await dressed(id+suffix+'.glb',style);
  try{
   const {top,hair,body}=checks(a);
   const options={cupsize:118};
   const key=hair.material.customProgramCacheKey();
   pose(a,'Studio',options,{move:'Dance',t:0});
   const lighting=compiled(hair).fragmentShader;
   const buffers=[top,hair,body].map(o=>o.geometry.attributes.position);
   const versions=buffers.map(p=>p.version);
   const original=buffers.map(p=>p.array.slice());
   frame(a,0,'Dance',options);
   const cloth=compiled(top),tail=compiled(hair);
   assert.equal(hair.material.customProgramCacheKey(),key+'/secondary/locks');
   assert.notEqual(top.material.customProgramCacheKey(),hair.material.customProgramCacheKey());
   assert.equal(tail.fragmentShader,lighting);
   assert.match(cloth.vertexShader,/#ifndef USE_MORPHTARGETS/);
   const swing=tail.vertexShader.indexOf('transformed+=hsFollow.xyz*weight');
   assert.ok(swing>=0&&swing<tail.vertexShader.indexOf('#include <skinning_vertex>'));
   const c=cloth.uniforms.hsFollow.value,l=tail.uniforms.hsFollow.value;
   assert.equal(compiled(body).uniforms.hsFollow.value,c);
   assert.equal(norm(c)+norm(l),0);
   let mc=0,mh=0;
   for(let i=1;i<=30;i++){
    frame(a,i/30,'Dance',options);
    mc=Math.max(mc,norm(c));mh=Math.max(mh,norm(l));
   }
   assert.ok(mc>.001&&mc<.009);
   assert.ok(mh>.01&&mh<.07);
   const snapshot=[...c,...l];
   a.root.rotation.y=2.5;
   frame(a,1,'Dance',options);
   assert.deepEqual([...c,...l],snapshot);
   frame(a,1.6,'Dance',options);
   assert.equal(norm(c)+norm(l),0);
   frame(a,.6,'Dance',options);
   assert.equal(norm(c)+norm(l),0);
   assert.deepEqual(buffers.map(p=>p.version),versions);
   assert.ok(buffers.every((p,i)=>original[i].every((v,j)=>v===p.array[j])));
   frame(a,.63,'Dance',options);
   frame(a,.66,'Still',options);
   assert.equal(norm(c)+norm(l),0);
  }finally{a.dispose()}
 }
});

test('supported outfit dampens the same pose, consistent across 20 to 60 Hz',async()=>{
 const a=await dressed('f01.glb',{outfit:'tank',haircut:'ponytail01'});
 try{
  frame(a,0,'Dance');
  const {top,hair}=checks(a);
  const c=compiled(top).uniforms.hsFollow.value,l=compiled(hair).uniforms.hsFollow.value;
  function peak(fps,support,move='Dance'){
   let mc=0,mh=0;
   for(let i=0;i<=fps*2;i++){
    frame(a,i/fps,move,{support});
    mc=Math.max(mc,norm(c));mh=Math.max(mh,norm(l));
   }
   return [mc,mh];
  }
  const [fast,tail]=peak(60,0),[slow,hairSlow]=peak(20,0),[supported]=peak(60,1);
  assert.ok(Math.abs(1-slow/fast)<.2);
  assert.ok(Math.abs(1-hairSlow/tail)<.2);
  assert.ok(supported<fast*.6&&supported>fast*.35);
  for(const move of ['Walk','Run',club[2].id,'Sing']){
   const [mc,mh]=peak(30,1,move);
   assert.ok(mc>0&&mc<.009&&mh>0&&mh<.07);
  }
  frame(a,2.03,'Sing',{support:1},.25);
  assert.ok(norm(l)>0);
  frame(a,2.06,'Sing',{support:0});
  assert.equal(norm(l)+norm(c),0,'changing fit clears old pose');
 }finally{a.dispose()}
});

test('short hair and hard panels remain static; system preference clears existing motion',async t=>{
 const prefs={matches:true};
 const orig=globalThis.matchMedia;
 globalThis.matchMedia=()=>prefs;
 t.after(()=>{if(orig)globalThis.matchMedia=orig;else delete globalThis.matchMedia});
 const {secondaryMotion:preview}=await import('../src/secondary-motion.js?reduced');
 for(const [id,style] of [['m03',{}],['c06',{bodyMode:'android'}],['c06',{bodyMode:'white-clay'}],['f01',{}]]){
  const a=await dressed(id+'-lite.glb',style);
  try{
   const {top,hair}=checks(a),settings={move:'Dance',profile:{}};
   const action=t=>{pose(a,'Studio',settings.profile,{move:'Dance',t});preview(a,t,settings)};
   prefs.matches=true;action(0);
   assert.ok(!compiled(hair).uniforms.hsFollow);
   prefs.matches=false;action(.04);action(.08);
   if(id!=='f01')assert.ok(!compiled(top).uniforms.hsFollow);
   if(id==='m03'){assert.ok(!compiled(hair).uniforms.hsFollow);continue}
   const v=compiled(hair).uniforms.hsFollow.value;
   assert.ok(norm(v)>0);
   prefs.matches=true;action(.1);
   assert.equal(norm(v),0);
  }finally{a.dispose()}
 }
});
