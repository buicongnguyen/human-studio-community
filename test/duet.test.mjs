/* Human Studio Community · © 2026 Bui Cong Nguyen · SolluxLabs.com
 * SPDX-License-Identifier: MPL-2.0 */
import test from 'node:test';
import assert from 'node:assert/strict';
import * as T from 'three';
import {dressed,pose} from './actor.mjs';
import {meet,palm} from '../src/duet.js';
import {arm,weapons} from '../src/weapons.js';
import {pairs,partOf,weaponFor,routine} from '../src/actions.js';
import {project} from '../src/project.js';
import {hello} from '../src/motion.js';
// The Studio draws people larger than life.
const life=a=>a.model.getWorldScale(new T.Vector3()).y;
const at=(a,n)=>a.joints.get(n)[0].getWorldPosition(new T.Vector3());
const both={Handshake:['RightHand','RightHand'],HighFive:['RightHand','RightHand'],TugOfWar:['RightHand','RightHand'],SpinTogether:['RightHand','RightHand'],Protect:['LeftHand','LeftHand'],SalsaCouple:['LeftHand','RightHand']};
for(const [a,b] of [['f01-lite.glb','m02-lite.glb'],['c08-lite.glb','c06-lite.glb']])test('palms of two people meet, face each other and do not jump: '+a+' '+b,async()=>{
 const one=await dressed(a),two=await dressed(b),people=[one,two],spots=()=>people.flatMap(p=>['LeftHand','RightHand','LeftForeArm','RightForeArm'].map(n=>at(p,n)));
 try{
  for(const {id} of pairs){
   let held=0,p1,p2;
   for(let t=0;t<routine(id).once-.04;t+=1/30){
    pose(one,'Studio',{},{move:id,t});pose(two,'Studio',{},{move:partOf(id,true),t});
    meet(one,two,id,t);for(const p of people)p.model.updateMatrixWorld(true);
    for(const p of people)for(const [b] of p.joints.values())assert.ok(b.quaternion.toArray().every(Number.isFinite));
    const now=spots();
    if(p2)now.forEach((v,i)=>{const d=v.clone().sub(p1[i]).sub(p1[i].clone().sub(p2[i])).length()/life(one);assert.ok(d<.6,id+' jumps at '+t.toFixed(2)+': '+(100*d).toFixed(0)+' cm')});
    p2=p1;p1=now;
    const pair=both[id],touch=pair&&one.touch(id,t).find(c=>c.a===pair[0]&&c.b===pair[1]);
    if(!(touch?.weight>.99))continue;
    const [p,q]=people.map((x,i)=>palm(x,pair[i])),gap=p.point.distanceTo(q.point)/life(one);held++;
    assert.ok(gap<.03,id+' '+t.toFixed(2)+' palms '+(100*gap).toFixed(1)+' cm apart');assert.ok(p.out.dot(q.out)<-.95,id+' palms look away');
   }
   assert.ok(!both[id]||held,id+' never touches');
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
