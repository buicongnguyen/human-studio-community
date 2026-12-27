/* Human Studio Community · © 2026 Bui Cong Nguyen · SolluxLabs.com
 * SPDX-License-Identifier: MPL-2.0 */
// How much stays in the memory: people that nobody waits for any more, people beside the one on the screen, and pages that somebody has left.
import './canvas.mjs';
import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {dressed,page} from './actor.mjs';
import {Stopped,goOn} from '../src/change.js';
import {whenLeft,unload} from '../src/leave.js';
import {Scene,Mesh,Group,Texture,BufferGeometry,MeshStandardMaterial} from 'three';
import {setDetail} from '../src/detail.js';
import {translate,languages} from '../src/languages.js';

const read=name=>readFileSync(new URL('../'+name,import.meta.url),'utf8'),app=read('src/app.js');
test('a build stops only when somebody says that nobody waits for it',()=>{
 for(const how of [undefined,{},{fine:false},{wanted:()=>true}])goOn(how);
 assert.throws(()=>goOn({wanted:()=>false}),Stopped);
});
// Each kind of clothes, hair and body takes another way through the wardrobe.
const ways={plain:['c06.glb',{}],ponytail:['c06.glb',{haircut:'ponytail01'}],curls:['c06.glb',{haircut:'curls'}],tank:['c06.glb',{outfit:'tank'}],kimono:['c06.glb',{outfit:'kimono'}],
 man:['m01.glb',{outfit:'kimono'}],clay:['c06.glb',{bodyMode:'white-clay'}],android:['m01.glb',{bodyMode:'android'}]};
for(const [name,[src,style]] of Object.entries(ways))test('nobody is left over when a build stops at any step: '+name,async()=>{
 setDetail('light');
 // The first run only counts how often it asks. Then it stops once at each of these places.
 let steps=0;const all=await dressed(src,style,{wanted:()=>{steps++;return true}});assert.ok(steps>=2,name+' asks '+steps+' times');all.dispose();const before=page.images;
 for(let stop=1;stop<=steps;stop++){
  let asked=0;await assert.rejects(dressed(src,style,{wanted:()=>++asked<stop}),err=>err instanceof Stopped,name+' at '+stop);
  assert.equal(asked,stop);assert.equal(page.images,before,name+' leaves a picture behind at '+stop);
 }
});
test('a person who is not wanted any more is not even unpacked',async()=>{
 const before=page.images;let made=0;const make=globalThis.createImageBitmap;globalThis.createImageBitmap=(...a)=>{made++;return make(...a)};
 try{await assert.rejects(dressed('c08.glb',{},{wanted:()=>false}),Stopped)}finally{globalThis.createImageBitmap=make}
 assert.deepEqual([made,page.images],[0,before]);assert.ok(page.requests.includes('c08.glb'));
});

let copies=0;
async function device(gigabytes,phone=false,kept={}){
 const memory=new Map(Object.entries(kept)),old=globalThis.matchMedia,own=Object.getOwnPropertyDescriptor(globalThis,'localStorage');
 Object.defineProperty(globalThis,'localStorage',{value:{getItem:k=>memory.get(k)??null,setItem:(k,v)=>memory.set(k,v)},configurable:true});
 Object.defineProperty(navigator,'deviceMemory',{value:gigabytes,configurable:true});globalThis.matchMedia=()=>({matches:phone});
 const m=await import('../src/detail.js?memory'+ ++copies);m.level();
 globalThis.matchMedia=old;delete navigator.deviceMemory;if(own)Object.defineProperty(globalThis,'localStorage',own);return m;
}
test('a computer with little memory starts light and keeps nobody else, and a choice still counts',async()=>{
 for(const [gigabytes,level,spare] of [[undefined,'fine',1],[2,'light',0],[4,'light',0],[8,'fine',0],[16,'fine',1],[32,'fine',1]]){
  const m=await device(gigabytes);assert.deepEqual([m.level(),m.spare()],[level,spare],gigabytes+' GB');assert.equal(m.unmeasured(),level==='fine',gigabytes+' GB');
 }
 assert.equal((await device(32,true)).spare(),0,'a phone keeps nobody else');
 const m=await device(4,false,{detail:'{"set":"fine"}'});assert.equal(m.level(),'fine','who asks for it gets it');
});
test('graphics that give up more than once make Automatic light, and change nothing that somebody has chosen',async()=>{
 const m=await device(32);assert.equal(m.tooMuch(),true);assert.equal(m.level(),'light');assert.equal(m.detail(),'auto');assert.equal(m.tooMuch(),false,'only once');
 for(const set of ['fine','light']){const m=await device(32,false,{detail:JSON.stringify({set})});assert.equal(m.tooMuch(),false);assert.equal(m.level(),set)}
});

// ---- A page that is left. The browser is made of two lists of listeners.
class Place extends EventTarget{
 timers=[];setTimeout(f,ms=0){const one={f,ms};this.timers.push(one);return one}clearTimeout(one){if(one)one.f=()=>{}}
 run(most=100){for(const t of this.timers.splice(0).sort((a,b)=>a.ms-b.ms))if(t.ms<=most)t.f();else this.timers.push(t)}
 say(type,more={}){const e=Object.assign(new Event(type,{cancelable:true}),more);this.dispatchEvent(e);return e}
}
function left(){
 const page=new Place(),canvas=Object.assign(new Place(),{width:800,height:600}),said=[];let lost=false,area=800,paint=[0x303646,1];
 const renderer={domElement:canvas,getContext:()=>({isContextLost:()=>lost}),forceContextLoss(){said.push('loss');lost=true},forceContextRestore(){said.push('restore')},setRenderTarget(){area=canvas.width},getClearColor:c=>c.set(paint[0]),getClearAlpha:()=>paint[1],setClearColor(c,a){paint=[c.getHex(),a]}};
 const gone=whenLeft(renderer,{free:()=>said.push('free'),again:()=>said.push('again'),failed:()=>said.push('failed')},page);
 for(const type of ['webglcontextlost','webglcontextrestored'])canvas.addEventListener(type,()=>said.push('page hears '+type));
 return {page,canvas,said,gone,back(){lost=false;area=canvas.width;paint=[0,0];canvas.say('webglcontextrestored');assert.deepEqual(paint,[0x303646,1],'the background keeps its colour');assert.deepEqual([canvas.width,canvas.height,area],[800,600,800],'the whole canvas is drawn on')}};
}
test('a page that is kept for Back lets its people and its graphics go, and gets both again',()=>{
 for(const order of ['the loss is told at once','the loss is told on return']){
  const {page,canvas,said,gone,back}=left(),early=order.endsWith('once');page.say('pagehide',{persisted:true});assert.deepEqual(said,['free','loss']);assert.ok(gone());assert.equal(canvas.width*canvas.height,1);
  if(early)canvas.say('webglcontextlost');page.run();assert.equal(said.length,2,'nothing is asked for while it is away');
  page.say('pageshow',{persisted:true});if(!early){page.run();assert.equal(said.length,2,'the browser would refuse it now');canvas.say('webglcontextlost')}
  page.run();assert.deepEqual(said,['free','loss','restore'],order);back();assert.deepEqual(said,['free','loss','restore','again']);assert.ok(!gone());
  page.run(1e5);assert.equal(said.at(-1),'again','nobody says that it failed');
  // And once more.
  page.say('pagehide',{persisted:true});canvas.say('webglcontextlost');page.say('pageshow',{persisted:true});page.run();back();assert.deepEqual(said.slice(4),['free','loss','restore','again']);
 }
});
test('a page that is thrown away, or opened for the first time, does nothing',()=>{
 const {page,said,gone}=left();page.say('pageshow',{persisted:false});page.say('pagehide',{persisted:false});page.run(1e5);assert.deepEqual(said,[]);assert.ok(!gone());
});
test('other losses are still heard by the page, and graphics that do not come back are told',()=>{
 const {page,canvas,said,back}=left();canvas.say('webglcontextlost');back();assert.deepEqual(said,['page hears webglcontextlost','page hears webglcontextrestored']);
 said.length=0;page.say('pagehide',{persisted:true});canvas.say('webglcontextlost');page.say('pageshow',{persisted:true});page.run(1e5);assert.deepEqual(said,['free','loss','restore','failed']);
 // They come late, or on the next visit: then everything is there again.
 back();assert.deepEqual(said.slice(4),['again']);said.length=0;
 page.say('pagehide',{persisted:true});canvas.say('webglcontextlost');page.say('pageshow',{persisted:true});page.run(1e5);assert.equal(said.at(-1),'failed');
 page.say('pagehide',{persisted:true});page.say('pageshow',{persisted:true});page.run();back();assert.deepEqual(said,['free','loss','restore','failed','restore','again']);page.run(1e5);assert.equal(said.at(-1),'again');
});
test('a scene is given back piece by piece, and can still be drawn again',()=>{
 const scene=new Scene(),map=new Texture(),other=new Texture(),shared=new BufferGeometry(),count=v=>{let n=0;v.addEventListener('dispose',()=>n++);return ()=>n};
 const a=new Mesh(shared,new MeshStandardMaterial({map})),b=new Mesh(shared,[new MeshStandardMaterial({map}),new MeshStandardMaterial({normalMap:other})]);scene.add(a,b,new Group());
 const seen=[shared,map,other,a.material,...b.material].map(count);assert.equal(unload(scene),6);for(const n of seen)assert.equal(n(),1,'each once');assert.equal(a.material.map,map);assert.equal(unload(),0);
});
test('every page with 3D lets go, and listens for that before anything else',()=>{
 for(const name of ['app','explore','auto-ui','story/app','fit/app']){
  const s=read('src/'+name+'.js'),at=s.indexOf('whenLeft(');assert.ok(at>0,name);assert.ok(at<s.indexOf("'webglcontext"),name+' hears its own loss first');
 }
});
test('the Studio keeps at most one person more than it shows, and waits for one build only',()=>{
 assert.match(app,/only\(lately\.slice\(0,Math\.max\(list\.length,1\+spare\(\)\)\)\)/);
 // Every build can be stopped.
 const calls=app.match(/\bdressed\((?:[^()]|\([^()]*\))*\)/g);assert.equal(calls.length,4);for(const call of calls)assert.match(call,/waits\(request\)/,call);
 for(const text of ['The 3D picture stopped. If it does not come back, reload the page.','The 3D picture is back.','The 3D picture is back. If it stops again, choose Light under Detail.']){
  assert.ok(app.includes(text));for(const lang of Object.keys(languages).filter(l=>l!=='en'))assert.notEqual(translate(text,lang),text,lang+': '+text);
 }
});
