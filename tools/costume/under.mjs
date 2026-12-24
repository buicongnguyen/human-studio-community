/* Human Studio Community · © 2026 Bui Cong Nguyen · SolluxLabs.com
 * SPDX-License-Identifier: MPL-2.0 */
// Offline only. The faces of the MakeHuman base mesh that the figure files leave out because clothes always cover them.
// The mesh is the same for every character, so one small file is enough: web/under.skin
//   node tools/costume/under.mjs <human-studio folder>
import {registerHooks} from 'node:module';
import {readFileSync,writeFileSync} from 'node:fs';
import {gunzipSync,gzipSync} from 'node:zlib';
import {resolve} from 'node:path';
import {pathToFileURL} from 'node:url';
import {catalog} from '../../src/catalog.js';
const HS=pathToFileURL(resolve(process.argv[2])+'/').href;
registerHooks({resolve(id,ctx,next){return id==='three'?{shortCircuit:true,url:HS+'node_modules/three/build/three.module.js'}:next(id,ctx)}});
const {openStudio}=await import(HS+'tools/character/studio.mjs');
const {layout}=await import(HS+'src/human/profiles.js');
const studio=await openStudio(),web=new URL('../../web/',import.meta.url),{library}=studio,{joint}=layout('enhanced',library.rig);
const {bodyIndex,bodyVertex,bodyUv}=library.core.arrays,split=library.core.meta.headTriangles*3,skin=library.skin('enhanced');
const bytes=a=>Buffer.from(a.buffer,a.byteOffset,a.byteLength);
// The faces of the skin in a figure file, named by points of the base mesh.
function known(id,level){
 const raw=gunzipSync(readFileSync(new URL(id+'.figure',web))),end=raw.indexOf(10),meta=JSON.parse(raw.subarray(0,end)),out=new Set();
 let at=end+1+6*meta.vertices;
 meta.skins.forEach((s,k)=>{
  const short=(from,n)=>Uint16Array.from({length:n},(_,i)=>raw.readUInt16LE(from+2*i)),index=short(at,s.indices),owner=short(at+2*s.indices,s.vertices);
  at+=2*s.indices+2*s.vertices+8*s.vertices+4*s.vertices+8*s.vertices;
  if(k===level)for(let t=0;t<index.length;t+=3)out.add([0,1,2].map(j=>owner[index[t+j]]).sort((a,b)=>a-b).join());
 });
 return out;
}
const meta={version:1,skins:[]},data=[];
[bodyIndex.subarray(split),library.lod['mobile:body']].forEach((whole,level)=>{
 let first;
 for(const {id} of catalog){
  const have=known(id,level),left=[];
  for(let t=0;t<whole.length;t+=3){const v=[whole[t],whole[t+1],whole[t+2]];if(!have.has(v.map(i=>bodyVertex[i]).sort((a,b)=>a-b).join()))left.push(...v)}
  if(have.size+left.length/3!==whole.length/3)throw Error(id+': other faces '+[have.size,left.length/3,whole.length/3]);
  if(first&&first.join()!==left.join())throw Error(id+': another cut');
  first=left;
 }
 const list=[...new Set(first)],slot=new Map(list.map((v,i)=>[v,i])),own=list.map(v=>bodyVertex[v]),four=f=>own.flatMap(v=>[0,1,2,3].map(k=>f(4*v+k)));
 meta.skins.push({vertices:list.length,indices:first.length});
 data.push(bytes(Uint16Array.from(first,v=>slot.get(v))),bytes(Uint16Array.from(own)),bytes(Float32Array.from(list.flatMap(v=>[bodyUv[2*v],1-bodyUv[2*v+1]]))),bytes(Uint8Array.from(four(i=>skin.weight[i]?joint[skin.index[i]]:0))),bytes(Uint16Array.from(four(i=>skin.weight[i]))));
});
const file=gzipSync(Buffer.concat([Buffer.from(JSON.stringify(meta)+'\n'),...data]),{level:9});
writeFileSync(new URL('under.skin',web),file);
console.log(meta.skins.map(s=>[s.vertices,s.indices/3]).join(' | '),file.length);
