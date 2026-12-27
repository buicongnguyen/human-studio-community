/* Human Studio Community · © 2026 Bui Cong Nguyen · SolluxLabs.com
 * SPDX-License-Identifier: MPL-2.0 */
// The people of a story. Children come from tools/kids and always wear their clothes. They have no body
// controls here and are not part of the character editor.
import {level as detailLevel} from '../detail.js';
import * as T from 'three';
import {GLTFLoader} from 'three/addons/loaders/GLTFLoader.js';
import {studioMaterial,hairMaterial,shadeTeeth} from '../studio-light.js';
import {eyeAim} from '../rig.js';
import {dressed} from '../wardrobe.js';
import {unpack} from '../body.js';
import {clearance} from '../clearance.js';
import {readPack,recorded} from '../recorded.js';
import {skinHelpers} from '../skin-helpers.js';
import {secondaryMotion} from '../secondary-motion.js';
import {costumes} from '../costumes.js';
import {tailor} from '../tailor.js';
import {FACE} from '../mouth.js';
import {clamp} from './script.js';
import {children as list} from './list.js';
import {catalog} from '../catalog.js';
import {clearEyes} from '../hair.js';
import {releaseImage} from '../finish.js';

export const children=list.map(([id,label])=>({id,label,girl:id.endsWith('f')}));
export const adults=catalog.map(c=>({id:c.id,label:c.label,man:c.family==='male'}));
let file;
const recording=()=>file??=unpack('story.moves').then(readPack).catch(e=>{file=null;throw e});

const neck=new T.Vector3(),way=new T.Vector3(),euler=new T.Euler(),q=new T.Quaternion(),r=new T.Quaternion(),body=new T.Quaternion(),up=new T.Quaternion();
// Turn head and eyes towards a point of the scene. The head takes the larger part, the eyes the rest.
function look(actor,point,amount,glance=[0,0]){
 const {joints,model}=actor,at=n=>joints.get(n)[0];
 model.updateWorldMatrix(true,true);
  // The direction the face shows to now, without the turn it had in the rest pose.
 const facing=out=>at('Head').getWorldQuaternion(out).multiply(actor.level);
 way.copy(point).sub(actor.eyes());facing(body).invert();way.applyQuaternion(body);
 const yaw=clamp(Math.atan2(way.x,way.z),-.95,.95)*amount*.8,pitch=clamp(-Math.atan2(way.y,Math.hypot(way.x,way.z)),-.5,.62)*amount*.75;
 for(const [name,part] of [['Neck',.4],['Head',.6]]){
  const bone=at(name);facing(body);
  // A turn seen from the face, written in the frame of the parent.
  r.setFromEuler(euler.set(pitch*part,yaw*part,0,'YXZ')).premultiply(body).multiply(body.invert());
  bone.parent.getWorldQuaternion(up);
  bone.quaternion.premultiply(q.copy(up).invert().multiply(r).multiply(up));
  bone.updateWorldMatrix(false,true);
 }
 facing(body).invert();
 for(const side of ['LeftEye','RightEye']){
  const [eye,rest]=joints.get(side);
  way.copy(point).sub(neck.setFromMatrixPosition(eye.matrixWorld)).applyQuaternion(body);
  way.x+=way.z*glance[0];way.y+=way.z*glance[1];
  q.setFromEuler(eyeAim(way,euler));
  eye.parent.getWorldQuaternion(up).premultiply(body).normalize();
  eye.quaternion.copy(up).invert().multiply(q).multiply(up).multiply(rest);
 }
}
const level=actor=>{actor.model.updateWorldMatrix(true,true);return actor.joints.get('Head')[0].getWorldQuaternion(new T.Quaternion()).invert().multiply(actor.model.getWorldQuaternion(new T.Quaternion()))};
function finish(actor){
 const {model,joints}=actor;
 model.traverse(o=>{if(o.isMesh){o.castShadow=!/lashes|brows|cornea|teeth|tongue|eyes/.test(o.name);o.receiveShadow=true;o.frustumCulled=false}});
 const eyes=new T.Vector3(),other=new T.Vector3();
 actor.eyes=()=>eyes.setFromMatrixPosition(joints.get('LeftEye')[0].matrixWorld).add(other.setFromMatrixPosition(joints.get('RightEye')[0].matrixWorld)).multiplyScalar(.5);
 return actor;
}

export async function child(id,costume=''){
 // The dungarees are one piece. Under a costume this girl wears a sweater and jeans.
 const model=(await new GLTFLoader().loadAsync('kids/'+id+(costume&&id==='k04f'?'-costume':'')+'.glb')).scene;
 const bones=model.getObjectByName('mesh_body').skeleton.bones,joints=new Map(bones.map(b=>[b.name,[b,b.quaternion.clone()]]));
 const faces=[],root=new T.Group();root.add(model);
 // The pictures of the file. The graphics let go of them with the textures, and the page only when they are closed.
 const pictures=new Set();model.traverse(o=>{if(o.isMesh)for(const v of [o.material].flat().flatMap(m=>Object.values(m)))if(v?.isTexture)pictures.add(v)});
 model.traverse(o=>{
  if(!o.isMesh)return;
  studioMaterial(o.material);
  if(o.name==='mesh_cornea')o.material.color.set(0);
  shadeTeeth(o);
  if(o.name.startsWith('mesh_hair-'))hairMaterial(o.material);
  if(o.morphTargetDictionary)faces.push(FACE.filter(n=>o.morphTargetDictionary[n]!=null).map(n=>[n,o.morphTargetInfluences,o.morphTargetDictionary[n]]));
 });
 // A fringe that is made for grown-ups hangs lower on a small face.
 {const hair=find(/^mesh_hair-/),e=find(/^mesh_eyes$/)?.geometry;
  if(hair&&e){e.computeBoundingBox();const at=e.boundingBox.getCenter(new T.Vector3()).setZ(e.boundingBox.max.z),a=hair.geometry.attributes.position;clearEyes(a.array,at,(e.boundingBox.max.x-e.boundingBox.min.x)/.088);a.needsUpdate=true}}
 let worn;
 if(costume){
  worn=tailor({model},costumes[costume],{top:find(/^mesh_(tee|sweater)-/),bottom:find(/^mesh_jeans-/),shoes:find(/^mesh_(sneakers|shoes)-/),head:find(/^mesh_head$/),body:find(/^mesh_body$/),hair:find(/^mesh_hair-/)},{small:true});
  for(const m of worn.meshes)find(/^mesh_head$/).parent.add(m);
 }
 function find(re){let out;model.traverse(o=>{if(!out&&o.isMesh&&re.test(o.name))out=o});return out}
 const actor={root,model,joints,home:joints.get('Hips')[0].position.clone()};
 actor.level=level(actor);
 const move=mover(actor,await recording()),clear=clearance(actor);
 actor.pose=({list,face,point,glance,amount=1})=>{
  move(list);clear?.apply();
  if(point)look(actor,point,amount,glance);
  for(const f of faces)for(const [n,a,i] of f)a[i]=face[n]??0;
 };
 actor.hair=(time,running)=>worn?.play(time,running?1e6:0,running);
 actor.dispose=()=>{worn?.dispose();release(model);for(const t of pictures){t.dispose();releaseImage(t.image)}};
 return finish(actor);
}
function release(model){
 const seen=new Set();
 model.traverse(o=>{if(!o.isMesh)return;seen.add(o.geometry);seen.add(o.material);if(o.skeleton)seen.add(o.skeleton);for(const v of Object.values(o.material))if(v?.isTexture)seen.add(v)});
 for(const v of seen)v.dispose();
}
// `list` holds [move, weight, time]: talking fades in over listening. The recordings fit themselves to each body.
function mover(actor,pack){
 const perform=recorded(actor,pack),hips=actor.joints.get('Hips')[0],bones=[...actor.joints.values()].filter(([b])=>!b.name.endsWith('Eye')).map(([b])=>[b,new T.Quaternion()]),from=new T.Vector3(),to=new T.Quaternion(),stand=upright(actor);
 // A recorded speaker looked at someone beside the camera. Turn every move to the front.
 const facing=new Map(),chest=actor.joints.get('Spine2')[0],a=new T.Quaternion(),b2=new T.Quaternion(),ahead=new T.Vector3(),Y=new T.Vector3(0,1,0);
 actor.model.updateWorldMatrix(true,true);
 const rest=chest.getWorldQuaternion(new T.Quaternion()).invert().multiply(actor.model.getWorldQuaternion(new T.Quaternion()));
 for(const [name,clip] of Object.entries(pack.clips)){
  const sum=new T.Vector2();
  for(let i=0;i<12;i++){perform(name,clip.seconds*i/12);chest.updateWorldMatrix(true,false);ahead.set(0,0,1).applyQuaternion(chest.getWorldQuaternion(a).multiply(rest));actor.model.getWorldQuaternion(b2).invert();ahead.applyQuaternion(b2);sum.x+=ahead.x;sum.y+=ahead.z}
  facing.set(name,Math.atan2(sum.x,sum.y));
 }
 const turn=name=>{
  // Around the vertical axis of the model, through the place where the person stands.
  hips.parent.getWorldQuaternion(a);actor.model.getWorldQuaternion(b2).invert().multiply(a);
  const spin=new T.Quaternion().setFromAxisAngle(ahead.copy(Y).applyQuaternion(a.copy(b2).invert()),-facing.get(name));
  hips.quaternion.premultiply(spin);hips.position.sub(actor.home).applyQuaternion(spin).add(actor.home);
 };
 return list=>{
  let sum=0;
  for(const [name,weight,time] of list){
   if(weight<=0)continue;
   for(const [b,kept] of bones)kept.copy(b.quaternion);from.copy(hips.position);
   perform(name,time);turn(name);sum+=weight;
   if(sum===weight)continue;
   for(const [b,kept] of bones)b.quaternion.copy(kept.slerp(to.copy(b.quaternion),weight/sum));
   hips.position.copy(from.lerp(hips.position,weight/sum));
  }
  stand();
 };
}
// The recorded people stood with loose knees and a round back. Go half the way to the upright rest pose.
function upright(actor){
 const {joints,model}=actor,parts=['Hips','Spine','Spine1','Spine2',...['Left','Right'].flatMap(s=>['UpLeg','Leg','Foot'].map(n=>s+n))].map(n=>joints.get(n)),hips=joints.get('Hips')[0];
 const feet=['LeftFoot','LeftToeBase','RightFoot','RightToeBase'].map(n=>joints.get(n)[0]),p=new T.Vector3(),heights=()=>feet.map(b=>model.worldToLocal(p.setFromMatrixPosition(b.matrixWorld)).y);
 const helpers=skinHelpers(actor);model.updateWorldMatrix(true,true);const still=heights();
 return ()=>{
  for(const [b,rest] of parts)b.quaternion.slerp(rest,.5);
  helpers();model.updateWorldMatrix(true,true);
  // The lower foot stands on the floor. Positions of the hips are in the frame of the model.
  hips.position.y-=Math.min(...heights().map((y,i)=>y-still[i]));
 };
}

/** A grown-up is a character of the Studio, shown in metres. */
export async function adult(id,costume='',how){
 const lite=matchMedia('(max-width:900px), (pointer:coarse)').matches,c=await dressed(id+(lite?'-lite':'')+'.glb',{face:{brows:45,open:18},...costume&&{outfit:costume,coat:true}},how),root=new T.Group();
 // The Studio draws people 2.4 times as large, and their floor lies lower.
 c.root.position.y=.86*2.4-.25;root.add(c.root);root.scale.setScalar(1/2.4);
 const actor={root:new T.Group(),model:c.model,joints:c.joints,studio:c};actor.root.add(root);
 const settings={mode:'Studio',rig:false,shape:[0,0,0,0,0],gaze:0,profile:{}};
 const pose=(move,time,face)=>{
  c.pose([0,0,0,0,.5,.5,.3],time,{...settings,move,face,told:true});
 };
 pose('Still',0,{});actor.level=level(actor);
 actor.home=c.home;const move=mover(actor,await recording()),clear=clearance(actor);
 actor.pose=({list,time,face,point,glance,amount=1})=>{
  const start=()=>pose('Still',time,face),act=()=>{move(list);clear?.apply()},n=c.natural;if(n)n.around(act,time,start);else{start();act()}
  if(point){look(actor,point,amount,n?.part('face')?.glance(time)??glance);n?.follow()}
 };
 // The foot inside the shoe needs a file, which a phone does not load for a film. The face it does, and who asks for detail gets everything.
 actor.complete=async()=>!!await c.natural?.complete(lite&&detailLevel()!=='fine'?['face']:null);
 actor.dispose=()=>c.dispose();
 actor.hair=(time,running)=>{secondaryMotion(c,time,{...settings,move:'Talk',bounce:'natural'},0,running?1e6:0)};
 return finish(actor);
}
