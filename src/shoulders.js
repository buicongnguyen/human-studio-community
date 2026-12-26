/* Human Studio Community · © 2026 Bui Cong Nguyen · SolluxLabs.com
 * SPDX-License-Identifier: MPL-2.0 */
// The top of the shoulder. As the characters come, skin and clothes follow the arm far towards the neck: half way along
// the collarbone still by one half. When the arm hangs down, that part tips up and makes a hump, like a puffed sleeve.
// Here the top of the shoulder belongs to the collarbone, and only from the joint outwards to the arm. Skin and clothes
// get the same rule by their place alone, so they stay together. And the collarbone sinks with the arm, as it does in us.
import * as T from 'three';
import {skinHelpers} from './skin-helpers.js';
import {reach} from './arms.js';
import {asMade,asWorn,change,isKnown} from './weights.js';

const DEEP=.006,{smoothstep:ramp,clamp}=T.MathUtils,arm=/^(Left|Right)Arm(Joint|Root|Twist)?$/,SIDES=['Left','Right'],R=Math.PI/180;
/** The part of the arm's share that stays. `out` is how far outside the joint a point lies, `up` how far above it, in metres for someone of 1.7 m. */
export const kept=(out,up)=>1+(ramp(out,-.085,.105)-1)*ramp(up,-.045,.035);
/** How far the collarbone sinks below its rest, for an arm that points `arm` degrees up from level: nothing from the rest pose upwards. */
export const sink=arm=>12*(1-ramp(arm,-88,-50));
/** New joints and weights for one mesh. `places` are its points in the bind pose; `sides` holds for each side the joint of the
 *  arm. `each(i,side,loose)` may answer with another share to move from the arm to the collarbone. */
export function reweigh(places,index,weight,names,sides,size=1,each){
 const bone=index.slice(),share=weight.slice();let changed=0;
 for(let i=0;i<share.length/4;i++){
  let all=0,side;for(let k=4*i;k<4*i+4;k++){const s=share[k]>0&&arm.exec(names[bone[k]])?.[1];if(s){all+=share[k];side=s}}
  if(!all)continue;
  const {at,way,to}=sides[side];let loose=all*(1-kept(way*(places[3*i]-at[0])/size,(places[3*i+1]-at[1])/size));
  if(each)loose=Math.min(all,each(i,side,loose,all));if(loose<1e-4*all)continue;
  changed++;let slot=-1,least=4*i;
  for(let k=4*i;k<4*i+4;k++){if(arm.test(names[bone[k]]))share[k]*=1-loose/all;if(bone[k]===to&&share[k]>0)slot=k;if(share[k]<share[least])least=k}
  // Four joints for each point: the weakest one makes room for the collarbone.
  if(slot<0){slot=least;loose+=share[slot];share[slot]=0;bone[slot]=to}
  share[slot]+=loose;
 }
 return changed?{bone,share}:null;
}
/** What the cloth right above a point of the skin moves to the collarbone, and how far away the cloth is. The skin moves as
 *  much, or it would look through a sleeve. Further away than four centimetres it follows its own place. `cloths` are the
 *  garments: places, loose, faces. */
export function under(cloths,p,own,size=1){
 const near=[];
 for(const c of cloths)for(const i of c.near){const d=(c.places[3*i]-p.x)**2+(c.places[3*i+1]-p.y)**2+(c.places[3*i+2]-p.z)**2;if(near.length<6||d<near[near.length-1].d){near.push({c,i,d});near.sort((a,b)=>a.d-b.d);if(near.length>6)near.pop()}}
 let best=(.04*size)**2,loose=0;
 for(const {c,i} of near)for(const t of c.faces.get(i)||[]){
  const v=[0,1,2].map(k=>c.index[t+k]);v.forEach((n,k)=>corner[k].fromArray(c.places,3*n));flat.set(...corner).closestPointToPoint(p,spot);
  const d=spot.distanceToSquared(p);if(d>=best||!flat.getBarycoord(spot,part))continue;best=d;loose=part.x*c.loose[v[0]]+part.y*c.loose[v[1]]+part.z*c.loose[v[2]];
 }
 const far=Math.sqrt(best)/size;return {loose:own+(loose-own)*(1-ramp(far,.02,.04)),far};
}
/** The part of a garment around the neck: its faces there, and the edges where it ends. Points in one place are one point. */
export function collarOf(places,faces,neck,far){
 const near=[],balls=[],ends=new Map(),key=i=>[0,1,2].map(k=>Math.round(places[3*i+k]*1e5)).join();
 for(let t=0;t<faces.length;t+=3){
  const i=[faces[t],faces[t+1],faces[t+2]];if(i.some(j=>Math.hypot(...neck.map((c,k)=>places[3*j+k]-c))>far))continue;near.push(...i);
  // A ball around each triangle: most of them are too far away from a point of the skin.
  const mid=[0,1,2].map(k=>(places[3*i[0]+k]+places[3*i[1]+k]+places[3*i[2]+k])/3);balls.push(...mid,1e-6+Math.max(...i.map(j=>Math.hypot(...mid.map((m,k)=>places[3*j+k]-m)))));
  i.forEach((a,k)=>{const b=i[(k+1)%3],one=key(a),two=key(b),id=one<two?one+'|'+two:two+'|'+one;ends.set(id,ends.has(id)?null:[a,b])});
 }
 return {places,near,balls,high:near.reduce((h,i)=>Math.max(h,places[3*i+1]),-Infinity),rim:[...ends.values()].filter(Boolean).flatMap(([a,b])=>[0,1,2,3,4,5].map(k=>k<3?places[3*a+k]:places[3*b+k-3]-places[3*a+k-3]))};
}
/** The skin below a collar and right beside its edge goes along with the cloth. With joints of its own it came out over the collar when a
 *  shoulder rose. Head and body meet there, and both get the same by their place alone. `cloths` come from collarOf(), with `bone` and
 *  `share` in the joints of the skin. */
export function cling(places,bone,share,cloths,neck,size=1){
 const p=new T.Vector3(),most=(.035*size)**2;let changed=0;
 for(let i=0;i<places.length/3;i++){
  p.fromArray(places,3*i);const far=Math.hypot(p.x-neck[0],p.y-neck[1],p.z-neck[2])/size;if(far>.2)continue;
  let best=most,on=null,rim=1;const mix=new Map(),add=(b,s)=>{if(s)mix.set(b,(mix.get(b)||0)+s)};
  for(const c of cloths)if(p.y<c.high+.035*size)for(let t=0,q=c.places;t<c.near.length;t+=3){
   const b=c.balls,a=4*t/3,x=b[a]-p.x,y=b[a+1]-p.y,z=b[a+2]-p.z,reach=b[a+3]+Math.sqrt(best);if(x*x+y*y+z*z>reach*reach)continue;
   for(let k=0;k<3;k++)corner[k].fromArray(q,3*c.near[t+k]);flat.set(...corner).closestPointToPoint(p,spot);const d=spot.distanceToSquared(p);if(d<best&&flat.getBarycoord(spot,part)){best=d;on={c,t,w:part.toArray()}}
  }
  if(!on)continue;
  for(let e=0,r=on.c.rim;e<r.length;e+=6){
   const x=p.x-r[e],y=p.y-r[e+1],z=p.z-r[e+2],a=r[e+3],b=r[e+4],c=r[e+5],f=clamp((x*a+y*b+z*c)/(a*a+b*b+c*c||1),0,1);rim=Math.min(rim,(x-f*a)**2+(y-f*b)**2+(z-f*c)**2)
  }
  const k=Math.max(ramp(Math.sqrt(Math.max(0,rim-best))/size,0,.015),1-ramp(Math.sqrt(best)/size,.012,.035))*(1-ramp(far,.15,.2));if(!k)continue;
  for(let n=4*i;n<4*i+4;n++)add(bone[n],(1-k)*share[n]);
  on.w.forEach((w,c)=>{const j=4*on.c.near[on.t+c];for(let n=j;n<j+4;n++)add(on.c.bone[n],k*w*on.c.share[n])});
  const four=[...mix].sort((a,b)=>b[1]-a[1]).slice(0,4),sum=four.reduce((s,[,w])=>s+w,0);for(let n=0;n<4;n++){bone[4*i+n]=four[n]?.[0]??0;share[4*i+n]=(four[n]?.[1]??0)/sum}changed++;
 }
 return changed;
}
const corner=[0,1,2].map(()=>new T.Vector3()),flat=new T.Triangle(),spot=new T.Vector3(),part=new T.Vector3();

export function shoulders(actor){
 const {model}=actor,body=model.getObjectByName('mesh_body');if(!body)return;
 const {bones,boneInverses}=body.skeleton,names=bones.map(b=>b.name),at=n=>new T.Matrix4().copy(boneInverses[names.indexOf(n)]).invert().elements.slice(12,15);
 let size,sides;const done=new WeakSet(),v=new T.Vector3(),p3=new T.Vector3(),cloths={Left:[],Right:[]},collars=[],sunk=[],skin=/^mesh_(body|under-)/,last=o=>skin.test(o.name)||o.name==='mesh_head';
 const along=(s,p)=>{const [a,b]=[sides[s].at,sides[s].elbow],L=Math.hypot(b[0]-a[0],b[1]-a[1],b[2]-a[2]);return ((p.x-a[0])*(b[0]-a[0])+(p.y-a[1])*(b[1]-a[1])+(p.z-a[2])*(b[2]-a[2]))/L};
 // The tailor and the body sliders measure the clothes as they came.
 const open=()=>{asMade(model);dip(false)};
 const dip=on=>{
  const {position:p,normal:n}=body.geometry.attributes;let some=false;
  for(const s of sunk){
   v.fromBufferAttribute(p,s.i);const was=s.now?.equals(v);if(was===on)continue;
   if(on){s.first.copy(v);v.addScaledVector(p3.fromBufferAttribute(n,s.i),-s.deep)}else if(was)v.copy(s.first);else continue;
   p.setXYZ(s.i,v.x,v.y,v.z);s.now=on?v.clone().fromBufferAttribute(p,s.i):null;some=true;
  }
  if(some)p.needsUpdate=true;
 };
 const each=(o,places)=>{
  if(o.name==='mesh_head')return null;
  // Not at the neck: there the skin meets the head, which has no cloth above it.
  if(skin.test(o.name))return (i,s,loose,all)=>{
   const {at,way}=sides[s],w=ramp(way*(places[3*i]-at[0])/size,-.09,-.05);if(!w||!cloths[s].length)return loose;
   const over=under(cloths[s],p3.fromArray(places,3*i),loose,size);
   // Skin that goes on under a sleeve lies a little deeper there, and at the hem where it always was.
   if(o.name==='mesh_body'&&all>.5&&over.far<.03){const deep=DEEP*size*ramp(all,.5,.8)*ramp(Math.max(...cloths[s].map(c=>c.end))-along(s,p3)/size,.004,.03);if(deep>1e-4)sunk.push({i,deep,first:new T.Vector3(),now:null})}
   return loose+(over.loose-loose)*w;
  };
  // The corners of this garment around both arms, with their faces.
  const loose=new Float32Array(places.length/3),{array}=o.geometry.index;
  for(const s of SIDES){
   const {at}=sides[s],near=[],faces=new Map();for(let i=0;i<loose.length;i++)if(Math.hypot(places[3*i]-at[0],places[3*i+1]-at[1],places[3*i+2]-at[2])<.25*size){near.push(i);faces.set(i,[])}
   for(let t=0;t<array.length;t++)faces.get(array[t])?.push(t-t%3);
   if(near.length)cloths[s].push({places,loose,index:array,near,faces,end:near.reduce((m,i)=>Math.max(m,along(s,p3.fromArray(places,3*i))/size),0)});
  }
  return (i,s,more)=>loose[i]=more;
 };
 // Clothes change while someone wears them, and the body under them comes later. Each new mesh is done once.
 const tend=()=>{
  sides=null;
  // The clothes first: the skin under them looks at them.
  for(const o of [...model.children].sort((a,b)=>last(a)-last(b))){
   if(!o.isSkinnedMesh||done.has(o.geometry)||isKnown(o.geometry)||/^mesh_(hair|brows|lashes|teeth|tongue|eyes|cornea|sneakers|glasses)/.test(o.name))continue;
   const g=o.geometry,{position,skinIndex,skinWeight}=g.attributes;done.add(g);if(!position||!skinIndex||!skinWeight)continue;
   const own=o.skeleton.bones.map(b=>b.name),n=position.count,places=new Float32Array(3*n),index=new Uint16Array(4*n),weight=new Float32Array(4*n);
   for(let i=0;i<n;i++){v.fromBufferAttribute(position,i).applyMatrix4(o.bindMatrix).toArray(places,3*i);for(let k=0;k<4;k++){index[4*i+k]=skinIndex.getComponent(i,k);weight[4*i+k]=skinWeight.getComponent(i,k)}}
   // The joints are where the body sliders have them now, like the points.
   if(!sides){size=(at('Head')[1]-Math.min(at('LeftToeBase')[1],at('RightToeBase')[1]))/1.5;sides={};for(const s of SIDES){const j=at(s+'Arm');sides[s]={at:j,elbow:at(s+'ForeArm'),way:Math.sign(j[0])}}}
   for(const s of SIDES)sides[s].to=own.indexOf(s+'Shoulder');if(SIDES.some(s=>sides[s].to<0))continue;
   let next=reweigh(places,index,weight,own,sides,size,each(o,places));const now=next||{bone:index,share:weight},neck=at('Neck');
   if(!last(o)){const to=own.map(n=>names.indexOf(n)),c=collarOf(places,g.index.array,neck,.3*size);if(c.near.length&&!to.includes(-1))collars.push({...c,bone:now.bone.map(b=>to[b]),share:now.share})}
   else if(o===body||o.name==='mesh_head'){if(cling(places,now.bone,now.share,collars,neck,size))next=now}
   if(!next)continue;
   change(g,{skinIndex:new T.BufferAttribute(next.bone,4),skinWeight:new T.BufferAttribute(next.share,4)},true);
  }
 };
 const fit=()=>{asWorn(model);tend();dip(true)};
 const joint=n=>actor.joints.get(n)[0],place=(b,out)=>out.setFromMatrixPosition(b.matrixWorld),helpers=skinHelpers(actor),still={},q=new T.Quaternion(),p=new T.Quaternion(),turn=new T.Quaternion();
 {// Up and the way of each collarbone at rest, seen from the chest.
  const up=new T.Vector3(...at('Neck')).sub(new T.Vector3(...at('Spine2'))).setX(0).normalize(),chest=new T.Matrix4().copy(boneInverses[names.indexOf('Spine2')]);still.up=up.set(0,1,0).transformDirection(chest);
  for(const s of SIDES)still[s]=Math.asin(new T.Vector3(...at(s+'Arm')).sub(new T.Vector3(...at(s+'Shoulder'))).normalize().y);
 }
 const moved=[...['Shoulder','Arm','ForeArm','Hand'].flatMap(n=>SIDES.map(s=>s+n)),...[...actor.joints.keys()].filter(n=>/Arm(Joint|Root|Twist|Tip)$|HandJoint$/.test(n))].map(n=>[joint(n),new T.Quaternion(),new T.Quaternion()]);
 const [up,a,b,c,d,e]=Array.from({length:6},()=>new T.Vector3()),low={Left:0,Right:0};let own=false,start;
 // Turns a collarbone down by an angle. The arm keeps its direction. With `keep` the hand stays where it is.
 const lower=(s,by,keep)=>{
  const root=joint(s+'Shoulder'),arm=joint(s+'Arm');place(root,a);place(arm,b);place(joint(s+'Hand'),d);
  e.crossVectors(up,b.clone().sub(a)).normalize();if(e.lengthSq()<.5)return;
  if(!own){own=true;for(const m of moved)m[1].copy(m[0].quaternion)}
  arm.getWorldQuaternion(q);root.parent.getWorldQuaternion(p);
  root.quaternion.premultiply(p.clone().invert().multiply(turn.setFromAxisAngle(e,by)).multiply(p));root.updateWorldMatrix(false,false);
  arm.quaternion.copy(root.getWorldQuaternion(p).invert().multiply(q));arm.updateWorldMatrix(false,true);
  // The hand of a hanging arm goes down with the shoulder, but not nearer to the hip.
  place(joint(s+'Hand'),e);place(joint(s+'UpLeg'),c).sub(place(joint((s==='Left'?'Right':'Left')+'UpLeg'),b)).addScaledVector(up,-c.dot(up)).normalize();
  if(keep<1){place(arm,b);const from=e.clone().sub(b).normalize();e.addScaledVector(c,Math.max(0,d.clone().sub(e).dot(c)));arm.quaternion.premultiply(arm.parent.getWorldQuaternion(p).invert().multiply(turn.setFromUnitVectors(from,b.negate().add(e).normalize())).multiply(root.getWorldQuaternion(q)));arm.updateWorldMatrix(false,true)}
  if(keep>0)reach(actor,s,place(joint(s+'Hand'),e).lerp(d,keep));
  low[s]+=by;
 };
 /** Lets the collarbones follow the arms of the pose that is shown now. `held`: the hands touch something. */
 const follow=held=>{
  model.updateWorldMatrix(true,true);up.copy(still.up).transformDirection(joint('Spine2').matrixWorld);let some=false;
  for(const s of SIDES){
   place(joint(s+'Shoulder'),a);place(joint(s+'Arm'),b);place(joint(s+'ForeArm'),c);place(joint(s+'Hand'),d);
   const way=b.clone().sub(a).normalize(),high=c.clone().sub(b).normalize(),fore=d.clone().sub(c).normalize(),level=x=>Math.asin(clamp(x.dot(up),-1,1));
   // What the recording has lowered already counts.
   const by=Math.max(0,sink(level(high)/R)*R-Math.max(0,still[s]-level(way)-low[s]))-low[s];if(Math.abs(by)<.004)continue;
   // A bent arm keeps the place of its hand, because it may touch something.
   lower(s,by,held?1:ramp(high.angleTo(fore)/R,40,75));some=true;
  }
  // A hand that sank with its shoulder may be in the hip now.
  if(some){if(!held)actor.clear?.();helpers()}
  if(own)for(const m of moved)m[2].copy(m[0].quaternion);
  if(some)model.updateWorldMatrix(false,true);
 };
 // Many moves write only the joints that have changed. So the next pose starts from what this one was before.
 const undo=()=>{if(own)for(const [b,before,after] of moved)if(b.quaternion.equals(after))b.quaternion.copy(before);own=false;low.Left=low.Right=0};
 fit();
 return {open,fit,undo,pose(){tend();follow(false)},settle(){tend();follow(true)},
  /** Two people looked for each other's hands in this pose, and now their collarbones have moved. Gives the pose from before
   *  back, with the collarbones of now, so that the hands can meet once more. */
  again(){
   const all=Array.from(actor.joints.values(),([b])=>[b,b.quaternion.clone()]),hips=joint('Hips').position.clone(),was={...low};
   return {moved:()=>SIDES.some(s=>Math.abs(low[s]-was[s])>.006),back(){
    const now={...low};for(const [b,q] of all)b.quaternion.copy(q);joint('Hips').position.copy(hips);Object.assign(low,was);
    model.updateWorldMatrix(true,true);up.copy(still.up).transformDirection(joint('Spine2').matrixWorld);
    for(const s of SIDES)if(Math.abs(now[s]-low[s])>1e-4)lower(s,now[s]-low[s],0);
   }};
  }};
}
