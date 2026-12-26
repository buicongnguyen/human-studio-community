/* Human Studio Community · © 2026 Bui Cong Nguyen · SolluxLabs.com
 * SPDX-License-Identifier: MPL-2.0 */
// Runs beside the page and grows hair, brows and lashes. Numbers go in and numbers come out.
import {growStrands} from './hair-strands.js';
import {growForm} from './hair-forms.js';
import {growFace} from './brow-hairs.js';
import {softenHair,spreadHair} from './hair-map.js';
export const jobs={growStrands,growForm,growFace,finishHair(data,w,h){softenHair(data);spreadHair(data,w,h);return data}};
// The numbers are handed over, not copied.
const buffers=(v,all=new Set())=>{if(ArrayBuffer.isView(v))all.add(v.buffer);else if(v&&typeof v==='object')for(const k of Object.values(v))buffers(k,all);return all};
if(globalThis.WorkerGlobalScope)onmessage=({data:[job,args]})=>{try{const out=jobs[job](...args);postMessage([null,out],[...buffers(out)])}catch(err){postMessage([String(err?.stack||err)])}};
