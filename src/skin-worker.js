/* Human Studio Community · © 2026 Bui Cong Nguyen · SolluxLabs.com
 * SPDX-License-Identifier: MPL-2.0 */
import {jobs} from './skin-work.js';
self.onmessage=({data:[job,data]})=>{
 try{
  const out=jobs[job](data),parts=ArrayBuffer.isView(out)?[out]:Object.values(out).filter(ArrayBuffer.isView);
  self.postMessage([null,out],[...new Set(parts.map(a=>a.buffer))]);
 }catch(e){self.postMessage([String(e?.message||e)])}
};
