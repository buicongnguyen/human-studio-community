/* Human Studio Community · Original code © 2026 Bui Cong Nguyen · SolluxLabs.com
 * SPDX-License-Identifier: MPL-2.0
 * This Source Code Form is subject to the terms of the Mozilla Public
 * License, v. 2.0. If a copy of the MPL was not distributed with this
 * file, You can obtain one at https://mozilla.org/MPL/2.0/. */
import {lookup} from './catalog.js';
import * as T from 'three';
import {character} from './rig.js';
import {bodyOf} from './bodies.js';
import {android} from './android.js';
import {clay} from './clay.js';

export function unload(hidden,visible){
 const used=new Set(visible.filter(o=>o.isMesh).flatMap(o=>Object.values(o.material)).filter(t=>t?.isTexture).map(t=>t.source));
 for(const {material} of hidden.filter(o=>o.isMesh))for(const [slot,tex] of Object.entries(material)){
  if(!tex?.isTexture||used.has(tex.source))continue;
  tex.dispose();tex.image?.close?.();material[slot]=null;
 }
}
// Every view and every download builds its character here.
const others={'white-clay':clay,android};
export const dressed=(src,style={})=>others[bodyOf(src,style)]?.(src,style,human)??human(src,style);
async function human(src,style){
 const {id,suffix,alt,kit:defaultKit,family,hair:defaultHair}=lookup(src);
 // Dedicated variants are baked from identical definitions except for their wardrobe.
 // When both parts change, load only the other variant.
 if((family==='male'||id==='f01')&&style.outfit&&style.outfit!==defaultKit&&style.haircut&&style.haircut!==defaultHair){
  const alternate=await character(alt+suffix+'.glb');
  alternate.applyStyle(style);return alternate;
 }
 const actor=await character(src);
 const suit=style.outfit||defaultKit;
 const hair=style.haircut||actor.model.children.find(m=>m.name.startsWith('mesh_hair-')).name.slice(10);
 if(suit===defaultKit&&actor.model.getObjectByName('mesh_hair-'+hair)){actor.applyStyle(style);return actor}
 const donors=new Map(),swaps=[];
 async function get(code){
  if(code===id)return actor;
  if(!donors.has(code))donors.set(code,await character(code+suffix+'.glb'));
  return donors.get(code);
 }
 const dispose=actor.dispose;
 actor.dispose=()=>{
  for(const d of donors.values())d.dispose();
  dispose();
 };
 try{
  const kit=await get(suit===defaultKit?id:alt);
  const wig=await get(actor.model.getObjectByName('mesh_hair-'+hair)?id:alt);
  const body=actor.model.getObjectByName('mesh_body'),base=body.skeleton;
  const removed=[];
  for(const [other,pattern] of [[kit,/^mesh_(body$|tee-|leggings-|shorts-|base-shorts|jeans-|sneakers-)/],[wig,/^mesh_hair-/]]){
   if(other===actor)continue;
   for(const original of other.model.children.filter(m=>pattern.test(m.name))){
    const mesh=original.clone();
    const part=mesh.name.split('-')[0];
    const old=actor.model.children.find(m=>m.name.split('-')[0]===part||
      (/^mesh_(leggings|shorts|base-shorts|jeans)/.test(mesh.name)&&/^mesh_(leggings|shorts|base-shorts|jeans)/.test(m.name)));
    if(!old||mesh.skeleton.bones.some((b,i)=>base.bones[i].name!==b.name))throw Error('Incompatible wardrobe');
    swaps.push([mesh,original]);actor.replaceSurface(old,mesh);
    actor.model.remove(old);actor.model.add(mesh);removed.push(old);
    mesh.bind(base,old.bindMatrix);
   }
  }
  // Donor rigs stay for their shape data only. Free every image that no visible mesh uses.
  unload([...removed,...Array.from(donors.values(),d=>d.model.children).flat()],actor.model.children);
  const fit=actor.fit,apply=actor.applyStyle;
  let last;
  actor.fit=profile=>{
   const key=JSON.stringify([profile,actor.portrait]);
   if(last===key)return;
   last=key;
   // Fit each donor on its own rig before transferring into the wearer's bind space.
   for(const d of donors.values())d.fit(profile);
   fit(profile);
   for(const [mesh,source] of swaps){
    if(family==='male')continue; // Alternate kits are baked on the exact same body.
    const origin=source.skeleton;
    const diff=base.boneInverses.map((m,i)=>new T.Vector3().setFromMatrixPosition(m.clone().invert())
      .sub(new T.Vector3().setFromMatrixPosition(origin.boneInverses[i].clone().invert())));
    const g=mesh.geometry,{position,skinIndex,skinWeight}=g.attributes;
    const v=new T.Vector3();
    const head=actor.model.getObjectByName('mesh_head').geometry.boundingBox;
    const neck=mesh.name==='mesh_body',crown=mesh.name.startsWith('mesh_hair-');
    const original=body.geometry.attributes.position;
    const seam=head.min.y;
    const rim=[];
    if(neck)for(let j=0;j<original.count;j++){
     if(original.getY(j)>seam-.04&&Math.abs(original.getX(j))<.095)rim.push(j);
    }
    for(let i=0;i<position.count;i++){
     v.fromBufferAttribute(position,i);
     for(let k=0;k<4;k++)v.addScaledVector(diff[skinIndex.getComponent(i,k)],skinWeight.getComponent(i,k));
     // Restore the wearer's neck ring, fading the correction into the shoulders.
     if(neck&&v.y>seam-.035&&Math.abs(v.x)<.09){
      let best=.02**2,index=-1;
      for(const j of rim){
       const dist=(original.getX(j)-v.x)**2+(original.getY(j)-v.y)**2+(original.getZ(j)-v.z)**2;
       if(dist<best){best=dist;index=j}
      }
      if(index!==-1){
       const w=T.MathUtils.smoothstep(v.y-seam,-.035,0);
       v.lerp(new T.Vector3().fromBufferAttribute(original,index),w);
      }
     }
     if(crown){
      const w=T.MathUtils.smoothstep(v.y-seam,.05,.18);
      v.x*=1+.035*w;v.y+=.006*w;v.z+=(v.z-.04)*.035*w;
     }
     position.setXYZ(i,v.x,v.y,v.z);
    }
    position.needsUpdate=true;g.computeBoundingBox();g.computeBoundingSphere();
   }
   actor.refreshSeat();
  };
  actor.applyStyle=look=>{apply(look);for(const d of donors.values())d.applyStyle(look)};
  actor.applyStyle(style);
  return actor;
 }catch(e){actor.dispose();throw e}
}
