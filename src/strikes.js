/* Human Studio Community · © 2026 Bui Cong Nguyen · SolluxLabs.com
 * SPDX-License-Identifier: MPL-2.0 */
// The air of a strike. A fast fist, foot or blade draws a pale streak. Where the strike ends, a gust goes on in the
// same direction. When it meets the other person, the hair flies back, the eyes close and the cheeks shake.
// Preview only: nothing here is part of an exported file.
import * as T from 'three';
import {blow} from './secondary-motion.js';
const {clamp,smoothstep:ramp}=T.MathUtils;
const LIMBS=[['LeftHandMiddle1',3.1,.035],['RightHandMiddle1',3.1,.035],['LeftToeBase',5,.055],['RightToeBase',5,.055]];
// How long a streak and a gust can be seen, in seconds, and how fast the gust travels in metres per second.
const TAIL=.16,LIFE=.42,SPEED=5,POINTS=24,GUSTS=5,REACH=.85;
let on=null;
try{const kept=globalThis.localStorage?.getItem('strikes');if(kept==='on'||kept==='off')on=kept==='on'}catch{}
export const strikesOn=()=>on??!globalThis.matchMedia?.('(prefers-reduced-motion: reduce)')?.matches;
export function setStrikes(value){on=value;try{localStorage.setItem('strikes',value?'on':'off')}catch{}}

const see={transparent:true,depthWrite:false,side:T.DoubleSide,blending:T.NormalBlending};
const end='\n#include <colorspace_fragment>\n}';
function streak(){
 const g=new T.BufferGeometry(),index=[];
 for(let i=1;i<POINTS;i++){const a=2*i-2;index.push(a,a+1,a+2,a+2,a+1,a+3)}
 g.setIndex(index);g.setAttribute('position',new T.BufferAttribute(new Float32Array(6*POINTS),3).setUsage(T.DynamicDrawUsage));
 g.setAttribute('air',new T.BufferAttribute(new Float32Array(4*POINTS),2).setUsage(T.DynamicDrawUsage));
 const m=new T.Mesh(g,new T.ShaderMaterial({...see,
  vertexShader:'attribute vec2 air;varying vec2 v;void main(){v=air;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.0);}',
  fragmentShader:'varying vec2 v;void main(){float e=1.0-abs(v.x);float a=v.y*(.45*e+.35*pow(e,6.0));if(a<.004)discard;gl_FragColor=vec4(.9,.96,1.0,a);'+end}));
 m.name='air_streak';m.frustumCulled=false;m.visible=false;m.renderOrder=5;return m;
}
// An open funnel along z with curls of air running along it, and a ring at its front.
function gust(){
 const g=new T.CylinderGeometry(1,1,1,40,10,true).rotateX(Math.PI/2).translate(0,0,.5),uniforms={age:{value:0},power:{value:1},seed:{value:0}};
 const funnel=new T.Mesh(g,new T.ShaderMaterial({...see,side:T.FrontSide,uniforms,
  vertexShader:`uniform float age;varying vec2 v;varying float edge;void main(){v=vec2(atan(position.y,position.x),position.z);
   float r=.05+.15*v.y*(.6+.4*age)+.006*sin(2.0*v.x+6.0*v.y-9.0*age);vec4 p=modelViewMatrix*vec4(position.xy*r,position.z*${REACH.toFixed(2)},1.0);
   vec3 n=normalize(normalMatrix*vec3(position.xy,-.2));edge=abs(dot(n,normalize(p.xyz)));gl_Position=projectionMatrix*p;}`,
  fragmentShader:`uniform float age;uniform float power;uniform float seed;varying vec2 v;varying float edge;void main(){
   float swirl=v.x+1.3*v.y+seed;float s=.8*pow(.5+.5*sin(3.0*swirl),4.0)+.5*pow(.5+.5*sin(7.0*swirl+1.7+1.5*v.y),6.0);
   float front=age*1.5;float body=smoothstep(front-.7,front-.2,v.y)*(1.0-smoothstep(front-.22,front+.04,v.y))*smoothstep(.0,.12,v.y)*(1.0-smoothstep(.8,1.0,v.y));
   float a=power*body*(1.0-smoothstep(.45,1.0,age))*(.65*s+.1)*smoothstep(.05,.6,edge);if(a<.004)discard;gl_FragColor=vec4(.92,.97,1.0,a);${end}`}));
 const ring=new T.Mesh(new T.RingGeometry(.55,1,48,1),new T.ShaderMaterial({...see,uniforms,
  vertexShader:'varying float r;void main(){r=length(position.xy);gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.0);}',
  fragmentShader:'uniform float age;uniform float power;varying float r;void main(){float x=(r-.55)/.45;float a=power*.5*pow(sin(3.1416*x),2.0)*pow(1.0-age,1.6);if(a<.004)discard;gl_FragColor=vec4(.94,.98,1.0,a);'+end}));
 const group=new T.Group();group.add(funnel,ring);group.visible=false;
 for(const m of [funnel,ring]){m.frustumCulled=false;m.renderOrder=6}
 return {group,ring,uniforms,t:Infinity};
}
const airs=new WeakMap(),inverse=new T.Matrix4(),p=new T.Vector3(),q=new T.Vector3(),view=new T.Vector3(),wide=new T.Vector3(),turn=new T.Quaternion(),spin=new T.Quaternion(),Z=new T.Vector3(0,0,1);
function create(){
 const group=new T.Group();group.name='air';group.matrixAutoUpdate=false;
 const limbs=LIMBS.map(([bone,least,half])=>({bone,least,half,past:[],peak:0,rest:0,mesh:streak()})),gusts=Array.from({length:GUSTS},gust);
 group.add(...limbs.map(l=>l.mesh),...gusts.map(g=>g.group));
 return {group,limbs,gusts,next:0,time:0,last:NaN,move:'',hit:null,changed:[]};
}
function clear(air){
 for(const l of air.limbs){l.past.length=0;l.peak=0;l.rest=0;l.mesh.visible=false}
 for(const g of air.gusts){g.t=Infinity;g.group.visible=false}
 air.hit=null;
}
// The pose does not write all of these again, so put back what was there.
function restore(air){
 for(const [list,i,was,now] of air.changed)if(list[i]===now)list[i]=was;
 air.changed.length=0;
 if(air.head){const {bone,was,now}=air.head;if(bone.quaternion.equals(now))bone.quaternion.copy(was);air.head=null}
}
const local=(actor,name,out)=>out.setFromMatrixPosition(actor.joints.get(name)[0].matrixWorld).applyMatrix4(inverse);
/** Forget the air of a person who leaves the picture, or the whole Studio with `forGood`. */
export function still(actor,forGood=false){
 const air=airs.get(actor);if(!air)return;restore(air);clear(air);air.last=NaN;air.group.removeFromParent();
 if(forGood){airs.delete(actor);air.group.traverse(o=>{o.geometry?.dispose();o.material?.dispose()})}
}
/** Call for each person after the pose, before the hair moves. `foe` is the other person of a move for two. */
export function strike(actor,{time,move,period=0,foe,scene,camera,size=1}){
 let air=airs.get(actor);if(!air)airs.set(actor,air=create());
 if(air.group.parent!==scene)scene.add(air.group);
 restore(air);
 actor.root.updateWorldMatrix(true,true);air.group.matrix.copy(actor.root.matrixWorld);air.group.matrixWorldNeedsUpdate=true;
 inverse.copy(actor.root.matrixWorld).invert();
 let dt=time-air.last;if(dt<0&&period>0)dt+=period;
 if(move!==air.move||!Number.isFinite(dt)||dt<0||dt>.2){clear(air);dt=0}
 air.last=time;air.move=move;air.time+=dt;
 const now=air.time;view.copy(camera.position).applyMatrix4(inverse);
 const hips=local(actor,'Hips',new T.Vector3()),chest=local(actor,'Spine2',new T.Vector3()),weapon=actor.model.getObjectByName('weapon_sword')??actor.model.getObjectByName('weapon_knife')??actor.model.getObjectByName('weapon_spear');
 for(const l of air.limbs){
  const blade=l.bone.startsWith('Right')&&weapon&&/Hand/.test(l.bone)?weapon:null;
  let edge=null;
  if(blade){
   blade.updateWorldMatrix(true,true);
   const top=Math.max(...blade.children.map(m=>(m.geometry.boundingBox??(m.geometry.computeBoundingBox(),m.geometry.boundingBox)).max.y));
   p.set(0,top,0).applyMatrix4(blade.matrixWorld).applyMatrix4(inverse);edge=new T.Vector3(0,top*.45,0).applyMatrix4(blade.matrixWorld).applyMatrix4(inverse);
  }else local(actor,l.bone,p);
  if(dt||!l.past.length)l.past.push({t:now,at:p.clone(),from:p.clone().sub(hips),edge,v:0,way:new T.Vector3()});
  while(l.past.length>2&&(l.past[1].t<now-TAIL-.05||l.past.length>POINTS))l.past.shift();
  const tip=l.past.at(-1);
  // Speed over the last twentieth of a second, seen from the hips, so that a turn or a jump alone is no strike.
  if(dt){
   let k=l.past.length-2;while(k>0&&tip.t-l.past[k].t<.045)k--;
   const b=l.past[Math.max(0,k)],h=tip.t-b.t;
   if(h>.02){tip.v=tip.from.distanceTo(b.from)/h/size;tip.way.subVectors(tip.at,b.at).normalize()}
   const least=blade?6:l.least,foot=/Toe/.test(l.bone),out=q.subVectors(tip.at,foot?hips:chest).normalize().dot(tip.way);
   // Feet on the floor and arms that only keep the balance are no strikes.
   if(tip.v>least&&tip.v>l.peak&&out>-.15&&(blade||tip.at.y>(foot?hips.y-.48*size:chest.y-.24*size))){l.peak=tip.v;l.when=now;l.way=tip.way.clone()}
   // The strike ends at full reach, or when it slows down.
   if(l.peak&&(now>l.when&&out<.12||tip.v<.4*l.peak||now-l.when>.2)){
    if(now>l.rest){l.rest=now+.3;fire(air,actor,foe,tip.at,l.way,clamp((l.peak/least-1)*.8+.45,.45,1),size,now)}
    l.peak=0;
   }
  }
  draw(l,now,blade?6:l.least,size);
 }
 for(const g of air.gusts){
  const age=(now-g.t)/LIFE;g.group.visible=age>=0&&age<1;
  if(g.group.visible){g.uniforms.age.value=age;const r=.06+.24*(1-(1-age)**3);g.ring.scale.set(r,r,1);g.ring.position.z=.05+.3*age}
 }
}
function draw(l,now,least,size){
 const n=l.past.length,{position,air}=l.mesh.geometry.attributes;let seen=false;
 for(let i=0;i<POINTS;i++){
  const k=Math.min(n-1,i),s=l.past[k];
  const age=1-(now-s.t)/TAIL,a=clamp(age,0,1)*ramp(s.v,least*.62,least*1.35);if(a>.01&&i<n)seen=true;
  if(s.edge){position.setXYZ(2*i,s.at.x,s.at.y,s.at.z);position.setXYZ(2*i+1,s.edge.x,s.edge.y,s.edge.z)}
  else{
   q.subVectors(l.past[Math.min(n-1,k+1)].at,l.past[Math.max(0,k-1)].at);wide.subVectors(view,s.at).cross(q);
   if(wide.lengthSq()<1e-10)wide.set(0,1,0);wide.setLength(l.half*size*(.35+.65*clamp(age,0,1)));
   position.setXYZ(2*i,s.at.x+wide.x,s.at.y+wide.y,s.at.z+wide.z);position.setXYZ(2*i+1,s.at.x-wide.x,s.at.y-wide.y,s.at.z-wide.z);
  }
  air.setXY(2*i,s.edge?.25:1,a);air.setXY(2*i+1,-1,a);
 }
 l.mesh.visible=seen;if(seen){position.needsUpdate=true;air.needsUpdate=true}
}
function fire(air,actor,foe,at,way,power,size,now){
 let long=1;
 if(foe){
  // Both people of a move for two stand in the same space. Recorded fighters stop short of each other, or pass the
  // face from the side. The air goes on to the face when it is near and not behind the strike.
  const head=local(foe,'Head',new T.Vector3());head.y+=.07*size;head.sub(at);
  const far=head.length()/size,to=head.clone().normalize(),facing=to.dot(way);
  if(far<1.1&&(facing>-.25||far<.62)){air.hit={t:now+far/SPEED,power:power*(1-.45*ramp(far,.3,1.05)),way:to.clone().lerp(way,.35).normalize(),blown:false};long=clamp(far*1.25/REACH,.6,1.5);way=far<.15?way:way.clone().lerp(to,.85).normalize()}
 }
 const g=air.gusts[air.next++%GUSTS];g.t=now;g.uniforms.power.value=power;g.uniforms.seed.value=now*7%6.28;
 g.group.position.copy(at);g.group.quaternion.setFromUnitVectors(Z,way);g.group.scale.setScalar(size*(.8+.45*power));g.group.scale.z=size*long;
}
/** What the gust of `actor` does to the other person. Call after both strikes. */
export function react(foe,actor){
 const air=airs.get(actor),own=airs.get(foe),hit=air?.hit;if(!hit||!own)return 0;
 const t=air.time-hit.t;if(t<0)return 0;if(t>.75){air.hit=null;return 0}
 if(!hit.blown){hit.blown=true;blow(foe,hit.way,1.5*hit.power)}
 const r=hit.power*ramp(t,0,.05)*(1-ramp(t,.16,.75)),shake=Math.sin(62*t)*r;
 const add={eyeBlinkLeft:.85*r,eyeBlinkRight:.85*r,eyeSquintLeft:.5*r,eyeSquintRight:.5*r,browDownLeft:.7*r,browDownRight:.7*r,noseSneerLeft:.3*r,noseSneerRight:.3*r,mouthStretchLeft:.3*r,mouthStretchRight:.3*r,
  cheekPuff:.25*r+.25*shake,mouthLeft:.3*Math.max(0,shake),mouthRight:.3*Math.max(0,-shake)};
 foe.model.traverse(o=>{
  if(!o.morphTargetDictionary)return;const list=o.morphTargetInfluences;
  for(const [n,v] of Object.entries(add)){const i=o.morphTargetDictionary[n];if(i==null)continue;const was=list[i];list[i]=Math.min(1,was+v);own.changed.push([list,i,was,list[i]])}
 });
 // The head gives way a little.
 const bone=foe.joints.get('Head')[0],was=bone.quaternion.clone();
 p.copy(hit.way);p.y=0;q.set(p.z,0,-p.x).normalize().transformDirection(foe.root.matrixWorld);
 bone.parent.getWorldQuaternion(turn);q.applyQuaternion(turn.clone().invert());
 bone.quaternion.premultiply(spin.setFromAxisAngle(q,.17*r));bone.updateWorldMatrix(false,true);
 own.head={bone,was,now:bone.quaternion.clone()};
 return r;
}
