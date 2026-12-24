/* Human Studio Community · © 2026 Bui Cong Nguyen · SolluxLabs.com
 * SPDX-License-Identifier: MPL-2.0 */
import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {gunzipSync,gzipSync} from 'node:zlib';
import './canvas.mjs';
import {dressed,page} from './actor.mjs';
import {readOutfit,readFigure,fitPoints,belowHat} from '../src/garments.js';
import {readList,libraryId,fetchOutfit,LIBRARY} from '../src/library.js';
import {readStyle} from '../src/project.js';
import {outfits,assets} from '../src/catalog.js';
import {costumes,costumesFor,grown} from '../src/costumes.js';
import {entries} from '../src/languages.js';

const raw=id=>new Uint8Array(gunzipSync(readFileSync(new URL('../web/outfits/'+id+'.outfit',import.meta.url))));
const recipe=JSON.parse(readFileSync(new URL('../tools/costume/outfits.json',import.meta.url)));
const mesh=(a,part)=>a.model.children.find(o=>o.name.startsWith('mesh_'+part));
// The first line of a file, changed.
const edited=(data,change)=>{const end=data.indexOf(10),meta=JSON.parse(new TextDecoder().decode(data.subarray(0,end)));change(meta);return Uint8Array.from([...Buffer.from(JSON.stringify(meta)),...data.subarray(end)])};

test('every costume has a file with credits that the page names too',()=>{
 assert.deepEqual([...outfits].sort(),[...Object.keys(costumes),...grown].sort());
 const page=readFileSync(new URL('../OUTFIT_CREDITS.md',import.meta.url),'utf8');
 for(const id of outfits){
  const {meta,parts,hidden}=readOutfit(raw(id),id);assert.ok(assets.includes('outfits/'+id+'.outfit'));
  assert.ok(hidden.length>1000,id+' leaves out the covered skin');
  for(const p of parts)assert.ok(meta.credits.some(c=>c.name===p.name),p.name);
  for(const c of meta.credits){assert.match(c.license,/^CC(0|-BY)$/);assert.ok(page.includes(`| ${c.name} | ${c.author} | [${c.license}]`),c.name)}
 }
 for(const s of Object.values(recipe.sources))assert.match(s.license,/^CC(0|-BY)$/);
});
test('a broken or foreign outfit file is refused',()=>{
 const good=raw('hero');readOutfit(good,'hero');
 assert.throws(()=>readOutfit(good,'santa'));
 assert.throws(()=>readOutfit(good.subarray(0,good.length-1),'hero'));
 assert.throws(()=>readOutfit(Uint8Array.from([...good,0]),'hero'));
 assert.throws(()=>readOutfit(new Uint8Array(0),'hero'));
 for(const change of [m=>m.version=2,m=>m.parts=[],m=>m.parts[0].indices=-3,m=>m.parts[0].vertices=1e9,m=>m.parts[0].name='<b>',m=>m.parts[0].slot='head',m=>m.parts[0].scale=[[0,99999,1],[0,1,1],[0,1,1]],
  m=>m.parts[0].color='url(x)',m=>m.credits='x',m=>m.hidden=1.5,m=>m.parts[0].map+=1])assert.throws(()=>readOutfit(edited(good,change),'hero'),change.toString());
 // A point that does not exist on the base mesh.
 const {meta}=readOutfit(good,'hero'),bad=good.slice(),at=good.indexOf(10)+1+2*(meta.hidden+meta.pressed);bad[at]=bad[at+1]=255;
 assert.throws(()=>readOutfit(bad,'hero'));
});
test('a garment is fitted to three points of the body, and its offset grows with it',()=>{
 const base=new Float32Array([0,0,0, 2,0,0, 0,2,0]),g={on:[0,1,2],share:[.5,.25,.25],offset:[.1,.1,.1],scale:[[0,1,1],[0,2,2],[0,0,0]]};
 const out=[...fitPoints({...g,on:Uint16Array.from(g.on)},base)];
 for(const [i,v] of [.5+.2,.5+.1,.1].entries())assert.ok(Math.abs(out[i]-v)<1e-6);
});
test('a hat hides the hair in it and leaves the hair below it',()=>{
 const hat=[];for(let i=0;i<24;i++){const a=i/12*Math.PI;hat.push(Math.sin(a),1,Math.cos(a),.5*Math.sin(a),2,.5*Math.cos(a))}
 assert.deepEqual([...belowHat(hat,[0,1.5,.9, 0,.5,.9, .8,.2,0])],[0,1,1]);
});
test('a figure is the body that the character already has',async()=>{
 for(const id of ['c06','m03']){
  const data=new Uint8Array(gunzipSync(readFileSync(new URL('../web/'+id+'.figure',import.meta.url)))),{controls}=JSON.parse(new TextDecoder().decode(data.subarray(0,data.indexOf(10))));
  const {base,skins}=readFigure(data,id,controls),a=await dressed(id+'.glb',{outfit:'chef'}),head=mesh(a,'head').geometry.attributes.position;
  const far=skins[0].seam.map(([i,j])=>Math.hypot(...[0,1,2].map(k=>base[3*skins[0].owner[i]+k]-head.getComponent(j,k)))).sort((x,y)=>x-y);
  // A few points of the old edge were joined with their neighbours.
  assert.ok(far[far.length>>1]<2e-4&&far.at(-1)<.01,id+' neck '+far.at(-1));
  a.dispose();assert.throws(()=>readFigure(data,'c08',controls));
 }
});
test('covered skin is not drawn, and hands always are',async()=>{
 const a=await dressed('c08-lite.glb',{outfit:'santa',coat:true}),body=mesh(a,'body').geometry,shown=new Set(body.index.array),p=body.attributes.position;
 a.model.updateMatrixWorld(true);
 let far=0,widest=0;for(let i=0;i<p.count;i++){const x=Math.abs(p.getX(i));widest=Math.max(widest,x);if(shown.has(i))far=Math.max(far,x)}
 assert.ok(shown.size<p.count*.7,shown.size+' of '+p.count);assert.ok(far>widest-.005);a.dispose();
});
test('saved looks know the library and the colours of a costume, and nothing else',()=>{
 assert.equal(libraryId('library:navy-suit'),'navy-suit');
 for(const bad of ['library:','library:../x','library:A','library:a/b','library:'+'a'.repeat(50),null,7,'hero'])assert.equal(libraryId(bad),null);
 assert.deepEqual(readStyle({outfit:'library:viking'},'m02'),{outfit:'library:viking'});
 assert.throws(()=>readStyle({outfit:'library:../../x'},'m02'));
 const {colors}=costumesFor('female').bunny;
 for(const variant of Object.keys(colors))assert.deepEqual(readStyle({outfit:'bunny',variant},'c06'),{outfit:'bunny',variant});
 assert.throws(()=>readStyle({outfit:'bunny',variant:'constructor'},'c06'));assert.throws(()=>readStyle({outfit:'hero',variant:'pink'},'c06'));
 for(const c of Object.values(colors))assert.ok(entries.has(c.label),c.label);
});
test('the Bunny changes its colour',async()=>{
 const colour=async variant=>{const a=await dressed('c06-lite.glb',{outfit:'bunny',...variant&&{variant}}),v=mesh(a,'costume-tie').material.color.getHexString();a.dispose();return v};
 const black=await colour(),pink=await colour('pink');assert.notEqual(black,pink);assert.equal(await colour('ears'),pink);assert.equal(page.images,0);
});
test('the list of the library takes only sound rows, and its labels are translated',()=>{
 const row={id:'a-b',label:'A',family:'both',bytes:9,hash:'0123456789abcdef'};
 assert.throws(()=>readList(null));assert.throws(()=>readList({format:'x',outfits:[]}));
 const bad=[{id:'../a'},{family:'child'},{label:7},{bytes:9e9},{hash:'<x>'}].map(o=>({...row,...o}));
 assert.deepEqual(readList({format:'hs-outfits/1',outfits:[row,null,...bad]}).map(o=>o.id),['a-b']);
 for(const o of Object.values(recipe.outfits))assert.ok(entries.has(o.label),o.label+' has translations');
});
test('a library outfit is worn from its file, by the right people only, and a wrong file is refused',async()=>{
 // The hero stands in for a library file here.
 const body=edited(raw('hero'),m=>{m.id='stand-in';m.family='male'}),load=globalThis.fetch,asked=[];
 globalThis.fetch=async from=>{const url=typeof from==='string'?from:from.url;if(!url.startsWith(LIBRARY))return load(from);asked.push(url);return url.includes('stand-in')?new Response(gzipSync(body)):url.includes('broken')?new Response('no'):new Response('',{status:404})};
 try{
  const a=await dressed('m01-lite.glb',{outfit:'library:stand-in'});assert.equal(a.wearing.id,'stand-in');assert.ok(mesh(a,'wear-culturalibre_hero_suit_1'));a.dispose();
  await assert.rejects(dressed('c06-lite.glb',{outfit:'library:stand-in'}));
  await assert.rejects(fetchOutfit('broken','male'));await assert.rejects(fetchOutfit('missing','male'));
  assert.equal(asked[0],LIBRARY+'stand-in.outfit');assert.equal(page.images,0);
 }finally{globalThis.fetch=load}
});
