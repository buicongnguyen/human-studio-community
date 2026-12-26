/* Human Studio Community · Original code © 2026 Bui Cong Nguyen · SolluxLabs.com
 * SPDX-License-Identifier: MPL-2.0
 * This Source Code Form is subject to the terms of the Mozilla Public
 * License, v. 2.0. If a copy of the MPL was not distributed with this
 * file, You can obtain one at https://mozilla.org/MPL/2.0/. */
// The fitted face laid over each photo, in the pose of that photo. Points of it can be dragged to where they belong; the next fit then follows them.
import {trace,spline} from './measure.js';
import {after} from './engine.js';
import {W,H,SCALE} from './views.js';
const parts=/^mesh_(head|eyes|cornea|brows-|lashes-)/,names={front:'Front',left:'Left 45°',right:'Right 45°'};
// The points to drag, by their number in the face model.
export const handles={152:'Chin',172:'Jaw',397:'Jaw',234:'Cheek',454:'Cheek',61:'Corner of the mouth',291:'Corner of the mouth',0:'Upper lip',17:'Lower lip',4:'Tip of the nose',98:'Side of the nose',327:'Side of the nose',168:'Bridge of the nose',
 33:'Corner of the eye',133:'Corner of the eye',263:'Corner of the eye',362:'Corner of the eye',105:'Brow',334:'Brow'};
const REACH=8,MOST=15; // Millimetres: how wide a dragged point takes its neighbours along, and how far it goes.
/** How far each mark moves when some were dragged. `moves`: Map from the number of a mark to its way in mm. Returns a Map to [x, y, share]: the place in mm where it belongs and how sure this is. */
export function follow({marks,front},moves){
 const out=new Map();if(!moves.size)return out;
 marks.forEach(([x,y],i)=>{
  let sum=0,most=0,dx=0,dy=0;
  for(const [k,[a,b]] of moves){const near=i===k?1:front[i]?Math.exp(-((x-marks[k][0])**2+(y-marks[k][1])**2)/(2*REACH**2)):0;sum+=near;most=Math.max(most,near);dx+=near*a;dy+=near*b}
  if(most>.03)out.set(i,[x+most*dx/sum,y+most*dy/sum,most]);
 });
 return out;
}
/** The same for fitViews(): the place on the skin, and where it belongs in pixels of the photo. */
export const pinned=({on,marks,skin,places},i,x,y,share)=>[on.s*(skin[i][0]+x-marks[i][0])+on.x,on.s*(skin[i][1]+y-marks[i][1])+on.y,share,places[i]];
/** The part of the page with the id "over". `again` starts a fit that follows the moved points. */
export function overlay({again}){
 const box=document.getElementById('over');
 const $=id=>box.querySelector('#'+id);let views=[],active=false;
 const paint=v=>{
  const g=v.canvas.getContext('2d'),{s,x,y}=v.on,k=SCALE/s,at=([a,b])=>[W/2+a*SCALE,H/2+b*SCALE],to=follow(v,v.moves);
  const place=i=>at(to.get(i)||v.marks[i]);
  g.setTransform(1,0,0,1,0,0);g.globalAlpha=1;g.fillStyle='#232832';g.fillRect(0,0,W,H);
  g.setTransform(k,0,0,k,W/2-x*k,H/2-y*k);g.imageSmoothingQuality='high';g.drawImage(v.photo,0,0);g.setTransform(1,0,0,1,0,0);
  g.globalAlpha=1-$('veil').value/100;g.drawImage(v.face,0,0);g.globalAlpha=1;
  if($('traces').checked)for(const [key,ids] of Object.entries(trace)){
   const line=ids.map(place),n=8*ids.length;let pen=false;g.beginPath();
   // Only what faces the camera: the far side of a turned face is a guess.
   for(let j=0;j<=n;j++){const i=ids[Math.round(j/n*(ids.length-1))],p=spline(line,j/n);if(!v.front[i]&&v.side!=='front'){pen=false;continue}g[pen?'lineTo':'moveTo'](...p);pen=true}
   g.lineWidth=4;g.strokeStyle='#0a161890';g.stroke();g.lineWidth=2;g.strokeStyle=/Lip|seam/.test(key)?'#ffe29b':'#74ffe0';g.stroke();
  }
  for(const [i,dot] of v.dots){const [a,b]=place(i);dot.style.left=100*a/W+'%';dot.style.top=100*b/H+'%';dot.classList.toggle('moved',v.moves.has(i))}
 };
 const sync=()=>{const any=views.some(v=>v.moves.size),kept=views.some(v=>v.pins?.size);$('moved').hidden=!views.some(v=>v.dots.size);$('refit').disabled=active||!any;$('unmove').disabled=active||!any&&!kept};
 function drag(v){
  let held=null;
  const shift=(i,x,y)=>{const n=Math.hypot(x,y),k=n>MOST?MOST/n:1;v.moves.set(i,[x*k,y*k]);paint(v);sync()};
  v.frame.addEventListener('pointerdown',e=>{
   if(active||held||e.button||!e.target.dataset?.mark)return;
   // The areas for a finger overlap. The nearest point is meant.
   const r=v.frame.getBoundingClientRect(),mm=W/SCALE/r.width;let best,d=1e9;
   for(const [i,dot] of v.dots){const q=dot.getBoundingClientRect(),n=Math.hypot(q.left+q.width/2-e.clientX,q.top+q.height/2-e.clientY);if(n<d){d=n;best=i}}
   held={i:best,id:e.pointerId,x:e.clientX,y:e.clientY,from:v.moves.get(best)||[0,0],mm};v.frame.setPointerCapture(e.pointerId);v.dots.get(best).focus();e.preventDefault();
  });
  v.frame.addEventListener('pointermove',e=>{if(held?.id===e.pointerId&&Math.hypot(e.clientX-held.x,e.clientY-held.y)>2)shift(held.i,held.from[0]+(e.clientX-held.x)*held.mm,held.from[1]+(e.clientY-held.y)*held.mm)});
  for(const end of ['pointerup','pointercancel'])v.frame.addEventListener(end,e=>{if(held?.id===e.pointerId)held=null});
  v.frame.addEventListener('keydown',e=>{
   const way={ArrowLeft:[-.5,0],ArrowRight:[.5,0],ArrowUp:[0,-.5],ArrowDown:[0,.5]}[e.key],i=+e.target.dataset?.mark;if(!way||active||!v.dots.has(i))return;
   e.preventDefault();const [x,y]=v.moves.get(i)||[0,0];shift(i,x+way[0],y+way[1]);
  });
 }
 // What was moved now goes on top of what earlier fits already followed. In pixels of the photo, so that it stays right when the head moves.
 const pins=()=>{const out=[];for(const v of views){const all=new Map(v.pins);for(const [i,[x,y,share]] of follow(v,v.moves))if(share>=(all.get(i)?.[2]||0)*.5)all.set(i,pinned(v,i,x,y,share));out[v.number]=all}return out};
 $('veil').oninput=$('traces').onchange=()=>views.forEach(paint);
 $('refit').onclick=()=>again(pins());$('unmove').onclick=()=>{const kept=views.some(v=>v.pins?.size);for(const v of views){v.moves.clear();v.pins=null;paint(v)}sync();if(kept)again([])};
 return {
  /** `canvases`: the photos, `pins` what this fit already followed. */
  show(row,a,shoot,canvases,pins=[]){
   after(a,row,1,true);
   views=row.photos.slice(0,3).map(p=>{
    const face=document.createElement('canvas'),canvas=document.createElement('canvas'),frame=document.createElement('div'),figure=document.createElement('figure'),title=document.createElement('figcaption');
    face.width=canvas.width=W;face.height=canvas.height=H;const g=face.getContext('2d'),end=H/2+(p.marks[152][1]+8)*SCALE,fade=g.createLinearGradient(0,end,0,end+22*SCALE);
    g.drawImage(shoot(a,p.pose,false,parts),0,0);
    // The neck belongs to the body, which does not follow a photo.
    fade.addColorStop(0,'#0000');fade.addColorStop(1,'#000');g.globalCompositeOperation='destination-out';g.fillStyle=fade;g.fillRect(0,end,W,H);
    title.textContent=names[p.side];frame.className='laid';frame.append(canvas);figure.append(frame,title);
    const v={...p,photo:canvases[p.photo],canvas,face,frame,figure,moves:new Map(),dots:new Map(),pins:pins[p.photo]};v.number=p.photo;
    if(row.photos.length>2)for(const [k,name] of Object.entries(handles))if(p.front[k]&&[...v.dots.keys()].every(j=>Math.hypot(p.marks[k][0]-p.marks[j][0],p.marks[k][1]-p.marks[j][1])>5)){const dot=document.createElement('button');dot.className='dot';dot.dataset.mark=k;dot.title=name;dot.setAttribute('aria-label',name);frame.append(dot);v.dots.set(+k,dot)}
    drag(v);return v;
   });
   $('overHelp').textContent=views.length===3?'Drag a point to where it belongs in the photo, then fit again. The face follows a part of the way, since the photos count too. The arrow keys move a chosen point as well.':'With three photos you can also drag points of the face to where they belong.';
   $('overs').replaceChildren(...views.map(v=>v.figure));box.hidden=false;views.forEach(paint);sync();
  },
  busy(on){active=on;sync()},
  clear(){views=[];$('overs').replaceChildren();box.hidden=true}
 };
}
