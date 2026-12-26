/* Human Studio Community · © 2026 Bui Cong Nguyen · SolluxLabs.com
 * SPDX-License-Identifier: MPL-2.0 */
// Body and clothes have weight: soft parts and loose edges come a little late, by a few millimetres.
import './canvas.mjs';
import test,{after} from 'node:test';
import assert from 'node:assert/strict';
import * as T from 'three';
import {dressed,pose} from './actor.mjs';
const {setDetail,setPart}=await import('../src/detail.js');
const {setBounce}=await import('../src/secondary-motion.js');
const {codes}=await import('../src/catalog.js');
const {routine}=await import('../src/actions.js');
const {late}=await import('../src/late.js');
after(()=>{setDetail('auto');setBounce('extra')});

// Only the body moves here: clothes and hair have tests of their own.
const make=async(src,style={},level='fine')=>{setDetail(level);setPart('cloth',false);setPart('swing',false);const a=await dressed(src,style);await a.natural?.complete();return a};
const points=a=>{a.root.updateMatrixWorld(true);const inside=a.model.matrixWorld.clone().invert();return a.model.children.filter(o=>o.isSkinnedMesh&&o.visible).flatMap(o=>{const out=[],n=o.geometry.attributes.position.count;for(let i=0;i<n;i+=Math.max(1,n>>8))out.push(o.getVertexPosition(i,new T.Vector3()).applyMatrix4(o.matrixWorld).applyMatrix4(inside));return out})};
const apart=(p,q)=>{assert.equal(p.length,q.length);return Math.max(...p.map((v,i)=>v.distanceTo(q[i])))};

test('nobody looks different while standing still, and nobody at all with the movement of the body switched off',async()=>{
 for(const src of ['f01.glb','m01.glb']){
  const a=await make(src),plain=await make(src,{},'light');
  try{assert.ok(a.natural.has('soft')&&!plain.natural.has('soft'));
   pose(a);pose(plain);assert.ok(apart(points(a),points(plain))<2e-4,src);
   setBounce('off');for(let i=0;i<20;i++)for(const x of [a,plain])pose(x,'Studio',{},{move:'Salsa',t:i/30});assert.ok(apart(points(a),points(plain))<3e-4,src);
  }finally{setBounce('extra');a.dispose();plain.dispose()}
 }
});

for(const id of codes)test(id+': swings within its limits, and every point keeps its whole weight',async()=>{
 const a=await make(id+'.glb'),{parts,list}=a.natural.part('soft');
 try{
  assert.ok(list.length>8);let most=0;
  for(const move of ['Walk','Salsa'])for(let i=0;i<40;i++){pose(a,'Studio',{},{move,t:i/30});
   for(const z of parts){const way=z.off.length();assert.ok(way<z.most*1.5,z.name);most=Math.max(most,way);if(z.out)assert.ok(z.off.dot(z.out)>-1e-6,'a hem goes into the body')}}
  assert.ok(most>.001&&most<.02,'most '+most);
  for(const o of a.model.children)if(o.isSkinnedMesh){const {skinIndex:I,skinWeight:W}=o.geometry.attributes;for(let i=0;i<W.count;i+=7){let s=0;for(let k=0;k<4;k++){s+=W.getComponent(i,k);assert.ok(I.getComponent(i,k)<o.skeleton.bones.length)}assert.ok(Math.abs(s-1)<.02,o.name)}}
 }finally{a.dispose()}
});

test('skin and clothes on it move together, on another body too',async()=>{
 const a=await make('f01.glb'),plain=await make('f01.glb',{},'light'),shape={weight:.8,height:.6};let most=0;
 try{for(const x of [a,plain])x.fit(shape);for(let i=0;i<30;i++){for(const x of [a,plain])pose(x,'Studio',shape,{move:'Walk',t:i/30});most=Math.max(most,apart(points(a),points(plain)))}
  assert.ok(most>.002&&most<.03,'most '+most);pose(a,'Studio',shape);pose(plain,'Studio',shape);assert.ok(apart(points(a),points(plain))<2e-4)}finally{a.dispose();plain.dispose()}
});

test('another body right after the first one, before any picture',async()=>{
 for(const shape of [{hips:1},{height:-1},{nothing:1}]){const out=[];for(const level of ['fine','light']){const a=await make('m01.glb',{outfit:'knight'},level);a.fit(shape);pose(a,'Studio',shape);out.push(points(a));a.dispose()}assert.ok(apart(...out)<2e-4,JSON.stringify(shape))}
});

test('a dance that repeats closes without a jump',async()=>{
 const a=await make('f01.glb'),round=routine('Salsa').seconds,n=Math.round(round*30);let last,most=0,wrap=0;
 try{for(let i=0;i<=n+3;i++){pose(a,'Studio',{},{move:'Salsa',t:(i/30)%round});const now=a.natural.part('soft').list.map(j=>j.b.quaternion.clone());if(last){const way=Math.max(...now.map((q,k)=>q.angleTo(last[k])));if(i===n)wrap=way;else most=Math.max(most,way)}last=now}assert.ok(wrap<=most,wrap+' '+most)}finally{a.dispose()}
});

test('it is a switch of its own',async()=>{
 setDetail('fine');setPart('soft',false);const a=await make('m01.glb');try{assert.ok(!a.natural.has('soft'));let n=0;a.root.traverse(o=>{if(/^Soft_/.test(o.name))n++});assert.equal(n,0)}finally{a.dispose();setPart('soft',true)}
});

test('how much time has passed between two pictures',()=>{
 const seen=[],times=[],l=late((v,t)=>times.push(t),dt=>seen.push(dt)),go=(t,c)=>{seen.length=times.length=0;l.pose([],t,c);return seen.at(-1)},near=(a,b)=>assert.ok(Math.abs(a-b)<1e-9,a+' '+b),{seconds}=routine('Salsa');
 // A new movement gets a run-up: its first pictures are worked out unseen.
 near(go(2,{move:'Salsa'}),.05);assert.ok(times.length>10&&times.at(-1)===2);assert.equal(seen[0],undefined);
 near(go(2.1,{move:'Salsa'}),.1);assert.equal(times.length,1);near(go(2.05,{move:'Salsa'}),.05);
 for(let t=2.1;t<seconds-.02;t+=.1)go(t,{move:'Salsa'});go(seconds-.02,{move:'Salsa'});near(go(.03,{move:'Salsa'}),.05);
 near(go(.03,{move:'Salsa',dt:.02}),.02);assert.equal(go(0,{move:'Still'}),undefined);
 // Somebody who is posed in several steps tells the time at the end.
 seen.length=0;l.pose([],1,{move:'Walk',told:true});assert.equal(seen.length,0);l.at(1);l.at(1.04);near(seen.at(-1),.04);
});
