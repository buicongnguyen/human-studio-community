/* Human Studio Community · Original code © 2026 Bui Cong Nguyen · SolluxLabs.com
 * SPDX-License-Identifier: MPL-2.0
 * This Source Code Form is subject to the terms of the Mozilla Public
 * License, v. 2.0. If a copy of the MPL was not distributed with this
 * file, You can obtain one at https://mozilla.org/MPL/2.0/. */
// Choose the best front views of a clip, and make one measurement of them.
import {ratios,guards} from './measure.js';
import {hex,rgb,luma} from './palette.js';

export const KEEP=5;
const middle=v=>{const s=v.slice().sort((a,b)=>a-b),k=s.length>>1;return s.length%2?s[k]:(s[k-1]+s[k])/2};
const over=(v,from,to)=>Math.min(1,Math.max(0,(v-from)/(to-from)));
// Sharpness and light of the face, from a small gray square around it. The sum of neighbor
// differences is compared with the contrast, so that dark skin or flat light is not "blurred".
export function clarity(data,n){
 const g=new Float32Array(n*n);let mean=0,clipped=0;
 for(let i=0;i<g.length;i++){g[i]=luma([data[4*i],data[4*i+1],data[4*i+2]]);mean+=g[i];if(g[i]>250||g[i]<4)clipped++}
 mean/=g.length;
 let edges=0,spread=0,count=0;
 for(let y=1;y<n-1;y++)for(let x=1;x<n-1;x++){
  const i=y*n+x;edges+=(4*g[i]-g[i-1]-g[i+1]-g[i-n]-g[i+n])**2;spread+=(g[i]-mean)**2;count++;
 }
 return {sharp:Math.sqrt(edges/Math.max(1,spread)),light:mean,clipped:clipped/g.length,count};
}
const both=(f,k)=>Math.max(f.expression[k+'Left']||0,f.expression[k+'Right']||0);
// How the open eyes of this person read. Narrow eyes read as a squint all the time, so a blink is
// judged against the calm part of the clip. The caps keep out eyes that are never open.
export function calm(frames){
 const low=(k,cap)=>{const v=frames.map(f=>both(f,k)).sort((a,b)=>a-b);return Math.min(cap,v[Math.floor(v.length*.2)]??0)};
 return {blink:low('eyeBlink',.3),squint:low('eyeSquint',.75)};
}
// What is wrong with a view, in the order a person can put it right. Null: a good front view.
export function problem(f,eyes=calm([f])){
 const q=guards(f),pitch=Math.asin(Math.min(1,Math.abs(f.matrix[9])))*180/Math.PI;
 if(f.size<55)return 'closer';
 if(f.light<38)return 'light';
 if(f.clipped>.3||f.light>232)return 'bright';
 if(!q.supported||q.yaw>9||pitch>22)return 'front';
 if(both(f,'eyeBlink')>Math.max(.25,eyes.blink+.12)||both(f,'eyeSquint')>Math.max(.48,eyes.squint+.15))return 'eyes';
 if(!q.jaw)return 'mouth';
 return null;
}
// Lower is better. `best` is the sharpest view of the clip.
export function cost(f,best){
 const yaw=Math.asin(Math.min(1,Math.abs(f.matrix[8])))*180/Math.PI,pitch=Math.asin(Math.min(1,Math.abs(f.matrix[9])))*180/Math.PI;
 return yaw/9+pitch/22+1.5*(1-Math.min(1,f.sharp/best))+both(f,'eyeBlink')+both(f,'eyeSquint')+(f.expression.jawOpen||0)*2+both(f,'mouthSmile')*1.5+(1-over(f.size,55,160))*.8;
}
const distance=(a,b)=>a.reduce((s,p,i)=>s+Math.hypot(p[0]-b[i][0],p[1]-b[i][1]),0)/a.length;
// A clip can show more than one person. Stay with the face that most views agree on. Views whose
// picture was let go (canvas null) were seen too, so they have a say here.
function person(frames){
 const eyes=calm(frames),good=frames.filter(f=>!problem(f,eyes));
 if(!good.length)return [];
 const best=Math.max(...good.map(f=>f.sharp)),sorted=good.sort((a,b)=>cost(a,best)-cost(b,best));
 let group=[];
 for(const f of sorted){const g=sorted.filter(h=>alike(f,h));if(g.length>group.length)group=g}
 return group;
}
export const alike=(a,b)=>distance(a.points,b.points)<.055;
// The best views, apart in time, all of the same face. Best first.
export function pick(frames,keep=KEEP,gap=.12){
 const group=person(frames).filter(f=>f.canvas!==null),best=Math.max(...group.map(f=>f.sharp)),out=[];
 for(const f of group.filter(f=>f.sharp>.45*best).sort((a,b)=>cost(a,best)-cost(b,best)))
  if(out.length<keep&&out.every(o=>Math.abs(o.time-f.time)>=gap))out.push(f);
 return out;
}
// The live views whose pictures are worth keeping. A phone has little room, so there are few. Some
// belong to other faces: one of those may turn out to be the person in front of the camera.
export function worth(frames){
 const main=person(frames);
 return new Set([...pick(frames),...pick(frames.filter(f=>!main.includes(f)),3)]);
}
// How far the camera is, from 0 to 1: enough views of one face, and enough of them with a picture.
export const progress=frames=>Math.min(1,person(frames).length/8,pick(frames).length/KEEP);
// One measurement from several: the middle value of each point. The first, best view stays the
// source for everything that needs a picture, such as the hair.
export function fuse(refs){
 const [first]=refs;
 if(refs.length<2)return first;
 const points=first.points.map((_,i)=>[0,1].map(k=>middle(refs.map(r=>r.points[i][k]))));
 const same=key=>Object.fromEntries(Object.keys(first[key]).filter(k=>refs.every(r=>Number.isFinite(r[key][k]))).map(k=>[k,middle(refs.map(r=>r[key][k]))]));
 return {...first,points,metrics:ratios(points),fit:{...first.fit,...same('fit')},expression:{...first.expression,...same('expression')}};
}
// Colors from all views, so that one shadow or reflection does not decide. Skin detail comes from the best.
export function blendLooks(looks){
 const [first]=looks,palette={};
 for(const key of Object.keys(first.palette)){
  const seen=key==='iris'?looks.filter(l=>l.hasIris):['root','hair','shine'].includes(key)?looks.filter(l=>l.hasHair):looks;
  const from=(seen.length?seen:looks).map(l=>rgb(l.palette[key]));
  palette[key]=hex([0,1,2].map(k=>middle(from.map(c=>c[k]))));
 }
 return {...first,palette,density:middle(looks.map(l=>l.density)),contrast:middle(looks.map(l=>l.contrast)),
  hasHair:looks.some(l=>l.hasHair),hasIris:looks.some(l=>l.hasIris)};
}
// Times to look at: evenly over the clip, never the very first or last picture.
export const times=(length,count)=>Array.from({length:count},(_,i)=>length*(i+.5)/count);
// What to tell a person in front of the camera, for each answer of problem().
export const hints={closer:'Move a little closer',light:'More light on your face',bright:'Less light on your face',front:'Look straight at the camera',
 eyes:'Keep your eyes open',mouth:'Close your mouth and relax',none:'Show one face to the camera',good:'Good · hold still'};
