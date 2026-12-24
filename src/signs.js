/* Human Studio Community · © 2026 Bui Cong Nguyen · SolluxLabs.com
 * SPDX-License-Identifier: MPL-2.0 */
// Hand signs. A person stands easily, lifts one hand or both, shows the sign, and goes back. The fingers are a move of
// the hand library or a hand of our own. Where the arm goes is set here, in arm lengths from the shoulder:
// [outward, up, forward]. `fingers` is where the straight hand would point, `palm` is where the palm looks.
import * as T from 'three';
import {reach,reachOf} from './arms.js';
import {palm,hold,rotate} from './duet.js';
import {handAt,ownHand,isOwn} from './hands.js';
import {signSeconds} from './sign-list.js';
const up=[0,1,.06],front=[0,0,1],down=[-.1,-1,.1];
const signs={
 ThumbsUp:{hand:'ThumbsUp',at:[-.02,-.24,.62],fingers:[-.55,.1,.8],palm:[-.85,0,-.5],elbow:down,push:[0,.03,.05]},
 Peace:{hand:'Peace',at:[.2,.06,.42],fingers:up,palm:front,elbow:down,push:[.02,.02,0]},
 OK:{hand:'OK',at:[.14,-.02,.46],fingers:[-.1,1,.1],palm:[-.25,0,1],elbow:down,push:[0,.02,.03]},
 Point:{hand:'Point',at:[.6,.04,.52],fingers:[.86,.1,.5],palm:[-.1,-.95,.3],elbow:down,push:[.01,0,.05]},
 Stop:{hand:'Stop',at:[-.06,-.02,.72],fingers:up,palm:front,elbow:[.5,-1,0],push:[0,0,.05]},
 ComeHere:{hand:'ComeHere',at:[.05,-.2,.62],fingers:[-.1,.5,.9],palm:[-.1,.9,-.5],elbow:down},
 Calm:{hand:'Calm',both:true,at:[.06,-.28,.62],fingers:[-.12,.12,1],palm:[0,-1,.12],elbow:[.6,-1,0],pat:.07},
 Quotes:{hand:'Quotes',both:true,at:[.24,.12,.36],fingers:up,palm:front,elbow:down},
 CountDown:{hand:'CountDown',at:[.16,.04,.44],fingers:up,palm:front,elbow:down},
 FingerHeart:{hand:'FingerHeart',at:[.14,.04,.46],fingers:[.7,.7,.1],palm:[-.68,.72,.2],elbow:down,push:[0,.02,.03]},
 HeartHands:{hand:'HalfHeart',both:true,join:'heart',at:[-.02,-.1,.56],fingers:[-.05,1,0],palm:[-1,-.05,0],elbow:[.7,-.8,0],push:[0,.02,.04]},
 CallMe:{hand:'CallMe',at:[.1,.2,.32],fingers:[-.12,.35,1],palm:[-1,0,-.12],elbow:[.35,-1,-.1],tilt:.12},
 RockOn:{hand:'Rock',at:[.2,.12,.36],fingers:up,palm:front,elbow:down,beat:.05},
 ThankYou:{hand:'Flat',both:true,join:'palms',at:[-.27,-.2,.42],fingers:[-.05,1,.12],palm:[-1,0,0],elbow:[.9,-.5,0],bow:.24},
 Clap:{hand:'Flat',both:true,join:'clap',at:[-.22,-.2,.5],fingers:[-.1,.62,.8],palm:[-1,.1,-.1],elbow:[.7,-.8,0]}
};
const V=(...v)=>new T.Vector3(...v),ease=T.MathUtils.smoothstep,SIDES=['Left','Right'];
// The hand goes up in the first part and down in the last one. The fingers begin a little later and end a little sooner.
const lift=t=>ease(t,.1,.85)*(1-ease(t,3.05,3.9)),shape=t=>ease(t,.4,.95)*(1-ease(t,2.95,3.35));
export function signer(actor,pack,wear){
 const bone=n=>actor.joints.get(n)[0],facing=new T.Quaternion(),turn=new T.Quaternion(),basis=new T.Matrix4();
 const frame=(x,out)=>{const z=out.clone().addScaledVector(x,-out.dot(x)).normalize();return new T.Quaternion().setFromRotationMatrix(basis.makeBasis(x,z,x.clone().cross(z)))};
 const say=(s,v)=>V(s==='Left'?v[0]:-v[0],v[1],v[2]).normalize().applyQuaternion(facing);
 const fingers=(sign,t)=>isOwn(sign.hand)?ownHand(pack,sign.hand):handAt(pack,sign.hand,(t-.45)/2.85);
 // How far the two hands are from each other while they clap: open, then together with a snap.
 const apart=t=>{const c=((t-.85)/.55)%1;return t<.85?.6*(1-ease(t,.45,.85)):t>=3.05?.6*ease(t,3.05,3.4):Math.pow(Math.sin(Math.PI*(c<0?0:c)),1.5)};
 function place(side,sign,t){
  const {from,length}=reachOf(actor,side),beat=Math.sin(Math.PI*2*(t-.9)/.55),live=V(.012*Math.sin(1.7*t),.012*Math.sin(2.3*t+1),0);
  const at=V(...sign.at).add(live),swing=ease(t,.85,1.15)*(1-ease(t,1.15,1.6))+.6*ease(t,1.9,2.15)*(1-ease(t,2.15,2.6));
  if(sign.push)at.addScaledVector(V(...sign.push),swing*1.6);
  if(sign.pat)at.y-=sign.pat*(ease(t,1.05,1.4)*(1-ease(t,1.5,1.85))+ease(t,1.9,2.25)*(1-ease(t,2.35,2.7)));
  if(sign.beat)at.addScaledVector(V(0,-.6,.6),sign.beat*Math.max(0,beat));
  if(sign.join==='clap')at.x+=.2*apart(t);
  if(side==='Right')at.x*=-1;
  reach(actor,side,at.multiplyScalar(length).applyQuaternion(facing).add(from),say(side,sign.elbow));
  const now=palm(actor,side+'Hand');
  // `rotate` turns the hand in the scene.
  rotate(actor,side+'Hand',turn.copy(frame(say(side,sign.fingers),say(side,sign.palm))).multiply(frame(now.fingers,now.out).invert()),1);
 }
 // The rig ends at the last joint. The fingertip goes on in the direction that this joint has now.
 const tip=(side,f)=>{
  const [b,rest]=actor.joints.get(side+'Hand'+f+3);
  return b.position.clone().applyQuaternion(rest.clone().invert()).multiplyScalar(.8).applyMatrix4(b.matrixWorld);
 };
 // Two half hearts: the fingertips meet at the top and the thumbs at the bottom.
 function heart(){
  const right=V(1,0,0).applyQuaternion(facing),look=V(0,0,1).applyQuaternion(facing),centre=V().setFromMatrixPosition(bone('Spine2').matrixWorld);
  for(let pass=0;pass<5;pass++)for(const side of SIDES){
   // One hand is not in front of the other, or higher.
   const lag=tip(side==='Left'?'Right':'Left','Index').sub(tip(side,'Index'));lag.addScaledVector(right,-lag.dot(right)).multiplyScalar(.5);
   const s=side==='Left'?1:-1,skin=-.03*palm(actor,side+'Hand').size,far=f=>tip(side,f).sub(centre).dot(right)*s-skin;
   const index=tip(side,'Index'),thumb=tip(side,'Thumb'),high=index.clone().sub(thumb).dot(V(0,1,0));
   // Turn the hand until both tips are the same way from the middle, then move it there.
   rotate(actor,side+'Hand',turn.setFromAxisAngle(look,s*T.MathUtils.clamp((far('Index')-far('Thumb'))/Math.max(high,.1*palm(actor,side+'Hand').size),-.6,.6)),1);
   const wrist=V().setFromMatrixPosition(bone(side+'Hand').matrixWorld);
   reach(actor,side,wrist.add(lag).addScaledVector(right,-s*(far('Index')+far('Thumb'))/2),say(side,signs.HeartHands.elbow));
  }
 }
 return (id,time)=>{
  const sign=signs[id],t=T.MathUtils.euclideanModulo(time,signSeconds),w=lift(t),f=shape(t),sides=sign.both?SIDES:['Right'];
  actor.model.getWorldQuaternion(facing);actor.model.updateWorldMatrix(true,true);
  if(sign.bow){const b=sign.bow*ease(t,1.1,1.7)*(1-ease(t,2.2,2.9));for(const n of ['Spine','Spine1','Neck'])actor.lean(n,V(1,0,0),b/3)}
  if(sign.tilt)actor.lean('Head',V(0,0,1),-sign.tilt*w);
  if(sign.bow||sign.tilt)actor.model.updateWorldMatrix(true,true);
  const arms=sides.flatMap(s=>['Arm','ForeArm','Hand'].map(n=>bone(s+n))),easy=arms.map(b=>b.quaternion.clone());
  for(const side of sides){wear(side,fingers(sign,t),f);place(side,sign,t)}
  if(sign.join==='palms'||sign.join==='clap'&&apart(t)<.4)hold(actor,actor,'LeftHand','RightHand','flat',sign.join==='palms'?1:1-ease(apart(t),0,.4));
  if(sign.join==='heart')heart();
  // The upper arm starts and the hand follows.
  arms.forEach((b,i)=>{const full=b.quaternion.clone();b.quaternion.copy(easy[i]).slerp(full,i%3===2?Math.min(w,T.MathUtils.lerp(w,f,.5)):w)});
  actor.model.updateWorldMatrix(true,true);
 };
}
