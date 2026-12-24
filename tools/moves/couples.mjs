/* Human Studio Community · © 2026 Bui Cong Nguyen · SolluxLabs.com
 * SPDX-License-Identifier: MPL-2.0 */
//   node tools/moves/couples.mjs web/couples.moves [Move,Move]
// Makes the moves of two people who are close to each other. Nobody recorded them. Each person has a way over the
// floor with a step for every foot, a bend of the body, and a path for the arms. The touching itself comes from
// src/embrace.js, the same code that fits the move to every other pair in the browser.
import {writeFileSync} from 'node:fs';
import * as T from 'three';
import {dressed} from '../../test/actor.mjs';
import {encode,JOINTS} from './pack.mjs';
import {reach,reachOf} from '../../src/arms.js';
import {palm,rotate} from '../../src/duet.js';
import {scenes,touch,room,twist,axes,during} from '../../src/embrace.js';
const [out,only]=process.argv.slice(2),FPS=30,V=(x=0,y=0,z=0)=>new T.Vector3(x,y,z),UP=V(0,1,0),PI=Math.PI,ease=T.MathUtils.smoothstep,Q=T.Quaternion;
const turn=(axis,a)=>new Q().setFromAxisAngle(axis,a),wave=(t,s,p=0)=>Math.sin(2*PI*(t/s+p));
const cast=[await dressed('m01-lite.glb'),await dressed('c06-lite.glb')];
const bone=(a,n)=>a.joints.get(n)[0],at=(a,n)=>V().setFromMatrixPosition(bone(a,n).matrixWorld);
const STANCE=.082,SIDES=['Left','Right'];
// Facing each other. The first one stands at -x and looks to +x.
const facing=(k,d,side=0)=>({x:(k?1:-1)*d/2,z:(k?1:-1)*-side*-1,yaw:k?-PI/2:PI/2});
const beside=(k,d,inward=0)=>({x:(k?1:-1)*d/2,z:0,yaw:(k?-1:1)*inward});
const inOut=(a,b)=>[['Right',a,a+.5],['Left',a+.42,a+.92],['Left',b,b+.5],['Right',b+.42,b+.92]];
// The arms before and after a touch: [outward, up, forward] in arm lengths, elbow, fingers, palm.
const open={at:[.3,-.22,.62],elbow:[.7,-1,0],fingers:[-.2,.25,1],palm:[-.9,.2,.1]};
const plans={
 Hug:{d:.3,side:.05,way:(k,t,d)=>facing(k,d+.72*(1-during(t,[.25,1.2,4.55,5.5])),.05),steps:inOut(.3,4.5),
  body:(k,t)=>{const w=during(t,[.8,1.8,4,4.9]);return {bend:.05*w,lean:.1*w,side:.07*w,roll:-.07*w,nod:.04*w,arms:[[open,during(t,[.35,1.1,4.6,5.5])]]}}},
 LongHug:{d:.3,way:(k,t,d)=>facing(k,d,.05),steps:[],sway:t=>.04*wave(t,4),
  body:(k,t)=>({bend:.05,lean:.1,side:.075+(k?-1:1)*.03*wave(t,4),roll:-.06-(k?-1:1)*.03*wave(t,4,-.05),nod:.06,arms:[[open,1]]})},
 CheekKiss:{d:.42,way:(k,t,d)=>facing(k,d,.04),steps:[],
  body:(k,t)=>{const w=during(t,[.7,1.7,2.5,3.5]);return k?{lean:-.02*w,side:.02*w,nod:0}:{bend:.06*w,lean:.12*w,nod:.02*w,arms:[[{...open,at:[.1,-.3,.6]},during(t,[.4,1.2,3.1,4.1])]]}}},
 ForeheadKiss:{d:.38,way:(k,t,d)=>facing(k,d,.045),steps:[],
  body:(k,t)=>{const w=during(t,[.8,2,3.6,4.8]);return k?{lean:.04*w,nod:.14*w,arms:[[{...open,at:[.2,-.45,.5]},during(t,[.5,1.4,4.2,5.2])]]}:{bend:.03*w,lean:.07*w,nod:.1*w,arms:[[open,during(t,[.4,1.3,4.2,5.2])]]}}},
 Kiss:{d:.36,way:(k,t,d)=>facing(k,d+.4*(1-during(t,[.35,1.35,5.45,6.4])),.045),steps:inOut(.4,5.45),
  body:(k,t)=>{const w=during(t,[1.2,2.6,4.2,5.4]);return {bend:.03*w,lean:.08*w,side:-.02*w,nod:.03*w,arms:[[{...open,at:k?[.1,-.05,.6]:[.2,-.5,.5]},during(t,[.5,1.4,5.2,6.2])]]}}},
 HoldHands:{d:.62,way:(k,t,d)=>facing(k,d),steps:[],sway:t=>.03*wave(t,3),
  body:(k,t)=>({lean:.03,side:(k?-1:1)*.02*wave(t,3),roll:.07*wave(t,6,.1),nod:.05,arms:[[{at:[.12,-.55,.5],elbow:[.5,-1,-.3],fingers:[-.15,0,1],palm:[-.1,k?-1:1,0],swing:(k?-1:1)*.1*wave(t,3)},1]]})},
 SlowDance:{d:.4,way:(k,t,d)=>{const a=-2*PI*t/8,s=k?1:-1;return {x:s*d/2*Math.cos(a)+(k?1:-1)*.03*Math.sin(a),z:-s*d/2*Math.sin(a),yaw:a+(k?-PI/2:PI/2)}},
  steps:Array.from({length:16},(_,i)=>[i%2?'Right':'Left',i*.5+.04,i*.5+.46]),mirror:true,
  body:(k,t)=>({lean:.03,side:(k?-1:1)*.045*wave(t,1),roll:(k?-1:1)*-.04*wave(t,1)-.05,nod:k?-.02:.1,
   arms:[[{at:[.62,-.12,.42],elbow:[.6,-1,-.2],fingers:[.1,.55,.8],palm:[-.35,.1,1]},1,k?'Right':'Left'],[open,1,k?'Left':'Right']]})},
 Twirl:{d:.52,way:(k,t,d)=>{const p=facing(k,d);if(k)p.yaw+=2*PI*ease(t,1.5,4);return p},
  steps:[[],Array.from({length:7},(_,i)=>[i%2?'Left':'Right',1.45+i*.37,1.45+i*.37+.33])],each:true,sway:t=>.02*wave(t,3),
  body:(k,t)=>{const u=during(t,[.7,1.5,4.1,5.1]);return {lean:.02,nod:k?0:-.06*u,side:0,
   arms:[[k?{at:[.05-.05*u,-.42+1.22*u,.5-.38*u],elbow:[1,-.6+.6*u,.1],fingers:[-.05,.2+.8*u,.9*(1-u)+.1],palm:[-.4,-.4*(1-u),.8]}:{at:[.0-.1*u,-.4+.95*u,.55+.2*u],elbow:[.8,-1,0],fingers:[-.1,.1+.2*u,1],palm:[-.1,-1,.1]},1,k?'Right':'Left']]}}},
 FistBump:{d:1.02,way:(k,t,d)=>facing(k,d),steps:[],
  body:(k,t)=>{const w=during(t,[.5,1.3,1.8,2.7]);return {lean:.05*w,turn:.12*w,nod:-.03*w,arms:[[{at:[-.22,-.16,.78],elbow:[.5,-1,0],fingers:[0,0,1],palm:[-.5,-1,0]},w,'Right']]}}},
 PhotoTogether:{d:.42,way:(k,t,d)=>({...beside(k,d,k?.1:.3),z:k?.07:-.05}),steps:[],
  body:(k,t)=>{const w=during(t,[.4,1.4,4.8,5.8]),s=k?-1:1;return {side:s*.05*w,roll:s*.13*w,nod:.02,arms:[[{at:[.28,.08,.4],elbow:[-.1,-1,.1],fingers:[.12,1,.05],palm:[0,0,1]},during(t,[.6,1.5,4.6,5.6]),k?'Left':'Right'],
   ...(k?[]:[[{at:[.8,-.02,-.22],elbow:[.3,-.4,-1],fingers:[1,0,.1],palm:[0,0,1]},w,'Left']])]}}},
 HeartTogether:{d:.62,way:(k,t,d)=>beside(k,d,.12),steps:[],
  body:(k,t)=>{const w=during(t,[.5,1.5,3.8,4.7]),s=k?-1:1;return {side:s*.05*w,roll:s*.12*w,arms:[[{at:[.4,.02,.5],elbow:[-.3,-1,0],fingers:[0,1,0],palm:[1,0,0]},w,k?'Right':'Left']]}}},
 Bow:{d:1.25,way:(k,t,d)=>facing(k,d),steps:[],
  body:(k,t)=>{const w=during(t,[.35,1.2,2,3.1]);return {bend:.42*w,lean:.2*w,nod:.12*w,arms:[[{at:[.12,-.93,.3*w+.06],elbow:[.4,0,-1],fingers:[0,-1,.12],palm:[-1,0,0]},.9*w]]}}}
};
const rest=cast.map(a=>{const own=new Map(),home=a.home.clone();bone(a,'Hips').traverse(b=>{const e=a.joints.get(b.name);if(e?.[0]===b)own.set(b.name,(own.get(b.parent.name)??new Q()).clone().multiply(e[1]))});return {own,home}});
const next=cast.map((a,k)=>Object.fromEntries(SIDES.flatMap(s=>[['Arm','ForeArm'],['ForeArm','Hand'],['Hand','HandMiddle1'],['UpLeg','Leg'],['Leg','Foot']].map(([p,c])=>[s+p,bone(a,s+c).position.clone().applyQuaternion(rest[k].own.get(s+p)).normalize().toArray().map(v=>+v.toFixed(4))]))));
const steps=(p,k)=>(p.each?p.steps[k]:p.mirror&&k?p.steps.map(([s,...r])=>[s==='Left'?'Right':'Left',...r]):p.steps).slice().sort((a,b)=>a[1]-b[1]);
// Where a foot is: on its spot, or on the way to the next one.
function foot(p,k,side,t,d,T1){
 const spot=time=>{const b=p.way(k,time,d),s=side==='Left'?1:-1;return {x:b.x+s*STANCE*Math.cos(b.yaw),z:b.z-s*STANCE*Math.sin(b.yaw),yaw:b.yaw+s*.1}};
 const list=steps(p,k).filter(s=>s[0]===side);if(!list.length)return {...spot(0),lift:0,free:0};
 const ends=list.map(([,a,b],i)=>({a,b,to:spot(Math.min(T1,b))}));
 let from=spot(0);
 for(const {a,b,to} of ends){
  if(t<a)return {...from,lift:0,free:0};
  if(t<b){const u=(t-a)/(b-a),w=T.MathUtils.smootherstep(u,0,1);return {x:from.x+(to.x-from.x)*w,z:from.z+(to.z-from.z)*w,yaw:from.yaw+(to.yaw-from.yaw)*w,lift:.035*Math.sin(PI*u)**1.5,free:Math.sin(PI*u)}}
  from=to;
 }
 return {...from,lift:0,free:0};
}
function stand(p,k,t,d,T1){
 const a=cast[k],h=bone(a,'Hips'),S=a.model.getWorldScale(V()).y,ground=a.model.getWorldPosition(V());
 a.pose([0,0,0,0,.5,.5,0],0,{shape:[],mode:'Studio',move:'Idle',gaze:0,profile:{}});a.model.updateWorldMatrix(true,true);
 const b=p.body(k,t),w=p.way(k,t,d),face=turn(UP,w.yaw),feet=SIDES.map(s=>foot(p,k,s,t,d,T1));
 // Standing evenly, with the weight on the foot that stays.
 const flat=t=>SIDES.map(s=>foot(p,k,s,t,d,T1)),wrap=x=>((x%T1)+T1)%T1;let x=0,z=0,sum=0;
 for(let i=-6;i<=6;i++){const g=Math.exp(-((i/3)**2)),[l,r]=flat(wrap(t+i/FPS)),u=.5+.32*(r.free-l.free);x+=g*(l.x*u+r.x*(1-u));z+=g*(l.z*u+r.z*(1-u));sum+=g}
 x/=sum;z/=sum;if(p.sway)z+=p.sway(t);
 const left=V(1,0,0).applyQuaternion(face),front=V(0,0,1).applyQuaternion(face);
 // The recorded standing pose leans to one side. Start from the straight one.
 for(const n of ['Hips','Spine','Spine1','Spine2','Neck','Head'])bone(a,n).quaternion.copy(a.joints.get(n)[1]);
 const ankles=feet.map((f,i)=>V(f.x,a.ankle[i]+f.lift,f.z)),hipAt=SIDES.map(s=>a.hips[s].clone().applyQuaternion(face));
 let y=a.home.y*.992;ankles.forEach((p,i)=>{const far=a.leg*.992,o=hipAt[i],gap=Math.hypot(p.x-x-o.x,p.z-z-o.z);y=Math.min(y,p.y+Math.sqrt(far*far-gap*gap)-o.y)});
 const pitch=turn(left,b.bend||0);
 h.position.copy(V(x,y,z).addScaledVector(front,-.35*Math.sin(b.bend||0)*.3));
 h.quaternion.copy(pitch.clone().multiply(face)).multiply(rest[k].own.get('Hips'));a.model.updateWorldMatrix(true,true);
 const tilt=[['Spine',.35],['Spine1',.35],['Spine2',.3]];
 for(const [n,s] of tilt)twist(a,n,turn(left,s*(b.lean||0)).multiply(turn(front,-s*(b.side||0))).multiply(turn(UP,s*(b.turn||0))));
 twist(a,'Spine2',turn(left,.008*wave(t,T1/Math.max(1,Math.round(T1/3.5)),k*.4)));
 twist(a,'Neck',turn(left,.4*(b.nod||0)));twist(a,'Head',turn(front,-(b.roll||0)).multiply(turn(left,.6*(b.nod||0))));
 a.model.updateWorldMatrix(true,true);
 SIDES.forEach((s,i)=>{
  reach(a,s,ankles[i].clone().multiplyScalar(S).add(ground),front.clone().addScaledVector(left,(i?-1:1)*.12),['UpLeg','Leg','Foot']);
  const f=bone(a,s+'Foot'),q=f.parent.getWorldQuaternion(new Q()).invert().multiply(turn(UP,feet[i].yaw)).multiply(turn(V(1,0,0),.35*feet[i].free*.5)).multiply(rest[k].own.get(s+'Foot'));f.quaternion.copy(q);f.updateWorldMatrix(false,true);
 });
 // Arms hang easily, seen from the chest.
 for(const [pose,weight,one] of b.arms||[])for(const s of one?[one]:SIDES){
  const list=['Arm','ForeArm','Hand'].map(n=>bone(a,s+n)),easy=list.map(b=>b.quaternion.clone()),{from,length}=reachOf(a,s),m=s==='Left'?1:-1;
  const say=v=>left.clone().multiplyScalar(m*v[0]).addScaledVector(UP,v[1]).addScaledVector(front,v[2]);
  const goal=say(pose.at).multiplyScalar(length).add(from).addScaledVector(left,(pose.swing||0)*length);
  reach(a,s,goal,say(pose.elbow).normalize());
  const now=palm(a,s+'Hand'),frame=(x,o)=>{const z=o.clone().addScaledVector(x,-o.dot(x)).normalize();return new Q().setFromRotationMatrix(new T.Matrix4().makeBasis(x,z,x.clone().cross(z)))};
  rotate(a,s+'Hand',frame(say(pose.fingers).normalize(),say(pose.palm).normalize()).multiply(frame(now.fingers,now.out).invert()),1);
  list.forEach((b,i)=>{const full=b.quaternion.clone();b.quaternion.copy(easy[i]).slerp(full,weight)});list[0].updateWorldMatrix(false,true);
 }
 a.model.updateWorldMatrix(true,true);
}
for(const [k,a] of cast.entries()){
 a.pose([0,0,0,0,.5,.5,0],0,{shape:[],mode:'Studio',move:'Still',gaze:0,profile:{}});a.model.updateWorldMatrix(true,true);
 const S=a.model.getWorldScale(V()).y,g=a.model.getWorldPosition(V()),p=n=>at(a,n).sub(g).divideScalar(S);
 a.ankle=SIDES.map(s=>p(s+'Foot').y);a.hips=Object.fromEntries(SIDES.map(s=>[s,p(s+'UpLeg').sub(p('Hips'))]));a.leg=p('LeftUpLeg').distanceTo(p('LeftLeg'))+p('LeftLeg').distanceTo(p('LeftFoot'));
}
const clips={},names=JOINTS;
for(const [id,p] of Object.entries(plans)){
 if(only&&!only.split(',').includes(id))continue;
 const {seconds,fit}=scenes[id],n=Math.round(seconds*FPS);let d=p.d;
 // Come closer until the bodies touch at the closest moment.
 if(fit)for(let i=0;i<4;i++){cast.forEach((_,k)=>stand(p,k,fit[0],d,seconds));const r=room(...cast);if(process.env.LOG)console.log(id,d.toFixed(3),r.toFixed(3),cast.map(a=>at(a,'Hips').toArray().map(v=>(v/2.4).toFixed(3)).join()).join(' | '));d-=r-fit[1]}
 const two=cast.map((_,k)=>({next:next[k],move:[],lift:[],turns:new Map(names.map(j=>[j,[]]))}));
 for(let i=0;i<=n;i++){
  cast.forEach((_,k)=>stand(p,k,i/FPS%seconds,d,seconds));touch(...cast,id,i/FPS);
  cast.forEach((a,k)=>{
   const c=two[k],h=bone(a,'Hips');c.move.push(h.position.clone().sub(a.home).divideScalar(a.home.y).setY(0));c.lift.push(0);
   const world=new Map();for(const j of names){if(!a.joints.has(j)){c.turns.get(j).push(c.turns.get(j.replace(/Hand.+/,'Hand')).at(-1).clone());continue}
    const q=bone(a,j).getWorldQuaternion(new Q());c.turns.get(j).push(/Hand./.test(j)?c.turns.get(j.replace(/Hand.+/,'Hand')).at(-1).clone():q.multiply(rest[k].own.get(j).clone().invert()).normalize())}
  });
 }
 two.forEach((c,k)=>{clips[id+(k?'~2':'')]=c;});
 console.log(id.padEnd(15),seconds+' s','apart',d.toFixed(3));
}
const packed=encode(clips);writeFileSync(out,packed);console.log(Object.keys(clips).length,'clips',(packed.length/1024).toFixed(0)+' KB');process.exit(0);
