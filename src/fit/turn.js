/* Human Studio Community · Original code © 2026 Bui Cong Nguyen · SolluxLabs.com
 * SPDX-License-Identifier: MPL-2.0
 * This Source Code Form is subject to the terms of the Mozilla Public
 * License, v. 2.0. If a copy of the MPL was not distributed with this
 * file, You can obtain one at https://mozilla.org/MPL/2.0/. */
// One slow turn of the head, on video or in front of the camera: finds the front view and two views of each side by itself.
// The decoder of the browser reads it, nothing is stored or sent.
import {times} from './frames.js';
import {event,seek,grab,free,openCamera,unreadable} from './video.js';
import {seen} from './places.js';
import {bounds} from './checks.js';
const LOOKS=42,LONGEST=40,AIM=38; // A turned face looks less turned to the first look than it is, so this is about 45 degrees.
const usable=p=>p.faces===1&&p.size>=bounds.size&&p.inside>-.02;
/** The best moment for each place, from what seen() told about many: [front, left, right], a place without one is undefined. */
export function moments(all){
 const good=all.filter(usable),best=Math.max(...good.map(p=>p.sharp)),calm=good.map(p=>p.mouth).sort((a,b)=>a-b)[good.length>>2];
 const cost=(p,aim)=>Math.abs(p.yaw-aim)/10+2*Math.max(0,.8-p.sharp/best)+2*Math.max(0,p.eyes-.3)+4*Math.max(0,p.mouth-calm-.05)+Math.max(0,p.smile-.3);
 return [[0,p=>Math.abs(p.yaw)<=bounds.front],[AIM,p=>p.yaw>=bounds.turned+3],[-AIM,p=>p.yaw<=-bounds.turned-3]].map(([aim,fits])=>good.filter(fits).sort((a,b)=>cost(a,aim)-cost(b,aim))[0]);
}
/** Two more moments, less turned to each side, that make the result steadier. */
export function between(all,found){
 const good=all.filter(p=>usable(p)&&!found.includes(p)&&p.sharp>.7*found[0].sharp&&p.eyes<bounds.eyes&&p.mouth<bounds.mouth+found[0].mouth);
 return [1,-1].map(s=>good.filter(p=>p.yaw*s>=bounds.turned+2&&p.yaw*s<=30).sort((a,b)=>Math.abs(a.yaw*s-22)-Math.abs(b.yaw*s-22))[0]).filter(Boolean);
}
const missing=found=>{const i=[0,1,2].find(i=>!found[i]);return i==null?null:Error('No clear view '+['from the front','turned to your left','turned to your right'][i]+' was found. Turn slowly from one shoulder to the other, with light on the face.')};
/** `say` gets a sentence and a share from 0 to 1, `check` throws when the person has stopped it. Returns up to five photos: [{canvas, seen}]. */
export async function fromTurn(file,say,check=()=>{}){
 const video=document.createElement('video'),url=URL.createObjectURL(file),all=[];video.muted=video.playsInline=true;video.preload='auto';
 try{
  const ready=event(video,'loadeddata',15000);video.src=url;video.load();await ready;if(!video.videoWidth)throw Error(unreadable);
  if(!Number.isFinite(video.duration))await seek(video,1e7); // Clips recorded in a browser do not know their length.
  const length=Math.min(LONGEST,video.duration);
  for(const [i,time] of times(length,LOOKS).entries()){
   check();say('Looking for the three views · '+(i+1)+' / '+LOOKS,i/LOOKS);
   // Only the numbers stay. The few chosen moments are opened once more, so that no picture has to wait in memory.
   await seek(video,time);const canvas=grab(video);all.push({...await seen(canvas).finally(()=>free(canvas)),time});
  }
  const found=moments(all),lost=missing(found);if(lost)throw lost;
  const out=[];for(const {time} of [...found,...between(all,found)]){check();await seek(video,time);const canvas=grab(video);out.push({canvas,seen:await seen(canvas)})}
  return out;
 }finally{video.removeAttribute('src');video.load();URL.revokeObjectURL(url)}
}
/** What to tell a person who turns in front of the camera, and how far it is. `now`: the last look, `found`: moments() so far. */
export function guide(now,found){
 const [front,left,right]=found.map((p,i)=>p&&(i?Math.abs(Math.abs(p.yaw)-AIM)<9:Math.abs(p.yaw)<9)?p:null),share=[front,left,right].filter(Boolean).length/3;
 const text=!now||now.faces!==1?'Show one face to the camera':now.light<bounds.dark?'More light on your face':now.size<bounds.size?'Move a little closer':now.mouth>bounds.open+.2?'Close your mouth and relax':
  !front?'Look straight at the camera':!left&&!right?'Turn your head slowly to one side':!left||!right?'Now slowly to the other side':'Good · hold still';
 return {text,share};
}
/** `open` shows the live picture, `tell` the next hint. `stopped` ends it early. Returns photos as fromTurn() does. */
export async function turnByCamera(video,{open,tell,stopped}){
 const stream=await openCamera(),off=()=>stream.getTracks().forEach(t=>t.stop());let kept=[];
 addEventListener('pagehide',off);
 try{
  if(stopped())return null;
  video.muted=video.playsInline=true;video.srcObject=stream;open();await video.play();
  let first=0,full=0;
  while(!stopped()){
   const canvas=grab(video),p=await seen(canvas);first||=performance.now(); // The model loads during the first look.
   if(usable(p))kept.push({...p,canvas});else free(canvas);
   // Few live pictures stay in memory: the best one of each view so far.
   const found=moments(kept),best=found[0]?[...found,...between(kept,found)]:found;
   kept=kept.filter(q=>best.includes(q)||(free(q.canvas),false));
   const {text,share}=guide(p,found);tell(text,share);
   // A little longer, for a still better picture of the last view.
   if(share===1&&++full>4)break;
   if(performance.now()-first>60000){const lost=missing(found);if(lost)throw lost;break}
   await new Promise(ok=>setTimeout(ok,60));
  }
  if(stopped())return null;
  off();tell('Ready',1);const out=kept.map(({canvas,...seen})=>({canvas,seen}));kept=[];return out;
 }finally{for(const p of kept)free(p.canvas);removeEventListener('pagehide',off);off();video.srcObject=null}
}
