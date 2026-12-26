/* Human Studio Community · © 2026 Bui Cong Nguyen · SolluxLabs.com
 * SPDX-License-Identifier: MPL-2.0 */
// Saves a character in Node: stand-ins for what a browser needs to write pictures, and a look into the file.
import './canvas.mjs';
import {exportRig} from '../src/export.js';
import {hello} from '../src/motion.js';
const canvas=document.createElement;document.createElement=(...all)=>Object.assign(canvas(...all),{toBlob:done=>done(new Blob([new Uint8Array(8)],{type:'image/png'}))});
globalThis.ImageData??=class{constructor(data,width,height){Object.assign(this,{data,width,height})}};
globalThis.HTMLCanvasElement??=class{static [Symbol.hasInstance](x){return x?.width>0}};
globalThis.FileReader??=class{readAsArrayBuffer(b){b.arrayBuffer().then(r=>{this.result=r;this.onloadend?.()})}readAsDataURL(b){b.arrayBuffer().then(r=>{this.result='data:'+b.type+';base64,'+Buffer.from(r).toString('base64');this.onloadend?.()})}};
/** `g` is what the file says about itself, `bin` the place where its numbers begin, `of` finds the first mesh with that name. */
export const saved=async options=>{
 const file=Buffer.from(await (await exportRig({src:'c06.glb',profile:{},style:{},move:'Walk',gaze:0,keys:hello,...options})).arrayBuffer()),n=file.readUInt32LE(12),g=JSON.parse(file.subarray(20,20+n));
 return {file,g,bin:28+n,of:re=>g.meshes[g.nodes.find(n=>re.test(n.name||'')&&n.mesh!=null).mesh]};
};
