/* Human Studio Community · © 2026 Bui Cong Nguyen · SolluxLabs.com
 * SPDX-License-Identifier: MPL-2.0 */
// Teeth, tongue and the upper lip.
import './canvas.mjs';
import test from 'node:test';
import assert from 'node:assert/strict';
const {dressed,plain,pose}=await import('./actor.mjs');
const {codes}=await import('../src/catalog.js');
const m=await import('../src/fine-mouth.js'),l=await import('../src/mouth-lining.js');
test('the upper front teeth come down, and the whole lower row, more at the back where it climbs',()=>{
 // upper front, upper back, lower front, lower back
 const p=[0,1.52,.135, .025,1.525,.09, 0,1.515,.133, .024,1.52,.09],jaw=[0,0,0, 0,0,0, 0,-.017,0, 0,-.008,0],d=m.lower(p,jaw);
 assert.ok(d[0]>.002&&d[0]<.003);assert.equal(d[1],0);assert.ok(d[2]>=.003&&d[2]<.004);assert.ok(d[3]>d[2]&&d[3]<.007);
 const s=m.shadow(p,jaw);assert.ok(s[0]===1&&s[1]===1&&s[2]>.95&&s[3]<.4);
 const l=m.level(jaw);assert.equal(l[1],0);assert.ok(Math.abs(l[7]+.017)<1e-6&&l[10]<jaw[10]);
});
test('the back of the mouth is darker, never black',()=>{
 const s=m.shade([0,0,.135,0,0,.11,0,0,.06],.97,.25,.04,.5);assert.ok(Math.abs(s[0]-.97)<1e-6&&s[1]<s[0]&&s[2]<s[1]&&s[2]>=.25-1e-6);
});
test('the lining of the mouth: one dark red on every head whatever its picture shows, by the depth behind the lips; the skin keeps its color',()=>{
 // A point of the lining on the edge of the lips, three behind it, and the skin at that edge.
 const p=[0,1.5,.12, 0,1.5,.117, 0,1.5,.1, 0,1.5,.05, 0,1.5,.12],uv=[.84,.92, .84,.92, .84,.92, .84,.92, .8,.5],deep=l.depths(p,uv);[0,.003,.02,.07,-1].forEach((d,i)=>assert.ok(Math.abs(deep[i]-d)<1e-6));
 // The cheek beside the teeth a little lighter than the inner lip, or it looks like a missing tooth, and darkest far back.
 const [lip,cheek,far]=[.003,.02,.07].map(l.red);for(const t of [lip,cheek,far])assert.ok(t[0]>4*t[1]&&t[0]>4*t[2],'dark red '+t);assert.ok(lip[0]>.05&&lip[0]<.08&&cheek[0]>1.8*lip[0]&&cheek[0]<.2&&far[0]<.6*lip[0],[lip,cheek,far]+'');
 // Two triangles, the outer one from the edge of the lips to the cheek: bright red and brown pictures end alike, beside the triangles nothing changes.
 const W=512,part={x:384,y:435,w:93,h:77},mesh={index:[0,1,2,1,3,2],uv:Float32Array.of(.77,.88, .77,.97, .85,.88, .85,.97)},depth=Float32Array.of(0,0,.02,.02),paint=c=>{const d=new Uint8ClampedArray(4*93*77);for(let i=0;i<d.length;i++)d[i]=c[i%4];return l.paintLining(d,part,W,mesh,depth)};
 const [a,b]=[paint([214,70,60,255]),paint([70,45,38,255])],at=(d,u,v)=>{const i=4*((Math.floor(v*W)-435)*93+Math.floor(u*W)-384);return [...d.slice(i,i+3)]};
 for(const u of [.795,.82,.845])assert.deepEqual(at(a,u,.92),at(b,u,.92));const deepest=at(a,.845,.92);assert.ok(deepest[0]>95&&deepest[0]<125&&deepest[0]>2*deepest[1],deepest+'');assert.ok(at(a,.772,.92)[0]>at(a,.795,.92)[0]);assert.deepEqual(at(a,.9,.92),[214,70,60]);assert.ok(a.every((v,i)=>i%4<3||v===255));
});
test('light comes into the mouth through the lips only: the lining is turned to them and stays so in every movement, the skin is not',async()=>{
 const deep=Float32Array.of(.01,-1,.00001),n=l.turnedOut(Float32Array.of(0,0,-1, 1,0,0, 0,0,1),deep);assert.ok(n[2]>.9&&n[1]<-.3);assert.deepEqual([...n.slice(3,6)],[1,0,0]);assert.ok(n[8]>.999);assert.deepEqual([...l.keptOut(Float32Array.of(1,1,1,1,1,1),deep.slice(0,2))],[0,0,0,1,1,1]);
 for(const id of ['c06','m02-lite']){const a=await dressed(id+'.glb',{});await a.natural.complete(['face']);const g=a.model.getObjectByName('mesh_head').geometry,far=l.depthsOf(g);
  for(const profile of [{},{height:60,jaw:40},{}]){a.fit(profile);let seen=0;far.forEach((d,i)=>{if(d>.006){seen++;assert.ok(g.attributes.normal.getZ(i)>.85,id+' lit from behind '+i);assert.ok(g.morphAttributes.normal.every(m=>Math.abs(m.getX(i))+Math.abs(m.getY(i))+Math.abs(m.getZ(i))<1e-6))}});assert.ok(seen>40,id+' '+seen)}
  a.dispose()}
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
test('brows that go down show two folds between them: only on the head, none in a calm or sad face, deeper up to 130 %, also with fine skin',async()=>{
 const {mouthLight,folding}=await import('../src/mouth-light.js'),{skinLight}=await import('../src/skin-light.js'),{FEELINGS}=await import('../src/feelings.js'),{MeshStandardMaterial}=await import('three'),frown={value:0};
 const text=(name,fine)=>{const material=new MeshStandardMaterial(),shader={uniforms:{},vertexShader:'',fragmentShader:'#include <lights_physical_pars_fragment>\n#include <map_fragment>\n#include <roughnessmap_fragment>\n#include <normal_fragment_maps>\nEND'};mouthLight(material,name,frown);if(fine)skinLight().on(material);material.onBeforeCompile(shader);return [shader.fragmentShader,shader.uniforms.skinFrown]};
 for(const fine of [false,true]){const [head,at]=text('mouth',fine),own=head.indexOf('if(skinFrown>.001)');assert.equal(at,frown,'one number for each person');assert.equal(head.split('uniform float skinFrown;').length,2);
  // After the relief of the skin has its say, or that would undo them.
  assert.ok(own>head.indexOf(fine?'mapN.xy *= normalScale':'#include <normal_fragment_maps>')&&own<head.indexOf('END'));assert.equal(head.includes('skinFine.xy'),fine);assert.ok(!text('teeth',fine)[0].includes('skinFrown'))}
 const {anger,sad,disgust}=FEELINGS,deep=(f,k=1)=>folding(k*(f.browDownLeft+f.browDownRight)/2);assert.equal(deep(sad,1.3),0);assert.equal(folding(0),0);assert.ok(deep(disgust)<.25);assert.ok(deep(anger)>.95&&deep(anger)<=1);assert.ok(deep(anger,1.3)>1.2*deep(anger)&&deep(anger,1.3)<=1.3);
 // Above the root of the nose, 5.5 mm to both sides of the middle.
 const [x,y]=text('mouth')[0].match(/skinQ=\(vMapUv-vec2\(([\d.]+),([\d.]+)\)\)/).slice(1).map(Number);assert.ok(Math.abs(1688/2048-x)*2048-5<.05&&Math.abs(1068.4/2048-y)*2048-10<.05,[x,y]+'');
 // Everybody frowns alone, and the folds go away with the feeling and with the natural face.
 const [a,b]=await Promise.all(['m01','m01-lite'].map(async c=>{const o=await dressed(c+'.glb',{});await o.natural.complete(['face']);return o})),seen=o=>{const shader={uniforms:{},fragmentShader:'#include <normal_fragment_maps>'};o.materialOf(o.model.getObjectByName('mesh_head')).onBeforeCompile(shader);return shader.uniforms.skinFrown.value},feel=(o,name)=>pose(o,'Studio',{},{feeling:name&&{name,size:1,at:0}});
 for(const o of [a,b])feel(o,null);feel(a,'anger');assert.ok(seen(a)>.95&&seen(b)===0);feel(b,'anger');feel(a,'sad');assert.ok(seen(b)>.95&&seen(a)===0);feel(b,null);assert.equal(seen(b),0);a.dispose();b.dispose();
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
