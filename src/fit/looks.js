/* Human Studio Community · Original code © 2026 Bui Cong Nguyen · SolluxLabs.com
 * SPDX-License-Identifier: MPL-2.0
 * This Source Code Form is subject to the terms of the Mozilla Public
 * License, v. 2.0. If a copy of the MPL was not distributed with this
 * file, You can obtain one at https://mozilla.org/MPL/2.0/. */
// What the face model sees in one picture, whichever way the face is turned. Everything runs in this browser.
import {clarity} from './frames.js';
import {helper,finishDetection} from './measure.js';
// A fit looks at more than a hundred pictures. On a computer three helpers share that work. Each of them holds about 80 MB, so a
// phone has only one. The two others start when the first one is busy, and end when nothing was asked for a while.
const REST=15000,more=[],load=[0,0,0],waiting=new Set();let sequence=0,open=0,idle=0;
export const small=()=>(navigator.deviceMemory??8)<=4||!!globalThis.matchMedia?.('(pointer:coarse)').matches;
const stopped=()=>Error('Face detection failed or timed out. Try again.');
const drop=worker=>{const i=more.indexOf(worker);if(i<0)return finishDetection();more[i]=null;worker.terminate()};
/** Every face in a picture: {p: points in pixels, matrix, expression}. The picture may change as soon as this returns. */
export function look(image){
 const n=++sequence,job='look '+n,spot=small()?0:load.indexOf(Math.min(...load));open++;load[spot]++;clearTimeout(idle);
 return createImageBitmap(image).then(bitmap=>new Promise((ok,no)=>{
  const worker=spot?more[spot-1]??=new Worker('fit-worker.js?v=nat2'):helper();
  const end=fn=>{waiting.delete(quit);clearTimeout(timer);worker.removeEventListener('message',hear);worker.removeEventListener('error',broken);fn()};
  const quit=()=>end(()=>no(stopped())),broken=()=>end(()=>{drop(worker);no(stopped())}),hear=({data})=>data.job===job&&end(()=>data.error?no(Error(data.error)):ok(data.faces));
  const timer=setTimeout(broken,45000);
  worker.addEventListener('message',hear);worker.addEventListener('error',broken);waiting.add(quit);
  worker.postMessage({image:bitmap,every:true,job},[bitmap]);
 })).finally(()=>{load[spot]--;if(--open===0)idle=setTimeout(rest,REST)});
}
const rest=()=>{if(!open)for(const worker of more.splice(0))worker?.terminate()};
/** Ends all helpers, also at work. */
export function finishLooks(){for(const quit of [...waiting])quit();for(const worker of more.splice(0))worker?.terminate();finishDetection()}
const N=96;
/** Sharpness and light of the face, from a small square of it. */
export function quality(canvas,p){
 const xs=p.map(v=>v.x),ys=p.map(v=>v.y),x=Math.min(...xs),y=Math.min(...ys),w=Math.max(...xs)-x,h=Math.max(...ys)-y,c=document.createElement('canvas');
 c.width=c.height=N;const g=c.getContext('2d',{willReadFrequently:true});g.drawImage(canvas,x+.12*w,y+.12*h,.76*w,.76*h,0,0,N,N);
 return {size:Math.hypot(w,h),inside:Math.min(x/w,y/h,(canvas.width-x-w)/w,(canvas.height-y-h)/h),...clarity(g.getImageData(0,0,N,N).data,N)};
}
