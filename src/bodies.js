/* Human Studio Community · Original code © 2026 Bui Cong Nguyen · SolluxLabs.com
 * SPDX-License-Identifier: MPL-2.0
 * This Source Code Form is subject to the terms of the Mozilla Public
 * License, v. 2.0. If a copy of the MPL was not distributed with this
 * file, You can obtain one at https://mozilla.org/MPL/2.0/. */
// What every other body has in common. The person below stays complete, because the body presets
// and the poses are fitted on it, and only the parts that can be seen are exported.
import * as T from 'three';
import {lookup,bodies} from './catalog.js';
import {unpack} from './body.js';

// The other bodies replace these. The person's own neck ring, face and hair stay.
export const HIDDEN=/^mesh_(body$|tee-|leggings-|shorts-|base-shorts|jeans-|sneakers-)/;
// The body this file will show: human, white-clay or android.
export const bodyOf=(src,style)=>bodies[lookup(src)?.id]?.includes(style?.bodyMode)?style.bodyMode:'human';
// `human` builds the ordinary character. `file` is requested for nobody else.
// `dress(actor,data,kit)` puts the other body on, or throws, and then nothing is left behind.
export async function wear(src,style,human,file,dress){
 const kit=lookup(src);
 // Clothes stay in the saved look, but nothing is loaded for them under another body.
 const {outfit,shirt,bottom,bodyMode,...look}=style;
 const [data,person]=await Promise.allSettled([unpack(kit[file]),human(src,look)]);
 if(data.status==='rejected'||person.status==='rejected'){
  if(person.status==='fulfilled')person.value.dispose();
  throw data.reason||person.reason;
 }
 const actor=person.value;
 try{
  dress(actor,data.value,kit);
  for(const o of actor.model.children)if(HIDDEN.test(o.name))o.visible=false;
  return actor;
 }catch(e){actor.dispose();throw e}
}
// The human skin goes on inside the collar of another body: a small mesh of its own, copied from the
// hidden person again after every fit with `follow()`. In bind space `rise(x,y,z)` is the height above
// the collar. With `end` the skin stops that far below it: every hidden point slides up along its own
// edges to that line, and `sunk` metres are taken off this end, so that it stays under the other body.
export function throatSkin(actor,rise,{reach,end=0,sunk=0}){
 const {model}=actor,body=model.getObjectByName('mesh_body'),from=body.geometry.attributes,{position}=from,index=body.geometry.index.array,ring=[];
 const height=i=>rise(position.getX(i),position.getY(i),position.getZ(i));
 for(let i=0;i<index.length;i+=3){
  const t=[index[i],index[i+1],index[i+2]];
  if(t.every(k=>Math.abs(position.getX(k))<reach)&&t.some(k=>height(k)>-end))ring.push(...t);
 }
 if(!ring.length)throw Error('Missing throat');
 const used=[...new Set(ring)],slot=new Map(used.map((i,k)=>[i,k])),g=new T.BufferGeometry();
 for(const [name,attribute] of Object.entries(from)){
  const copy=new T.BufferAttribute(new attribute.array.constructor(used.length*attribute.itemSize),attribute.itemSize,attribute.normalized);
  used.forEach((i,k)=>copy.copyAt(k,attribute,i));g.setAttribute(name,copy);
 }
 g.setIndex(ring.map(i=>slot.get(i)));
 const depth=used.map(i=>end?sunk*T.MathUtils.smoothstep(-height(i),end*.35,end):0);
 // [hidden point, point above, way between them]. Where the skin has a seam two points share one place,
 // and both have to choose the same edge.
 const slides=[],place=i=>[position.getX(i),position.getY(i),position.getZ(i)].map(x=>Math.round(x*1e5)).join(),above=new Map();
 if(end){
  for(let c=0;c<ring.length;c+=3)for(const i of ring.slice(c,c+3)){
   if(height(i)>-end)continue;
   for(const j of ring.slice(c,c+3)){
    const best=above.get(place(i)),steep=j=>(height(j)-height(i))/Math.hypot(position.getX(j)-position.getX(i),position.getY(j)-position.getY(i),position.getZ(j)-position.getZ(i));
    if(height(j)>-end&&(best===undefined||steep(j)>steep(best)))above.set(place(i),j);
   }
  }
  used.forEach((i,k)=>{const j=above.get(place(i));if(j!==undefined)slides.push([k,i,j,(-end-height(i))/(height(j)-height(i))])});
  // A moved point also bends like the skin at its new place, or the end would leave the collar when the head turns.
  const {skinIndex:bone,skinWeight:share}=g.attributes;
  for(const [k,i,j,t] of slides){
   const sum=new Map();
   for(const [from1,part] of [[i,1-t],[j,t]])for(let n=0;n<4;n++){const b=from.skinIndex.getComponent(from1,n);sum.set(b,(sum.get(b)||0)+from.skinWeight.getComponent(from1,n)*part)}
   const four=[...sum].sort((a,b)=>b[1]-a[1]).slice(0,4),all=four.reduce((x,[,w])=>x+w,0);
   // The largest takes the rest, so that rounding never changes the sum.
   for(let n=3,left=1;n>=0;n--){const [b,w]=four[n]||[0,0];bone.setComponent(k,n,b);if(n){share.setComponent(k,n,w/all);left-=share.getComponent(k,n)}else share.setComponent(k,0,left)}
  }
 }
 const neck=new T.SkinnedMesh(g,body.material),{position:to,normal}=g.attributes;
 neck.name='mesh_neck';neck.frustumCulled=false;model.add(neck);neck.bind(body.skeleton,body.bindMatrix);actor.addSurface(neck);
 // The export keeps only what can be seen, and all 112 joints.
 actor.strip=()=>{for(const o of [...model.children])if(o.isSkinnedMesh&&!o.visible)o.removeFromParent()};
 // Head and neck are shaded apart, which shows as a faint line. The neck takes the head's side of it.
 const head=model.getObjectByName('mesh_head').geometry.attributes,joined=[];
 used.forEach((i,k)=>{
  for(let j=0;j<head.position.count;j++)if(Math.abs(head.position.getY(j)-position.getY(i))<1e-5&&
   Math.hypot(head.position.getX(j)-position.getX(i),head.position.getZ(j)-position.getZ(i))<1e-5){joined.push([k,j]);break}
 });
 const groups=new Map(),push=new T.Vector3(),one=new T.Vector3();
 used.forEach((i,k)=>{if(depth[k])groups.set(place(i),[...(groups.get(place(i))||[]),k])});
 const sinks=[...groups.values()];
 neck.follow=()=>{
  used.forEach((i,k)=>{
   normal.copyAt(k,from.normal,i);
   to.copyAt(k,position,i);
  });
  for(const [k,i,j,t] of slides)for(const [a,b] of [[to,position],[normal,from.normal]])
   a.setXYZ(k,T.MathUtils.lerp(b.getX(i),b.getX(j),t),T.MathUtils.lerp(b.getY(i),b.getY(j),t),T.MathUtils.lerp(b.getZ(i),b.getZ(j),t));
  // Points of one place go the same way, also where the skin has a seam.
  for(const twins of sinks){
   push.set(0,0,0);for(const k of twins)push.add(one.fromBufferAttribute(normal,k));push.normalize();
   for(const k of twins)to.setXYZ(k,to.getX(k)-depth[k]*push.x,to.getY(k)-depth[k]*push.y,to.getZ(k)-depth[k]*push.z);
  }
  for(const [k,j] of joined)normal.copyAt(k,head.normal,j);
  to.needsUpdate=normal.needsUpdate=true;g.computeBoundingBox();g.computeBoundingSphere();
 };
 return neck;
}
