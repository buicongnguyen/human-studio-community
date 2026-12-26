/* Human Studio Community · © 2026 Bui Cong Nguyen · SolluxLabs.com
 * SPDX-License-Identifier: MPL-2.0 */
import * as T from 'three';

// Preview only. The original meshes, skin weights and animation tracks stay
// unchanged. Both the editor and Explore call this after sampling the pose.
const actors=new WeakMap();
const reduced=globalThis.matchMedia?.('(prefers-reduced-motion: reduce)');
// Without a choice it is extra, or off when the system asks for less motion.
const amounts={off:0,natural:1,extra:1.7,super:2.5};
let chosen=null;
try{const kept=globalThis.localStorage?.getItem('bounce');if(Object.hasOwn(amounts,kept))chosen=kept}catch{}
export const bounce=(usual='extra')=>chosen??(reduced?.matches?'off':usual);
export function setBounce(name){
 if(!Object.hasOwn(amounts,name))return;
 chosen=name;try{localStorage.setItem('bounce',name)}catch{}
}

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
function spring(limit){
 const last=new T.Vector3(),speed=new T.Vector3(),diff=new T.Vector3();
 const x=new T.Vector3(),v=new T.Vector3();
 const uniform=new T.Vector4(0,0,0,1);
 return {uniform,push(way,speed){v.addScaledVector(way,speed)},advance(anchor,dt,rate,damping,turnSpeed=0){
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
const springs=new WeakMap(),chests=new WeakMap(),locksOf=new WeakMap();
/** Let a layer under the top move with it. */
export function followCloth(actor,material){const c=chests.get(actor);if(c)bind(material,'cloth',c.uniform,c.range)}
/** Fine hair in the place of the plain one sways like it, as long as it has no joints of its own. */
export function followLocks(actor,material){const l=locksOf.get(actor);if(l)bind(material,'locks',l.uniform,l.range)}
/** A gust of wind against the hair. */
export function blow(actor,way,speed){if(actor.strings)actor.strings.blow(way,speed);else springs.get(actor)?.push(way,speed)}
// Explore walks, runs and stops without a break, and always supplies a step phase.
const stride=new Set(['Walk','Run','Idle']);
function create(a){
 const hair=a.model.children.find(o=>/^mesh_hair-(long01|ponytail01|waves-long|curls-long|curls-bob|bob01|bob02|braid01)$/.test(o.name));
 if(!hair)return;
 const top=a.model.children.find(o=>o.visible&&/^mesh_(tee-|base-top)/.test(o.name));
 const neck=a.joints.get('Head')[0],bonePath=[];
 for(let b=neck;b&&b!==a.model;b=b.parent)bonePath.unshift(b);
 const position=new T.Vector3(),rotation=new T.Quaternion(),offset=new T.Vector3();
 const chest=new T.Vector3(),tail=new T.Vector3();
 const cloth=spring(.030),locks=spring(.115);
 springs.set(a,locks);
 const range=new T.Vector2();
 const pony=hair.name.endsWith('ponytail01');
 bind(hair.material,'locks',locks.uniform,range);locksOf.set(a,{uniform:locks.uniform,range});
 // Loose strands from a fitted photo swing with the rest.
 const loose=a.model.getObjectByName('mesh_fringe');
 if(loose)bind(loose.material,'locks',locks.uniform,range);
 if(top){
  bind(top.material,'cloth',cloth.uniform,range);
  bind(a.model.getObjectByName('mesh_body').material,'cloth',cloth.uniform,range);
  chests.set(a,{uniform:cloth.uniform,range});
  const under=a.model.getObjectByName('mesh_under-cloth');if(under)bind(under.material,'cloth',cloth.uniform,range);
 }
 // The shader adds the offset before the joints turn the vertex. Find how far the
 // joints of the moving part have turned since the bind pose, to undo that first.
 const still=[],turned=bonePath.map(()=>new T.Quaternion());
 for(const b of bonePath)still.push((still.at(-1)?.clone()??new T.Quaternion()).multiply(a.joints.get(b.name)?.[1]??b.quaternion));
 for(const q of still)q.invert();
 function carriers(mesh,weigh){
  const {position:p,skinIndex,skinWeight}=mesh.geometry.attributes,sum=bonePath.map(()=>0);
  for(let i=0;i<p.count;i++){
   const w=weigh(p.getX(i),p.getY(i),p.getZ(i));
   if(w)for(let k=0;k<4;k++){
    let b=mesh.skeleton.bones[skinIndex.getComponent(i,k)];
    while(b&&!bonePath.includes(b))b=b.parent;
    if(b)sum[bonePath.indexOf(b)]+=w*skinWeight.getComponent(i,k);
   }
  }
  return sum.map((w,i)=>[i,w]).filter(r=>r[1]);
 }
 const mixed=new T.Quaternion();
 function back(rows){
  mixed.set(0,0,0,0);
  const first=turned[rows[0][0]];
  for(const [i,w] of rows){
   const q=turned[i],s=q.dot(first)<0?-w:w;
   mixed.set(mixed.x+s*q.x,mixed.y+s*q.y,mixed.z+s*q.z,mixed.w+s*q.w);
  }
  return mixed.normalize().invert();
 }
 const box=hair.geometry.boundingBox,unit=a.height*.01;
 const lockTurn=carriers(hair,(x,y)=>T.MathUtils.clamp((a.eye-.05*unit-y)/(a.eye-box.min.y),0,1)**2);
 const clothTurn=top?carriers(top,(x,y,z)=>Number(z>.06*unit&&Math.abs(x)<.13*unit&&Math.abs(y/unit-.736)<.07)):lockTurn;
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
  for(const [i,b] of bonePath.entries()){
   position.add(offset.copy(b.position).applyQuaternion(rotation));
   rotation.multiply(b.quaternion);
   turned[i].copy(rotation).multiply(still[i]);
   if(b.name==='Spine2')chest.set(0,-.04,.13).applyQuaternion(rotation).add(position);
  }
  tail.set(0,.074,-.115).applyQuaternion(rotation).add(position);
  // Explore heading is an actual body turn, unlike the inspector's orbit.
  const turnSpeed=reset?0:-.11*Math.sin(heading-turn)/dt;
  // Hair with joints of its own only has to know that the whole person turns.
  if(!reset)a.strings?.turn(Math.sin(heading-turn));
  turn=heading;
  // More volume moves further and more slowly. A sports bra shortens the travel, but keeps the momentum.
  const size=(profile?.cupsize||0)/100,held=profile?.support ? 1 : 0;
  const k=T.MathUtils.clamp(.86+.8*size,.12,1.5)*(held?.8:1);
  const c=cloth.advance(chest,reset?0:dt,(31-4.5*size)*(1+.06*held),.42+.06*held);
  const end=hair.geometry.boundingBox.min.y,h=a.height*.01,size0=a.eye-end;
  // Long hair swings slowly and runs on. A bob is quick and short.
  const long=T.MathUtils.clamp(size0/h/.5,.3,1);
  // The style of a character can make its hair stiffer or freer than usual.
  const free=(settings.swing??50)/50,l=locks.advance(tail,reset?0:dt,(17-7*long)*(1.25-.25*free),.36+.12*(1-free),turnSpeed),more=amounts[bounce(settings.bounce)],sways=Number(!a.strings);
  offset.set(c.x*.32*k*more,c.y*.62*k*more,c.z*.16*k*more).applyQuaternion(back(clothTurn));
  cloth.uniform.set(offset.x,offset.y,offset.z,1/h);
  const start=a.eye-(pony?.032*h:Math.min(.094*h,.3*size0));
  range.set(start,1/Math.max(.06,start-end));
  const sway=sways*(pony?.9:.75)*(pony?1:.35+.65*long)*(more>2?1.75:Math.min(1.35,more))*free;
  offset.set(l.x*sway,l.y*.14*more*free,Math.min(.003,l.z*.45*more*free)-.1*Math.abs(l.x)).multiplyScalar(sways).applyQuaternion(back(lockTurn));
  locks.uniform.set(offset.x,offset.y,offset.z,1);
 };
}

// `period`: length in seconds of the clip that is looping, or 0 when it is not playing.
export function secondaryMotion(actor,time,settings,heading=0,period=0){
 actor.costume?.play(time,period,bounce()!=='off'&&settings.move!=='Still'&&settings.move!=='TPose');
 if(!actor.sliders?.includes('cupsize'))return;
 const enabled=bounce()!=='off'&&Number.isFinite(time);
 let update=actors.get(actor);
 if(!update){
  if(!enabled||settings.mode==='Clay'||settings.mode==='Wire')return;
  update=create(actor);
  if(!update)return;
  actors.set(actor,update);
 }
 update(time,{...settings,swing:actor.swing},heading,enabled,period);
}
