/* Human Studio Community · © 2026 Bui Cong Nguyen · SolluxLabs.com
 * SPDX-License-Identifier: MPL-2.0 */
// The long sums for the skin run beside the page, each in a worker of its own that ends with it and gives its memory back. A
// computer does up to three at a time. A phone does one after the other: it does not have the memory for more. A worker that does not answer
// is given up after a while, or its place would stay taken.
import {paintSkin} from './skin-color.js';
import {calm,relief,fineFace,headPage} from './skin-map.js';
import {nailMarks,paintNails} from './nails.js';
import {small} from './detail.js';

export const jobs={
 /** The skin of one person: `start` is the picture that the colors are painted on, `ready` the same with the colors on it. */
 skin({data,w,h,layout,amounts,person,hands,look}){
  if(layout)calm(data,w,h,layout,amounts,person);
  if(hands)paintNails(data,nailMarks(hands,w,h));
  const start=layout||hands?data:null;if(!look)return {start};
  const ready=data.slice();paintSkin(ready,w,look,person.base,person);return {start,ready};
 },
 relief:({data,w,h,layout,amounts})=>relief(data,w,h,amounts,layout),
 fineFace:({K,male})=>fineFace(K,male),
 headPage:({pictures,where,amounts})=>headPage(pictures,where,amounts)
};
const most=small?1:Math.min(3,Math.max(1,(globalThis.navigator?.hardwareConcurrency||2)-2)),queue=[];let direct=null,open=0;
/** Node has no workers. A test gives the function that does the work in its place. */
export const workBy=f=>{direct=f};
const start=(job,data,move)=>new Promise((yes,no)=>{
 const worker=new Worker('skin-worker.js?v=nat5'),end=()=>{clearTimeout(late);worker.terminate()},late=setTimeout(()=>{end();no(Error('The worker does not answer'))},3e4);
 worker.onmessage=({data:[error,out]})=>{end();error?no(Error(error)):yes(out)};
 worker.onerror=e=>{e.preventDefault?.();end();no(Error('The worker stopped'))};worker.postMessage([job,data],move);
});
/** Without workers it fails, and the skin stays as it is: a page that stands still would be worse. `move` lists what the page gives away. */
export async function work(job,data,move=[]){
 if(open>=most)await new Promise(f=>queue.push(f));else open++;
 // The place goes on to the next one that waits.
 try{return await (direct?direct(job,data):start(job,data,move))}finally{const next=queue.shift();if(next)next();else open--}
}
