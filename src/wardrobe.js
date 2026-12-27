/* Human Studio Community · Original code © 2026 Bui Cong Nguyen · SolluxLabs.com
 * SPDX-License-Identifier: MPL-2.0
 * This Source Code Form is subject to the terms of the Mozilla Public
 * License, v. 2.0. If a copy of the MPL was not distributed with this
 * file, You can obtain one at https://mozilla.org/MPL/2.0/. */
import {lookup,wardrobe,hairs} from './catalog.js';
import {combed} from './hair.js';
import * as T from 'three';
import {character} from './rig.js';
import {bodyOf} from './bodies.js';
import {android} from './android.js';
import {clay} from './clay.js';
import {tank} from './sport.js';
import {costumed} from './costume.js';
import {gown} from './dress.js';
import {costumesFor,extrasOf} from './costumes.js';
import {garmented,readOutfit} from './garments.js';
import {unpack} from './body.js';
import {withTrousers} from './trousers.js';
import {plan} from './detail.js';
import {fetchOutfit,libraryId} from './library.js';
import {shadeSmooth} from './seams.js';
import {finishLook,finishHair,releaseImage} from './finish.js';
import {beside} from './away.js';
import {settleHair} from './scalp.js';
import {hairPainter} from './streaks.js';
import {wearGlasses} from './glasses.js';
import {wearFit} from './fit/wear.js';
import {naturalize,grownUp,isNatural} from './natural.js';
import {goOn} from './change.js';
import {closedLids} from './lids.js';

// Match the shared neck edge before deforming either mesh. Same-detail
// heads share vertex order, even when the outfit hides different skin.
export function neckPairs(from,skin){
 const key=(p,i)=>[p.getX(i),p.getY(i),p.getZ(i)].join('/');
 const row=new Map(),pairs=[];
 for(let i=0;i<from.count;i++)row.set(key(from,i),i);
 for(let i=0;i<skin.count;i++){
  const j=row.get(key(skin,i));if(j!=null)pairs.push([i,j]);
 }
 return pairs;
}

export function unload(hidden,visible){
 const used=new Set(visible.filter(o=>o.isMesh).flatMap(o=>Object.values(o.material)).filter(t=>t?.isTexture).map(t=>t.source));
 for(const {material} of hidden.filter(o=>o.isMesh))for(const [slot,tex] of Object.entries(material)){
  if(!tex?.isTexture||used.has(tex.source))continue;
  tex.dispose();releaseImage(tex.image);material[slot]=null;
 }
}
// The costly parts are made in a turn of their own, so that the page can answer in between.
const breath=()=>new Promise(go=>setTimeout(go));
// Every view and every download builds its character here.
const others={'white-clay':clay,android};
// `how.wanted`: see goOn. The rest of `how` is for the natural parts.
export async function dressed(src,style={},how){
 // A fitted face brings its own hair. The other bodies look at the head as it is in the file.
 const other=others[bodyOf(src,style)],actor=await (other?other(src,{...style,raw:true},(from,look)=>human(from,look,how)):human(src,style,how));
 try{goOn(how);if(plan()){await finishHair(actor,beside);goOn(how)}finishLook(actor);
  // Before the fine skin, the make-up of a fitted face and any color, which all lie on top. Face Fit measures the plain head.
  const kit=grownUp(src);if(kit&&!style.raw&&(how?.on??isNatural()))closedLids(actor,kit.family==='male');
  if(style.fit)wearFit(actor,style.fit);
  // The coarse hair of a light head lies in the scalp in some places. The scalp goes in there under a fitted face too, or it shows above the forehead.
  if(style.fit?lookup(src)?.suffix:other)settleHair(actor,lookup(src));
  actor.finished=true;colorHair(actor);wearGlasses(actor);if(plan()){await breath();goOn(how)}naturalize(actor,src,style,how);actor.applyStyle(style);return actor}catch(err){actor.dispose();throw err}
}
// A second colour in the hair, and how freely it swings. The wig may come from another character.
function colorHair(actor){
 const {applyStyle,dispose}=actor,hair=actor.model.children.find(o=>o.name.startsWith('mesh_hair-'));
 let painter;
 actor.applyStyle=look=>{
  applyStyle(look);actor.swing=look?.swing??50;
  if(!hair||!look?.streak&&!look?.hair&&!painter)return;
  if(painter===undefined)painter=hairPainter(hair);
  if(painter)hair.material.color.copy(painter.paint(look.streak,look.streakColor||'#e0b36a',hair.material.color));
 };
 actor.dispose=()=>{painter?.paint();dispose()};
}
async function human(src,style,how){
 const {suffix,family}=lookup(src);
 if(family==='female'&&style.outfit==='tank'){
  const {outfit,footwear,...look}=style;
  const actor=await human(src,look,how);
  try{goOn(how);return await tank(actor,lookup(src),style)}catch(e){actor.dispose();throw e}
 }
 if(style.outfit==='mine'&&style.design){
  // Start from the clothes with the most skin: a cut sleeve or a short skirt shows it.
  const {footwear,shirt,bottom,design,...look}=style;
  const actor=await human(src,{...look,outfit:Object.keys(wardrobe[family].outfit)[1]},how);
  try{goOn(how);return await costumed(actor,lookup(src),null,design)}catch(e){actor.dispose();throw e}
 }
 const worn=costumesFor(family),more=libraryId(style.outfit);
 if(more){
  const {outfit,footwear,shirt,bottom,...look}=style,ready=fetchOutfit(more,family);ready.catch(()=>{});
  const actor=await human(src,look,how);
  try{const clothes=await withTrousers(await ready,how);goOn(how);return await garmented(actor,lookup(src),clothes)}catch(e){actor.dispose();throw e}
 }
 if(Object.hasOwn(worn,style.outfit||'')){
  const {outfit,footwear,shirt,bottom,coat,variant,...look}=style,{colors}=worn[outfit],dress=colors?.[variant]?.dress??worn[outfit].dress;
  // Some costumes are a dress for women. A family story asks for the warm coat.
  if(dress&&family==='female'&&!coat){
   const actor=await human(src,{...look,outfit:'tank'},how);
   try{goOn(how);return gown(actor,dress,{small:!!suffix})}catch(e){actor.dispose();throw e}
  }
  const actor=await human(src,look,how);
  try{const clothes=await withTrousers(readOutfit(await unpack('outfits/'+outfit+'.outfit'),outfit),how);goOn(how);return await garmented(actor,lookup(src),clothes,extrasOf(outfit),worn[outfit])}catch(e){actor.dispose();throw e}
 }
 // Clothes and hats are measured on the finished head.
 const actor=await plain(src,style,how);
 try{if(!style.fit&&!style.raw)settleHair(actor,lookup(src));return actor}catch(e){actor.dispose();throw e}
}
// A character with its hair and one of the built-in kits.
async function plain(src,style,how){
 if(hairs.includes(style.haircut)){
  const {haircut,...look}=style,actor=await plain(src,look,how);
  try{goOn(how);await combed(actor,lookup(src),haircut);actor.applyStyle(style);return actor}catch(e){actor.dispose();throw e}
 }
 const {id,suffix,alt,kit:defaultKit,family,hair:defaultHair}=lookup(src);
 // Dedicated variants are baked from identical definitions except for their wardrobe.
 // When both parts change, load only the other variant.
 if((family==='male'||id==='f01')&&style.outfit&&style.outfit!==defaultKit&&style.haircut&&style.haircut!==defaultHair){
  const alternate=await character(alt+suffix+'.glb',how);
  alternate.applyStyle(style);return alternate;
 }
 const actor=await character(src,how);
 const suit=style.outfit||defaultKit;
 const hair=style.haircut||actor.model.children.find(m=>m.name.startsWith('mesh_hair-')).name.slice(10);
 if(suit===defaultKit&&actor.model.getObjectByName('mesh_hair-'+hair)){actor.applyStyle(style);return actor}
 const donors=new Map(),swaps=[];
 async function get(code){
  if(code===id)return actor;
  if(!donors.has(code))donors.set(code,await character(code+suffix+'.glb',how));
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
  const removed=[],neck=new Map();
  for(const [other,pattern] of [[kit,/^mesh_(body$|tee-|leggings-|shorts-|base-shorts|jeans-|sneakers-)/],[wig,/^mesh_hair-/]]){
   if(other===actor)continue;
   for(const original of other.model.children.filter(m=>pattern.test(m.name))){
    const mesh=original.clone();
    // The wearer owns the skin atlas. A Studio head may require vertex
    // colours that its body does not supply: reuse the body material.
    if(mesh.name==='mesh_body'){
     mesh.material=body.material;
     const from=other.model.getObjectByName('mesh_head').geometry.attributes.position;
     neck.set(mesh,neckPairs(from,mesh.geometry.attributes.position));
    }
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
  // A change of the head itself asks for a new fit, also in the same shape. Then the borrowed parts begin again from their own form, too.
  const {moveParts}=actor;if(moveParts)actor.moveParts=(...all)=>{moveParts(...all);for(const d of donors.values())d.moveParts?.({});last=undefined};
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
    const isNeck=mesh.name==='mesh_body',crown=mesh.name.startsWith('mesh_hair-');
    const seam=head.min.y;
    for(let i=0;i<position.count;i++){
     v.fromBufferAttribute(position,i);
     for(let k=0;k<4;k++)v.addScaledVector(diff[skinIndex.getComponent(i,k)],skinWeight.getComponent(i,k));
     if(crown){
      const w=T.MathUtils.smoothstep(v.y-seam,.05,.18);
      v.x*=1+.035*w;v.y+=.006*w;v.z+=(v.z-.04)*.035*w;
     }
     position.setXYZ(i,v.x,v.y,v.z);
    }
    if(isNeck){
     // Only seam vertices belong on the head ring. Nearest-point snapping
     // also collapsed the row below it, which separated again on head turns.
     const anchor=actor.model.getObjectByName('mesh_head').geometry.attributes;
     for(const [i,j] of neck.get(mesh))position.copyAt(i,anchor.position,j);
     shadeSmooth(g);
     for(const [i,j] of neck.get(mesh))for(const k of ['normal','skinIndex','skinWeight']){
      g.attributes[k].copyAt(i,anchor[k],j);g.attributes[k].needsUpdate=true;
     }
    }
    position.needsUpdate=true;g.computeBoundingBox();g.computeBoundingSphere();
   }
   actor.refreshSeat();
  };
  // A borrowed part still gets its color from the character it came with.
  const {tint,recolor}=actor;
  actor.tint=material=>{for(const d of [{tint},...donors.values()]){const color=d.tint(material);if(color)return color}};
  actor.recolor=material=>{recolor(material);for(const d of donors.values())d.recolor(material)};
  actor.applyStyle=look=>{apply(look);for(const d of donors.values())d.applyStyle(look)};
  actor.applyStyle(style);
  return actor;
 }catch(e){actor.dispose();throw e}
}
