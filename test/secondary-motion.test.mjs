/* Human Studio Community · © 2026 Bui Cong Nguyen · SolluxLabs.com
 * SPDX-License-Identifier: MPL-2.0 */
import test from 'node:test';
import assert from 'node:assert/strict';
import * as T from 'three';
import {dressed,pose} from './actor.mjs';
import {secondaryMotion,setBounce,bounce} from '../src/secondary-motion.js';
import {dances,fights} from '../src/actions.js';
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
// Skin and clothes of the trunk, posed. Heights are signed: below 0 is inside.
function trunk(a){
 return a.model.children.filter(o=>o.isSkinnedMesh&&o.visible&&!/^mesh_(hair|head|eyes|brows|lashes|teeth|tongue|sneakers)/.test(o.name)).map(o=>{
  const {position,skinIndex,skinWeight}=o.geometry.attributes,own=o.skeleton.bones.map(b=>/^(Hips|Spine\d?|Neck|(Left|Right)UpLeg.*)$/.test(b.name)),ids=[];
  for(let i=0;i<position.count;i+=3){let s=0;for(let k=0;k<4;k++)if(own[skinIndex.getComponent(i,k)])s+=skinWeight.getComponent(i,k);if(s>.9)ids.push(i)}
  return {o,ids};
 });
}
function depths(a,parts){
 const found=['Left','Right'].flatMap(s=>['Hand','HandMiddle1','HandMiddle3','HandPinky2'].map(n=>({n:s+n,v:a.joints.get(s+n)[0].getWorldPosition(new T.Vector3()),d:.02,h:0}))),p=new T.Vector3(),n=new T.Vector3(),m=new T.Matrix4();
 for(const {o,ids} of parts){
  const {position,skinIndex,skinWeight,normal}=o.geometry.attributes;
  const mats=o.skeleton.bones.map((b,k)=>new T.Matrix4().multiplyMatrices(b.matrixWorld,o.skeleton.boneInverses[k]).multiply(o.bindMatrix).elements);
  for(const i of ids){
   m.elements.fill(0);
   for(let k=0;k<4;k++){const w=skinWeight.getComponent(i,k);if(w)mats[skinIndex.getComponent(i,k)].forEach((x,j)=>{m.elements[j]+=x*w})}
   p.fromBufferAttribute(position,i).applyMatrix4(m);
   for(const f of found){const d=p.distanceToSquared(f.v);if(d<f.d){f.d=d;f.h=n.fromBufferAttribute(normal,i).transformDirection(m).dot(p.clone().sub(f.v))*-1}}
  }
 }
 return found;
}
for(const {id} of catalog)test(id+' keeps both hands out of the body in every dance and fighting move',async()=>{
 const a=await dressed(id+'-lite.glb');
 try{
  const parts=trunk(a);
  for(const act of [...dances,...fights])for(let t=0;t<act.once;t+=.1){
   pose(a,'Studio',{},{move:act.id,t});a.model.updateMatrixWorld(true);
   // In a side kick the flaring hem of the loose shorts brushes the little finger of a fist, 2.07 cm at the joint.
   for(const f of depths(a,parts))assert.ok(f.h>-.022,`${id} ${act.id} ${f.n} at ${t.toFixed(1)} s: ${(100*f.h).toFixed(1)} cm`);
  }
 }finally{a.dispose()}
});
test('dances look the same on a body that was edited before and on a fresh one',async()=>{
 // Two bodies whose leg bones have the same total length, found by an independent review.
 const one={thighLength:-4,shinLength:47,hipWidth:-49},two={thighLength:46,shinLength:-23,hipWidth:-35};
 const feet=(a,shape,move)=>{const out=[];for(let i=0;i<24;i++){pose(a,'Studio',shape,{move,t:i*.2});a.model.updateMatrixWorld(true);for(const n of ['LeftToeBase','RightToeBase','LeftHand','RightHand'])out.push(a.joints.get(n)[0].getWorldPosition(new T.Vector3()))}return out};
 for(const move of ['Salsa','ModernDance']){
  const edited=await dressed('c06-lite.glb'),fresh=await dressed('c06-lite.glb');
  try{
   feet(edited,one,move);const a=feet(edited,two,move),b=feet(fresh,two,move);
   const far=Math.max(...a.map((p,i)=>p.distanceTo(b[i])));
   assert.ok(far<1e-5,move+' differs by '+(1000*far).toFixed(1)+' mm');
  }finally{edited.dispose();fresh.dispose()}
 }
});
function frame(a,t,move,profile={},heading=0){
 pose(a,'Studio',profile,{move,t});
 secondaryMotion(a,t,{move,profile},heading);
}
test('secondary motion is preview-only, keyed per material, reversible and bounded',async()=>{
 setBounce('natural');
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
   assert.ok(mc>.001&&mc<.014);
   assert.ok(mh>.01&&mh<.09);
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
 setBounce('natural');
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
  assert.ok(supported<fast*.85&&supported>fast*.55);
  for(const move of ['Walk','Run',dances[2].id,'Sing']){
   const [mc,mh]=peak(30,1,move);
   assert.ok(mc>0&&mc<.014&&mh>0&&mh<.09);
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

test('bounce can be off, natural, extra or super',async()=>{
 const a=await dressed('f01.glb',{outfit:'tank',haircut:'ponytail01'});
 try{
  frame(a,0,'Dance');
  const {top,hair}=checks(a),c=compiled(top).uniforms.hsFollow.value,l=compiled(hair).uniforms.hsFollow.value;
  const peak=name=>{
   setBounce(name);let mc=0,mh=0;
   for(let i=0;i<=60;i++){frame(a,i/30,'Dance');mc=Math.max(mc,norm(c));mh=Math.max(mh,norm(l))}
   return [mc,mh];
  };
  const [c0,h0]=peak('off'),[c1,h1]=peak('natural'),[c2,h2]=peak('extra'),[c3,h3]=peak('super');
  assert.equal(c0+h0,0);
  assert.ok(c1>.001&&c2>c1*1.4&&c2<.02);
  assert.ok(h1>.01&&h2>h1*1.1&&h2<.12);
  assert.ok(c3>c2*1.2&&c3<.03&&h3>h2&&h3<.16,[c3,h3].join());
 }finally{setBounce('natural');a.dispose()}
});
