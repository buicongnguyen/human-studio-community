/* Human Studio Community · © 2026 Bui Cong Nguyen · SolluxLabs.com
 * SPDX-License-Identifier: MPL-2.0 */
// Offline only. One long set (sweater, trousers, sneakers) for each character. The costumes are painted on it.
//   node tools/costume/bake.mjs <human-studio folder> [id]
import {registerHooks} from 'node:module';
import {readFileSync,writeFileSync} from 'node:fs';
import {gunzipSync,gzipSync} from 'node:zlib';
import {resolve} from 'node:path';
import {pathToFileURL} from 'node:url';
import {catalog} from '../../src/catalog.js';
const [root,only]=process.argv.slice(2);
const HS=pathToFileURL(resolve(root)+'/').href;
registerHooks({resolve(id,ctx,next){return id==='three'?{shortCircuit:true,url:HS+'node_modules/three/build/three.module.js'}:next(id,ctx)}});
const {openStudio,buildCharacter}=await import(HS+'tools/character/studio.mjs');
const {layout}=await import(HS+'src/human/profiles.js');
const studio=await openStudio(),web=new URL('../../web/',import.meta.url);
const {joints,joint}=layout('enhanced',studio.library.rig);
const bytes=a=>Buffer.from(a.buffer,a.byteOffset,a.byteLength);
for(const {id} of catalog)if(!only||only===id)for(const suffix of ['','-lite']){
 const key=id+suffix,raw=readFileSync(new URL(key+'.glb',web));
 const g=JSON.parse(raw.subarray(20,20+raw.readUInt32LE(12)));
 const d=g.asset.extras.humanStudio.definition;
 const pack=gunzipSync(readFileSync(new URL(key+'.body',web)));
 const {controls}=JSON.parse(pack.subarray(0,pack.indexOf(10)));
 if(joints.some((j,i)=>j.name!==g.nodes[g.skins[0].joints[i]].name))throw Error('Rig order');
 const data=[],meta={version:1,key,controls,parts:[]};
 const c=await buildCharacter(studio,{...d,outfit:{...d.outfit,outfit:null,layer:null,hat:null,top:'sweater-print',bottom:'jeans-straight',shoes:'sneakers-white'}});
 const parts=['body','sweater-print','jeans-straight','sneakers-white'].map(id=>c.parts.find(p=>p.id===id)),head=c.parts.find(p=>p.id==='head');
 // Keep only the skin that shows: the hands, and the neck down to the collar.
 const used=[...new Set(parts[0].index)].sort((a,b)=>a-b),slot=new Map(used.map((v,i)=>[v,i])),whole=parts[0];
 const pick=(a,n)=>a.constructor.from(used.flatMap(v=>Array.from(a.subarray(n*v,n*v+n))));
 parts[0]={id:'body',index:Uint16Array.from(whole.index,v=>slot.get(v)),positions:pick(whole.positions,3),normals:pick(whole.normals,3),uv:pick(whole.uv,2),skinIndex:pick(whole.skinIndex,4),skinWeight:pick(whole.skinWeight,4),owner:used.map(v=>whole.owner[v])};
 meta.seam=[];
 parts[0].owner.forEach((v,i)=>{const j=head.owner.indexOf(v);if(j!==-1)meta.seam.push([i,j])});
 if(meta.seam.length<20)throw Error('Missing neck');
 const pos=()=>[pick(whole.positions,3),...parts.slice(1).map(p=>p.positions.slice())];
 const base=pos();
 for(const [i,p] of parts.entries()){
   meta.parts.push([p.id,p.positions.length/3,p.index.length]);
   data.push(bytes(p.index),bytes(base[i]),bytes(p.normals),bytes(Float32Array.from(p.uv,(v,j)=>j%2?1-v:v)),
     bytes(Uint8Array.from(p.skinIndex,(b,j)=>p.skinWeight[j]?joint[b]:0)),bytes(p.skinWeight));
 }
 for(const name of controls)for(const sign of [-1,1]){
   const value=(d.body[name]||0)+sign*({weight:.23,muscle:.28,proportions:.2,pectoral:.3,cupsize:.26,firmness:.3}[name]||.52);
   c.apply({...c.definition,body:{...d.body,[name]:value}});
   pos().forEach((p,i)=>data.push(bytes(Int16Array.from(p,(v,j)=>{
     const q=Math.round((v-base[i][j])*20000);
     if(!Number.isFinite(q)||Math.abs(q)>32000)throw Error('Invalid displacement');
     return q;
   }))));
 }
 const file=gzipSync(Buffer.concat([Buffer.from(JSON.stringify(meta)+'\n'),...data]),{level:6});
 writeFileSync(new URL(key+'.costume',web),file);
 console.log(key,meta.parts,file.length);
}
