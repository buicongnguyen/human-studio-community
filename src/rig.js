/* Human Studio Community · Original code © 2026 Bui Cong Nguyen · SolluxLabs.com
 * SPDX-License-Identifier: MPL-2.0
 * This Source Code Form is subject to the terms of the Mozilla Public
 * License, v. 2.0. If a copy of the MPL was not distributed with this
 * file, You can obtain one at https://mozilla.org/MPL/2.0/. */
import {seatFit} from './body.js';
import {lookup} from './catalog.js';
import {facePainter} from './face-color.js';
import {mergeFace} from './face-shape.js';
import {releaseImage} from './finish.js';
import {prepare} from './moves.js';
import {straighten} from './vrm.js';
import {FACE,living,line,shapeAt} from './mouth.js';
import {trimNeck} from './neckline.js';
import {goOn} from './change.js';
import * as T from 'three';
import {GLTFLoader} from 'three/addons/loaders/GLTFLoader.js';
import {studioMaterial,hairMaterial,shadeTeeth} from './studio-light.js';

// Without a song, singing goes la la la.
const tune=line('La la la, oh la la, hey la la la',3.8);
// Angle limits in the head frame, with a soft release before Avatar Studio's 35° cutoff.
export function eyeAim(direction,euler){
 const yaw=Math.atan2(direction.x,direction.z);
 const pitch=Math.atan2(direction.y,Math.hypot(direction.x,direction.z));
 const rad=Math.PI/180;
 const fade=1-T.MathUtils.smoothstep(Math.max(Math.abs(yaw),Math.abs(pitch)),24*rad,35*rad);
 return euler.set(-T.MathUtils.clamp(pitch,-15*rad,15*rad)*fade,T.MathUtils.clamp(yaw,-25*rad,25*rad)*fade,0,'YXZ');
}
export function communityPart(name){
 if(/^mesh_tee-(fitted|cropped|plain)$/.test(name))return 'shirt';
 if(/^mesh_(body|shorts|leggings|base-shorts|jeans)(-|$)/.test(name))return 'body';
 return 'other';
}
const gauss=x=>Math.exp(-x*x);
// Ratio of a photo color to the map, in linear light. Limited, so that a very
// light photo on dark skin does not wash out the texture.
export function skinRatio(color,base){
 const own=new T.Color(base);
 for(const c of 'rgb')color[c]=T.MathUtils.clamp(color[c]/own[c],.12,2.4);
 return color;
}
export async function character(src,how){
 const loader=new GLTFLoader(),kit=lookup(src);
 // The file comes first and is unpacked afterwards. Who is not wanted any more by then costs no memory.
 const bytes=typeof src==='string'?await new T.FileLoader().setResponseType('arraybuffer').loadAsync(src):src;goOn(how);
 const file=await loader.parseAsync(bytes,'');
 const model=file.scene, root=new T.Group(),pivot=new T.Group();
 if(kit)trimNeck(model);
 root.add(pivot);pivot.add(model);
 const bones=(model.getObjectByName('Body')||model.getObjectByName('mesh_body')).skeleton.bones;
 if(bones.length!==112)throw Error('Wrong rig');
 const lines=new T.SkeletonHelper(model);
 lines.material.depthTest=false;lines.renderOrder=10;
 lines.matrix=new T.Matrix4();lines.matrixAutoUpdate=true;
 const skin=[],face=[],materials=[],textures=new Set();
 const eyes=model.getObjectByName('mesh_eyes');
 const eyeY=eyes?eyes.geometry.boundingBox.getCenter(new T.Vector3()).y:1.565;
 const clay=new T.MeshStandardMaterial({color:0xc1b9aa,side:T.DoubleSide});
 const wire=new T.MeshBasicMaterial({color:0x224347,wireframe:true});
 const joints=new Map(bones.map(b=>[b.name,[b,b.quaternion.clone()]]));
 const q=new T.Quaternion(),e=new T.Euler();
 function rot(name,x,y,z){
   const [b,rest]=joints.get(name);
   b.quaternion.copy(rest).premultiply(q.setFromEuler(e.set(x,y,z)));
 }
 model.traverse(o=>{
   if(!o.isMesh)return;
   o.frustumCulled=false;
   const part=communityPart(o.name);
   // Some of these are replaced below, by a plain color or a jersey, and still have to be freed.
   for(const v of Object.values(o.material))if(v?.isTexture)textures.add(v);
   if(kit)studioMaterial(o.material);
   // The clear shell of the eye should only add its highlight. Its white surface laid a gray
   // veil over dark eyes and the pupil.
   if(kit&&o.name==='mesh_cornea')o.material.color.set(0);
   if(kit)shadeTeeth(o);
   // Keep the authored alpha cutoff. Alpha-to-coverage left sparkling
   // gaps along overlapping strands, particularly in the blonde presets.
   if(kit&&o.name.startsWith('mesh_hair-')){
     hairMaterial(o.material);
     if(kit.hairTint)o.material.color.set(kit.hairTint);
   }
   if(kit?.jersey&&part==='shirt')jersey(o,kit.jersey,kit.family==='male');
   else if(o.name==='mesh_shorts-denim'&&kit?.jersey){
     o.material.map=null;o.material.color.set(0xdce2eb);
   }
   else if(part==='shirt'&&typeof src==='string'){o.material.map=null;o.material.color.set(kit.color)}
   materials.push([o,o.material]);
   const a=o.geometry.attributes.position;
   if(o.name.startsWith('mesh_')){
     if(o.morphTargetDictionary)face.push(o);
     if(part!=='other')skin.push([a,a.array.slice()]);
     return;
   }
   if(['Body','Shorts','Jersey','Collar','Trainers'].includes(o.name)){
     skin.push([a,a.array.slice()]);return;
   }
   if(!['Face','Brows','Lashes','Mouth','Teeth'].includes(o.name))return;
   const offsets=Array.from({length:4},()=>new Float32Array(a.array.length));
   for(let i=0;i<a.count;i++){
     const x=a.getX(i),y=a.getY(i),z=a.getZ(i),ax=Math.abs(x),k=i*3;
     if(z<.086)continue;
     const eye=gauss((ax-.030)/.019);
     if(o.name==='Lashes'||o.name==='Face'){
       const h=y-1.565;
       const blink=o.name==='Lashes'?1:eye**.5*gauss(h/.012);
       offsets[0][k+1]=-h*blink;
       offsets[0][k+2]=.003*blink;
     }
     if(o.name==='Brows'||o.name==='Face')offsets[1][k+1]=.004*(o.name==='Brows'?1:eye*gauss((y-1.583)/.011));
     const lip=gauss((y-1.499)/.016)*gauss((ax-.019)/.016);
     if(o.name==='Face'){
       offsets[2][k+1]=.0048*lip;
       offsets[2][k]=Math.sign(x)*.003*lip;
     }
     if(!['Brows','Lashes'].includes(o.name))
       offsets[3][k+1]=-.008*T.MathUtils.smoothstep(1.502-y,0,.01)*gauss((y-1.482)/.031)*gauss(x/.043);
   }
   o.geometry.morphAttributes.position=offsets.map(v=>new T.BufferAttribute(v,3));
   o.geometry.morphTargetsRelative=true;o.updateMorphTargets();face.push(o);
 });
 const drivers=[];
 for(const o of face)if(o.name.startsWith('mesh_')){
   const slots=o.morphTargetDictionary;
   for(const [key,channel,gain] of [
     ['eyeBlinkLeft',1,1],['eyeBlinkRight',1,1],['browInnerUp',3,.6],['browOuterUpLeft',3,1],
     ['browOuterUpRight',3,1],['mouthSmileLeft',0,1],['mouthSmileRight',0,1],['mouthPucker',7,1],['mouthFunnel',8,.32],['mouthUpperUp',9,.22],
     ['mouthStretchLeft',9,.16],['mouthStretchRight',9,.16],['eyeSquintLeft',10,.15],['eyeSquintRight',10,.15],['eyeSquintLeft',11,.3],['eyeSquintRight',11,.3],['eyeWideLeft',12,.5],['eyeWideRight',12,.5],['jawOpen',2,.72],['mouthOpenLips',2,.38]
   ])if(slots[key]!=null)drivers.push([o.morphTargetInfluences,slots[key],channel,gain]);
 }
 const fitted=face.filter(o=>!o.name.startsWith('mesh_'));
 // Speech and song set the whole face by name.
 const named=new Map();let lively=false;
 for(const o of face)if(o.name.startsWith('mesh_'))for(const n of FACE){const i=o.morphTargetDictionary[n];if(i!=null)(named.get(n)??named.set(n,[]).get(n)).push([o.morphTargetInfluences,i])}
 const live=weights=>{lively=!!weights;for(const [n,list] of named)for(const [a,i] of list)a[i]=weights?.[n]??0};
 let last='0,0,0,0,0',surface='Studio';
 const colors=[],region=new Set(['skin','iris']);
 let paint;
 for(const [mesh,material] of materials){
  const key=mesh.name.startsWith('mesh_hair-')?'hair':communityPart(mesh.name)==='shirt'?'shirt':
    /^mesh_(shorts|leggings|base-shorts|jeans)(-|$)/.test(mesh.name)?'bottom':null;
  const region=/^mesh_(head|body)$/.test(mesh.name)?'skin':mesh.name==='mesh_eyes'?'iris':
   mesh.name.startsWith('mesh_brows-')?'brow':null;
  if(region)colors.push([region,material.color,material.color.clone()]);
  if(key)colors.push([key,material.color,material.color.clone()]);
 }
 const surfaces=materials.slice(),added=[];
 const head=joints.get('Head')[0],neutral=head.getWorldQuaternion(new T.Quaternion()).invert();
 const origin=new T.Vector3(),direction=new T.Vector3(),aim=new T.Quaternion(),orientation=new T.Quaternion();
 const actor={root,model,joints,
 // The middle of the cheek in the skin map. A fitted face brings its own.
 skinBase:kit?.skin==null?null:[16,8,0].map(n=>kit.skin>>n&255),
 // The color a material has without any setting, and a new one for it.
 tint:material=>colors.find(([,color])=>color===material.color)?.[2].clone(),
 recolor(material){for(const [,color,original] of colors)if(color===material.color)original.copy(color)},
 /** The picture of the skin under all colors, once the colors have been put on for the first time. */
 get skinPicture(){return paint?.skin.image?paint.skin:null},
 replaceSurface(old,mesh){surfaces[surfaces.findIndex(([m])=>m===old)]=[mesh,mesh.material]},
 // A mesh that comes while the clay or the wire look is on gets that look with the next picture.
 addSurface(mesh){surfaces.push([mesh,mesh.material]);added.push([mesh,mesh.material]);surface=undefined},
 materialOf:mesh=>surfaces.find(([m])=>m===mesh)?.[1]??mesh.material,
 removeSurface(mesh){
  // Late replacements still use the original texture and tint. Never hand them
  // the temporary, shared Wire or Clay material (it also has no texture).
  mesh.material=actor.materialOf(mesh);
  for(const list of [surfaces,added]){const i=list.findIndex(([m])=>m===mesh);if(i>=0)list.splice(i,1)}
 },
 refreshSeat(){actor.seatFit=seatFit(model);actor.refreshReach?.()},
 contact(camera){
  head.getWorldQuaternion(orientation).multiply(neutral).invert();
  for(const side of ['LeftEye','RightEye']){
   const [eye,rest]=joints.get(side);
   if(camera.isPerspectiveCamera)camera.getWorldPosition(direction).sub(eye.getWorldPosition(origin));
   else camera.getWorldDirection(direction).negate();
   aim.setFromEuler(eyeAim(direction.applyQuaternion(orientation),e));
   const parent=eye.parent.getWorldQuaternion(q).premultiply(orientation).normalize();
   eye.quaternion.copy(parent).invert().multiply(aim).multiply(parent).multiply(rest);
  }
 },
 applyStyle(style={}){
  actor.portrait=mergeFace(style.portrait,style.face);
  paint??=facePainter(model,kit,()=>actor.skinBase);
  // The skin map is finished once, after the outfit is known. Paint only from then on.
  if(actor.finished)paint(style);
  for(const [key,color,original] of colors){
   color.copy(original);
   if(style[key]){
    // Presets for skin and eyes are painted into the map.
    if(region.has(key))continue;
    color.set(style[key]);
   }
   else if(style.portrait?.[key]){
    const sampled=new T.Color(style.portrait[key]);
    if(key==='iris')sampled.multiplyScalar(1/Math.max(.04,sampled.r,sampled.g,sampled.b));
    // The tint multiplies a map that already has a skin color. Compare with that
    // color, or every photo darkens the skin, also one of the same tone.
    if(key==='skin'&&kit?.skin!=null)skinRatio(sampled,kit.skin);
    color.lerp(sampled,key==='iris'?.16:key==='skin'?.35:.55);
   }
  }
 },dispose(){
   lines.dispose();
   // The materials each part was made with. What it wears now may be the shared Clay or Wire.
   // Parts share geometry data, materials and textures, so everything is released once.
   const geometries=new Set(),skeletons=new Set(),own=new Set([clay,wire]);
   for(const [mesh,material] of [...materials,...added]){
     geometries.add(mesh.geometry);own.add(material);
     if(mesh.skeleton)skeletons.add(mesh.skeleton);
     for(const v of Object.values(material))if(v?.isTexture)textures.add(v);
   }
   for(const pool of [geometries,own,textures,skeletons])for(const item of pool)item.dispose();
   for(const t of textures)releaseImage(t.image);
 },pose(values,t,c){
   const [smile,blink,jaw,brow,turn,tilt,wave]=values;
   if(actor.fit)actor.fit(c.profile||{});
   if(actor.playing&&!actor.hasMotion(c.move)){actor.stopMotion();actor.playing=false}
   const zoom=c.zoom;
   pivot.scale.setScalar(zoom?7.0:2.4);
   model.position.y=zoom?-((actor.eye??eyeY)-.035):-.86;
   pivot.position.y=.25;
   if(c.rig&&!lines.parent)model.add(lines);
   if(!c.rig&&lines.parent)lines.removeFromParent();
   if(surface!==c.mode){surface=c.mode;
   for(const [mesh,material] of surfaces)mesh.material=c.mode==='Clay'?clay:c.mode==='Wire'?wire:material;}
   const key=c.shape.join();
   if(!actor.fit&&key!==last){
     last=key;
     const [shoulder,chest,waist,hip,leg]=c.shape;
     for(const [a,base] of skin){
       for(let i=0;i<a.count;i++){
        const k=i*3,x=base[k],y=base[k+1],z=base[k+2];
        const core=1-T.MathUtils.smoothstep(Math.abs(x),.17,.31);
        const d=(chest*gauss((y-1.24)/.089)+waist*gauss((y-1.035)/.085)+hip*gauss((y-.88)/.085))*core;
        const r=leg*gauss((y-.51)/.25)*core;
        a.setXYZ(i,x*(1+d+shoulder*gauss((y-1.35)/.09)*T.MathUtils.smoothstep(Math.abs(x),.06,.15))+r*(x-Math.sign(x)*.094),y,z+(z-.023)*(d+r));
       }
       a.needsUpdate=true;
     }
   }

   if(lively&&!c.face)live(null);
   // Cheeks push up the lower lids in a wide smile. High brows open the eyes.
   const cheek=Math.max(0,smile-.3)*(1-blink),wide=Math.max(0,brow-.5)*(1-blink);
   actor.face=c.face??null;
   if(c.face)live(c.face);else{
   for(const [a,index,channel] of drivers)if(channel>10)a[index]=0;
   for(const [a,index,channel,gain] of drivers)if(channel>10)a[index]+=gain*(channel===11?cheek:wide);else a[index]=gain*(channel===7?(c.pucker??0):channel===8?(c.round??0):channel===9?(c.spread??0):channel===10?(c.squint??0):values[channel]);
   }
   for(const o of fitted){
    const a=o.morphTargetInfluences;
    a[0]=blink;a[1]=brow;a[2]=smile;a[3]=jaw;
   }
   const cycle=Math.sin(2*Math.PI*t),step=c.move==='Walk'?cycle*.28:0;
   rot('Head',0,(turn-.5)*.72,(tilt-.5)*.42);
   rot('Spine1',0,c.move==='Sway'?.12*cycle:0,0);
   for(const [side,s] of [['Left',1],['Right',-1]]){
     rot(side+'Eye',0,c.gaze,0);
     rot(side+'UpLeg',s*step,0,0);
     rot(side+'Leg',Math.max(0,-s*step)*.92,0,0);
     rot(side+'Arm',-s*step,0,s*(c.move==='Reach'?wave*.85:0));
     rot(side+'ForeArm',0,0,s*(c.move==='Reach'?wave*.57:0));
     if(actor.level)rot(side+'Hand',0,0,0);
   }
   actor.level=c.move==='TPose';
   if(actor.level)straighten(model);
   if(actor.hasMotion?.(c.move)){
     actor.playing=true;actor.playMotion(c.move,t,c.dt,c.phase);
     const head=joints.get('Head')[0];head.rotateY((turn-.5)*.72).rotateZ((tilt-.5)*.42);
     if(c.move==='Sing'&&!c.face)live(actor.face=living({mouth:shapeAt(tune,t%4,.45),smile:Math.max(.25,smile),brow,blink}));
   }
   actor.seatFit?.(c.move==='SitIdle');
 }};
 if(typeof src==='string')await prepare(actor,src);
 return actor;
}
// The top strip of the picture is navy. Its lower edge is at NAVY. Let the height
// in the picture grow evenly along the sleeve, so that this edge crosses the
// triangles in a straight line instead of following their corners.
const NAVY=1-27/512;
function cuffs(mesh){
 const p=mesh.geometry.attributes.position,{skinIndex,skinWeight}=mesh.geometry.attributes,{bones,boneInverses}=mesh.skeleton;
 const out=[],v=new T.Vector3();
 for(const side of ['Left','Right']){
   const at=name=>new T.Vector3().setFromMatrixPosition(boneInverses[bones.findIndex(b=>b.name===side+name)].clone().invert());
   const start=at('Arm'),axis=at('ForeArm').sub(start).normalize(),along=[];
   for(let i=0;i<p.count;i++){
     let share=0;
     for(let k=0;k<4;k++)if(bones[skinIndex.getComponent(i,k)].name.startsWith(side+'Arm'))share+=skinWeight.getComponent(i,k);
     if(share>.5)along.push([i,v.fromBufferAttribute(p,i).sub(start).dot(axis)]);
   }
   const end=along.reduce((n,[,t])=>Math.max(n,t),0);
   // The print on the chest reaches almost to the shoulder. Stay on the sleeve.
   for(const [i,t] of along)if(t>end-.1&&Math.abs(p.getX(i))>.177)out[i]=T.MathUtils.clamp(NAVY+(t-end+.042)*4,.8,.995);
 }
 return out;
}
function jersey(mesh,number,sport){
 const alt=number%2===0;
 const canvas=document.createElement('canvas');canvas.width=canvas.height=512;
 const p=canvas.getContext('2d');
 p.fillStyle=sport?'#d2e4ec':'#fffafa';p.fillRect(0,0,512,512);
 p.fillStyle=alt?'#153f4a':'#182649';p.textAlign='center';
 if(!sport)p.fillRect(0,0,512,27);
 for(const x of [0,256]){

   p.save();p.translate(x+128,0);
   p.font='italic bold 48px Georgia';p.fillText(x?'STUDIO':'Stadium',0,181,127);
   p.fillRect(-59,194,118,4);p.fillStyle=alt?'#157566':'#c84a31';
   p.font='bold '+(x?100:38)+'px system-ui';p.fillText(String(number).padStart(2,'0'),x?0:37,x?299:242);p.restore();
 }
 const pos=mesh.geometry.attributes.position,uv=mesh.geometry.attributes.uv;
 const box=mesh.geometry.boundingBox;
 const cuff=sport?null:cuffs(mesh);
 for(let i=0;i<pos.count;i++){
   const front=pos.getZ(i)>.01;
   const x=pos.getX(i);
   const v=(pos.getY(i)-box.min.y)/(box.max.y-box.min.y);
   if(!sport&&v<.18){pos.setY(i,pos.getY(i)-.032*(1-v/.18));pos.setX(i,x*1.032);pos.setZ(i,pos.getZ(i)*1.045)}
   if(sport){
     // Keep the back number and front logo off side-facing triangles.
     const u=T.MathUtils.clamp(x,-.23,.23);
     uv.setXY(i,front?.25+u:.75-u,Math.abs(x)>.155?.94:v);
     continue;
   }
   uv.setXY(i,(front?.25:.75)+T.MathUtils.clamp(front?x:-x,-.235,.235),cuff[i]??v);
 }
 mesh.material.map=new T.CanvasTexture(canvas);mesh.material.map.colorSpace=T.SRGBColorSpace;
 mesh.material.color.set(0xffffff);
}
