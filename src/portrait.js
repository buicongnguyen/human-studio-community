/* Human Studio Community · Original code © 2026 Bui Cong Nguyen · SolluxLabs.com
 * SPDX-License-Identifier: MPL-2.0
 * This Source Code Form is subject to the terms of the Mozilla Public
 * License, v. 2.0. If a copy of the MPL was not distributed with this
 * file, You can obtain one at https://mozilla.org/MPL/2.0/. */
export function portraitFit([a,b,l,r,c]){
 const dx=b.x-a.x,dy=b.y-a.y,d=dx*dx+dy*dy;
 const x=p=>((p.x-a.x)*dx+(p.y-a.y)*dy)/d;
 const y=p=>((p.y-a.y)*dx-(p.x-a.x)*dy)/d;
 const width=x(r)-x(l),height=y(c);
 if(!(dx>10&&Math.abs(dy)<dx*.45&&width>1.6&&width<2.9&&height>1.15&&height<2.25&&
   x(l)<-.2&&x(r)>1.2&&Math.abs(x(c)-.5)<.32&&[l,r].every(p=>y(p)>-.15&&y(p)<.95)))return null;
 const limit=v=>Math.min(.065,Math.max(-.065,v));
 return {width:limit(.55*(width/2.16-1)),length:limit(.5*(height/1.65-1))};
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
  $('portraitStep').textContent=steps[points.length]||(ready?'Ready · approximate cheek width and chin height':'Check point order and face angle. Undo to retry.');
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
 $('portraitApply').onclick=()=>{if(current()===owner&&points.length===5&&portraitFit(points))apply(portraitFit(points));box.close()};
 box.onclose=()=>{image?.close();image=null;points=[];canvas.width=1};
}
