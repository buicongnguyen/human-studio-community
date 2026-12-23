/* Human Studio Community · Original code © 2026 Bui Cong Nguyen · SolluxLabs.com
 * SPDX-License-Identifier: MPL-2.0
 * This Source Code Form is subject to the terms of the Mozilla Public
 * License, v. 2.0. If a copy of the MPL was not distributed with this
 * file, You can obtain one at https://mozilla.org/MPL/2.0/. */
// Android body: rigid plates and flexible sleeves on the character's own 112 joints.
// The person below stays complete, because the body presets and the poses are fitted on it.
import * as T from 'three';
import {lookup} from './catalog.js';
import {unpack} from './body.js';

export const FORMAT='hs-android/1';
export const hasAndroid=src=>!!lookup(src)?.android;
export const isAndroid=(src,style)=>style?.bodyMode==='android'&&hasAndroid(src);
// Sliders that move the plates less than a third as much as they move the person.
export const WEAK={c06:['shoulderMuscle','bustHeight','bustSpacing'],m01:['shoulderMuscle','thigh']};
// Plates replace these. The person's own neck ring, face and hair stay.
const HIDDEN=/^mesh_(body$|tee-|leggings-|shorts-|base-shorts|jeans-|sneakers-)/;
const LOOK=[
 {color:0xc3cad4,roughness:.34,metalness:.02},
 {color:0x262c34,roughness:.68,metalness:.08},
 {color:0x35d6e8,roughness:.4,metalness:0,emissive:0x0fb4cb,emissiveIntensity:.55}
];

// Reads and checks one sidecar. Pure, so the tests can feed it broken files.
export function readShell(data,{id,suffix},bones){
 const end=data.indexOf(10);
 const meta=JSON.parse(new TextDecoder().decode(data.subarray(0,end)));
 if(meta.format!==FORMAT||meta.id!==id||meta.lod!==suffix||meta.bones!==112||bones.length!==112)throw Error('Wrong android body');
 const palette=meta.joints.map(name=>bones.indexOf(name));
 if(palette.includes(-1))throw Error('Wrong android rig');
 const body=data.slice(end+1);
 let at=0;
 const take=(Type,length)=>{
  const bytes=length*Type.BYTES_PER_ELEMENT;
  if(at+bytes>body.length)throw Error('Incomplete android body');
  const out=new Type(body.buffer.slice(at,at+bytes));at+=bytes;return out;
 };
 const layers=meta.counts.map(([points,corners])=>({
  position:Float32Array.from(take(Int16Array,points*3),v=>v*meta.unit),index:take(Uint16Array,corners),
  joint:take(Uint8Array,points*4),weight:take(Uint8Array,points*4),blend:take(Uint8Array,points)
 }));
 if(at!==body.length||layers.length!==LOOK.length)throw Error('Broken android body');
 checkBinding(meta,layers);
 for(const layer of layers)layer.joint=layer.joint.map(j=>palette[j]);
 return {...meta,layers};
}
// Every hard piece has one owner. Every sleeve starts on one neighbour and ends on another.
export function checkBinding(meta,layers){
 const owned=layers.map(({blend,index})=>({points:new Uint8Array(blend.length),corners:new Uint8Array(index.length)}));
 for(const part of meta.parts){
  const fail=what=>{throw Error(what+': '+part.name)};
  const rigid=part.kind!=='sleeve',allowed=part.joints.map(name=>meta.joints.indexOf(name));
  if(allowed.includes(-1)||(rigid?part.joints.length!==1:part.joints.length<2))fail('Wrong binding');
  if(part.joints.some(name=>/^(Left|Right)/.test(name)&&!name.startsWith(part.side||'-')))fail('Wrong side');
  if(part.groups.some(g=>!meta.groups[g]))fail('Wrong group');
  for(const [material,start,count,from,corners] of part.ranges){
   const {joint,weight,index}=layers[material];
   for(let i=start;i<start+count;i++){
    if(owned[material].points[i]++)fail('Shared vertex');
    let sum=0;
    for(let k=i*4;k<i*4+4;k++){
     sum+=weight[k];
     if(weight[k]&&!allowed.includes(joint[k]))fail('Wrong joint');
    }
    if(sum!==255||rigid&&weight[i*4]!==255)fail('Wrong weights');
   }
   for(let i=from;i<from+corners;i++){
    if(owned[material].corners[i]++||index[i]<start||index[i]>=start+count)fail('Shared triangle');
   }
   if(rigid)continue;
   // The end rings sit inside their plates, so they have to move exactly like them.
   const [rings,seg]=part.rings,last=(start+(rings-1)*seg)*4;
   if(count!==rings*seg||joint[start*4]!==allowed[0])fail('Loose sleeve');
   for(let i=0;i<seg*4;i+=4)if(weight[start*4+i]!==255||joint[start*4+i]!==allowed[0])fail('Loose sleeve');
   if(!part.joints.includes('Neck'))for(let i=0;i<seg*4;i+=4)if(weight[last+i]!==255||joint[last+i]!==allowed[1])fail('Loose sleeve');
  }
 }
 if(owned.some(o=>o.points.includes(0)||o.corners.includes(0)))throw Error('Unnamed geometry');
}

// ---- Fitting. All of it works in bind space, from fixed data, and only when the shape changes.
const v=(x=0,y=0,z=0)=>new T.Vector3(x,y,z);
const SIDES=['Left','Right'],FINGERS=['Thumb','Index','Middle','Ring','Pinky'];
const LIMBS={UpperArm:['Arm','ForeArm'],ForeArm:['ForeArm','Hand'],Thigh:['UpLeg','Leg'],Shin:['Leg','Foot']};
const SPINE=['Spine','Spine1','Spine2'],BAND=.045;
for(const f of FINGERS)for(const n of [1,2,3])LIMBS[f+n]=['Hand'+f+n,'Hand'+f+(n+1)];
const isFinger=limb=>/\d$/.test(limb);

// Which points of the person say something about which segment. Chosen once, on the unchanged shape.
function observe(actor,at){
 const meshes=actor.model.children.filter(o=>o.isSkinnedMesh&&HIDDEN.test(o.name));
 const names=meshes[0].skeleton.bones.map(b=>b.name),segments={},bands=new Map(),shoes={Left:[],Right:[]},neck=[];
 for(const side of SIDES)for(const [limb,[from]] of Object.entries(LIMBS))segments[side+limb]=[side+from,[]];
 const owner=new Map(Object.values(segments));
 const base=name=>name.replace(/(Joint|Root|Twist|Tip)$/,'');
 for(const o of [...meshes,actor.model.getObjectByName('mesh_head')]){
  const {position,skinIndex,skinWeight}=o.geometry.attributes;
  for(let i=0;i<position.count;i++){
   const hold={};
   for(let k=0;k<4;k++){const n=base(names[skinIndex.getComponent(i,k)]);hold[n]=(hold[n]||0)+skinWeight.getComponent(i,k)}
   const point=[position,i],y=position.getY(i),x=Math.abs(position.getX(i));
   if(y>at.Neck.y-.09&&x<.10)neck.push(point);
   if(o.name==='mesh_head')continue;
   const [name,w]=Object.entries(hold).sort((a,b)=>b[1]-a[1])[0];
   if(w>.6)owner.get(name)?.push(point);
   if(o.name.startsWith('mesh_sneakers'))shoes[position.getX(i)>0?'Left':'Right'].push(point);
   const trunk=['Hips',...SPINE].reduce((s,n)=>s+(hold[n]||0),0);
   if(trunk>.5&&x<at.LeftArm.x*1.05&&y<at.LeftArm.y+.02){
    const band=Math.round(y/BAND);
    if(!bands.has(band))bands.set(band,[]);
    bands.get(band).push(point);
   }
  }
 }
 return {segments,shoes,neck,bands:[...bands].filter(([,list])=>list.length>11).sort(([a],[b])=>a-b).map(([,list])=>list)};
}
const joints=skeleton=>{
 const m=new T.Matrix4(),at={};
 skeleton.bones.forEach((b,i)=>{at[b.name]=v().setFromMatrixPosition(m.copy(skeleton.boneInverses[i]).invert())});
 return at;
};
const read=([attribute,i],out=v())=>out.fromBufferAttribute(attribute,i);
const extreme=(values,part)=>{
 const list=values.sort((a,b)=>b-a),n=Math.max(2,Math.ceil(list.length*part));
 return list.slice(0,n).reduce((s,x)=>s+x,0)/n;
};
function measure(plan,at){
 const d=v(),out={at,ends:{},girth:{},shoes:{},trunk:[]};
 for(const side of SIDES){
  for(const [limb,[from,to]] of Object.entries(LIMBS)){
   const name=side+limb,list=plan.segments[name][1],a=at[side+from];
   const b=at[side+to]||a.clone().multiplyScalar(2).sub(at[side+from.slice(0,-1)+2]);
   const axis=b.clone().sub(a).normalize();
   // A fuller thigh is fuller at the hip, not at the knee: one girth for each half.
   const long=b.distanceTo(a),half=[0,0],seen=[0,0];
   let tip=0;
   for(const point of list){
    const u=read(point,d).sub(a).dot(axis),r=d.addScaledVector(axis,-u).length(),end=u>long/2?1:0;
    tip=Math.max(tip,u);half[end]+=r;seen[end]++;
   }
   const mean=(half[0]+half[1])/list.length;
   out.girth[name]=[mean,...half.map((r,i)=>isFinger(limb)||seen[i]<8?mean:r/seen[i])];
   out.ends[name]=[a,at[side+to]||a.clone().addScaledVector(axis,tip)];
  }
  const foot=at[side+'Foot'],toe=at[side+'ToeBase'],along=toe.clone().sub(foot).setY(0).normalize(),across=v(along.z,0,-along.x);
  const u=[],w=[];
  for(const point of plan.shoes[side]){read(point,d);u.push(d.dot(along));w.push(d.dot(across))}
  out.shoes[side]={along,across,u:[Math.min(...u),Math.max(...u)],w:[Math.min(...w),Math.max(...w)],y:foot.y};
  const palm=[at[side+'HandIndex1'].clone().sub(at[side+'Hand']),at[side+'HandPinky1'].clone().sub(at[side+'Hand'])];
  const thick=['Index1','Middle1','Ring1','Pinky1'].reduce((s,f)=>s+out.girth[side+f][0]/4,0);
  out[side+'Palm']=new T.Matrix4().makeBasis(...palm,palm[0].clone().cross(palm[1]).normalize().multiplyScalar(thick)).setPosition(at[side+'Hand']);
 }
 for(const list of plan.bands){
  const x=[],z=[],back=[];let y=0;
  for(const point of list){read(point,d);y+=d.y/list.length;x.push(Math.abs(d.x));z.push(d.z);back.push(-d.z)}
  out.trunk.push([y,extreme(x,.12),extreme(z,.12),-extreme(back,.12)]);
 }
 out.neck=plan.neck.map(point=>read(point));
 return out;
}
const curve=(x,xs,ys)=>{
 let i=1;while(i<xs.length-1&&x>xs[i])i++;
 const t=(x-xs[i-1])/(xs[i]-xs[i-1]);
 return ys[i-1]+(ys[i]-ys[i-1])*t;
};
// One function per group: a point of the unchanged shell to the same point on the new shape.
function movers(a,b){
 const go={},rest=k=>[a.at[k],b.at[k]];
 for(const [name,[a0,a1]] of Object.entries(a.ends)){
  const [b0,b1]=b.ends[name],from=a1.clone().sub(a0),to=b1.clone().sub(b0);
  const size=from.length(),long=to.length()/size,[wide,near,far]=b.girth[name].map((r,i)=>r/a.girth[name][i]);
  const q=new T.Quaternion().setFromUnitVectors(from.normalize(),to.normalize());
  go[name]=p=>{
   const u=p.sub(a0).dot(from),r=T.MathUtils.lerp(near,far,T.MathUtils.clamp(u/size,0,1));
   return p.addScaledVector(from,u*(long/r-1)).multiplyScalar(r).applyQuaternion(q).add(b0);
  };
  go[name].scale=wide;
 }
 for(const side of SIDES){
  const m=b[side+'Palm'].clone().multiply(a[side+'Palm'].clone().invert());
  go[side+'Hand']=p=>p.applyMatrix4(m);
  go[side+'Hand'].scale=b.girth[side+'Middle1'][0]/a.girth[side+'Middle1'][0];
  const s=a.shoes[side],t=b.shoes[side],map=(x,[l,h],[L,H])=>L+(x-l)*(H-L)/(h-l);
  go[side+'Foot']=p=>{
   const u=map(p.dot(s.along),s.u,t.u),w=map(p.dot(s.across),s.w,t.w),y=p.y*t.y/s.y;
   return p.copy(t.along).multiplyScalar(u).addScaledVector(t.across,w).setY(y);
  };
 }
 // Trunk: heights follow the joints, width and depth follow the outline of the person.
 const levels=['LeftUpLeg',...SPINE,'LeftArm','Neck'].map(rest),[ya,yb]=[0,1].map(k=>levels.map(l=>l[k].y));
 const heights=a.trunk.map(r=>r[0]),column=(rows,c)=>rows.map(r=>r[c]);
 const ratio=a.trunk.map((r,i)=>b.trunk[i][1]/r[1]),shift=[2,3].map(c=>a.trunk.map((r,i)=>b.trunk[i][c]-r[c]));
 const fronts=column(a.trunk,2),backs=column(a.trunk,3),clip=y=>T.MathUtils.clamp(y,heights[0],heights.at(-1));
 const arm=a.at.LeftArm,armTo=b.at.LeftArm;
 const trunk=p=>{
  const y=clip(p.y),ax=Math.abs(p.x),f=curve(y,heights,fronts),k=curve(y,heights,backs);
  const s=T.MathUtils.smoothstep(ax,arm.x*.55,arm.x*.95)*T.MathUtils.smoothstep(p.y,arm.y-.13,arm.y-.03);
  const mix=T.MathUtils.lerp,t=(p.z-k)/(f-k);
  return p.set(mix(p.x*curve(y,heights,ratio),p.x+Math.sign(p.x)*(armTo.x-arm.x),s),
   mix(curve(p.y,ya,yb),p.y+armTo.y-arm.y,s),mix(p.z+mix(curve(y,heights,shift[1]),curve(y,heights,shift[0]),t),p.z+armTo.z-arm.z,s));
 };
 go.chest=go.waist=go.pelvis=trunk;
 go.neck=(p,near)=>{for(const [i,w] of near)p.addScaledVector(b.neck[i],w).addScaledVector(a.neck[i],-w);return p};
 return go;
}

// ---- Runtime.
function nearest(points,p,count=4){
 const best=[];
 points.forEach((q,i)=>{
  const d=q.distanceToSquared(p);
  if(best.length<count||d<best.at(-1)[1]){best.push([i,d]);best.sort((x,y)=>x[1]-y[1]);best.length=Math.min(best.length,count)}
 });
 const sum=best.reduce((s,[,d])=>s+1/(d+1e-6),0);
 return best.map(([i,d])=>[i,1/(d+1e-6)/sum]);
}
// `human` builds the ordinary character. A shell is never requested for it.
export async function android(src,style,human){
 const kit=lookup(src);
 // Clothes stay in the saved look, but nothing is loaded for them under a shell.
 const {outfit,shirt,bottom,bodyMode,...look}=style;
 const [data,person]=await Promise.allSettled([unpack(kit.android),human(src,look)]);
 if(data.status==='rejected'||person.status==='rejected'){
  if(person.status==='fulfilled')person.value.dispose();
  throw data.reason||person.reason;
 }
 const actor=person.value;
 try{dress(actor,readShell(data.value,kit,actor.model.getObjectByName('mesh_body').skeleton.bones.map(b=>b.name)));return actor}
 catch(e){actor.dispose();throw e}
}
function dress(actor,shell){
 const {model}=actor,body=model.getObjectByName('mesh_body'),{skeleton}=body;
 actor.fit({});
 const plan=observe(actor,joints(skeleton)),first=measure(plan,joints(skeleton));
 const meshes=shell.layers.map((layer,i)=>{
  const g=new T.BufferGeometry();
  g.setAttribute('position',new T.BufferAttribute(layer.position.slice(),3));
  g.setAttribute('normal',new T.BufferAttribute(new Float32Array(layer.position.length),3));
  g.setAttribute('skinIndex',new T.BufferAttribute(layer.joint,4));
  g.setAttribute('skinWeight',new T.BufferAttribute(layer.weight,4,true));
  g.setIndex(new T.BufferAttribute(layer.index,1));
  const mesh=new T.SkinnedMesh(g,new T.MeshStandardMaterial({name:'android-'+shell.materials[i],side:T.DoubleSide,...LOOK[i]}));
  mesh.name='mesh_android-'+shell.materials[i];mesh.frustumCulled=false;
  mesh.position.copy(body.position);mesh.quaternion.copy(body.quaternion);mesh.scale.copy(body.scale);
  model.add(mesh);mesh.bind(skeleton,body.bindMatrix);actor.addSurface(mesh);
  return mesh;
 });
 // The human skin goes on inside the collar. This ring shares its points with the hidden body.
 const {position}=body.geometry.attributes,index=body.geometry.index.array,ring=[];
 // The collar is higher at the back, and so is the end of the skin inside it.
 const {front,back,reach}=shell.neck,middle=first.at.Neck.z+.01;
 const above=i=>position.getY(i)>T.MathUtils.lerp(back,front,T.MathUtils.clamp((position.getZ(i)-middle)/.1+.5,0,1));
 for(let i=0;i<index.length;i+=3){
  const t=[index[i],index[i+1],index[i+2]];
  if(t.every(k=>Math.abs(position.getX(k))<reach)&&t.some(above))ring.push(...t);
 }
 const skin=new T.BufferGeometry();
 for(const [name,attribute] of Object.entries(body.geometry.attributes))skin.setAttribute(name,attribute);
 skin.setIndex(ring);
 const neck=new T.SkinnedMesh(skin,body.material);
 neck.name='mesh_neck';neck.frustumCulled=false;model.add(neck);neck.bind(skeleton,body.bindMatrix);actor.addSurface(neck);
 for(const o of model.children)if(HIDDEN.test(o.name))o.visible=false;
 const near=new Map(),fit=actor.fit;
 const point=v(),other=v(),centre=v();
 let last;
 function refit(){
  const now=measure(plan,joints(skeleton)),go=movers(first,now);
  for(const part of shell.parts){
   const [one,two]=part.groups.map(g=>go[shell.groups[g]]);
   for(const [material,start,count] of part.ranges){
    const {position:from,blend}=shell.layers[material],to=meshes[material].geometry.attributes.position;
    for(let i=start;i<start+count;i++){
     point.fromArray(from,i*3);
     if(part.pivot){
      // A ball stays round and stays on its joint.
      point.sub(first.at[part.pivot]).multiplyScalar(one.scale??1).add(now.at[part.pivot]);
     }else{
      const key=material*1e6+i;
      if((one===go.neck||two===go.neck)&&!near.has(key))near.set(key,nearest(first.neck,point));
      const w=blend[i]/255;
      other.copy(point);
      if(w<1)one(point,near.get(key));
      if(w)point.lerp(two(other,near.get(key)),w);
     }
     to.setXYZ(i,point.x,point.y,point.z);
    }
   }
  }
  for(const {geometry} of meshes){
   geometry.attributes.position.needsUpdate=true;geometry.computeVertexNormals();
   geometry.computeBoundingBox();geometry.computeBoundingSphere();
  }
 }
 actor.fit=profile=>{
  const key=JSON.stringify([profile,actor.portrait]);
  if(key===last)return;
  last=key;fit(profile);refit();
 };
 actor.android={shell,meshes,neck};
 // The export keeps only what can be seen, and all 112 joints.
 actor.strip=()=>{
  for(const o of [...model.children])if(o.isSkinnedMesh&&!o.visible)o.removeFromParent();
  const used=[...new Set(ring)],slot=new Map(used.map((i,k)=>[i,k])),g=new T.BufferGeometry();
  for(const [name,attribute] of Object.entries(neck.geometry.attributes)){
   const copy=new T.BufferAttribute(new attribute.array.constructor(used.length*attribute.itemSize),attribute.itemSize,attribute.normalized);
   used.forEach((i,k)=>copy.copyAt(k,attribute,i));g.setAttribute(name,copy);
  }
  g.setIndex(ring.map(i=>slot.get(i)));neck.geometry=g;
 };
}
