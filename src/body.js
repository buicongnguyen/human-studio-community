/* Human Studio Community · Original code © 2026 Bui Cong Nguyen · SolluxLabs.com
 * SPDX-License-Identifier: MPL-2.0
 * This Source Code Form is subject to the terms of the Mozilla Public
 * License, v. 2.0. If a copy of the MPL was not distributed with this
 * file, You can obtain one at https://mozilla.org/MPL/2.0/. */
import * as T from 'three';
export const groups={
 'Build':'weight muscle proportions',
 'Neck & shoulders':'neckGirth neckLength shoulderWidth shoulderMuscle',
 'Torso':'chestWidth chestDepth torsoLength cupsize bustHeight bustSpacing',
 'Waist & pelvis':'waist belly hipWidth hipDepth seat',
 'Arms & hands':'upperArmLength forearmLength upperArm forearm handSize fingerLength',
 'Legs & feet':'thighLength shinLength thigh calf ankle footWidth footLength'
};
export const fields=Object.values(groups).join(' ').split(' ');
export const codes=['c06','c08','s06','s08'];
export function clean(input){
 const result={};
 for(const k of fields.concat('height'))if(Number.isFinite(input?.[k])&&input[k])result[k]=T.MathUtils.clamp(input[k],-100,100);
 return result;
}
export function readBuild(data){
 const shape=data?.shape;
 if(data?.format!=='hs-body/1'||!shape||typeof shape!=='object'||Array.isArray(shape))
  throw Error('Invalid body file.');
 for(const [name,value] of Object.entries(shape)){
  if(!(fields.includes(name)||name==='height')||!Number.isFinite(value)||Math.abs(value)>100)
   throw Error('Unknown or invalid body control.');
 }
 return clean(shape);
}
export function saved(id){
 try{return clean(JSON.parse(localStorage.getItem('body62-'+id)))}catch{return {}}
}
export async function unpack(url){
 const response=await fetch(url);
 if(!response.ok)throw Error(url);
 return new Uint8Array(await new Response(response.body.pipeThrough(new DecompressionStream('gzip'))).arrayBuffer());
}
// Correct only the seated pose, in fitted bind space. Rebuild the sparse
// offsets after a proportions change, never from a previously seated mesh.
export function seatFit(model){
 const pants=model.getObjectByName('mesh_leggings-sport')?.geometry;
 if(!pants)return null;
 const waist=pants.boundingBox.max.y;
 const patches=[];
 for(const geometry of [pants,model.getObjectByName('mesh_body').geometry]){
  const attr=geometry.attributes.position;
  const edits=[];
  for(let i=0;i<attr.count;i++){
   const x=attr.getX(i),y=attr.getY(i),z=attr.getZ(i);
   const depth=waist-y;
   if(Math.abs(x)>.23||depth>.18||depth<-.11)continue;
   const front=T.MathUtils.smoothstep(z,-.07,.06);
   const band=T.MathUtils.smoothstep(.18-depth,0,.135)*T.MathUtils.smoothstep(depth+.105,0,.085);
   const factor=band*front*(geometry===pants?1:-1);
   if(!factor)continue;
   const cloth=geometry===pants;
   edits.push([3*i,x,y,z,(cloth ? .018:.13)*x*factor,(cloth ? .012:.008)*factor,(cloth ? .009:.045)*factor]);
  }
  patches.push({attr,edits});
 }
 const left=model.getObjectByName('LeftUpLeg'),right=model.getObjectByName('RightUpLeg');
 const l=left.quaternion.clone(),r=right.quaternion.clone();
 let last=0;
 return seated=>{
  if(!seated&&!last)return;
  const bend=Math.min(l.angleTo(left.quaternion),r.angleTo(right.quaternion));
  const w=seated?T.MathUtils.smoothstep(bend,.82,1.36):0;
  if(w===last)return;
  last=w;
  for(const {attr,edits} of patches){
   const a=attr.array;
   for(const [k,x,y,z,dx,dy,dz] of edits){
    a[k]=x+w*dx;a[k+1]=y+w*dy;a[k+2]=z+w*dz;
   }
   attr.needsUpdate=true;
  }
 };
}
export function fitBody(actor,data){
 const end=data.indexOf(10),meta=JSON.parse(new TextDecoder().decode(data.subarray(0,end)));
 const deltas=new Int16Array(data.slice(end+1).buffer);
 let size=0;
 const parts=meta.parts.map(([id,length])=>{
   const geometry=actor.model.getObjectByName('mesh_'+id).geometry;
   const attr=geometry.attributes.position;
   if(attr.array.length!==length)throw Error('Incorrect rig data');
   const start=size;size+=length;
   return {start,attr,geometry,original:attr.array.slice(),normal:geometry.attributes.normal.array.slice()};
 });
 const bones=Array.from(actor.joints.values(),([bone])=>[bone,bone.position.clone()]);
 const stride=size+bones.length*3;
 if(deltas.length!==stride*2*meta.controls.length)throw Error('Incorrect shape data');
 let last='';
 return shape=>{
   const key=JSON.stringify(shape);
   if(key===last)return;
   last=key;
   const active=[];
   for(const [i,name] of meta.controls.entries()){
     const v=shape[name];
     if(v)active.push([(i*2+Number(v>0))*stride,Math.abs(v)/2000000]);
   }
   const scale=1+(shape.height||0)*.00075;
   const change=(v,index)=>{
     for(let j=0;j<active.length;j++)v+=deltas[active[j][0]+index]*active[j][1];
     return v*scale;
   };
   for(const {start,attr,geometry,original,normal} of parts){
     const target=attr.array;
     for(let i=0;i<target.length;i++)target[i]=change(original[i],start+i);
     attr.needsUpdate=true;
     if(active.length)geometry.computeVertexNormals();
     else {geometry.attributes.normal.array.set(normal);geometry.attributes.normal.needsUpdate=true}
     geometry.computeBoundingBox();geometry.computeBoundingSphere();
   }
   const root=actor.model;
   for(let i=0;i<bones.length;i++){
     const [b,p]=bones[i],k=size+3*i;
     b.position.set(change(p.x,k),change(p.y,k+1),change(p.z,k+2));
     b.quaternion.copy(actor.joints.get(b.name)[1]);
   }
   // Inverse bind transforms are in model space, never in camera/preview space.
   const inv=new T.Matrix4(),tmp=new T.Matrix4();
   root.updateWorldMatrix(true,true);inv.copy(root.matrixWorld).invert();
   const skeleton=root.getObjectByName('mesh_body').skeleton;
   skeleton.bones.forEach((b,i)=>skeleton.boneInverses[i].copy(tmp.multiplyMatrices(inv,b.matrixWorld)).invert());
   actor.home.copy(bones[0][0].position);
   actor.seatFit=seatFit(root);
   actor.height=meta.height*scale;
   actor.eye=root.getObjectByName('mesh_eyes').geometry.boundingBox.getCenter(new T.Vector3()).y;
 };
}
export function editor(redraw){
 const $=id=>document.getElementById(id),inputs=new Map(),history=[],profiles=codes.map(saved);
 let revision=0,index=0,before=false,baseline,job;
 const show=()=>{
   revision++;
   const data=profiles[index];
   for(const [k,input] of inputs){input.value=data[k]||0;input.nextElementSibling.textContent=input.value+'%'}
   $('stature').textContent='Height target · '+Math.round([166,171,169,166][index]*(1+(data.height||0)*.00075))+' cm';
   $('undoBody').disabled=!history.length;
   $('beforeBody').setAttribute('aria-pressed',before);$('beforeBody').textContent=before?'Show edits':'Original';
 };
 const commit=()=>{
   try{localStorage.setItem('body62-'+codes[index],JSON.stringify(profiles[index]))}catch{$('stature').textContent='Storage unavailable · preview only'}
 };
 function update(next){
   history.push(profiles[index]);if(history.length>32)history.shift();
   profiles[index]=clean(next);before=false;show();commit();redraw();
 }
 function field(parent,k){
   const label=document.createElement('label');
   const title=({cupsize:'Bust volume',seat:'Seat volume',thigh:'Thigh girth',upperArm:'Upper arm girth',forearm:'Forearm girth',belly:'Abdomen'})[k]||k.replace(/[A-Z]/g,c=>' '+c.toLowerCase()).replace(/^./,c=>c.toUpperCase());
   label.innerHTML=title+'<input type="range" min="-100" max="100" value="0"><output>0%</output>';
   const input=label.querySelector('input');input.id='fit-'+k;
   input.oninput=()=>{
     baseline??=profiles[index];before=false;profiles[index]=clean({...profiles[index],[k]:+input.value});
     show();cancelAnimationFrame(job);job=requestAnimationFrame(redraw);
   };
   input.onchange=()=>{if(baseline){const v=profiles[index];profiles[index]=baseline;baseline=null;update(v)}};
   parent.append(label);inputs.set(k,input);
 }
 field($('regions'),'height');
 for(const [group,names] of Object.entries(groups)){
   const panel=document.createElement('details');panel.innerHTML='<summary>'+group+'</summary>';
   for(const k of names.split(' '))field(panel,k);
   $('regions').append(panel);
 }
 $('exportBuild').onclick=()=>{
   const link=document.createElement('a');
   const shape=before?{}:profiles[index];
   const blob=new Blob([JSON.stringify({format:'hs-body/1',shape})],{type:'application/json'});
   link.href=URL.createObjectURL(blob);
   link.download=codes[index]+'-build.json';link.click();
   setTimeout(()=>URL.revokeObjectURL(link.href),30000);
 };
 $('importBuild').onclick=()=>$('buildFile').click();
 $('buildFile').onchange=async e=>{
   const file=e.target.files[0];e.target.value='';
   if(!file)return;
   const current=revision;
   try{
    if(file.size>16384)throw Error();
    const shape=readBuild(JSON.parse(await file.text()));
    if(current!==revision||$('bodyPanel').hidden||$('anatomy').hidden){
     $('status').textContent='Character changed. Choose the preset again.';return;
    }
    update(shape);
    $('status').textContent='Build applied. Undo restores the previous proportions.';
   }catch{$('status').textContent='Choose a valid Studio body preset under 16 KB.'}
 };
 $('buildPreset').onchange=e=>{
   const data=[{}, {muscle:76,weight:-14,shoulderWidth:30,calf:25,thigh:24},{weight:49,hipWidth:35,chestDepth:42,waist:24},{height:42,thighLength:34,shinLength:28,weight:-20}];
   update(data[e.target.selectedIndex-1]);e.target.selectedIndex=0;
 };
 $('undoBody').onclick=()=>{if(history.length){profiles[index]=history.pop();before=false;show();commit();redraw()}};
 $('beforeBody').onclick=()=>{before=!before;show();redraw()};
 $('clearShape').onclick=()=>update({});
 show();
 return {apply:update,select(i){index=i;history.length=0;baseline=null;before=false;show()},get(i){return before&&i===index?{}:profiles[i]}};
}
