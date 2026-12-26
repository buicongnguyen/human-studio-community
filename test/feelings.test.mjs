/* Human Studio Community · © 2026 Bui Cong Nguyen · SolluxLabs.com
 * SPDX-License-Identifier: MPL-2.0 */
// The buttons for feelings: on the face, in a project, in saved files. And who does not get the natural face.
import './canvas.mjs';
import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {posed,middle} from './mouth-line.mjs';
import {readFeeling,buttons,FEELINGS,winking,feel} from '../src/feelings.js';
import {living,shapes,shapeAt,line} from '../src/mouth.js';
import {hello} from '../src/motion.js';
import {languages,translate} from '../src/languages.js';
import {project} from '../src/project.js';
globalThis.matchMedia??=()=>({matches:false});
const {dressed,plain,page}=await import('./actor.mjs');
const {isNatural}=await import('../src/natural.js');
const {child}=await import('../src/story/people.js');
const {children}=await import('../src/story/list.js');
const {exportRig}=await import('../src/export.js');
const {feelingButtons}=await import('../src/feeling-buttons.js');
const {withFit}=await import('../src/fit/saved.js');
const {SIZE,packLattice}=await import('../src/fit/lattice.js');
const calm=[0,0,0,0,.5,.5,0],now={shape:[0,0,0,0,0],mode:'Studio',move:'Still',gaze:.2,profile:{}};
const made=async(code='c06')=>{const a=await dressed(code+'.glb',{});await a.natural.complete(['face']);const head=a.model.getObjectByName('mesh_head');a.w=n=>head.morphTargetInfluences[head.morphTargetDictionary[n]];a.all=()=>[...head.morphTargetInfluences];return a};

test('only known feelings, never too large; the words of the page in every language',()=>{
 for(const bad of [null,5,'laugh',{name:'love'},{name:'constructor'},{},[]])assert.equal(readFeeling(bad),null);
 assert.deepEqual(readFeeling({name:'laugh',size:9,at:-3,more:1}),{name:'laugh',size:1.3,at:0});assert.deepEqual(readFeeling({name:'sad'}),{name:'sad',size:1,at:0});
 assert.equal(buttons.length,8);for(const [name] of buttons)assert.ok(FEELINGS[name],name);
 for(const word of [...buttons.map(([,w])=>w),'Feeling','How strong','Keyframes of the time bar'])for(const lang of Object.keys(languages))assert.ok(lang==='en'||word==='Surprise'&&lang==='fr'||translate(word,lang)!==word,word+' '+lang);
});
test('the eight buttons: one is pressed, again lets the time bar lead; the slider changes the one that holds',()=>{
 class Box{constructor(){this.children=[];this.list=new Map();this.dataset={};this.classList={toggle(){},add(){}};this.attributes={}}append(...a){this.children.push(...a)}replaceChildren(...a){this.children=a}setAttribute(k,v){this.attributes[k]=v}addEventListener(k,f){this.list.set(k,f)}querySelectorAll(){return this.children}}
 const own=globalThis.document;globalThis.document={createElement:()=>new Box,createTextNode:t=>t};
 try{
  const parts={feeling:new Box,feelingSize:{value:'100'},feelingShown:{}},heard=[],f=feelingButtons(id=>parts[id],()=>1.5,v=>heard.push(v)),press=i=>{const b=parts.feeling.children[i];(b.onclick||b.list.get('click')).call(b,{currentTarget:b,target:b})};
  assert.equal(parts.feeling.children.length,8);press(2);assert.deepEqual(f.value,{name:'laugh',size:1,at:1.5});parts.feelingSize.value='130';parts.feelingSize.oninput();assert.deepEqual(heard.at(-1),{name:'laugh',size:1.3,at:1.5});press(2);assert.equal(f.value,null);assert.equal(heard.at(-1),null);
  f.value={name:'wink',size:.7,at:2};assert.equal(parts.feelingSize.value,70);assert.equal(parts.feelingShown.value,'70 %');f.value=null;assert.equal(f.value,null);
 }finally{globalThis.document=own}
});
test('both pages have the feelings first in the step Face, large enough for a finger',()=>{
 const css=readFileSync(new URL('../web/editor.css',import.meta.url),'utf8');assert.match(css,/#feeling button[,{][^}]*min-height:44px/);
 for(const name of ['index','playground']){const html=readFileSync(new URL('../web/'+name+'.html',import.meta.url),'utf8'),at=html.indexOf('id="feelings"');assert.ok(at>0&&at<html.indexOf('id="faceLook"')&&at<html.indexOf('id="expressions"'),name);for(const id of ['feeling','feelingSize','feelingShown'])assert.ok(html.includes('id="'+id+'"'),id)}
});
test('a feeling goes with a project; an old project opens as before',()=>{
 const data=more=>({format:'hs-project/1',id:'c06',shape:{},style:{},move:'Still',contact:true,gaze:0,time:1.5,keys:structuredClone(hello),...more}),keep=v=>JSON.parse(JSON.stringify(v));
 const saved=keep(project(data({feeling:{name:'surprise',size:1.2,at:1}})));assert.deepEqual(saved.feeling,{name:'surprise',size:1.2,at:1});assert.deepEqual(keep(project(saved)),saved);
 const old=project(data());assert.ok(!('feeling' in old));for(const feeling of [null,{name:'love'},'smile',7])assert.deepEqual(project(data({feeling})),old);
});
test('the face holds it: over the time bar, larger when asked, away without a trace; speech keeps its lips, kisses stay as they are',async()=>{
 const a=await made(),see=(values=calm,t=1,more={})=>{a.pose(values,t,{...now,...more});return a.all()},before=see(),bar=[.6,0,0,.4,.5,.5,0],smiling=see(bar),f=(name,size=1)=>({feeling:{name,size,at:0}});
 for(const [name] of buttons){const w=see(calm,name==='wink'?0:1,f(name));if(name==='calm')assert.deepEqual(w,before);else assert.ok(w.some((v,i)=>Math.abs(v-before[i])>.1),name)}
 assert.deepEqual(see(bar,1,f('calm')),before,'a calm face over a smile of the time bar');
 see([.6,0,0,0,.5,.5,0],1,f('sad'));assert.ok(a.w('mouthSmileLeft')<.02&&a.w('mouthFrownLeft')>.4);
 see(calm,1,f('surprise'));const one=a.w('jawOpen');see(calm,1,f('surprise',1.3));assert.ok(Math.abs(a.w('jawOpen')/one-1.3)<.05);
 see(calm,1,f('smile'));const full=a.w('mouthSmileLeft');see(calm,1,f('smile',1.3));assert.ok(full>.99&&full<1.01&&a.w('mouthSmileLeft')>1.05&&a.w('mouthSmileLeft')<1.2);
 see(calm,1,{face:living({mouth:shapeAt([{v:'P',t:0,e:.6}],.3)}),...f('laugh',1.3)});assert.ok(a.w('mouthSeal')>.95&&a.w('jawOpen')<.05&&a.w('mouthOpenLips')<.02&&a.w('mouthSmileLeft')>.4,'m, b and p close');
 assert.deepEqual(see(calm,1,{move:'Kiss~2',...f('anger')}),see(calm,1,{move:'Kiss~2'}));assert.deepEqual(see(),before);assert.deepEqual(see(bar),smiling);a.dispose();
});
test('130 % is more than 100 %: brows, nose, upper lip and the corners go beyond a full movement, all else stops there; the three hard ones are told apart',()=>{
 for(const [name,parts] of Object.entries(FEELINGS)){const w=feel({},parts,1.3);for(const n in w){assert.ok(w[n]<=(/^(brow|noseSneer|mouthUpperUp|mouthFrown)/.test(n)?1.3:1)+1e-9,name+' '+n);assert.ok(w[n]>=Math.min(1,parts[n])-1e-9)}assert.ok(Object.values(feel({},parts,9)).every(v=>v<=1.3))}
 const {anger,sad,disgust}=FEELINGS;assert.ok(feel({},anger,1.3).browDownLeft>1.25);
 // Sorrow: the inner ends of the brows up, the corners of the mouth down. Anger: brows down and slanting, open eyes, firm lips. Disgust: nose and upper lip up.
 assert.ok(sad.browInnerUp>.8&&sad.mouthFrownLeft>.7&&!sad.mouthShrugLower);assert.ok(anger.browDownLeft>.9&&anger.browOuterUpLeft>.4&&anger.eyeWideLeft>anger.eyeSquintLeft&&anger.mouthPress>.5);assert.ok(disgust.noseSneerLeft>1.4*anger.noseSneerLeft&&disgust.mouthUpperUp>.5&&!disgust.mouthOpenLips);
 // Whoever speaks keeps the corners of the lips nearly level, or m, b and p would shorten the chin.
 assert.ok(feel({},sad,1,.34).mouthFrownLeft<.25*sad.mouthFrownLeft&&feel({},sad,1,.34).browInnerUp===sad.browInnerUp);
});
test('all adults, also the light ones: sorrow, anger and disgust do not shorten the face, held or in running speech, and one sees them grow to 130 %',async()=>{
 const list=line('My mother bought fifty muffins before the movie.',3,'en');
 for(const code of ['c06','c08','s06','s08','m01','m02','m03','f01'].flatMap(c=>[c,c+'-lite'])){
  const a=await made(code),head=a.model.getObjectByName('mesh_head'),full=!code.endsWith('-lite'),pose=(feeling,face,t=0)=>a.pose(calm,t,{...now,gaze:0,feeling,face});
  // On a light head other points stand for the nose and the chin: the lowest one that moves with the jaw is its chin.
  const rest=(pose(null),posed(head)),low=p=>{let y=9;for(let i=0;i<p.length;i+=3)if(Math.abs(rest[i])<.012&&rest[i+2]>.06&&rest[i+1]>chinY-.004&&rest[i+1]<chinY+.004)y=Math.min(y,p[i+1]);return 1e3*y},jaw=head.geometry.morphAttributes.position[head.morphTargetDictionary.jawOpen].array;
  let chinY=9;for(let i=0;i<rest.length;i+=3)if(Math.abs(rest[i])<.004&&jaw[i+1]<-.012)chinY=Math.min(chinY,rest[i+1]);
  const chin=()=>full?-middle(head).tip:low(posed(head)),start=(pose(null),chin());assert.ok(full||start>1e3*(chinY-.005)&&start<1e3*(chinY+.005),code+" chin "+start);
  for(const name of ['sad','anger','disgust']){const feeling={name,size:1,at:0};let up=-9;for(let t=-.1;t<3.2;t+=1/(full?30:10)){pose(feeling,living({mouth:shapeAt(list,t)}),t);up=Math.max(up,chin()-start)}pose(feeling);up=Math.max(up,chin()-start);assert.ok(up<1,code+' '+name+' shorter by '+up);
   // The mean way of all points.
   const far=size=>{pose({name,size,at:0});const p=posed(head);let sum=0;for(let i=0;i<p.length;i+=3)sum+=Math.hypot(p[i]-rest[i],p[i+1]-rest[i+1],p[i+2]-rest[i+2]);return sum};assert.ok(far(1.3)>1.24*far(1),code+' '+name+' 130 % '+far(1.3)/far(1))}
  a.dispose();
 }
});
test('a wink is a moment: it comes when it is asked for, goes, and fits into a movement that repeats',async()=>{
 const a=await made(),see=(t,size)=>a.pose(calm,t,{...now,feeling:{name:'wink',size,at:2.5}});see(2.5,.6);assert.equal(a.w('eyeBlinkLeft'),1);assert.equal(a.w('eyeBlinkRight'),0);assert.ok(a.w('faceWinkLeft')>.5);
 see(3,1);assert.equal(a.w('eyeBlinkLeft'),0);see(2.5,1);assert.equal(a.w('eyeBlinkLeft'),1);a.dispose();
 for(const length of [4,5.2,7.3,12.6])for(const at of [0,.1,3.9])assert.ok(Math.abs(winking(0,at,length)-winking(length,at,length))<1e-9);
 let n=0,was=0;for(let t=0;t<12;t+=.02){const k=winking(t,1,12);if(k>.5&&was<=.5)n++;was=k}assert.equal(n,3);
});
test('the surprise of a story is the one of GNM, not twice as large',async()=>{
 const a=await made();a.pose(calm,1,{...now,face:living({smile:.3,brow:.7,wide:.8})});assert.ok(a.w('eyeWideLeft')<.3&&a.w('eyeWideLeft')>.15);assert.ok(a.w('browOuterUpLeft')<.6);assert.ok(a.w('jawOpen')<.15);a.dispose();
});
test('calm is calm: the open mouth and the tired lids of the time bar go away under a feeling, a song keeps its mouth and its blinks',async()=>{
 const looks={Friendly:[.37,0,.03,.08],Happy:[.68,.15,.24,.1],Surprised:[0,0,.55,.76],Blink:[0,1,0,0]};
 for(const code of ['c06','c06-lite']){
  const a=await made(code),see=(values,name,size=1,more={})=>{a.pose([...values,.5,.5,0],1,{...now,...more,feeling:name?{name,size,at:3}:null});return a.all()};
  for(const [name] of buttons.filter(([n])=>n!=='smile'&&n!=='laugh')){
   const own=see([0,0,0,0],name);for(const [look,values] of Object.entries(looks)){const over=see(values,name);if(name==='wink'){assert.ok(a.w('jawOpen')<.07,look);assert.equal(a.w('eyeBlinkRight'),0,look)}else assert.deepEqual(over,own,code+' '+name+' over '+look)}if(name==='calm')assert.ok(own.every((v,i)=>v===0||/^eyeLook/.test(Object.keys(a.model.getObjectByName('mesh_head').morphTargetDictionary)[i])))}
  assert.deepEqual(see(looks.Happy,'calm',.5),see([0,0,0,0],'calm'),'half as strong is still calm');
  for(const name of ['smile','laugh']){see(looks.Surprised,name);assert.ok(a.w('jawOpen')>.3,name+' keeps the jaw')}
  see([0,0,0,0],'sad',1,{face:living({mouth:shapeAt([{v:'A',t:0,e:.6}],.3),blink:1})});assert.ok(a.w('jawOpen')>.3&&a.w('eyeBlinkLeft')===1,'a song');
  let jaw=0;for(let t=0;t<2;t+=.1){a.pose(calm,t,{...now,move:'Sing',feeling:{name:'sad',size:1,at:0}});jaw=Math.max(jaw,a.w('jawOpen'))}assert.ok(jaw>.15,'the move Sing '+jaw);a.dispose()}
});
// ---- Who does not have it.
test('children keep the published face: no part of it comes near them, every weight is the one of mouth.js',async()=>{
 const from=page.requests.length;
 for(const [id] of children){
  const c=await child(id),face=c.model.getObjectByName('mesh_head');assert.equal(c.natural,undefined);assert.ok(face.morphTargetDictionary.mouthSeal==null&&!c.model.userData.face);
  const w=living({mouth:shapeAt([{v:'A',t:0,e:.6}],.3),smile:.5,wide:.4});c.pose({list:[['Listen',1,.3]],time:.3,face:w});
  for(const [n,i] of Object.entries(face.morphTargetDictionary))if(n in w)assert.ok(Math.abs(face.morphTargetInfluences[i]-w[n])<1e-6,id+' '+n);c.dispose();
 }
 assert.ok(!page.requests.slice(from).includes('gnm.face'));
});
test('without the file, or with the switch off, everybody has the published face; the file is asked for again',async()=>{
 const error=console.error;console.error=()=>{};page.change.set('gnm.face',()=>new Response('',{status:404}));
 // A fresh copy of the reader: the one above has the file already.
 const {faceData}=await import('../src/gnm.js?again');try{await assert.rejects(faceData())}finally{console.error=error;page.change.clear()}assert.ok((await faceData()).names.length>40);
 const a=await plain('m02.glb',{}),b=await dressed('m02.glb',{}),mouth=living({mouth:shapes.A,smile:.6}),see=o=>{o.pose(calm,.7,{...now,face:mouth,feeling:{name:'anger',size:1,at:0}});const h=o.model.getObjectByName('mesh_head');return Object.fromEntries(Object.keys(h.morphTargetDictionary).map(n=>[n,h.morphTargetInfluences[h.morphTargetDictionary[n]]]))};
 const off=see(a);for(const n in mouth)if(n in off)assert.ok(Math.abs(off[n]-mouth[n])<1e-6,n);assert.ok(isNatural());const early=see(b);for(const n in off)if(n!=='mouthUpperUp')assert.equal(early[n],off[n],n);a.dispose();b.dispose();
});
// ---- Saved files.
const make=document.createElement;document.createElement=(...all)=>Object.assign(make(...all),{toBlob:done=>done(new Blob([new Uint8Array(8)],{type:'image/png'}))});
globalThis.HTMLCanvasElement??=class{static [Symbol.hasInstance](x){return x?.width>0}};
globalThis.FileReader??=class{readAsArrayBuffer(b){b.arrayBuffer().then(r=>{this.result=r;this.onloadend?.()})}readAsDataURL(b){b.arrayBuffer().then(r=>{this.result='data:'+b.type+';base64,'+Buffer.from(r).toString('base64');this.onloadend?.()})}};
const save=async options=>{const file=Buffer.from(await (await exportRig({src:'c06-lite.glb',profile:{},style:{},move:'Still',gaze:0,keys:hello,...options})).arrayBuffer()),n=file.readUInt32LE(12),g=JSON.parse(file.subarray(20,20+n));
 g.read=i=>{const a=g.accessors[i],v=g.bufferViews[a.bufferView],at=28+n+(v.byteOffset||0)+(a.byteOffset||0);assert.equal(a.componentType,5126);return Array.from({length:a.count*({SCALAR:1,VEC3:3,VEC4:4})[a.type]},(_,k)=>file.readFloatLE(at+4*k))};
 g.track=(name,path)=>{const node=g.nodes.findIndex(q=>q.name===name),anim=g.animations[0],s=anim.samplers[anim.channels.find(c=>c.target.node===node&&c.target.path===path).sampler];return {t:g.read(s.input),v:g.read(s.output)}};
 g.names=name=>g.meshes[g.nodes.find(q=>q.name===name).mesh].extras.targetNames;return g};
const credit=g=>g.nodes.find(q=>q.extras?.face)?.extras.face||'',GNM=/GNM Head v4.*Google LLC.*Apache License 2\.0/;
test('GLB: the natural face and its source are in the file; without the switch the published one',async()=>{
 const g=await save({});assert.match(credit(g),GNM);assert.ok(!g.animations);for(const n of ['mouthSeal','mouthDimpleLeft','eyeLookDownLeft','faceWinkLeft'])assert.ok(g.names('mesh_head').includes(n),n);assert.ok(g.names('mesh_tongue').includes('tongueTip'));
 // Other programs do not make the light of a fold themselves, so it is in the file for every movement. No movement is empty or without a name.
 for(const q of g.nodes.filter(q=>q.mesh!=null&&g.meshes[q.mesh].extras?.targetNames)){const {primitives:[{targets}],extras:{targetNames}}=g.meshes[q.mesh];assert.equal(targets.length,targetNames.length,q.name);assert.ok(targetNames.every(Boolean));if(q.name==='mesh_head')assert.ok(targets.every(t=>t.NORMAL!=null))}
 const smile=g.meshes[g.nodes.find(q=>q.name==='mesh_head').mesh].primitives[0].targets[g.names('mesh_head').indexOf('mouthSmileLeft')].NORMAL,{min,max}=g.accessors[smile];if(min)assert.ok(Math.max(...max)-Math.min(...min)>.2);
 const {setNatural}=await import('../src/natural.js');setNatural(false);try{const off=await save({});assert.equal(credit(off),'');assert.ok(!off.nodes.some(q=>q.mesh!=null&&off.meshes[q.mesh].extras?.targetNames?.includes('mouthSeal')))}finally{setNatural(true)}
});
test('a face from one photo keeps its own credit beside that of the movements, in every file; one from three photos needs only the second',async()=>{
 const fit=JSON.parse(readFileSync(new URL('data/fitted-f01-render.json',import.meta.url),'utf8')).fit,views={v:1,shape:packLattice(Array(SIZE).fill(0).map((_,i)=>i%3===2?.4:0))},DEPTH=/^Depth of a face fitted to one photo: from a table made from GNM Head v4, Copyright 2026 Google LLC, Apache License 2\.0/;
 for(const [usual,want] of [[true,2],[false,1]])for(const kind of [{},{vrm:true},{animated:true}]){
  const lines=credit(await save({style:withFit({},{...fit,look:{...fit.look,enabled:false},views:{...views,...(usual&&{usual})}}),...kind})).split('\n'),said=JSON.stringify([usual,kind])+lines;
  assert.equal(lines.length,want,said);assert.equal(lines.some(l=>DEPTH.test(l)),usual,said);assert.equal(lines.filter(l=>/^Movements of the face: from GNM Head v4/.test(l)).length,1,said);
 }
 // Somebody who is saved twice has each line once.
 const a=await dressed('c06-lite.glb',{});await a.natural.complete(['face']);a.model.userData.face='Depth';a.natural.save(false);const once=a.model.userData.face;a.natural.save(false);assert.equal(a.model.userData.face,once);assert.equal(once.split('\n')[0],'Depth');a.dispose();
});
test('moving GLB: the eyes live, lids and lashes go along, the feeling holds, and it ends as it began',async()=>{
 const g=await save({animated:true,feeling:{name:'laugh',size:1,at:0}}),turns=g.track('LeftEye','rotation').v,names=g.names('mesh_head'),w=g.track('mesh_head','weights'),of=n=>w.v.filter((_,i)=>i%names.length===names.indexOf(n));assert.match(credit(g),GNM);
 const places=new Set();for(let i=0;i<turns.length;i+=4)places.add(turns.slice(i,i+4).map(q=>q.toFixed(2)).join());assert.ok(places.size>2,'places '+places.size);for(let k=0;k<4;k++)assert.ok(Math.abs(turns[k]-turns.at(k-4))<1e-5);
 assert.ok(Math.min(...of('mouthSmileLeft'))>.6&&Math.min(...of('jawOpen'))>.2);assert.ok(Math.max(...of('eyeLookDownLeft'))>.02);
 // Moments where nothing changes are left out of a file, so compare by time.
 const lash=g.nodes.find(q=>/^mesh_lashes-/.test(q.name)).name,l=g.track(lash,'weights'),own=g.names(lash),at=({t,v},n,k,x)=>{let i=0;while(i+1<t.length&&t[i+1]<=x)i++;const a=v[i*n+k];return i+1<t.length?a+(v[(i+1)*n+k]-a)*(x-t[i])/(t[i+1]-t[i]):a};
 for(const x of w.t)assert.ok(Math.abs(at(w,names.length,names.indexOf('eyeLookDownLeft'),x)-at(l,own.length,own.indexOf('eyeLookDownLeft'),x))<.01,'at '+x);
});
test('VRM: its mouths and feelings are those of the screen',async()=>{
 const g=await save({vrm:true}),names=g.names('mesh_head'),node=g.nodes.findIndex(q=>q.name==='mesh_head'),{preset}=g.extensions.VRMC_vrm.expressions,at=(key,n)=>preset[key].morphTargetBinds.find(b=>b.node===node&&b.index===names.indexOf(n))?.weight??0;assert.match(credit(g),GNM);
 assert.ok(at('happy','mouthSmileLeft')>.99&&at('happy','mouthOpenLips')>.99&&at('happy','eyeSquintLeft')>.45);assert.ok(at('relaxed','mouthSmileLeft')>.4&&at('relaxed','mouthOpenLips')<.2);assert.ok(at('surprised','eyeWideLeft')>.2&&at('sad','mouthFrownLeft')>.5&&at('angry','browDownLeft')>.5);assert.ok(at('aa','jawOpen')>.4&&at('oh','mouthFunnel')>.4&&at('blink','eyeBlinkLeft')===1);
 // Programs add a feeling and a sound up. The upper teeth have their place for good, or they would come out of the mouth.
 const teeth=g.nodes.findIndex(q=>q.name==='mesh_teeth'),place=g.names('mesh_teeth').indexOf('teethPlace');for(const [key,{morphTargetBinds=[]}] of Object.entries(preset))assert.ok(!morphTargetBinds.some(b=>b.node===teeth&&b.index===place),key);
 for(const [key,{morphTargetBinds=[]}] of Object.entries(preset))for(const b of morphTargetBinds){assert.ok(b.weight>0&&b.weight<=1,key);assert.ok(b.index<g.meshes[g.nodes[b.node].mesh].primitives[0].targets.length)}
});
