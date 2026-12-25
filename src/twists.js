/* Human Studio Community · © 2026 Bui Cong Nguyen · SolluxLabs.com
 * SPDX-License-Identifier: MPL-2.0 */
// Arms that turn. The skin hangs on helper joints that take a share of the turn: 1/10 and 1/2 in the upper arm, 1/2 and
// 17/20 in the forearm (skin-helpers.js). Between two neighbours that are half a turn apart the arm gets thin, like a wrung
// towel. The body model of Google (GNM) shares the turn in even steps. The same helpers in more even steps do as well,
// without another joint or weight: skin, clothes and saved files follow by themselves.
import * as T from 'three';

// A negative share: the helper hangs on the turning bone itself and goes back by that much.
export const SHARES={ArmRoot:.2-1,ArmTwist:.6-1,ForeArmTwist:.35,ForeArmTip:.7};
/** The part of a turn around the bone itself, its Y axis, as an angle from -180 to 180 degrees. */
export const around=q=>{const a=2*Math.atan2(q.y,q.w);return a>Math.PI?a-2*Math.PI:a<-Math.PI?a+2*Math.PI:a};
export function twists(actor,{shares=SHARES}={}){
 const list=[],turn=new T.Quaternion(),Y=new T.Vector3(0,1,0);
 for(const side of ['Left','Right'])for(const [name,share] of Object.entries(shares)){
  const helper=actor.joints.get(side+name),source=actor.joints.get(side+name.replace(/^ForeArm(Twist|Tip)$/,'Hand').replace(/(Root|Twist)$/,''));
  if(helper&&source)list.push({bone:helper[0],rest:helper[1],from:source[0],back:source[1].clone().invert(),share,before:new T.Quaternion(),after:new T.Quaternion(),own:false});
 }
 /** Shares out the turns of the pose that is shown now. */
 const even=()=>{
  for(const h of list){
   if(!h.own||!h.after.equals(h.bone.quaternion))h.before.copy(h.bone.quaternion);
   h.bone.quaternion.copy(h.rest).multiply(turn.setFromAxisAngle(Y,h.share*around(turn.copy(h.back).multiply(h.from.quaternion))));
   h.after.copy(h.bone.quaternion);h.own=true;
  }
 };
 // Many moves write only the joints that have changed. So the next pose starts from what this one was before.
 const undo=()=>{for(const h of list){if(h.own&&h.after.equals(h.bone.quaternion))h.bone.quaternion.copy(h.before);h.own=false}};
 return {undo,pose:even,settle:even};
}
