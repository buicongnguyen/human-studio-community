/* Human Studio Community · Original code © 2026 Bui Cong Nguyen · SolluxLabs.com
 * SPDX-License-Identifier: MPL-2.0
 * This Source Code Form is subject to the terms of the Mozilla Public
 * License, v. 2.0. If a copy of the MPL was not distributed with this
 * file, You can obtain one at https://mozilla.org/MPL/2.0/. */
import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {gunzipSync,gzipSync} from 'node:zlib';
import {changes} from '../src/change.js';
import {entries} from '../src/languages.js';
import {page,dressed,pose} from './actor.mjs';

const source=readFileSync(new URL('../src/app.js',import.meta.url),'utf8');
test('only the newest change ends the wait, and every step refreshes the controls',()=>{
 let shown=[];const change=changes(()=>shown.push(change.now&&{...change.now}));
 assert.equal(change.now,null);
 const a=change.begin({kind:'look',mode:'android'});
 assert.deepEqual(change.now,{kind:'look',mode:'android',id:a});
 const b=change.begin({kind:'cast',which:7});
 assert.equal(change.latest(a),false);assert.equal(change.latest(b),true);
 // The slow first answer comes back after the second request. It must not unlock anything.
 shown=[];assert.equal(change.end(a),false);
 assert.deepEqual([change.now.which,shown.length],[7,0]);
 assert.equal(change.end(b),true);assert.deepEqual([change.now,shown],[null,[null]]);
 assert.equal(change.end(b),false,'an ended change cannot end twice');
 assert.equal(change.latest(b),true,'the last request stays the newest one');
});
test('saving, exporting and the Explore link all look at the change that is on its way',()=>{
 const body=(start,end)=>source.slice(source.indexOf(start),source.indexOf(end,source.indexOf(start)));
 for(const [name,end] of [["$('saveProject').onclick=async()=>{",'};'],['async function saveRig(','const id=which']])
  assert.match(body(name,end),/^[^\n]+\n if\(change\.now\)return message\(WAIT\);/,name);
 const tools=body('function syncTools()','\n}');
 assert.match(tools,/\$\('saveProject'\)\.disabled=[^;]*!!change\.now;/);
 assert.match(tools,/\['glb','animated','fightPack','vrm'\]\)\$\(id\)\.disabled=[^;]*!!change\.now;/);
 assert.match(body('function exploreLink()','\n}'),/removeAttribute\('href'\)/);
 for(const text of ['Wait until the character is ready.','Stopped. The body stays as it was.'])assert.equal(entries.get(text)?.length,8,text);
});
test('leaving a body frees what it was made with, whatever inspection style is on',async()=>{
 for(const mode of ['Studio','Clay','Wire'])for(const [src,bodyMode] of [['c06.glb','android'],['m01-lite.glb','android'],['m01.glb','white-clay'],['c06-lite.glb','white-clay']]){
  const before=page.images,actor=await dressed(src,{bodyMode}),count=new Map(),name=mode+' '+src+' '+bodyMode;
  const watch=item=>{if(count.has(item))return;count.set(item,0);item.addEventListener('dispose',()=>count.set(item,count.get(item)+1))};
  const added=actor.clay?[actor.clay.mesh,actor.clay.neck]:[...actor.android.meshes,actor.android.neck];
  actor.model.traverse(o=>{if(o.isMesh){watch(o.geometry);watch(o.material);for(const v of Object.values(o.material))if(v?.isTexture)watch(v)}});
  const own=added.map(o=>o.material);
  // Back and forth, as a person would, ending on the style under test.
  for(const style of ['Clay','Studio','Wire','Clay',mode])pose(actor,style);
  if(mode!=='Studio')assert.ok(added.every((o,i)=>o.material!==own[i]),name);
  assert.ok(page.images>before,name);
  actor.dispose();
  assert.deepEqual([...count].filter(([,n])=>n!==1).map(([o,n])=>(o.name||o.type)+' '+n),[],name+': everything exactly once');
  assert.equal(page.images,before,name+': images are closed');
 }
});
// The top ring of the boot follows the chest and the neck in halves, a mix that the reader itself allows.
function loosen(data){
 const end=data.indexOf(10),meta=JSON.parse(data.subarray(0,end)),{ranges:[[material,start]],rings:[rings,seg]}=meta.parts.find(p=>p.name==='NeckBoot');
 let at=end+1;for(let m=0;m<material;m++)at+=meta.counts[m][0]*15+meta.counts[m][1]*2;
 const [points,corners]=meta.counts[material],joint=at+points*6+corners*2,weight=joint+points*4,[a,b,c]=['Spine2','Neck','Head'].map(n=>meta.joints.indexOf(n));
 for(let i=start+(rings-1)*seg;i<start+rings*seg;i++){data.set([b,c,a,0],joint+i*4);data.set([150,88,17,0],weight+i*4)}
 return data;
}
test('a body that fails leaves nothing behind and does not touch the one on screen',async()=>{
 const shown=await dressed('c06.glb',{}),images=page.images;pose(shown);
 const still=shown.model.getObjectByName('mesh_body').geometry.attributes.position.array.slice();
 for(const [why,edit] of [['missing',()=>new Response(null,{status:503})],['cut off',data=>new Response(data.subarray(0,9000))],['empty',()=>new Response(new Uint8Array())],
  // Readable and complete, but its throat does not fit this neck. It fails late, with the person already built.
  ['wrong neck',data=>new Response(gzipSync(loosen(gunzipSync(data))))]]){
  page.change.set('c06.android',edit);
  await assert.rejects(dressed('c06.glb',{bodyMode:'android'}),undefined,why);
  assert.equal(page.images,images,why);
 }
 page.change.clear();
 pose(shown);assert.deepEqual(shown.model.getObjectByName('mesh_body').geometry.attributes.position.array,still);
 const retry=await dressed('c06.glb',{bodyMode:'android'});
 assert.equal(retry.android.shell.parts.length,143);
 retry.dispose();shown.dispose();
 assert.equal(page.images,0);
});
test('Human never asks for another body',async()=>{
 page.requests.length=0;
 (await dressed('c06.glb',{})).dispose();(await dressed('m01.glb',{outfit:'sport'})).dispose();
 assert.deepEqual(page.requests.filter(n=>/\.(android|clay)$/.test(n)),[]);
});
