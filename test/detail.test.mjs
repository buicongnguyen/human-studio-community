/* Human Studio Community · © 2026 Bui Cong Nguyen · SolluxLabs.com
 * SPDX-License-Identifier: MPL-2.0 */
// The setting for detail, how a device is measured, and grown-ups that are built with all of it.
import './canvas.mjs';
import test from 'node:test';
import {forgetAll} from '../src/leave.js';
import assert from 'node:assert/strict';
import {dressed,pose,page} from './actor.mjs';
import {readDetail,setDetail,setPart,level,wants,plan,trial} from '../src/detail.js';
import {parts,builtWith,naturalize} from '../src/natural.js';
import {workBy} from '../src/away.js';
import {drawsWith} from '../src/renderer.js';
import {Scene,Vector3} from 'three';
import {jobs} from '../src/hair-worker.js';
import {codes} from '../src/catalog.js';
import {translate,languages} from '../src/languages.js';
import {labels} from '../src/detail.js';
import {saved} from './saving.mjs';

// ---- The setting. Each device is a copy of the module of its own.
let copies=0;
async function device(small,kept={}){
 const memory=new Map(Object.entries(kept)),heard=[],old=[globalThis.matchMedia,globalThis.addEventListener];
 Object.defineProperty(globalThis,'localStorage',{value:{getItem:k=>memory.get(k)??null,setItem:(k,v)=>memory.set(k,v)},configurable:true});
 globalThis.matchMedia=()=>({matches:small});globalThis.addEventListener=(name,act)=>{if(name==='storage')heard.push(act)};
 const m=await import('../src/detail.js?'+ ++copies);let calls=0;m.onDetail(()=>calls++);[globalThis.matchMedia,globalThis.addEventListener]=old;
 return {...m,memory,calls:()=>calls,elsewhere:(key='detail')=>heard.forEach(f=>f({key}))};
}
test('unknown words in the kept setting are left out',()=>{
 assert.deepEqual(readDetail(null),{set:'auto',off:[]});assert.deepEqual(readDetail('no json'),{set:'auto',off:[]});assert.deepEqual(readDetail('null'),{set:'auto',off:[]});
 assert.deepEqual(readDetail('{"set":"ultra","off":["hair","wings"],"slow":"yes"}'),{set:'auto',off:['hair']});assert.deepEqual(readDetail('{"set":"fine","off":7,"slow":true}'),{set:'fine',off:[],slow:true});
});
test('automatic is light on a phone and detailed on a computer, and each part has its own switch',async()=>{
 const phone=await device(true);assert.equal(phone.detail(),'auto');assert.equal(phone.level(),'light');assert.equal(phone.plan(),'');for(const part of Object.keys(labels))assert.ok(!phone.wants(part));
 phone.setDetail('fine');assert.ok(phone.wants('hair'),'who asks for it gets it');
 // Another page of the Studio has changed it.
 phone.memory.set('detail','{"set":"light"}');phone.elsewhere('bounce');assert.equal(phone.level(),'fine');phone.elsewhere();assert.equal(phone.level(),'light');assert.equal(phone.calls(),2);
 const pc=await device(false);assert.equal(pc.level(),'fine');for(const part of Object.keys(labels))assert.ok(pc.wants(part));
 pc.setPart('hair',false);assert.ok(!pc.wants('hair')&&pc.wants('swing')&&!pc.plan().includes('hair'));pc.setDetail('light');assert.ok(!pc.wants('swing')&&pc.partOn('swing')&&!pc.partOn('hair'));
 pc.setDetail('fine');assert.ok(!pc.wants('hair')&&pc.wants('swing'));pc.setPart('hair',true);assert.ok(pc.wants('hair'));assert.equal(pc.calls(),4);pc.setPart('hair',true);assert.equal(pc.calls(),4,'nothing changed');
});
const measure=async(m,times,more={})=>{let t=0,n=0,after=0;const took=await m.judge(()=>{t+=times[Math.min(times.length-1,n++)]},{wait:async()=>{},next:async()=>{},clock:()=>t,here:()=>true,after:()=>after++,...more});assert.equal(after,n);return [took,n]};
test('a quick device stays detailed, and is measured only once',async()=>{
 const m=await device(false),[took,n]=await measure(m,[300,90,60,40,9]);assert.equal(took,9);assert.ok(n<20);assert.equal(m.level(),'fine');
 assert.deepEqual(await measure(m,[200]),[null,0]);assert.equal(m.level(),'fine');
 const later=await device(false,Object.fromEntries(m.memory));assert.deepEqual(await measure(later,[200]),[null,0],'also at the next visit');
});
test('a slow device goes down once and never up again by itself',async()=>{
 const m=await device(false);let told=0;assert.equal((await measure(m,[80],{slow:()=>{told++;assert.equal(m.level(),'fine')}}))[0],80);assert.equal(told,1);assert.equal(m.level(),'light');assert.equal(m.calls(),1);assert.equal(m.detail(),'auto');
 assert.deepEqual(await measure(m,[5]),[null,0]);assert.equal(m.level(),'light');
 // Somebody who wants to know again chooses Automatic again.
 m.setDetail('auto');assert.equal(m.level(),'fine');assert.equal((await measure(m,[5]))[0],5);assert.equal(m.level(),'fine');
});
test('a computer that is only busy for a moment is not called slow',async()=>{
 const m=await device(false);assert.equal((await measure(m,[...Array(20).fill(70),8]))[0],8);assert.equal(m.level(),'fine');
});
test('the page can say that nothing is known yet',async()=>{
 const m=await device(false);assert.ok(m.unmeasured());await measure(m,[5]);assert.ok(!m.unmeasured());m.setDetail('light');assert.ok(!m.unmeasured());m.setDetail('auto');assert.ok(m.unmeasured(),'asked again');assert.ok(!(await device(true)).unmeasured());
});
test('each picture of the trial is one step of the dance, also with the shown pose in between',async()=>{
 const a=await make('f01.glb',{outfit:'kimono'}),{late}=a.natural.part('swing'),seen=[];a.natural.part('swing').late=dt=>{seen.push(dt);late(dt)};
 const now=trial({mode:'Studio',shape:[0,0,0,0,0],gaze:0,move:'Still'},{});for(let i=1;i<9;i++){seen.length=0;a.pose([0,0,0,0,.5,.5,0],i/30,now);assert.deepEqual(seen,[1/30]);pose(a)}
 a.dispose();
});
test('nothing is measured on a phone, with a chosen level, or behind another window',async()=>{
 assert.deepEqual(await measure(await device(true),[80]),[null,0]);
 for(const set of ['light','fine']){const m=await device(false);m.setDetail(set);assert.deepEqual(await measure(m,[80]),[null,0]);assert.equal(m.level(),set)}
 const m=await device(false);assert.deepEqual(await measure(m,[80],{here:()=>false}),[null,0]);assert.equal(await m.judge(()=>false,{wait:async()=>{},next:async()=>{},here:()=>true}),null);assert.equal(m.level(),'fine','it can be measured later');
});
test('all words of the setting are there in every language',()=>{
 for(const lang of Object.keys(languages).filter(l=>l!=='en'))for(const word of ['Detail','Detailed','Automatic','Light (detail)',...parts.flatMap(p=>p.wants||[]).map(k=>labels[k]),'Quick on every device.','Every hair by itself. Long hair, the kimono and long coats hang and swing. Fine skin and nails. For quick devices.','Automatic chose Detailed for this device.','Automatic chose Light for this device.','Automatic is still finding out how quick this device is.','Some details could not be loaded. The usual form is shown.','Detail in the file','Detailed adds about 7.5 MB, or 20 MB with all fighting moves.','Changing the detail…','Detail changed.','Could not change the detail. Please retry.','People are shown lighter, so that they move smoothly here.'])assert.notEqual(translate(word,lang),word,lang+' '+word);
 assert.match(translate('Detailed adds about 7.5 MB, or 20 MB with all fighting moves.','ko'),/7\.5.*20/);
});

// ---- People with everything. Pictures are missing in Node: this one shows strands that run down everywhere.
const N=128,data=new Uint8ClampedArray(4*N*N);for(let i=0;i<N*N;i++)data.set([90+60*(i%N%4>1),70+50*(i%N%4>1),50,255],4*i);
const strands={data,width:N,height:N};let asked=[];
// The skin has tests of its own, and together.test.mjs has everything at once.
setPart('skin',false);setPart('nails',false);const own=parts.filter(p=>p.name!=='skin');
workBy(async(job,first,second,third,...more)=>{asked.push(job);if(job==='growFace')return jobs[job](first,second,{...third,picture:strands},third.picture&&more[0]);return jobs[job]({...first,picture:strands},second,{...third,triangles:24000})});
const make=async(src,style={},set='fine')=>{setDetail(set);const a=await dressed(src,style);await a.natural?.complete();return a};
const find=(a,re)=>a.model.children.find(o=>re.test(o.name)),shown=a=>a.model.children.filter(o=>o.isMesh&&o.visible).map(o=>o.name).sort();
test('light is the same person as before, and asks for nothing',async()=>{
 asked=[];const a=await make('c06-lite.glb',{},'light');assert.deepEqual(asked,[]);for(const p of parts)assert.equal(a.natural.has(p.name),!p.wants,p.name);assert.equal(a.natural.bytes(),0);assert.ok(find(a,/^mesh_hair-/).geometry.index.count/3<9000);a.dispose();
});
test('every adult gets fine hair, brows and lashes in the place of the old ones',async()=>{
 for(const id of codes){
  // The short crop keeps its published look, so these two get another haircut here.
  const style=['m01','m03'].includes(id)?{haircut:'short03'}:{},a=await make(id+'.glb',style),b=await make(id+'.glb',style,'light');assert.deepEqual(shown(a),shown(b));for(const p of own)assert.ok(a.natural.has(p.name),id+' '+p.name);
  for(const re of [/^mesh_hair-/,/^mesh_brows-/,/^mesh_lashes-/]){const f=find(a,re).geometry,o=find(b,re).geometry;assert.ok(f.index.count>2*o.index.count);f.computeBoundingBox();o.computeBoundingBox();assert.ok(f.boundingBox.min.distanceTo(o.boundingBox.min)<.06&&f.boundingBox.max.distanceTo(o.boundingBox.max)<.06,id+' '+re)}
  a.dispose();b.dispose();
 }
});
test('fine hair follows the body, the face and the colours',async()=>{
 const a=await make('c06.glb'),hair=find(a,/^mesh_hair-/),lash=find(a,/^mesh_lashes-/),mid=()=>{let y=0;const p=hair.geometry.attributes.position;for(let i=0;i<p.count;i++)y+=p.getY(i);return y/p.count},was=hair.geometry.attributes.position.array.slice(),color=()=>hair.geometry.attributes.color.array.slice(),plain=color();
 pose(a,'Studio',{weight:90,height:60});assert.ok(hair.geometry.attributes.position.array.some((v,i)=>Math.abs(v-was[i])>.003));pose(a,'Studio',{});assert.ok(hair.geometry.attributes.position.array.every((v,i)=>Math.abs(v-was[i])<2e-4));
 a.applyStyle({streak:'tips',streakColor:'#ff2030'});const tips=color();assert.ok(tips.some((v,i)=>Math.abs(v-plain[i])>3000));a.applyStyle({hair:'#c08040'});assert.ok(color().some((v,i)=>Math.abs(v-tips[i])>1000)||hair.material.color.r>.2);a.applyStyle({});color().forEach((v,i)=>assert.ok(Math.abs(v-plain[i])<=1));
 a.pose([0,1,0,0,.5,.5,0],0,{shape:[],mode:'Studio',move:'Still',gaze:0,profile:{}});assert.ok(lash.morphTargetInfluences[lash.morphTargetDictionary.eyeBlinkLeft]>.9);assert.ok(mid()>1);a.dispose();
});
test('the brows grow on the face without its sliders, and then go with it',async()=>{
 const face={brows:80,open:60},a=await make('f01.glb',{face}),b=await make('f01.glb');pose(a);pose(b);const [p,q]=[a,b].map(x=>find(x,/^mesh_brows-/).geometry.attributes.position);assert.equal(p.count,q.count);assert.ok(p.array.some((v,i)=>Math.abs(v-q.array[i])>5e-4));
 a.applyStyle({});pose(a);assert.ok(p.array.every((v,i)=>Math.abs(v-q.array[i])<2e-5));a.dispose();b.dispose();
});
test('both brows are whole with every haircut, and grow on skin that was not moved in',async()=>{
 const area=a=>{const g=a.model.children.find(o=>/^mesh_brows-/.test(o.name)).geometry,p=g.attributes.position,I=g.index.array,s=[0,0],v=[0,1,2].map(()=>new Vector3());for(let t=0;t<I.length;t+=3){v.forEach((q,k)=>q.fromBufferAttribute(p,I[t+k]));s[+(v[0].x<0)]+=v[1].sub(v[0]).cross(v[2].sub(v[0])).length()}return s};
 for(const [src,cuts] of [['c08.glb',['long01','bob01']],['s06.glb',['long01','bob02']]]){
  const own=await make(src);pose(own);const [l0,r0]=area(own);
  for(const haircut of cuts){const a=await make(src,{haircut});pose(a);const [l,r]=area(a);for(const [x,y] of [[l,l0],[r,r0]])assert.ok(Math.abs(x/y-1)<.05,src+' '+haircut+' '+[l,l0,r,r0]);a.dispose()}
  own.dispose();
 }
});
test('a haircut that looks better as it was published stays so, and long hair still swings',async()=>{
 for(const [src,style,swings] of [['m02.glb',{haircut:'short01'},false],['m01.glb',{haircut:'short04'},false],['c06-lite.glb',{},true]]){
  asked=[];const a=await make(src,style),b=await make(src,style,'light'),count=x=>find(x,/^mesh_hair-/).geometry.index.count;assert.deepEqual(asked,['growFace'],src);
  assert.ok(!a.natural.has('hair')&&a.natural.has('swing')&&!a.natural.missing());assert.equal(count(a),count(b));assert.equal(!!a.natural.part('swing').joints?.().length,swings,src);a.dispose();b.dispose();
 }
});
test('borrowed fine hair stays where the plain hair is, also when the head is fitted once more',async()=>{
 for(const src of ['c08.glb','s06.glb']){
  const style={haircut:'long01'},a=await make(src,style),b=await make(src,style,'light'),box=x=>{x.fit({});pose(x);const g=find(x,/^mesh_hair-/).geometry;g.computeBoundingBox();return g.boundingBox};
  a.moveParts?.({});b.moveParts?.({});const [p,q]=[box(a),box(b)];assert.ok(Math.abs(p.max.y-q.max.y)<.015,src+' '+(100*(p.max.y-q.max.y)).toFixed(1)+' cm higher');assert.ok(Math.abs(p.min.y-q.min.y)<.03);a.dispose();b.dispose();
 }
});
test('hair, brows and lashes grow once for the same head, and a shirt does not change it',async()=>{
 const a=await make('s08.glb'),find=(c,n)=>c.model.children.find(o=>o.name.startsWith('mesh_'+n)).geometry.attributes.position.array;asked=[];const b=await make('s08.glb',{shirt:'#ff0000'});assert.deepEqual(asked,[]);
 for(const n of ['brows','lashes']){assert.notEqual(find(a,n),find(b,n),'each has numbers of its own');assert.deepEqual(find(a,n),find(b,n))}
 // A slider of the face grows the hair again. Brows and lashes grow on the face without its sliders.
 const c=await make('s08.glb',{face:{open:40}});assert.deepEqual(asked,['growStrands']);
 // A page that is left keeps none of it.
 forgetAll();asked=[];const d=await make('s08.glb');assert.deepEqual(asked.sort(),['growFace','growStrands']);for(const x of [a,b,c,d])x.dispose();
});
test('if the growing fails, the person keeps the plain hair, which still swings; the next try helps',async()=>{
 setDetail('fine');const {error}=console;console.error=()=>{};let works=false;workBy(async(...all)=>{if(!works)throw Error('no worker');return jobs[all[0]](all[1].picture?{...all[1],picture:strands}:all[1],all[2],all[0]==='growFace'?{...all[3],picture:strands}:{...all[3],triangles:20000},all[4])});
 try{
  const a=await dressed('c06.glb',{haircut:'waves-long'});await a.natural.complete();assert.ok(!a.natural.has('hair')&&!a.natural.has('brows')&&a.natural.has('swing'));const old=find(a,/^mesh_hair-/),joints=()=>{let n=0;a.model.traverse(b=>{if(/^Hair_\d/.test(b.name))n++});return n},many=joints();assert.ok(many>10);assert.ok(a.natural.missing(),'the page can say so');
  works=true;await a.natural.complete();assert.ok(a.natural.has('hair')&&a.natural.has('brows'));const now=find(a,/^mesh_hair-/);assert.notEqual(now,old);assert.ok(!a.natural.missing());const fresh=await dressed('c06.glb',{haircut:'waves-long'});await fresh.natural.complete();let n=0;fresh.model.traverse(b=>{if(/^Hair_\d/.test(b.name))n++});assert.equal(joints(),n,'the joints of the plain hair are gone');fresh.dispose();
  for(let i=0;i<5;i++)pose(a,'Studio',{},{move:'Walk',t:i/30});a.dispose();
 }finally{console.error=error}
});
test('the graphics learn the new surfaces while the old ones are still seen, and nothing stays when the person leaves',async()=>{
 setDetail('fine');const scene=new Scene(),seen=[];let go;
 const build=async()=>{const a=await dressed('c06.glb',{});scene.add(a.root);return a},wait=ms=>new Promise(f=>setTimeout(f,ms));
 drawsWith({compileAsync:(group,camera,to)=>{assert.equal(to,scene);seen.push(...group.children);return new Promise(f=>go=[...go||[],f])}});
 try{
  const a=await build(),old=find(a,/^mesh_hair-/),skin=find(a,/^mesh_head$/).material,job=a.natural.complete();while(seen.length<4)await wait(5);await wait(20);
  assert.equal(find(a,/^mesh_hair-/),old,'the plain hair is there until then');assert.equal(find(a,/^mesh_head$/).material,skin);
  go.forEach(f=>f());assert.ok(await job);for(const re of [/^mesh_hair-/,/^mesh_brows-/,/^mesh_lashes-/])assert.ok(seen.includes(find(a,re)),String(re));assert.ok(seen.some(m=>m.material===find(a,/^mesh_head$/).material));a.dispose();
  seen.length=0;go=null;const b=await build(),late=b.natural.complete();while(seen.length<4)await wait(5);const open=new Set();for(const m of seen){open.add(m.material);m.material.addEventListener('dispose',()=>open.delete(m.material))}
  scene.remove(b.root);b.dispose();go.forEach(f=>f());assert.equal(await late,false);assert.equal(open.size,0);
  // A file is made of somebody who is not on the page. Nobody waits for the graphics there.
  seen.length=0;const c=await dressed('c06.glb',{});assert.ok(await c.natural.complete());assert.equal(seen.length,0);c.dispose();
 }finally{drawsWith(null)}
});
test('White Clay and Android have fine hair too, and nobody else gets any of it',async()=>{
 for(const bodyMode of ['white-clay','android']){const a=await make('c06.glb',{bodyMode});assert.ok(a.natural.has('swing'));a.dispose()}
 setDetail('fine');const child=new Proxy({},{get(_,k){if(k==='then')return;throw Error('A child was touched: '+String(k))},set(){throw Error('A child was touched')}});
 for(const src of ['kids/k07f.glb','k11m','k04f.glb','unknown.glb',new ArrayBuffer(4)])assert.equal(naturalize(child,src,{}),child);
 const raw=await dressed('c06-lite.glb',{raw:true});assert.equal(raw.natural,undefined,'Face Fit measures the plain head');raw.dispose();
});
test('a person knows with which detail it was built',async()=>{
 const a=await make('c06-lite.glb',{},'light');assert.equal(a.builtWith,builtWith());setDetail('fine');assert.notEqual(a.builtWith,builtWith());setDetail('light');setPart('hair',false);assert.equal(a.builtWith,builtWith(),'a switch does nothing while all is light');setPart('hair',true);a.dispose();
 assert.equal(level(),'light');assert.ok(!wants('hair'));assert.equal(plan(),'');
});
test('a saved file has the fine hair, or the plain one, and the page knows how much larger it is',async()=>{
 for(const [src,style] of [['c06-lite.glb',{haircut:'waves-long',streak:'streaks'}],['m01-lite.glb',{haircut:'short02'}]]){
  const a=await make(src,style),more=a.natural.bytes(),one=await saved({src,style}),two=await saved({src,style,fine:false}),hairOf=f=>f.of(/^mesh_hair-/).primitives[0],hair=hairOf(one),at=k=>one.g.accessors[hair.attributes[k]];
  assert.ok(one.g.accessors[hair.indices].count>40000&&two.g.accessors[hairOf(two).indices].count<27000);assert.ok(!hair.attributes.TANGENT&&hair.attributes.COLOR_0!=null);assert.ok(at('WEIGHTS_0').componentType===5123&&at('WEIGHTS_0').normalized);
  // The old pictures that are left out are empty here, and 450 kB in the real page.
  assert.ok(Math.abs(more+4.5e5-(one.file.length-two.file.length))<.05*more+6e4,src+': '+more+' told, '+(one.file.length-two.file.length)+' in the file');
  setDetail('light');const plain=await saved({src,style});assert.equal(plain.file.length,two.file.length,'light saves the same file as before');
  // The lids and the brows still have their shapes.
  const lash=one.of(/^mesh_lashes-/),names=lash.extras.targetNames;assert.ok(names.includes('eyeBlinkLeft')&&lash.primitives[0].targets.length===names.length);a.dispose();
 }
});
test('a fine VRM file opens with springs, and its first person view has all of it',async()=>{
 setDetail('fine');const {g,of}=await saved({src:'c06-lite.glb',style:{haircut:'waves-long'},vrm:true});assert.ok(g.extensions.VRMC_vrm&&g.extensions.VRMC_springBone.springs.length>4);assert.ok(g.accessors[of(/^mesh_hair-/).primitives[0].indices].count>40000);
});
test('nothing of the fine parts stays in memory',async()=>{
 const pictures=page.images,a=await make('c06.glb',{haircut:'bob01',streak:'streaks'});const seen=new Set(),open=new Set(),watch=x=>{if(x&&!seen.has(x)){seen.add(x);open.add(x);x.addEventListener('dispose',()=>open.delete(x))}};
 pose(a,'Studio',{},{move:'Walk',t:1});a.model.traverse(o=>{if(!o.isMesh)return;watch(o.geometry);watch(o.material);watch(o.material.map);const {skeleton}=o,{dispose}=skeleton;if(!seen.has(skeleton)){seen.add(skeleton);open.add(skeleton);skeleton.dispose=()=>{open.delete(skeleton);dispose.call(skeleton)}}if(o.plain){watch(o.plain.geometry);watch(o.plain.material)}});a.dispose();assert.deepEqual([...open].map(x=>x.name||x.type||'skeleton'),[]);assert.ok(page.images<=pictures);
});
