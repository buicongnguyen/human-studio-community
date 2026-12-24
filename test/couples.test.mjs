/* Human Studio Community · © 2026 Bui Cong Nguyen · SolluxLabs.com
 * SPDX-License-Identifier: MPL-2.0 */
import test from 'node:test';
import assert from 'node:assert/strict';
import {readFile,readdir} from 'node:fs/promises';
import * as T from 'three';
import {dressed,pose} from './actor.mjs';
import {meet,palm} from '../src/duet.js';
import {scenes,spot,room,roles,mood,isEmbrace,during,tip} from '../src/embrace.js';
import {couples,pairs,signs,partOf,weaponFor,routine} from '../src/actions.js';
import {signList} from '../src/sign-list.js';
import {readHands,handAt} from '../src/hands.js';
import {gunzipSync} from 'node:zlib';
const V=()=>new T.Vector3(),life=a=>a.model.getWorldScale(V()).y,at=(a,n)=>a.joints.get(n)[0].getWorldPosition(V());
const play=(one,two,id,t)=>{pose(one,'Studio',{},{move:id,t});pose(two,'Studio',{},{move:partOf(id,true),t});meet(one,two,id,t);for(const p of [one,two])p.model.updateMatrixWorld(true)};
for(const [a,b] of [['m01-lite.glb','c06-lite.glb'],['m02-lite.glb','f01-lite.glb'],['c08-lite.glb','s08-lite.glb'],['m02-lite.glb','m01-lite.glb']])test('hugs and kisses fit the two people: '+a+' '+b,async()=>{
 const one=await dressed(a),two=await dressed(b);
 try{
  play(one,two,'Hug',0);const size=life(one);
  for(const [id,s] of Object.entries(scenes)){
   if(s.kiss){
    play(one,two,id,(s.kiss.when[1]+s.kiss.when[2])/2);
    const goal=s.kiss.on==='mouth'?'mouth':s.kiss.on==='cheek'?'cheekLeft':'forehead',gap=spot(one,'mouth').point.distanceTo(spot(two,goal).point)/size;
    assert.ok(gap<.012,id+' misses by '+(1000*gap).toFixed(0)+' mm');
   }
   if(s.fit){play(one,two,id,s.fit[0]);const r=room(one,two);assert.ok(r>-.06&&r<.16,id+' room '+r.toFixed(3))}
   for(const h of s.hands||[]){
    const t=h.when[0]===h.when[1]?1:(h.when[1]+h.when[2])/2;if(h.pat||typeof h.on==='string'&&h.on==='arm')continue;
    play(one,two,id,t);const people=[one,two],me=people[h.who],you=people[1-h.who],s1=h.side==='Left'?1:-1;
    const on=h.on==='far'?'far'+h.side:h.on==='shoulder'?'shoulder'+(s1>0?'Right':'Left'):[-s1*h.on[0],h.on[1]];
    const d=palm(me,h.side+'Hand').point.distanceTo(spot(you,on).point)/size;assert.ok(d<.05,id+' '+h.who+h.side+' hand is '+(100*d).toFixed(1)+' cm off');
   }
  }
  play(one,two,'HeartTogether',2.5);assert.ok(tip(one,'Left','Index').distanceTo(tip(two,'Right','Index'))/size<.03);
  play(one,two,'HoldHands',2);assert.ok(palm(one,'LeftHand').point.distanceTo(palm(two,'RightHand').point)/size<.03);
  // The end goes over into the beginning.
  for(const {id,once} of couples){
   play(one,two,id,0);const from=[one,two].flatMap(p=>['Head','LeftHand','RightHand','LeftFoot','RightFoot'].map(n=>at(p,n)));
   play(one,two,id,once-.001);[one,two].flatMap(p=>['Head','LeftHand','RightHand','LeftFoot','RightFoot'].map(n=>at(p,n))).forEach((v,i)=>assert.ok(v.distanceTo(from[i])/size<.02,id+' does not close: '+i+' '+(v.distanceTo(from[i])/size).toFixed(3)));
  }
 }finally{one.dispose();two.dispose()}
});
test('the taller one has the part of the taller one',()=>{
 const tall={3:166,7:178},h=i=>tall[i];
 assert.deepEqual(roles([3,7],'Kiss',h),[7,3]);assert.deepEqual(roles([7,3],'Kiss~2',h),[7,3]);assert.deepEqual(roles([3,7],'Handshake',h),[3,7]);
 assert.deepEqual(roles([3,4],'Hug',()=>1),[3,4]);
});
test('faces: eyes close in a kiss, only the ones who kiss pucker, and it ends',()=>{
 const v=[.1,0,.2,0,.5,.5,0],mid=(id,second)=>{const w=scenes[id].kiss.when;return mood(id,(w[1]+w[2])/2,second,v)};
 for(const second of [false,true]){assert.ok(mid('Kiss',second).pucker>.5);assert.ok(mid('Kiss',second).values[1]>.9)}
 assert.ok(mid('CheekKiss',false).pucker>.5);assert.equal(mid('CheekKiss',true).pucker,0);
 assert.equal(mood('Kiss',0,false,v).pucker,0);assert.deepEqual(v,[.1,0,.2,0,.5,.5,0]);assert.equal(during(1,[0,0,0,0]),1);
});
test('close moves are for the adults of the Studio only',async()=>{
 for(const {id} of couples){assert.ok(isEmbrace(id));assert.equal(weaponFor(id,'knife'),'none');assert.equal(routine(id+'~2').id,id+'~2')}
 assert.equal(couples.length,Object.keys(scenes).length);assert.ok(couples.every(c=>pairs.includes(c)));
 const words=new RegExp('\\b('+Object.keys(scenes).join('|')+')\\b');
 for(const f of await readdir('src/story')){
  const text=await readFile('src/story/'+f,'utf8');
  assert.ok(!/embrace\.js|couples/.test(text),f);
  for(const m of text.matchAll(/move:'([^']+)'/g))assert.ok(!words.test(m[1]),f+' '+m[1]);
 }
});
for(const who of ['c06-lite.glb','m02-lite.glb'])test('hand signs are smooth, close their loop and keep the hands off the body: '+who,async()=>{
 const a=await dressed(who),names=[...a.joints.keys()].filter(n=>/Hand|ForeArm/.test(n));
 try{
  pose(a,'Studio',{},{move:'Still'});const size=life(a);
  for(const {id,once} of signs){
   let p1,p2,first;
   for(let t=0;t<once;t+=1/30){
    pose(a,'Studio',{},{move:id,t});a.model.updateMatrixWorld(true);
    const now=names.map(n=>at(a,n));first??=now;
    if(p2)now.forEach((v,i)=>{const d=v.clone().sub(p1[i]).sub(p1[i].clone().sub(p2[i])).length()/size;assert.ok(d<.05,id+' '+names[i]+' jumps at '+t.toFixed(2)+': '+(100*d).toFixed(1)+' cm')});
    p2=p1;p1=now;
   }
   p1.forEach((v,i)=>assert.ok(v.distanceTo(first[i])/size<.02,id+' does not close'));
  }
  pose(a,'Studio',{},{move:'SignHeartHands',t:2});a.model.updateMatrixWorld(true);
  for(const f of ['Index','Thumb'])assert.ok(tip(a,'Left',f).distanceTo(tip(a,'Right',f))/size<.02,f);
  pose(a,'Studio',{},{move:'SignThankYou',t:2});a.model.updateMatrixWorld(true);
  assert.ok(palm(a,'LeftHand').out.dot(palm(a,'RightHand').out)<-.9);
 }finally{a.dispose()}
});
test('fingers live in everyday moves and stay closed in a fight',async()=>{
 const a=await dressed('c06-lite.glb'),turn=(move,t,j='RightHandMiddle2')=>{pose(a,'Studio',{},{move,t});return a.joints.get(j)[0].quaternion.clone()};
 try{
  const [,rest]=a.joints.get('RightHandMiddle2');
  assert.ok(turn('Idle',.5).angleTo(turn('Idle',2.2))>.004);assert.ok(turn('Idle',1).angleTo(rest)>.05);
  assert.ok(turn('Jab',.4).angleTo(rest)>1);
 }finally{a.dispose()}
});
test('the hand file holds what the signs need',async()=>{
 const pack=readHands(new Uint8Array(gunzipSync(await readFile('web/signs.hands')))),text=await readFile('web/motion-credits.txt','utf8');
 assert.equal(signs.length,signList.length);assert.ok(handAt(pack,'Peace',.5));
 assert.match(text,/Handcraft by Kevin Ngo/);assert.match(await readFile('web/HANDCRAFT-LICENSE.txt','utf8'),/Copyright \(c\) 2026 Kevin Ngo/);
});
