/* Human Studio Community · © 2026 Bui Cong Nguyen · SolluxLabs.com
 * SPDX-License-Identifier: MPL-2.0 */
import * as T from 'three';

// The everyday moves were recorded on one slim body. Wider hips, shorts and a
// loose hem reach into the hands. Measure what this figure wears around the
// pelvis and both thighs, then swing the whole arm out until the hand is clear.
const ROWS=14,SIDES=24,GAP=.004;
// Joints of the hand, with the flesh around each of them in metres.
const HAND=[['Hand',.024],['HandThumb2',.013],['HandThumb3',.012],['HandIndex1',.016],['HandIndex2',.011],['HandIndex3',.011],['HandMiddle1',.016],['HandMiddle2',.011],['HandMiddle3',.011],['HandRing1',.015],['HandRing2',.011],['HandRing3',.011],['HandPinky1',.014],['HandPinky2',.010],['HandPinky3',.010]];
// Start to move this far ahead of contact, or a swinging hand would jerk.
const TIP=.02,EASE=.022;

export function clearance(actor){
 const {model,joints}=actor,at=name=>joints.get(name)?.[0];
 const v=new T.Vector3(),w=new T.Vector3(),push=new T.Vector3(),from=new T.Vector3(),to=new T.Vector3();
 const q=new T.Quaternion(),up=new T.Quaternion(),m=new T.Matrix4();
 const zones=[
  {bone:at('Hips'),own:/^(Hips|Spine)$/},
  {bone:at('LeftUpLeg'),end:at('LeftLeg'),own:/^LeftUpLeg(Joint|Root|Twist)?$/},
  {bone:at('RightUpLeg'),end:at('RightLeg'),own:/^RightUpLeg(Joint|Root|Twist)?$/}
 ];
 const arms=['Left','Right'].map(side=>({arm:at(side+'Arm'),
  points:HAND.flatMap(([name,r])=>{const b=at(side+name);return b?[[b,r,/3$/.test(name)]]:[]})}));
 if(zones.some(z=>!z.bone)||arms.some(a=>!a.arm||a.points.length<4))return null;
 for(const z of zones)Object.assign(z,{axis:new T.Vector3(),e:new T.Vector3(),f:new T.Vector3(),inverse:new T.Matrix4(),reach:new Float32Array(ROWS*SIDES)});
 function measure(){
  const base=model.getObjectByName('mesh_body')??model.children.find(o=>o.isSkinnedMesh);
  for(const z of zones){
   const length=z.end?z.end.position.length():.36;
   if(z.end)z.axis.copy(z.end.position).normalize();
   // Up in the bind pose, whatever pose the figure is in now.
   else z.axis.set(0,1,0).transformDirection(m.multiplyMatrices(base.skeleton.boneInverses[base.skeleton.bones.indexOf(z.bone)],base.bindMatrix));
   z.low=z.end?-.06:-.15;z.high=z.low+length+(z.end?.06:0);
   z.e.set(Math.abs(z.axis.x)<.7?1:0,0,Math.abs(z.axis.x)<.7?0:1).addScaledVector(z.axis,-z.axis.getComponent(Math.abs(z.axis.x)<.7?0:2)).normalize();
   z.f.crossVectors(z.axis,z.e);z.reach.fill(0);
  }
  for(const mesh of model.children){
   if(!mesh.isSkinnedMesh||!mesh.visible||/^mesh_(hair|head|eyes|brows|lashes|teeth|tongue|sneakers)/.test(mesh.name))continue;
   const {position,skinIndex,skinWeight}=mesh.geometry.attributes,{bones,boneInverses}=mesh.skeleton;
   if(!skinIndex||!skinWeight)continue;
   const owner=bones.map(b=>zones.findIndex(z=>z.own.test(b.name)));
   const place=zones.map(z=>m.clone().multiplyMatrices(boneInverses[bones.indexOf(z.bone)],mesh.bindMatrix));
   const share=[0,0,0];
   for(let i=0;i<position.count;i++){
    share.fill(0);
    for(let k=0;k<4;k++){const o=owner[skinIndex.getComponent(i,k)];if(o>=0)share[o]+=skinWeight.getComponent(i,k)}
    const best=share.indexOf(Math.max(...share));
    if(share[best]<.45)continue;
    const z=zones[best];
    v.fromBufferAttribute(position,i).applyMatrix4(place[best]);
    const s=(v.dot(z.axis)-z.low)/(z.high-z.low)*ROWS-.5;
    const x=v.dot(z.e),y=v.dot(z.f),r=Math.hypot(x,y),turn=(Math.atan2(y,x)/Math.PI+1)*SIDES/2;
    for(const row of [Math.floor(s),Math.ceil(s)])if(row>=0&&row<ROWS)
     for(const col of [Math.floor(turn),Math.ceil(turn)]){const k=row*SIDES+col%SIDES;z.reach[k]=Math.max(z.reach[k],r)}
   }
  }
  // Round off the steps between cells. They would show as a jolt in a passing hand.
  for(const {reach} of zones)for(let pass=0;pass<2;pass++){
   const old=reach.slice(),at=(row,col)=>old[T.MathUtils.clamp(row,0,ROWS-1)*SIDES+(col+SIDES)%SIDES];
   for(let row=0;row<ROWS;row++)for(let col=0;col<SIDES;col++){
    const near=(at(row-1,col)+at(row+1,col)+at(row,col-1)+at(row,col+1))/4;
    reach[row*SIDES+col]=(at(row,col)+near)/2;
   }
  }
 }
 // How far a point is inside a zone, and the way out in world space.
 function inside(z,point,radius,ease,out){
  v.copy(point).applyMatrix4(z.inverse);
  const along=v.dot(z.axis),end=Math.min(along-z.low,z.high-along);
  if(end<=0)return 0;
  const x=v.dot(z.e),y=v.dot(z.f),r=Math.hypot(x,y);
  const s=T.MathUtils.clamp((along-z.low)/(z.high-z.low)*ROWS-.5,0,ROWS-1.001),t=(Math.atan2(y,x)/Math.PI+1)*SIDES/2;
  const row=Math.floor(s),a=s-row,col=Math.floor(t)%SIDES,b=t-Math.floor(t),next=(col+1)%SIDES;
  const wide=(1-a)*((1-b)*z.reach[row*SIDES+col]+b*z.reach[row*SIDES+next])+a*((1-b)*z.reach[(row+1)*SIDES+col]+b*z.reach[(row+1)*SIDES+next]);
  if(!wide)return 0;
  let depth=wide+radius+GAP-r+ease;
  if(depth<=0)return 0;
  if(ease)depth=depth<2*ease?depth*depth/(4*ease):depth-ease;
  depth*=T.MathUtils.smoothstep(end,0,.03);
  out.copy(z.e).multiplyScalar(x).addScaledVector(z.f,y).normalize().transformDirection(z.bone.matrixWorld);
  return depth;
 }
 let stale=true;
 return {
  refresh(){stale=true},
  apply(){
   if(stale){measure();stale=false}
   model.updateWorldMatrix(true,true);
   const size=model.getWorldScale(w).x;
   for(const z of zones)z.inverse.copy(z.bone.matrixWorld).invert();
   for(const {arm,points} of arms)for(let pass=0;pass<4;pass++){
    let most=0;push.set(0,0,0);
    for(const [bone,r,tip] of points){
     from.setFromMatrixPosition(bone.matrixWorld);
     // The rig ends at the last joint, the finger goes on.
     if(tip)from.add(to.copy(from).sub(w.setFromMatrixPosition(bone.parent.matrixWorld)).setLength(TIP*size));
     for(const z of zones){
      const depth=inside(z,from,r,pass?0:EASE,to);
      if(!depth)continue;
      most=Math.max(most,depth);push.addScaledVector(to,depth*depth);
     }
    }
    if(most<.0005||!push.lengthSq())break;
    push.setLength(Math.min(most,.09)*size);
    // Turn the shoulder so that the wrist moves by that much.
    w.setFromMatrixPosition(arm.matrixWorld);
    from.setFromMatrixPosition(points[0][0].matrixWorld).sub(w);
    to.copy(from).add(push).normalize();from.normalize();
    arm.parent.getWorldQuaternion(up);
    q.setFromUnitVectors(from,to);
    arm.quaternion.premultiply(up.clone().invert().multiply(q).multiply(up));
    arm.updateWorldMatrix(false,true);
   }
  }
 };
}
