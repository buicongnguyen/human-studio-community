/* Human Studio Community · © 2026 Bui Cong Nguyen · SolluxLabs.com
 * SPDX-License-Identifier: MPL-2.0 */
// Offline only. Fewer triangles on the same vertices, so a garment keeps its binding, its map and its weights.
//   node simplify.mjs <human-studio folder> <file: u32 vertices, u32 indices, target, f32 positions, u32 index>
import {readFileSync,writeFileSync} from 'node:fs';
import {resolve} from 'node:path';
import {pathToFileURL} from 'node:url';
const [root,file]=process.argv.slice(2),{MeshoptSimplifier:S}=await import(pathToFileURL(resolve(root)+'/node_modules/meshoptimizer/index.js').href);
await S.ready;
const b=readFileSync(file),h=new Uint32Array(b.buffer.slice(b.byteOffset,b.byteOffset+12)),at=b.byteOffset+12;
const p=new Float32Array(b.buffer.slice(at,at+12*h[0])),ix=new Uint32Array(b.buffer.slice(at+12*h[0],at+12*h[0]+4*h[1]));
const [out,error]=S.simplify(ix,p,3,h[2],.02,[]);
writeFileSync(file,Buffer.from(out.buffer,out.byteOffset,out.byteLength));
console.log(h[1]/3,'->',out.length/3,'error',error.toFixed(4));
