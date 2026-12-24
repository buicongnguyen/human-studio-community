/* Human Studio Community · © 2026 Bui Cong Nguyen · SolluxLabs.com
 * SPDX-License-Identifier: MPL-2.0 */
import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import * as T from 'three';
import './canvas.mjs';
import './actor.mjs';
globalThis.matchMedia??=()=>({matches:true});
const {children,adults,child,adult}=await import('../src/story/people.js');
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
 for(const make of [()=>child('k07m'),()=>adult('m01')]){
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
 for(const make of [()=>child('k04f'),()=>adult('c06')]){
  const a=await make(),head=a.model.getObjectByName('mesh_head'),at=n=>head.morphTargetInfluences[head.morphTargetDictionary[n]],show=face=>a.pose({list:[['Listen',1,1]],time:1,face});
  show(living({mouth:shapes.P,worry:1}));assert.ok(at('mouthPress')>.5&&at('mouthFrownLeft')>.3&&at('jawOpen')===0);
  show(living({mouth:shapes.U}));assert.ok(at('mouthPucker')>.9&&at('mouthPress')===0&&at('mouthFrownLeft')===0);
  show({});assert.ok(at('mouthPucker')===0);a.dispose();
 }
});
test('a kept story takes only known people and clothes, and an older story opens',()=>{
 const first={people:[{id:'c06',dress:''},{id:'k04f',dress:''}],lines:[{who:1,text:'A',feel:'calm'}]};
 assert.deepEqual(s.readStory(null,first),first);assert.deepEqual(s.readStory({people:[]},first),first);assert.deepEqual(s.readStory({people:'x',lines:7},first),first);
 assert.deepEqual(s.readStory({parent:'m01',child:'k07m',dress:['toString','pirate'],lines:[{text:'x'.repeat(500),feel:'constructor',who:'child'},{text:'B',feel:'happy',who:'parent'}]},first),
  {people:[{id:'m01',dress:''},{id:'k07m',dress:'pirate'}],lines:[{who:1,text:'x'.repeat(160),feel:'calm'},{who:0,text:'B',feel:'happy'}]});
 const four=s.readStory({people:[{id:'m02'},{id:'../x'},{id:'f01',dress:'santa'},{id:'k11f'},{id:'c08'}],lines:Array.from({length:20},(_,i)=>({who:i,text:'L',feel:'calm'}))},first);
 assert.deepEqual(four.people.map(p=>p.id),['m02','k04f','f01','k11f']);assert.equal(four.lines.length,8);assert.ok(four.lines.every(l=>l.who<4));
 assert.deepEqual(s.readStory({people:[{id:'c06'},{id:'m01'}],lines:[]},{...first,lines:[{who:3,text:'A',feel:'calm'}]}).lines[0].who,0);
});
test('everybody looks at the one who speaks, and nobody at themselves',()=>{
 const [a,b,c]=['a','b','c'].map(n=>({n})),people=[a,b,c],{rows,seconds}=s.timeline([{who:b,text:'Hello all of you'},{who:a,text:'Good morning'},{who:c,text:'Hi'},{who:c,text:'Again'}]);
 for(let t=0;t<seconds;t+=.05)for(const p of people){const e=s.attention(rows,people,p,t);assert.ok(e.now!==p&&e.before!==p&&e.part>=0&&e.part<=1)}
 const mid=k=>rows[k].start+rows[k].seconds*.9;
 assert.equal(s.attention(rows,people,a,mid(0)).now,b);assert.equal(s.attention(rows,people,c,mid(1)).now,a);
 // The first speaker looks at the one who answers. Later ones look at the one before.
 assert.equal(s.attention(rows,people,b,mid(0)).now,a);assert.equal(s.attention(rows,people,c,mid(3)).now,a);
 // No jump: where one look ends, the next begins.
 for(const p of people)for(let k=1;k<rows.length;k++){const t=rows[k].start-.3+.08*people.indexOf(p),x=s.attention(rows,people,p,t-.001),y=s.attention(rows,people,p,t+.001);assert.equal(x.now,y.before);assert.ok(x.part>.999&&y.part<.001)}
});
test('two to four people have their places in the room',async()=>{
 const {ROOM}=await import('../src/story/view.js');
 for(const [n,list] of Object.entries(s.PLACES)){
  assert.equal(list.length,+n);
  for(const [i,[x,z,turn]] of list.entries()){
   assert.ok(Math.abs(x)<1.3&&z>ROOM.z[0]+1&&z<1);assert.ok(x*turn<=0);
   for(const [u,w] of list.slice(i+1))assert.ok(Math.hypot(u-x,w-z)>.75,n+' people stand too close');
  }
 }
});
test('every grown-up can be in a story',async()=>{
 assert.equal(adults.length,8);
 for(const {id} of adults){const a=await adult(id);a.pose({list:[['Explain',1,1]],time:1,face:{},point:new T.Vector3(1,1.2,1)});const h=a.eyes().y;assert.ok(h>1.4&&h<1.85,id+' '+h);a.dispose()}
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
