/* Human Studio Community · © 2026 Bui Cong Nguyen · SolluxLabs.com
 * SPDX-License-Identifier: MPL-2.0 */
// "Natural proportions" in the Body step: the switch, the button, Undo, body types, projects, and what stays on the device.
import test from 'node:test';import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {codes} from '../src/catalog.js';
import {builds,maleBuilds,editor,readBuild,saved} from '../src/body.js';
import {project} from '../src/project.js';
import {hello} from '../src/motion.js';
import {entries} from '../src/languages.js';
import {another,linked,own,together} from '../src/natural-body.js';
const bust=['cupsize','bustHeight','bustSpacing','support'],alone=['muscle','proportions','shoulderMuscle','pectoral','dorsi','vShape'];
const web=f=>readFileSync(new URL('../web/'+f,import.meta.url),'utf8');
const same=(a,b)=>{const c=s=>Object.fromEntries(Object.entries(s).filter(([,v])=>v).sort());return JSON.stringify(c(a))===JSON.stringify(c(b))};
const mine=s=>Object.fromEntries(linked.map(k=>[k,s[k]||0]));
/** A stand-in for the page: only what the body editor asks for. */
function page(t,store={},storage){
 const names=['document','localStorage','requestAnimationFrame','cancelAnimationFrame'],old=names.map(k=>Object.getOwnPropertyDescriptor(globalThis,k)),ids=new Map();
 t.after(()=>names.forEach((k,i)=>old[i]?Object.defineProperty(globalThis,k,old[i]):delete globalThis[k]));
 const node=()=>{const n={value:'0',hidden:false,options:[{}],dataset:{},attrs:{},kids:[],append(...l){n.kids.push(...l)},replaceChildren(){n.kids=[]},querySelectorAll:()=>[],setAttribute(k,v){n.attrs[k]=String(v)},click(){n.onclick?.()},
  querySelector(){const i=node();i.parentElement=n;i.nextElementSibling={};return i}};n.parentElement={hidden:false};return n};
 const named=n=>{let id;Object.defineProperty(n,'id',{get:()=>id,set:v=>{id=v;ids.set(v,n)}});return n},define=(k,value)=>Object.defineProperty(globalThis,k,{configurable:true,writable:true,value});
 define('document',{getElementById:id=>{if(!ids.has(id))ids.set(id,node());return ids.get(id)},createElement:()=>{const n=named(node()),q=n.querySelector;n.querySelector=s=>named(q(s));return n}});
 define('localStorage',storage??{getItem:k=>store[k]??null,setItem:(k,v)=>{store[k]=String(v)},removeItem:k=>{delete store[k]}});define('requestAnimationFrame',()=>0);define('cancelAnimationFrame',()=>{});
 const slide=(k,...values)=>{const i=ids.get('fit-'+k);for(const v of values){i.value=v;i.oninput()}},drag=(k,...values)=>{slide(k,...values);ids.get('fit-'+k).onchange()};
 const button=(box,label)=>ids.get(box).kids.find(b=>b.kids.some(s=>s.textContent===label));
 return {ids,store,slide,drag,tap:id=>ids.get(id).onclick(),pick:(box,label)=>button(box,label).onclick(),pressed:box=>ids.get(box).kids.find(b=>b.attrs['aria-pressed']==='true')?.kids[0].textContent};
}
test('The switch is off at first, then others follow, and one Undo takes all of it back',t=>{
 const {store,drag,tap,pick,pressed}=page(t),body=editor(()=>{});body.select(0);assert.equal(pressed('proportions'),'Off');
 assert.deepEqual(store,{},'nothing is written before somebody does something');
 const first=body.get(0);drag('weight',20,40);assert.ok(same(body.get(0),{...first,weight:40}),'off: only the slider itself');tap('undoBody');assert.ok(same(body.get(0),first));
 pick('proportions','On');assert.ok(same(body.get(0),first),'the switch moves nothing');assert.equal(store['natural-body'],'on');assert.equal(pressed('proportions'),'On');
 drag('weight',20,40);const after=body.get(0);assert.equal(after.weight,40);assert.ok((after.neckGirth||0)>(first.neckGirth||0));for(const k of bust)assert.equal(after[k]||0,first[k]||0);
 tap('undoBody');assert.ok(same(body.get(0),first),'one Undo');drag('weight',20,40);assert.ok(same(body.get(0),after));drag('weight',10,first.weight||0);assert.ok(same(body.get(0),first),'there and back');
 drag('thigh',-30);drag('calf',50);assert.equal(body.get(0).thigh,-30,'set by hand');
 pick('proportions','Off');const now=body.get(0);drag('calf',60);assert.ok(same(body.get(0),{...now,calf:60}),'off again');assert.equal(store['natural-body'],'off');
});
test('Each adult gets its own numbers, and a new body of its own',t=>{
 const {ids,drag,tap}=page(t,{'natural-body':'on'}),body=editor(()=>{}),{random}=Math;t.after(()=>{Math.random=random});
 for(const [i,id] of codes.entries()){
  body.select(i);const first=body.get(i);drag('weight',50);assert.ok(same(mine(body.get(i)),mine(together(id,{...own(id),weight:50},'weight'))),id);tap('undoBody');assert.ok(same(body.get(i),first));
  assert.equal(ids.get('undoNew').disabled,true);Math.random=()=>.25;tap('newBody');assert.ok(same(mine(body.get(i)),another(id,2**30)),id);Math.random=random;
  assert.equal(ids.get('undoNew').disabled,false);tap('undoNew');assert.ok(same(body.get(i),first),'the Undo beside the button');assert.equal(ids.get('undoNew').disabled,true);
 }
});
test('After the page is loaded again a slider set by hand still stays, and the way back is still there',t=>{
 const store={'natural-body':'on'};let p=page(t,store),body=editor(()=>{});body.select(0);body.select(5);const first=body.get(5);p.drag('shinLength',50);p.drag('waist',40);const before=body.get(5);
 const reload=()=>{p=page(t,store);body=editor(()=>{});body.select(5)};reload();assert.ok(same(body.get(5),before));
 p.drag('thighLength',60);assert.equal(body.get(5).shinLength,50);assert.equal(body.get(5).waist,40);p.drag('thighLength',0);reload();p.drag('shinLength',0);p.drag('waist',first.waist||0);assert.ok(same(body.get(5),first),'all back');assert.equal(store['natural-body-m02'],undefined,'nothing is kept that is not needed');
 p.drag('shinLength',50);p.tap('newBody');reload();p.drag('thighLength',60);assert.notEqual(body.get(5).shinLength,50,'after a new body all follow again');
 // A body from somewhere else, and a damaged note.
 p.tap('clearShape');p.drag('shinLength',50);store['body62-m02']=JSON.stringify({shinLength:20});reload();p.drag('thighLength',60);assert.notEqual(body.get(5).shinLength,20);
 for(const bad of ['{','null','[]','{"held":["cupsize"],"shape":{}}','{"held":["waist"],"shape":{"waist":1e9}}']){store['natural-body-m02']=bad;reload();p.drag('thighLength',10)}
});
test('Undo knows for each body which sliders were set by hand',t=>{
 const {drag,tap,pick}=page(t,{'natural-body':'on'}),body=editor(()=>{});body.select(3);
 drag('thigh',44);const one=body.get(3);tap('newBody');const fresh=body.get(3).thigh||0;drag('calf',90);assert.ok((body.get(3).thigh||0)>fresh,'the thigh follows the calf again');tap('undoBody');tap('undoBody');assert.ok(same(body.get(3),one));
 drag('calf',90);assert.equal(body.get(3).thigh,44,'still set by hand');tap('undoBody');
 // The switch in between changes nothing about it.
 pick('proportions','Off');pick('proportions','On');assert.ok(same(body.get(3),one));drag('calf',90);assert.equal(body.get(3).thigh,44);
});
test('A new natural body is one step of Undo, and leaves bust, support and muscle alone',t=>{
 const {drag,tap,pick,ids}=page(t),body=editor(()=>{});body.select(0);drag('muscle',35);drag('cupsize',12);drag('bustHeight',-9);pick('support','Sports bra fit');const before=body.get(0);assert.equal(before.support,1);
 for(let i=0;i<5;i++)tap('newBody');const now=body.get(0);assert.ok(!same(now,before));for(const k of [...bust,...alone,'fingerLength'])assert.equal(now[k]||0,before[k]||0,k);assert.match(ids.get('status').textContent,/Undo/);
 for(let i=0;i<5;i++)tap('undoBody');assert.ok(same(body.get(0),before));
 body.select(4);const man=body.get(4);tap('newBody');assert.ok(!same(body.get(4),man));assert.ok(same(body.get(0),before),'the other character stays');
});
test('Body types start afresh, Show original comes back to the same body, and dimmed sliders stay',t=>{
 const p=page(t,{'natural-body':'on'}),body=editor(()=>{});
 for(const [i,all] of [[0,builds],[5,maleBuilds]]){
  body.select(i);p.drag('thigh',44);p.drag('weight',30);
  for(const name of ['Balanced','Fuller',...(i?['Runner']:['Petite'])]){p.pick('buildPreset',name);assert.ok(same(body.get(i),all[name]),name);assert.equal(p.pressed('buildPreset'),name)}
  // A body type is a new start: the thigh follows again.
  p.pick('buildPreset','Balanced');p.drag('calf',90);assert.ok((body.get(i).thigh||0)>(all.Balanced.thigh||0),'the thigh follows the calf again');assert.equal(p.pressed('buildPreset'),undefined);
  const now=body.get(i);p.tap('beforeBody');assert.deepEqual(body.get(i),{});p.tap('beforeBody');assert.equal(body.get(i),now);
  p.tap('beforeBody');p.drag('waist',55);assert.equal(body.get(i).waist,55);assert.equal(body.get(i).calf,90);
  p.tap('clearShape');assert.ok(same(body.get(i),all.Balanced));
 }
 body.select(0);p.tap('clearShape');body.limit(['neckGirth','calf']);const first=body.get(0);p.drag('weight',80);for(const k of ['neckGirth','calf'])assert.equal(body.get(0)[k]||0,first[k]||0,k);body.limit([]);p.drag('weight',81);assert.ok((body.get(0).neckGirth||0)>(first.neckGirth||0));
});
test('A drag that is not finished, or that ends where it began, leaves nothing behind',t=>{
 const p=page(t,{'natural-body':'on'}),body=editor(()=>{});body.select(1);const first=body.get(1);
 // Chrome fires input, but no change, when the thumb is released where it started.
 p.slide('weight',60,first.weight);assert.ok(same(body.get(1),first));assert.equal(p.store['natural-body-c08'],undefined);
 p.pick('buildPreset','Curved');p.drag('weight',30);p.tap('undoBody');assert.ok(same(body.get(1),builds.Curved));
});
test('Projects and body files keep a new body as it is, and opening one is a new start',t=>{
 const p=page(t,{'natural-body':'on'}),body=editor(()=>{});
 for(const i of [2,6]){
  body.select(i);p.tap('newBody');p.drag('shinLength',35);const shape=body.get(i),id=codes[i];
  const data=project(JSON.parse(JSON.stringify(project({format:'hs-project/1',id,shape,style:{},move:'Still',contact:true,gaze:0,time:0,keys:hello}))));
  assert.ok(same(data.shape,shape));assert.ok(same(readBuild({format:'hs-body/1',shape},id),shape));assert.ok(same(saved(id),shape),'kept on this device');
  assert.ok(!JSON.stringify(data).includes('held'),'the project has the body only');
  p.tap('clearShape');body.apply(data.shape);assert.ok(same(body.get(i),shape));p.drag('thighLength',-60);assert.notEqual(body.get(i).shinLength,35);
  p.tap('undoBody');p.tap('undoBody');assert.ok(same(body.get(i),(i>3?maleBuilds:builds).Balanced));
 }
});
test('It works without storage',t=>{
 const no=()=>{throw Error('blocked')},p=page(t,{},{getItem:no,setItem:no,removeItem:no}),body=editor(()=>{});body.select(7);const first=body.get(7);assert.equal(p.pressed('proportions'),'Off');
 p.pick('proportions','On');p.drag('weight',60);assert.ok((body.get(7).neckGirth||0)>0);p.tap('newBody');assert.match(p.ids.get('status').textContent,/^Cannot save/);p.tap('undoNew');p.tap('undoNew');assert.ok(same(body.get(7),first));
});
test('On the page: large enough for a thumb, and every text has all eight languages',()=>{
 const html=web('index.html'),css=web('editor.css'),[section]=html.match(/<section id="naturalBody">[\s\S]*?<\/section>/),body=html.indexOf('<div data-tool="Body"');
 assert.ok(html.indexOf(section)>body&&html.indexOf(section)<html.indexOf('<div data-tool="Motion"'),'in the Body step');
 for(const s of ['Natural proportions','New natural body','Undo'])assert.ok(section.includes('>'+s+'<'),s);
 assert.match(css,/#proportions button[^{}]*#naturalBody \.row button\{min-height:44px\}/);
 for(const s of [...[...section.matchAll(/>([^<>\n]+)</g)].map(m=>m[1]),'New body. Undo brings back the previous one.']){const row=entries.get(s);assert.ok(row,s);assert.equal(row.length,8,s);assert.equal(new Set(row).size,8,s);assert.ok(row.every(x=>x.trim()))}
});
