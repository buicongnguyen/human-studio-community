/* Human Studio Community · Original code © 2026 Bui Cong Nguyen · SolluxLabs.com
 * SPDX-License-Identifier: MPL-2.0
 * This Source Code Form is subject to the terms of the Mozilla Public
 * License, v. 2.0. If a copy of the MPL was not distributed with this
 * file, You can obtain one at https://mozilla.org/MPL/2.0/. */
import * as T from 'three';
export function advance(p,dx,dz,blocks){
 const x=p.x,z=p.z;
 p.x+=dx;p.z+=dz;
 for(const [bx,bz,r] of blocks){
   const u=p.x-bx,v=p.z-bz,d=Math.hypot(u,v);
   if(d<r){p.x=bx+(d?u/d:1)*r;p.z=bz+(d?v/d:0)*r}
 }
 p.x=Math.max(-18,Math.min(18,p.x));p.z=Math.max(-18,Math.min(18,p.z));
 return Math.hypot(p.x-x,p.z-z);
}
// One stride per cycle. Stance moves back at exactly the ground speed.
export function stride(t,length,lift){
 const u=t%1;
 return u<.5?[length*(.25-u),0]:[-.25*length*Math.cos((u-.5)*2*Math.PI),lift*Math.sin((u-.5)*2*Math.PI)**2];
}
export function gait(actor){
 const V=T.Vector3,Q=T.Quaternion,axis=new V(1,0,0),up=new V(0,1,0);
 const bone=name=>actor.joints.get(name)[0];
 actor.model.updateMatrixWorld(true);
 const origin=b=>b.getWorldPosition(new V());
 const hinge=(b)=>{
   const parent=b.parent.getWorldQuaternion(new Q()),rest=b.quaternion.clone();
   const local=axis.clone().applyQuaternion(parent.clone().invert());
   return angle=>b.quaternion.setFromAxisAngle(local,angle).multiply(rest);
 };
 const hips=bone('Hips'),home=hips.position.y;
 const legs=['Left','Right'].map((name,i)=>{
   const thigh=bone(name+'UpLeg'),shin=bone(name+'Leg'),foot=bone(name+'Foot');
   const a=origin(thigh),b=origin(shin),c=origin(foot);
   const upper=Math.hypot(a.y-b.y,b.z-a.z),lower=Math.hypot(b.y-c.y,c.z-b.z);
   const rest1=Math.atan2(b.z-a.z,a.y-b.y),rest2=Math.atan2(c.z-b.z,b.y-c.y);
   const hip=hinge(thigh),knee=hinge(shin),ankle=hinge(foot);
   const arm=bone(name+'Arm'),fore=bone(name+'ForeArm');
   const armRest=arm.quaternion.clone(),armParent=arm.parent.getWorldQuaternion(new Q()).invert();
   const start=origin(fore).sub(origin(arm)).normalize().applyQuaternion(armParent);
   const dest=new V(),bend=hinge(fore);
   return (phase,blend,fast,drop)=>{
     const [z,h]=stride(phase+i*.5,fast?1.26:1,fast?.18:.11);
     const y=a.y-c.y-drop-h*blend,dz=c.z-a.z+z*blend;
     const d=Math.min(Math.hypot(y,dz),upper+lower-.00001);
     const phi=Math.atan2(dz,y);
     const alpha=phi+Math.acos(T.MathUtils.clamp((upper*upper+d*d-lower*lower)/(2*upper*d),-1,1));
     const beta=phi-Math.acos(T.MathUtils.clamp((lower*lower+d*d-upper*upper)/(2*lower*d),-1,1));
     const u=rest1-alpha,v=rest2-beta;
     hip(u);knee(v-u);ankle(-v);
     dest.set(i?-.22:.22,-1,-z*1.45*blend-.09).normalize().applyQuaternion(armParent);
     arm.quaternion.setFromUnitVectors(start,dest).multiply(armRest);bend(.1-(fast?.56:.18)*blend);
   }
 });
 const hair=actor.model.getObjectByProperty('name','mesh_hair-long01')||actor.model.getObjectByName('mesh_hair-ponytail01');
 if(hair){
   const p=hair.geometry.attributes.position,base=p.array.slice();
   const low=hair.geometry.boundingBox.min.y,high=hair.geometry.boundingBox.max.y;

   let previous=0;
   hair.userData.swing=(s)=>{
     if(Math.abs(s-previous)<.00008)return;
     previous=s;
     for(let i=0;i<p.count;i++){
       const k=i*3,w=Math.max(0,(high-base[k+1])/(high-low)-.38);
       p.setX(i,base[k]+w*w*s);
     }
     p.needsUpdate=true;
   };
 }
 return (phase,blend,fast)=>{
   const drop=.012+blend*((fast?.068:.041)+.012*Math.cos(phase*4*Math.PI));
   hips.position.y=home-drop;
   for(const leg of legs)leg(phase,blend,fast,drop);
   hair?.userData.swing?.(.067*Math.sin(phase*2*Math.PI-.8)*blend);
 };
}
