/* Human Studio Community · © 2026 Bui Cong Nguyen · SolluxLabs.com
 * SPDX-License-Identifier: MPL-2.0 */
// Fine hair, brows, swinging hair, skin and nails at the same time: what they do to the same head, in which order they come,
// what goes into a file, and what is left when the person leaves. The long hair of the files for phones and the short crop keep their
// plain hair, so these people get another haircut here.
import './canvas.mjs';
import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {dressed,pose,page} from './actor.mjs';
import {saved} from './saving.mjs';
import {Scene,ShaderLib,UniformsUtils} from 'three';
import {labels,setDetail,setPart} from '../src/detail.js';
import {parts} from '../src/natural.js';
import {forget} from '../src/fine-skin.js';
import {another} from '../src/natural-body.js';
import {drawsWith} from '../src/renderer.js';
import {workBy as growBy,away,beside} from '../src/away.js';
import {jobs as growing} from '../src/hair-worker.js';
import {forgetAll} from '../src/leave.js';
import {workBy as paintBy,work,jobs as painting} from '../src/skin-work.js';

// Pictures are missing in Node: this one shows strands that run down everywhere.
const N=128,data=new Uint8ClampedArray(4*N*N);for(let i=0;i<N*N;i++)data.set([90+60*(i%N%4>1),70+50*(i%N%4>1),50,255],4*i);
const strands={data,width:N,height:N},log=[];
const grow=async(job,first,second,third,...more)=>{log.push(job);return job==='growFace'?growing[job](first,second,{...third,picture:strands},...more):growing[job]({...first,picture:strands},second,{...third,triangles:24000})};
const paint=(job,data)=>{log.push(job);return structuredClone(painting[job](structuredClone(data)))};
growBy(grow);paintBy(paint);setDetail('fine');
const make=async(src,style={})=>{const a=await dressed(src,style);await a.natural.complete();return a};
const find=(a,re)=>a.model.children.find(o=>re.test(o.name)),skins=a=>['head','body'].map(n=>a.materialOf(find(a,RegExp('^mesh_'+n+'$'))));

test('every costly part has a switch with a name',()=>{
 const all=parts.flatMap(p=>p.wants||[]);assert.deepEqual([...all].sort(),['brows','cloth','hair','nails','skin','soft','swing']);for(const k of all)assert.ok(labels[k],k);
 assert.equal(parts.at(-1).name,'swing','the hair swings after everything else has moved the body');
});
test('hair and skin change the same head, and both stay on it',async()=>{
 for(const src of ['c06.glb','m02-lite.glb']){
  const plain=await dressed(src,{complexion:{smooth:0,tone:0,glow:0}}),old=skins(plain)[1].normalMap.name,a=await make(src);plain.dispose();for(const p of parts)assert.ok(a.natural.has(p.name),p.name);
  const [head,body]=skins(a);assert.notEqual(head,body);assert.ok(head.vertexColors&&find(a,/^mesh_head$/).geometry.attributes.color,'the scalp has a shade of the hair');
  const same=()=>{assert.equal(find(a,/^mesh_head$/).material,skins(a)[0]);for(const m of skins(a))assert.ok(m.customProgramCacheKey().endsWith('/skin'));assert.equal(head.map,body.map);assert.equal(head.normalMap,body.normalMap)};
  same();assert.equal(head.normalMap.name,'Skin relief');const map=head.map;
  // A color, a highlight and the sliders reach both.
  a.applyStyle({skin:'#4a3126',lips:'#b3262f',streak:'tips'});await a.natural.complete();same();assert.notEqual(head.map,map);
  a.applyStyle({complexion:{smooth:0,tone:0,glow:0}});assert.ok(await a.natural.complete());same();assert.equal(head.map,map);assert.equal(head.normalMap.name,old);assert.ok(head.vertexColors);
  a.dispose();
 }
});
test('the skin does not wait for the hair',async()=>{
 log.length=0;let late=false;const until=async done=>{for(let n=0;!done();n++){if(n>800)return late=true;await new Promise(f=>setTimeout(f,5))}};
 growBy(async(...all)=>{await until(()=>log.includes('skin'));return grow(...all)});
 try{const a=await make('f01.glb',{haircut:'bob01'});assert.ok(!late);assert.ok(a.natural.has('hair')&&skins(a)[0].normalMap.name==='Skin relief');assert.equal(await a.natural.complete(),false,'nothing new');a.dispose()}finally{growBy(grow)}
});
test('the mouth keeps its own light on every skin of the head',async()=>{
 const own=a=>{const m=skins(a)[0],{uniforms,vertexShader,fragmentShader}=ShaderLib.physical,shader={uniforms:UniformsUtils.clone(uniforms),vertexShader,fragmentShader,defines:{}};m.onBeforeCompile(shader,{capabilities:{}});assert.equal(shader.fragmentShader.split('*mouthRim(').length,2);assert.ok(m.customProgramCacheKey().includes('/mouth'))};
 try{for(const [src,level,off] of [['f01-lite.glb','light',[]],['f01-lite.glb','fine',['hair']],['m01-lite.glb','fine',['skin','nails']],['m02-lite.glb','fine',[]]]){setDetail(level);for(const k of ['hair','skin','nails'])setPart(k,!off.includes(k));const a=await make(src);own(a);a.dispose()}
 }finally{setDetail('fine');for(const k of ['hair','skin','nails'])setPart(k,true)}
});
test('the graphics learn the head with both, so nothing has to be learnt again when it is shown',async()=>{
 const scene=new Scene(),seen=new Map();drawsWith({compileAsync:async group=>{for(const {material:m} of group.children)seen.set(m,[m.version,m.customProgramCacheKey()])}});
 try{
  const a=await dressed('c08-lite.glb',{haircut:'bob01'});scene.add(a.root);await a.natural.complete();
  for(const re of [/^mesh_head$/,/^mesh_hair-/,/^mesh_brows-/,/^mesh_lashes-/]){const m=a.materialOf(find(a,re));assert.deepEqual(seen.get(m),[m.version,m.customProgramCacheKey()],String(re))}
  assert.ok(seen.get(skins(a)[0])[1].endsWith('/skin'));a.dispose();
 }finally{drawsWith(null)}
});
test('a new natural body, borrowed hair and clothes of the other kind: the fine hair goes along and comes back',async()=>{
 for(const [src,style] of [['c06-lite.glb',{outfit:'s',haircut:'ponytail01'}],['m01-lite.glb',{outfit:'sport',haircut:'short02'}],['s08-lite.glb',{haircut:'waves-long'}]]){
  const a=await make(src,style),hair=find(a,/^mesh_hair-/),p=hair.geometry.attributes.position;pose(a);const was=p.array.slice(),far=()=>{let d=0;for(let i=0;i<was.length;i++)d=Math.max(d,Math.abs(p.array[i]-was[i]));return d};
  for(const n of [1,2,3]){pose(a,'Studio',another(src.slice(0,3),n),{move:'Salsa',t:n/7});assert.ok(p.array.every(Number.isFinite));const d=far();assert.ok(d>.0005&&d<.2,src+' '+n+' '+d);hair.skeleton.bones.forEach(b=>assert.ok(b.quaternion.toArray().every(Number.isFinite),b.name))}
  pose(a);assert.ok(far()<2e-4,src+' '+far());a.dispose();
 }
});
test('a saved file has fine hair and the pictures of the fine skin, and a light one has neither',async()=>{
 for(const vrm of [false,true]){
  const {g,of}=await saved({src:'c06-lite.glb',style:{haircut:'waves-long'},vrm}),head=of(/^mesh_head$/).primitives[0],skin=g.materials[head.material];
  assert.equal(skin.name,'Skin of the head');assert.ok(head.attributes.COLOR_0!=null,'the scalp keeps the shade of the hair');assert.ok(skin.normalTexture&&skin.pbrMetallicRoughness.metallicRoughnessTexture);
  assert.ok(g.accessors[of(/^mesh_hair-/).primitives[0].indices].count>40000);
 }
 const light=await saved({src:'c06-lite.glb',style:{haircut:'waves-long'},fine:false});assert.ok(!light.g.materials.some(m=>m.name==='Skin of the head')&&light.g.accessors[light.of(/^mesh_hair-/).primitives[0].indices].count<27000);
 setDetail('light');try{assert.equal((await saved({src:'c06-lite.glb',style:{haircut:'waves-long'}})).file.length,light.file.length)}finally{setDetail('fine')}
});
test('a hat cuts the hair, and without the hat all of it is there again',async()=>{
 for(const src of ['c06.glb','m02.glb']){
  const top=[];log.length=0;
  for(const outfit of ['knight','','knight','']){const a=await make(src,outfit?{outfit}:{}),hair=find(a,/^mesh_hair-/);assert.ok(a.natural.has('hair')&&hair.plain,outfit);const y=o=>{const {index,attributes:{position:p}}=o.geometry;let v=-9;for(let i=0;i<index.count;i++)v=Math.max(v,p.getY(index.getX(i)));return v};top.push(y(hair));assert.ok(Math.abs(y(hair)-y(hair.plain))<.012,src+' '+outfit+' has the hair of another hat: '+y(hair)+' '+y(hair.plain));a.dispose()}
  assert.ok(top[1]>top[0]+.03,src+' '+top);assert.deepEqual(top.slice(2),top.slice(0,2));assert.equal(log.filter(j=>j==='growStrands').length,2,'each of them is grown once');
 }
});
test('a parting is closed on a fitted person too, and the skin below it is nearly as dark as the hair',async()=>{
 const fit=JSON.parse(readFileSync(new URL('data/fitted-f01-render.json',import.meta.url))).fit;fit.look.enabled=false; // Its painted pictures need a real canvas.
 for(const style of [{},{fit}]){
  const a=await make('c06.glb',style);pose(a);const eye=find(a,/^mesh_eyes$/).geometry.boundingBox,head=find(a,/^mesh_head$/).geometry.attributes,p=find(a,/^mesh_hair-/).geometry.attributes.position,color=[];
  // The hair closest to the middle in each centimetre from the forehead to the crown.
  const near=Array(6).fill(1);for(let i=0;i<p.count;i++){const k=Math.floor((eye.max.z-.035-p.getZ(i))/.01);if(k>=0&&k<6&&p.getY(i)>eye.max.y+.07)near[k]=Math.min(near[k],Math.abs(p.getX(i)))}
  assert.ok(near.every(d=>d<.0025),near.map(d=>(1000*d).toFixed(1)).join()+' mm');
  for(let i=0;i<head.position.count;i++){const z=eye.max.z-head.position.getZ(i);if(Math.abs(head.position.getX(i))<.004&&head.position.getY(i)>(eye.min.y+eye.max.y)/2+.068&&z<.09)color.push(head.color.getX(i))}
  assert.ok(color.length>1&&color.every(c=>c<.5),color.join());const cheek=Array.from({length:head.position.count},(_,i)=>i).filter(i=>head.position.getY(i)<eye.min.y&&head.position.getZ(i)>eye.max.z-.03);assert.ok(cheek.every(i=>head.color.getX(i)>.99));
  a.dispose();
 }
});
test('late parts come to somebody in borrowed clothes who stands there already, in each body',async()=>{
 const {error}=console,said=[];console.error=(...all)=>said.push(all);const at=a=>new Map(a.model.children.filter(o=>o.isMesh).map(o=>[o.name,o.geometry.attributes.position.array.slice()]));
 try{
  for(const fine of [true,false])for(const [src,style,shape] of [['c08-lite.glb',{outfit:'s',haircut:'bob01'},{jaw:50}],['c06-lite.glb',{haircut:'bob01',bodyMode:'white-clay'},{}],['c06-lite.glb',{haircut:'bob01',bodyMode:'android'},{waist:20}]]){
   setPart('hair',fine);const a=await dressed(src,style);a.fit(shape);await a.natural.complete();assert.ok(a.natural.has('brows')&&a.natural.has('hair')===fine);
   a.fit(shape);const now=at(a);a.fit({...shape,weight:40});a.fit(shape);for(const [name,p] of at(a))assert.ok(p.every((v,i)=>Math.abs(v-now.get(name)[i])<1e-6),name+' was not in its place');a.dispose();
  }
  assert.deepEqual(said,[]);
 }finally{setPart('hair',true);console.error=error}
});
test('a worker that never answers is given up, and its place is free again',async t=>{
 const old=globalThis.Worker;let open=0,made=0;globalThis.Worker=class{constructor(){open++;made++}postMessage(){}terminate(){open--}};growBy(null);paintBy(null);t.mock.timers.enable({apis:['setTimeout']});
 try{
  const soon=beside('finishHair'),many=Array.from({length:4},()=>[work('skin',{}),away('growFace')]).flat().map(p=>p.then(()=>'done',e=>e.final?'final':e.message));
  t.mock.timers.tick(1500);assert.equal(await soon,null,'the first picture does not wait');
  for(let n=0;n<4;n++){await new Promise(f=>setImmediate(f));t.mock.timers.tick(3e4)}
  assert.deepEqual([...new Set(await Promise.all(many))],['The worker does not answer']);assert.deepEqual([open,made],[0,9]);
 }finally{t.mock.timers.reset();globalThis.Worker=old;growBy(grow);paintBy(paint)}
});
test('one part that fails leaves the others',async()=>{
 const {error}=console;console.error=()=>{};
 try{
  growBy(()=>Promise.reject(Error('no worker')));const a=await make('m02-lite.glb');assert.ok(!a.natural.has('hair')&&a.natural.has('swing')&&skins(a)[0].normalMap.name==='Skin relief');
  growBy(grow);assert.ok(await a.natural.complete());assert.ok(a.natural.has('hair')&&skins(a)[0].normalMap.name==='Skin relief'&&skins(a)[0].vertexColors);a.dispose();
  paintBy(()=>Promise.reject(Error('no worker')));const b=await make('m02-lite.glb');assert.ok(b.natural.has('hair')&&b.skinFault&&skins(b)[0].normalMap.name!=='Skin relief');b.dispose();
 }finally{console.error=error;growBy(grow);paintBy(paint)}
});
test('nothing stays in memory, also when the person leaves in the middle',async()=>{
 // Shared pictures go a moment after the last person. What the module keeps for the next one is there before the count.
 const moment=async()=>{await new Promise(f=>setTimeout(f,20));forget()},cut={haircut:'waves-long'};(await make('c06-lite.glb',cut)).dispose();await moment();const pictures=page.images,open=new Set(),seen=new Set(),watch=x=>{if(x&&!seen.has(x)){seen.add(x);open.add(x);x.addEventListener('dispose',()=>open.delete(x))}};
 const a=await make('c06-lite.glb',{...cut,skin:'#4a3126'});pose(a,'Studio',{},{move:'Walk',t:1});a.model.traverse(o=>{if(!o.isMesh)return;for(const m of [o,o.plain])if(m){watch(m.geometry);watch(m.material);watch(m.material.map)}});for(const m of skins(a))watch(m.normalMap);
 a.dispose();await moment();assert.deepEqual([...open].map(x=>x.name||x.type),[]);assert.equal(page.images,pictures);
 for(const when of ['growFace','relief']){
  log.length=0;forgetAll();const b=await dressed('c06-lite.glb',cut),job=b.natural.complete(),end=Date.now()+2e4;while(!log.includes(when)){assert.ok(Date.now()<end,when+' starts');await new Promise(f=>setTimeout(f,1))}b.dispose();assert.equal(await job,false,'nobody is there to be drawn');await moment();assert.equal(page.images,pictures,when);
 }
});
