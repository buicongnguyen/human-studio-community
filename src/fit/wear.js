/* Human Studio Community · Original code © 2026 Bui Cong Nguyen · SolluxLabs.com
 * SPDX-License-Identifier: MPL-2.0
 * This Source Code Form is subject to the terms of the Mozilla Public
 * License, v. 2.0. If a copy of the MPL was not distributed with this
 * file, You can obtain one at https://mozilla.org/MPL/2.0/. */
import * as T from 'three';
import {shadeSmooth} from '../seams.js';
import {releaseImage} from '../finish.js';
import {neckHold} from '../face-shape.js';
import {field,smooth,scaled} from './solve.js';
import {lattice} from './lattice.js';
import {styleHair,bangs,liftOnly,rideAlong} from './hair.js';
import {applyAppearance,skinTone} from './materials.js';
import {openFit,CREDIT} from './saved.js';

export const facial=/^mesh_(head|brows-|lashes-|tongue|teeth)/;
// Move one part of the face, in place. `rest` is its shape before the fit, `basic` the
// offsets of the simple fit in millimetres, `hold` keeps the head on the neck. Returns how far each point takes part, 0 to 1.
export function shiftFace(name,arr,rest,eye,c,strength,basic,hold){
 const {views,...simple}=scaled(c,strength),f=field(simple),free=views&&lattice(views),influence=new Float32Array(arr.length/3);
 for(let i=0;i<arr.length;i+=3){
  const x=rest[i]*1000,y=(eye-rest[i+1])*1000,z=rest[i+2]*1000;
  let [dx,dy,dz]=f(x,y,z,name);
  if(c.retain&&basic){
   const weight=c.retain*Math.max(smooth(28,55,Math.abs(x)),smooth(72,94,y),c.retainCore||0)*(1-smooth(98,115,y));
   dx+=(strength*basic[i]-dx)*weight;
   dy+=(-strength*basic[i+1]-dy)*weight;
   dz+=(strength*basic[i+2]-dz)*weight;
  }
  // The free shape comes last: older versions leave it away and show the rest of the same face.
  if(free){const d=free(x,y,z);dx+=d[0];dy+=d[1];dz+=d[2]}
  if(hold){const h=hold[i/3];dx*=h;dy*=h;dz*=h}
  if(!Number.isFinite(dx+dy+dz))throw Error('Invalid displacement');
  arr[i]+=dx/1000;arr[i+1]-=dy/1000;arr[i+2]+=dz/1000;
  influence[i/3]=smooth(0,.9,Math.hypot(dx,dy,dz));
 }
 return influence;
}
// The ring where head and body meet climbs up beside the jaw. The body does not follow a fit.
export const neckLine=(name,rest,g,eye)=>name==='mesh_head'?neckHold(rest,g.index.array,eye,.012):null;
// Shade the moved surface, and keep the authored normals where nothing moved.
export function blendNormals(g,normal,influence){
 shadeSmooth(g);
 const n=g.attributes.normal,b=new T.Vector3(),v=new T.Vector3();
 for(let j=0;j<n.count;j++){
  if(!influence[j])n.array.set(normal.subarray(3*j,3*j+3),3*j);
  else{
   v.fromArray(normal,3*j).lerp(b.fromBufferAttribute(n,j),influence[j]*.65).normalize();
   n.setXYZ(j,v.x,v.y,v.z);
  }
 }
}
// Put a saved fit on a character of the editor. The head takes its new shape before any body
// shape, slider or outfit works on it, so all of those go on as usual.
export function wearFit(actor,saved){
 const {c,hair:groom,ref,appearance:look,usual}=openFit(saved),{strength}=saved;
 const meshes=actor.model.children.filter(o=>o.isMesh),find=test=>meshes.find(o=>test.test(o.name));
 const hair=find(/^mesh_hair-/),eyes=find(/^mesh_eyes$/),faces=meshes.filter(o=>facial.test(o.name));
 const tint=material=>actor.tint(material)??material.color.clone();
 const array=o=>o.geometry.attributes.position.array;
 const spot=()=>eyes.geometry.boundingBox.getCenter(new T.Vector3());
 // Through applyStyle, so that borrowed hair and clothes follow too.
 const settle=portrait=>{actor.applyStyle(portrait?{portrait}:{});actor.fit({})};
 settle();
 const eye=spot(),rest=faces.map(o=>array(o).slice()),normals=faces.map(o=>o.geometry.attributes.normal.array.slice());
 let basic=[];
 if(c.retain){
  settle(ref.fit);
  basic=faces.map((o,k)=>array(o).map((v,i)=>(v-rest[k][i])*1000));
 }
 const offsets={},shaded={};
 faces.forEach((o,k)=>{
  const id=o.name.slice(5),p=array(o);
  p.set(rest[k]);o.geometry.attributes.normal.array.set(normals[k]);
  if(!strength)return;
  const influence=shiftFace(o.name,p,rest[k],eye.y,c,strength,basic[k],neckLine(o.name,rest[k],o.geometry,eye.y));
  blendNormals(o.geometry,normals[k],influence);
  offsets[id]=p.map((v,i)=>v-rest[k][i]);shaded[id]=o.geometry.attributes.normal.array.slice();
 });
 actor.moveParts(offsets,shaded);
 if(usual)actor.faceCredit=CREDIT;
 // Every layer of the character remembers its last shape. An unusual one makes all start again.
 settle({width:0,length:0,brows:0});

 // Hair is shaped only on the cut that was fitted. Another haircut takes the colors alone.
 const cut=hair.name===(groom.pulled?'mesh_hair-ponytail01':'mesh_hair-long01');
 const source=hair.geometry,plain=array(hair).slice();
 let fringe,strands,shift;
 if(cut){
  const at={eye:eye.y,model:actor.model};
  if(groom.valid){
   hair.material.color.set(groom.color).multiplyScalar(1.15);
   styleHair(hair,at,groom,1);
   fringe=bangs(at,groom,hair.material);
  }else liftOnly(source,eye.y,groom.lift);
 }
 if(cut||c.views){
  const k=faces.findIndex(o=>o.name==='mesh_head'),moved=offsets.head;
  rideAlong(hair,source,plain,fringe,{rest:rest[k],normal:normals[k],now:rest[k].map((v,i)=>v+(moved?.[i]||0))},eye.y,c,strength);
  shift=source.attributes.position.array.map((v,i)=>v-plain[i]);
 }
 if(fringe){strands=array(fringe).slice();actor.addSurface(fringe)}
 const fit=actor.fit;let last,on=1;
 actor.fit=profile=>{
  const key=JSON.stringify([profile,actor.portrait]);
  if(key===last)return;
  // The body does nothing when it has this shape already. Then the hair would get its own shape a second time: take it off first.
  last=key;const p=source.attributes.position;if(shift)for(let i=0;i<shift.length;i++)p.array[i]-=shift[i]*on;
  fit(profile);
  if(!shift)return;
  const scale=on=1+(profile.height||0)*.00075;
  for(let i=0;i<shift.length;i++)p.array[i]+=shift[i]*scale;
  if(hair.trimmed)hair.trimmed.follow();
  const g=hair.geometry;
  p.needsUpdate=g.attributes.position.needsUpdate=g.attributes.normal.needsUpdate=true;
  g.computeBoundingBox();g.computeBoundingSphere();
  if(fringe){
   const now=spot(),q=fringe.geometry.attributes.position,from=eye.toArray(),to=now.toArray();
   for(let i=0;i<strands.length;i++)q.array[i]=(strands[i]-from[i%3])*scale+to[i%3];
   q.needsUpdate=true;fringe.geometry.computeBoundingBox();fringe.geometry.computeBoundingSphere();
  }
 };

 // The same painted maps as on the fitting page. Presets are painted over them later.
 const own=meshes.filter(o=>/^mesh_(head|body$|eyes|brows-)/.test(o.name)||o===hair);
 if(!cut||!groom.valid)hair.material.color.copy(tint(hair.material));
 const painted={hair,fringe,baked:{},parts:own.map(o=>({o,material:o.material,map:o.material.map,tint:tint(o.material)}))};
 if(look.enabled){
  applyAppearance(painted,look);
  if(actor.skinBase)actor.skinBase=skinTone(actor.skinBase,look);
 }
 for(const {material} of painted.parts)actor.recolor(material);
 const tinted=look.enabled?null:{width:0,length:0,...ref.colors};
 if(tinted)delete tinted.hair;
 const wig=painted.parts.find(p=>p.o===hair),dyed=hair.material.map,strand=fringe?.material.color.clone();
 const apply=actor.applyStyle;
 actor.applyStyle=(style={})=>{
  apply(tinted?{...style,portrait:tinted}:style);
  // A hair color picked by hand tints the plain gray map, as on every character.
  hair.material.map=style.hair?wig.map:dyed;
  if(fringe){if(style.hair)fringe.material.color.set(style.hair).multiplyScalar(.46);else fringe.material.color.copy(strand)}
 };
 const dispose=actor.dispose;
 actor.dispose=()=>{
  for(const tex of [...Object.values(painted.baked).map(b=>b.tex),...painted.parts.map(p=>p.map)])if(tex){tex.dispose();releaseImage(tex.image)}
  dispose();
 };
}
