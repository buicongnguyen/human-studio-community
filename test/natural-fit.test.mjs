/* Human Studio Community · © 2026 Bui Cong Nguyen · SolluxLabs.com
 * SPDX-License-Identifier: MPL-2.0 */
// New natural bodies in all kinds of clothes and hair: what somebody wears follows the body, also when it was made for
// another character, and the body on the screen has the lengths that the table of the sliders says.
import './canvas.mjs';
import test from 'node:test';
import assert from 'node:assert/strict';
import * as T from 'three';
const {dressed,plain,pose}=await import('./actor.mjs');
const {catalog,outfits}=await import('../src/catalog.js');
const {costumesFor}=await import('../src/costumes.js');
const {another,own}=await import('../src/natural-body.js');
const {LINKS}=await import('../src/body-links.js');
const numbers=a=>a.model.children.filter(o=>o.isSkinnedMesh).map(o=>[o.name,o.geometry.attributes.position.array.slice()]);
/** The neck: head and body share one ring there and move it alike. */
function neck(a,move,t,profile){
 const [head,body]=['mesh_head','mesh_body'].map(n=>a.model.getObjectByName(n)),key=(o,i)=>[0,1,2].map(k=>Math.round(o.geometry.attributes.position.getComponent(i,k)*1e6)).join(),ring=new Map(),both=[],v=new T.Vector3(),w=new T.Vector3();
 for(let i=0;i<head.geometry.attributes.position.count;i++)ring.set(key(head,i),i);
 for(let i=0;i<body.geometry.attributes.position.count;i++)if(ring.has(key(body,i)))both.push([ring.get(key(body,i)),i]);
 pose(a,'Studio',profile,{move,t});a.root.updateMatrixWorld(true);
 let most=0;for(const [i,j] of both)most=Math.max(most,head.getVertexPosition(i,v).distanceTo(body.getVertexPosition(j,w)));
 return [both.length,most];
}
for(const {id,kit,hair,family} of catalog)test(id+': the other kit and the hair of somebody else follow every body',async()=>{
 const src=id+'.glb',outfit={c:'s',s:'c',casual:'sport',sport:'casual'}[kit],haircut=family==='male'?'curls-short':hair==='long01'?'ponytail01':'long01';
 for(const style of [{outfit},{haircut},{outfit,haircut},...(family==='female'?[{outfit:'tank',haircut}]:[])]){
  const a=await dressed(src,style),off=await plain(src,style);await a.natural.complete();
  for(const shape of [{...own(id),hipWidth:44},another(id,3),{height:-60},{}]){
   a.fit(shape);off.fit(shape);const as=new Map(numbers(off));let same=0;
   for(const [name,p] of numbers(a)){
    const o=a.model.getObjectByName(name),I=o.geometry.attributes.skinIndex.array;let joint=0;for(const i of I)if(i>joint)joint=i;
    assert.ok(joint<o.skeleton.bones.length,name+' names a joint that is not there');
    // Natural movement has another mouth and its own socks, takes the skin a little back under the sleeves, and its calm face has closed
    // lips and eyes that look ahead. The rest lies where it lay.
    if(/teeth|tongue|under-/.test(name))continue;
    const q=as.get(name);assert.equal(p.length,q?.length,name);let far=0;for(let i=0;i<p.length;i++)far=Math.max(far,Math.abs(p[i]-q[i]));
    assert.ok(far<({mesh_body:.007,mesh_head:.002,mesh_eyes:.004,mesh_cornea:.004}[name]??1e-6),`${JSON.stringify(style)} ${name} lies ${far} m elsewhere`);same++;
   }
   assert.ok(same>7,'compared '+same);
   const [points,open]=neck(a,'Salsa',1.3,shape);assert.ok(points>20&&open<2e-4,'The neck opens '+open);
  }
  a.dispose();off.dispose();
 }
});
test('The bones on the screen grow as the table of the sliders says',async()=>{
 const bones={thigh:['LeftUpLeg','LeftLeg'],shin:['LeftLeg','LeftFoot'],upperArm:['LeftArm','LeftForeArm'],forearm:['LeftForeArm','LeftHand'],shoulderWidth:['LeftArm','RightArm']},v=new T.Vector3(),w=new T.Vector3();
 for(const {id} of catalog){
  const a=await dressed(id+'.glb',{}),{sizes}=LINKS.bones,at=(n,out)=>a.joints.get(n)[0].getWorldPosition(out);
  const lengths=shape=>{a.fit(shape);a.root.updateMatrixWorld(true);const u=a.model.getWorldScale(new T.Vector3()).x;return Object.fromEntries(Object.entries(bones).map(([k,[p,q]])=>[k,at(p,v).distanceTo(at(q,w))/u]))};
  const rest=lengths({});
  for(const [field,rows] of Object.entries(LINKS.adults[id].bones))for(const side of [-1,1]){
   const now=lengths({[field]:side*100});
   for(const k in bones){const want=rows[+(side>0)][sizes.indexOf(k)]/1e4;assert.ok(Math.abs(now[k]-rest[k]-want)<.0003,`${id} ${field} ${side}: ${k} ${(now[k]-rest[k]).toFixed(4)}, table ${want}`)}
  }
  a.dispose();
 }
});
