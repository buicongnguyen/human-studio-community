/* Human Studio Community · Original code © 2026 Bui Cong Nguyen · SolluxLabs.com
 * SPDX-License-Identifier: MPL-2.0
 * This Source Code Form is subject to the terms of the Mozilla Public
 * License, v. 2.0. If a copy of the MPL was not distributed with this
 * file, You can obtain one at https://mozilla.org/MPL/2.0/. */
// The long sums run beside the page, in a worker of their own. It ends with the fit and gives its memory back.
import * as here from './sums.js';
/** {lean, advance, steadySides} of sums.js, each as a promise, and close(). close() also ends a sum that is running. */
export function sums(){
 let worker,id=0,stop;const wait=new Map(),fail=text=>{for(const [,no] of wait.values())no(Error(text));wait.clear()};
 try{
  worker=new Worker('fit-sums.js?v=nat2');
  worker.onmessage=({data:[id,error,out]})=>{const [ok,no]=wait.get(id)||[];wait.delete(id);if(error)no?.(Error(error));else ok?.(out)};
  // A browser that cannot start it does the sums on the page. That is slower, with the same result.
  worker.onerror=e=>{e.preventDefault?.();worker.terminate();worker=null;for(const [ok,no,job,args] of wait.values())Promise.resolve().then(()=>here[job](...args)).then(ok,no);wait.clear()};
 }catch{worker=null}
 const ask=job=>(...args)=>stop?Promise.reject(Error(stop)):!worker?Promise.resolve().then(()=>here[job](...args)):new Promise((ok,no)=>{wait.set(++id,[ok,no,job,args]);worker.postMessage([id,job,args])});
 return {lean:ask('lean'),typical:ask('typical'),advance:ask('advance'),steadySides:ask('steadySides'),close(){stop='Stopped';worker?.terminate();worker=null;fail(stop)}};
}
