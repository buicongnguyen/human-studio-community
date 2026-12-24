/* Human Studio Community · © 2026 Bui Cong Nguyen · SolluxLabs.com
 * SPDX-License-Identifier: MPL-2.0 */
import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import * as T from 'three';
import './canvas.mjs';
import './actor.mjs';
globalThis.matchMedia??=()=>({matches:true});
const {children,child,parent}=await import('../src/story/people.js');
const s=await import('../src/story/script.js');
const {costumes}=await import('../src/costumes.js');
const growth=JSON.parse(readFileSync(new URL('../tools/kids/growth.json',import.meta.url))),files=[...children.map(c=>c.id),'k04f-costume'];
const read=id=>{const raw=readFileSync(new URL('../web/kids/'+id+'.glb',import.meta.url));return JSON.parse(raw.subarray(20,20+raw.readUInt32LE(12)))};

test('children are always dressed, and their files hold no body settings',()=>{
 for(const id of files){
  const g=read(id),meshes=g.nodes.filter(n=>n.mesh!=null).map(n=>n.name).join();
  assert.match(meshes,/dungarees|(tee|sweater).*jeans/,id);assert.match(meshes,/sneakers|shoes/,id);
  assert.deepEqual(Object.keys(g.asset.extras.humanStudio.definition).sort(),['name','rig'],id);
  const names=g.meshes.flatMap(m=>m.extras?.targetNames||[]);assert.ok(!names.some(n=>/cup|bust|breast|hip|waist/i.test(n)),id);
 }
});
test('skin of the children is only there where it shows',async()=>{
 for(const {id} of children){
  const a=await child(id),p=a.model.getObjectByName('mesh_body').geometry,ix=p.index.array,q=p.attributes.position,hips=a.home.y;let bad=0;
  for(const i of ix)if(Math.abs(q.getX(i))<.15*hips&&q.getY(i)<hips*1.35&&q.getY(i)>hips*.35)bad++;
  assert.equal(bad,0,id);a.dispose();
 }
});
test('height follows the survey of real children, and feet stay on the floor',async()=>{
 for(const c of children){
  const years=Number(c.id.slice(1,3)),a=await child(c.id),v=new T.Vector3();
  const reach=()=>{let low=9,high=-9;a.model.updateWorldMatrix(true,true);a.model.traverse(o=>{if(!o.isMesh||!/head|sneakers|shoes/.test(o.name))return;o.skeleton.update();const n=o.geometry.attributes.position.count;for(let i=0;i<n;i++){o.geometry.attributes.position&&v.fromBufferAttribute(o.geometry.attributes.position,i);o.applyBoneTransform(i,v);low=Math.min(low,v.y);high=Math.max(high,v.y)}});return [low,high]};
  const [low,high]=reach();// The top of the head is not in the file, because the hair covers it.
  const short=growth[years].height-(high-low)*100;assert.ok(short>-1.6&&short<2.6,c.id+' '+((high-low)*100).toFixed(1));
  for(const move of ['Listen','Talk','Explain'])for(const t of [0,1,2.4]){a.pose({list:[[move,1,t]],time:t,face:{}});const [l]=reach();assert.ok(Math.abs(l-low)<.022,c.id+' '+move+' '+t+' floor '+(l-low))}
  a.dispose();
 }
});
test('a person turns the face to the other one',async()=>{
 for(const make of [()=>child('k07m'),()=>parent('m01')]){
  const a=await make(),head=a.joints.get('Head')[0],q=new T.Quaternion(),to=new T.Vector3(),ahead=new T.Vector3();
  for(const x of [-1,1]){
   const point=new T.Vector3(x,a.eyes().y,1.4),turn=()=>{ahead.set(0,0,1).applyQuaternion(head.getWorldQuaternion(q).multiply(a.level));return ahead.angleTo(to.copy(point).sub(a.eyes()))};
   a.pose({list:[['Listen',1,1]],time:1,face:{}});a.root.updateWorldMatrix(true,true);const before=turn();
   a.pose({list:[['Listen',1,1]],time:1,face:{},point});a.root.updateWorldMatrix(true,true);assert.ok(turn()<before-.15,'closer: '+before.toFixed(2)+' to '+turn().toFixed(2));
  }
  a.dispose();
 }
});
test('every costume fits every child',async()=>{
 for(const {id} of children)for(const name of Object.keys(costumes)){
  const a=await child(id,name);let n=0;
  a.model.traverse(o=>{if(!o.name.startsWith('mesh_costume-'))return;n++;const p=o.geometry.attributes.position;o.geometry.computeBoundingBox();const b=o.geometry.boundingBox;
   assert.ok(p.array.every(Number.isFinite),id+' '+name);assert.ok(b.max.x-b.min.x<1.7*a.home.y&&b.max.y<2.9*a.home.y&&b.min.y>-.01,id+' '+name+' '+o.name)});
  assert.equal(n,costumes[name].extras.length);a.dispose();
 }
});
test('mouth, lines and camera follow the words',()=>{
 assert.equal(s.syllables('Can we bake cookies today?').filter(v=>!v.rest).length,7);
 assert.ok(s.syllables('Mẹ ơi, con đói bụng').length>=5&&s.syllables('안녕하세요').length===5);
 const plan=s.timeline([{who:'child',text:'Hi mom'},{who:'parent',text:'',voice:{seconds:3}}]);
 assert.equal(plan.rows[1].seconds,3);assert.ok(plan.rows[1].start>plan.rows[0].start+plan.rows[0].seconds);
 assert.equal(s.moment(plan,0).shot,'wide');assert.equal(s.moment(plan,plan.rows[0].start+.1).shot,'child');assert.equal(s.moment(plan,plan.rows[1].start+1).shot,'parent');assert.equal(s.moment(plan,plan.seconds-.1).shot,'together');
 const quiet=s.loudness(new Float32Array(16000),16000);assert.ok(quiet.every(v=>v===0));
 const loud=s.loudness(Float32Array.from({length:16000},(_,i)=>i<8000?0:.1*Math.sin(i/5)),16000);assert.ok(s.heard(loud,.2)<.05&&s.heard(loud,.8)>.5);
});
test('parent and child show the shapes of the mouth and let go of them',async()=>{
 const {living,shapes}=await import('../src/mouth.js');
 for(const make of [()=>child('k04f'),()=>parent('c06')]){
  const a=await make(),head=a.model.getObjectByName('mesh_head'),at=n=>head.morphTargetInfluences[head.morphTargetDictionary[n]],show=face=>a.pose({list:[['Listen',1,1]],time:1,face});
  show(living({mouth:shapes.P,worry:1}));assert.ok(at('mouthPress')>.5&&at('mouthFrownLeft')>.3&&at('jawOpen')===0);
  show(living({mouth:shapes.U}));assert.ok(at('mouthPucker')>.9&&at('mouthPress')===0&&at('mouthFrownLeft')===0);
  show({});assert.ok(at('mouthPucker')===0);a.dispose();
 }
});
test('a kept story takes only known people and clothes',()=>{
 const first={parent:'c06',child:'k04f',dress:['',''],lines:[{who:'child',text:'A',feel:'calm'}]};
 assert.deepEqual(s.readStory(null,first),first);
 assert.deepEqual(s.readStory({parent:'../x',child:'c06',dress:['toString','pirate'],lines:[{text:'x'.repeat(500),feel:'constructor',who:'parent'}]},first),{...first,dress:['','pirate'],lines:[{who:'child',text:'x'.repeat(160),feel:'calm'}]});
});
test('the camera of the viewer stays in the room and keeps its direction',async()=>{
 const {inside,ROOM}=await import('../src/story/view.js'),to={x:0,y:1.2,z:0};
 for(const at of [{x:6,y:1.5,z:1},{x:-1,y:1.4,z:-5},{x:.5,y:-2,z:2},{x:1,y:9,z:1}]){
  const v={...at};inside(v,to);
  for(const a of ['x','y','z'])assert.ok(v[a]>=ROOM[a][0]-1e-9&&v[a]<=ROOM[a][1]+1e-9,a);
  const k=(v.x-to.x)/(at.x-to.x);assert.ok(k>0&&k<1);assert.ok(Math.abs((v.z-to.z)-(at.z-to.z)*k)<1e-9);
 }
 assert.deepEqual(inside({x:1,y:1.4,z:3},to),{x:1,y:1.4,z:3});
});
