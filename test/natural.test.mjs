/* Human Studio Community · © 2026 Bui Cong Nguyen · SolluxLabs.com
 * SPDX-License-Identifier: MPL-2.0 */
// The frame around the natural parts: who gets them, the switch, the order, files that come late, and what leaves again.
import './canvas.mjs';
import test from 'node:test';
import assert from 'node:assert/strict';
import * as T from 'three';
const {dressed,plain,pose,page}=await import('./actor.mjs');
const {parts,grownUp,isNatural,setNatural,onNatural,naturalize}=await import('../src/natural.js');
const {codes,storyFiles}=await import('../src/catalog.js');
const {exportRig}=await import('../src/export.js');
const {hello}=await import('../src/motion.js');
globalThis.matchMedia??=()=>({matches:true});
const {children,child,adult}=await import('../src/story/people.js');
const look=(a,move,t)=>pose(a,'Studio',{},{move,t});
/** Everything that decides how somebody looks right now, as numbers. */
const numbers=a=>{const out=[];a.model.traverse(o=>{if(o.isBone||o.isMesh)out.push(...o.position,...o.quaternion.toArray(),...o.scale);if(o.isMesh){out.push(o.visible?1:0,...o.morphTargetInfluences||[]);for(const g of Object.values(o.geometry.attributes))for(let i=0;i<g.count;i+=11)for(let k=0;k<g.itemSize;k++)out.push(g.getComponent(i,k));out.push(o.geometry.index?.count||0)}});return out};
const same=(a,b)=>{assert.equal(a.length,b.length);a.forEach((v,i)=>{if(v!==b[i])assert.fail('number '+i+': '+v+' and '+b[i])})};

test('on from the start, off when somebody says so, and it holds without storage',()=>{
 const kept=Object.getOwnPropertyDescriptor(globalThis,'localStorage'),store=new Map(),set=value=>Object.defineProperty(globalThis,'localStorage',{configurable:true,value});
 try{
  set({getItem:k=>store.get(k)??null,setItem:(k,v)=>store.set(k,v)});assert.equal(isNatural(),true);
  setNatural(false);assert.equal(isNatural(),false);assert.equal(store.get('natural'),'off');setNatural(true);assert.equal(isNatural(),true);
  let heard;const told=[];globalThis.addEventListener=(name,act)=>heard=act;onNatural(on=>told.push(on));
  store.set('natural','off');heard({key:'natural'});heard({key:'other'});assert.deepEqual(told,[false]);store.clear();
  // Storage that is full or forbidden.
  set({getItem(){throw Error('no')},setItem(){throw Error('no')}});assert.equal(isNatural(),true);setNatural(false);assert.equal(isNatural(),false);setNatural(true);assert.equal(isNatural(),true);
 }finally{delete globalThis.addEventListener;if(kept)Object.defineProperty(globalThis,'localStorage',kept);else delete globalThis.localStorage}
});
test('only for the grown-ups of the catalog',()=>{
 for(const id of codes)for(const more of ['','-lite'])assert.ok(grownUp(id+more+'.glb'),id+more);
 for(const src of [...storyFiles,'kids/k07f.glb','blob:http://x/1','r26.glb','',null,undefined])assert.equal(grownUp(src),null,String(src));
 for(const src of [...storyFiles,'blob:http://x/1']){const a={pose(){}},own=a.pose;assert.equal(naturalize(a,src,{},{on:true}),a);assert.deepEqual(Object.keys(a),['pose']);assert.equal(a.pose,own)}
 const raw={};naturalize(raw,'c06.glb',{raw:true},{on:true});assert.deepEqual(raw,{},'Face Fit measures the plain head');
});
test('children look and move the same with the switch on and off',async()=>{
 const run=async on=>{
  const out=[];setNatural(on);try{for(const {id} of children){const a=await child(id);for(const [move,t] of [['Listen',1],['Talk',2.3],['Explain',.7]]){a.pose({list:[[move,1,t]],time:t,face:{jawOpen:.4,mouthSmileLeft:.5}});out.push(numbers(a))}a.dispose()}}finally{setNatural(true)}return out};
 const on=await run(true),off=await run(false);assert.ok(on.length>=9);on.forEach((n,i)=>same(n,off[i]));
});
test('parts work in their order, a late one too, and one that fails harms nobody',async()=>{
 const seen=[],say=name=>()=>{seen.push(name)},make=name=>()=>Object.fromEntries(['open','fit','undo','pose','settle','free'].map(h=>[h,say(name+' '+h)]));
 let fails=1,gone=0;const error=console.error;console.error=()=>{};
 const actor={fit:say('fit'),applyStyle:say('style'),pose:say('pose'),settle:say('settle'),dispose(){gone++}};
 const list=[{name:'late',make:(a,{data})=>(assert.equal(data,7),make('late')()),load:async()=>{if(fails-->0)throw Error('offline');return 7}},{name:'bad',make(){throw Error('bad')}},{name:'one',make:make('one'),values:true},{name:'two',make:make('two')}];
 try{
  naturalize(actor,'c06.glb',{},{on:true,list});const n=actor.natural,did=act=>{seen.length=0;act();return seen.join(', ')};
  assert.deepEqual(['late','bad','one','two'].map(n.has),[false,false,true,true]);
  assert.equal(did(()=>actor.pose()),'two undo, one undo, pose, one pose, two pose');
  assert.equal(did(()=>actor.fit({})),'one open, two open, fit, one fit, two fit');
  assert.equal(did(()=>actor.fit({})),'fit, one fit, two fit','the same form again');
  assert.equal(did(()=>actor.applyStyle({})),'one open, two open, style, one fit, two fit');
  assert.equal(did(()=>actor.settle()),'settle, one settle, two settle');
  assert.equal(did(()=>n.around(say('own'))),'two undo, one undo, own, one pose, two pose');
  assert.equal(did(()=>n.around(say('own'),0,()=>actor.pose())),'two undo, one undo, pose, one pose, two undo, one undo, own, one pose, two pose','only the parts that look at values work twice');
  assert.equal(await n.complete(),false,'without a connection');assert.equal(n.has('late'),false);
  const [a,b]=await Promise.all([n.complete(),n.complete()]);assert.ok(a&&b&&n.has('late'),'the next try');assert.equal(await n.complete(),false,'only once');
  assert.equal(did(()=>actor.pose()),'two undo, one undo, late undo, pose, late pose, one pose, two pose');
  const own=n;naturalize(actor,'c06.glb',{},{on:true,list});assert.equal(actor.natural,own,'never twice');
  assert.equal(did(()=>actor.dispose()),'late free, one free, two free');assert.equal(gone,1);
  // Somebody who leaves while a file is on its way.
  let go;const slow={pose(){},dispose(){}},wait=new Promise(f=>go=f);naturalize(slow,'c06.glb',{},{on:true,list:[{name:'slow',load:()=>wait,make(){assert.fail('too late')}}]});
  const job=slow.natural.complete();slow.dispose();go();assert.equal(await job,false);
 }finally{console.error=error}
});
test('every part finds its place, and other bodies get only what fits them',async()=>{
 const a=await dressed('c06.glb',{});await a.natural.complete();assert.deepEqual(parts.filter(p=>a.natural.has(p.name)!==!p.wants),[]);a.dispose();
 for(const bodyMode of ['white-clay','android']){const b=await dressed('m01-lite.glb',{bodyMode});await b.natural.complete();for(const p of parts)assert.equal(b.natural.has(p.name),!p.human&&!p.wants,bodyMode+' '+p.name);look(b,'Salsa',1);b.dispose()}
});
test('off is the character as it was, also after somebody natural was there',async()=>{
 const moves=[['Still',0],['Walk',.4],['Salsa',2],['Talk',1]],run=async()=>{const a=await plain('m01-lite.glb',{});assert.equal(a.natural,undefined);const out=moves.map(([m,t])=>{look(a,m,t);return numbers(a)});a.dispose();return out};
 const before=await run(),b=await dressed('m01-lite.glb',{});await b.natural.complete();look(b,'Salsa',2);
 const now=numbers(b);assert.ok(now.length!==before[2].length||now.some((v,i)=>v!==before[2][i]),'on is different');b.dispose();
 (await run()).forEach((n,i)=>same(n,before[i]));
});
test('the same moment gives the same picture, whatever was shown before',async()=>{
 const a=await dressed('f01-lite.glb',{});await a.natural.complete();const at=()=>[...a.joints.values()].flatMap(([b])=>[...b.quaternion.toArray(),...b.position]);
 for(const [move,t] of [['Walk',.4],['Salsa',2],['Talk',1],['SitIdle',1],['Still',0]]){
  look(a,move,t);const one=at();for(const [m,x] of [['Boxing',1],['Wave',.8],['Backflip',.9],['Still',0]])look(a,m,x);a.fit({weight:60});a.fit({});look(a,move,t);
  at().forEach((v,i)=>assert.ok(Math.abs(v-one[i])<2e-4,move+' '+i+' '+(v-one[i])));
 }
 a.dispose();
});
test('nothing stays in memory when a natural character leaves',async()=>{
 const count=async make=>{const pictures=page.images,a=await make();await a.natural?.complete();let open=0;const seen=new Set(),watch=x=>{if(x&&!seen.has(x)){seen.add(x);open++;x.addEventListener('dispose',()=>open--)}};
  look(a,'Walk',1);a.model.traverse(o=>{if(!o.isMesh)return;watch(o.geometry);const m=a.materialOf(o);watch(m);watch(m.map)});a.dispose();return {open,pictures:page.images-pictures}};
 const was=await count(()=>plain('c06.glb',{})),now=await count(()=>dressed('c06.glb',{}));assert.ok(now.open<=was.open,now.open+' things stay, before '+was.open);assert.ok(now.pictures<=was.pictures);
});
// The exporter wants pictures that it can write.
const make=document.createElement;document.createElement=(...all)=>Object.assign(make(...all),{toBlob:done=>done(new Blob([new Uint8Array(8)],{type:'image/png'}))});
globalThis.HTMLCanvasElement??=class{static [Symbol.hasInstance](x){return x?.width>0}};
globalThis.FileReader??=class{readAsArrayBuffer(b){b.arrayBuffer().then(r=>{this.result=r;this.onloadend?.()})}readAsDataURL(b){b.arrayBuffer().then(r=>{this.result='data:'+b.type+';base64,'+Buffer.from(r).toString('base64');this.onloadend?.()})}};
const glb=async(options)=>{const file=Buffer.from(await (await exportRig({profile:{},style:{},gaze:0,keys:hello,...options})).arrayBuffer()),n=file.readUInt32LE(12);return {file,g:JSON.parse(file.subarray(20,20+n)),bin:28+n}};
test('a saved file holds the natural parts, and the plain character when the switch is off',async()=>{
 const on=await glb({src:'c06-lite.glb',move:'Still'}),names=on.g.nodes.map(n=>n.name);assert.ok(names.includes('mesh_under-socks'));
 const teeth=g=>g.meshes[g.nodes.find(n=>n.name==='mesh_teeth').mesh].primitives[0].attributes;assert.ok('COLOR_0' in teeth(on.g));
 setNatural(false);try{const off=await glb({src:'c06-lite.glb',move:'Still'});assert.ok(!off.g.nodes.some(n=>/^mesh_under-(socks|skin-ankles)$/.test(n.name)))}finally{setNatural(true)}
});
test('a moving file shows the pose of the screen',async()=>{
 const {file,g,bin}=await glb({src:'m01-lite.glb',move:'Salsa',animated:true}),clip=g.animations[0];
 const read=i=>{const x=g.accessors[i],w=g.bufferViews[x.bufferView],size={SCALAR:1,VEC3:3,VEC4:4}[x.type],from=bin+(w.byteOffset||0)+(x.byteOffset||0);return Array.from({length:x.count},(_,k)=>Array.from({length:size},(_,c)=>file.readFloatLE(from+4*(size*k+c))))};
 const a=await dressed('m01-lite.glb',{});await a.natural.complete();
 for(const name of ['LeftFoot','RightToeBase','LeftShoulder','RightArmTwist','LeftUpLeg']){
  const c=clip.channels.find(c=>c.target.path==='rotation'&&g.nodes[c.target.node].name===name);assert.ok(c,name);
  const times=read(clip.samplers[c.sampler].input),turns=read(clip.samplers[c.sampler].output);
  for(const k of [5,20,45]){look(a,'Salsa',times[k][0]);const q=new T.Quaternion(...turns[k]);assert.ok(q.angleTo(a.joints.get(name)[0].quaternion)<.02,name+' '+k+' '+q.angleTo(a.joints.get(name)[0].quaternion))}
 }
 a.dispose();
});
test('a grown-up of the Family Story has them too',async()=>{
 const run=async on=>{setNatural(on);try{const a=await adult('m01');a.pose({list:[['Listen',1,1]],time:1,face:{}});a.root.updateWorldMatrix(true,true);const y=n=>new T.Vector3().setFromMatrixPosition(a.joints.get(n)[0].matrixWorld).y,out=y('Neck')-y('LeftArm');a.dispose();return out}finally{setNatural(true)}};
 const off=await run(false),on=await run(true);assert.ok(on>off+.01,'calm shoulders: '+(100*(on-off)).toFixed(1)+' cm lower');
});
