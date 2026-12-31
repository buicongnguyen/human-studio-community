/* Human Studio Community · © 2026 Bui Cong Nguyen · SolluxLabs.com
 * SPDX-License-Identifier: MPL-2.0 */
// No shoe carries the marks of a real maker. tools/shoes/plain.py takes them off the pictures, and its table knows the old
// and the plain ones by their checksums. After making characters, children or outfits anew, run that tool again.
import test from 'node:test';
import assert from 'node:assert/strict';
import {createHash} from 'node:crypto';
import {readFileSync,readdirSync} from 'node:fs';
import {gunzipSync} from 'node:zlib';
const at=path=>new URL('../'+path,import.meta.url),sum=b=>createHash('sha256').update(b).digest('hex');
const table=JSON.parse(readFileSync(at('tools/shoes/plain.json'),'utf8'));
const old=new Set(Object.keys(table.pictures)),plain=new Set(Object.values(table.pictures).map(p=>p.plain)),fine=new Set(Object.keys(table.fine));
const list=(folder,end)=>readdirSync(at('web/'+folder)).filter(f=>f.endsWith(end)).map(f=>folder+f);
const files=[...list('','.glb'),...list('kids/','.glb')],outfits=list('outfits/','.outfit');

/** Every picture of a file, with the names of the materials that show it. */
function pictures(file){
 const b=readFileSync(at('web/'+file)),out=[];
 if(file.endsWith('.outfit')){
  const raw=gunzipSync(b),{parts}=JSON.parse(raw.subarray(0,raw.indexOf(10)));
  let end=raw.length;
  for(const p of parts.toReversed())for(const key of ['normal','map'])if(p[key]){out.push({name:key==='map'?p.name:'',body:raw.subarray(end-p[key],end)});end-=p[key]}
  return out;
 }
 const size=b.readUInt32LE(12),doc=JSON.parse(b.toString('utf8',20,20+size)),start=28+size;
 assert.equal(b.readUInt32LE(8),b.length,file);assert.equal(start+doc.buffers[0].byteLength,b.length,file);assert.equal(b.readUInt32LE(20+size),b.length-start,file);
 let last=0;
 for(const v of doc.bufferViews){assert.ok(v.byteOffset%4===0&&v.byteOffset>=last,file);last=v.byteOffset+v.byteLength}
 assert.ok(last<=doc.buffers[0].byteLength,file);
 doc.images.forEach((image,i)=>{
  const v=doc.bufferViews[image.bufferView],names=doc.materials.filter(m=>[m.pbrMetallicRoughness?.baseColorTexture].some(t=>t&&doc.textures[t.index].source===i)).map(m=>m.name);
  out.push({name:names.join(),body:b.subarray(start+v.byteOffset,start+v.byteOffset+v.byteLength)});
 });
 return out;
}
const worn=/sneaker|\bshoes\b|^system_shoes/i;

test('no file holds an old picture of the shoes, and every shoe is one that somebody has looked at',()=>{
 assert.equal(files.length,31);assert.ok(outfits.length>16);let shoes=0;
 for(const file of [...files,...outfits])for(const {name,body} of pictures(file)){
  const s=sum(body);assert.ok(!old.has(s),file+' holds a picture with the marks of a real maker');
  if(worn.test(name)){shoes++;assert.ok(plain.has(s)||fine.has(s),file+': new picture of '+name)}
 }
 // Each character and child has one pair, and so has the outfit with the hood.
 assert.equal(shoes,files.length+1);
});
test('the plain pictures are pictures of the same size and kind',()=>{
 const seen=new Map();for(const file of [...files,...outfits])for(const {name,body} of pictures(file))if(worn.test(name))seen.set(sum(body),[file,body]);
 for(const [s,[file,b]] of seen){
  if(b.toString('latin1',0,4)==='RIFF'){assert.equal(b.toString('latin1',8,15),'WEBPVP8',file);assert.equal(b.readUInt32LE(4)+8,b.length,file);continue}
  assert.ok(b[0]===255&&b[1]===216&&b.at(-2)===255&&b.at(-1)===217,file);
  let i=2;while(b[i+1]!==0xc0&&b[i+1]!==0xc2)i+=2+b.readUInt16BE(i+2);
  const side=file.includes('-lite')?512:1024;assert.deepEqual([b.readUInt16BE(i+5),b.readUInt16BE(i+7)],[side,side],file+' '+s);
 }
});
test('no jeans carry the sewn arc of a real maker',()=>{
 const arcs=JSON.parse(readFileSync(at('tools/costume/pockets.json'),'utf8')),sewn=new Set(Object.keys(arcs)),bare=new Set(Object.values(arcs).map(p=>p.plain));let jeans=0;
 for(const file of outfits)for(const {body} of pictures(file)){const s=sum(body);assert.ok(!sewn.has(s),file+' holds jeans with the arc');if(bare.has(s))jeans++}
 // Color and relief of the hoodie and of the wolf.
 assert.equal(jeans,4);
});
test('the table is complete',()=>{
 for(const [s,p] of Object.entries(table.pictures)){assert.match(s,/^[0-9a-f]{64}$/);assert.match(p.plain,/^[0-9a-f]{64}$/);assert.ok(!old.has(p.plain));assert.ok(table.shoes[p.shoe].places.length>3)}
});
