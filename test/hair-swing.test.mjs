/* Human Studio Community · © 2026 Bui Cong Nguyen · SolluxLabs.com
 * SPDX-License-Identifier: MPL-2.0 */
// Long hair that hangs from its own joints and follows a movement a little late.
import './canvas.mjs';
import test from 'node:test';
import assert from 'node:assert/strict';
import {Box3,Matrix4,Vector3} from 'three';
import {dressed,pose} from './actor.mjs';
import {solid,hoodOf} from '../src/hair-swing.js';
import {setDetail,setPart} from '../src/detail.js';
import {setBounce,secondaryMotion,blow} from '../src/secondary-motion.js';
import {routine} from '../src/actions.js';
import {hairSprings} from '../src/hair-springs.js';
import {saved} from './saving.mjs';
import {catalog,codes} from '../src/catalog.js';
globalThis.matchMedia??=()=>({matches:true});const {adult}=await import('../src/story/people.js');

// Pictures are missing here, so only the hair that is there already swings.
const swinging=()=>{setDetail('fine');for(const other of ['hair','brows','skin','nails'])setPart(other,false)};
const make=async(src,style={})=>{swinging();const a=await dressed(src,style);await a.natural.complete();return a};
const light=async(src,style={})=>{setDetail('light');const a=await dressed(src,style);await a.natural.complete();return a};
const move=(a,name,t,rest={})=>pose(a,'Studio',{},{move:name,t,...rest});
const places=(a,f=()=>true)=>a.model.children.filter(o=>o.isSkinnedMesh&&o.visible&&f(o)).flatMap(o=>{a.root.updateMatrixWorld(true);const n=o.geometry.attributes.position.count,out=[];for(let i=0;i<n;i+=Math.max(1,n>>7))out.push(o.getVertexPosition(i,new Vector3()));return out});
const apart=(p,q)=>Math.max(...p.map((v,i)=>v.distanceTo(q[i])));
const hairOf=a=>a.model.children.find(o=>/^mesh_hair-/.test(o.name)),strings=a=>{const out=new Map();a.model.traverse(b=>{const m=/^Hair_(\d+)_(\d+)$/.exec(b.name);if(m)(out.get(m[1])??out.set(m[1],[]).get(m[1])).push(b)});return [...out.values()]};
const tips=a=>{a.root.updateMatrixWorld(true);return strings(a).map(s=>a.model.worldToLocal(s.at(-1).getWorldPosition(new Vector3())))};

test('a body that is open where the arms begin is solid inside',()=>{
 // Front and back only.
 const wall=z=>[-.15,0,z,.15,0,z,.15,.5,z,-.15,0,z,.15,.5,z,-.15,.5,z],far=solid([...wall(.1),...wall(-.1)]),out=new Vector3();
 assert.ok(far(new Vector3(0,.25,0),out)<-.05);assert.ok(far(new Vector3(0,.25,.15),out)>.02);assert.ok(out.z>.9);assert.ok(far(new Vector3(0,.25,-.15),out)>.02);assert.ok(out.z<-.9);
});
test('long hair has joints and short hair has none, and only the hair looks different',async t=>{
 // Clothes and body move by themselves too, and are not the matter here.
 const others=['cloth','soft'];for(const p of others)setPart(p,false);t.after(()=>{for(const p of others)setPart(p,true)});
 for(const [src,style,long] of [['c06.glb',{},true],['s06.glb',{},true],['c06.glb',{haircut:'waves-long'},true],['c06.glb',{haircut:'braid01'},true],['m01.glb',{},false],['c06.glb',{haircut:'curls-short'},false],['c06.glb',{haircut:'afro01'},false],['c06.glb',{haircut:'bob01'},true]]){
  const a=await make(src,style),b=await light(src,style);const n=strings(a).length,tied=/ponytail|braid/.test(hairOf(a).name);assert.ok(!long?n===0:tied?n===1:n>1,src+' '+style.haircut+' '+n);assert.equal(a.natural.has('swing'),true);
  for(const [m,t] of [['Still',0],['Walk',.4]]){move(a,m,t);move(b,m,t);assert.ok(apart(places(a,o=>!/hair/.test(o.name)),places(b,o=>!/hair/.test(o.name)))<1e-6)}
  a.dispose();b.dispose();
 }
});
for(const id of codes)test(id+': strings keep their length, and every weight has its joint',async()=>{
 const a=await make(id+'.glb'),o=hairOf(a),all=strings(a),long=all.map(s=>s.slice(1).map(b=>b.position.length()));let moved=0,last=null;
 for(const name of ['Walk','Salsa'])for(let i=0;i<40;i++){move(a,name,i/30+.001);const now=tips(a);for(const p of now)assert.ok(Number.isFinite(p.x)&&p.length()<3);if(last&&now.length)moved=Math.max(moved,apart(now,last));last=now}
 all.forEach((s,c)=>s.slice(1).forEach((b,r)=>assert.ok(Math.abs(b.position.length()-long[c][r])<1e-9)));if(all.length)assert.ok(moved>.003,'moves '+moved);
 const {skinWeight:w,skinIndex:I}=o.geometry.attributes;for(let i=0;i<w.count;i+=5){let s=0;for(let k=0;k<4;k++){s+=w.getComponent(i,k);assert.ok(I.getComponent(i,k)<o.skeleton.bones.length)}assert.ok(Math.abs(s-1)<.02)}
 a.dispose();
});
for(const c of catalog.filter(c=>c.family==='female'))test(c.id+': borrowed hair and clothes, and hair with joints, follow every body shape',async()=>{
 const haircut=c.hair==='long01'?'ponytail01':'long01',outfit=c.kit==='c'?'s':'c';
 for(const style of [{},{haircut},{outfit,haircut}]){
  const a=await make(c.id+'.glb',style),b=await light(c.id+'.glb',style);
  for(const profile of [{height:200},{height:-60,weight:60},{hipWidth:44},{}]){
   a.fit(profile);b.fit(profile);for(const o of b.model.children)if(o.isSkinnedMesh){const p=a.model.getObjectByName(o.name).geometry.attributes.position.array,q=o.geometry.attributes.position.array;for(let i=0;i<p.length;i++)assert.ok(Math.abs(p[i]-q[i])<1e-6,o.name)}
   // At rest a string lies where its hair is, from the root to the tip, and hangs to no side.
   for(const x of [a,b])pose(x,'Studio',profile,{move:'Still',t:0});const box=[a,b].map(x=>{const o=hairOf(x),r=new Box3(),v=new Vector3();x.root.updateMatrixWorld(true);for(let i=0;i<o.geometry.attributes.position.count;i+=3)r.expandByPoint(o.getVertexPosition(i,v).clone());return r});
   assert.ok(box[0].min.distanceTo(box[1].min)<.05&&box[0].max.distanceTo(box[1].max)<.05,JSON.stringify([style,profile,box]));
   const ends=tips(a),side=ends.reduce((s,p)=>s+p.x,0)/ends.length;assert.ok(Math.abs(side)<.025,'the hair hangs '+side+' m to one side');
  }
  a.dispose();b.dispose();
 }
});
test('with the bounce switched off the hair is as it was',async()=>{
 const a=await make('f01.glb'),b=await light('f01.glb');
 try{setBounce('off');for(let i=0;i<20;i++){move(a,'Salsa',i/30);move(b,'Salsa',i/30)}assert.ok(apart(places(a),places(b))<3e-4)}finally{setBounce('extra')}a.dispose();b.dispose();
});
test('a dance that repeats closes without a jump, in a file and on the screen',async()=>{
 const a=await make('f01.glb'),once=routine('Salsa').once,n=Math.round(once*30);let first,last,before,step=0;
 for(let i=0;i<=n;i++){move(a,'Salsa',i/30);if(i===0)first=tips(a);if(i===n)last=tips(a)}
 assert.ok(apart(first,last)<.09,'tips are '+apart(first,last)+' m apart');
 // On the screen the time goes back to the start and runs on. The step there is not longer than the longest one of the dance.
 let most=0;for(let i=1;i<2*n;i++){move(a,'Salsa',i/30%once);const now=tips(a);if(before){const d=apart(now,before);if(Math.abs(i-n)<4)step=Math.max(step,d);else most=Math.max(most,d)}before=now}assert.ok(step<=most&&most<.12,'a step of '+step+' beside '+most);a.dispose();
});
test('in the fastest dance long hair stays outside the chest',async()=>{
 const a=await make('f01.glb'),hair=hairOf(a),body=a.model.children.filter(o=>/^mesh_(body|tee-)/.test(o.name)),{bones,boneInverses}=body[0].skeleton,chest=bones.findIndex(b=>b.name==='Spine2'),low=new Vector3().setFromMatrixPosition(boneInverses[bones.findIndex(b=>b.name==='Spine1')].clone().invert()).y+.05,corners=[],v=new Vector3(),out=new Vector3();
 for(const o of body){const {position:p,skinIndex:I,skinWeight:W}=o.geometry.attributes,x=o.geometry.index,arm=i=>{let s=0;for(let k=0;k<4;k++)if(/Arm|Hand|Head/.test(o.skeleton.bones[I.getComponent(i,k)].name))s+=W.getComponent(i,k);return s>.5};for(let t=0;t<x.count;t+=3){const f=[0,1,2].map(k=>x.getX(t+k));if(!f.some(arm))for(const i of f)corners.push(p.getX(i),p.getY(i),p.getZ(i))}}
 const deep=solid(corners,.012),back=new Matrix4(),place=hair.geometry.attributes.position,spots=[];for(let i=0;i<place.count;i+=3)if(place.getY(i)<1.42)spots.push(i);
 const look=()=>{a.root.updateMatrixWorld(true);back.copy(a.model.matrixWorld).invert().multiply(bones[chest].matrixWorld).multiply(boneInverses[chest]).invert();return spots.map(i=>{hair.getVertexPosition(i,v).applyMatrix4(back);return v.y>low?deep(v,out):9})};
 move(a,'Still',0);const rest=look(),once=routine('LindyHop').once;let sum=0,n=0;
 for(let i=0;i<once*60;i++){move(a,'LindyHop',i/30%once);if(i>once*30&&i%4===0){look().forEach((d,k)=>sum+=+(d<Math.min(rest[k],0)-.012));n+=spots.length}}
 assert.ok(sum/n<.025,(100*sum/n).toFixed(1)+' of 100 points lie in the chest');a.dispose();
});
// Points of the hair in the frame of the model, and the height above the head where nine of ten lie below.
const cloud=(a,f)=>{a.root.updateMatrixWorld(true);const o=hairOf(a),p=o.geometry.attributes.position,back=a.model.matrixWorld.clone().invert(),out=[];for(let i=0;i<p.count;i+=7)if(f(p.getY(i),p.getZ(i)))out.push(o.getVertexPosition(i,new Vector3()).applyMatrix4(o.matrixWorld).applyMatrix4(back));return out};
test('a fast turn does not lift long hair like a wing, and nothing jumps',async()=>{
 for(const src of ['f01.glb','c08.glb']){
  const a=await make(src),b=await light(src),lower=x=>cloud(x,y=>y<1.4),up=(x,rest)=>lower(x).map((p,i)=>p.y-rest[i].y).sort((p,q)=>p-q).at(-Math.ceil(rest.length/10));
  const turned=x=>{const m=new Matrix4().copy(x.joints.get('Head')[0].matrixWorld).invert().multiply(x.model.matrixWorld);return lower(x).map(p=>p.applyMatrix4(m))};
  move(a,'Still',0);move(b,'Still',0);const ra=lower(a),rb=lower(b);
  for(const name of ['LindyHop','Charleston']){let last=null,most=0,higher=0;const once=routine(name).once;
   for(let i=0;i<Math.min(once,4)*60;i++){move(a,name,i/60);move(b,name,i/60);const now=turned(a);if(last&&i>20)most=Math.max(most,now.map((p,k)=>p.distanceTo(last[k])).sort((p,q)=>p-q)[Math.floor(.95*now.length)]);last=now;higher=Math.max(higher,up(a,ra)-up(b,rb))}
   assert.ok(higher<.13,src+' '+name+': '+higher+' m higher than plain hair');assert.ok(most<.08,src+' '+name+': '+most+' m in one picture');}
  a.dispose();b.dispose();
 }
});
test('below a cape and a hood the hair hangs as it was made, and does not come through',async()=>{
 for(const [outfit,re] of [['hero',/-cape$/],['hoodie',/hooded/]]){
  const a=await make('f01.glb',{outfit}),o=hairOf(a),cloth=a.model.children.find(m=>re.test(m.name)),q=cloth.geometry.attributes.position,p=o.geometry.attributes.position,v=new Vector3(),at=n=>v.setFromMatrixPosition(o.skeleton.boneInverses[o.skeleton.bones.findIndex(b=>b.name===n)].clone().invert()).clone(),flat=m=>m.geometry.attributes.position.array;
  // The points of the cloth that hang there.
  const hood=re.test('x-cape')?null:hoodOf(flat(cloth),flat(a.model.getObjectByName('mesh_body')),at('Neck'),1.02),lid=[];if(!re.test('x-cape')){assert.ok(hood);assert.equal(hoodOf(flat(a.model.getObjectByName('mesh_wear-punkduck_male_classic_jeans')),flat(a.model.getObjectByName('mesh_body')),at('Neck'),1.02),null)}
  for(let i=0;i<q.count;i++)if((!hood||hood[i])&&Math.abs(q.getX(i))<.09&&q.getZ(i)<at('Neck').z-.05)lid.push(i);
  // Hair whose nearest neighbour is such a point, seen from behind: how much of it lies on the wrong side.
  const inner=[];for(let i=0;i<p.count;i+=9)if(Math.abs(p.getX(i))<.08&&p.getZ(i)<at('Neck').z)inner.push(i);
  let out=0,all=0;for(const [name,t] of [['Still',0],['Walk',.3],['Walk',.6],['Walk',.9]]){for(let i=name==='Walk'?12:0;i>=0;i--)move(a,name,t-i/30);a.root.updateMatrixWorld(true);
   const h=inner.map(i=>o.getVertexPosition(i,new Vector3())),c=lid.map(i=>cloth.getVertexPosition(i,new Vector3()));
   for(const x of h){let d=.03**2,z=null;for(const y of c){const e=(x.x-y.x)**2+(x.y-y.y)**2;if(e<d){d=e;z=z===null?y.z:Math.min(z,y.z)}}if(z===null)continue;all++;out+=x.z<z-.012}}
  assert.ok(all>100&&out/all<.04,outfit+': '+out+' of '+all+' points came through');a.dispose();
 }
});
test('in a story the hair swings too, and nobody goes back to rest before each picture',async()=>{
 swinging();const a=await adult('f01');await a.complete();const hook=a.studio.natural.part('swing'),{late}=hook,seen=[];hook.late=dt=>{seen.push(dt);late(dt)};
 const film=(t,move='Explain')=>a.pose({list:[[move,1,t]],time:t,face:{}}),ends=()=>{a.root.updateMatrixWorld(true);return strings(a.studio).map(s=>s.at(-1).getWorldPosition(new Vector3()))};
 try{let most=0;film(0);seen.length=0;for(let i=1;i<60;i++){film(i/30);const now=ends();if(i%10)continue;
   assert.ok(seen.every(dt=>Math.abs(dt-1/30)<1e-6)&&seen.length===10,'steps '+seen);
   // The same picture for somebody who has always stood like this.
   film(i/30+9);film(i/30);const calm=ends();most=Math.max(most,apart(now,calm));for(let k=Math.max(0,i-9);k<=i;k++)film(k/30);seen.length=0;
  }
  assert.ok(most>.005,'the tips lag '+most+' m behind');
 }finally{a.dispose()}
});
test('hair that is combed back to a tail or a plait stays on the head',async()=>{
 for(const haircut of ['ponytail01','braid01']){
  const a=await make('f01.glb',{haircut}),b=await light('f01.glb',{haircut}),[eyes]=a.model.children.filter(o=>o.name==='mesh_eyes').map(o=>o.geometry.boundingBox),eye=(eyes.min.y+eyes.max.y)/2;
  // The skin of the nape: hair that lies on it at rest.
  const skin=[];for(const n of ['mesh_head','mesh_body']){const p=a.model.getObjectByName(n).geometry.attributes.position;for(let i=0;i<p.count;i++)if(p.getY(i)>eye-.14&&p.getY(i)<eye&&p.getZ(i)<eyes.max.z-.08)skin.push(new Vector3().fromBufferAttribute(p,i))}
  const o=hairOf(a),p=o.geometry.attributes.position,v=new Vector3(),nape=[];for(let i=0;i<p.count;i++){v.fromBufferAttribute(p,i);if(v.y<eye-.01&&v.y>eye-.08&&v.z<eyes.max.z-.08&&skin.some(q=>q.distanceTo(v)<.012))nape.push(i)}
  assert.ok(nape.length>30,haircut+' '+nape.length);
  for(const [name,t] of [['LindyHop',1.2],['Duck',.6],['SpinKick',1.2],['Charleston',1.5]])for(let i=0;i<20;i++){
   const got=[a,b].map(x=>{move(x,name,t+i/30);x.root.updateMatrixWorld(true);return nape.map(k=>hairOf(x).getVertexPosition(k,new Vector3()))}),off=got[0].map((q,k)=>q.distanceTo(got[1][k])).sort((x,y)=>x-y);
   assert.ok(off[off.length>>1]<.002&&off[Math.floor(.95*off.length)]<.016,haircut+' '+name+' '+off.at(-1));}
  a.dispose();b.dispose();
 }
});
test('loose hair stays together when the head leans forward in a duet',async()=>{
 for(const src of ['f01.glb','s08.glb']){
  const a=await make(src);
  try{
   const mesh=hairOf(a),p=mesh.geometry.attributes.position,near=[],indices=[];
   for(let i=0;i<p.count;i++)if(p.getZ(i)<0&&p.getY(i)>1.26&&p.getY(i)<1.54)indices.push(i);
   const point=new Vector3(),other=new Vector3();
   for(let k=0;k<indices.length;k+=3){
    const i=indices[k];point.fromBufferAttribute(p,i);
    for(let j=k+1;j<indices.length;j++){
     const b=indices[j];if(point.distanceToSquared(other.fromBufferAttribute(p,b))<.009**2)near.push([i,b]);
    }
   }
   assert.ok(near.length>100,src+' pairs '+near.length);
   for(const motion of ['Comfort','Comfort~2','TugOfWar','TugOfWar~2']){
    for(let f=0;f<108;f++){
     move(a,motion,f/30);if(f%6)continue;a.root.updateMatrixWorld(true);
     let gaps=0;
     for(const [i,j] of near)if(mesh.getVertexPosition(i,point).distanceTo(mesh.getVertexPosition(j,other))>.03)gaps++;
     assert.ok(gaps/near.length<.015,src+' '+motion+' frame '+f+' '+gaps+'/'+near.length);
    }
   }
  }finally{a.dispose()}
 }
});
test('numbers that are not shown any more leave the graphics card',async()=>{
 const a=await make('f01.glb'),g=hairOf(a).geometry,seen=[];g.addEventListener('dispose',()=>seen.push(g.attributes.skinIndex));const own=g.attributes.skinIndex;
 try{setBounce('off');move(a,'Salsa',1);assert.notEqual(g.attributes.skinIndex,own);assert.deepEqual(seen.map(x=>x===own),[true]);setBounce('extra');move(a,'Salsa',1.03);assert.equal(g.attributes.skinIndex,own);assert.equal(seen.length,2);move(a,'Salsa',1.06);assert.equal(seen.length,2)}finally{setBounce('extra')}
 a.dispose();
});
test('while a slider moves the hair goes along, and the body is measured when it rests',async()=>{
 const a=await make('c06.glb'),b=await make('c06.glb'),shown=x=>{pose(x,'Studio',{height:180,weight:40},{move:'Still',t:0});return tips(x)};
 a.sliding=true;let t=performance.now();for(const w of [10,20,30,40]){pose(a,'Studio',{height:180,weight:w},{move:'Still',t:0})}const quick=performance.now()-t,near=apart(shown(a),shown(b));assert.ok(near<.06,'the tips are '+near+' m away');
 a.sliding=false;assert.ok(apart(shown(a),shown(b))<1e-6,'at rest they are the same');t=performance.now();for(const w of [10,20,30,41])pose(b,'Studio',{height:180,weight:w},{move:'Still',t:0});assert.ok(quick<performance.now()-t,quick+' ms');a.dispose();b.dispose();
});
test('wind and a turn of the whole person move the hair, and the plain sway on top of it is gone',async()=>{
 const run=async act=>{const a=await make('c06.glb'),out=[];for(let i=0;i<30;i++){move(a,'Idle',i/30);secondaryMotion(a,i/30,{move:'Idle',mode:'Studio',profile:{}},0,0);if(i===20)act(a);out.push(tips(a))}a.dispose();return out};
 const calm=await run(()=>{}),most=async act=>Math.max(...(await run(act)).map((p,i)=>apart(p,calm[i])));assert.ok(await most(()=>{})<1e-9,'the same each time');
 const wind=await most(a=>blow(a,new Vector3(0,0,-1),1.5)),turn=await most(a=>a.strings.turn(.2));assert.ok(wind>.03&&wind<.2,'wind '+wind);assert.ok(turn>.01&&turn<.1,'turn '+turn);
});
// The exporter wants pictures that it can write.
test('a saved file has the swing in it and stands still at rest, a light one has none',async()=>{
 swinging();const {file,g,bin}=await saved({animated:true}),names=g.nodes.map(o=>o.name||''),turned=new Set(g.animations[0].channels.filter(c=>c.target.path==='rotation').map(c=>names[c.target.node]));
 assert.ok([...turned].filter(x=>/^Hair_/.test(x)).length>10);
 for(const s of g.skins)assert.equal(s.joints.length,g.accessors[s.inverseBindMatrices].count);
 // The rest pose of the file: joints below the first one stand straight, so nothing is bent.
 const s=g.skins.find(s=>s.joints.some(j=>/^Hair_/.test(names[j]))),acc=g.accessors[s.inverseBindMatrices],view=g.bufferViews[acc.bufferView],at=bin+(view.byteOffset||0)+(acc.byteOffset||0);
 for(const [k,j] of s.joints.entries())if(/^Hair_\d+_2$/.test(names[j]))assert.ok(Math.abs(file.readFloatLE(at+64*k)-1)<1e-4);
 const plain=await saved({animated:true,fine:false});assert.ok(!plain.g.nodes.some(o=>/^Hair_/.test(o.name)));
});
test('in a VRM file long hair hangs on springs, and nothing else changes',async()=>{
 const none={nodes:[{name:'Head'}],extensionsUsed:[]};assert.equal(hairSprings(none),0);assert.ok(!none.extensions);
 swinging();const {g}=await saved({vrm:true}),x=g.extensions.VRMC_springBone;assert.ok(x&&g.extensionsUsed.filter(e=>e==='VRMC_springBone').length===1);
 const own=x.springs.filter(s=>/^Hair_/.test(s.name)),used=new Set();assert.ok(own.length>=4);
 for(const s of own){assert.ok(s.joints.length>1);for(const [k,j] of s.joints.entries()){assert.ok(/^Hair_/.test(g.nodes[j.node].name));assert.ok(!used.has(j.node));used.add(j.node);if(k)assert.ok(g.nodes[s.joints[k-1].node].children.includes(j.node))}for(const c of s.colliderGroups)assert.ok(x.colliderGroups[c].colliders.every(i=>x.colliders[i]))}
 const plain=await saved({vrm:true,fine:false});assert.ok(!plain.g.nodes.some(o=>/^Hair_/.test(o.name)));
});
