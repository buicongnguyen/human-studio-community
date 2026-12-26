/* Human Studio Community · Original code © 2026 Bui Cong Nguyen · SolluxLabs.com
 * SPDX-License-Identifier: MPL-2.0
 * This Source Code Form is subject to the terms of the Mozilla Public
 * License, v. 2.0. If a copy of the MPL was not distributed with this
 * file, You can obtain one at https://mozilla.org/MPL/2.0/. */
import * as T from 'three';
import {drape,follow} from './hem.js';
import {APART,eyeShift,chinDepth,formShift,mergeFace,neckHold,openLids} from './face-shape.js';
import {joinNormals,keepSmooth,shadeSmooth,smoothJoins} from './seams.js';
export const groups={
 'Build':'weight muscle proportions',
 'Neck & shoulders':'neckGirth neckLength shoulderWidth shoulderMuscle',
 'Torso':'chestWidth chestDepth torsoLength cupsize bustHeight bustSpacing',
 'Waist & pelvis':'waist belly hipWidth hipDepth seat',
 'Arms & hands':'upperArmLength forearmLength upperArm forearm handSize fingerLength',
 'Legs & feet':'thighLength shinLength thigh calf ankle footWidth footLength'
};
export const fields=Object.values(groups).join(' ').split(' ');
import {choices} from './choices.js';
import {naturalPanel} from './natural-panel.js';
import {codes,row,catalog} from './catalog.js';
export {codes};
const extra=['pectoral','dorsi','vShape'];
export const controlsFor=id=>row(id)?.family==='male'
 ?fields.filter(k=>!['cupsize','bustHeight','bustSpacing'].includes(k)).concat(extra):fields;
// A reversible garment effect, not another measurement. Blend in lift and
// spacing because some shirts already saturate the firmness morph at rest.
export function supported(shape){
 if(!shape.support)return shape;
 const shift=(k,target)=>Math.round((shape[k]||0)*(1-Math.abs(target)/100)+target);
 return {...shape,firmness:45,bustHeight:shift('bustHeight',35),bustSpacing:shift('bustSpacing',-38)};
}
// Fit an opaque, tensioned fabric surface over the chest. Estimate its two
// broad curves from the garment itself, not a fixed world-space cup size.
// Operates on the fresh bind shape, never per animation frame.
export function lineTop(points,scale,support,tank){
 if(!support&&!tank)return;
 const region=[];
 let peak=-Infinity,cy=0;
 for(let i=0;i<points.length;i+=3){
   const x=Math.abs(points[i])/scale,y=points[i+1]/scale,z=points[i+2]/scale;
   if(x>.185||y<1.02||y>1.43||z<.045)continue;
   region.push({i,x,y,z});
   if(x>.045&&x<.135&&y>1.145&&y<1.32&&z>peak){peak=z;cy=y}
 }
 if(!Number.isFinite(peak))return;
 // Measure the two halves together. Use a broad cap rather than attaching
 // spheres. The cups share a fabric bridge; the collar and waist stay pinned.
 const fade=T.MathUtils.smoothstep;
 const sx=.035,sy=.028;
 const band=region.filter(p=>p.x>.043&&p.x<.123&&p.z>peak-.018&&Math.abs(p.y-cy)<.056);
 const center=T.MathUtils.clamp(band.reduce((n,p)=>n+p.x,0)/band.length,.071,.096)-(support?.005:0);
 const middle=band.reduce((n,p)=>n+p.y,0)/band.length;
 const depth=band.reduce((n,p)=>n+p.z,0)/band.length;
 const radius=T.MathUtils.clamp(.088+.32*(depth-.14),.082,.11)*(support?1.065:1);
 // The kernel ends 63 mm above and below a point. Look only at those rows.
 const reach=sy*Math.sqrt(5),rows=new Map(),row=y=>Math.floor(y/reach);
 for(const p of region){const k=row(p.y);(rows.get(k)??rows.set(k,[]).get(k)).push(p)}
 for(const {i,x,y,z} of region){
   const w=fade(z,.055,.115)*(1-fade(x,.117,.166))*(1-fade(Math.abs(y-cy),.075,.153));
   if(!w)continue;
   let sum=0,n=0;
   for(let k=row(y)-1;k<=row(y)+1;k++)for(const p of rows.get(k)??[]){
     const d=((x-p.x)/sx)**2+((y-p.y)/sy)**2;
     if(d>=5)continue;
     const g=Math.exp(-d)*fade(p.z,.045,.09);
     sum+=g*p.z;n+=g;
   }
   const mean=sum/n;
   // Ease the top across the midline and leave a small fabric allowance.
   const bridge=(1-fade(x,.01,.091))*(1-fade(Math.abs(y-cy),.03,.115));
   const ease=(support?.91:.72)*(mean-z);
   // A smoothly limited inward offset keeps the cloth outside the skin.
   const smooth=mean+.004+bridge*.003;
   const q=((x-center)/radius)**2+((y-middle)/(radius*1.02))**2;
   const cap=depth+(support?.010:.004)-radius*(.43*q+.060*q*q);
   const fitted=cap+.5*(smooth-cap+Math.hypot(smooth-cap,.008));
   const influence=1-fade(q,.34,1.33);
   const target=T.MathUtils.lerp(z+ease+.004+bridge*.003,fitted,influence);
   points[i+2]+=scale*w*(target-z);
 }
}
const maxFor=k=>k==='cupsize'?118:100;
export const maleBuilds={
 Balanced:{chestDepth:18,pectoral:14,waist:9,hipDepth:10,calf:9},
 Lean:{weight:-45,waist:-17,pectoral:8,thigh:-12,upperArm:-14},
 Athletic:{muscle:76,shoulderWidth:24,pectoral:40,dorsi:28,vShape:22,upperArm:28,forearm:14,thigh:24,calf:21},
 Runner:{weight:-24,muscle:28,thigh:24,calf:33,thighLength:12,shinLength:10,waist:-12},
 'Broad frame':{chestWidth:38,shoulderWidth:54,neckGirth:20,dorsi:32,waist:15,hipWidth:18},
 Strong:{muscle:82,weight:26,pectoral:52,neckGirth:22,upperArm:44,shoulderMuscle:38,chestDepth:32,thigh:36,calf:22},
 Fuller:{weight:68,waist:52,belly:41,chestDepth:32,hipWidth:24,hipDepth:23,thigh:28,upperArm:19},
 'Long legs':{height:24,thighLength:24,shinLength:21,torsoLength:-10,forearmLength:9,upperArmLength:10},
 Original:{}
};
const presets=id=>row(id)?.family==='male'?maleBuilds:builds;
export function clean(input){
 const result={};
 for(const k of fields.concat(extra,'height'))if(Number.isFinite(input?.[k])&&input[k])result[k]=T.MathUtils.clamp(input[k],-100,maxFor(k));
 if(input?.support===1)result.support=1;
 return result;
}
export function readBuild(data,id){
 const shape=data?.shape;
 if(data?.format!=='hs-body/1'||!shape||typeof shape!=='object'||Array.isArray(shape))
  throw Error('Invalid body file.');
 for(const [name,value] of Object.entries(shape)){
   if(name==='support'&&value===1&&(!id||row(id)?.family==='female'))continue;
   if(!((id?controlsFor(id):fields.concat(extra)).includes(name)||name==='height')||!Number.isFinite(value)||value>maxFor(name)||value< -100)
   throw Error('Unknown or invalid body control.');
 }
 return clean(shape);
}
// Slider travel, not anthropometric percentages. Keep depth independent of
// frontal width. Each preset is absolute so switching never stacks changes.
// The negative morph has less projection per step. C is the original mesh;
// D and E coincide with Balanced and Curved. Store only the numeric slider.
export const bustLevels=Object.freeze({A:-100,B:-39,C:0,D:17,E:43,F:71,G:100,H:118});
export const builds={
 Balanced:{chestDepth:39,cupsize:17,waist:16,belly:12,hipDepth:24,seat:13,weight:12,thigh:12,calf:9},
 Athletic:{muscle:76,weight:-8,shoulderWidth:23,shoulderMuscle:21,chestDepth:42,waist:14,hipDepth:28,seat:16,upperArm:18,thigh:26,calf:23},
 'Long legs':{height:35,thighLength:24,shinLength:22,torsoLength:-9,forearmLength:8,upperArmLength:8,chestDepth:34,waist:14,hipDepth:20,calf:12},
 Petite:{height:-51,thighLength:-12,shinLength:-8,shoulderWidth:-10,chestDepth:30,waist:18,hipDepth:20,hipWidth:-8},
 Lean:{weight:-36,muscle:22,hipWidth:-12,chestDepth:27,hipDepth:16,waist:10,upperArm:-12,thigh:-13,calf:-7},
 Curved:{weight:18,chestDepth:43,cupsize:43,hipWidth:42,hipDepth:39,seat:32,thigh:26,calf:12,waist:5},
 Fuller:{weight:60,chestWidth:21,chestDepth:49,cupsize:26,waist:47,belly:30,hipWidth:43,hipDepth:42,seat:22,upperArm:27,thigh:37,calf:27},
 'Broad shoulders':{shoulderWidth:58,shoulderMuscle:30,chestWidth:29,chestDepth:42,waist:19,hipDepth:19,upperArm:20,forearm:12,neckGirth:13},
 'Long torso':{torsoLength:29,thighLength:-11,shinLength:-10,chestDepth:41,waist:22,belly:12,hipDepth:22,seat:12},
 Original:{}
};
export function saved(id){
 try{
  const raw=localStorage.getItem('body62-'+id);
  if(raw!==null)return readBuild({format:'hs-body/1',shape:JSON.parse(raw)},id);
 }catch{/* Browser storage may be disabled. */}
 return {...presets(id).Balanced};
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
// One control after the other reads each list in order, which is several times
// faster than jumping between the lists for every coordinate.
let sums=new Float64Array(0);
export function blend(target,original,deltas,start,active,scale){
 const n=target.length;
 if(sums.length<n)sums=new Float64Array(n);
 for(let i=0;i<n;i++)sums[i]=original[i];
 for(const [offset,weight] of active){
  const from=offset+start;
  for(let i=0;i<n;i++)sums[i]+=deltas[from+i]*weight;
 }
 for(let i=0;i<n;i++)target[i]=sums[i]*scale;
}
// Box and sphere in one pass. The sphere encloses the box: nothing here is culled by it.
export function bounds(geometry){
 const a=geometry.attributes.position.array,box=geometry.boundingBox??=new T.Box3();
 let x0=Infinity,y0=Infinity,z0=Infinity,x1=-Infinity,y1=-Infinity,z1=-Infinity;
 for(let i=0;i<a.length;i+=3){
  const x=a[i],y=a[i+1],z=a[i+2];
  if(x<x0)x0=x;if(x>x1)x1=x;if(y<y0)y0=y;if(y>y1)y1=y;if(z<z0)z0=z;if(z>z1)z1=z;
 }
 box.min.set(x0,y0,z0);box.max.set(x1,y1,z1);
 box.getBoundingSphere(geometry.boundingSphere??=new T.Sphere());
}
function middle(actor){
 const {bones,boneInverses}=actor.model.getObjectByName('mesh_eyes').skeleton,i=bones.findIndex(b=>b.name==='LeftEye');
 return i<0?null:new T.Vector3().setFromMatrixPosition(boneInverses[i].clone().invert()).toArray();
}
export function fitBody(actor,data,source){
 const end=data.indexOf(10),meta=JSON.parse(new TextDecoder().decode(data.subarray(0,end)));
 const deltas=new Int16Array(data.slice(end+1).buffer);
 let size=0;
 const parts=meta.parts.map(([id,length])=>{
   const geometry=actor.model.getObjectByName('mesh_'+id).geometry;
   const attr=geometry.attributes.position;
   if(attr.array.length!==length)throw Error('Incorrect rig data');
   const start=size;size+=length;
   const original=attr.array.slice(),normal=geometry.attributes.normal.array.slice();
   keepSmooth(geometry,original,normal);
   return {id,start,attr,geometry,original,normal};
 });
 const bones=Array.from(actor.joints.values(),([bone])=>[bone,bone.position.clone()]);
 const rootBody=actor.model.getObjectByName('mesh_body').geometry;
 // Leave clearance over the simplified forehead without shifting the part or tips.
 const fringe=parts.find(p=>p.id==='hair-long01');
 if(source==='f01-lite.glb'&&fringe){
   const a=fringe.original;
   for(let i=0;i<a.length;i+=3){
     const w=T.MathUtils.smoothstep(a[i+1],1.594,1.62)*(1-T.MathUtils.smoothstep(a[i+1],1.65,1.69))
       *T.MathUtils.smoothstep(a[i+2],.07,.11)*(1-T.MathUtils.smoothstep(Math.abs(a[i]),.028,.06));
     a[i+2]+=.004*w;
   }
 }
 const legs=parts.find(p=>p.id==='leggings-sport');
 if(legs?.geometry.attributes.skinWeight)follow(parts.find(p=>p.id==='body').geometry,legs.geometry);
 const shorts=parts.find(p=>p.id==='base-shorts');
 const denim=parts.find(p=>p.id==='shorts-denim');
 const waist=denim?.geometry.boundingBox.max.y;
 // On the simplified body, a triangle can span the hidden region above
 // the hem. Feather the clearance in rest space, then skin both together.
 if(shorts){
   const hem=shorts.geometry.boundingBox.min.y;
   for(const part of parts.filter(p=>p===shorts||p.id==='body')){
     const cloth=part===shorts;
     const a=part.original;
     for(let i=0;i<a.length;i+=3){
       if(Math.abs(a[i])>.24)continue;
       const d=a[i+1]-hem;
       const blend=T.MathUtils.smoothstep(d,cloth?-.03:-.045,cloth?0:.035)
        *(1-T.MathUtils.smoothstep(d,.14,.24));
       if(!blend)continue;
       const r=blend*(cloth?.078:-.105);
       a[i]+=(a[i]-Math.sign(a[i])*.093)*r;
       a[i+2]+=(a[i+2]-.024)*r;
     }
   }
 }
 const stride=size+bones.length*3;
 if(deltas.length!==stride*2*meta.controls.length)throw Error('Incorrect shape data');
 const eyes=parts.find(p=>p.id==='eyes');
 const eyeY=eyes?.geometry.boundingBox.getCenter(new T.Vector3()).y;
 const skull=parts.find(p=>p.id==='head'),shift=[0,0,0];
 // The middle of an eyeball: its joint, in the pose the body is stored in.
 const ball=eyes&&middle(actor);
 let hold,chin=skull&&eyeY?chinDepth(skull.original,eyeY):0;
 // A change of the head itself, before any shape: one offset per coordinate for each part.
 actor.moveParts=(offsets,normals={})=>{
   for(const p of parts){
     const offset=offsets[p.id];if(!offset)continue;
     for(let i=0;i<offset.length;i++)p.original[i]+=offset[i];
     if(normals[p.id])p.normal.set(normals[p.id]);
   }
   if(skull&&eyeY)chin=chinDepth(skull.original,eyeY);
   hold=undefined;last='';reach.clear();
 };
 // The blink of each part, to open the eyes along it.
 for(const p of parts)if(/^(head|lashes-)/.test(p.id)){
   const slots=actor.model.getObjectByName('mesh_'+p.id).morphTargetDictionary;
   p.lids=['eyeBlinkLeft','eyeBlinkRight'].map(k=>p.geometry.morphAttributes.position?.[slots?.[k]]).filter(Boolean).map(attr=>({attr,rest:attr.array.slice()}));
 }
 // Adjust the lower face and oral parts together. Pin the neck, eyes and scalp.
 function sculpt({id,geometry,original},target,face,scale){
   const form=face.form;
   if(form&&id==='head')hold??=neckHold(original,geometry.index.array,eyeY);
   for(let i=0;i<target.length;i+=3){
     const down=eyeY-original[i+1];
     const front=T.MathUtils.smoothstep(original[i+2],.064,.123);
     const w=front*T.MathUtils.smoothstep(down,.008,.038)*(1-T.MathUtils.smoothstep(down,.108,.15));
     const x=original[i],ax=Math.abs(x);
     const bump=(a,b)=>Math.exp(-a*a-b*b);
     const jaw=(face.jaw||0)*.05*bump((down-.081)/.027,(ax-.049)/.032);
     const nose=(face.nose||0)*.10*bump((down-.041)/.014,x/.024);
     const mouth=bump((down-.072)/.017,x/.038);
     const eyes=bump(down/.017,(ax-.035)/.026);
     target[i]*=1+w*(face.width+jaw+nose+mouth*(face.mouth||0)*.095);
     if(id==='head'||id.startsWith('lashes-')){
      target[i]+=scale*front*eyes*(x-Math.sign(x)*.033)*(face.eyes||0)*.09;
      target[i+1]-=scale*front*mouth*(down-.071)*((face.lips||0)*.10+(form?(down<.0715?form.upper:form.lower)*.15:0));
     }
     if(id==='head'||id.startsWith('brows-'))
      target[i+1]+=scale*front*(face.brows||0)*.0025*bump((down+.021)/.012,(ax-.034)/.028);
     target[i+1]-=w*down*scale*face.length;
     if(form&&(form.eyeSize||form.eyeSpace)&&ball&&!/^(teeth|tongue)/.test(id)){
      eyeShift(form,x,original[i+1],original[i+2],ball,shift);
      for(let k=0;k<3;k++)target[i+k]+=scale*shift[k];
     }
     if(form){
      formShift(form,x,down,original[i+2],chin,shift,id);
      for(let k=0;k<3;k++)target[i+k]+=scale*(id==='head'?hold[i/3]:1)*shift[k];
     }
   }
 }
 // How far each point of the head follows one face slider: 0 to 255, for the glow.
 const reach=new Map();
 actor.faceReach=name=>{
   if(!reach.has(name)){
     const {original:rest}=skull,far=new Float32Array(rest.length/3),out=new Uint8Array(far.length);
     const now=rest.slice();
     if(name==='open')for(const lid of skull.lids||[])for(let i=0;i<now.length;i++)now[i]+=lid.rest[i];
     else sculpt(skull,now,mergeFace(null,{[name]:100}),1);
     let most=0;
     for(let i=0;i<far.length;i++)most=Math.max(most,far[i]=Math.hypot(now[3*i]-rest[3*i],now[3*i+1]-rest[3*i+1],now[3*i+2]-rest[3*i+2]));
     if(most)for(let i=0;i<far.length;i++)out[i]=Math.round(255*far[i]/most);
     reach.set(name,out);
   }
   return reach.get(name);
 };
 actor.sliders=meta.controls;
 let last='',neck;
 return shape=>{
   const key=JSON.stringify([shape,actor.portrait]);
   if(key===last)return;
   last=key;
   shape=supported(shape);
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
   for(const part of parts){
     const {id,start,attr,geometry,original,normal}=part;
     // Clothes that another outfit has replaced are never drawn.
     if(actor.unworn?.has(geometry))continue;
     const target=attr.array;
     blend(target,original,deltas,start,active,scale);
     if(id.startsWith('tee-'))lineTop(target,scale,shape.support,false);
     if((id==='tee-fitted'||id==='body')&&denim&&parts.some(p=>p.id==='tee-fitted')){
       // Tuck this jersey inside the shorts. Work in the original bind
       // coordinates so resizing never moves the seam mask up the torso.
       for(let i=0;i<target.length;i+=3){
         const d=original[i+1]-waist;
         if(Math.abs(original[i])>.225||d<-.18||d>.08)continue;
         const skin=id==='body';
         const t=T.MathUtils.smoothstep(d,-.18,-.11)*(1-T.MathUtils.smoothstep(d,skin?-.01:-.038,skin?.077:.024));
         target[i]*=1-(skin?.18:.102)*t;
         target[i+2]-=(target[i+2]-.021*scale)*(skin?.26:.18)*t;
       }
     }
     // F01's alternate jersey still uses the earlier skin cut. Extend the
     // upper thigh *inside* the shorts instead of stretching the garment.
     if(id==='body'&&/^f01alt(-lite)?\.glb$/.test(source)){
       for(let i=0;i<target.length;i+=3){
         const x=original[i],y=original[i+1];
         if(Math.abs(x)>.24||y<.6||y>.84)continue;
         const w=T.MathUtils.smoothstep(y,.615,.744);
         target[i+1]+=.065*w*scale;
         target[i]-=.105*w*(x-Math.sign(x)*.105)*scale;
         target[i+2]-=.1*w*(original[i+2]-.02)*scale;
       }
     }
     const face=actor.portrait;
     const fit=face&&eyeY&&/^(head|teeth|tongue|brows-|lashes-)/.test(id),open=fit&&face.form?.open||0,size=fit&&face.form?.eyeSize||0;
     if(ball&&/^(eyes|cornea)/.test(id)&&(face?.form?.eyeSize||face?.form?.eyeSpace))for(let i=0;i<target.length;i+=3){eyeShift(face.form,original[i],original[i+1],original[i+2],ball,shift,true);for(let k=0;k<3;k++)target[i+k]+=scale*shift[k]}
     if(fit)sculpt(part,target,face,scale);
     if(part.lids?.length&&(open||size||part.open)){
       openLids(target,part.lids,open,size);
       // The graphics copy of a blink is only made again for a new geometry.
       const lid=open||size?open+'/'+size:0;
       if(lid!==part.open)geometry.dispose();
       part.open=lid;
     }
     attr.needsUpdate=true;
     if(fit||active.length||denim&&(id==='tee-fitted'||id==='body')||shorts&&(geometry===shorts.geometry||geometry===rootBody))shadeSmooth(geometry);
     else {geometry.attributes.normal.array.set(normal);geometry.attributes.normal.needsUpdate=true}
     bounds(geometry);
   }
   // This tee ends right at the waistband, so skin and a ragged line showed
   // between the two. Let it fall a little over the leggings.
   const tee=parts.find(p=>p.id==='tee-fitted'),pants=parts.find(p=>p.id==='leggings-sport');
   if(tee&&pants&&!actor.unworn?.has(tee.geometry)){
     drape(tee.geometry,pants.geometry,scale,.7);
     // The skin ends here, out of sight. Bending forward pushed its edge through the tee.
     const skin=parts.find(p=>p.id==='body'),spot=skin.attr.array;
     for(let i=0;i<spot.length;i+=3){
       const [x,y,z]=skin.original.subarray(i,i+3);
       if(Math.abs(x)>.2||y<.9||y>1.07)continue;
       const t=1-T.MathUtils.smoothstep(y,.985,1.07);
       spot[i]*=1-.1*t;spot[i+2]-=(spot[i+2]-.02*scale)*.2*t;
     }
   }
   // Head and body meet in one ring around the neck.
   const ring=[parts.find(p=>p.id==='head'),parts.find(p=>p.id==='body')];
   if(ring.every(p=>p&&!actor.unworn?.has(p.geometry))){
     neck??=smoothJoins(...ring.map(p=>[p.original,p.normal])).filter(j=>j.some(v=>v[0])&&j.some(v=>!v[0]));
     joinNormals(neck,...ring.map(p=>p.geometry.attributes.normal.array));
   }
   const root=actor.model;
   for(let i=0;i<bones.length;i++){
     const [b,p]=bones[i],k=size+3*i;
     b.position.set(change(p.x,k),change(p.y,k+1),change(p.z,k+2));
     b.quaternion.copy(actor.joints.get(b.name)[1]);
   }
   // The joint of an eye goes with the eyeball.
   const far=ball&&actor.portrait?.form?.eyeSpace;
   if(far)for(const [side,s] of [['Left',1],['Right',-1]]){
     const b=actor.joints.get(side+'Eye')[0];b.parent.updateWorldMatrix(true,false);actor.model.updateWorldMatrix(true,false);
     b.position.add(new T.Vector3(s*far*APART*scale,0,0).applyMatrix3(new T.Matrix3().setFromMatrix4(b.parent.matrixWorld.clone().invert().multiply(actor.model.matrixWorld))));
   }
   // Inverse bind transforms are in model space, never in camera/preview space.
   const inv=new T.Matrix4(),tmp=new T.Matrix4();
   root.updateWorldMatrix(true,true);inv.copy(root.matrixWorld).invert();
   const skeleton=root.getObjectByName('mesh_body').skeleton;
   skeleton.bones.forEach((b,i)=>skeleton.boneInverses[i].copy(tmp.multiplyMatrices(inv,b.matrixWorld)).invert());
   actor.home.copy(bones[0][0].position);
   actor.seatFit=seatFit(root);actor.refreshReach?.();
   actor.height=meta.height*scale;
   actor.eye=root.getObjectByName('mesh_eyes').geometry.boundingBox.getCenter(new T.Vector3()).y;
 };
}
// Support belongs to the clothes. A body type neither sets nor clears it.
export const choose=(shape,now)=>({...shape,...(now.support?{support:1}:{})});
export function editor(redraw){
 const $=id=>document.getElementById(id),inputs=new Map(),history=[],profiles=codes.map(saved);
 let revision=0,index=0,before=false,baseline,job;
 const bust=choices($('bustPreset'),letter=>update({...profiles[index],cupsize:bustLevels[letter]}));
 bust.fill(Object.keys(bustLevels).map(letter=>[letter,letter]));
 const support=choices($('support'),key=>update({...profiles[index],support:Number(key)}));
 support.fill([['0','Natural'],['1','Sports bra fit']]);
 const picker=choices($('buildPreset'),name=>update(choose(shapes[name],profiles[index])));
 const natural=naturalPanel({id:()=>codes[index],shape:()=>profiles[index],still:()=>[...inputs.keys()].filter(k=>inputs.get(k).disabled),apply:update});
 let shapes,allowed;
 function configure(){
   shapes=presets(codes[index]);
   allowed=controlsFor(codes[index]).concat('height');
   if(catalog[index].family==='female')allowed.push('support');
   picker.fill(Object.keys(shapes).map(name=>[name,name]));
   for(const [key,input] of inputs)input.parentElement.hidden=!allowed.includes(key);
   $('bustRow').hidden=catalog[index].family==='male';
 }
 const show=()=>{
   revision++;
   const data=profiles[index];
   bust.value=Object.keys(bustLevels).find(k=>bustLevels[k]===(data.cupsize??0));
   support.value=data.support||0;
   picker.value=Object.keys(shapes).find(name=>allowed.every(k=>k==='support'||(shapes[name][k]||0)===(data[k]||0)));
   for(const [k,input] of inputs){input.value=data[k]||0;input.nextElementSibling.textContent=input.value+'%'}
   inputs.get('height').nextElementSibling.textContent=Math.round(catalog[index].height*(1+(data.height||0)*.00075))+' cm';
   $('undoBody').disabled=!history.length;natural.show(data,history.length);
   $('beforeBody').setAttribute('aria-pressed',before);$('beforeBody').textContent=before?'Show edits':'Show original';
 };
 const commit=()=>{
   try{localStorage.setItem('body62-'+codes[index],JSON.stringify(profiles[index]))}catch{$('status').textContent='Cannot save on this device. Changes last until you close the page.'}
   natural.keep();
 };
 function update(next){
   baseline=null; // A slider released where it started sends no change event.
   history.push(profiles[index]);if(history.length>32)history.shift();
   profiles[index]=clean(next);before=false;show();commit();redraw();
 }
 function field(parent,k){
   const label=document.createElement('label');
   const title=({pectoral:'Chest muscle',dorsi:'Back width',vShape:'Torso taper',cupsize:'Bust volume',seat:'Seat volume',thigh:'Thigh girth',upperArm:'Upper arm girth',forearm:'Forearm girth',belly:'Abdomen'})[k]||k.replace(/[A-Z]/g,c=>' '+c.toLowerCase()).replace(/^./,c=>c.toUpperCase());
   label.innerHTML=title+'<input type="range" min="-100" max="100" value="0"><output>0%</output>';
   const input=label.querySelector('input');input.id='fit-'+k;
   input.max=maxFor(k);
   input.oninput=()=>{
     baseline??=profiles[index];before=false;profiles[index]=clean(natural.slide(profiles[index],k,+input.value));
     show();cancelAnimationFrame(job);job=requestAnimationFrame(redraw);
   };
   input.onchange=()=>{if(baseline){const v=profiles[index];profiles[index]=baseline;baseline=null;update(v)}};
   parent.append(label);inputs.set(k,input);
 }
 field($('regions'),'height');
 // One tap on a body part shows its sliders in the same place.
 const panels=new Map();
 const parts=choices($('parts'),name=>{for(const [key,panel] of panels)panel.hidden=key!==name});
 for(const [group,names] of Object.entries(groups)){
   const panel=document.createElement('div');panel.hidden=panels.size>0;
   for(const k of names.split(' '))field(panel,k);
   if(group==='Torso')for(const k of extra)field(panel,k);
   panels.set(group,panel);parts.add(group,group);$('partSliders').append(panel);
 }
 parts.value='Build';
 $('exportBuild').onclick=()=>{
   const link=document.createElement('a');
   const shape=profiles[index];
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
     $('status').textContent='Character changed. Choose the file again.';return;
    }
    const omitted=Object.keys(shape).filter(k=>!allowed.includes(k));
    if(omitted.length&&!confirm('Apply shared proportions only? Omit '+omitted.join(', ')+' and reset other controls.'))return;
    for(const k of omitted)delete shape[k];
    update(shape);
    $('status').textContent='Body shape opened. Undo brings back the previous one.';
   }catch{$('status').textContent='Choose a body shape file saved here, under 16 KB.'}
 };
 $('undoBody').onclick=()=>{baseline=null;if(history.length){profiles[index]=history.pop();before=false;show();commit();redraw()}};
 $('beforeBody').onclick=()=>{before=!before;show();redraw()};
 $('clearShape').onclick=()=>update(shapes.Balanced);
 configure();show();
 // Some sliders do nothing useful under a hard shell. They keep their values.
 const limit=list=>{for(const [k,input] of inputs)input.disabled=list.includes(k)};
 return {limit,apply:update,select(i){index=i;configure();history.length=0;baseline=null;before=false;show()},endPreview(){if(before){before=false;show();redraw()}},edited(i){return profiles[i]},get(i){return before&&i===index?{}:profiles[i]}};
}
