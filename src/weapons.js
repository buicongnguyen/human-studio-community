/* Human Studio Community · © 2026 Bui Cong Nguyen · SolluxLabs.com
 * SPDX-License-Identifier: MPL-2.0 */
import * as T from 'three';
import {reach,reachOf} from './arms.js';
// Simple weapons made of basic shapes, in metres. The hand holds them at zero, the blade points up.
const steel=new T.MeshStandardMaterial({name:'Steel',color:0xc9d1d9,metalness:.85,roughness:.28});
const grip=new T.MeshStandardMaterial({name:'Grip',color:0x3a2a22,roughness:.8});
const wood=new T.MeshStandardMaterial({name:'Wood',color:0x7a4f2c,roughness:.65});
// Four sides, thick in the middle, with a point.
function blade(length,width,thick,from){
 const w=width/2,t=thick/2,neck=length*.86,ring=(y,k)=>[[-w*k,y,0],[0,y,t*k],[w*k,y,0],[0,y,-t*k]],tip=[0,from+length,0],low=ring(from,1),high=ring(from+neck,.82),p=[];
 for(let i=0;i<4;i++){const j=(i+1)%4;p.push(low[i],low[j],high[j],low[i],high[j],high[i],high[i],high[j],tip,low[j],low[i],[0,from,0])}
 const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(p.flat(),3));g.computeVertexNormals();return g;
}
const rod=(r,length,y,sides=10)=>new T.CylinderGeometry(r,r,length,sides).translate(0,y,0);
const parts={
 knife:()=>[[blade(.18,.032,.006,.06),steel],[new T.BoxGeometry(.055,.012,.022).translate(0,.056,0),steel],[rod(.013,.115,0),grip]],
 sword:()=>[[blade(.8,.046,.011,.08),steel],[new T.BoxGeometry(.17,.02,.026).translate(0,.072,0),steel],[rod(.0135,.2,-.03),grip],[new T.SphereGeometry(.021,12,8).translate(0,-.14,0),steel]],
 spear:()=>[[blade(.26,.052,.014,1.16),steel],[rod(.018,.05,1.15),steel],[rod(.0135,1.85,.22),wood]]
};
export const weapons=['knife','sword','spear'];
export function create(kind){
 const group=new T.Group();group.name='weapon_'+kind;
 for(const [geometry,material] of parts[kind]()){const m=new T.Mesh(geometry,material);m.name='weapon_'+material.name.toLowerCase();m.frustumCulled=false;group.add(m)}
 return group;
}
const held=new WeakMap(),A=new T.Vector3(),B=new T.Vector3(),C=new T.Vector3(),turn=new T.Quaternion();
// Where a closed hand holds a stick: its middle and its direction, seen from the hand.
function hold(actor,side){
 const fist=actor.fist(side,'grip'),hand=actor.joints.get(side+'Hand')[0],spot=name=>{
  const chain=[];for(let b=actor.joints.get(side+'Hand'+name)[0];b!==hand;b=b.parent)chain.push(b);
  const out=new T.Vector3();for(const b of chain)out.applyQuaternion(fist.get(b)??b.quaternion).add(b.position);
  return out;
 };
 const mean=f=>spot(f+1).add(spot(f+2)).add(spot(f+3)).divideScalar(3);
 // The hollow of the hand: as far from the palm as from the first part of the finger.
 const knuckle=spot('Middle1'),finger=spot('Middle2').sub(knuckle),room=.57*finger.length();
 const palm=knuckle.clone().negate().normalize(),half=palm.angleTo(finger)/2;
 const middle=knuckle.addScaledVector(palm.add(finger.normalize()).normalize(),room/Math.sin(half));
 return {fist,hand,middle,axis:mean('Index').sub(mean('Pinky')).normalize()};
}
// Call after every pose, because the pose opens the fingers again.
export function arm(actor,kind='none'){
 let now=held.get(actor);
 if(now&&(now.kind!==kind)){now.object.removeFromParent();for(const m of now.object.children)m.geometry.dispose();held.delete(actor);now=null}
 if(!parts[kind]||!actor.fist)return;
 if(!now)held.set(actor,now={kind,object:create(kind)});
 // Another body shape has other hands.
 if(now.size!==actor.height||now.joint!==actor.joints.get('RightHand')[0]){
  now.size=actor.height;now.right=hold(actor,'Right');now.left=hold(actor,'Left');now.joint=now.right.hand;
  now.object.position.copy(now.right.middle);now.object.quaternion.setFromUnitVectors(A.set(0,1,0),now.right.axis);now.joint.add(now.object);
 }
 for(const [b,q] of now.right.fist)b.quaternion.copy(q);
 if(kind!=='spear')return;
 // The other hand joins on the shaft when it is near enough.
 actor.model.updateWorldMatrix(true,true);
 const {hand}=now.left,size=actor.model.getWorldScale(C).x;
 now.object.getWorldPosition(A);B.set(0,1,0).applyQuaternion(now.object.getWorldQuaternion(turn));
 const palm=now.left.middle.clone().applyMatrix4(hand.matrixWorld),wrist=new T.Vector3().setFromMatrixPosition(hand.matrixWorld);
 const along=palm.clone().sub(A).dot(B),s=T.MathUtils.clamp(along,-.55*size,.65*size),side=Math.abs(s)<.2*size?(s<0?-.2:.2)*size:s;
 const way=A.addScaledVector(B,side).sub(palm),arm=reachOf(actor,'Left');
 const near=1-T.MathUtils.smoothstep(way.length(),.2*size,.42*size),room=1-T.MathUtils.smoothstep(wrist.clone().add(way).distanceTo(arm.from),arm.length,arm.length*1.15);
 const w=near*room;
 if(w<.001)return;
 reach(actor,'Left',wrist.addScaledVector(way,w));
 for(const [b,q] of now.left.fist)b.quaternion.slerp(q,w);
 actor.settle();
}
