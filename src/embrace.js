/* Human Studio Community · © 2026 Bui Cong Nguyen · SolluxLabs.com
 * SPDX-License-Identifier: MPL-2.0 */
// Two grown-ups who are close to each other: hugs, kisses, holding hands, a slow dance. Nobody recorded these moves.
// tools/moves/couples.mjs makes them on two of our people. Every pair has other sizes, so the places where they touch
// are solved here again, on the bodies and clothes that are on screen: how close they stand, where a hand lies, and
// how far the heads have to come.
import * as T from 'three';
import {reach} from './arms.js';
import {palm,hold,rotate} from './duet.js';
import {bodyWeights} from './weights.js';
const V=(x=0,y=0,z=0)=>new T.Vector3(x,y,z),RAD=Math.PI/180,UP=V(0,1,0),ease=T.MathUtils.smoothstep;
/** Goes up between the first two moments and down between the last two. */
export const during=(t,[a,b,c,d])=>a===b?1:ease(t,a,b)*(1-ease(t,c,d));
const always=[0,0,0,0];
// `on` is a place on the other person: how far around the body, in degrees from the front, and how high from the hips
// (0) to the neck (1). `way` is where the fingers point: to the middle, up, and forward, seen by the owner of the hand.
const both=(who,spec)=>['Left','Right'].map(side=>({who,side,hand:'Hold',...spec}));
// Around the shoulders of the other one, and around the ribs, under those arms. The hands lie on the shoulder
// blades, not on the spine: a forearm has to go around the arm of the other one first.
const wrap=(over,under,when,pat)=>[
 {who:0,side:'Left',hand:'Hold',on:[142,over],way:[1,-.1,.35],elbow:[1,.3,.1],when},
 {who:0,side:'Right',hand:'Hold',on:[142,over-.1],way:[1,-.05,.35],elbow:[1,.3,.1],when,pat},
 {who:1,side:'Left',hand:'Hold',on:[138,under],way:[1,.2,.35],elbow:[1,-.7,0],when},
 {who:1,side:'Right',hand:'Hold',on:[138,under+.1],way:[1,.3,.35],elbow:[1,-.7,0],when}];
const ballroom=when=>[
 {who:0,side:'Right',hand:'Hold',on:[140,.5],way:[1,.12,.2],elbow:[1,-.45,0],when},
 {who:1,side:'Left',hand:'Hold',on:'shoulder',way:[.15,.1,1],elbow:[1,-.35,0],when}];
export const scenes={
 // fit: the moment when they are closest, and the room between their bodies then, in metres.
 Hug:{seconds:6,fit:[2.8,-.004],hands:wrap(.76,.36,[.85,1.75,4.1,4.95],[2.3,3.7]),smile:[.5,1.4,4.6,5.7],rest:[1.2,1.9,3.9,4.6]},
 LongHug:{seconds:8,fit:[2,-.006],hands:wrap(.74,.34,always),smile:always,rest:always},
 CheekKiss:{seconds:5,fit:[2,.05],hands:[{who:0,side:'Left',hand:'Hold',on:'arm',way:[.2,.5,.6],elbow:[.6,-1,0],when:[.6,1.4,2.9,3.7]},{who:0,side:'Right',hand:'Hold',on:'arm',way:[.2,.5,.6],elbow:[.6,-1,0],when:[.6,1.4,2.9,3.7]}],
  kiss:{by:0,on:'cheek',when:[.9,1.75,2.45,3.3]},smile:[1.2,1.9,4,4.8]},
 ForeheadKiss:{seconds:6,fit:[2.6,.07],hands:[...both(0,{on:'shoulder',way:[-.1,.1,1],elbow:[1,-.35,0],when:[.7,1.5,4,4.9]}),...both(1,{on:[72,.2],way:[.3,.15,1],elbow:[.8,-.8,0],when:[.9,1.7,4,4.9]})],
  kiss:{by:0,on:'forehead',when:[1.2,2.2,3.4,4.4]},smile:[1.6,2.6,4.6,5.6],rest:[1.7,2.2,3.5,4.1]},
 Kiss:{seconds:7,fit:[3,.045],hands:[...both(0,{on:[84,.2],way:[.35,.1,1],elbow:[.9,-.7,0],when:[.9,1.8,5,5.9]}),...both(1,{on:'shoulder',way:[.05,.15,1],elbow:[1,-.3,0],when:[.8,1.7,5,5.9]})],
  kiss:{by:2,on:'mouth',when:[1.7,2.7,4.1,5]},smile:[4.4,5,6,6.8],rest:[2.2,2.6,4.2,4.7]},
 HoldHands:{seconds:6,hold:[['Left','Right','clasp',always],['Right','Left','clasp',always]],smile:always},
 SlowDance:{seconds:8,fit:[0,.05],hands:ballroom(always),hold:[['Left','Right','clasp',always]],smile:always},
 Twirl:{seconds:6,hold:[['Left','Right','turn',always]],smile:always},
 FistBump:{seconds:4,hold:[['Right','Right','fist',[.9,1.35,1.9,2.4]]],fists:[.5,.9,2.4,3],smile:[1,1.5,3,3.8]},
 PhotoTogether:{seconds:6,beside:true,fit:[2.6,.02],hands:[{who:0,side:'Left',hand:'Hold',on:'far',way:[-.2,0,1],elbow:[.4,-.5,-1],when:[.5,1.5,4.6,5.6]}],
  show:[[0,'Right','Peace'],[1,'Left','Peace']],smile:[.8,1.6,5,5.8]},
 HeartTogether:{seconds:5,heart:[.8,1.6,3.6,4.5],smile:[.8,1.6,4,4.9]},
 Bow:{seconds:4}
};
export const isEmbrace=id=>Object.hasOwn(scenes,id);
/** Who takes which part: the taller one is first. Other moves for two keep the order that they have. */
export const roles=(pair,id,height)=>isEmbrace(String(id).replace('~2',''))&&height(pair[1])>height(pair[0])?[pair[1],pair[0]]:pair;
const bone=(a,n)=>a.joints.get(n)[0],at=(a,n)=>V().setFromMatrixPosition(bone(a,n).matrixWorld),life=a=>a.model.getWorldScale(V()).y;
const inner=new T.Quaternion(),swing=new T.Quaternion();
/** Turns one joint in the scene. */
export function twist(a,name,q){const b=bone(a,name);b.parent.getWorldQuaternion(inner);b.quaternion.premultiply(swing.copy(inner).invert().multiply(q).multiply(inner));b.updateWorldMatrix(false,true)}
/** The way a person looks over the floor, and what is on the left. */
export function axes(a){
 const left=at(a,'LeftUpLeg').sub(at(a,'RightUpLeg')).setY(0).normalize();
 return {left,front:left.clone().cross(UP).normalize()};
}
// Places on the surface of a person: the clothes, the skin, and on the back also long hair. A place is a point inside a
// triangle, found once with a ray while the person stands at rest. After that it moves with the three corners.
const TORSO=/^(Hips|Spine|Spine1|Spine2|Neck|LeftShoulder|RightShoulder)$/,NOT=/head|eyes|cornea|teeth|tongue|brows|lashes|under-|fringe|glasses|sneakers|weapon|ribbon/;
const maps=new WeakMap(),FINE=.03;
function surface(a){
 let map=maps.get(a);if(map?.stamp===a.stamp)return map;
 map={stamp:a.stamp,all:[],torso:[],hair:[],room:[],spots:new Map(),places:new Map(),bind:n=>map.places.get(n)};maps.set(a,map);
 const body=a.model.getObjectByName('mesh_body')??a.model.children.find(o=>o.isSkinnedMesh);
 body.skeleton.bones.forEach((b,i)=>map.places.set(b.name,V().setFromMatrixPosition(body.skeleton.boneInverses[i].clone().invert())));
 const top=map.places.get('Neck').y;
 a.model.traverse(mesh=>{
  if(!mesh.isSkinnedMesh||!mesh.visible||NOT.test(mesh.name))return;
  mesh=mesh.plain??mesh;const {position:p}=mesh.geometry.attributes,{skinIndex,skinWeight}=bodyWeights(mesh.geometry),ix=mesh.geometry.index,hair=/hair/.test(mesh.name),names=mesh.skeleton.bones.map(b=>TORSO.test(b.name));
  const count=ix?ix.count:p.count,mine=new Uint8Array(p.count),seen=new Set(),corner=n=>V().fromBufferAttribute(p,n);
  for(let i=0;i<p.count;i++){let w=0;for(let k=0;k<4;k++)if(names[skinIndex.getComponent(i,k)])w+=skinWeight.getComponent(i,k);mine[i]=hair?p.getY(i)<top&&p.getZ(i)<0:w>.5}
  for(let t=0;t<count;t+=3){
   const at=[0,1,2].map(k=>ix?ix.getX(t+k):t+k);const c=at.map(corner),own=at.filter(n=>mine[n]).length>=(hair?3:2);
   if(!hair)map.all.push({mesh,at,c});if(!own)continue;
   (hair?map.hair:map.torso).push({mesh,at,c});
   if(hair)continue;
   // Points for the room between two bodies. A large triangle needs some in the middle, too.
   const parts=Math.min(5,Math.ceil(Math.max(c[0].distanceTo(c[1]),c[1].distanceTo(c[2]),c[2].distanceTo(c[0]))/FINE));
   for(let x=0;x<=parts;x++)for(let y=0;x+y<=parts;y++){
    const w=[x/parts,y/parts,(parts-x-y)/parts],one=w.indexOf(1);
    if(one>=0){const key=at[one];if(seen.has(key))continue;seen.add(key)}
    map.room.push({mesh,at,w});
   }
  }
 });
 const head=a.model.getObjectByName('mesh_head'),p=head.geometry.attributes.position,lip=head.geometry.morphAttributes.position[head.morphTargetDictionary.mouthPucker];
 // The lips are what a pucker moves. Their middle, at the very front, is where a kiss begins.
 let most=0;for(let i=0;i<p.count;i++)most=Math.max(most,V().fromBufferAttribute(lip,i).length());
 let y=0,n=0;for(let i=0;i<p.count;i++)if(V().fromBufferAttribute(lip,i).length()>.55*most&&Math.abs(p.getX(i))<.012){y+=p.getY(i);n++}
 y/=n;const eye=map.places.get('LeftEye').y,ix=head.geometry.index,skin=[],corner=k=>V().fromBufferAttribute(p,k);
 for(let t=0;t<ix.count;t+=3){const at=[ix.getX(t),ix.getX(t+1),ix.getX(t+2)],c=at.map(corner);if(c[0].z>map.places.get('Head').z)skin.push({mesh:head,at,c})}
 const front=(x,h)=>{
  const place=search(skin,V(x,h,1),V(0,0,-1)),out=V();if(!place)throw Error('No face at '+x+' '+h);
  place.at.forEach((k,n)=>out.addScaledVector(V().fromBufferAttribute(head.geometry.attributes.normal,k),place.w[n]));
  return {...place,out:out.normalize()};
 };
 // Between the lips a ray would go into the mouth, so take the lip that is further out.
 map.spots.set('mouth',[-.009,-.006,-.003,0,.003,.006,.009].map(v=>front(0,y+v)).reduce((a,b)=>b.rest.z>a.rest.z?b:a));map.spots.set('forehead',front(0,eye+.046));
 map.spots.set('cheekLeft',front(.043,y+.026));map.spots.set('cheekRight',front(-.043,y+.026));
 return map;
}
const ray=new T.Ray(),hit=new T.Vector3(),bary=new T.Vector3();
// The first surface that a ray from outside meets. Only the outer side counts: through an opening in the clothes the
// ray would otherwise land on the inside of the far wall. If it finds nothing, it tries again close by.
const NEAR=[[0,0],[.012,0],[-.012,0],[0,.012],[0,-.012],[.025,0],[-.025,0],[0,.025],[0,-.025],[.04,.02],[-.04,.02],[.04,-.02],[-.04,-.02]];
function search(list,from,way){
 const x=Math.abs(way.y)>.7?V(1,0,0):V(0,1,0).cross(way).normalize(),y=way.clone().cross(x);
 for(const [u,v] of NEAR){const best=cast(list,from.clone().addScaledVector(x,u).addScaledVector(y,v),way);if(best)return best}
 return null;
}
function cast(list,from,way){
 ray.set(from,way);let best=null,far=Infinity;
 for(const t of list){
  if(!ray.intersectTriangle(...t.c,true,hit))continue;
  const d=hit.distanceTo(from);if(d>=far)continue;
  far=d;T.Triangle.getBarycoord(hit,...t.c,bary);best={mesh:t.mesh,at:t.at,w:bary.toArray(),rest:hit.clone()};
 }
 return best;
}
const solid=(map,on)=>Array.isArray(on)&&Math.abs(on[0])>110?map.torso.concat(map.hair):map.torso;
function look(a,on){
 const map=surface(a),key=String(on);
 if(!map.spots.has(key)){
  const hip=map.bind('Hips').y,neck=map.bind('Neck').y;let place,out;
  if(Array.isArray(on)){
   const [angle,height]=on,middle=V(0,hip+(neck-hip)*height,T.MathUtils.lerp(map.bind('Spine').z,map.bind('Spine2').z,height));
   out=V(Math.sin(angle*RAD),0,Math.cos(angle*RAD));place=search(solid(map,on),middle.clone().addScaledVector(out,.8),out.clone().negate());
   place??={rest:middle.addScaledVector(out,.12)};
  }else{
   // On the shoulder from the front: the palm in front of the ridge, so that the fingers go over it. From behind: on
   // the outer end of it.
   const s=on.endsWith('Left')?1:-1,far=on.startsWith('far'),arm=map.bind('LeftArm'),goal=V(s*arm.x*(far?.8:.66),arm.y+.03,map.bind('Neck').z+(far?-.03:.035));
   out=(far?V(s*.2,.8,-.4):V(s*.2,.8,.5)).normalize();place=search(map.all,goal.clone().addScaledVector(out,.3),out.clone().negate());place??={rest:goal};
  }
  // Without a surface there, for example under a wide coat, the place hangs on the chest.
  if(!place.mesh){const t=map.torso.reduce((best,t)=>t.c[0].distanceToSquared(place.rest)<best.c[0].distanceToSquared(place.rest)?t:best);place={mesh:t.mesh,at:[t.at[0]],w:[1],rest:t.c[0].clone()}}
  map.spots.set(key,{...place,out});
 }
 return map.spots.get(key);
}
// The surface a hand's length further on, where the fingers come to lie.
function further(a,on,way,length){
 const map=surface(a),key=on+'>'+way.map(v=>v.toFixed(2));
 if(!map.spots.has(key)){
  const from=look(a,on),goal=V(...way);goal.addScaledVector(from.out,-goal.dot(from.out)).normalize().multiplyScalar(length).add(from.rest);
  const place=search(Array.isArray(on)?solid(map,on):map.all,goal.clone().addScaledVector(from.out,.12),from.out.clone().negate());
  map.spots.set(key,place&&place.rest.distanceTo(from.rest)<1.6*length?place:null);
 }
 const place=map.spots.get(key);return place&&where(place,V());
}
const carry=new T.Matrix4(),base=new T.Vector3(),part=new T.Vector3();
// Where a place is in the scene, from the joints as they stand now. The mesh itself learns that only when a picture
// is drawn, and so do the joints of what swings and hangs, see LateBone. So here everything goes with the body alone.
function where({mesh,at,w},out){
 out.set(0,0,0);const {skinIndex,skinWeight}=bodyWeights(mesh.geometry),{bones,boneInverses}=mesh.skeleton;
 at.forEach((i,n)=>{
  if(!w[n])return;
  T.Mesh.prototype.getVertexAttribute.call(mesh,'position',i,base).applyMatrix4(mesh.bindMatrix);
  for(let k=0;k<4;k++){const v=skinWeight.getComponent(i,k),b=skinIndex.getComponent(i,k);if(v)out.addScaledVector(part.copy(base).applyMatrix4(boneInverses[b]).applyMatrix4(bones[b].matrixWorld),v*w[n])}
 });
 return out;
}
/** A place on the skin or the clothes as it is now: the point, and the way out. */
export function spot(a,on){
 const s=look(a,on),{mesh}=s,i=s.at[s.w.indexOf(Math.max(...s.w))],out=V(),{skinIndex,skinWeight}=bodyWeights(mesh.geometry);
 for(let k=0;k<4;k++){const w=skinWeight.getComponent(i,k),b=skinIndex.getComponent(i,k);if(w)out.addScaledVector(part.copy(s.out).transformDirection(carry.multiplyMatrices(mesh.skeleton.bones[b].matrixWorld,mesh.skeleton.boneInverses[b])),w)}
 return {point:where(s,V()),out:out.normalize()};
}
const frame=(x,out)=>{const z=out.clone().addScaledVector(x,-out.dot(x)).normalize();return new T.Quaternion().setFromRotationMatrix(new T.Matrix4().makeBasis(x,z,x.clone().cross(z)))};
function lay(a,b,h,time,beside){
 const weight=during(time,h.when);if(weight<.001)return;
 const s=h.side==='Left'?1:-1,{left,front}=axes(a),chain=['Arm','ForeArm','Hand'].map(n=>bone(a,h.side+n)),easy=chain.map(x=>x.quaternion.clone());
 // They face each other: my left hand is on the other one's right side. Side by side, the hand goes around the back.
 let place,on;
 if(h.on==='arm'){
  const up=at(b,(s>0?'Right':'Left')+'Arm'),low=at(b,(s>0?'Right':'Left')+'ForeArm'),out=left.clone().multiplyScalar(s).addScaledVector(front,-.5).normalize();
  place={point:up.lerp(low,.55).addScaledVector(out,.046*life(b)),out};
 }else if(h.on==='far'||h.on==='shoulder'){
  const other=h.on==='far'?h.side:s>0?'Right':'Left';on=h.on+other;
 }else on=[-s*h.on[0],h.on[1]];
 if(on)place=spot(b,on);
 const inward=left.clone().multiplyScalar(-s),dir=inward.multiplyScalar(h.way[0]).addScaledVector(UP,h.way[1]).addScaledVector(front,h.way[2]);
 if(on){
  const k=beside?-1:1,size=palm(a,h.side+'Hand').size/life(a),end=further(b,on,[k*s*h.way[0],h.way[1],-k*h.way[2]],1.15*size);
  if(end)dir.copy(end).sub(place.point);
  // The palm lies between the two ways out.
  const side=dir.clone().cross(place.out).normalize();place.out=side.cross(dir).normalize();
 }
 dir.addScaledVector(place.out,-dir.dot(place.out)).normalize();
 const bend=left.clone().multiplyScalar(s*h.elbow[0]).addScaledVector(UP,h.elbow[1]).addScaledVector(front,h.elbow[2]).normalize();
 // Small pats on the back.
 let off=.004;if(h.pat){const k=during(time,[h.pat[0],h.pat[0]+.1,h.pat[1]-.1,h.pat[1]]);off+=.035*k*Math.max(0,Math.sin((time-h.pat[0])*Math.PI*2/.62))}
 const goal=place.point.clone().addScaledVector(place.out,off*life(a));
 for(let i=0;i<3;i++){
  const now=palm(a,h.side+'Hand');rotate(a,h.side+'Hand',frame(dir,place.out.clone().negate()).multiply(frame(now.fingers,now.out).invert()),1);
  const p=palm(a,h.side+'Hand');reach(a,h.side,p.wrist.add(goal).sub(p.point),bend);
 }
 if(weight<1){chain.forEach((x,i)=>{const full=x.quaternion.clone();x.quaternion.copy(easy[i]).slerp(full,weight)});chain[0].updateWorldMatrix(false,true)}
}
// Moves the upper body until a point of the head is where it should be. The head keeps its direction. The lower a
// joint is, the more of the way it does, or the neck would stretch out like that of a bird.
const BACK=['Spine','Spine1','Spine2','Neck'],SHARE=[.62,.55,.45,.22];
function bring(a,point,goal){
 const head=bone(a,'Head'),kept=head.getWorldQuaternion(new T.Quaternion()),end=goal.clone().sub(point.clone().sub(at(a,'Head')));
 for(let pass=0;pass<8;pass++)BACK.forEach((n,i)=>{
  const from=at(a,n),q=new T.Quaternion().setFromUnitVectors(at(a,'Head').sub(from).normalize(),end.clone().sub(from).normalize());
  twist(a,n,new T.Quaternion().slerp(q,SHARE[i]));
 });
 head.quaternion.copy(head.parent.getWorldQuaternion(new T.Quaternion()).invert().multiply(kept));head.updateWorldMatrix(false,true);
}
// The head looks along a direction, tipped to one side.
function face(a,way,tip){
 const [b,]=a.joints.get('Head'),q=b.getWorldQuaternion(new T.Quaternion()),front=V(0,0,1).applyQuaternion(q.clone().multiply(a.headRest)),up=V(0,1,0).applyQuaternion(q.clone().multiply(a.headRest));
 const m=(f,u)=>{const z=f.clone().normalize(),x=u.clone().cross(z).normalize();return new T.Quaternion().setFromRotationMatrix(new T.Matrix4().makeBasis(x,z.clone().cross(x),z))};
 const goal=m(way,UP.clone().applyAxisAngle(way.clone().normalize(),tip));
 twist(a,'Head',goal.multiply(m(front,up).invert()));
}
function kiss(two,k,time){
 const weight=during(time,k.when);if(weight<.001)return;
 const kept=two.map(a=>[...BACK,'Head'].map(n=>[bone(a,n),bone(a,n).quaternion.clone()]));
 const [a,b]=k.by===1?[two[1],two[0]]:two,mouth=x=>spot(x,'mouth').point;
 // A tall person bows the head and a small one looks up.
 const line=at(b,'Head').sub(at(a,'Head')),flat=line.clone().setY(0),slope=T.MathUtils.clamp(Math.atan2(line.y,Math.max(flat.length(),.2*life(a))),-.5,.5);
 flat.normalize();
 const toward=(s,part)=>flat.clone().multiplyScalar(s*Math.cos(slope*part)).addScaledVector(UP,s*Math.sin(slope*part)).normalize();
 if(k.on==='mouth'){
  const tip=15*RAD;
  for(let i=0;i<4;i++){
   face(a,toward(1,.9),tip);face(b,toward(-1,.9),tip);
   const p=mouth(a),q=mouth(b),mid=p.clone().add(q).multiplyScalar(.5),gap=.0015*life(a);
   bring(a,p,mid.clone().addScaledVector(toward(1,.9),-gap));bring(b,q,mid.clone().addScaledVector(toward(1,.9),gap));
  }
 }else{
  // The one who gets the kiss holds still: looks down a little, or turns the cheek.
  const cheek=k.on==='cheek',own=axes(b);
  if(cheek)face(b,own.front.clone().addScaledVector(own.left,-.42).addScaledVector(UP,.04),-.1);else{
   // People of about the same size: the one who gets it bows the head, and then a little of the back, so that the other
   // one need not stand on the toes.
   const bow=v=>face(b,own.front.clone().addScaledVector(UP,-v),0),high=()=>(spot(b,'forehead').point.y-mouth(a).y)/life(a);
   bow(.12);const much=high();
   if(much>-.01){bow(.12+T.MathUtils.clamp((much+.01)*7,0,.5));const p=spot(b,'forehead').point,left=high()-.005;if(left>0)bring(b,p,p.clone().addScaledVector(UP,-Math.min(left,.07)*life(a)))}
  }
  const goal=()=>spot(b,cheek?'cheekLeft':'forehead');
  for(let i=0;i<4;i++){
   const g=goal();face(a,g.out.clone().negate().addScaledVector(flat,.35),cheek?-.16:0);
   const m=goal();bring(a,mouth(a),m.point.addScaledVector(m.out,.0015*life(a)));
  }
 }
 kept.forEach((list,i)=>{for(const [x,q] of list){const full=x.quaternion.clone();x.quaternion.copy(q).slerp(full,weight)}bone(two[i],'Spine').updateWorldMatrix(false,true)});
}
// How much room there is between two bodies, along the line from one to the other.
export function room(one,two){
 const way=at(two,'Hips').sub(at(one,'Hips')).setY(0).normalize(),across=UP.clone().cross(way),size=life(one),cells=[new Map(),new Map()],p=V();
 [one,two].forEach((a,k)=>{for(const place of surface(a).room){
  where(place,p);
  const key=Math.round(p.dot(across)/size/.025)+','+Math.round(p.y/size/.025),v=p.dot(way)/size,old=cells[k].get(key);
  if(old==null||(k?v<old:v>old))cells[k].set(key,v);
 }});
 let least=Infinity;for(const [key,v] of cells[0]){const w=cells[1].get(key);if(w!=null)least=Math.min(least,w-v)}
 return least;
}
const near=new WeakMap();
// How far each of them has to move, the same for the whole scene, so that no foot slides.
function distance(one,two,move){
 const {fit}=scenes[move];if(!fit)return 0;
 let known=near.get(one);if(known?.two!==two||known.stamps!==one.stamp+'/'+two.stamp)near.set(one,known={two,stamps:one.stamp+'/'+two.stamp});
 if(known[move]!=null)return known[move];
 const people=[one,two],kept=people.map(a=>[Array.from(a.joints.values(),([b])=>[b,b.quaternion.clone()]),bone(a,'Hips').position.clone()]);
 people.forEach((a,k)=>{a.playMotion(k?move+'~2':move,fit[0],0);a.model.updateWorldMatrix(true,true)});
 const left=room(...people);
 kept.forEach(([list,spot],k)=>{for(const [b,q] of list)b.quaternion.copy(q);bone(people[k],'Hips').position.copy(spot);people[k].model.updateWorldMatrix(true,true)});
 return known[move]=Number.isFinite(left)?T.MathUtils.clamp((left-fit[1])/2,-.25,.25):0;
}
/** The part that needs both of them: called with the people already in their pose. */
export function touch(one,two,move,time){
 const s=scenes[move],t=T.MathUtils.euclideanModulo(time,s.seconds),people=[one,two];
 if(s.kiss)kiss(people,s.kiss,t);
 for(const h of s.hands||[])lay(people[h.who],people[1-h.who],h,t,s.beside);
 for(const [a,b,kind,when] of s.hold||[]){
  const w=during(t,when);if(w<.001)continue;
  if(kind==='fist')knock(one,two,w);else if(kind==='turn')under(one,two);else hold(one,two,a+'Hand',b+'Hand',kind,w);
 }
 if(s.heart)halves(one,two,during(t,s.heart));
}
// One turns under the hand of the other one: a fingertip in the palm, so that both are free to turn.
function under(one,two){
 for(let i=0;i<5;i++){
  const p=palm(one,'LeftHand'),q=tip(two,'Right','Middle'),mid=p.point.clone().add(q).multiplyScalar(.5);
  reach(one,'Left',p.wrist.clone().add(mid).sub(p.point));reach(two,'Right',at(two,'RightHand').add(mid).sub(q));
 }
}
// Fist on fist: the knuckles meet half way.
function knock(one,two,weight){
 const front=a=>{const b=at(a,'RightHandMiddle1'),w=at(a,'RightHand');return b.addScaledVector(b.clone().sub(w).normalize(),.014*life(a))};
 const chains=[one,two].map(a=>['Arm','ForeArm','Hand'].map(n=>[bone(a,'Right'+n),bone(a,'Right'+n).quaternion.clone()]));
 for(let i=0;i<4;i++){
  const p=front(one),q=front(two),mid=p.clone().add(q).multiplyScalar(.5);
  for(const [a,f] of [[one,p],[two,q]]){
   const way=axes(a).front,now=palm(a,'RightHand');
   rotate(a,'RightHand',new T.Quaternion().setFromUnitVectors(now.fingers,way),1);
   reach(a,'Right',at(a,'RightHand').add(mid).sub(front(a)));
  }
 }
 for(const list of chains){for(const [b,q] of list){const full=b.quaternion.clone();b.quaternion.copy(q).slerp(full,weight)}list[0][0].updateWorldMatrix(false,true)}
}
/** The tip of a finger. The rig ends at the last joint. */
export function tip(a,side,f){const [b,rest]=a.joints.get(side+'Hand'+f+3);return b.position.clone().applyQuaternion(rest.clone().invert()).multiplyScalar(.8).applyMatrix4(b.matrixWorld)}
// Each of them makes one half of a heart: the left hand of the first and the right hand of the second one.
function halves(one,two,weight){
 if(weight<.001)return;
 const sides=[[one,'Left',1],[two,'Right',-1]],right=axes(one).left,front=axes(one).front;
 const kept=sides.map(([a,s])=>['Arm','ForeArm','Hand'].map(n=>[bone(a,s+n),bone(a,s+n).quaternion.clone()]));
 const shoulders=sides.map(([a,s])=>at(a,s+'Arm')),mid=shoulders[0].clone().add(shoulders[1]).multiplyScalar(.5).addScaledVector(front,.3*life(one)).addScaledVector(UP,.02*life(one));
 for(const [a,side,s] of sides){
  const out=right.clone().multiplyScalar(s).addScaledVector(UP,-.05),now=palm(a,side+'Hand');
  rotate(a,side+'Hand',frame(UP.clone(),out.normalize()).multiply(frame(now.fingers,now.out).invert()),1);
 }
 for(let i=0;i<6;i++)for(const [a,side,s] of sides){
  const size=palm(a,side+'Hand').size,far=f=>mid.clone().sub(tip(a,side,f)).dot(right)*s+.03*size,high=tip(a,side,'Index').sub(tip(a,side,'Thumb')).y;
  rotate(a,side+'Hand',new T.Quaternion().setFromAxisAngle(front,-s*T.MathUtils.clamp((far('Index')-far('Thumb'))/Math.max(high,.1*size),-.6,.6)),1);
  const centre=tip(a,side,'Index').add(tip(a,side,'Thumb')).multiplyScalar(.5),go=mid.clone().sub(centre);
  go.addScaledVector(right,-go.dot(right)).addScaledVector(right,s*(far('Index')+far('Thumb'))/2);
  reach(a,side,at(a,side+'Hand').add(go),right.clone().multiplyScalar(-s*.3).addScaledVector(UP,-1));
 }
 for(const list of kept){for(const [b,q] of list){const full=b.quaternion.clone();b.quaternion.copy(q).slerp(full,weight)}list[0][0].updateWorldMatrix(false,true)}
}
export function embrace(one,two,move,time){
 const people=[one,two],way=at(two,'Hips').sub(at(one,'Hips')).setY(0),shift=distance(one,two,move);
 way.normalize();
 people.forEach((a,k)=>{const h=bone(a,'Hips');h.parent.updateWorldMatrix(true,false);const go=way.clone().multiplyScalar((k?-1:1)*shift*life(a)).applyMatrix4(h.parent.matrixWorld.clone().invert()).sub(V().applyMatrix4(h.parent.matrixWorld.clone().invert()));h.position.add(go);a.model.updateWorldMatrix(true,true)});
 touch(one,two,move,time);
 one.settle();two.settle();
}
/** What the face does by itself: a smile, closed eyes, a kiss. */
export function mood(move,time,second,values){
 const s=scenes[move.replace('~2','')];if(!s)return {values,pucker:0};
 const t=T.MathUtils.euclideanModulo(time,s.seconds),out=values.slice(),k=s.kiss&&during(t,s.kiss.when),close=k?ease(k,.55,1):0,gives=s.kiss&&(s.kiss.by===2||s.kiss.by===(second?1:0));
 if(s.smile)out[0]=Math.max(out[0],.62*during(t,s.smile));
 if(gives)out[0]*=1-close;
 out[1]=Math.max(out[1],s.rest?during(t,s.rest):0,gives?close:s.kiss?.35*close:0);
 if(gives||s.rest)out[2]*=1-Math.max(close,s.rest?during(t,s.rest):0);
 // The head belongs to the scene.
 out[4]=out[5]=.5;
 return {values:out,pucker:gives?.75*close:0};
}
/** The fingers of one person, also when the other one is not there. */
export function fingersOf(move,second,time){
 const s=scenes[move],t=T.MathUtils.euclideanModulo(time,s.seconds),out=[];
 for(const h of s.hands||[])if(h.who===(second?1:0))out.push([h.side,h.hand,during(t,h.when)]);
 for(const [who,side,hand] of s.show||[])if(who===(second?1:0))out.push([side,hand,during(t,[.7,1.4,4.6,5.3])]);
 if(s.heart)out.push([second?'Right':'Left','HalfHeart',during(t,s.heart)]);
 if(s.fists)out.push(['Right','fist',during(t,s.fists)]);
 return out;
}
