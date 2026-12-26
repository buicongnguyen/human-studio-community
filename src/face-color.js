/* Human Studio Community · Original code © 2026 Bui Cong Nguyen · SolluxLabs.com
 * SPDX-License-Identifier: MPL-2.0
 * This Source Code Form is subject to the terms of the Mozilla Public
 * License, v. 2.0. If a copy of the MPL was not distributed with this
 * file, You can obtain one at https://mozilla.org/MPL/2.0/. */
import {TextureSource} from 'three';
import {releaseImage} from './finish.js';
import {rgb,luma,clamp,ramp,paintSkin} from './skin-color.js';
export {paintSkin};

// Ready-made natural colors. One tap each, instead of an open color picker.
export const palettes={
 skin:{'Milk white':'#f6ddd2','Rosy white':'#f5d6ce',Ivory:'#f3d9c4',Porcelain:'#f4d6c8',Fair:'#f0c9ae',Light:'#e6b594','Light olive':'#dab389',Medium:'#d39a6c',Tan:'#bb8457',Deep:'#946042',Rich:'#6d4630',Deepest:'#4a3126'},
 iris:{'Dark brown':'#4a2412',Brown:'#66391c','Light brown':'#8a5a34',Amber:'#a8752e',Hazel:'#7d6a3a',Green:'#5b7a4c',Grey:'#7d8790',Blue:'#4a719c','Light blue':'#7a9fbf'},
 lips:{Rose:'#c4767a',Coral:'#dd7462',Red:'#b3262f',Berry:'#8a2f4a'},
 blush:{Pink:'#e8909c',Peach:'#ec9d78',Rose:'#cf7276'}
};
// The iris and the pupil. The fibers keep their light and dark, and the pupil stays black.
const discs=[[360.5,152.5],[147.5,363.5]];
export function paintIris(data,w,hex){
 const s=w/512,c=rgb(hex).map(v=>.7*v),R=68*s; // The eye is lit more than the swatch shows.
 for(const [cx,cy] of discs){
  const ring=[];let sum=0,total=0;
  for(let y=Math.floor(cy*s-R);y<=cy*s+R;y++)for(let x=Math.floor(cx*s-R);x<=cx*s+R;x++){
   const r=Math.hypot(x-cx*s,y-cy*s)/s,i=4*(y*w+x),l=luma(data[i],data[i+1],data[i+2]);
   // The dark rim is not the same width all around. The white next to it is much lighter.
   const t=Math.max(ramp((59.5-r)/4.5),ramp((67.5-r)/4)*ramp((122-l)/25));
   if(!t)continue;
   ring.push([i,t,l]);if(r>17&&r<55){sum+=l;total++}
  }
  for(const [i,t,l] of ring){
   const f=clamp(l*total/sum,0,2)**.8;
   for(let k=0;k<3;k++)data[i+k]+=t*(c[k]*f-data[i+k]);
  }
 }
}
function painted(map,old,paint){
 const {width:w,height:h}=map.image,canvas=old?.image.getContext?old.image:document.createElement('canvas');
 if(canvas!==old?.image){canvas.width=w;canvas.height=h}
 const ctx=canvas.getContext('2d',{willReadFrequently:true});
 if(!ctx)return null;
 ctx.drawImage(map.image,0,0);
 const pixels=ctx.getImageData(0,0,w,h);
 if(!pixels?.data)return null;
 paint(pixels.data,w);ctx.putImageData(pixels,0,0);
 // Redraw the same canvas on the next choice. A full skin map takes 16 MB.
 const next=old||map.clone();
 if(!old)next.source=new TextureSource(canvas);
 else if(old.image!==canvas){releaseImage(old.image);old.image=canvas}
 next.needsUpdate=true;
 return next;
}
// Paint copies of the finished maps, so the original is always one tap away.
export function facePainter(model,kit,tone){
 const slots={},keyOf=({skin,lips,blush})=>skin||lips||blush?[skin,lips,blush].join():'';
 function show(slot,names,key,paint){
  const materials=names.map(n=>model.getObjectByName(n)?.material).filter(m=>m?.map);
  if(!materials.length)return;
  const now=slots[slot]??={key:'',map:materials[0].map,next:null};
  if(now.key===key)return;
  const next=key?painted(now.map,now.next,paint):null;
  if(key&&!next)return;
  now.key=key;
  for(const m of materials)m.map=next||now.map;
  if(next)now.map.dispose(); // Frees the graphics copy only. The picture stays for the way back.
  else if(now.next){now.next.dispose();releaseImage(now.next.image)}
  now.next=next;
 }
 const look=style=>{
  const {iris}=style,base=tone();
  if(base)show('skin',['mesh_head','mesh_body'],keyOf(style),(d,w)=>paintSkin(d,w,style,base,kit));
  if(base)show('iris',['mesh_eyes'],iris||'',(d,w)=>paintIris(d,w,iris));
 };
 /** The skin before any color, for the fine skin, which puts a picture of its own there. */
 look.skin={
  get image(){return slots.skin?.map.image},
  /** The picture with the colors on it, if there are any. */
  get shown(){return slots.skin?.next?.image},
  /** The colors that are on it, in one word. */
  get key(){return slots.skin?.key},
  keyOf,
  /** `ready` is the new picture with the present colors on it. Gives back the picture from before. `keep`: somebody else has
   *  use for the one with the colors, so it is not closed. */
  put(image,ready,keep){
   const now=slots.skin,old=now.map.image;now.map.image=image;now.map.needsUpdate=true;
   if(now.next){if(!keep)releaseImage(now.next.image);now.next.image=ready;now.next.needsUpdate=true}
   return old;
  }
 };
 return look;
}
