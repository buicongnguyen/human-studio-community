/* Human Studio Community · © 2026 Bui Cong Nguyen · SolluxLabs.com
 * SPDX-License-Identifier: MPL-2.0 */
import * as T from 'three';

// Preview only. The original meshes, skin weights and animation tracks stay
// unchanged. Both the editor and Explore call this after sampling the pose.
const actors=new WeakMap();
const reduced=globalThis.matchMedia?.('(prefers-reduced-motion: reduce)');

// Bind-space displacements run before skinning. The tank and the small
// patch of skin underneath use the same field. Do not move the collar,
// arms, scalp or the head which can share a material with mesh_body.
const field={
 cloth:`
 #ifndef USE_MORPHTARGETS
  vec3 p=position*hsFollow.w;
  float f=smoothstep(.045,.105,p.z)*(1.0-smoothstep(.103,.16,abs(p.x)));
  f*=1.0-smoothstep(.041,.102,abs(p.y-.736));
  transformed+=hsFollow.xyz*f;
 #endif`,
 locks:`
  float drop=clamp((hsLocks.x-position.y)*hsLocks.y,0.0,1.0);
  float weight=drop*drop*(2.0-drop);
  transformed+=hsFollow.xyz*weight;
  // Swinging shortens the vertical reach. Keep the tips behind the back.
  transformed.y+=weight*dot(hsFollow.xz,hsFollow.xz)*.5*hsLocks.y;
 `
};
function bind(material,kind,follow,locks){
 const previous=material.onBeforeCompile,key=material.customProgramCacheKey();
 material.customProgramCacheKey=()=>key+'/secondary/'+kind;
 material.onBeforeCompile=function(shader,renderer){
   previous.call(this,shader,renderer);
   shader.uniforms.hsFollow={value:follow};
   shader.uniforms.hsLocks={value:locks};
   shader.vertexShader='uniform vec4 hsFollow;\nuniform vec2 hsLocks;\n'+
     shader.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>'+field[kind]);
 };
 material.needsUpdate=true;
}

// Moving-anchor spring in metres. Anchor velocity changes provide the
// inertial impulse. Use small substeps for slow phones and bound both
// velocity and displacement, including discontinuities in imported clips.
function spring(rate,damping,limit){
 const last=new T.Vector3(),speed=new T.Vector3(),diff=new T.Vector3();
 const x=new T.Vector3(),v=new T.Vector3();
 const uniform=new T.Vector4(0,0,0,1);
 return {uniform,advance(anchor,dt,turnSpeed=0){
  if(!dt){
   last.copy(anchor);speed.setScalar(0);v.setScalar(0);x.setScalar(0);
   uniform.set(0,0,0,1);return x;
  }
  diff.subVectors(anchor,last).multiplyScalar(1/dt);
  diff.x+=turnSpeed;
  diff.clampLength(0,2).sub(speed);
  last.copy(anchor);
  const steps=Math.ceil(dt*120),h=dt/steps;
  diff.multiplyScalar(1-Math.exp(-dt*45));
  speed.add(diff);
  for(let i=0;i<steps;i++){
   v.addScaledVector(diff,-1/steps).addScaledVector(x,-rate*rate*h)
    .multiplyScalar(Math.exp(-2*damping*rate*h)).clampLength(0,rate*limit);
   x.addScaledVector(v,h).clampLength(0,limit);
  }
  return x;
 }};
}
// Explore walks, runs and stops without a break, and always supplies a step phase.
const stride=new Set(['Walk','Run','Idle']);
function create(a){
 const hair=a.model.children.find(o=>/^mesh_hair-(long01|ponytail01)$/.test(o.name));
 if(!hair)return;
 const top=a.model.children.find(o=>o.visible&&/^mesh_(tee-|base-top)/.test(o.name));
 const neck=a.joints.get('Head')[0],bonePath=[];
 for(let b=neck;b&&b!==a.model;b=b.parent)bonePath.unshift(b);
 const position=new T.Vector3(),rotation=new T.Quaternion(),offset=new T.Vector3();
 const chest=new T.Vector3(),tail=new T.Vector3();
 const cloth=spring(31,.66,.023),locks=spring(12,.6,.078);
 const range=new T.Vector2();
 const pony=hair.name.endsWith('ponytail01');
 bind(hair.material,'locks',locks.uniform,range);
 if(top){
  bind(top.material,'cloth',cloth.uniform,range);
  if(top.name==='mesh_base-top')bind(a.model.getObjectByName('mesh_body').material,'cloth',cloth.uniform,range);
 }
 let lastTime,action,shape,turn;
 return (t,settings,heading,enabled,period)=>{
  const {move,profile}=settings;
  // A looping clip runs on from its last frame into its first one. Only a
  // wrap is short: scrubbing backwards still lands far outside the limit.
  let dt=t-lastTime;
  if(dt<0&&period>0)dt+=period;
  const revision=hair.geometry.attributes.position.version;
  const reset=!enabled||move==='Still'||move==='TPose'||move!==action&&!(settings.phase!==undefined&&stride.has(move)&&stride.has(action))||
    shape!==revision||!Number.isFinite(dt)||dt<0||dt>.14;
  if(!reset&&dt===0)return;
  lastTime=t;shape=revision;action=move;
  // Only the six local transforms from hips through head. Camera orbit
  // and editor zoom are not accelerations of the character.
  position.setScalar(0);rotation.identity();
  for(const b of bonePath){
   position.add(offset.copy(b.position).applyQuaternion(rotation));
   rotation.multiply(b.quaternion);
   if(b.name==='Spine2')chest.set(0,-.04,.13).applyQuaternion(rotation).add(position);
  }
  tail.set(0,.074,-.115).applyQuaternion(rotation).add(position);
  // Explore heading is an actual body turn, unlike the inspector's orbit.
  const turnSpeed=reset?0:-.11*Math.sin(heading-turn)/dt;
  turn=heading;
  const c=cloth.advance(chest,reset?0:dt),l=locks.advance(tail,reset?0:dt,turnSpeed);
  const h=a.height*.01;
  const k=profile?.support ? .49 : 1;
  cloth.uniform.set(c.x*.19*k,c.y*.38*k,c.z*.12*k,1/h);
  const end=hair.geometry.boundingBox.min.y;
  const start=a.eye-(pony?.032:.094)*h;
  range.set(start,1/Math.max(.12,start-end));
  const sway=pony?.83:.65;
  locks.uniform.set(l.x*sway,l.y*.085,Math.min(.003,l.z*.2)-.1*Math.abs(l.x),1);
 };
}

// `period`: length in seconds of the clip that is looping, or 0 when it is not playing.
export function secondaryMotion(actor,time,settings,heading=0,period=0){
 if(!actor.sliders?.includes('cupsize'))return;
 const enabled=!reduced?.matches&&Number.isFinite(time);
 let update=actors.get(actor);
 if(!update){
  if(!enabled||settings.mode==='Clay'||settings.mode==='Wire')return;
  update=create(actor);
  if(!update)return;
  actors.set(actor,update);
 }
 update(time,settings,heading,enabled,period);
}
