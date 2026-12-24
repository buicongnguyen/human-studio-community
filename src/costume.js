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
import {cutGarment} from './cut.js';
import {planOf} from './design.js';
import {costumes} from './costumes.js';
import {tailor} from './tailor.js';

const IDS='body,sweater-print,jeans-straight,sneakers-white';
/** `name` is a costume, or `design` holds an outfit made by the user. That one is cut, so it shows skin. */
export async function costumed(actor,kit,name,design){
 const key=kit.id+kit.suffix,controls=actor.sliders,{model}=actor;
 const {parts,deltas,stride,seam}=readSport(await unpack(key+'.costume'),key,controls,IDS);
 const old=model.getObjectByName('mesh_body'),anchor=model.getObjectByName('mesh_head').geometry.attributes;
 if(seam.some(([,j])=>j>=anchor.position.count))throw Error('Wrong head');
 // The fit of the first clothes still drives the face and the skeleton.
 for(const o of [...model.children])if((design?/^mesh_(tee-|leggings-|base-shorts|shorts-|jeans-)/:/^mesh_(body$|tee-|leggings-|base-shorts|shorts-|jeans-|sneakers-)/).test(o.name)){
  o.removeFromParent();(actor.unworn??=new Set()).add(o.geometry);
 }
 const cloth=roughness=>studioMaterial(new T.MeshStandardMaterial({side:T.DoubleSide,roughness})),materials=[old.material,cloth(.84),cloth(.86),cloth(.6)];
 if(design)return designed(actor,kit,{parts,deltas,stride,controls,old,materials,design});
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

// Clothes away from the body: more at the lower edge, nothing at the neck, and less between the legs.
function loosen(geo,amount,share){
 const {position:p,normal:n}=geo.attributes;
 if(amount)for(let i=0;i<p.count;i++){
  const k=amount*share[i]*(n.getX(i)*p.getX(i)<0&&share.legs?.3:1);
  p.setXYZ(i,p.getX(i)+k*n.getX(i),p.getY(i)+.4*k*n.getY(i),p.getZ(i)+k*n.getZ(i));
 }
}
const ramp=T.MathUtils.smoothstep;
function designed(actor,kit,{parts,deltas,stride,controls,old,materials,design}){
 const {model}=actor,{skeleton,bindMatrix}=old,index=new Map(skeleton.bones.map((b,i)=>[b.name,i]));
 // The complete garments stay out of sight. Shoes are worn as they are.
 const full=parts.slice(0,3).map(part=>{
  const g=part.geo=new T.BufferGeometry(),{index,p,normal,uv,bone,weight}=part;
  g.setIndex(new T.BufferAttribute(index,1));
  g.setAttribute('position',new T.BufferAttribute(p.slice(),3));g.setAttribute('normal',new T.BufferAttribute(normal.slice(),3));keepSmooth(g,p,normal);
  g.setAttribute('uv',new T.BufferAttribute(uv,2));
  g.setAttribute('skinIndex',new T.BufferAttribute(new Uint16Array(bone),4));g.setAttribute('skinWeight',new T.BufferAttribute(weight,4,true));
  return g;
 });
 const wear=(geo,i)=>{const mesh=new T.SkinnedMesh(geo,materials[i]);mesh.name='mesh_'+parts[i].id;mesh.frustumCulled=false;mesh.bind(skeleton,bindMatrix);model.add(mesh);actor.addSurface(mesh);return mesh};
 // The shoes of the short outfit go up to the ankle.
 const shoes=model.children.find(o=>o.name.startsWith('mesh_sneakers-')),skinFaces=old.geometry.index,clothes=[null,full[1],full[2]];
 const joint=n=>new T.Vector3().setFromMatrixPosition(skeleton.boneInverses[index.get(n)].clone().invert());
 const side=skeleton.bones.map(b=>{for(let p=b;p;p=p.parent){const m=/^(Left|Right)(Arm|ForeArm|Hand)/.exec(p.name);if(m)return m[1]==='Left'?1:-1}return 0});
 // Where a point is: how far down the arm (or no arm at all), and how far down the leg.
 function places(g){
  const {position:p,skinIndex:b,skinWeight:w}=g.attributes,v=new T.Vector3(),hips=joint('Hips').y,foot=joint('LeftFoot').y;
  const arms=['Left','Right'].map(n=>{const a=joint(n+'Arm'),d=joint(n+'Hand').sub(a);return [a,d.divideScalar(d.lengthSq())]});
  return Array.from({length:p.count},(_,i)=>{let s=0;for(let k=0;k<4;k++)s+=side[b.getComponent(i,k)]*w.getComponent(i,k);
   const [a,d]=arms[s<0?1:0];return {arm:Math.abs(s)>.5?v.fromBufferAttribute(p,i).sub(a).dot(d):-1,leg:(hips-p.getY(i))/(hips-foot),y:p.getY(i)}});
 }
 const fit=actor.fit,apply=actor.applyStyle,dispose=actor.dispose,scaleOf=profile=>1+(profile.height||0)*.00075;
 let profile={},last,made,worn=[],cuts=[],costume,plan,bare;
 // The complete clothes on this body, with this much room.
 function shapeClothes(){
  const active=[],scale=scaleOf(profile);
  controls.forEach((n,i)=>{const w=profile[n];if(w)active.push([(2*i+Number(w>0))*stride,Math.abs(w)/2000000])});
  for(const {geo,p,start} of parts.slice(1,3)){blend(geo.attributes.position.array,p,deltas,start,active,scale);geo.attributes.position.needsUpdate=true;shadeSmooth(geo);bounds(geo)}
  const [,top,bottom]=clothes,neck=top.boundingBox.max.y,waist=bottom.boundingBox.max.y,at=[places(top),places(bottom)];
  const upper=at[0].map(q=>q.arm>=0?ramp(q.arm,.08,.32):ramp(neck-q.y,.12*scale,.36*scale)),lower=at[1].map(q=>ramp(waist-q.y,.02*scale,.2*scale));
  lower.legs=true;
  loosen(top,.03*plan.loose*scale,upper);loosen(bottom,.022*plan.loose*scale,lower);
  if(plan.loose){shadeSmooth(top);shadeSmooth(bottom);bounds(top);bounds(bottom)}
  drape(top,bottom,scale);
 }
 function sew(next,draft){
  for(const mesh of [...worn,...costume?.meshes||[]]){mesh.removeFromParent();actor.removeSurface(mesh);mesh.geometry.dispose()}
  costume?.dispose();worn=[];
  plan=planOf(next);shapeClothes();
  const [,top,bottom]=clothes,{sleeve,hem,legs}=plan.cut,a=places(top),b=places(bottom);
  // The shortest top still covers the waistband.
  const low=hem==null||hem>=1?null:T.MathUtils.lerp(bottom.boundingBox.max.y-.03*scaleOf(profile),top.boundingBox.min.y,hem);
  cuts=[cutGarment(top,[a.map(q=>q.arm<0?.5:sleeve-q.arm),...low==null?[]:[a.map(q=>q.arm<0?q.y-low:1)]]),cutGarment(bottom,[b.map(q=>legs-q.leg)])];
  worn=cuts.map((c,i)=>wear(c.geo,i+1));
  // Skin only where nothing covers it. A little goes on under the edge of the cloth.
  const s=places(old.geometry),g=skinFaces.array,keep=[],cuff=Math.min(sleeve,1),shin=Math.min(legs,.99),hidden=i=>{const q=s[i];return q.arm>.02?q.arm<cuff-.09:q.arm<0&&q.leg>.02&&q.leg<shin-.09};
  for(let t=0;t<g.length;t+=3)if(!(hidden(g[t])&&hidden(g[t+1])&&hidden(g[t+2])))keep.push(g[t],g[t+1],g[t+2]);
  bare=new T.BufferAttribute(new g.constructor(keep),1);old.geometry.setIndex(bare);
  shoes.material.color.set(next.shoes);
  const design={...plan,shoes:null,top:{...plan.top,sleeve,hem:low??-9},legs:{...plan.legs,leg:true,end:legs}};
  costume=tailor(actor,design,{top:worn[0],bottom:worn[1],shoes,body:old,head:model.getObjectByName('mesh_head'),hair:model.children.find(o=>o.name.startsWith('mesh_hair-'))},{small:!!kit.suffix,draft});
  for(const mesh of costume.meshes){model.add(mesh);actor.addSurface(mesh)}
  actor.costume=costume;actor.refreshSeat();
 }
 actor.fit=next=>{
  // The light on the skin is worked out from all of it, also from what is covered.
  old.geometry.setIndex(skinFaces);fit(next);if(bare)old.geometry.setIndex(bare);
  const stamp=JSON.stringify([next,actor.portrait]);
  if(stamp===last)return;
  last=stamp;profile=supported(next);
  if(!plan)return;
  shapeClothes();for(const c of cuts)c.follow();
  costume.refit();actor.refreshSeat();
 };
 /** Another design on the same person. A draft is quick, for a slider that is still moving. */
 actor.applyStyle=look=>{
  apply(look);
  const key=JSON.stringify([look.design,!!actor.draft]);
  if(!look.design||key===made)return;
  made=key;sew(look.design,!!actor.draft);
 };
 actor.dispose=()=>{for(const t of costume?.textures||[])t.dispose();for(const g of clothes)g?.dispose();dispose()};
 actor.designed=true;
 actor.fit({});actor.applyStyle({design});
 return actor;
}
