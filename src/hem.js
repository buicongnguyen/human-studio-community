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
// The skin at a waistband follows the hips and thighs like the cloth on it, or
// a strong step pushes one through the other. Both are in bind pose here.
export function follow(skin,cloth){
 const {position:p,skinIndex:b,skinWeight:w}=skin.attributes,q=cloth.attributes.position,{skinIndex:cb,skinWeight:cw}=cloth.attributes;
 if(!cloth.boundingBox)cloth.computeBoundingBox();
 const top=cloth.boundingBox.max.y,low=top-.2,high=top+.045,near=[];
 for(let i=0;i<q.count;i++)if(q.getY(i)>low-.03)near.push(i);
 for(let i=0;i<p.count;i++){
  const x=p.getX(i),y=p.getY(i),z=p.getZ(i);
  if(y<low||y>high||Math.abs(x)>.21)continue;
  // The band is not level, so measure from the cloth and not from its top.
  const best=near.map(j=>[(q.getX(j)-x)**2+(q.getY(j)-y)**2+(q.getZ(j)-z)**2,j]).sort((a,b)=>a[0]-b[0]).slice(0,4);
  const share=(1-T.MathUtils.smoothstep(Math.sqrt(best[0][0]),.012,.06))*T.MathUtils.smoothstep(y,low,low+.05);
  if(!share)continue;
  const sum=new Map(),add=(bone,v)=>v&&sum.set(bone,(sum.get(bone)||0)+v);
  let all=0;for(const n of best)all+=n[2]=1/(n[0]+1e-6);
  for(let k=0;k<4;k++){add(b.getComponent(i,k),w.getComponent(i,k)*(1-share));for(const [,j,part] of best)add(cb.getComponent(j,k),cw.getComponent(j,k)*share*part/all)}
  const list=[...sum].sort((a,b)=>b[1]-a[1]).slice(0,4),total=list.reduce((s,v)=>s+v[1],0);
  for(let k=0;k<4;k++){b.setComponent(i,k,list[k]?.[0]??0);w.setComponent(i,k,(list[k]?.[1]??0)/total)}
 }
 b.needsUpdate=w.needsUpdate=true;
}
