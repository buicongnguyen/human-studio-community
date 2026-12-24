/* Human Studio Community · © 2026 Bui Cong Nguyen · SolluxLabs.com
 * SPDX-License-Identifier: MPL-2.0 */
import * as T from 'three';
// Bends one arm so that the wrist reaches a point of the scene. The hand keeps its direction.
const V=()=>new T.Vector3(),s=V(),e=V(),w=V(),to=V(),pole=V(),dir=V();
const turn=new T.Quaternion(),q=new T.Quaternion(),hold=new T.Quaternion(),up=new T.Quaternion();
const place=(bone,out)=>out.setFromMatrixPosition(bone.matrixWorld);
function swing(bone,from,goal){
 bone.parent.getWorldQuaternion(up);
 turn.setFromUnitVectors(from.normalize(),goal.normalize());
 bone.quaternion.premultiply(q.copy(up).invert().multiply(turn).multiply(up));
 bone.updateWorldMatrix(false,true);
}
export const reachOf=(actor,side)=>{
 const [arm,fore,hand]=['Arm','ForeArm','Hand'].map(n=>place(actor.joints.get(side+n)[0],V()));
 return {from:arm,length:arm.distanceTo(fore)+fore.distanceTo(hand)};
};
/** `bend` says where the elbow goes. Without it the elbow keeps its side. */
export function reach(actor,side,point,bend,limb=['Arm','ForeArm','Hand']){
 const [arm,fore,hand]=limb.map(n=>actor.joints.get(side+n)[0]);
 place(arm,s);place(fore,e);place(hand,w);hand.getWorldQuaternion(hold);
 const a=s.distanceTo(e),b=e.distanceTo(w);
 to.copy(point).sub(s);
 const far=T.MathUtils.clamp(to.length(),Math.abs(a-b)*1.05,(a+b)*.995);to.normalize();
 // The elbow keeps its side: turn the whole arm to the new direction, then bend it more or less.
 dir.copy(w).sub(s).normalize();pole.copy(e).sub(s);pole.addScaledVector(dir,-pole.dot(dir)).applyQuaternion(turn.setFromUnitVectors(dir,to));
 if(bend)pole.copy(bend).addScaledVector(to,-bend.dot(to));
 if(pole.length()<1e-4)pole.set(0,-1,0).addScaledVector(to,to.y);
 pole.normalize();
 const along=(a*a-b*b+far*far)/(2*far),out=Math.sqrt(Math.max(0,a*a-along*along));
 dir.copy(to).multiplyScalar(along).addScaledVector(pole,out);
 swing(arm,e.clone().sub(s),dir);
 place(arm,s);place(fore,e);place(hand,w);
 swing(fore,w.clone().sub(e),dir.copy(to).multiplyScalar(far).add(s).sub(e));
 fore.getWorldQuaternion(up);hand.quaternion.copy(up.invert().multiply(hold));
 hand.updateWorldMatrix(false,true);
}
