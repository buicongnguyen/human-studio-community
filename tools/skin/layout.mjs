/* Human Studio Community · © 2026 Bui Cong Nguyen · SolluxLabs.com
 * SPDX-License-Identifier: MPL-2.0 */
// Joins the head, the drawn body and the body under the clothes of one grown-up to a whole skin: web/skin.layout.
// node tools/skin/layout.mjs
import {readFileSync,writeFileSync} from 'node:fs';
import {gunzipSync,gzipSync} from 'node:zlib';
import {pathToFileURL} from 'node:url';
import {readFigure} from '../../src/garments.js';
import {readUnder} from '../../src/lining.js';
import {writeLayout} from '../../src/skin-layout.js';
const web=name=>readFileSync(new URL('../../web/'+name,import.meta.url));
function head(file){
 const n=file.readUInt32LE(12),j=JSON.parse(file.subarray(20,20+n)),at=28+n,p=j.meshes.find(m=>m.name==='head').primitives[0];
 const read=i=>{
  const a=j.accessors[i],v=j.bufferViews[a.bufferView],Type={5123:Uint16Array,5125:Uint32Array,5126:Float32Array}[a.componentType],k={SCALAR:1,VEC2:2,VEC3:3}[a.type];
  if(!Type||v.byteStride)throw Error('Unknown kind of file');
  const from=at+(v.byteOffset||0)+(a.byteOffset||0);return new Type(Uint8Array.from(file.subarray(from,from+a.count*k*Type.BYTES_PER_ELEMENT)).buffer);
 };
 return {index:read(p.indices),position:read(p.attributes.POSITION),uv:read(p.attributes.TEXCOORD_0)};
}
export function skinLayout(){
 const figure=gunzipSync(web('f01.figure')),{controls}=JSON.parse(figure.subarray(0,figure.indexOf(10))),face=head(web('f01.glb'));
 const {base,skins}=readFigure(new Uint8Array(figure),'f01',controls),under=readUnder(new Uint8Array(gunzipSync(web('under.skin'))))[0];
 const index=[],owner=[],uv=[],add=part=>{const k=owner.length;for(const o of part.owner)owner.push(o);for(const v of part.uv)uv.push(v);for(const i of part.index)index.push(i+k)};
 // The head does not say which points of the body it has. They lie on the same places.
 const count=base.length/3,near=i=>{let best=0,far=Infinity;for(let v=0;v<count;v++){const d=(base[3*v]-face.position[3*i])**2+(base[3*v+1]-face.position[3*i+1])**2+(base[3*v+2]-face.position[3*i+2])**2;if(d<far){far=d;best=v}}return best};
 add({...face,owner:Array.from({length:face.uv.length/2},(_,i)=>near(i))});add(skins[0]);add(under);
 return {index,owner,uv};
}
if(import.meta.url===pathToFileURL(process.argv[1]).href){
 const file=gzipSync(writeLayout(skinLayout()),{level:9});writeFileSync(new URL('../../web/skin.layout',import.meta.url),file);console.log('web/skin.layout',file.length);
}
