/* Human Studio Community · Original code © 2026 Bui Cong Nguyen · SolluxLabs.com
 * SPDX-License-Identifier: MPL-2.0
 * This Source Code Form is subject to the terms of the Mozilla Public
 * License, v. 2.0. If a copy of the MPL was not distributed with this
 * file, You can obtain one at https://mozilla.org/MPL/2.0/. */
import * as T from 'three';
import {extractAppearance} from './palette.js';
import {blendLooks} from './frames.js';
import {restoreMaps,applyAppearance} from './materials.js';
import {dressed} from '../wardrobe.js';
import {releaseImage} from '../finish.js';
import {refine,loss,scaled,zero} from './solve.js';
import {facial,shiftFace,neckLine,blendNormals} from './wear.js';
import {hairstyle,styleHair,bangs,liftOnly,rideAlong} from './hair.js';
import {reference,detect,mae,edgeError,guards} from './measure.js';
export const vector=()=>new T.Vector3();
export function scene(){
 const s=new T.Scene(),light=new T.DirectionalLight(0xfff4e6,2.1);
 light.position.set(3,5,4);s.add(light,new T.HemisphereLight(0xffffff,0xd4deec,1.65));return s;
}
export const head=a=>a.model.getObjectByName('mesh_head').geometry;
const clean={shirt:'#137970',bottom:'#263537'};
// Every A06 rig embeds the same images. Keep one decoded and one GPU copy of each by name.
const pool=new Map();
export function share(meshes){
 const held=[];
 for(const material of new Set(meshes.map(o=>o.material)))for(const [slot,tex] of Object.entries(material)){
  if(!tex?.isTexture||!tex.name)continue;
  let entry=pool.get(tex.name);
  if(!entry)pool.set(tex.name,entry={tex,users:0});
  else if(entry.tex!==tex){tex.dispose();releaseImage(tex.image);material[slot]=entry.tex}
  entry.users++;held.push([material,slot,entry]);
 }
 // The last user leaves its textures in place, for the rig's own dispose.
 return ()=>{
  for(const [material,slot,entry] of held.splice(0)){
   if(--entry.users)material[slot]=null;else pool.delete(entry.tex.name);
  }
 };
}
export async function make(ponytail=false){
 const a=await dressed('c06.glb',{...clean,raw:true,haircut:ponytail?'ponytail01':'long01'});
 a.fit({});
 const release=share(a.model.children.filter(o=>o.isMesh));
 a.hair=a.model.children.find(o=>o.name.startsWith('mesh_hair-'));
 a.parts=a.model.children.filter(o=>o.isMesh).map(o=>{
  const attr=o.geometry.attributes;
  return {o,map:o.material.map,tint:o.material.color.clone(),geometry:o.geometry,material:o.material,roughness:o.material.roughness,rest:attr.position.array.slice(),normal:attr.normal.array.slice(),
   hair:o===a.hair?[attr.skinIndex.array.slice(),attr.skinWeight.array.slice()]:null};
 });
 const dispose=a.dispose;
 a.dispose=()=>{restoreMaps(a,true);release();dispose.call(a)};
 function restore(parts){
  for(const {o,geometry,rest,normal,material,roughness,hair} of parts){
   if(o.geometry!==geometry){o.geometry.dispose();o.geometry=geometry}
   const attr=o.geometry.attributes;
   o.material=material;material.roughness=roughness;o.visible=true;
   attr.position.array.set(rest);attr.normal.array.set(normal);
   attr.position.needsUpdate=attr.normal.needsUpdate=true;
   if(hair){
    attr.skinIndex.array.set(hair[0]);attr.skinWeight.array.set(hair[1]);
    attr.skinIndex.needsUpdate=attr.skinWeight.needsUpdate=true;
   }
   if(o.morphTargetInfluences)o.morphTargetInfluences.fill(0);
   if(hair||/^mesh_(head|brows-|lashes-|tongue|teeth)/.test(o.name)){
    o.geometry.computeBoundingBox();o.geometry.computeBoundingSphere();
    if(o.isSkinnedMesh)o.boundingBox=o.boundingSphere=null;
   }
  }
 }
 a.resetHair=()=>{
  if(a.fringe){a.fringe.removeFromParent();a.fringe.material.dispose();a.fringe.geometry.dispose();a.fringe=null}
  restore(a.parts.filter(part=>part.hair));
 };
 a.reset=()=>{
  restoreMaps(a);
  a.resetHair();
  a.applyStyle(clean);a.fit({});
  restore(a.parts);
 };
 return a;
}
export function before(a,row,color=false){
 a.reset();a.applyStyle({...clean,portrait:{...row.ref.fit,...color?row.ref.colors:{}}});a.fit({});
}
export function after(a,row,strength=1,style=true){
 a.reset();a.free=!!row.c.views;a.strength=strength;
 if(style&&!row.appearance?.enabled){
  // Older tints are for materials only; fitBody expects numeric shape fields.
  a.applyStyle({...clean,portrait:row.ref.colors});a.portrait=undefined;
 }
 for(const part of a.parts){
  const {o,normal,rest}=part;
  if(!facial.test(o.name)||strength===0)continue;
  const g=o.geometry,p=g.attributes.position;
  const influence=shiftFace(o.name,p.array,rest,a.eye,row.c,strength,row.original?.[o.name],part.hold??=neckLine(o.name,rest,g,a.eye));
  p.needsUpdate=true;
  blendNormals(g,normal,influence);
  g.computeBoundingBox();g.computeBoundingSphere();
 }
 if(style)groom(a,row);
 if(style&&row.appearance?.enabled)applyAppearance(a,row.appearance);
}
function groom(a,row){
 const hair=a.hair;
 if(!row.hair.valid)liftOnly(hair.geometry,a.eye,row.hair.lift);
 else{
  hair.material.color.set(row.hair.color).multiplyScalar(1.15);
  styleHair(hair,a,row.hair,1);
  a.fringe=bangs(a,row.hair,hair.material);
 }
 const whole=a.parts.find(p=>p.hair),scalp=a.parts.find(p=>p.o.name==='mesh_head');
 rideAlong(hair,whole.geometry,whole.rest,a.fringe,{rest:scalp.rest,normal:scalp.normal,now:scalp.o.geometry.attributes.position.array},a.eye,row.c,a.strength);
}
// A new crown height changes only the hair. Follow with applyAppearance for regional colors.
export function regroom(a,row){
 a.resetHair();groom(a,row);
}
/** One photo may move a point by 10 mm. A face from three photos may also come forward, so together 20. Folds and a gap at the neck are never allowed. */
export function verify(a){
 const {o,rest,normal}=a.parts.find(p=>p.o.name==='mesh_head');
 const g=o.geometry,arr=g.attributes.position.array,indices=g.index.array;
 const v=vector(),q=vector(),u=vector(),old=vector();
 const norm=(p,i)=>{v.fromArray(p,3*indices[i]);return q.fromArray(p,3*indices[i+1]).sub(v).cross(u.fromArray(p,3*indices[i+2]).sub(v))};
 let flips=0,max=0,seam=0,normalError=0;
 for(let i=0;i<indices.length;i+=3){
  old.copy(norm(rest,i));if(norm(arr,i).dot(old)<0)flips++;
 }
 for(let i=0;i<rest.length;i+=3){
  const d=v.fromArray(arr,i).distanceTo(q.fromArray(rest,i))*1000;
  max=Math.max(max,d);
  if(rest[i+1]<=1.45){
   seam=Math.max(seam,d);normalError=Math.max(normalError,v.fromArray(g.attributes.normal.array,i).distanceTo(q.fromArray(normal,i)));
  }
 }
 const body=a.parts.find(m=>m.o.name==='mesh_body');
 const finite=arr.every(Number.isFinite)&&g.attributes.normal.array.every(Number.isFinite);
 const same=body.rest.every((v,i)=>v===body.o.geometry.attributes.position.array[i]);
 return {flips,max,seam,normalError,same,finite,valid:finite&&!flips&&!seam&&!normalError&&same&&max<=(a.free?20:10)};
}
// Pass the editor's renderer to measure without a second WebGL context. A separate one uploads
// every texture again, and dispose listeners keep it in memory after it closes.
export function solver(shared){
 const s=scene(),r=shared||new T.WebGLRenderer({antialias:true}),cam=new T.PerspectiveCamera(23,.8,.01,10);
 s.background=new T.Color('#d7ddda');
 async function snap(a){
  const w=640,h=800;
  if(r.getPixelRatio()!==1)r.setPixelRatio(1);
  if(r.domElement.width!==w||r.domElement.height!==h)r.setSize(w,h,false);
  r.setScissorTest(false);r.setViewport(0,0,w,h);
  cam.position.set(0,a.eye-.019,.952);
  s.add(a.model);r.render(s,cam);a.model.removeFromParent();
  return detect(r.domElement);
 }
 return {snap,close(){if(!shared){r.dispose();r.forceContextLoss()}}};
}
// How far the simple fit moves each part of the face, in millimetres. Call it after `before`.
const offsets=a=>Object.fromEntries(a.parts.filter(({o})=>facial.test(o.name)).map(({o,rest})=>[o.name,o.geometry.attributes.position.array.map((x,j)=>(x-rest[j])*1000)]));
// A saved fit has no photo. Find again what the fitting left in memory.
export function reopen(a,row){
 if(row.c.retain){before(a,row);row.original=offsets(a);a.reset()}
 return row;
}
// `clip`: several views of one face, already measured.
export async function solve(canvas,a,snap,progress,clip=null){
 const ref=clip?.ref??await reference(canvas),quality=guards(ref);
 if(!quality.supported)throw Error('Face the camera directly for a more reliable fit.');
 const hair=ref.mask?hairstyle(ref):{valid:false};
 hair.lift=2;
 const row={ref,hair,quality,rounds:[],c:zero()};
 a.reset();
 const neutral=await snap(a);
 before(a,row);row.before=await snap(a);
 const original=offsets(a);
 let winning=loss(ref,neutral),obs=neutral;
 for(const step of [1,.82,.52,.32]){
  progress(row.rounds.length+1);
  let c=refine(ref,obs,row.c,step),geometry;
  for(const k of [1,.75,.5]){
   const trial=scaled(c,k);
   after(a,{...row,c:trial},1,false);geometry=verify(a);
   if(geometry.valid){c=trial;break}
  }
  if(!geometry.valid)continue;
  const render=await snap(a),value=loss(ref,render);
  const accept=value<winning-.006;
  row.rounds.push({step,accept,value,mae:mae(ref,render),edge:edgeError(ref,render)});
  if(accept){winning=value;row.c=c;obs=render}
 }
 // When the eight dimensions improve but the jaw outline regresses, try
 // restoring just the contour controls. Keep the correction only if the base ratio error also improves.
 const limit=edgeError(ref,row.before),target=mae(ref,row.before);
 if(edgeError(ref,obs)>limit){
  const seed=row.c;
  row.original=original;
  for(const [retain,retainCore,chin] of [[.65,0,seed.chin],[0,0,0],[1,0,seed.chin],[1,.5,seed.chin],[1,.8,seed.chin],[1,.92,seed.chin]]){
   const c={...seed,retain,retainCore,chin};
   after(a,{...row,c},1,false);
   if(!verify(a).valid)continue;
   const r=await snap(a),edge=edgeError(ref,r),score=mae(ref,r);
   const accept=edge<edgeError(ref,obs)&&score<target&&(loss(ref,r)<winning+.25||edge<=limit);
   row.rounds.push({step:'guard',accept,edge,mae:score});
   if(accept){obs=r;row.c=c}
   if(edgeError(ref,obs)<=limit)break;
  }
 }
 row.after=obs;
 after(a,row,1,false);row.geo=verify(a);
 row.appearance=clip?blendLooks(clip.refs.map(extractAppearance)):extractAppearance(ref);
 return row;
}
