/* Human Studio Community · © 2026 Bui Cong Nguyen · SolluxLabs.com
 * SPDX-License-Identifier: MPL-2.0 */
import * as T from 'three';
import {reach} from './arms.js';
// Two people recorded together. Our characters have other arms than the recorded people, so
// their hands would miss each other. Both reach out until they meet as in the recording.
const turn=new T.Quaternion(),scale=new T.Vector3(),p=new T.Vector3(),q=new T.Vector3();
export function meet(one,two,move,time){
 const list=one.touch(move,time);
 if(!list.length)return;
 for(const c of [one,two])c.model.updateWorldMatrix(true,true);
 one.model.getWorldQuaternion(turn);
 const size=(one.home.y+two.home.y)/2*one.model.getWorldScale(scale).y,pulls=new Map();
 const pull=(actor,name,way,weight)=>{
  if(!name.endsWith('Hand'))return;
  const id=(actor===one?'1':'2')+name,now=pulls.get(id)||{actor,name,way:new T.Vector3(),sum:0};
  now.way.addScaledVector(way,weight);now.sum+=weight;pulls.set(id,now);
 };
 for(const {a,b,way,weight} of list){
  p.setFromMatrixPosition(one.joints.get(a)[0].matrixWorld);q.setFromMatrixPosition(two.joints.get(b)[0].matrixWorld);
  const gap=way.applyQuaternion(turn).multiplyScalar(size).sub(p).add(q),both=a.endsWith('Hand')&&b.endsWith('Hand');
  pull(one,a,gap,(both?.5:1)*weight);
  pull(two,b,gap.negate(),(both?.5:1)*weight);
  // Two hands share the way, so each counts fully in the average.
  if(both)for(const id of ['1'+a,'2'+b])pulls.get(id).sum+=.5*weight;
 }
 for(const {actor,name,way,sum} of pulls.values()){
  way.multiplyScalar(1/Math.max(1,sum)).clampLength(0,.28*size);
  reach(actor,name.slice(0,-4),p.setFromMatrixPosition(actor.joints.get(name)[0].matrixWorld).add(way));
 }
 one.settle();two.settle();
}
