/* Human Studio Community · Original code © 2026 Bui Cong Nguyen · SolluxLabs.com
 * SPDX-License-Identifier: MPL-2.0
 * This Source Code Form is subject to the terms of the Mozilla Public
 * License, v. 2.0. If a copy of the MPL was not distributed with this
 * file, You can obtain one at https://mozilla.org/MPL/2.0/. */
// From photos to a fitted face: one from the front, or three with the head turned to both sides.
import {solve,after,verify} from './engine.js';
import {look,quality} from './looks.js';
import {sides,measured,sort,judge,helps,doubt} from './checks.js';
import {fromMatrix,angles} from './camera.js';
import {fitViews,front} from './views.js';
import {settle} from './lattice.js';
const refuse=reasons=>{throw Object.assign(Error(reasons[0]),{reasons})};
/** What one photo shows, before any fit. `faces` is the number of faces in it. */
export async function read(canvas,own){const seen=await look(canvas);return seen.length===1?{canvas,faces:1,...seen[0],...measured(seen[0],quality(canvas,seen[0].p),own)}:{canvas,faces:seen.length}}
/** After three photos this many others can follow, which make the result steadier. */
export const MOST=2;
/** `canvases`: three photos in any order, and maybe up to MOST others. `a`: a head from make(). `snap`: of solver(), `shoot`: camera() of views.js, both with the renderer of the page. `progress` gets a share from 0 to 1.
 * `pins`: for each photo the points moved by hand, see fitViews(). `clip`: the front photo is the first and comes from a clip, already measured. `check` throws when the person has stopped the fit.
 * Returns the row of solve() for the front photo with the freer shape in `row.c`. `row.single` is the fit to the front photo alone,
 * and `row.photos` tells about each photo that was used, the three main ones first: {photo: its place in `canvases`, side, yaw, pitch, roll, far (mm), miss (mm), pose}. `row.warn` are sentences for the person.
 * When photos cannot be used, the error has all `reasons`. */
export async function solveViews(canvases,a,{snap,shoot},progress=()=>{},{pins=[],clip=null,check=()=>{},...options}={}){
 a.reset();const [plain]=await look(shoot(a,front)),own=plain?angles(fromMatrix(plain.matrix)).pitch:0,all=[];
 for(const [i,c] of canvases.entries()){check();all.push({...await read(c,own),pins:pins[i]})}
 const {order,stop}=sort(all.slice(0,3));if(stop.length)refuse(stop);
 // Of those beyond the first three only good ones take part.
 for(let i=3;i<all.length&&order.length<3+MOST;i++)if(all[i].faces===1&&helps(all[i],all[order[0]]))order.push(i);
 const views=order.map(i=>all[i]),first=judge(views);if(first.stop.length)refuse(first.stop);
 const row=await solve(views[0].canvas,a,snap,n=>{check();progress(.05*n)},order[0]===0?clip:null);
 const fit=await fitViews(views,a,shoot,row,share=>progress(.2+.8*share),{...options,check}),last=doubt(fit.views);
 // Points moved by hand may well disagree with the photos.
 if(last.stop.length)if(pins.some(p=>p?.size))last.warn.push(...last.stop);else refuse(last.stop);
 row.single={c:row.c,after:row.after};row.c=fit.c;after(a,row,1,false);row.geo=verify(a);if(!row.geo.valid)refuse(['No clean surface came out of these photos. Take them again.']);row.after=await snap(a);
 row.photos=fit.views.map((v,i)=>({photo:order[i],side:sides[i]||(Math.abs(v.yaw)<15?'front':v.yaw>0?'left':'right'),...v}));
 row.warn=[...first.warn,...last.warn];row.log=fit.log;row.sides=fit.sides;
 return row;
}
// How much of the usual depth a face gets. The mean of people is right on average, but every person differs from it: on pictures of heads of known shape
// all of it brought some flat noses 5 mm too far forward. With the half, the tip of the nose of 23 new heads was 3.5 mm off on average instead of 5.9,
// at worst 1.8 mm more than without it, and no face as a whole became more than .2 mm worse.
export const SHARE=.5;
/** After solve(): one photo does not show how far nose and chin come forward. The settings of its fit stay, and the free shape adds a part of what is usual for people and
 * fits the photo, see people.js. It goes into `row.c`, but only as a clean surface. Returns what is known about the photo, as in solveViews(). */
export async function deepen(canvas,a,row,shoot,progress,{check=()=>{},...options}={}){
 const view=await read(canvas),own={...options,check};if(view.faces!==1)return null;let more={rounds:3};
 const fit=await fitViews([view],a,shoot,row,share=>progress(.7*share),{...own,sides:0,people:.25,count:1,rounds:4}).catch(e=>{check();console.error(e);return null});
 if(fit){
  const c={...row.c,views:settle(fit.c.views.map(v=>v*SHARE))};after(a,{...row,c},1,false);const geo=verify(a);
  if(geo.valid){Object.assign(row,{c,geo,usual:true});more={rounds:1,count:1,known:fit.known,start:{c,poses:[fit.views[0].pose]}}}
 }
 const {views:[v]}=await fitViews([view],a,shoot,row,share=>progress(fit?.7+.3*share:share),{...own,...more,still:true});return {photo:0,side:'front',...v};
}
