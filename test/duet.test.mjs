/* Human Studio Community · © 2026 Bui Cong Nguyen · SolluxLabs.com
 * SPDX-License-Identifier: MPL-2.0 */
import test from 'node:test';
import assert from 'node:assert/strict';
import * as T from 'three';
import {dressed,pose} from './actor.mjs';
import {meet} from '../src/duet.js';
import {arm,weapons} from '../src/weapons.js';
import {pairs,partOf,weaponFor,routine} from '../src/actions.js';
import {project} from '../src/project.js';
import {hello} from '../src/motion.js';
// The Studio draws people larger than life.
const life=a=>a.model.getWorldScale(new T.Vector3()).y;
const at=(a,n)=>a.joints.get(n)[0].getWorldPosition(new T.Vector3());
test('hands of two people meet, on bodies of different height',async()=>{
 const one=await dressed('f01.glb'),two=await dressed('m02.glb');
 try{
  for(const {id} of pairs){
   let checked=0,worst=0;
   for(let t=0;t<routine(id).once;t+=.1){
    pose(one,'Studio',{}, {move:id,t});pose(two,'Studio',{}, {move:partOf(id,true),t});
    meet(one,two,id,t);for(const a of [one,two])a.model.updateMatrixWorld(true);
    for(const c of one.touch(id,t))if(c.weight>.95&&/Hand$/.test(c.a)&&/Hand$/.test(c.b)){checked++;worst=Math.max(worst,at(one,c.a).distanceTo(at(two,c.b))/life(one))}
    for(const a of [one,two])for(const [b] of a.joints.values())assert.ok(b.quaternion.toArray().every(Number.isFinite));
   }
   // From wrist to wrist. Two hands that hold each other are about 25 cm long.
   if(['Handshake','HighFive','SpinTogether','TugOfWar'].includes(id))assert.ok(checked&&worst<.33,id+' '+checked+' '+worst.toFixed(2));
  }
 }finally{one.dispose();two.dispose()}
});
test('weapons sit in a closed hand, follow it, and leave again',async()=>{
 const a=await dressed('c06-lite.glb');
 try{
  const hand=a.joints.get('RightHand')[0],find=()=>hand.children.filter(o=>o.name.startsWith('weapon_'));
  for(const kind of weapons)for(const move of ['SwordAttack','Run','Jab']){
   pose(a,'Studio',{}, {move,t:.7});arm(a,kind);a.model.updateMatrixWorld(true);
   assert.equal(find().length,1);assert.equal(find()[0].name,'weapon_'+kind);
   const grip=find()[0].getWorldPosition(new T.Vector3());
   for(const f of ['Index2','Middle2','Ring2'])assert.ok(at(a,'RightHand'+f).distanceTo(grip)/life(a)<.05,kind+' '+f);
  }
  arm(a,'none');assert.equal(find().length,0);
 }finally{a.dispose()}
 assert.equal(weaponFor('SwordDuel~2'),'sword');assert.equal(weaponFor('SalsaCouple','spear'),'none');
 assert.equal(weaponFor('Jab','knife'),'knife');assert.equal(weaponFor('Jab'),'none');
 const base={format:'hs-project/1',id:'c06',move:'Jab',time:0,keys:hello,style:{},shape:{},gaze:0};
 assert.equal(project({...base,weapon:'spear'}).weapon,'spear');assert.throws(()=>project({...base,weapon:'gun'}));
});
test('no skin comes through the front of the T-shirt when the body bends',async()=>{
 const a=await dressed('c06.glb'),V=()=>new T.Vector3();
 try{
  for(const move of ['LindyHop','Run','Duck'])for(let i=0;i<6;i++){
   pose(a,'Studio',{support:i&1},{move,t:i*.3});a.model.updateMatrixWorld(true);
   const body=a.model.getObjectByName('mesh_body'),tee=a.model.getObjectByName('mesh_tee-fitted'),b=body.geometry.attributes.position,t=tee.geometry.attributes.position,ix=tee.geometry.index,tris=[];
   for(let k=0;k<ix.count;k+=3){
    const c=[0,1,2].map(n=>ix.getX(k+n));if(t.getY(c[0])>1.15||t.getZ(c[0])<0||Math.abs(t.getX(c[0]))>.12)continue;
    const [p,q,r]=c.map(n=>tee.getVertexPosition(n,V()));tris.push([p,q.clone().sub(p).cross(r.clone().sub(p)).normalize(),p.clone().add(q).add(r).divideScalar(3)]);
   }
   for(let k=0;k<b.count;k++){
    if(b.getY(k)<.95||b.getY(k)>1.08||b.getZ(k)<0||Math.abs(b.getX(k))>.08)continue;
    const p=body.getVertexPosition(k,V());let near=.0009,out=-1;
    for(const [o,n,m] of tris){const d=m.distanceToSquared(p);if(d<near){near=d;out=n.dot(p.clone().sub(o))}}
    assert.ok(out<0,move+' '+(out*1000).toFixed(1)+' mm');
   }
  }
 }finally{a.dispose()}
});
