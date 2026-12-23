/* Human Studio Community · Original code © 2026 Bui Cong Nguyen · SolluxLabs.com
 * SPDX-License-Identifier: MPL-2.0
 * This Source Code Form is subject to the terms of the Mozilla Public
 * License, v. 2.0. If a copy of the MPL was not distributed with this
 * file, You can obtain one at https://mozilla.org/MPL/2.0/. */
// The skin hangs on extra joints that share a turn between two body parts: a sleeve must not
// wring like a towel when the hand turns. Walk, Run and the other everyday files hold these joints
// already. Any other move gets them here, by the same rule.
import * as T from 'three';
const share={Joint:null,Root:-.9,Twist:-.5,Tip:.85};
export function skinHelpers(actor){
 const list=[],Y=new T.Quaternion(),turn=new T.Quaternion(),twist=new T.Quaternion(),none=new T.Quaternion();
 for(const [name,[bone,rest]] of actor.joints){
  const [,part,kind]=/^(.+?)(Joint|Root|Twist|Tip)$/.exec(name)||[];
  if(!part)continue;
  const fore=part.endsWith('ForeArm')&&kind!=='Joint',source=actor.joints.get(fore?part.replace('ForeArm','Hand'):part);
  if(!source)continue;
  const amount=kind==='Joint'?/Hand$/.test(part)?.9:/^(Left|Right)(Arm|UpLeg)$/.test(part)?.05:.5:fore&&kind==='Twist'?.5:share[kind];
  list.push({bone,rest,source,inverse:source[1].clone().invert(),amount,joint:kind==='Joint'});
 }
 // Only the part of a turn that goes around the bone itself, which is its Y axis.
 const around=q=>{
  Y.set(0,q.y,0,q.w);
  return Y.lengthSq()<1e-10?Y.identity():Y.normalize();
 };
 const part=(q,k)=>{
  if(q.w<0)q.set(-q.x,-q.y,-q.z,-q.w);
  const back=k<0;twist.copy(none).slerp(q,Math.abs(k));
  return back?twist.invert():twist;
 };
 const half=new T.Quaternion();
 return ()=>{
  for(const {bone,rest,source,inverse,amount,joint} of list){
   turn.copy(inverse).multiply(source[0].quaternion);
   around(turn);
   if(joint){
    half.copy(turn).multiply(twist.copy(Y).invert());
    half.copy(part(half,.5));
    bone.quaternion.copy(rest).multiply(half).multiply(part(Y,amount));
   }else bone.quaternion.copy(rest).multiply(part(Y,amount));
  }
 };
}
