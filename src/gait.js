/* Human Studio Community · © 2026 Bui Cong Nguyen · SolluxLabs.com
 * SPDX-License-Identifier: MPL-2.0
 * The curves of the feet, hips, trunk and arms are adapted from Gait Motion Lab,
 * https://github.com/na-bey/gait-motion-lab
 * Copyright (c) 2026 Gait Motion contributors, MIT License (GAIT-LICENSE.txt). */
// A walk and a run made for the legs of one person. First decide which part of the sole stands on the floor:
// heel, whole foot, ball, toes. Then find the height of the hips and bend both knees so that they reach it.
// Centimetres and degrees; X left, Y up, Z forward. Phase 0 is the moment the left heel lands.
import * as T from 'three';
import {skinHelpers} from './skin-helpers.js';
const {sin,cos,hypot,sqrt,min,max,PI}=Math,TAU=2*PI,D=PI/180;
const mix=(a,b,k)=>a+(b-a)*k,ease=x=>(x=min(1,max(0,x)),x*x*(3-2*x));
const softmax=(a,b,r=.32)=>max(a,b)+max(r-Math.abs(a-b),0)**2/(4*r);
// Values for a person with legs of 73.6 or 86 cm. Lengths grow with the legs.
const WOMAN={leg:73.6,n:62,step:56.71,width:7.8,double:.102,toeout:3.2,sweep:2.74,landing:15,push:48,flex:61,lift:1.75,load:16,bend:5,yaw:4.9,roll:2.52,tilt:3.9,sway:2.3,lean:4.2,curve:2.6,twist:4.15,side:.86,lag:.035,gaze:1,arm:14.15,armBias:.46,elbow:19,spread:7.8};
const MAN={leg:86,n:59,step:73,width:12,double:.102,toeout:5,sweep:1.2,landing:15,push:48,flex:61,lift:1.75,load:16,bend:5,yaw:4,roll:3,tilt:3,sway:2.8,lean:7,curve:2,twist:8,side:1.1,lag:-.02,gaze:1,arm:20,armBias:3,elbow:21,spread:9};

// A smooth curve through points [x, value], level at both ends and at every turning point.
function arc(rows,x){
 x=min(1,max(0,x));
 let i=0;while(i<rows.length-2&&rows[i+1][0]<x)i++;
 const a=rows[i],b=rows[i+1],h=b[0]-a[0],s=(x-a[0])/h;
 const slope=j=>{
  if(!j||j===rows.length-1)return 0;
  const u=(rows[j][1]-rows[j-1][1])/(rows[j][0]-rows[j-1][0]),v=(rows[j+1][1]-rows[j][1])/(rows[j+1][0]-rows[j][0]);
  return u*v>0?2*u*v/(u+v):0;
 };
 return mix(a[1],b[1],s*s*(3-2*s))+h*s*(1-s)*((1-s)*slope(i)-s*slope(i+1));
}
const euler=new T.Euler(),turned=(x=0,y=0,z=0)=>new T.Quaternion().setFromEuler(euler.set(x*D,y*D,z*D,'ZYX'));
const vec=(x,y,z)=>new T.Vector3(x,y,z);

export function walker(man,body){
 const base=man?MAN:WOMAN,k=body.leg/base.leg,w={...base,...body};
 for(const n of ['step','width','sweep','lift','sway'])w[n]=base[n]*k;
 // Longer legs swing more slowly, like a longer pendulum.
 w.n=base.n*sqrt(k);w.height=body.leg*2.1;
 return w;
}
export function runner(w){
 const bias=min(1,max(-1,(w.step/w.leg-.74)*4)),end=.354-.011*bias,span=w.leg*(.857+.02*bias);
 return {...w,rolls:undefined,n:43+(w.n-64)*.14+(w.height-168)*.058,double:end-.5,step:span/(2*end),toeout:.72*w.toeout,width:max(w.height*.04,w.width*.75),
  arm:31+.31*(w.arm-16),elbow:79+.18*(w.elbow-20),lean:10+(w.lean-4)*.46,tilt:5+.49*w.tilt,spread:8+.21*w.spread,curve:w.curve*.7,gaze:w.gaze*.48+1,
  landing:max(1,w.landing*.68-3.6),flex:102+.38*(w.flex-60),sway:.62*w.sway,roll:w.roll*.82,twist:w.twist*.65+3.6,yaw:w.yaw*.7+2.8,push:50};
}
const speedOf=w=>1.2*w.step/w.n/sqrt(w.height/175);
// Seconds and metres of one full cycle, which is two steps.
export const cycle=w=>({seconds:w.n/60,metres:w.step/50});

// The toes stay flat on the floor while the heel comes up, and join the foot again in the air.
const toes=(w,pitch,free)=>pitch<0?pitch:mix(w.double<0?35*ease((pitch-14)/67):27*ease((pitch-20)/50),pitch,ease(free/.43));
// Where one point of the sole goes, seen from the ankle: forward and up.
function moved({y,z,toe},w,p,q){
 const spin=(y,z,d)=>[z*cos(d*D)+y*sin(d*D),y*cos(d*D)-z*sin(d*D)],a=spin(y,z,p);
 if(!toe)return a;
 const b=spin(y-w.jointY,z-w.ball,q),c=spin(w.jointY,w.ball,p);
 return [mix(a[0],b[0]+c[0],toe),mix(a[1],b[1]+c[1],toe)];
}
// Roll the sole over the floor in small turns. The point that touches must not slide, so the ankle has to travel.
function rolling(w){
 const from=-60,table=[],lowest=p=>w.sole.reduce((a,b)=>moved(b,w,p,toes(w,p,0))[1]<moved(a,w,p,toes(w,p,0))[1]?b:a);
 for(let p=from,x=0;p<=110;p++){
  table.push(x);
  const c=lowest(p+.5);x-=moved(c,w,p+1,toes(w,p+1,0))[0]-moved(c,w,p,toes(w,p,0))[0];
 }
 const zero=table[-from];
 return p=>{p=min(109.99,max(0,p-from));const i=min(table.length-2,Math.floor(p));return mix(table[i],table[i+1],p-i)-zero};
}
function sole(w,pitch,free){
 const toe=toes(w,pitch,free);
 return [(w.rolls??=rolling(w))(pitch),max(...w.sole.map(p=>-moved(p,w,pitch,toe)[1])),toe];
}
const timing=(w,t,s)=>[((t-(s>0?0:.5))%1+1)%1,.5,.5+w.double];
const recovery=w=>[1-ease((w.leg-66)/12),ease((58-w.flex)/10)];
const quick=w=>ease((w.step/w.leg-.77)/.27)*ease((speedOf(w)-1.08)/.45);
function landed(w,s,u,length,end,free,pitch,x,z){
 const [shift,depth,toe]=sole(w,pitch,free),yaw=s*w.toeout;
 return {s,u,length,end,free,pitch,yaw,toe,ankle:vec(x+shift*sin(yaw*D),depth,z+shift*cos(yaw*D))};
}
function step(w,t,s){
 const [u,length,end]=timing(w,t,s),f=max(0,(u-end)/(1-end)),push=w.push;
 const reach=ease((w.step/w.leg-.67)/.21),slow=ease((1.04-speedOf(w))/.32),flat=.092-.020*slow,roll=(.50+.113*slow)*length,strike=w.landing+4.25*reach;
 const [small,short]=recovery(w);
 let pitch=0;
 if(u<flat)pitch=-strike*(1-u/flat)**1.83;
 else if(u>=roll){
  const m=length-roll,all=1-roll,at=i=>(m+w.double+i*(1-end))/all;
  pitch=arc([[0,0],[.30*m/all,.014*push],[.63*m/all,.033*push],[.83*m/all,.098*push],[m/all,(.278-.08*slow+.060*reach)*push],[(m+.57*w.double)/all,(.78-.15*slow+.017*reach)*push],
   [at(0),1.22*push],[at(.112),push*1.315],[at(.265),push*1.04],[at(.41),.56*push],[at(.55),.21*push],[at(.71),-.53*w.landing],[at(.92),-1.17*strike],[1,-strike]],(u-roll)/all);
 }
 pitch+=(1.5*small+6*short)*ease((u-.47)/.12)*ease((1-u)/.24);
 if(f)pitch+=(4*small+6*short)*ease(f/.092)*ease((.64-f)/.40)-6.75*small*ease(f/.13)*ease((.48-f)/.22);
 if(small&&u>roll)pitch=mix(pitch,ease((u-.38)/.264)*ease((.885-u)/.246)*(push+10),.32*small*ease((1-u)/.17));
 let z=(.435+.016*reach+min(.034,max(-.012,.126*(w.step/w.leg-.63)+.00115*(w.lean-4))))*w.step-2*w.step*u;
 z+=2*w.step*arc([[0,0],[.12,.043],[.28,.228],[.49,.535],[.69,.805],[.85,.951],[1,1]],f);
 z+=.015*w.step*quick(w)*ease(f/.25)*ease((.80-f)/.42)+w.step*(.05*small+.044*short)*ease(f/.24)*ease((.62-f)/.32);
 return landed(w,s,u,length,end,f,pitch,s*(w.width*.5+w.sweep*sin(PI*f)**2),z);
}
function runStep(w,t,s){
 const [u,length,end]=timing(w,t,s),f=max(0,(u-end)/(1-end)),strike=w.landing+8.55-5.2*ease((w.flex-80)/27),sprint=ease((w.step*1.2/w.n-4.6)/.92),rest=1-end;
 const pitch=arc([[0,-strike],[.165*end,0],[(.50-.135*sprint)*end,0],[(.63-.135*sprint)*end,4+4*sprint],[(.81-.045*sprint)*end,26+3*sprint],[.915*end,44],[end,w.push+7],[end+.139*rest,w.push+24],
  [end+.30*rest,w.push+13],[end+.50*rest,30],[end+.72*rest,4],[end+.92*rest,-strike-3],[1,-strike]],u);
 let z=2*w.step*((.327+.042*ease((1.2*w.step/w.n-3.25)/.53)+.010*sprint)*end-u+arc([[0,0],[.12,.014+.039*sprint],[.28,.115-.010*sprint],[.48,.457],[.70,.793],[.88,.955],[1,1]],f));
 z+=w.step*(.063+.0013*(w.flex-85))*ease(f/.284)*ease((.62-f)/.30);
 return landed(w,s,u,length,end,f,pitch,s*(w.width*.5+w.sweep*sin(PI*f)**2),z);
}
// How high the hips are when this leg reaches its foot with the knee bent by `angle`.
function heightAt(w,leg,angle){
 const x=leg.ankle.x-leg.hip.x,z=leg.ankle.z-leg.hip.z;
 return leg.ankle.y+sqrt(max(1,w.l1**2+w.l2**2+2*w.l1*w.l2*cos(angle*D)-x*x-z*z));
}
function pelvis(w,t){
 const a=t*TAU,run=w.double<0;
 const yaw=run?-w.yaw*(.96*cos(a+.52)+.31*cos(3*a+.91)):-w.yaw*.99*cos(a+.17)-2.9*quick(w)*cos(a+.21);
 const roll=run?(1.85*cos(a+.06)+.67*sin(3*a-.32))*w.roll/2.46:(2.46*sin(a+.43)+.55*sin(3*a-.64)+.04*sin(5*a-.61))*w.roll/3;
 const tilt=w.tilt+(run?3.7*cos(2*a+1.48)+1.26*cos(4*a-.39):1.29*cos(2*a+.15)+.35*cos(4*a+.04));
 return {base:vec(w.sway*(run?.76:.68)*(sin(a-.20)+.019*sin(3*a-.4)),0,-.43*cos(2*a-.56)),turn:turned(tilt,yaw,roll),yaw,roll,tilt};
}
function stand(w,t,foot){
 const hips=pelvis(w,t),legs=[1,-1].map(s=>{const l=foot(w,t,s);l.hip=vec(s*w.hip/2,0,0).applyQuaternion(hips.turn).add(hips.base);return l});
 return {...hips,legs};
}
function plan(w,t){
 const pose=stand(w,t,step),{legs}=pose,contact=min(10,w.bend+1);
 const strike=s=>heightAt(w,stand(w,s>0?0:.5,step).legs[s>0?0:1],contact);
 const goal=l=>heightAt(w,l,arc([[0,contact],[.23,w.load],[.32,.96*w.load],[.56,w.bend+2],[.705,w.bend],[.85,w.bend+2],[1,w.bend+8]],min(1,l.u/l.length)));
 const lead=legs[0].u<=legs[1].u?legs[0]:legs[1];
 let y=goal(lead);
 if(lead.u>.815*lead.length){const c=lead.length-lead.u;y=mix(y,strike(-lead.s)+7*c,ease(1-c/(.185*lead.length)))}
 if(lead.u<.042)y=mix(min(y,strike(lead.s)-7*lead.u),y,ease(lead.u/.042));
 for(const l of legs)if(l.u>l.length*.82&&l.free<.17){
  const cap=heightAt(w,l,4+9*ease((l.u/l.length-.87)/.21)+13*ease((l.u-l.length)/w.double));
  y=mix(y,-softmax(-y,-cap,.4),ease((l.u/l.length-.82)/.13)*(1-ease(l.free/.17)));
 }
 y=min(y,...legs.filter(l=>!l.free).map(l=>heightAt(w,l,4)));
 const [small,short]=recovery(w),early=max(short,small);
 for(const l of legs){
  const f=l.free;
  if(f){
   const k=w.flex+small*6.65+short*6.55-3.2*quick(w),phase=f+(.021+.027*quick(w))*max(small,quick(w))*ease(f/.18)*ease((1-f)/.55);
   const bend=arc([[0,31],[.095,k*(.81+.088*early)],[.26-.044*early,k],[.40,k*(.90-.063*early)],[.62,k*.55],[.86,10],[.96,5],[1,contact]],phase);
   const floor=(1.55+(w.lift-1.55)*ease((f-.24)/.22)*ease((.77-f)/.23))*arc([[0,0],[.2,1.28],[.48,1],[.63,1.03],[.82,.56],[1,0]],f);
   l.ankle.y+=softmax(floor,y-heightAt(w,l,bend),.45*ease(f*10)*ease((1-f)*10)+.00001);
  }
  l.hip.y+=y;
 }
 pose.base.y=y;return pose;
}
function runPlan(w,t){
 const pose=stand(w,t,runStep),all=w.n/60,down=all*(.5+w.double),air=-w.double*all,dt=(t%.5)*all,g=980.665;
 let y=heightAt(w,stand(w,0,runStep).legs[0],18.2);
 y+=.67*g*(dt<=down?-air*dt/2-dt*dt/2+all/4*(dt-down/PI*sin(PI*dt/down)):.5*(dt-down)*(all*.5-dt));
 for(const l of pose.legs){
  const f=l.free;
  if(f){
   const bend=arc([[0,15],[.12,30],[.33,.64*w.flex],[.50,.88*w.flex],[.66,.78*w.flex],[.83,40],[.927,14],[1,19]],f),floor=w.leg*.050*ease(f/.10)*ease((1-f)/.13);
   l.ankle.y+=softmax(floor,y-heightAt(w,l,bend),.78);l.hip.y+=y;
   const shin=bendLeg(w,l)[1],d=vec(0,-1,0).applyQuaternion(shin),lean=Math.atan2(-d.z,-d.y)/D;
   l.pitch=mix(l.pitch,lean+arc([[0,6],[.33,9],[.7,1],[1,0]],f),ease(f/.19)*ease((1-f)/.26));
   const [,low,toe]=sole(w,l.pitch,f);l.toe=toe;l.ankle.y=max(low+floor,l.ankle.y);
  }else l.hip.y+=y;
 }
 pose.base.y=y;return pose;
}
function bendLeg(w,l){
 const turn=l.yaw*.62-l.s*1.7*sin(l.u*TAU-.46),v=l.ankle.clone().sub(l.hip).applyQuaternion(turned(0,-turn)),h=hypot(v.x,v.y),d=min(hypot(h,v.z),w.l1+w.l2-1e-4);
 const axis=turned(0,turn).multiply(turned(0,0,Math.atan2(v.x,-v.y)/D)),angle=(j,k)=>Math.acos(min(1,(j*j+d*d-k*k)/(2*j*d)))/D,line=-Math.atan2(v.z,h)/D;
 return [axis.clone().multiply(turned(line-angle(w.l1,w.l2))),axis.multiply(turned(line+angle(w.l2,w.l1)))];
}
// The chest turns against the hips, each arm goes with the other leg, and the head stays calm.
function upper(w,t,{yaw,roll,tilt},links){
 const a=t*TAU,run=w.double<0,chest=w.twist*cos(a-TAU*w.lag),lean=w.lean+(run?-3.25*cos(2*a+.88):.65*cos(2*a-.92)),side=-w.side*sin(a-.22),out={};
 for(const [name,b] of links){const bow=sin(PI*b);out[name]=turned(mix(tilt,lean,b)-w.curve*bow,mix(yaw,chest,b)+.85*bow*sin(a-.3),mix(roll,side,b)+.6*bow*sin(a-.5))}
 out.Neck=turned(.6*lean+.55*w.gaze+.84*w.curve,.6*chest,.4*side);
 out.Head=turned(w.gaze+.68*sin(2*a-.56),.21*chest,.3*side);
 for(const [s,k] of [[1,'Left'],[-1,'Right']]){
  const b=TAU*timing(w,t,s)[0],amp=w.arm+s*w.armBias,gain=min(1.25,amp/22);
  const arm=run?19+amp*cos(b+.14)+2.4*sin(2*b-.25):4+.08*w.elbow+amp*cos(b-.22)+.066*amp*sin(2*b-.65);
  const elbow=run?w.elbow-14*cos(b-.16)-4*sin(2*b):w.elbow-min(.43*w.elbow,.59*amp)*cos(b-.55)-1.1*sin(2*b-.6);
  const up=.85+.07*amp*sin(b+.48);
  out[k+'Shoulder']=turned(lean+2*sin(b),chest+.265*w.arm*cos(a-.30),side+s*(up-.13*amp*cos(b-.11)));
  out[k+'Arm']=turned(arm,chest*.63,s*(w.spread-1.4*cos(2*b)));
  out[k+'ForeArm']=turned(arm-elbow,chest*.52-s*(run?11:3),s*(w.spread*.5+1.6*cos(b))).multiply(turned(0,s*gain*(5+5.2*sin(b-.22))));
  // The hand trails a little behind the arm.
  out[k+'Hand']=out[k+'ForeArm'].clone().multiply(turned(3+gain*4.1*sin(b-.48),s*(3+2*cos(b-.57)),s*(2+gain*2.5*sin(b-.34))));
 }
 return out;
}
// Spread one small sideways bend over the spine, so that the head sways less than the hips.
const SHARE={Spine:.72,Spine1:1,Spine2:.90,Neck:.14,Head:.03};
function steady(w,t,turns,spine){
 const a=t*TAU,want=w.double<0?-.134*w.sway*sin(a-.21)+.032*w.sway*cos(a-.27):(-.173*w.sway-.019*w.side)*sin(a-.17)+.064*w.sway*cos(a-.27);
 const rows=spine.map(({name,offset,from})=>[offset.clone().applyQuaternion(turns[from]),SHARE[from]||0]);
 let r=0;
 for(let i=0;i<3;i++){
  let x=0,slope=0;
  for(const [v,f] of rows){const c=cos(r*f),s=sin(r*f);x+=v.x*c-v.y*s;slope+=f*(v.x*s+v.y*c)}
  if(slope<1e-4)return;
  r=min(7*D,max(-7*D,r+(x-want)/slope));
 }
 for(const name in SHARE)turns[name]?.premultiply(turned(0,0,r*SHARE[name]/D));
}
export function posture(w,t,links,spine){
 t=(t%1+1)%1;
 const pose=(w.double<0?runPlan:plan)(w,t),turns={Hips:pose.turn,...upper(w,t,pose,links)};
 steady(w,t,turns,spine);
 for(const l of pose.legs){
  const k=l.s>0?'Left':'Right',[thigh,shin]=bendLeg(w,l);
  turns[k+'UpLeg']=thigh;turns[k+'Leg']=shin;turns[k+'Foot']=turned(l.pitch,l.yaw);turns[k+'ToeBase']=turned(l.toe,l.yaw);
 }
 return {...pose,turns};
}

const DOWN={Arm:'ForeArm',ForeArm:'Hand',UpLeg:'Leg',Leg:'Foot'};
export function gait(actor,man){
 const {joints,model}=actor,hips=joints.get('Hips')[0],helpers=skinHelpers(actor),id=new T.Quaternion(),order=[];
 hips.traverse(b=>{if(joints.get(b.name)?.[0]===b)order.push(b)});
 let made;
 function measure(){
  // Directions and places of all joints at rest, in the frame of the model.
  const still=new Map(),place=new Map([[hips,actor.home.clone()]]);
  for(const b of order){
   still.set(b,(still.get(b.parent)||id).clone().multiply(joints.get(b.name)[1]));
   if(b!==hips)place.set(b,b.position.clone().applyQuaternion(still.get(b.parent)).add(place.get(b.parent)));
  }
  const at=name=>place.get(joints.get(name)[0]),cm=(a,b)=>at(a).distanceTo(at(b))*100;
  const ankle=at('LeftFoot'),ball=at('LeftToeBase'),l1=cm('LeftUpLeg','LeftLeg'),l2=cm('LeftLeg','LeftFoot');
  // The left sole, with or without a shoe: the lowest point of every half centimetre from heel to toe.
  const line=ball.clone().sub(ankle).setY(0).normalize(),rows=new Map();let low=Infinity;
  for(const o of model.children)if(o.isSkinnedMesh&&o.visible&&!/^mesh_(hair|costume)/.test(o.name)){
   const {position:p,skinIndex:j,skinWeight:g}=o.geometry.attributes,front=o.skeleton.bones.map(b=>/^LeftToe/.test(b.name));
   if(!j||!g)continue;
   for(let i=0;i<p.count;i++)if(p.getX(i)>0&&p.getY(i)<ankle.y){
    const y=p.getY(i),z=(p.getX(i)-ankle.x)*line.x+(p.getZ(i)-ankle.z)*line.z,key=Math.floor(z*200);
    low=min(low,y);
    if(y>=(rows.get(key)?.y??Infinity))continue;
    let toe=0;for(let n=0;n<4;n++)if(front[j.getComponent(i,n)])toe+=g.getComponent(i,n);
    rows.set(key,{y,z,toe});
   }
  }
  const under=[...rows.values()].map(p=>({y:(p.y-ankle.y)*100,z:p.z*100,toe:p.toe}));
  if(!under.length){low=ankle.y-.07;under.push({y:-7,z:-5,toe:0},{y:-7,z:(ball.z-ankle.z)*100+7,toe:1})}
  const walk=walker(man,{leg:l1+l2,l1,l2,hip:Math.abs(at('LeftUpLeg').x-at('RightUpLeg').x)*100,sole:under,
   ball:hypot(ball.x-ankle.x,ball.z-ankle.z)*100,jointY:(ball.y-ankle.y)*100});
  const middle=at('LeftUpLeg').clone().add(at('RightUpLeg')).multiplyScalar(.5);
  const align=new Map(),down=vec(0,-1,0),path=['Hips','Spine','Spine1','Spine2','Neck','Head'].filter(n=>joints.has(n));
  for(const b of order){
   const m=/^(Left|Right)(Arm|ForeArm|UpLeg|Leg)$/.exec(b.name),start=still.get(b).clone();
   if(m)start.premultiply(new T.Quaternion().setFromUnitVectors(at(m[1]+DOWN[m[2]]).clone().sub(at(b.name)).normalize(),down));
   // Hands keep their place on the forearm, feet their direction on the floor.
   if(/^(Left|Right)Hand$/.test(b.name))start.copy(align.get(b.parent)).multiply(joints.get(b.name)[1]);
   const f=/^(Left|Right)Foot$/.exec(b.name);
   if(f||/ToeBase$/.test(b.name)){const s=b.name.replace(/Foot|ToeBase/,''),d=at(s+'ToeBase').clone().sub(at(s+'Foot'));start.premultiply(turned(0,-Math.atan2(d.x,d.z)/D))}
   align.set(b,start);
  }
  const spine=path.slice(1).map((name,i)=>({name,from:path[i],offset:at(name).clone().sub(at(path[i])).multiplyScalar(100)}));
  return {walk,run:runner(walk),low,middle,pull:actor.home.clone().sub(middle),align,spine,links:path.slice(1,4).map((n,i)=>[n,[.27,.58,1][i]])};
 }
 const own=new Map(),v=vec(0,0,0);
 const play=(fast,phase)=>{
  made??=measure();
  const w=fast?made.run:made.walk,{base,turns}=posture(w,phase,made.links,made.spine);
  hips.position.set(base.x/100+made.middle.x,base.y/100+made.low,base.z/100+made.middle.z).add(v.copy(made.pull).applyQuaternion(turns.Hips));
  for(const b of order){
   const turn=turns[b.name],parent=own.get(b.parent);
   if(!turn){own.set(b,(own.get(b)||new T.Quaternion()).copy(parent||id).multiply(b.quaternion));continue}
   const full=(own.get(b)||new T.Quaternion()).copy(turn).multiply(made.align.get(b));own.set(b,full);
   b.quaternion.copy(parent||id).invert().multiply(full);
  }
  helpers();
 };
 play.refresh=()=>{made=null};
 play.cycle=fast=>{made??=measure();return cycle(fast?made.run:made.walk)};
 return play;
}
