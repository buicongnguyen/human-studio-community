/* Human Studio Community · © 2026 Bui Cong Nguyen · SolluxLabs.com
 * SPDX-License-Identifier: MPL-2.0 */
// Long sums run beside the page, each in a worker of its own that ends with it and gives its memory back. Two at a time, or a room
// full of people would take the whole computer. An error of the sum itself is `final`: it would come again. A worker that does not
// answer is given up after a while, so that nobody waits for it forever.
const MOST=2,queue=[];let open=0,direct=null;
/** Node has no workers. A test gives the function that does the work in its place. */
export const workBy=f=>{direct=f};
const start=(job,args,most=3e4)=>new Promise((yes,no)=>{
 const worker=new Worker('hair-worker.js?v=nat5'),end=()=>{clearTimeout(late);worker.terminate()},late=setTimeout(()=>{end();no(Error('The worker does not answer'))},most);
 worker.onmessage=({data:[error,out]})=>{end();error?no(Object.assign(Error(error),{final:true})):yes(out)};
 worker.onerror=e=>{e.preventDefault?.();end();no(Error('The worker stopped'))};worker.postMessage([job,args]);
});
/** For a sum that the page can do itself: gives null when no worker does it soon, because somebody waits for the first picture. It
 *  does not wait behind the long ones. */
export const beside=(job,...args)=>direct||!globalThis.Worker?null:start(job,args,1500).catch(()=>null);
/** Without workers it fails, and the character stays as it is: a page that stands still would be worse. */
export async function away(job,...args){
 if(direct)return direct(job,...args);
 if(open>=MOST)await new Promise(f=>queue.push(f));open++;
 try{return await start(job,args)}finally{open--;queue.shift()?.()}
}
