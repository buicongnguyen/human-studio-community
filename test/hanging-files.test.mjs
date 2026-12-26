/* Human Studio Community · © 2026 Bui Cong Nguyen · SolluxLabs.com
 * SPDX-License-Identifier: MPL-2.0 */
// What comes late on the screen is in a moving file, and only there.
import './canvas.mjs';
import test,{after} from 'node:test';
import assert from 'node:assert/strict';
import './actor.mjs';
const draw=document.createElement;document.createElement=(...all)=>Object.assign(draw(...all),{toBlob:done=>done(new Blob([new Uint8Array(8)],{type:'image/png'}))});
globalThis.HTMLCanvasElement??=class{static [Symbol.hasInstance](x){return x?.width>0}};
globalThis.FileReader??=class{readAsArrayBuffer(b){b.arrayBuffer().then(r=>{this.result=r;this.onloadend?.()})}readAsDataURL(b){b.arrayBuffer().then(r=>{this.result='data:'+b.type+';base64,'+Buffer.from(r).toString('base64');this.onloadend?.()})}};
const {setDetail}=await import('../src/detail.js');
const {exportRig,clipsOf}=await import('../src/export.js');
const {dressed}=await import('../src/wardrobe.js');
const {hello}=await import('../src/motion.js');
after(()=>setDetail('auto'));

const save=async(level,how)=>{setDetail(level);const file=Buffer.from(await (await exportRig({src:'m01.glb',profile:{},style:{outfit:'pirate'},move:'Walk',weapon:null,gaze:0,keys:hello,...how})).arrayBuffer()),n=file.readUInt32LE(12),g=JSON.parse(file.subarray(20,20+n)),names=g.nodes.map(o=>o.name||'');
 return {size:file.length,g,names,bin:file.subarray(28+n),many:kind=>names.filter(x=>x.startsWith(kind)).length}};

test('a moving file has the joints of the cloth and the soft body, with their movement',async()=>{
 const {g,names,bin,many}=await save('fine',{animated:true});assert.ok(many('Cloth_')>40);assert.ok(many('Soft_')>10);
 for(const s of g.skins)assert.equal(s.joints.length,g.accessors[s.inverseBindMatrices].count);
 const [clip]=g.animations;let moved=0;
 for(const {sampler,target} of clip.channels){const name=names[target.node];if(!/^(Cloth|Soft)_/.test(name))continue;assert.equal(target.path,'rotation',name);
  const {output}=clip.samplers[sampler],a=g.accessors[output],v=g.bufferViews[a.bufferView],at=(v.byteOffset||0)+(a.byteOffset||0),q=i=>[0,1,2,3].map(k=>bin.readFloatLE(at+16*i+4*k)),turn=(p,q)=>2*Math.acos(Math.min(1,Math.abs(p.reduce((s,x,k)=>s+x*q[k],0))));
  // It repeats, so the last picture is the first one.
  assert.ok(turn(q(0),q(a.count-1))<.02,name+' jumps at the end');if(turn(q(0),q(a.count>>1))>.005)moved++}
 assert.ok(moved>40,'only '+moved+' move');
});

test('a still file and a VRM file are the published ones: other programs would not move these joints',async()=>{
 for(const how of [{animated:false},{animated:false,vrm:true}]){
  const fine=await save('fine',how),light=await save('light',how);assert.equal(fine.many('Cloth_')+fine.many('Soft_'),0);assert.deepEqual(fine.names,light.names);assert.equal(fine.size,light.size);
 }
});

test('the page tells about how much larger a moving file gets',async()=>{
 const [fine,light]=[await save('fine',{animated:true}),await save('light',{animated:true})],real=fine.size-light.size;setDetail('fine');const a=await dressed('m01.glb',{outfit:'pirate'});await a.natural.complete();
 const clips=clipsOf('Walk'),told=a.natural.bytes({clips:clips.length,pictures:clips.reduce((n,c)=>n+c.frames+1,0)});a.dispose();assert.ok(told>.7*real&&told<1.4*real,told+' told, '+real+' in the file');
});
