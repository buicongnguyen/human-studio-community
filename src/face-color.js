/* Human Studio Community · Original code © 2026 Bui Cong Nguyen · SolluxLabs.com
 * SPDX-License-Identifier: MPL-2.0
 * This Source Code Form is subject to the terms of the Mozilla Public
 * License, v. 2.0. If a copy of the MPL was not distributed with this
 * file, You can obtain one at https://mozilla.org/MPL/2.0/. */
import {TextureSource} from 'three';
import {releaseImage,legMask} from './finish.js';

// Ready-made natural colors. One tap each, instead of an open color picker.
export const palettes={
 skin:{'Milk white':'#f6ddd2','Rosy white':'#f5d6ce',Ivory:'#f3d9c4',Porcelain:'#f4d6c8',Fair:'#f0c9ae',Light:'#e6b594','Light olive':'#dab389',Medium:'#d39a6c',Tan:'#bb8457',Deep:'#946042',Rich:'#6d4630',Deepest:'#4a3126'},
 iris:{'Dark brown':'#4a2412',Brown:'#66391c','Light brown':'#8a5a34',Amber:'#a8752e',Hazel:'#7d6a3a',Green:'#5b7a4c',Grey:'#7d8790',Blue:'#4a719c','Light blue':'#7a9fbf'},
 lips:{Rose:'#c4767a',Coral:'#dd7462',Red:'#b3262f',Berry:'#8a2f4a'},
 blush:{Pink:'#e8909c',Peach:'#ec9d78',Rose:'#cf7276'}
};
// The lightest tones are smooth as well: spots, pores and small shadows fade. 1 leaves nothing of them.
const calm={'#f6ddd2':.7,'#f5d6ce':.7,'#f3d9c4':.7};
const rgb=hex=>[1,3,5].map(i=>parseInt(hex.slice(i,i+2),16));
const luma=(r,g,b)=>.3*r+.6*g+.1*b;
const clamp=(v,a,b)=>Math.min(b,Math.max(a,v));
const ramp=t=>{t=clamp(t,0,1);return t*t*(3-2*t)};

// Every character uses the same skin layout. `base` is the cheek color of its own map,
// `full` the height of its lips compared with the others, `stubble` a map with a shaved hairline.
// Brightness moves to the new tone. What is redder or paler than the cheek, like lips,
// nails and palms, stays so by the same share.
export function paintSkin(data,w,{skin,lips,blush},base,{lips:full=1,stubble=false}={}){
 const to=skin?rgb(skin):base,from=luma(...base),goal=luma(...to);
 if(skin){
  const gain=goal/from,keep=clamp(gain,.4,1.2);
  if(stubble&&gain>1)shave(data,w,base,from,clamp((gain-1)/.3,0,1));
  // Lifting a dark map as it is would turn its fine shading into blotches.
  const power=1-.4*clamp((gain-1)/1.5,0,1),room=Math.max(.02,Math.min(1.7,251/Math.max(...to)-1));
  const level=Float32Array.from({length:256},(_,v)=>{
   const q=v/from;
   // Stubble and the line between the lips stay dark.
   return q<=1?q**(power+(1-power)*ramp((.75-q)/.4)):1+room*(1-Math.exp((1-q)/room));
  });
  // Small steps around the tone of the cheek become smaller. Lips, nails and the line of a fold are far from it.
  const smooth=calm[skin]||0;
  const h=data.length/4/w;
  if(smooth)for(let v=0;v<256;v++){const d=level[v]-1;level[v]=1+d*(1-smooth*(1-ramp((Math.abs(v/from-1)-.12)/.3)))}
  for(let i=0;i<data.length;i+=4){
   let l=luma(data[i],data[i+1],data[i+2]),hue=keep;const q=l/from,p=i/4,leg=smooth?legMask(p%w/w,Math.floor(p/w)/h):0;
   // Knees are red and dark in the map. On light smooth legs they would be spots.
   if(leg&&l<from)l+=.6*leg*(from-l);
   const f=level[Math.round(l)];
   if(smooth){const far=Math.hypot(data[i]-base[0]*q,data[i+1]-base[1]*q,data[i+2]-base[2]*q);hue*=1-smooth*(1-ramp((far-8)/22));if(far>8)hue*=1-.85*leg}
   for(let k=0;k<3;k++)data[i+k]=to[k]*f+hue*(data[i+k]-base[k]*q);
  }
 }
 // Lips of a dark map are close to gray. On much lighter skin they need some red.
 const pink=skin&&!lips?.8*clamp((goal/from-1.15)/.6,0,1):0;
 if(!lips&&!blush&&!pink)return;
 // The face lies on its side in the map: x runs up, y runs from the eyes to the chin.
 const s=w/2048,area=(x0,x1,y0,y1,paint)=>{
  for(let x=Math.ceil(x0*s);x<=x1*s;x++)for(let y=Math.ceil(y0*s);y<=y1*s;y++)
   paint(4*((Math.round(1058*s)-x)*w+Math.round(1716*s)+y),Math.abs(x/s),y/s);
 };
 if(blush){
  const c=rgb(blush),own=luma(...c),most=.3+.35*clamp(1-goal/190,0,1);
  area(-166,166,28,128,(i,a,y)=>{
   const t=most*ramp(1-((a-96)/60)**2-((y-72)/46)**2);
   if(!t)return;
   const l=.97*luma(data[i],data[i+1],data[i+2])/own;
   for(let k=0;k<3;k++)data[i+k]+=t*(c[k]*l-data[i+k]);
  });
 }
 if(lips||pink){
  const mask=(a,y)=>{
   const t=a/48,seam=140+1.5*t,edge=full*(y<seam?18+5*Math.exp(-(((a-12)/10)**2)):35);
   return ramp((1-(t*t+((y-seam)/edge)**2))/.4);
  };
  let sum=0,total=0;
  area(-48,48,100,196,(i,a,y)=>{const t=mask(a,y);sum+=t*luma(data[i],data[i+1],data[i+2]);total+=t});
  const own=sum/total,shade=.5+.5*clamp(goal/190,0,1),c=lips?rgb(lips).map(v=>v*shade):to.map((v,k)=>v*[.86,.68,.67][k]);
  area(-48,48,100,196,(i,a,y)=>{
   const t=(pink||.78)*mask(a,y);
   if(!t)return;
   const f=clamp(luma(data[i],data[i+1],data[i+2])/own,.35,1.45);
   for(let k=0;k<3;k++)data[i+k]+=t*(c[k]*f-data[i+k]);
  });
 }
}
// Shaved hair is painted a little below the hairline too. On a lighter tone it looked like a
// dirty patch at the temples. Outline of the bare skin: angle around the eyes, distance.
const outline=[[-90,162],[-59,186],[-44,221],[-39,221],[-23,190],[8,226]];
function shave(data,w,base,from,amount){
 const s=w/2048;
 for(let x=Math.ceil(-245*s);x<=245*s;x++)for(let y=Math.ceil(-245*s);y<=50*s;y++){
  const a=Math.abs(x/s),b=y/s,r=Math.hypot(a,b);
  if(r<122||r>245)continue;
  const angle=Math.atan2(b,a)*180/Math.PI;
  let k=1;while(k<outline.length-1&&angle>outline[k][0])k++;
  const [[a0,r0],[a1,r1]]=[outline[k-1],outline[k]],edge=r0+(r1-r0)*clamp((angle-a0)/(a1-a0),0,1);
  const t=amount*ramp((r-122)/20)*ramp((edge+18-r)/18)*ramp((12-angle)/14);
  if(!t)continue;
  const i=4*((Math.round(1058*s)-x)*w+Math.round(1716*s)+y),q=luma(data[i],data[i+1],data[i+2])/from;
  if(q>=.98)continue;
  const l=1-(1-q)*.12;
  for(let c=0;c<3;c++)data[i+c]+=t*(base[c]*l-data[i+c]);
 }
}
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
 const {width:w,height:h}=map.image,canvas=old?.image||document.createElement('canvas');
 if(!old){canvas.width=w;canvas.height=h}
 const ctx=canvas.getContext('2d',{willReadFrequently:true});
 if(!ctx)return null;
 ctx.drawImage(map.image,0,0);
 const pixels=ctx.getImageData(0,0,w,h);
 if(!pixels?.data)return null;
 paint(pixels.data,w);ctx.putImageData(pixels,0,0);
 // Redraw the same canvas on the next choice. A full skin map takes 16 MB.
 const next=old||map.clone();
 if(!old)next.source=new TextureSource(canvas);
 next.needsUpdate=true;
 return next;
}
// Paint copies of the finished maps, so the original is always one tap away.
export function facePainter(model,kit,tone){
 const slots={};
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
 return style=>{
  const {skin,lips,blush,iris}=style,base=tone();
  if(base)show('skin',['mesh_head','mesh_body'],skin||lips||blush?[skin,lips,blush].join():'',(d,w)=>paintSkin(d,w,style,base,kit));
  if(base)show('iris',['mesh_eyes'],iris||'',(d,w)=>paintIris(d,w,iris));
 };
}
