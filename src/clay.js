/* Human Studio Community · Original code © 2026 Bui Cong Nguyen · SolluxLabs.com
 * SPDX-License-Identifier: MPL-2.0
 * This Source Code Form is subject to the terms of the Mozilla Public
 * License, v. 2.0. If a copy of the MPL was not distributed with this
 * file, You can obtain one at https://mozilla.org/MPL/2.0/. */
// White Clay body: one smooth surface on the character's own 112 joints, from the edge of the
// neck skin to the fingers and toes. It is not the Clay view, which only recolors what is there.
import * as T from 'three';
import {wear,throatSkin} from './bodies.js';

export const FORMAT='hs-clay/1';
const UNIT=1/16000,STEP=20000,MATERIAL={name:'white-clay',color:0xcacccd,roughness:.86,metalness:0,side:T.DoubleSide};
const whole=(v,low,high)=>Number.isSafeInteger(v)&&v>=low&&v<=high;
const words=(list,most)=>Array.isArray(list)&&list.length>0&&list.length<=most&&list.every(n=>typeof n==='string')&&new Set(list).size===list.length;
const side=name=>/^(Left|Right)(?!Shoulder|UpLeg)/.exec(name)?.[1];

// Reads and checks one file. Pure, so the tests can feed it broken files.
// `controls`: the body sliders of the character. Both files have to follow the same ones.
export function readClay(data,{id,suffix},bones,controls){
 const end=data.subarray(0,1<<14).indexOf(10),fail=what=>{throw Error('Wrong clay '+what)};
 if(end<2)throw Error('Broken clay body');
 const meta=JSON.parse(new TextDecoder().decode(data.subarray(0,end)));
 if(meta?.format!==FORMAT||meta.id!==id||meta.lod!==suffix||meta.bones!==112||bones.length!==112)fail('body');
 if(meta.unit!==UNIT||meta.step!==STEP)fail('scale');
 if(!words(meta.joints,112)||meta.joints.some(name=>!bones.includes(name)))fail('rig');
 if(!words(meta.controls,64)||meta.controls.join()!==controls.join())fail('sliders');
 const {points,corners,rim,neck}=meta;
 if(!whole(points,500,20000)||!whole(corners,3000,120000)||corners%3||!whole(rim,20,200))fail('counts');
 if(!(Math.abs(neck?.at)<.1&&Array.isArray(neck.line)&&neck.line.length===5&&neck.line[0]>1.2&&neck.line[0]<1.7&&neck.line.slice(1).every(v=>Math.abs(v)<.1)))fail('neck');
 // The size is known before anything is built.
 const stride=points*3,size=stride*2+corners*2+points*8+stride*2*2*controls.length,body=data.slice(end+1);
 if(body.length<size)throw Error('Incomplete clay body');
 if(body.length>size)throw Error('Broken clay body');
 let at=0;
 const take=(Type,length)=>new Type(body.buffer.slice(at,at+=length*Type.BYTES_PER_ELEMENT));
 const shell={...meta,position:Float32Array.from(take(Int16Array,stride),v=>v*UNIT),index:take(Uint16Array,corners),
  joint:take(Uint8Array,points*4),weight:take(Uint8Array,points*4),deltas:take(Int16Array,stride*2*controls.length)};
 checkSurface(shell);
 checkWeights(shell);
 checkOffsets(shell);
 shell.joint=shell.joint.map(j=>bones.indexOf(meta.joints[j]));
 return shell;
}
// One closed skin with one opening, the neck. Every triangle faces the same way as its neighbours.
export function checkSurface({position,index,points,rim}){
 const fail=what=>{throw Error('Wrong clay surface: '+what)},edges=new Map(),parent=Array.from({length:points},(_,i)=>i);
 const root=i=>{while(parent[i]!==i)i=parent[i]=parent[parent[i]];return i};
 let volume=0;
 for(let i=0;i<index.length;i+=3){
  const t=[index[i],index[i+1],index[i+2]];
  if(t.some(v=>v>=points)||new Set(t).size<3)fail('triangle');
  // The turned-in part of the collar is last, so that it can be left out of the shading.
  if(t.some(v=>v<rim)!==(i>=index.length-rim*6))fail('collar');
  for(let k=0;k<3;k++){
   const key=t[k]*65536+t[(k+1)%3];
   if(edges.has(key))fail('direction');
   edges.set(key,true);parent[root(t[k])]=root(t[(k+1)%3]);
  }
  const [a,b,c]=t.map(v=>v*3);
  volume+=position[a]*(position[b+1]*position[c+2]-position[b+2]*position[c+1])
   +position[a+1]*(position[b+2]*position[c]-position[b]*position[c+2])
   +position[a+2]*(position[b]*position[c+1]-position[b+1]*position[c]);
 }
 const next=new Map();
 for(const key of edges.keys()){
  const a=Math.floor(key/65536),b=key%65536;
  if(edges.has(b*65536+a))continue;
  if(a>=rim||b>=rim||next.has(a))fail('opening');
  next.set(a,b);
 }
 let steps=0,here=0;
 do{here=next.get(here);steps++}while(here&&steps<=rim);
 if(steps!==rim||next.size!==rim)fail('neck');
 const top=root(0);
 for(let i=0;i<points;i++)if(root(i)!==top)fail('pieces');
 const low=[Infinity,Infinity,Infinity],high=low.map(v=>-v);
 position.forEach((v,i)=>{low[i%3]=Math.min(low[i%3],v);high[i%3]=Math.max(high[i%3],v)});
 const [w,h,d]=high.map((v,k)=>v-low[k]);
 // Six times the volume of a body, open at the neck, in cubic metres.
 if(!(Math.abs(low[1])<.001&&h>1.2&&h<2&&w>.6&&w<2&&d>.12&&d<.6&&volume>.15&&volume<1.2))fail('size');
}
export function checkWeights({joint,weight,joints,points}){
 const fail=what=>{throw Error('Wrong clay weights: '+what)},led=new Set();
 if(joint.some(j=>j>=joints.length))fail('joint'); // Slots without weight are exported too.
 for(let i=0;i<points;i++){
  let sum=0;const sides=new Set(),fingers=new Set();
  for(let k=i*4;k<i*4+4;k++){
   if(!weight[k])continue;
   sum+=weight[k];
   const name=joints[joint[k]];
   if(weight[k]>127)led.add(name);
   if(weight[k]<13)continue; // Under 5 % the pull of a far joint cannot be seen.
   if(side(name))sides.add(side(name));
   const finger=/Hand(Thumb|Index|Middle|Ring|Pinky)[23]/.exec(name);
   if(finger)fingers.add(finger[1]);
  }
  if(sum!==255)fail('sum');
  if(sides.size>1)fail('sides');
  if(fingers.size>1)fail('fingers');
 }
 const missing=['Left','Right'].flatMap(s=>['Thumb','Index','Middle','Ring','Pinky'].flatMap(f=>[1,2,3].map(n=>s+'Hand'+f+n))).find(n=>!led.has(n));
 if(missing)fail(missing);
}

// Every slider moves something, and nothing further than 8 cm from where it was.
export function checkOffsets({deltas,controls,points}){
 const each=points*6,most=.08*STEP;
 controls.forEach((name,k)=>{
  let far=0;
  for(let i=k*each;i<(k+1)*each;i++)far=Math.max(far,Math.abs(deltas[i]));
  if(!far||far>most)throw Error('Wrong clay slider: '+name);
 });
}

// Height of the collar in one direction from the middle of the neck.
export const collarLine=({at,line},x,z)=>line.reduce((y,v,k)=>y+v*Math.cos(k*Math.atan2(x,z-at)),0);
// The hidden edge of the collar has to lie under the skin all the way round, or the neck is open.
export function checkCollar({position,rim},skin){
 const {position:p}=skin.attributes,index=skin.index.array,a=new T.Vector3(),ray=new T.Ray(),hit=new T.Vector3(),t=[new T.Vector3(),new T.Vector3(),new T.Vector3()];
 const middle=new T.Vector3();
 for(let i=0;i<rim;i++)middle.add(a.fromArray(position,i*3).divideScalar(rim));
 for(let i=0;i<rim;i++){
  a.fromArray(position,i*3);
  ray.origin.set(middle.x,a.y,middle.z);ray.direction.set(a.x-middle.x+1e-5,0,a.z-middle.z); // Not exactly along the seam in the middle.
  const reach=ray.direction.length();ray.direction.normalize();
  let far=0;
  for(let k=0;k<index.length;k+=3){
   t.forEach((v,n)=>v.fromBufferAttribute(p,index[k+n]));
   if(ray.intersectTriangle(t[0],t[1],t[2],false,hit))far=Math.max(far,hit.distanceTo(ray.origin));
  }
  // Measured level, so on the slope toward the shoulder the 5 mm of the collar look like more.
  if(!(far>reach-.002&&far<reach+.018))throw Error('Loose collar');
 }
}

export const clay=(src,style,human)=>wear(src,style,human,'clay',(actor,data,kit)=>{
 const {model}=actor,body=model.getObjectByName('mesh_body'),{skeleton}=body;
 const shell=readClay(data,kit,skeleton.bones.map(b=>b.name),actor.sliders);
 const {position:rest,deltas,rim}=shell,stride=rest.length;
 const g=new T.BufferGeometry(),place=new T.BufferAttribute(rest.slice(),3);
 g.setAttribute('position',place);
 g.setAttribute('normal',new T.BufferAttribute(new Float32Array(stride),3));
 g.setAttribute('skinIndex',new T.BufferAttribute(shell.joint,4));
 g.setAttribute('skinWeight',new T.BufferAttribute(shell.weight,4,true));
 g.setIndex(new T.BufferAttribute(shell.index,1));
 const mesh=new T.SkinnedMesh(g,new T.MeshStandardMaterial(MATERIAL));
 mesh.name='mesh_clay';mesh.frustumCulled=false;
 mesh.position.copy(body.position);mesh.quaternion.copy(body.quaternion);mesh.scale.copy(body.scale);
 model.add(mesh);mesh.bind(skeleton,body.bindMatrix);actor.addSurface(mesh);
 // The skin goes on under the collar, down to the collar's hidden edge and a little further.
 actor.fit({});
 const neck=throatSkin(actor,(x,y,z)=>y-collarLine(shell.neck,x,z),{reach:.13,end:.012,sunk:.0045});
 neck.follow();checkCollar(shell,neck.geometry);
 // Shaded without the turned-in part, or its sharp fold would show as creases along the collar.
 const {normal}=g.attributes,outer=new T.BufferGeometry();
 outer.setAttribute('position',place);outer.setAttribute('normal',normal);
 outer.setIndex(new T.BufferAttribute(shell.index.subarray(0,-rim*6),1));
 mesh.shade=()=>{
  outer.computeVertexNormals();
  for(let i=0;i<rim;i++)normal.setXYZ(i,0,1,0); // A look into the collar sees this part from above.
 };
 const fit=actor.fit;
 let last;
 const {moveParts}=actor;if(moveParts)actor.moveParts=(...all)=>{moveParts(...all);last=undefined}; // Fine hair moves the skin later.
 actor.fit=profile=>{
  const key=JSON.stringify([profile,actor.portrait]);
  if(key===last)return;
  last=key;fit(profile);
  // Always from the unchanged surface, like the person, so nothing adds up over time.
  const active=[],scale=1+(profile.height||0)*.00075,to=place.array;
  shell.controls.forEach((name,i)=>{const v=profile[name];if(v)active.push([(i*2+Number(v>0))*stride,Math.abs(v)/100/STEP])});
  for(let i=0;i<stride;i++){
   let v=rest[i];
   for(const [from,w] of active)v+=deltas[from+i]*w;
   to[i]=v*scale;
  }
  place.needsUpdate=true;
  neck.follow();
  mesh.shade();
  g.computeBoundingBox();g.computeBoundingSphere();
 };
 actor.clay={shell,mesh,neck};
});
