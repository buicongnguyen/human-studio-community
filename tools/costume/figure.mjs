/* Human Studio Community · © 2026 Bui Cong Nguyen · SolluxLabs.com
 * SPDX-License-Identifier: MPL-2.0 */
// Offline only. The complete base mesh of each character with its body sliders. Real garments are fitted on it.
//   node tools/costume/figure.mjs <human-studio folder> [id]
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
const studio=await openStudio(),web=new URL('../../web/',import.meta.url),{joint}=layout('enhanced',studio.library.rig);
const bytes=a=>Buffer.from(a.buffer,a.byteOffset,a.byteLength),STEP=1e4;
// Whole tenths of a millimetre, each as the difference to the vertex before, low bytes first and then high bytes.
const pack=(now,base)=>{
 const n=now.length,out=Buffer.alloc(2*n),last=[0,0,0];
 for(let i=0;i<n;i++){const v=Math.round((now[i]-(base?base[i]:0))*STEP),k=i%3,d=v-last[k];last[k]=v;if(Math.abs(d)>32767)throw Error('Range');const u=d&65535,at=k*(n/3)+(i-k)/3;out[at]=u&255;out[n+at]=u>>8}
 return out;
};
for(const {id} of catalog)if(!only||only===id){
 const read=key=>{const raw=readFileSync(new URL(key+'.glb',web));return JSON.parse(raw.subarray(20,20+raw.readUInt32LE(12))).asset.extras.humanStudio.definition};
 const d=read(id),lite=read(id+'-lite'),{controls}=JSON.parse((b=>b.subarray(0,b.indexOf(10)))(gunzipSync(readFileSync(new URL(id+'.body',web)))));
 const c=await buildCharacter(studio,d),base=c.vertices.slice(),l=await buildCharacter(studio,lite);
 if(l.vertices.some((v,i)=>Math.abs(v-base[i])>1e-4))throw Error('Two bodies');
 const data=[pack(base)],meta={version:1,id,controls,vertices:base.length/3,skins:[]};
 // The bare arms, legs and neck. Under the base layer there is nothing, whatever is worn.
 for(const def of [d,lite]){
  const b=await buildCharacter(studio,{...def,outfit:{...def.outfit,outfit:null,layer:null,hat:null,top:null,bottom:null,shoes:null}}),p=b.parts.find(p=>p.id==='body'),head=b.parts.find(p=>p.id==='head'),seam=[];
  const at=new Map(Array.from(head.owner,(v,j)=>[v,j]));
  p.owner.forEach((v,i)=>{if(at.has(v))seam.push([i,at.get(v)])});
  meta.skins.push({vertices:p.owner.length,indices:p.index.length,seam});
  data.push(bytes(p.index),bytes(Uint16Array.from(p.owner)),bytes(Float32Array.from(p.uv,(v,j)=>j%2?1-v:v)),bytes(Uint8Array.from(p.skinIndex,(b,j)=>p.skinWeight[j]?joint[b]:0)),bytes(p.skinWeight));
 }
 for(const name of controls)for(const sign of [-1,1]){
  const value=(d.body[name]||0)+sign*({weight:.23,muscle:.28,proportions:.2,pectoral:.3,cupsize:.26,firmness:.3}[name]||.52);
  c.apply({...c.definition,body:{...d.body,[name]:value}});data.push(pack(c.vertices,base));
 }
 const file=gzipSync(Buffer.concat([Buffer.from(JSON.stringify(meta)+'\n'),...data]),{level:9});
 writeFileSync(new URL(id+'.figure',web),file);
 console.log(id,meta.vertices,meta.skins.map(s=>[s.vertices,s.indices/3,s.seam.length]).join(' | '),file.length);
}
