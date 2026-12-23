/* Human Studio Community · © 2026 Bui Cong Nguyen · SolluxLabs.com
 * SPDX-License-Identifier: MPL-2.0 */
// Offline only. Bake two sets of visible triangles from the same base character.
import {registerHooks} from 'node:module';
import {readFileSync,writeFileSync} from 'node:fs';
import {gunzipSync,gzipSync} from 'node:zlib';
import {resolve} from 'node:path';
import {pathToFileURL} from 'node:url';
import {catalog} from '../../src/catalog.js';
const [root,only]=process.argv.slice(2);
const HS=pathToFileURL(resolve(root)+'/').href;
registerHooks({resolve(id,ctx,next){return id==='three'?{shortCircuit:true,url:HS+'tools/human/inspector/node_modules/three/build/three.module.js'}:next(id,ctx)}});
const {openStudio,buildCharacter}=await import(HS+'tools/character/studio.mjs');
const {layout}=await import(HS+'src/human/profiles.js');
const studio=await openStudio(),web=new URL('../../web/',import.meta.url);
const {joints,joint}=layout('enhanced',studio.library.rig);
const bytes=a=>Buffer.from(a.buffer,a.byteOffset,a.byteLength);
for(const {id,family} of catalog)if(family==='female'&&(!only||only===id))for(const suffix of ['','-lite']){
 const key=id+suffix,raw=readFileSync(new URL(key+'.glb',web));
 const g=JSON.parse(raw.subarray(20,20+raw.readUInt32LE(12)));
 const d=g.asset.extras.humanStudio.definition;
 const pack=gunzipSync(readFileSync(new URL(key+'.body',web)));
 const {controls}=JSON.parse(pack.subarray(0,pack.indexOf(10)));
 if(joints.some((j,i)=>j.name!==g.nodes[g.skins[0].joints[i]].name))throw Error('Rig order');
 const data=[],meta={version:1,key,controls,parts:[]};
 const variant=shoes=>({...d,outfit:{...d.outfit,top:null,bottom:'shorts-denim',shoes}});
 async function build(shoes){
   const def=variant(shoes),c=await buildCharacter(studio,def);
   // The stock shorts hide points all the way down to their cut line.
   // Keep a band inside each leg even when the mobile mesh skips a ring.
   const bottom=c.parts.find(p=>p.id==='shorts-denim');
   const hem=Math.min(...bottom.positions.filter((v,i)=>i%3===1));
   const items=c.items.map(item=>item.id!=='shorts-denim'?item:
     Object.assign(Object.create(item),{hides:item.hides.filter(v=>c.vertices[3*v+1]>hem+.106)}));
   c.build(def,items);c.deform(def);
   return c;
 }
 const dressed=await build('sneakers-white');
 const bare=await build(null);
 const panel=(c,name)=>c.parts.find(p=>p.id===name);
 const body=panel(bare,'body'),sock=panel(dressed,'body');
 const head=panel(dressed,'head');
 meta.seam=[];
 body.owner.forEach((v,i)=>{
   const j=head.owner.indexOf(v);
   if(j!==-1)meta.seam.push([i,j]);
 });
 if(meta.seam.length<20)throw Error('Missing neck');
 // Match on original render indices including UV splits. Hidden feet are not drawn with shoes.
 const map=new Map(Array.from(body.render,(v,i)=>[v,i]));
 const covered=Uint16Array.from(sock.index,v=>{
   const k=map.get(sock.render[v]);if(k==null)throw Error('Unmatched calf');return k;
 });
 meta.covered=covered.length;
 data.push(bytes(covered));
 const parts=[body,panel(dressed,'base-top'),panel(dressed,'shorts-denim'),panel(dressed,'sneakers-white')];
 const pos=()=>{
   const p=body.positions.slice(),drop=panel(dressed,'head').positions[1]-panel(bare,'head').positions[1];
   // Keep the neck seam at its original height and extend the sole to the floor.
   for(let j=1;j<p.length;j+=3)p[j]+=drop*Math.min(1,Math.max(0,p[j]/.12));
   return [p,...parts.slice(1).map(a=>a.positions.slice())];
 };
 const base=pos();
 for(const [i,p] of parts.entries()){
   meta.parts.push([p.id,p.positions.length/3,p.index.length]);
   data.push(bytes(p.index),bytes(base[i]),bytes(p.normals),bytes(Float32Array.from(p.uv,(v,j)=>j%2?1-v:v)),
     bytes(Uint8Array.from(p.skinIndex,(b,j)=>p.skinWeight[j]?joint[b]:0)),bytes(p.skinWeight));
 }
 for(const name of controls)for(const sign of [-1,1]){
   const value=(d.body[name]||0)+sign*({weight:.23,muscle:.28,proportions:.2,cupsize:.26,firmness:.3}[name]||.52);
   for(const c of [bare,dressed])c.apply({...c.definition,body:{...d.body,[name]:value}});
   pos().forEach((p,i)=>data.push(bytes(Int16Array.from(p,(v,j)=>{
     const q=Math.round((v-base[i][j])*20000);
     if(!Number.isFinite(q)||Math.abs(q)>32000)throw Error('Invalid displacement');
     return q;
   }))));
 }
 const file=gzipSync(Buffer.concat([Buffer.from(JSON.stringify(meta)+'\n'),...data]),{level:6});
 writeFileSync(new URL(key+'.sport',web),file);
 console.log(key,meta.parts,file.length);
}
