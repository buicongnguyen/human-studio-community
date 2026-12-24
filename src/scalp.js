/* Human Studio Community · Original code © 2026 Bui Cong Nguyen · SolluxLabs.com
 * SPDX-License-Identifier: MPL-2.0
 * This Source Code Form is subject to the terms of the Mozilla Public
 * License, v. 2.0. If a copy of the MPL was not distributed with this
 * file, You can obtain one at https://mozilla.org/MPL/2.0/. */
import {Ray,Vector3} from 'three';

// The flat pieces of the simplified short hair cut through the skull, and the scalp showed
// between them. The hair has the right outline, so move the covered scalp in, not the hair out.
// `center` is inside the head at the height of the eyes. Returns one offset per coordinate.
export function tuckScalp(p,index,hair,hairIndex,center,{gap=.0015,deep=.016}={}){
 const at=(a,i)=>new Vector3(a[3*i],a[3*i+1],a[3*i+2]),ray=new Ray(),hit=new Vector3();
 const pieces=[];
 for(let i=0;i<hairIndex.length;i+=3){
  const t=[0,1,2].map(k=>at(hair,hairIndex[i+k])),mid=t[0].clone().add(t[1]).add(t[2]).divideScalar(3);
  pieces.push({t,mid,size:Math.max(...t.map(v=>v.distanceTo(mid)))+.03});
 }
 // The whole crown, and lower down only the skull behind the ears. Never the ears.
 const scalp=({x,y,z})=>{
  const up=y-center.y,inner=Math.abs(x-center.x)<.078;
  return up>.025||inner&&(up>.008||up>-.055&&z<center.z-.012);
 };
 // Height of the outer hair above a point. Negative: the hair is inside the skull.
 const cover=new Map();
 const height=point=>{
  const key=point.toArray().map(v=>Math.round(v*1e5)).join();
  if(cover.has(key))return cover.get(key);
  let best=null;
  if(scalp(point)){
   ray.direction.copy(point).sub(center).normalize();
   ray.origin.copy(point).addScaledVector(ray.direction,-deep);
   for(const {t,mid,size} of pieces){
    if(mid.distanceToSquared(point)>size*size||!ray.intersectTriangle(...t,false,hit))continue;
    const h=hit.distanceTo(ray.origin)-deep;
    if(h<.03&&(best===null||h>best))best=h;
   }
  }
  cover.set(key,best);return best;
 };
 // Points in the same place, on both sides of a cut in the map, move together.
 const need=new Map(),name=i=>[0,1,2].map(k=>Math.round(p[3*i+k]*1e5)).join();
 for(let i=0;i<index.length;i+=3){
  const ids=[index[i],index[i+1],index[i+2]],[a,b,c]=ids.map(j=>at(p,j));
  let dip=0;
  for(const point of [a,b,c,a.clone().lerp(b,.5),b.clone().lerp(c,.5),c.clone().lerp(a,.5),a.clone().add(b).add(c).divideScalar(3)]){
   const h=height(point);if(h!==null)dip=Math.max(dip,gap-h);
  }
  if(!dip)continue;
  ids.forEach((j,k)=>{
   // Skin that no hair covers stays where it is.
   if(height([a,b,c][k])!==null)need.set(name(j),Math.max(need.get(name(j))||0,dip));
  });
 }
 const out=new Float32Array(p.length);
 for(let i=0;i<p.length/3;i++){
  const dip=need.get(name(i));if(!dip)continue;
  const v=at(p,i).sub(center).normalize().multiplyScalar(-dip);
  out.set(v.toArray(),3*i);
 }
 return out;
}
// Long hair lies further from the head and has thin slits between its strands.
const LONG={gap:.006,deep:.022};
export function settleHair(actor,kit){
 if(!kit||kit.family==='male'&&!kit.suffix||!actor.moveParts)return;
 const get=name=>actor.model.children.find(m=>m.name.startsWith(name))?.geometry;
 const head=get('mesh_head'),hair=get('mesh_hair-'),eyes=get('mesh_eyes');
 if(!head||!hair||!eyes)return;
 const center=eyes.boundingBox.getCenter(new Vector3());center.x=0;center.z-=.09;
 actor.moveParts({head:tuckScalp(head.attributes.position.array,head.index.array,hair.attributes.position.array,hair.index.array,center,kit.family==='male'?{}:LONG)});
}
