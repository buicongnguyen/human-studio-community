/* Human Studio Community · © 2026 Bui Cong Nguyen · SolluxLabs.com
 * SPDX-License-Identifier: MPL-2.0 */
// In the recordings the foot that carries the weight is often rolled to one side, up to 25 degrees: the shoe then touches
// the floor with one edge only. Here a foot near the floor lies flat. A raised heel stays, and the shoe bends at the toes.
import * as T from 'three';
const R=Math.PI/180,Y=new T.Vector3(0,1,0),{smoothstep}=T.MathUtils;
/** 1 for a foot on the floor, 0 for one that is lifted. `h` is how high its lower joint is, in hip heights. */
export const near=h=>1-smoothstep(h,.03,.11);
/** What stays of the tilt of a standing foot, in radians. Small tilts vanish, a clearly raised heel or toe stays. */
export const heel=p=>p*smoothstep(Math.abs(p),8*R,24*R);
export const toes=()=>0;
/** A foot that points steeply down is not standing, and its roll means nothing. */
const steep=p=>1-smoothstep(Math.abs(p),45*R,68*R);
export function flatFeet(actor){
 const {joints,model}=actor,bone=n=>joints.get(n)[0],hips=bone('Hips'),q=new T.Quaternion(),frame=new T.Quaternion(),v=new T.Vector3(),m=new T.Matrix4();
 const seen=n=>bone(n).getWorldQuaternion(new T.Quaternion()).premultiply(frame);
 const spot=(n,out=new T.Vector3())=>out.setFromMatrixPosition(m.multiplyMatrices(inside,bone(n).matrixWorld));
 const inside=new T.Matrix4(),open=()=>{model.updateWorldMatrix(true,false);inside.copy(model.matrixWorld).invert();model.getWorldQuaternion(frame).invert();for(const s of ['Left','Right'])bone(s+'ToeBase').updateWorldMatrix(true,false)};
 let rest;
 const refresh=()=>{
  const now=Array.from(joints.values(),([b])=>[b,b.quaternion.clone()]),place=hips.position.clone();for(const [b,r] of joints.values())b.quaternion.copy(r);if(actor.home)hips.position.copy(actor.home);open();rest={};
  for(const s of ['Left','Right']){
   const ahead=spot(s+'ToeBase').sub(spot(s+'Foot'));ahead.y=0;ahead.normalize();const side=Y.clone().cross(ahead),y=spot('Hips').y;
   for(const n of [s+'Foot',s+'ToeBase'])rest[n]={turn:seen(n).invert(),ahead,side,y:spot(n).y-y};
  }
  rest.tall=spot('Hips').y;for(const [b,r] of now)b.quaternion.copy(r);hips.position.copy(place);
 };
 // The turn of a joint without its roll and with another pitch.
 const flat=(n,turn,weight,keep)=>{
  const {ahead,side}=rest[n],all=turn.clone().multiply(rest[n].turn),f=ahead.clone().applyQuaternion(all),s=side.clone().applyQuaternion(all);
  const pitch=-Math.asin(T.MathUtils.clamp(f.y,-1,1));weight*=steep(pitch);if(!weight)return turn.clone();
  // Level: the same way ahead, the side on the horizon.
  const level=Y.clone().cross(f).normalize(),roll=Math.atan2(v.copy(s).cross(level).dot(f),s.dot(level));
  const out=turn.clone().premultiply(q.setFromAxisAngle(f,roll*weight));
  const want=pitch+(keep(pitch)-pitch)*weight;
  return out.premultiply(q.setFromAxisAngle(level,want-pitch));
 };
 // Bend the leg so that the ankle goes to `to`, with the knee on its side.
 const leg=(s,to)=>{
  const hip=spot(s+'UpLeg'),knee=spot(s+'Leg'),foot=spot(s+'Foot'),thigh=knee.clone().sub(hip),shin=foot.clone().sub(knee),a=thigh.length(),c=shin.length();
  const way=to.clone().sub(hip),far=Math.min(way.length(),Math.max(foot.distanceTo(hip),(a+c)*.998));way.normalize();
  const pole=thigh.clone().addScaledVector(way,-thigh.dot(way));if(pole.length()<1e-5*rest.tall)return;pole.normalize();
  const along=(a*a-c*c+far*far)/(2*far),mid=way.clone().multiplyScalar(along).addScaledVector(pole,Math.sqrt(Math.max(0,a*a-along*along)));
  const up=seen(s+'UpLeg'),low=seen(s+'Leg');
  up.premultiply(new T.Quaternion().setFromUnitVectors(thigh.normalize(),mid.clone().normalize()));low.premultiply(new T.Quaternion().setFromUnitVectors(shin.normalize(),way.multiplyScalar(far).sub(mid).normalize()));
  put(s+'UpLeg',up);put(s+'Leg',low);
 };
 const put=(n,turn)=>{const b=bone(n);b.parent.getWorldQuaternion(q).premultiply(frame).invert();b.quaternion.copy(q.multiply(turn));b.updateWorldMatrix(false,false)};
 /** How the four joints have to turn in the pose that is shown now: [left foot, left toes, right foot, right toes]. */
 const wanted=()=>{
  if(!rest)refresh();open();const y=spot('Hips').y,h=['Left','Right'].map(s=>Math.min(...['Foot','ToeBase'].map(n=>spot(s+n).y-y-rest[s+n].y))),low=Math.min(...h),lift=Math.max(0,(y-rest.tall+low)/rest.tall);
  // Somebody who lies or kneels does not stand on the soles.
  const up=smoothstep(y/rest.tall,.5,.75);
  return ['Left','Right'].flatMap((s,i)=>{
   const w=near((h[i]-low)/rest.tall+Math.max(0,lift-.04))*up;
   return [[s+'Foot',heel],[s+'ToeBase',toes]].map(([n,keep])=>{const now=seen(n);return w<.001?new T.Quaternion():flat(n,now,w,keep).multiply(now.invert())});
  });
 };
 const apply=turns=>{
  open();
  ['Left','Right'].forEach((s,i)=>{
   const [a,b]=turns.slice(2*i,2*i+2);if(Math.min(Math.abs(a.w),Math.abs(b.w))>.9999999)return;
   const foot=seen(s+'Foot'),toe=seen(s+'ToeBase'),ball=spot(s+'ToeBase'),off=ball.clone().sub(spot(s+'Foot')).applyQuaternion(a);
   // The ball of the foot stays where it was: recorded.js has made it stand still there.
   leg(s,ball.sub(off));put(s+'Foot',foot.premultiply(a));put(s+'ToeBase',toe.premultiply(b));
  });
 };
 return {wanted,apply,refresh};
}
