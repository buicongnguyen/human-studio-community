/* Human Studio Community · Original code © 2026 Bui Cong Nguyen · SolluxLabs.com
 * SPDX-License-Identifier: MPL-2.0
 * This Source Code Form is subject to the terms of the Mozilla Public
 * License, v. 2.0. If a copy of the MPL was not distributed with this
 * file, You can obtain one at https://mozilla.org/MPL/2.0/. */
import {readFile,writeFile} from 'node:fs/promises';

// Build a genuine static demo: discard bones, skinning, shape keys and all
// unreferenced binary data. Fail if the source stops using identity transforms.
export async function buildSample(){
 const bytes=await readFile('web/f01-lite.glb');
 const end=20+bytes.readUInt32LE(12);
 const g=JSON.parse(bytes.toString('utf8',20,end));
 const nodes=g.nodes.filter(n=>n.mesh!=null);
 if(nodes.some(n=>n.translation||n.rotation||n.scale||n.matrix||!g.scenes[g.scene].nodes.includes(g.nodes.indexOf(n))))
  throw Error('Bake demo transforms first');
 const chunks=[],views=[],accessors=[];
 let length=0;
 function copyView(index){
  const view=g.bufferViews[index],start=end+8+(view.byteOffset||0);
  const padding=(4-view.byteLength%4)%4;
  chunks.push(bytes.subarray(start,start+view.byteLength),Buffer.alloc(padding));
  views.push({...view,byteOffset:length});
  length+=view.byteLength+padding;
  return views.length-1;
 }
 function copyAccessor(index){
  const a=g.accessors[index];
  if(a.sparse)throw Error('Expected dense geometry');
  return accessors.push({...a,bufferView:copyView(a.bufferView)})-1;
 }
 const meshes=g.meshes.map(m=>({primitives:m.primitives.map(p=>({
  material:p.material,indices:copyAccessor(p.indices),
  attributes:Object.fromEntries(['POSITION','NORMAL','TEXCOORD_0'].filter(k=>p.attributes[k]!=null).map(k=>[k,copyAccessor(p.attributes[k])]))
 }))}));
 const images=g.images.map(i=>({...i,bufferView:copyView(i.bufferView)}));
 const json=Buffer.from(JSON.stringify({asset:{version:'2.0',generator:'Human Studio Community • F01 demo'},
  scene:0,scenes:[{nodes:nodes.map((_,i)=>i)}],nodes:nodes.map(({mesh})=>({mesh})),meshes,
  materials:g.materials,textures:g.textures,samplers:g.samplers,images,accessors,bufferViews:views,buffers:[{byteLength:length}]}));
 const padded=(json.length+3)&~3;
 const head=Buffer.alloc(28+padded,32);
 [0x46546c67,2,head.length+length,padded,0x4e4f534a].forEach((x,i)=>head.writeUInt32LE(x,i*4));
 json.copy(head,20);head.writeUInt32LE(length,20+padded);head.writeUInt32LE(0x004e4942,24+padded);
 await writeFile('site/rig-sample.glb',Buffer.concat([head,...chunks]));
}
