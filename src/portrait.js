/* Human Studio Community · Original code © 2026 Bui Cong Nguyen · SolluxLabs.com
 * SPDX-License-Identifier: MPL-2.0
 * This Source Code Form is subject to the terms of the Mozilla Public
 * License, v. 2.0. If a copy of the MPL was not distributed with this
 * file, You can obtain one at https://mozilla.org/MPL/2.0/. */
import {portraitFit} from './face-measure.js';
export {portraitFit};
// Sample the inside of each cheek on the unmarked image. Reject conflicting
// swatches (side light, hair, hand) rather than tinting the whole character.
export function cheekTone(ctx,[a,b,l,r]){
 const d=Math.hypot(b.x-a.x,b.y-a.y),radius=Math.max(1,Math.round(.07*d));
 const sides=[l,r].map((p,i)=>{
  const x=Math.round(p.x*.32+[a,b][i].x*.68),y=Math.round(p.y*.32+[a,b][i].y*.68+.31*d);
  const data=ctx.getImageData(x-radius,y-radius,2*radius,2*radius).data,colors=[];
  for(let j=0;j<data.length;j+=4){
   const [r,g,b,a]=data.subarray(j,j+4);
   if(a>240&&g>13&&g<247&&r>=b*.89)colors.push([r,g,b]);
  }
  if(colors.length<data.length/8)return null;
  return colors.sort((a,b)=>a[1]-b[1])[Math.floor(colors.length/2)];
 });
 if(sides.includes(null)||sides[0].some((v,k)=>Math.abs(v-sides[1][k])>48))return;
 return '#'+sides[0].map((v,i)=>Math.round((v+sides[1][i])/2).toString(16).padStart(2,'0')).join('');
}
export function photoPreview($,current,apply){
 const file=$('portraitFile'),box=$('portraitBox'),canvas=$('portraitCanvas'),ctx=canvas.getContext('2d');
 const steps=['Left pupil (your left)','Right pupil','Left outer cheek below the eye','Right outer cheek at the same height','Bottom of chin'];
 let image,points=[],owner;
 function paint(){
  ctx.drawImage(image,0,0,canvas.width,canvas.height);
  for(const p of points){
   ctx.beginPath();ctx.arc(p.x,p.y,canvas.width*.009,0,2*Math.PI);
   ctx.strokeStyle='#59ffda';ctx.lineWidth=canvas.width*.004;ctx.stroke();
  }
  const ready=points.length===5&&portraitFit(points);
  $('portraitStep').textContent=steps[points.length]||(ready?'Ready · press Apply fit.':'Check point order and face angle. Undo to retry.');
  $('portraitApply').disabled=!ready;$('portraitUndo').disabled=!points.length;
 }
 $('portraitPick').onclick=()=>{owner=current();file.click()};
 $('portraitReset').onclick=()=>apply(null);
 file.onchange=async()=>{
  const photo=file.files[0];file.value='';
  if(!photo)return;
  try{
   if(photo.size>16000000||!/^image\/(jpeg|png|webp)$/.test(photo.type))throw Error();
   image=await createImageBitmap(photo);
   if(current()!==owner){image.close();return}
   const scale=Math.min(1,1400/Math.max(image.width,image.height));
   canvas.width=image.width*scale;canvas.height=image.height*scale;
   points=[];paint();box.showModal();
  }catch{$('status').textContent='Choose a JPEG, PNG or WebP portrait under 16 MB.'}
 };
 canvas.onclick=e=>{
  if(points.length===5)return;
  const r=canvas.getBoundingClientRect();
  points.push({x:(e.clientX-r.left)*canvas.width/r.width,y:(e.clientY-r.top)*canvas.height/r.height});paint();
 };
 $('portraitUndo').onclick=()=>{points.pop();paint()};
 $('portraitCancel').onclick=()=>box.close();
 $('portraitApply').onclick=()=>{
  const fit=current()===owner&&points.length===5&&portraitFit(points);
  let unread=false;
  if(fit){
   if($('matchSkin').checked){
    ctx.drawImage(image,0,0,canvas.width,canvas.height);
    const skin=cheekTone(ctx,points);if(skin)fit.skin=skin;else unread=true;
   }
   apply(fit,unread);
  }
  box.close();
 };
 box.onclose=()=>{image?.close();image=null;points=[];canvas.width=1};
}
