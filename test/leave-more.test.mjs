/* Human Studio Community · © 2026 Bui Cong Nguyen · SolluxLabs.com
 * SPDX-License-Identifier: MPL-2.0 */
import test from 'node:test';
import assert from 'node:assert/strict';
import {whenLeft,unload,forgetWith} from '../src/leave.js';
import {Scene,Mesh,SkinnedMesh,Skeleton,Bone,Texture,BufferGeometry,MeshStandardMaterial,MeshDepthMaterial,ShaderMaterial,DirectionalLight} from 'three';
class Place extends EventTarget{
 timers=[];setTimeout(f,ms=0){const one={f,ms};this.timers.push(one);return one}clearTimeout(one){if(one)one.f=()=>{}}
 run(most=100){for(const t of this.timers.splice(0).sort((a,b)=>a.ms-b.ms))if(t.ms<=most)t.f();else this.timers.push(t)}
 say(type,more={}){this.dispatchEvent(Object.assign(new Event(type,{cancelable:true}),more))}
}
test('all that is kept to be quick the next time goes, too, also when letting the people go fails',()=>{
 const page=new Place(),canvas=Object.assign(new Place(),{width:8,height:6}),said=[];forgetWith(()=>said.push('forget'));
 const {error}=console;console.error=()=>{};
 try{
  whenLeft({domElement:canvas,getContext:()=>({isContextLost:()=>false}),forceContextLoss:()=>said.push('loss'),renderLists:{dispose:()=>said.push('lists')},getClearColor(){},getClearAlpha(){}},{free(){said.push('free');throw Error('somebody stays')}},page);
  page.say('pagehide',{persisted:true});assert.deepEqual(said,['free','forget','lists','loss']);
 }finally{console.error=error}
});
test('graphics that were lost before the page was left are asked for again on return',()=>{
 const page=new Place(),canvas=Object.assign(new Place(),{width:8,height:6}),said=[];
 whenLeft({domElement:canvas,getContext:()=>({isContextLost:()=>true}),forceContextLoss(){},forceContextRestore:()=>said.push('restore'),getClearColor(){},getClearAlpha(){},setClearColor(){},setRenderTarget(){}},{again:()=>said.push('again'),failed:()=>said.push('failed')},page);
 // The browser has told this loss long ago, and says nothing the second time.
 canvas.say('webglcontextlost');page.say('pagehide',{persisted:true});page.say('pageshow',{persisted:true});page.run();assert.deepEqual(said,['restore']);
 canvas.say('webglcontextrestored');page.run(1e5);assert.deepEqual(said,['restore','again']);
});
function place(gives=()=>true){
 const page=new Place(),canvas=Object.assign(new Place(),{width:800,height:600}),said=[];let lost=false,area;
 whenLeft({domElement:canvas,getContext:()=>({isContextLost:()=>lost}),forceContextLoss(){said.push('loss');lost=true},forceContextRestore(){said.push('restore');if(lost&&gives()){lost=false;canvas.say('webglcontextrestored')}},getClearColor(){},getClearAlpha(){},setClearColor(){},
  setRenderTarget(){area=canvas.width*canvas.height}},{free:()=>said.push('free'),again:()=>said.push('again'),failed:()=>said.push('failed')},page);
 return {page,canvas,said,area:()=>area};
}
test('a window that got another size while the page was away keeps it',()=>{
 const {page,canvas,said,area}=place();page.say('pagehide',{persisted:true});canvas.say('webglcontextlost');page.say('pageshow',{persisted:true});canvas.width=500;canvas.height=900;page.run();assert.deepEqual([canvas.width,canvas.height,area()],[500,900,450000]);assert.equal(said.at(-1),'again');
 page.say('pagehide',{persisted:true});assert.equal(canvas.width*canvas.height,1);canvas.say('webglcontextlost');page.say('pageshow',{persisted:true});page.run();assert.deepEqual([canvas.width,canvas.height],[500,900]);
});
test('a browser that does not give the graphics back at once is asked again',()=>{
 let n=0;const {page,canvas,said}=place(()=>++n===3);page.say('pagehide',{persisted:true});canvas.say('webglcontextlost');page.say('pageshow',{persisted:true});page.run();assert.deepEqual(said,['free','loss','restore']);
 page.run(1000);page.run(1000);assert.deepEqual(said.slice(2),['restore','restore','restore','again']);for(let i=0;i<3;i++)page.run(1e5);assert.equal(said.at(-1),'again','and not once more');
 const never=place(()=>false);never.page.say('pagehide',{persisted:true});never.canvas.say('webglcontextlost');never.page.say('pageshow',{persisted:true});for(let i=0;i<12;i++)never.page.run(i<9?1000:1e5);assert.equal(never.said.filter(x=>x==='failed').length,1);assert.equal(never.page.timers.filter(t=>t.ms<8000).length,0,'and it ends');
});
test('Firefox keeps its graphics, but nothing in them',()=>{
 const old=Object.getOwnPropertyDescriptor(globalThis,'navigator');
 try{
  Object.defineProperty(globalThis,'navigator',{value:{userAgent:'Mozilla/5.0 (Windows NT 10.0; Win64; x64; rv:151.0) Gecko/20100101 Firefox/151.0'},configurable:true});
  const {page,canvas,said,area}=place();for(let i=0;i<2;i++){said.length=0;page.say('pagehide',{persisted:true});assert.deepEqual(said,['free']);assert.equal(canvas.width*canvas.height,1);page.say('pageshow',{persisted:true});assert.deepEqual(said,['free','again']);assert.equal(area(),480000);page.run(1e5);assert.equal(said.length,2)}
  // Chrome and Safari also name Gecko.
  Object.defineProperty(globalThis,'navigator',{value:{userAgent:'Mozilla/5.0 (Windows NT 10.0) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/150.0.0.0 Safari/537.36'},configurable:true});
  const other=place();other.page.say('pagehide',{persisted:true});assert.deepEqual(other.said,['free','loss']);
 }finally{Object.defineProperty(globalThis,'navigator',old)}
});
test('bones, shadows, the material for shadows and pictures inside a shader are given back, too',()=>{
 const scene=new Scene(),count=new Map(),watch=v=>{count.set(v,0);return v},picture=watch(new Texture()),leaf=watch(new Texture());
 const body=new SkinnedMesh(watch(new BufferGeometry()),watch(new ShaderMaterial({uniforms:{map:{value:picture},size:{value:2}}}))),lamp=new DirectionalLight();body.customDepthMaterial=watch(new MeshDepthMaterial({map:leaf}));
 body.skeleton=watch(new Skeleton([new Bone()]));watch(lamp.shadow);for(const v of count.keys()){const old=v.dispose;v.dispose=function(){count.set(v,count.get(v)+1);old.call(this)}}
 scene.add(body,lamp);unload(scene);assert.deepEqual([...count.values()],Array(7).fill(1));
});
test('a page that is left again before its graphics are back says nothing wrong later',()=>{
 let give=false;const {page,canvas,said}=place(()=>give);page.say('pagehide',{persisted:true});canvas.say('webglcontextlost');page.say('pageshow',{persisted:true});page.run();
 page.say('pagehide',{persisted:true});page.say('pageshow',{persisted:true});give=true;page.run(1000);for(let i=0;i<3;i++)page.run(1e5);assert.deepEqual(said.filter(x=>x!=='restore'),['free','loss','again']);
});
