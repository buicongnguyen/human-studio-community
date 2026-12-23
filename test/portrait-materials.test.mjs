/* Human Studio Community · Original code © 2026 Bui Cong Nguyen · SolluxLabs.com
 * SPDX-License-Identifier: MPL-2.0
 * This Source Code Form is subject to the terms of the Mozilla Public
 * License, v. 2.0. If a copy of the MPL was not distributed with this
 * file, You can obtain one at https://mozilla.org/MPL/2.0/. */
import {test} from 'node:test';
import assert from 'node:assert/strict';
import {createHash} from 'node:crypto';
import {readFileSync} from 'node:fs';
import * as T from 'three';
import {extractAppearance,defaults,rgb,luma} from '../src/fit/palette.js';
import {skinMap,applyAppearance,restoreMaps} from '../src/fit/materials.js';
import * as engine from '../src/fit/engine.js';
import * as wardrobe from '../src/wardrobe.js';

// Average colors of the A06 skin map, then its response under the editor light (linear, measured).
const base=[237,191,166],light=[.7991,.7763,.7122],gloss=[.01137,.0062,.00507];
const linear=v=>new T.Color(v/255,v/255,v/255).convertSRGBToLinear().r;
const encoded=v=>255*new T.Color(v,v,v).convertLinearToSRGB().r;
function rendered(skin){
 const data=new Uint8ClampedArray(2048*2048*4);
 data.set([...base,255]);
 const p=Object.fromEntries('skin cheek forehead nose upper lower liner shadow'.split(' ').map(k=>[k,skin]));
 skinMap(data,2048,2048,p,{...defaults(),detail:0,patches:{}});
 return [0,1,2].map(k=>encoded(light[k]*linear(data[k])+gloss[k]));
}
test('dark skin keeps its lightness and color under the editor light',()=>{
 for(const skin of [[104,56,36],[72,39,26],[58,40,33]]){
  const seen=rendered(skin);
  for(let k=0;k<3;k++)assert.ok(Math.abs(seen[k]-skin[k])<9,skin+' became '+seen.map(Math.round));
 }
 // Fair skin was already close. It must not move with the dark end.
 for(const skin of [[200,152,126],[218,172,146]]){
  const seen=rendered(skin);
  for(let k=0;k<3;k++)assert.ok(Math.abs(seen[k]-skin[k])<11,skin+' became '+seen.map(Math.round));
 }
});
function face(skin,iris,size=300){
 const p=Array.from({length:478},()=>({x:.5*size,y:.5*size}));
 p[468].x=.3*size;p[473].x=.7*size;
 const data=new Uint8ClampedArray(size*size*4);
 for(let i=0;i<data.length;i+=4)data.set([...skin,255],i);
 for(const [i,top,bottom] of [[468,159,145],[473,386,374]]){
  const {x,y}=p[i];
  for(let j=0;j<4;j++)p[i+1+j]={x:x+10*Math.sin(j*Math.PI/2),y:y+10*Math.cos(j*Math.PI/2)};
  p[top]={x,y:y-8};p[bottom]={x,y:y+8};
  // A dark rim inside the sampled ring, as around a real iris, and a bright reflection.
  for(let v=-10;v<10;v++)for(let u=-10;u<10;u++){
   const r=Math.hypot(u+.5,v+.5);
   data.set(r>7.6?[30,24,24,255]:u>3&&v<-2?[250,250,250,255]:[...iris,255],4*((y+v)*size+x+u));
  }
 }
 return {canvas:{width:size,height:size,getContext:()=>({getImageData:()=>({data})})},p,colors:{}};
}
test('lips keep their color next to the skin, which gets different light',()=>{
 // Light that each lip returned in a flat gray test under the editor light (linear).
 const lips={upper:[[.5793,.5896,.6063],[.00162,.00133,.00111],[189,97,86],131],lower:[[.9008,.8713,.8452],[.01053,.00999,.00852],[215,123,110],153]};
 for(const [skin,upper,lower] of [[[58,40,33],[51,25,21],[66,36,31]],[[72,39,26],[63,24,17],[80,42,32]],[[205,165,140],[150,90,80],[190,110,100]]]){
  const p={...Object.fromEntries('skin cheek forehead nose liner shadow'.split(' ').map(k=>[k,skin])),upper,lower};
  for(const [name,[k,s,map,y]] of Object.entries(lips)){
   const data=new Uint8ClampedArray(2048*2048*4),i=4*(1058*2048+1716+y);
   data.set([...map,255],i);
   skinMap(data,2048,2048,p,{...defaults(),detail:0,patches:{}});
   const seen=k.map((v,c)=>encoded(v*linear(data[i+c])+s[c])),want=p[name];
   for(let c=0;c<3;c++)assert.ok(Math.abs(seen[c]-want[c])<11,name+' lip '+want+' became '+seen.map(Math.round));
   if(name==='upper')assert.ok(luma(seen)<luma(skin),'darker than the skin');
  }
 }
});
test('lip color interpolates between the original and final texture with no midpoint dip',()=>{
 const data=new Uint8ClampedArray(2048*2048*4);
 const p={skin:[58,40,33],upper:[150,90,80],lower:[190,110,100]};
 for(const name of ['cheek','nose','forehead','shadow','liner'])p[name]=p.skin;
 const pixels=[[0,131],[0,153],[35,135],[-35,154],[15,121],[-15,168]];
 for(const makeup of [0,.8]){
  function sample(amount){
   const indices=pixels.map(([x,y])=>4*((1058-x)*2048+1716+y));
   indices.forEach((i,k)=>data.set(pixels[k][1]<140?[189,105,94,255]:[210,116,104,255],i));
   skinMap(data,2048,2048,p,{...defaults(),amount,makeup,patches:{}});
   return indices.flatMap(i=>Array.from(data.slice(i,i+4)));
  }
  const a=sample(0),b=sample(1);
  if(!makeup){
   assert.deepEqual(a.slice(0,8),[189,105,94,255,210,116,104,255]);
   assert.deepEqual(b.slice(0,8),[165,100,88,255,169,97,89,255]);
  }
  for(const t of [.25,.5,.75])sample(t).forEach((v,i)=>{
   assert.ok(Math.abs(v-(a[i]+(b[i]-a[i])*t))<=.5,'channel '+i+' at '+t);
  });
 }
});
test('a light iris on dark skin is sampled, not its rim',()=>{
 for(const [skin,iris] of [[[79,42,28],[60,96,140]],[[104,56,36],[70,120,80]],[[215,170,150],[60,96,140]]]){
  const look=extractAppearance(face(skin,iris));
  assert.ok(look.hasIris);
  assert.deepEqual(rgb(look.palette.iris),iris);
 }
 assert.ok(luma(rgb(extractAppearance(face([79,42,28],[60,96,140])).palette.iris))<130);
});

function image(){return {width:4,height:4,closed:0,close(){this.closed++}}}
const texture=(name,source=image())=>Object.assign(new T.Texture(source),{name});
const mesh=slots=>({isMesh:true,material:Object.assign(new T.MeshStandardMaterial(),slots)});
test('rigs share one decoded copy of each image until the last one closes',()=>{
 const rigs=[1,2,3].map(()=>[mesh({map:texture('skin'),normalMap:texture('pores')}),mesh({map:texture('teeth')})]);
 const images=rigs.map(r=>[r[0].material.map.image,r[0].material.normalMap.image,r[1].material.map.image]);
 const release=rigs.map(r=>engine.share(r));
 assert.equal(new Set(rigs.map(r=>r[0].material.map)).size,1);
 assert.deepEqual(images.map(r=>r.map(i=>i.closed)),[[0,0,0],[1,1,1],[1,1,1]]);
 release[0]();
 assert.equal(rigs[0][0].material.map,null,'a closed rig must not dispose textures that others show');
 assert.ok(rigs[1][0].material.map&&rigs[2][0].material.map);
 release[2]();release[2]();release[1]();
 assert.ok(rigs[1][0].material.map,'the last rig disposes the shared texture itself');
 const next=[mesh({map:texture('skin')})],fresh=next[0].material.map;
 engine.share(next)();
 assert.equal(next[0].material.map,fresh,'a closed image is never handed out again');
});
test('images with the same name are identical in both A06 kits',()=>{
 const seen=new Map();let shared=0;
 for(const file of ['c06.glb','s06.glb']){
  const b=readFileSync(new URL('../web/'+file,import.meta.url)),n=b.readUInt32LE(12),doc=JSON.parse(b.toString('utf8',20,20+n));
  for(const t of doc.textures){
   const im=doc.images[t.source],v=doc.bufferViews[im.bufferView],at=28+n+(v.byteOffset||0);
   const key=createHash('sha256').update(b.subarray(at,at+v.byteLength)).digest('hex')+JSON.stringify(doc.samplers[t.sampler]);
   const name=t.name||im.name;
   if(seen.has(name)){assert.equal(seen.get(name),key,name);shared++}
   seen.set(name,key);
  }
 }
 assert.ok(shared>=6);
});
test('a wardrobe donor keeps only the images that a visible mesh uses',()=>{
 const wig=texture('wig'),twin=wig.clone(),spare=texture('jeans');
 const worn=mesh({map:wig}),hidden=[mesh({map:twin,normalMap:spare}),worn];
 wardrobe.unload(hidden,[worn,{isMesh:false}]);
 assert.equal(worn.material.map,wig);
 assert.equal(wig.image.closed,0,'a clone shares the image of the visible texture');
 assert.equal(spare.image.closed,1);
 assert.equal(hidden[0].material.normalMap,null);
});
test('measuring borrows the editor renderer without closing it',async t=>{
 const prev={Worker:globalThis.Worker,createImageBitmap:globalThis.createImageBitmap};
 t.after(()=>{for(const [k,v] of Object.entries(prev))if(v===undefined)delete globalThis[k];else globalThis[k]=v});
 globalThis.createImageBitmap=async()=>({close(){}});
 globalThis.Worker=class{terminate(){}postMessage({job}){queueMicrotask(()=>this.onmessage({data:{job,error:'stop here'}}))}};
 const log=[];
 const view={domElement:{width:1400,height:900},ratio:2,getPixelRatio(){return this.ratio},setPixelRatio(v){this.ratio=v},
  setSize(w,h){this.domElement.width=w*this.ratio;this.domElement.height=h*this.ratio},setScissorTest(v){log.push(['scissor',v])},setViewport(...v){log.push(['viewport',...v])},
  render(s){log.push(['render',this.domElement.width,this.domElement.height,s.children.length])},dispose(){log.push(['dispose'])},forceContextLoss(){log.push(['lost'])}};
 const loop=engine.solver(view),model=new T.Group();
 await assert.rejects(loop.snap({eye:1.6,model}),/stop here/);
 loop.close();
 assert.deepEqual(log,[['scissor',false],['viewport',0,0,640,800],['render',640,800,3]]);
 assert.equal(model.parent,null);
});
// A canvas that blends like the browser: drawing over old pixels keeps them where the image is clear.
function board(){
 let data;
 const c={set width(v){c.w=v;data=null},get width(){return c.w},set height(v){c.h=v;data=null},get height(){return c.h},getContext(){
  data??=new Uint8ClampedArray(4*c.w*c.h);
  return {clearRect(){data.fill(0)},drawImage(im){for(let i=0;i<data.length;i+=4)if(im.data[i+3])data.set(im.data.subarray(i,i+4),i)},
   getImageData:()=>({data:data.slice()}),putImageData(im){data.set(im.data)}};
 }};
 return c;
}
test('a new color redraws the same map from the original image',t=>{
 const old=globalThis.document,made=[];
 globalThis.document={createElement(){const c=board();made.push(c);return c}};
 t.after(()=>{if(old===undefined)delete globalThis.document;else globalThis.document=old});
 const data=new Uint8ClampedArray(16);data.set([140,140,140,255],0);data.set([90,90,90,128],8);
 const map=new T.Texture({width:2,height:2,data}),material=new T.MeshStandardMaterial({map});
 const o={name:'mesh_hair-long01',material},a={hair:o,parts:[{o,material,map,tint:new T.Color(1,1,1)}]};
 const look={...defaults(),palette:Object.fromEntries('skin cheek forehead nose upper lower iris brow root hair shine liner shadow'.split(' ').map(k=>[k,'#806040'])),hasHair:true,hasIris:false};
 applyAppearance(a,look);
 const first=material.map,version=first.version,start=[...first.image.getContext().getImageData().data];
 applyAppearance(a,look);
 assert.equal(first.version,version,'no upload when nothing changed');
 look.overrides={hair:'#2040c0',root:'#102060',shine:'#4060ff'};applyAppearance(a,look);
 assert.equal(material.map,first);assert.ok(first.version>version);
 assert.equal(made.length,1,'one canvas per region, however many edits');
 const blue=first.image.getContext().getImageData().data;
 assert.ok(blue[2]>blue[0]);assert.deepEqual([blue[3],blue[7],blue[11]],[255,0,128],'transparency is unchanged');
 look.overrides={};applyAppearance(a,look);
 assert.deepEqual([...first.image.getContext().getImageData().data],start,'edits never accumulate');
 restoreMaps(a,true);
 assert.equal(material.map,map);assert.equal(made[0].width,1);
});
test('an old browser is told to update instead of checking its connection',async()=>{
 const {build}=await import('esbuild'),vm=await import('node:vm');
 const stub={name:'stub',setup(b){
  b.onResolve({filter:/tasks-vision/},()=>({path:'stub',namespace:'stub'}));
  b.onLoad({filter:/.*/,namespace:'stub'},()=>({contents:`const none={createFromOptions:async()=>{throw Error('offline')}};
export const FaceLandmarker=none,ImageSegmenter=none,FilesetResolver={forVisionTasks:async()=>{throw Error('offline')}}`}));
 }};
 const out=await build({entryPoints:['src/fit/worker.js'],bundle:true,write:false,plugins:[stub],target:'es2022'});
 const reply=async scope=>{
  const sent=[],self={location:{href:'https://example.test/fit-worker.js'}};let closed=0;
  vm.runInNewContext(out.outputFiles[0].text,{self,URL,postMessage:m=>sent.push(m),...scope});
  await self.onmessage({data:{job:7,image:{close:()=>closed++}}});
  assert.equal(closed,1);assert.equal(sent.length,1);assert.equal(sent[0].job,7);
  return sent[0].error;
 };
 assert.match(await reply({}),/Update it/);
 assert.match(await reply({OffscreenCanvas:class{}}),/Check your connection/);
});
