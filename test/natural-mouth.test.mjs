/* Human Studio Community · © 2026 Bui Cong Nguyen · SolluxLabs.com
 * SPDX-License-Identifier: MPL-2.0 */
// Teeth, tongue and the upper lip.
import './canvas.mjs';
import test from 'node:test';
import assert from 'node:assert/strict';
const {dressed,plain,pose}=await import('./actor.mjs');
const {codes}=await import('../src/catalog.js');
const m=await import('../src/fine-mouth.js');
test('the upper front teeth come down, and the whole lower row, more at the back where it climbs',()=>{
 // upper front, upper back, lower front, lower back
 const p=[0,1.52,.135, .025,1.525,.09, 0,1.515,.133, .024,1.52,.09],jaw=[0,0,0, 0,0,0, 0,-.017,0, 0,-.008,0],d=m.lower(p,jaw);
 assert.ok(d[0]>.002&&d[0]<.003);assert.equal(d[1],0);assert.ok(d[2]>=.003&&d[2]<.004);assert.ok(d[3]>d[2]&&d[3]<.007);
 const s=m.shadow(p,jaw);assert.ok(s[0]===1&&s[1]===1&&s[2]>.95&&s[3]<.4);
 const l=m.level(jaw);assert.equal(l[1],0);assert.ok(Math.abs(l[7]+.017)<1e-6&&l[10]<jaw[10]);
});
test('the back of the mouth is darker, never black, and the lining of the cheek only inside',()=>{
 const s=m.shade([0,0,.135,0,0,.11,0,0,.06],.97,.25,.04,.5);assert.ok(Math.abs(s[0]-.97)<1e-6&&s[1]<s[0]&&s[2]<s[1]&&s[2]>=.25-1e-6);
 const d=m.depth([0,0,.13, 0,0,.1, 0,0,.1],[.8,.9, .8,.9, .3,.9]);assert.equal(d[0],0);assert.equal(d[1],1);assert.equal(d[2],0);
});
test('gray teeth get lighter and the gums stay',()=>{
 const d=new Uint8ClampedArray([180,175,170,255,160,60,70,255,0,0,0,0]);m.whiten(d);
 assert.ok(d[0]>205&&d[2]>175&&d[0]>=d[1]&&d[1]>=d[2]);assert.deepEqual([...d.slice(4)],[160,60,70,255,0,0,0,0]);
});
test('a laugh lifts the lip, plain speech a little, a closed smile and round lips not at all',()=>{
 assert.equal(m.lift(1,0),0);assert.ok(m.lift(0,.6)<.15);assert.ok(m.lift(1,.4)>.2);assert.equal(m.lift(1,.4,1),0);assert.ok(m.lift(5,5)<=1);
});
test('the lamp behind the head does not shine on the lips, and nothing shines inside the mouth: only for the head, only on the screen',async()=>{
 const {chunk,mouthLight,LIPS,LINING}=await import('../src/mouth-light.js'),{ShaderChunk,ShaderLib}=await import('three'),own=chunk();
 assert.equal(own.split('mouthRim(').length,3,'the rule and its one use');assert.ok(own.includes(ShaderChunk.lights_physical_pars_fragment.slice(-400)),'the rest is as in the library');assert.equal(chunk('other lights'),'other lights');assert.ok(ShaderLib.standard.fragmentShader.includes('#include <lights_physical_pars_fragment>'));
 assert.ok(own.includes('#ifdef USE_MAP'));assert.ok(LIPS[0]+LIPS[2]<1&&LINING[0]+LINING[2]<1);
 // What was there before still works, and the program has a name of its own.
 let ran=0;const m={onBeforeCompile(){ran++},customProgramCacheKey:()=>'x'},shader={fragmentShader:'#include <lights_physical_pars_fragment>'};mouthLight(m).onBeforeCompile(shader);assert.ok(ran===1&&shader.fragmentShader===own&&m.customProgramCacheKey()==='x/mouth');
 const a=await dressed('m02-lite.glb',{}),b=await plain('m02-lite.glb',{}),key=(o,n)=>String(o.materialOf(o.model.getObjectByName(n)).customProgramCacheKey());assert.ok(key(a,'mesh_head').endsWith('/mouth')&&!key(a,'mesh_teeth').endsWith('/mouth')&&!key(b,'mesh_head').endsWith('/mouth'));a.dispose();b.dispose();
});
test('the teeth of every grown-up come down once, also after sliders, and the lip follows the laugh',async()=>{
 const y=a=>a.model.getObjectByName('mesh_teeth').geometry.attributes.position.array.filter((_,i)=>i%3===1),face=(a,laugh)=>{a.pose([0,0,0,0,.5,.5,0],0,{face:{jawOpen:.4,mouthSmileLeft:laugh,mouthSmileRight:laugh},shape:[],mode:'Studio',move:'Still',gaze:0,profile:{}});const h=a.model.getObjectByName('mesh_head');return h.morphTargetInfluences[h.morphTargetDictionary.mouthUpperUp]};
 for(const id of codes){
  const a=await dressed(id+'-lite.glb',{}),b=await plain(id+'-lite.glb',{}),down=()=>{const p=y(a),q=y(b);return q.map((v,i)=>v-p[i])};
  const one=down();assert.ok(Math.max(...one)>.002&&Math.max(...one)<.007,id+' '+Math.max(...one));assert.ok(Math.min(...one)>-1e-6);
  for(const profile of [{height:80,jaw:60},{weight:-60},{}]){a.fit(profile);b.fit(profile);const now=down();now.forEach((v,i)=>assert.ok(Math.abs(v-one[i])<1e-5,id+' '+JSON.stringify(profile)))}
  for(const who of [a,b])pose(who);assert.ok(face(a,1)>face(b,1)+.15,id+' laughs');assert.ok(face(a,0)<face(b,0)+.15);
  a.dispose();b.dispose();
 }
});
