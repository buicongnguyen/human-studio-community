/* Human Studio Community · Original code © 2026 Bui Cong Nguyen · SolluxLabs.com
 * SPDX-License-Identifier: MPL-2.0
 * This Source Code Form is subject to the terms of the Mozilla Public
 * License, v. 2.0. If a copy of the MPL was not distributed with this
 * file, You can obtain one at https://mozilla.org/MPL/2.0/. */
import {Ray,Vector3,MathUtils} from 'three';
const smooth=MathUtils.smoothstep;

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
 // Which pieces come near a small cube of space, so that a point asks only those.
 const CELL=.04,cells=new Map(),cube=(x,y,z)=>(x+512)*1048576+(y+512)*1024+z+512,cell=v=>Math.floor(v/CELL);
 for(const piece of pieces){
  const {mid:m,size:s}=piece;
  for(let x=cell(m.x-s);x<=cell(m.x+s);x++)for(let y=cell(m.y-s);y<=cell(m.y+s);y++)for(let z=cell(m.z-s);z<=cell(m.z+s);z++){const k=cube(x,y,z),own=cells.get(k);if(own)own.push(piece);else cells.set(k,[piece])}
 }
 // The whole crown, and lower down only the skull behind the ears. Never the ears.
 const scalp=({x,y,z})=>{
  const up=y-center.y,inner=Math.abs(x-center.x)<.078;
  return up>.025||inner&&(up>.008||up>-.055&&z<center.z-.012);
 };
 // Height of the outer hair above a point. Negative: the hair is inside the skull.
 const cover=new Map();
 const height=point=>{
  if(!scalp(point))return null;
  const key=Math.round(point.x*1e5)+','+Math.round(point.y*1e5)+','+Math.round(point.z*1e5);
  if(cover.has(key))return cover.get(key);
  let best=null;
  ray.direction.copy(point).sub(center).normalize();
  ray.origin.copy(point).addScaledVector(ray.direction,-deep);
  for(const {t,mid,size} of cells.get(cube(cell(point.x),cell(point.y),cell(point.z)))||[]){
   if(mid.distanceToSquared(point)>size*size||!ray.intersectTriangle(...t,false,hit))continue;
   const h=hit.distanceTo(ray.origin)-deep;
   if(h<.03&&(best===null||h>best))best=h;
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
/** Skin that was moved in comes back to its place, by a share for each point: 0 stays in, 1 is as before. */
export function untuck(actor,share){
 const {tucked}=actor,back=new Float32Array(tucked.length);let any=false;
 for(let i=0;i<back.length;i+=3){
  if(!tucked[i]&&!tucked[i+1]&&!tucked[i+2])continue;
  const k=share(i);if(k>0){any=true;for(let j=i;j<i+3;j++)tucked[j]+=back[j]=-k*tucked[j]}
 }
 if(any)actor.moveParts({head:back});
}
/** The brows and the forehead above them: fine brows let the skin through. `eye` is the front of the eyes, `p` the skin before it was moved in. */
export const forehead=(p,eye)=>i=>smooth(p[i+2],eye.z-.06,eye.z-.04)*(1-smooth(p[i+1],eye.y+.045,eye.y+.06));
// Long hair lies further from the head and has thin slits between its strands.
const LONG={gap:.009,deep:.03};
// Some cuts have a few pieces deep inside the head, and the forehead was pulled in to them by three or four centimetres, with the brows
// left in the air. There the skin stays at the brow and goes in slowly from there on.
function brow(tuck,p,box){
 const eye=box.getCenter(new Vector3()),y=eye.y+.045,z=box.max.z-.04;eye.z=box.max.z;const front=forehead(p,eye),long=i=>Math.hypot(tuck[i],tuck[i+1],tuck[i+2]);let deep=false;
 for(let i=0;i<p.length;i+=3)if(front(i)>.3&&long(i)>.02)deep=true;
 if(deep)for(let i=0;i<p.length;i+=3){const k=.6*(Math.max(0,p[i+1]-y)+Math.max(0,z-p[i+2]))/long(i);if(k<1)for(let c=i;c<i+3;c++)tuck[c]*=k}return tuck;
}
// The last results: a new shirt or a haircut that was tried before asks for the same sum again.
const KEPT=8,sums=new Map(),print=(...lists)=>{let h=7;for(const a of lists){const w=new Uint32Array(a.buffer,a.byteOffset,a.byteLength>>2);for(const x of w)h=Math.imul(h^x,16777619)}return h>>>0};
export function settleHair(actor,kit){
 if(!kit||kit.family==='male'&&!kit.suffix||!actor.moveParts)return;
 const get=name=>actor.model.children.find(m=>m.name.startsWith(name))?.geometry;
 const head=get('mesh_head'),hair=get('mesh_hair-'),eyes=get('mesh_eyes');
 if(!head||!hair||!eyes)return;
 const center=eyes.boundingBox.getCenter(new Vector3());center.x=0;center.z-=.09;
 // Fine hair brings the skin of the hairline and the parting back to its place, so it has to know.
 const p=head.attributes.position.array,q=hair.attributes.position.array,sum=[p,head.index.array,q,hair.index.array,center,kit.family==='male'?{}:LONG],key=[p.length,q.length,...center.toArray(),print(p,q)].join();
 const tuck=sums.get(key)||brow(tuckScalp(...sum),p,eyes.boundingBox);sums.delete(key);sums.set(key,tuck);if(sums.size>KEPT)sums.delete(sums.keys().next().value);
 actor.tucked=tuck.slice();
 actor.moveParts({head:actor.tucked});
}
