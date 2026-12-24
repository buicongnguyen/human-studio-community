/* Human Studio Community · © 2026 Bui Cong Nguyen · SolluxLabs.com
 * SPDX-License-Identifier: MPL-2.0 */
// Real garments. Every point of a garment is bound to three points of the base mesh with an offset that grows with
// the body (the rule of MakeHuman), so one file for an outfit fits every character and every body setting.
import * as T from 'three';
import {unpack,supported,blend,bounds} from './body.js';
import {studioMaterial} from './studio-light.js';
import {joinNormals} from './seams.js';
import {tailor} from './tailor.js';

const POINTS=19158,SKIN=13380,STEP=1e4;
function reader(data,name){
 const fail=()=>{throw Error('Invalid '+name)},end=data.subarray(0,65536).indexOf(10);
 if(end<=0)fail();
 const meta=JSON.parse(new TextDecoder().decode(data.subarray(0,end)));
 if(meta?.version!==1)fail();
 let at=end+1;
 return {meta,fail,done:()=>at===data.length||fail(),
  take(Type,n){const size=Type.BYTES_PER_ELEMENT*n;if(!Number.isSafeInteger(n)||n<0||at+size>data.length)fail();const out=new Type(Uint8Array.from(data.subarray(at,at+size)).buffer);at+=size;return out}};
}
const weights=(bone,weight)=>{for(let i=0;i<weight.length;i+=4)if(weight[i]+weight[i+1]+weight[i+2]+weight[i+3]!==65535)return false;return bone.every(b=>b<112)};
/** The base mesh of a character, with a change for both ends of each body slider. */
export function readFigure(data,id,controls){
 const {meta,fail,take,done}=reader(data,'figure');
 if(meta.id!==id||meta.vertices!==POINTS||meta.controls?.join()!==controls.join()||meta.skins?.length!==2)fail();
 const stride=3*POINTS,row=out=>{const a=take(Uint8Array,2*stride);for(let k=0,at=0;k<3;k++){let v=0;for(let i=k;i<stride;i+=3,at++){v+=(a[at]|a[stride+at]<<8)<<16>>16;out[i]=v}}return out};
 const base=row(new Float32Array(stride)).map(v=>v/STEP);
 const skins=meta.skins.map(({vertices:n,indices,seam})=>{
  const s={index:take(Uint16Array,indices),owner:take(Uint16Array,n),uv:take(Float32Array,2*n),bone:take(Uint8Array,4*n),weight:take(Uint16Array,4*n),seam};
  if(indices%3||s.index.some(i=>i>=n)||s.owner.some(v=>v>=SKIN)||!weights(s.bone,s.weight)||!(seam?.length>=20)||seam.some(([i])=>!(i>=0&&i<n)))fail();
  return s;
 });
 const deltas=new Int16Array(2*controls.length*stride);
 for(let k=0;k<2*controls.length;k++)row(deltas.subarray(k*stride,(k+1)*stride));
 done();
 return {base,skins,deltas,stride};
}
const MOST=70000,SLOTS=new Set(['top','bottom','dress','shoes','hat','mask','gloves']);
/** One outfit. It may come from another site, so nothing in it is taken on trust. */
export function readOutfit(data,id,slots=SLOTS){
 const {meta,fail,take,done}=reader(data,'outfit'),text=v=>typeof v==='string'&&v.length<200;
 if(meta.id!==id||!Array.isArray(meta.parts)||!meta.parts.length||meta.parts.length>12)fail();
 if(!text(meta.label)||!Array.isArray(meta.credits)||meta.credits.some(c=>![c.name,c.author,c.license].every(text)))fail();
 const hidden=take(Uint16Array,meta.hidden),pressed=take(Uint16Array,meta.pressed);
 if([hidden,pressed].some(a=>a.some(v=>v>=SKIN)))fail();
 const parts=meta.parts.map(p=>{
  const {points:m,vertices:n,indices}=p;
  if(!text(p.name)||!/^[\w.-]+$/.test(p.name)||!slots.has(p.slot)||!(m>2)||!(n>=m)||n>65535||!(indices>0)||indices%3||indices>3*MOST)fail();
  if(p.scale?.length!==3||p.scale.some(([a,b,size])=>!(a>=0&&a<POINTS&&b>=0&&b<POINTS&&size>=0&&size<9)))fail();
  if(p.color!=null&&!/^#[0-9a-f]{6}$/i.test(p.color))fail();
  const g={...p,on:take(Uint16Array,3*m),share:take(Float32Array,3*m),offset:take(Float32Array,3*m),bone:take(Uint8Array,4*m),weight:take(Uint16Array,4*m),owner:take(Uint16Array,n),uv:take(Float32Array,2*n),index:take(Uint16Array,indices)};
  if(g.on.some(v=>v>=POINTS)||g.owner.some(v=>v>=m)||g.index.some(v=>v>=n)||!weights(g.bone,g.weight)||![g.share,g.offset,g.uv].every(a=>a.every(Number.isFinite)))fail();
  return g;
 });
 const images=parts.map(p=>({map:p.map&&take(Uint8Array,p.map),normal:p.normal&&take(Uint8Array,p.normal)}));
 done();
 return {meta,hidden,pressed,parts,images};
}
/** Put the points of a garment on a body. */
export function fitPoints({on,share,offset,scale},base,out=new Float32Array(on.length)){
 const size=scale.map(([a,b,long],k)=>long?Math.abs(base[3*a+k]-base[3*b+k])/long:1);
 for(let i=0;i<on.length;i+=3)for(let k=0;k<3;k++)out[i+k]=base[3*on[i]+k]*share[i]+base[3*on[i+1]+k]*share[i+1]+base[3*on[i+2]+k]*share[i+2]+offset[i+k]*size[k];
 return out;
}
// Normals on the points of the surface itself, so a seam of the picture never shows in the light.
export function shade(points,owner,index,out,sums){
 sums.fill(0);
 for(let t=0;t<index.length;t+=3){
  const a=3*owner[index[t]],b=3*owner[index[t+1]],c=3*owner[index[t+2]];
  const x=points[b]-points[a],y=points[b+1]-points[a+1],z=points[b+2]-points[a+2],u=points[c]-points[a],v=points[c+1]-points[a+1],w=points[c+2]-points[a+2];
  const nx=y*w-z*v,ny=z*u-x*w,nz=x*v-y*u;
  for(const i of [a,b,c]){sums[i]+=nx;sums[i+1]+=ny;sums[i+2]+=nz}
 }
 for(let i=0;i<owner.length;i++){const j=3*owner[i],l=Math.hypot(sums[j],sums[j+1],sums[j+2])||1;out[3*i]=sums[j]/l;out[3*i+1]=sums[j+1]/l;out[3*i+2]=sums[j+2]/l}
}
export async function texture(bytes,side,color){
 const options={colorSpaceConversion:'none',premultiplyAlpha:'none'};
 let image=await createImageBitmap(new Blob([bytes],{type:'image/webp'}),options);
 if(image.width>side){const next=await createImageBitmap(image,{...options,resizeWidth:side,resizeHeight:side,resizeQuality:'high'});image.close();image=next}
 const map=new T.Texture(image);map.flipY=false;map.wrapS=map.wrapT=T.RepeatWrapping;map.anisotropy=4;if(color)map.colorSpace=T.SRGBColorSpace;map.needsUpdate=true;
 return map;
}
const spread=(a,n,owner)=>{const out=new a.constructor(owner.length*n);for(let i=0;i<owner.length;i++)for(let k=0;k<n;k++)out[n*i+k]=a[n*owner[i]+k];return out};
/** What stays of the hair under a hat: everything below its edge, measured in 24 directions. */
export function belowHat(hat,hair){
 let cx=0,cz=0;for(let i=0;i<hat.length;i+=3){cx+=hat[i];cz+=hat[i+2]}cx/=hat.length/3;cz/=hat.length/3;
 const N=24,ring=new Float32Array(N).fill(Infinity),at=(x,z)=>(Math.round(Math.atan2(x-cx,z-cz)/Math.PI*N/2)+N)%N;
 for(let i=0;i<hat.length;i+=3){const k=at(hat[i],hat[i+2]);ring[k]=Math.min(ring[k],hat[i+1])}
 return Uint8Array.from({length:hair.length/3},(_,i)=>+(hair[3*i+1]<ring[at(hair[3*i],hair[3*i+2])]+.012));
}

/** `outfit` comes from `readOutfit`, `extras` are things the tailor adds: a cape, wings, a belt. */
export async function garmented(actor,kit,outfit,extras=[],{barefoot=false}={}){
 const {model,sliders:controls}=actor,small=!!kit.suffix,find=n=>model.children.find(o=>o.name.startsWith('mesh_'+n));
 const {base,skins,deltas,stride}=readFigure(await unpack(kit.id+'.figure'),kit.id,controls);
 const old=find('body'),head=find('head'),hair=find('hair-'),anchor=head.geometry.attributes,skin=skins[small?1:0],{skeleton,bindMatrix}=old;
 if(skin.seam.some(([,j])=>!(j<anchor.position.count)))throw Error('Wrong head');
 const maps=await Promise.all(outfit.parts.map(async(p,i)=>{const {map,normal}=outfit.images[i];return {map:map?await texture(map,small?512:1024,true):null,normalMap:normal&&!small?await texture(normal,1024):null}}));
 const shoes=barefoot||outfit.parts.some(p=>p.slot==='shoes');
 for(const o of [...model.children])if(/^mesh_(body$|tee-|leggings-|base-shorts|shorts-|jeans-)/.test(o.name)||shoes&&/^mesh_sneakers-/.test(o.name)){o.removeFromParent();(actor.unworn??=new Set()).add(o.geometry)}
 const make=(name,{index,owner,uv,bone,weight},material)=>{
  const g=new T.BufferGeometry();
  g.setIndex(new T.BufferAttribute(index,1));g.setAttribute('position',new T.BufferAttribute(new Float32Array(3*owner.length),3));g.setAttribute('normal',new T.BufferAttribute(new Float32Array(3*owner.length),3));
  g.setAttribute('uv',new T.BufferAttribute(uv,2));g.setAttribute('skinIndex',new T.BufferAttribute(new Uint16Array(bone),4));g.setAttribute('skinWeight',new T.BufferAttribute(weight,4,true));
  const mesh=new T.SkinnedMesh(g,material);mesh.name=name;mesh.frustumCulled=false;mesh.bind(skeleton,bindMatrix);model.add(mesh);actor.addSurface(mesh);return mesh;
 };
 // Skin under the cloth is not drawn.
 const under=new Uint8Array(SKIN),press=new Uint8Array(SKIN),keep=[];
 for(const v of outfit.hidden)under[v]=1;for(const v of outfit.pressed)press[v]=1;
 for(let t=0;t<skin.index.length;t+=3){const row=[0,1,2].map(k=>skin.index[t+k]);if(!row.every(i=>under[skin.owner[i]]))keep.push(...row)}
 const body=make('mesh_body',skin,old.material),shown=new T.BufferAttribute(Uint16Array.from(keep),1);
 const worn=outfit.parts.map((p,i)=>{
  const material=studioMaterial(new T.MeshStandardMaterial({side:T.DoubleSide,color:p.color||'#ffffff',roughness:p.roughness??.85,metalness:p.metalness??0,...maps[i],alphaTest:p.alpha?.4:0}));
  const mesh=make('mesh_'+(p.slot==='shoes'?'shoes-':'wear-')+p.name,{index:p.index,owner:p.owner,uv:p.uv,bone:spread(p.bone,4,p.owner),weight:spread(p.weight,4,p.owner)},material);
  return {p,mesh,points:new Float32Array(p.on.length),sums:new Float32Array(p.on.length)};
 });
 const a=body.geometry.attributes,place=j=>[0,1,2].map(k=>Math.round(anchor.position.getComponent(j,k)*2e4)).join(),ring=new Map();
 for(const [i,j] of skin.seam)for(const k of ['skinIndex','skinWeight'])for(let d=0;d<4;d++)a[k].setComponent(i,d,anchor[k].getComponent(j,d));
 for(const [i,j] of skin.seam)(ring.get(place(j))??ring.set(place(j),[]).get(place(j))).push([1,3*i]);
 for(let j=0;j<anchor.position.count;j++)ring.get(place(j))?.push([0,3*j]);
 const neck=[...ring.values()],now=new Float32Array(stride),sums=new Float32Array(3*SKIN),fit=actor.fit,dispose=actor.dispose,hat=worn.find(w=>w.p.slot==='hat'),locks=hair?.geometry.index;
 let last,costume;
 actor.fit=profile=>{
  fit(profile);
  const stamp=JSON.stringify([profile,actor.portrait]);
  if(stamp===last)return;
  last=stamp;profile=supported(profile);
  const active=[],scale=1+(profile.height||0)*.00075;
  controls.forEach((n,i)=>{const w=profile[n];if(w)active.push([(2*i+Number(w>0))*stride,Math.abs(w)/(100*STEP)])});
  blend(now,base,deltas,0,active,scale);
  // The light on the skin is worked out from all of it, also from what is covered.
  const p=a.position.array,n=a.normal.array;
  shade(now,skin.owner,skin.index,n,sums);
  skin.owner.forEach((v,i)=>{const d=press[v]*.004;for(let k=0;k<3;k++)p[3*i+k]=now[3*v+k]-d*n[3*i+k]});
  for(const [i,j] of skin.seam)a.position.copyAt(i,anchor.position,j);
  joinNormals(neck,anchor.normal.array,n);a.position.needsUpdate=a.normal.needsUpdate=true;bounds(body.geometry);
  for(const w of worn){
   const g=w.mesh.geometry,{position,normal}=g.attributes;fitPoints(w.p,now,w.points);
   w.p.owner.forEach((v,i)=>{for(let k=0;k<3;k++)position.array[3*i+k]=w.points[3*v+k]});
   shade(w.points,w.p.owner,w.p.index,normal.array,w.sums);position.needsUpdate=normal.needsUpdate=true;bounds(g);
  }
  if(hair&&hat){
   const stay=belowHat(hat.points,hair.geometry.attributes.position.array),ix=locks.array,left=[];
   for(let t=0;t<ix.length;t+=3)if(stay[ix[t]]&&stay[ix[t+1]]&&stay[ix[t+2]])left.push(ix[t],ix[t+1],ix[t+2]);
   hair.geometry.setIndex(new T.BufferAttribute(new ix.constructor(left),1));
  }
  costume?.refit();actor.refreshSeat();
 };
 if(hair&&outfit.meta.hair==='none')hair.visible=false;
 actor.fit({});
 body.geometry.setIndex(shown);
 const slot=(...names)=>worn.find(w=>names.includes(w.p.slot))?.mesh;
 costume=tailor(actor,{extras},{top:slot('top','dress'),bottom:slot('bottom'),body,head,hair},{small});
 for(const mesh of costume.meshes){model.add(mesh);actor.addSurface(mesh)}
 actor.costume=costume;actor.wearing=outfit.meta;
 actor.dispose=()=>{for(const t of costume.textures)t.dispose();dispose()};
 return actor;
}
