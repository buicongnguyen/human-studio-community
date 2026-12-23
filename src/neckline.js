/* Human Studio Community · Original code © 2026 Bui Cong Nguyen · SolluxLabs.com
 * SPDX-License-Identifier: MPL-2.0
 * This Source Code Form is subject to the terms of the Mozilla Public
 * License, v. 2.0. If a copy of the MPL was not distributed with this
 * file, You can obtain one at https://mozilla.org/MPL/2.0/. */
// The neck skin continues under the shirt toward the shoulders. The shirt follows a raised
// arm there and the skin does not, so its hidden end came out through the cloth in a T-pose.
// Skin this far outside the neckline never shows in the rest pose.
const COVER=.035;
// Pure geometry: {position,index} of both meshes in bind space, neck height and arm joint x.
// Returns the skin index without the covered triangles.
export function keepVisible(skin,shirt,neckY,armX){
 const p=shirt.position,ids=new Map(),id=[],edges=new Map(),rim=[];
 // Join vertices split by UV seams, so that only real openings have single edges.
 for(let i=0;i<p.length;i+=3){
  const key=[p[i],p[i+1],p[i+2]].map(v=>Math.round(v*1e4)).join();
  if(!ids.has(key))ids.set(key,i);
  id.push(ids.get(key));
 }
 for(let t=0;t<shirt.index.length;t+=3)for(let k=0;k<3;k++){
  const a=id[shirt.index[t+k]],b=id[shirt.index[t+(k+1)%3]],key=a<b?a+','+b:b+','+a;
  edges.set(key,edges.has(key)?null:[a,b]);
 }
 const near=(x,y)=>y>neckY-.16&&Math.abs(x)<armX;
 for(const edge of edges.values()){
  if(!edge||edge.some(i=>!near(p[i]/.9,p[i+1])))continue;
  const [a,b]=edge;rim.push([p[a],p[a+2],p[b],p[b+2]]);
 }
 // Distance outside the neckline, seen from above. Skin inside it or away from the neck stays.
 function covered(i){
  const x=skin.position[3*i],y=skin.position[3*i+1],z=skin.position[3*i+2];
  if(!near(x,y))return null;
  let inside=false,best=Infinity;
  for(const [ax,az,bx,bz] of rim){
   if((az>z)!==(bz>z)&&x<(bx-ax)*(z-az)/(bz-az)+ax)inside=!inside;
   const ux=bx-ax,uz=bz-az,t=Math.min(1,Math.max(0,((x-ax)*ux+(z-az)*uz)/(ux*ux+uz*uz||1)));
   best=Math.min(best,Math.hypot(x-ax-t*ux,z-az-t*uz));
  }
  return inside?0:best;
 }
 if(rim.length<8)return skin.index; // No closed neckline. Leave the skin alone.
 const depth=Array.from({length:skin.position.length/3},(_,i)=>covered(i));
 const kept=[];
 for(let t=0;t<skin.index.length;t+=3){
  const tri=[skin.index[t],skin.index[t+1],skin.index[t+2]],d=tri.map(i=>depth[i]);
  if(d.includes(null)||Math.max(...d)<=COVER)kept.push(...tri);
 }
 return kept;
}
export function trimNeck(model){
 const body=model.getObjectByName('mesh_body'),shirt=model.children.find(o=>/^mesh_tee-/.test(o.name));
 if(!body?.geometry.index||!shirt?.geometry.index)return;
 const bind=name=>{
  const {bones,boneInverses}=body.skeleton;
  return boneInverses[bones.findIndex(b=>b.name===name)].clone().invert().elements;
 };
 const data=({geometry:g})=>({position:g.attributes.position.array,index:g.index.array});
 const kept=keepVisible(data(body),data(shirt),bind('Neck')[13],Math.abs(bind('LeftArm')[12]));
 if(kept.length<body.geometry.index.count)body.geometry.setIndex(kept);
}
