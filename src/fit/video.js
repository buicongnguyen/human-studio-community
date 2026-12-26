/* Human Studio Community · Original code © 2026 Bui Cong Nguyen · SolluxLabs.com
 * SPDX-License-Identifier: MPL-2.0
 * This Source Code Form is subject to the terms of the Mozilla Public
 * License, v. 2.0. If a copy of the MPL was not distributed with this
 * file, You can obtain one at https://mozilla.org/MPL/2.0/. */
// Pictures from a video file or the camera, with the decoder of the browser. Nothing is stored or sent.
import {detect,reference} from './measure.js';
import {clarity,calm,problem,pick,worth,alike,progress,fuse,times,hints} from './frames.js';

const COARSE=24,FINE=4,MINUTE=60,SIZE=96;
const small=Object.assign(document.createElement('canvas'),{width:SIZE,height:SIZE});
export const unreadable='This browser cannot open this video. Try an MP4 (H.264), or use the camera.';
export const event=(el,name,ms,text)=>new Promise((ok,no)=>{
 const done=fn=>()=>{clearTimeout(timer);el.removeEventListener(name,good);el.removeEventListener('error',bad);fn()};
 const good=done(ok),bad=done(()=>no(Error(unreadable))),timer=setTimeout(done(()=>no(Error(text||unreadable))),ms);
 el.addEventListener(name,good);el.addEventListener('error',bad);
});
export function grab(video){
 const {videoWidth:w,videoHeight:h}=video,scale=Math.min(1,1200/Math.max(w,h));
 const c=document.createElement('canvas');c.width=Math.round(w*scale);c.height=Math.round(h*scale);
 c.getContext('2d',{willReadFrequently:true}).drawImage(video,0,0,c.width,c.height);
 return c;
}
export const free=c=>{c.width=c.height=1};
// Measure one picture. A view without one clear, open face is no error in a clip: it is skipped.
async function look(canvas,time){
 const r=await detect(canvas).catch(e=>{if(e.view)return null;throw e});
 if(!r)return null;
 const xs=r.p.map(p=>p.x),ys=r.p.map(p=>p.y),x=Math.min(...xs),y=Math.min(...ys),w=Math.max(...xs)-x,h=Math.max(...ys)-y;
 const ctx=small.getContext('2d',{willReadFrequently:true});
 ctx.drawImage(canvas,x+.12*w,y+.12*h,.76*w,.76*h,0,0,SIZE,SIZE);
 const a=r.p[468],b=r.p[473];
 return {...r,canvas,time,size:Math.hypot(b.x-a.x,b.y-a.y),...clarity(ctx.getImageData(0,0,SIZE,SIZE).data,SIZE)};
}
// Keep few live pictures in memory.
function trim(found){
 const kept=worth(found);
 for(const f of found)if(f.canvas&&!kept.has(f)){free(f.canvas);f.canvas=null}
}
// The chosen views again, now with their hair and colors, joined to one measurement.
async function join(views){
 const refs=[];
 for await(const {canvas,first} of views){
  // Read again, a view on the edge can fail. The others are enough.
  const ref=await reference(canvas).catch(e=>{free(canvas);if(e.view)return null;for(const r of refs)free(r.canvas);throw e});
  // A slow decoder can still show the moment before, perhaps with somebody else.
  if(ref&&alike(ref,first))refs.push(ref);else if(ref)free(canvas);
 }
 return refs.length?{refs,ref:fuse(refs)}:null;
}
export async function seek(video,time){
 const shown=video.requestVideoFrameCallback&&new Promise(ok=>video.requestVideoFrameCallback(ok));
 const moved=event(video,'seeked',9000);
 video.currentTime=time;await moved;
 // Safari can report the seek before it has the new picture.
 if(shown)await Promise.race([shown,new Promise(ok=>setTimeout(ok,60))]);
}
export async function fromVideo(file,say,check=()=>{}){
 const video=document.createElement('video'),url=URL.createObjectURL(file),found=[];
 video.muted=video.playsInline=true;video.preload='auto';
 try{
  const ready=event(video,'loadeddata',15000);
  video.src=url;video.load();
  await ready;
  if(!video.videoWidth)throw Error(unreadable); // Only the sound could be read.
  if(!Number.isFinite(video.duration))await seek(video,1e7); // Clips recorded in a browser do not know their length.
  const length=Math.min(MINUTE,video.duration);
  if(!(length>.2))throw Error('This video is too short. Use 3 to 10 seconds.');
  let done=0;
  const visit=async list=>{
   for(const t of list){
    check();say('Looking for good front views · '+(++done)+' / '+(COARSE+2*FINE),done/(COARSE+2*FINE));
    await seek(video,t);
    // Only the measurements stay. All of them decide who is in the clip, then the few chosen
    // moments are opened once more. No picture has to wait in memory.
    const canvas=grab(video),f=await look(canvas,video.currentTime).finally(()=>free(canvas));
    if(f){delete f.canvas;found.push(f)}
   }
  };
  await visit(times(length,COARSE));
  // Look closer around the two best moments.
  const step=length/COARSE;
  for(const {time} of pick(found,2,step))await visit([-.4,-.2,.2,.4].map(d=>Math.min(length,Math.max(0,time+d*step))));
  const chosen=pick(found,undefined,Math.min(.12,step/6));
  const result=await join(async function*(){for(const first of chosen){await seek(video,first.time);yield {canvas:grab(video),first}}}());
  if(!result)throw Error('No clear front view found. Look straight at the camera, eyes open, mouth closed, in good light.');
  return result;
 }finally{video.removeAttribute('src');video.load();URL.revokeObjectURL(url)}
}
/** The picture of the front camera, never its sound. */
export async function openCamera(){
 if(!navigator.mediaDevices?.getUserMedia)throw Error('This browser gives no access to a camera. Choose a photo or a video instead.');
 return navigator.mediaDevices.getUserMedia({audio:false,video:{facingMode:'user',width:{ideal:1280},height:{ideal:960}}}).catch(e=>{
  throw Error(e.name==='NotAllowedError'?'The camera is blocked. Allow it for this page, or choose a photo or a video.':'No camera is free. Choose a photo or a video instead.')});
}
// `open` shows the live picture, `tell` the next hint. `stopped` ends it early.
export async function fromCamera(video,{open,tell,stopped}){
 const stream=await openCamera(),found=[],off=()=>stream.getTracks().forEach(t=>t.stop());
 addEventListener('pagehide',off);
 try{
  if(stopped())return null;
  video.muted=video.playsInline=true;video.srcObject=stream;open();
  await video.play();
  let first=0;
  while(!stopped()){
   const canvas=grab(video),f=await look(canvas,performance.now()/1000);
   if(!f)free(canvas);
   first||=performance.now(); // The models load during the first look.
   if(stopped())break;
   if(f){found.push(f);trim(found)}
   const eyes=calm(found),wrong=f?problem(f,eyes):'none',late=performance.now()-first>25000;
   const share=progress(found);
   tell(hints[wrong||'good'],share);
   if(share===1||late&&share)break;
   if(late)throw Error('No clear front view found. '+hints[wrong||'front']+', then try again.');
   await new Promise(ok=>setTimeout(ok,110));
  }
  if(stopped())return null;
  off();tell('Ready',1);
  const chosen=pick(found).map(f=>({canvas:f.canvas,first:f}));
  for(const f of found)if(f.canvas&&!chosen.some(c=>c.first===f))free(f.canvas);
  found.length=0;
  return await join(chosen);
 }finally{for(const f of found)if(f.canvas)free(f.canvas);removeEventListener('pagehide',off);off();video.srcObject=null}
}
