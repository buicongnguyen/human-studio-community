/* Human Studio Community · Original code © 2026 Bui Cong Nguyen · SolluxLabs.com
 * SPDX-License-Identifier: MPL-2.0
 * This Source Code Form is subject to the terms of the Mozilla Public
 * License, v. 2.0. If a copy of the MPL was not distributed with this
 * file, You can obtain one at https://mozilla.org/MPL/2.0/. */
import {measure,sampleColors} from '../face-measure.js';
let worker,quit,sequence=0;
/** The helper that looks for a face. looks.js asks it too. */
export const helper=()=>worker??=new Worker('fit-worker.js?v=nat2');
export async function detect(image,segment=false){
 const bitmap=await createImageBitmap(image),job=++sequence;
 try{helper()}catch(e){bitmap.close();throw e}
 const current=worker;
 return new Promise((resolve,reject)=>{
  const stop=()=>{
   clearTimeout(timer);quit=null;current.terminate();if(worker===current)worker=null;
   reject(Error('Detection failed or timed out. Check your connection and try again.'));
  };
  const timer=setTimeout(stop,45000);quit=stop;
  current.onerror=current.onmessageerror=stop;
  current.onmessage=({data:r})=>{
   if(r.job!==job)return;clearTimeout(timer);quit=null;
   // `view`: only this picture is unsuitable. In a clip the next one may be fine.
   if(r.error)return reject(Object.assign(Error(r.error),{view:!!r.view}));
   const match=measure(r.p);
   if(!match)return reject(Object.assign(Error('Try a closer front view with eyes open and a relaxed mouth.'),{view:true}));
   const points=align(r.p);
   resolve({...r,points,metrics:ratios(points),fit:match.fit,open:match.mouthOpen});
  };
  try{current.postMessage({image:bitmap,segment,job},[bitmap])}catch{bitmap.close();stop()}
 });
}
/** Ends the helper. A question that it did not answer yet fails at once, not only after its time. */
export function finishDetection(){
 quit?.();worker?.terminate();worker=null;
}
export async function reference(canvas){
 const ctx=canvas.getContext('2d',{willReadFrequently:true});
 const r=await detect(canvas,true);
 const colors=sampleColors(ctx,r.p,alignData(r.p).d);
 return {...r,colors,canvas};
}
export function alignData(p){
 const a=p[468],b=p[473],dx=b.x-a.x,dy=b.y-a.y,d=Math.hypot(dx,dy);
 return {dx,dy,d,cx:(a.x+b.x)/2,cy:(a.y+b.y)/2};
}
export function align(p){
 const {cx,cy,dx,dy,d}=alignData(p);
 return p.map(({x,y})=>[((x-cx)*dx+(y-cy)*dy)/d**2,((y-cy)*dx-(x-cx)*dy)/d**2]);
}
export const names=['cheeks','jaw','eye to chin','nose','mouth','lip height','eye width','brows'];
export const mean=v=>v.reduce((s,x)=>s+x,0)/v.length;
export function ratios(p){
 const w=(l,r)=>p[r][0]-p[l][0],h=(l,r)=>p[r][1]-p[l][1];
 return [w(234,454),w(172,397),h(468,152),w(98,327),w(61,291),h(0,17),(w(33,133)+w(362,263))/2,(h(105,468)+h(334,473))/2];
}
export const mae=(a,b)=>100*mean(a.metrics.map((v,i)=>Math.abs(v-b.metrics[i])));
export const trace={
 left:[10,109,67,103,54,21,162,127,234,93,132,58,172,136,150,149,176,148,152],
 right:[10,338,297,332,284,251,389,356,454,323,361,288,397,365,379,378,400,377,152],
 upperL:[33,246,161,160,159,158,157,173,133],lowerL:[33,7,163,144,145,153,154,155,133],
 upperR:[263,466,388,387,386,385,384,398,362],lowerR:[263,249,390,373,374,380,381,382,362],
 browL:[70,63,105,66,107],browR:[300,293,334,296,336],
 nose:[98,97,2,326,327],bridge:[168,6,197,195,5,4,1,2],
 upperLip:[61,185,40,39,37,0,267,269,270,409,291],lowerLip:[61,146,91,181,84,17,314,405,321,375,291],
 seam:[78,191,80,81,82,13,312,311,310,415,308]
};
// Symmetric cubic B-spline samples; clamp endpoints, no coupling through the hidden side.
export function spline(line,t){
 const u=Math.max(0,Math.min(1,t))*(line.length-1),j=Math.floor(u),r=u-j;
 const weights=[(1-r)**3,4-6*r*r+3*r**3,1+3*r+3*r*r-3*r**3,r**3];
 return [0,1].map(k=>weights.reduce((s,w,i)=>s+w*line[Math.max(0,Math.min(line.length-1,j+i-1))][k]/6,0));
}
export function outline(row){
 return trace.left.map((id,i)=>{
  const a=row.points[id],b=row.points[trace.right[i]];
  return [(b[0]-a[0])/2,(a[1]+b[1])/2];
 });
}
export function edgeError(a,b){
 const ca=outline(a),cb=outline(b);
 return 100*mean(Array.from({length:31},(_,i)=>{
  const t=(7+11*i/30)/18;
  const x=spline(ca,t),y=spline(cb,t);
  return Math.hypot(x[0]-y[0],x[1]-y[1]);
 }));
}
export function guards(r){
 const e=r.expression;
 const max=k=>Math.max(e[k+'Left'],e[k+'Right']);
 const yaw=Math.asin(Math.min(1,Math.abs(r.matrix[8])))*180/Math.PI;
 return {jaw:!r.open&&e.jawOpen<.18&&max('mouthSmile')<.28,
 eye:max('eyeBlink')<.25&&max('eyeSquint')<.48,yaw,
 supported:yaw<14&&Math.abs(r.points[1][0])<.17};
}
