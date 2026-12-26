/* Human Studio Community · Original code © 2026 Bui Cong Nguyen · SolluxLabs.com
 * SPDX-License-Identifier: MPL-2.0
 * This Source Code Form is subject to the terms of the Mozilla Public
 * License, v. 2.0. If a copy of the MPL was not distributed with this
 * file, You can obtain one at https://mozilla.org/MPL/2.0/. */
// May these photos be used together? Every answer says what to do. A refusal stops the fit, a warning does not.
import {fromMatrix,angles} from './camera.js';
export const sides=['front','left','right'];
export const photoOf={front:'front photo',left:'photo turned to the left',right:'photo turned to the right'};
// Set on pictures of rendered heads of known shape, in the steps of the face model.
// The first look takes a turned face for less turned than it is, 34 degrees for as little as 20. So its limits are low (`turned`, and `little` for a warning); the fit then finds the real angle, which `enough` is for.
// From the front some closed mouths look open or smiling to it, on turned faces hardly any. So a turned photo is measured against the front one, and only more counts.
export const bounds={size:150,dark:20,black:12,bright:232,clipped:.3,blur:.17,soft:.27,front:14,turned:15,little:19,enough:26,far:70,close:460,open:.3,mouth:.1,smile:.12,eyes:.35,miss:2.6,unsure:1.45,lips:1.9};
const both=(e,k)=>Math.max(e[k+'Left']||0,e[k+'Right']||0);
/** What the photo itself tells, from look() and quality(). `own` is how the face model sees our untouched head from the front: it takes every head as a little raised. */
export function measured(face,quality,own=0){
 const a=angles(fromMatrix(face.matrix)),e=face.expression;
 return {yaw:a.yaw,pitch:a.pitch-own,roll:a.roll,...quality,mouth:e.jawOpen||0,smile:both(e,'mouthSmile'),eyes:both(e,'eyeBlink')};
}
/** Puts photos in the order front, left, right, whatever order they came in. `photos`: [{faces, ...measured()}], one or three. Returns {order, stop, warn}: numbers of the photos, and sentences. */
export function sort(photos){
 const stop=[],warn=[],at=i=>'Photo '+(i+1);
 photos.forEach((p,i)=>{
  if(p.faces===0)stop.push(at(i)+': no face was found. Use a clear photo of one face.');
  else if(p.faces>1)stop.push(at(i)+': there is more than one face. Cut the picture so that only one is left.');
 });
 if(stop.length)return {order:[],stop,warn};
 if(photos.length===1)return {order:[0],stop,warn};
 const order=photos.map((_,i)=>i).sort((a,b)=>Math.abs(photos[a].yaw)-Math.abs(photos[b].yaw)),[front,...rest]=order;
 if(photos.length!==3)stop.push('Use one photo from the front, or three: front, turned to the left and turned to the right.');
 else if(photos[rest[0]].yaw*photos[rest[1]].yaw>0&&Math.abs(photos[rest[0]].yaw)>=bounds.turned*.8)stop.push(at(rest[0])+' and '+at(rest[1]).toLowerCase()+' show the same side. Take one of them with the head turned the other way.');
 rest.sort((a,b)=>photos[b].yaw-photos[a].yaw); // The nose points to the right of the picture when the head turns to its left.
 return {order:[front,...rest],stop,warn};
}
/** Where photos belong. `list`: what read() told, `side`: the place they were given to, `taken`: which places are full. Returns [front, left, right], numbers in `list` or undefined. */
export function arrange(list,side,taken=[]){
 const kind=p=>p.faces!==1?null:Math.abs(p.yaw)<=(side&&side!=='front'?8:bounds.front)?0:p.yaw>0?1:2,out=[],want=['front','left','right'].indexOf(side);
 if(list.length===1){let k=kind(list[0]);if(want>=0&&(k===null||k!==want&&taken[k]))k=want;out[k??Math.max(0,[0,1,2].findIndex(i=>!taken[i]))]=0;return out}
 // Several: the straightest is the front, and of each side the one nearest to 45 degrees, which look like 38 at first.
 const order=list.map((_,i)=>i).filter(i=>list[i].faces===1),poor=(p,i)=>check(p,i).stop.length?1000:0,best=(pool,cost)=>pool.sort((a,b)=>cost(list[a])-cost(list[b]))[0];
 const front=best(order.filter(i=>list.length>=3||kind(list[i])===0),p=>Math.abs(p.yaw)+poor(p,0));if(front!==undefined)out[0]=front;
 for(const [k,s] of [[1,1],[2,-1]]){const i=best(order.filter(i=>i!==front&&list[i].yaw*s>0),p=>Math.abs(p.yaw*s-38)+poor(p,k));if(i!==undefined)out[k]=i}
 // Two of one side and none of the other: one of them may be a mirrored selfie. It goes to the empty place, where Flip helps.
 for(const [k,s] of [[1,-1],[2,1]])if(out[k]===undefined&&!taken[k]){const i=best(order.filter(i=>!out.includes(i)&&list[i].yaw*s>=bounds.turned),p=>Math.abs(p.yaw*s-38)+poor(p,k));if(i!==undefined)out[k]=i}
 return out;
}
/** Checks one photo for its place, 0 the front, 1 left, 2 right. `first` is the front photo, if there is one. */
export function check(p,i,first){
 const stop=[],warn=[],the='The '+photoOf[sides[i]],turn=Math.abs(p.yaw);
 if(p.size<bounds.size)stop.push(the+' shows the face too small. Go closer or use a larger picture.');
 if(p.inside<-.02)stop.push(the+' cuts off a part of the face.');
 // Very dark skin in ordinary light has a mean of 23 to 45, and the fit is as good there as on light skin.
 if(p.light<bounds.black)stop.push(the+' is too dark.');else if(p.light<bounds.dark)warn.push(the+' is rather dark. More light makes the face more certain.');
 else if(p.light>bounds.bright||p.light>128&&p.clipped>bounds.clipped)stop.push(the+' is too bright.');
 if(p.sharp<bounds.blur)stop.push(the+' is blurred. Take it again with more light or a steady hand.');else if(p.sharp<bounds.soft)warn.push(the+' is a little blurred.');
 if(i===0){if(turn>bounds.front)stop.push('None of the photos looks straight at the camera.')}
 else if(turn<bounds.turned)stop.push(the+' is not turned enough: about '+Math.round(turn)+' degrees. Turn the head halfway to the shoulder, about 45 degrees.');
 else if(turn>bounds.far)stop.push(the+' is turned too far: about '+Math.round(turn)+' degrees. About 45 degrees is best.');
 if(Math.abs(p.pitch)>24)warn.push(the+' is taken from far above or below. Hold the camera at the height of the eyes.');
 if(p.eyes>Math.max(bounds.eyes,(first?.eyes??0)+.15))warn.push(the+' shows closed or narrow eyes.');
 if(p.mouth>bounds.open+(i?0:.2))stop.push(the+' shows an open mouth. Close it and relax in every photo.');
 else if(i?first&&(p.mouth>first.mouth+bounds.mouth||p.smile>first.smile+bounds.smile):p.smile>.5)warn.push(moved(i));
 return {stop,warn};
}
/** Is a photo beyond the first three good enough to help? Nobody is told about those that are not. */
export function helps(p,first){const i=Math.abs(p.yaw)<=bounds.front?0:p.yaw>0?1:2,{stop,warn}=check(p,i,first);return !stop.length&&!warn.length}
/** Checks the first three photos in the order of sort(). */
export function judge(photos){const all=photos.slice(0,3).map((p,i)=>check(p,i,photos[0]));return {stop:all.flatMap(x=>x.stop),warn:all.flatMap(x=>x.warn)}}
export const little=(yaw,i)=>'The '+photoOf[sides[i]]+' is turned by only '+Math.round(Math.abs(yaw))+' degrees. With about 45 the depth is more certain.';
const moved=i=>'The '+photoOf[sides[i]]+' shows another expression than a relaxed face. Relax the face in every photo.';
/** After the fit: `views` of fitViews(), front first. A face that moved does not come to one shape. Two people who look alike do, so this can never prove that it is the same person. */
export function doubt(views){
 views=views.slice(0,3);const stop=[],warn=[],worst=Math.max(...views.map(v=>v.miss)),near=Math.min(...views.map(v=>v.far));
 if(worst>bounds.miss)stop.push('These photos do not fit one face. Use the same person with the same relaxed face in all three.');
 else if(worst>bounds.unsure)warn.push('The photos fit each other less well than usual. Is it the same person with the same relaxed face in all three?');
 // Lips that no closed, relaxed mouth explains: closed ones lay up to 1.0 mm beside the photo, open and pursed ones 1.9 to 3.4.
 views.forEach((v,i)=>{if(v.mouth>bounds.lips)warn.push(moved(i))});
 views.forEach((v,i)=>{if(i&&Math.abs(v.yaw)<bounds.enough)warn.push(little(v.yaw,i))});
 if(near<bounds.close)warn.push('The camera was only about '+Math.round(near/50)*5+' cm away, which bends a face. From 60 cm or more the result is better.');
 return {stop,warn};
}
