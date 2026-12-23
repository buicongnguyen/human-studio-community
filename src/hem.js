/* Human Studio Community · © 2026 Bui Cong Nguyen · SolluxLabs.com
 * SPDX-License-Identifier: MPL-2.0 */
import * as T from 'three';
import {bounds} from './body.js';
import {shadeSmooth} from './seams.js';

// Stretch the bottom 16 cm, then drape over the fitted waistband. Polar
// samples follow the shorts' height and hip width, not a fixed waist size.
// `loose` is 1 for the hanging tank and less for a tee that sits closer.
export function drape(top,shorts,scale,loose=1){
 const a=top.attributes.position,b=shorts.attributes.position;
 const low=top.boundingBox.min.y,high=shorts.boundingBox.max.y;
 // Directions in 64 sectors. Only shorts within 31 degrees can touch a point.
 const rings=Array.from({length:64},()=>[]),z0=.022*scale;
 const sector=(x,z)=>Math.floor((Math.atan2(z,x)/Math.PI+1)*32)&63;
 for(let i=0;i<b.count;i++){
   const y=b.getY(i),x=b.getX(i),z=b.getZ(i)-z0,r=Math.hypot(x,z);
   if(y>=low-.095*scale&&r>.05)rings[sector(x,z)].push([x/r,z/r,y,r]);
 }
 for(let i=0;i<a.count;i++){
   const x=a.getX(i),z=a.getZ(i)-z0;
   const h=(a.getY(i)-low)/scale;
   if(h>=.175)continue;
   const y=a.getY(i)-.05*loose*scale*(1-T.MathUtils.smoothstep(h,.022,.175));
   const r=Math.hypot(x,z);
   if(!r)continue;
   let outside=r;
   const mid=sector(x,z);
   for(let k=mid-6;k<=mid+6;k++)for(const [u,v,yy,d] of rings[k&63]){
     const cos=(x*u+z*v)/r;
     if(cos<.86)continue;
     outside=Math.max(outside,d+.015*loose*scale-.36*scale*(1-cos)-.32*Math.abs(yy-y));
   }
   const ratio=1+(outside/r-1)*(1-T.MathUtils.smoothstep(y,high,high+.081*scale));
   const back=(1-T.MathUtils.smoothstep(Math.abs(x),.013,.064))*T.MathUtils.smoothstep(-z,.055,.1);
   const blend=1-T.MathUtils.smoothstep(h,.053,.175);
   a.setXYZ(i,x*ratio*(1+.012*loose*blend),y,z0+z*ratio-.024*loose*scale*back*blend);
 }
 a.needsUpdate=true;shadeSmooth(top);bounds(top);
}
