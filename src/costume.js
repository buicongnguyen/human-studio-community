/* Human Studio Community · © 2026 Bui Cong Nguyen · SolluxLabs.com
 * SPDX-License-Identifier: MPL-2.0 */
// A costume on a character of the Studio. One long set of clothes for each character is loaded once, with
// its shapes for the body sliders. The tailor paints and completes it.
import * as T from 'three';
import {unpack,supported,blend,bounds} from './body.js';
import {readSport} from './sport.js';
import {studioMaterial} from './studio-light.js';
import {joinNormals,keepSmooth,shadeSmooth} from './seams.js';
import {drape} from './hem.js';
import {costumes} from './costumes.js';
import {tailor} from './tailor.js';

const IDS='body,sweater-print,jeans-straight,sneakers-white';
export async function costumed(actor,kit,name){
 const key=kit.id+kit.suffix,controls=actor.sliders,{model}=actor;
 const {parts,deltas,stride,seam}=readSport(await unpack(key+'.costume'),key,controls,IDS);
 const old=model.getObjectByName('mesh_body'),anchor=model.getObjectByName('mesh_head').geometry.attributes;
 if(seam.some(([,j])=>j>=anchor.position.count))throw Error('Wrong head');
 // The fit of the first clothes still drives the face and the skeleton.
 for(const o of [...model.children])if(/^mesh_(body$|tee-|leggings-|base-shorts|shorts-|jeans-|sneakers-)/.test(o.name)){
  o.removeFromParent();(actor.unworn??=new Set()).add(o.geometry);
 }
 const cloth=roughness=>studioMaterial(new T.MeshStandardMaterial({side:T.DoubleSide,roughness})),materials=[old.material,cloth(.84),cloth(.86),cloth(.6)];
 const worn=parts.map((part,i)=>{
  const g=part.geo=new T.BufferGeometry(),{index,p,normal,uv,bone,weight}=part;
  g.setIndex(new T.BufferAttribute(index,1));
  g.setAttribute('position',new T.BufferAttribute(p.slice(),3));g.setAttribute('normal',new T.BufferAttribute(normal.slice(),3));keepSmooth(g,p,normal);
  g.setAttribute('uv',new T.BufferAttribute(uv,2));
  g.setAttribute('skinIndex',new T.BufferAttribute(new Uint16Array(bone),4));g.setAttribute('skinWeight',new T.BufferAttribute(weight,4,true));
  const mesh=new T.SkinnedMesh(g,materials[i]);mesh.name='mesh_'+part.id;mesh.frustumCulled=false;mesh.bind(old.skeleton,old.bindMatrix);
  model.add(mesh);actor.addSurface(mesh);return mesh;
 });
 const [skin,top,bottom,shoes]=worn,body=skin.geometry.attributes;
 for(const [i,j] of seam)for(const k of ['skinIndex','skinWeight'])for(let d=0;d<4;d++)body[k].setComponent(i,d,anchor[k].getComponent(j,d));
 const place=j=>[0,1,2].map(k=>Math.round(anchor.position.getComponent(j,k)*2e4)).join(),ring=new Map();
 for(const [i,j] of seam)(ring.get(place(j))??ring.set(place(j),[]).get(place(j))).push([1,3*i]);
 for(let j=0;j<anchor.position.count;j++)ring.get(place(j))?.push([0,3*j]);
 const neck=[...ring.values()],fit=actor.fit,dispose=actor.dispose;
 let last,costume;
 actor.fit=profile=>{
  fit(profile);
  const stamp=JSON.stringify([profile,actor.portrait]);
  if(stamp===last)return;
  last=stamp;profile=supported(profile);
  const active=[],scale=1+(profile.height||0)*.00075;
  controls.forEach((n,i)=>{const w=profile[n];if(w)active.push([(2*i+Number(w>0))*stride,Math.abs(w)/2000000])});
  for(const {geo,p,start} of parts){
   const pos=geo.attributes.position;blend(pos.array,p,deltas,start,active,scale);
   if(pos===body.position)for(const [i,j] of seam)pos.copyAt(i,anchor.position,j);
   pos.needsUpdate=true;shadeSmooth(geo);bounds(geo);
   if(pos===body.position)joinNormals(neck,anchor.normal.array,body.normal.array);
  }
  drape(top.geometry,bottom.geometry,scale);
  costume?.refit();actor.refreshSeat();
 };
 actor.fit({});
 costume=tailor(actor,costumes[name],{top,bottom,shoes,body:skin,head:model.getObjectByName('mesh_head'),hair:model.children.find(o=>o.name.startsWith('mesh_hair-'))},{small:!!kit.suffix});
 for(const mesh of costume.meshes){model.add(mesh);actor.addSurface(mesh)}
 actor.costume=costume;
 // The materials, the geometry and the images of the extra parts are released with the other surfaces.
 actor.dispose=()=>{for(const t of costume.textures)t.dispose();dispose()};
 return actor;
}
