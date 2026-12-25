/* Human Studio Community · © 2026 Bui Cong Nguyen · SolluxLabs.com
 * SPDX-License-Identifier: MPL-2.0 */
// Eyes that live. They jump between the eyes and the mouth of the viewer, look away for a moment and blink with large jumps. The
// lids follow wherever the eyes go, whoever turned them: the slider, "Eye contact", the Family Story or this file. The natural
// face (live-face.js) uses it, so only grown-ups have it.
//
// With the slider for the eyes away from its middle they only blink, and in the T-pose nothing moves by itself. At time 0 everybody looks
// straight ahead, and a movement that repeats ends as it began. All of it comes from the time and the person alone.
import * as T from 'three';
import {routine} from './actions.js';
const {smoothstep:ramp,clamp}=T.MathUtils,RAD=Math.PI/180;
/** As far as eyes turn, in degrees, as in GNM. Down and the person's left are more than zero. */
export const LIMIT={up:15,down:30,out:35,in:30};
/** Somebody who bows the head and still looks at the viewer looks up under the lids. No farther than this, and less the more the lids close:
 *  then at least half of the iris that one sees straight ahead stays in sight. Farther up little but white is left of the eye. */
export const upTo=shut=>12*(1-1.5*clamp(shut,0,2/3));
export const WAYS=['Up','Down','In','Out'],SIDES=['Left','Right'];
const CHAPTER=14,MOST=48,BLINK=.28,SOON=.7,LONG=5.6,mix=(a,b,t)=>a+(b-a)*t;
// What the eyes rest on in a face one metre away: [to the left, down] in degrees.
const FACE=[[1.8,0],[-1.8,0],[0,3.3],[.3,.9]],BETWEEN=FACE[3];
/** A number for each person, so that two people do not move together. */
export const seedOf=name=>{let n=7;for(const c of String(name))n=(n*31+c.charCodeAt(0))%997;return n};
const lidAt=d=>d<0||d>BLINK?0:d<.07?ramp(d,0,.07):1-ramp(d,.1,BLINK);
/** The life of two eyes. `at(t,free,end)` gives {yaw,pitch} in degrees, {blink} and how long the eyes rest here already, {since}. `free`: how far looks away go, 0 for none.
 *  `end`: where a movement ends that repeats. Any time can be asked for, in any order. */
export function eyeLife(seed=0){
 const start=new Float64Array(MOST+1),yaw=new Float32Array(MOST),pitch=new Float32Array(MOST),off=new Uint8Array(MOST),lid=new Uint8Array(MOST),out={yaw:0,pitch:0,blink:0,since:0};let chapter=NaN,count=0,state=0;
 const dice=()=>{state=(state+0x6d2b79f5)|0;let x=Math.imul(state^state>>>15,1|state);x^=x+Math.imul(x^x>>>7,61|x);return ((x^x>>>14)>>>0)/4294967296};
 // Time is cut into chapters. Each one starts from between the eyes, so none has to know the one before.
 function write(c){
  chapter=c;state=Math.imul(c+1009,7919)^Math.imul(seed+1,104729);dice();
  let t=0,spot=3,away=2.6+3*dice(),was=0;count=0;
  while(t<CHAPTER&&count<MOST){
   const i=count++;start[i]=t;lid[i]=0;off[i]=0;
   if(c===0&&!i){yaw[i]=pitch[i]=0;t+=.6+.7*dice();continue}
   if(t>away&&t<CHAPTER-2){
    // People look away to the side, more often a little down than up.
    const side=dice()<.5?-1:1;yaw[i]=side*(9+11*dice());pitch[i]=dice()<.6?2+8*dice():-2-6*dice();off[i]=1;lid[i]=dice()<.6;was=1;t+=.45+.8*dice();away=t+3.2+4.6*dice();continue;
   }
   let next=Math.floor(3*dice());if(next===spot)next=(next+1)%3;spot=next;
   yaw[i]=FACE[spot][0]+.8*(dice()-.5);pitch[i]=FACE[spot][1]+.7*(dice()-.5);lid[i]=dice()<(was?.35:.05);was=0;
   // Mostly short rests, now and then a long one.
   t+=.32+1.9*dice()**1.8;
  }
  start[count]=CHAPTER;
  // Eyes that do not blink for six seconds look like glass. The jump before that gets a blink, and so does the start of each chapter but
  // the first. That one blinks in its first three seconds: many movements are not longer, and begin again.
  let last=c?0:3-LONG;if(c)lid[0]=1;for(let i=1;i<count;i++){if(CHAPTER-start[i]<1)lid[i]=0;else if(start[i+1]-last>LONG&&start[i]-last>1)lid[i]=1;if(lid[i])last=start[i]}
 }
 return {at(t,free=1,end=0){
  const c=Math.floor(t/CHAPTER);if(c!==chapter)write(c);
  const s=t-c*CHAPTER;let i=0;while(i+1<count&&start[i+1]<=s)i++;
  const a=free*off[i]+1-off[i],before=i?free*off[i-1]+1-off[i-1]:1;
  const X=a*yaw[i],Y=a*pitch[i],x=i?before*yaw[i-1]:c?BETWEEN[0]:0,y=i?before*pitch[i-1]:c?BETWEEN[1]:0;
  out.since=s-start[i];
  // A jump takes longer the farther it goes: 25 thousandths of a second, and 2 more for each degree.
  const d=s-start[i],k=ramp(d,0,.025+.0022*Math.hypot(X-x,Y-y));out.yaw=mix(x,X,k)+.1*Math.sin(2.3*t);out.pitch=mix(y,Y,k)+.07*Math.sin(3.1*t);
  out.blink=lid[i]&&free>0&&!(end&&t<=end&&t-d+BLINK>end)?lidAt(d):0;
  if(end&&t<=end){const back=1-ramp(t,end-.05,end);out.yaw*=back;out.pitch*=back}
  return out;
 }};
}
/** Gives the lids for a direction of one eye: up, down, in, out as weights from 0 to 1. `side` is 1 for the left eye. */
export function lidsFor(yaw,pitch,side,out){
 const o=yaw*side;out[0]=clamp(-pitch/LIMIT.up,0,1);out[1]=clamp(pitch/LIMIT.down,0,1);out[2]=clamp(-o/LIMIT.in,0,1);out[3]=clamp(o/LIMIT.out,0,1);return out;
}
/** An eyeball under the skin. GNM has other ones, so its lids would sink into ours. `eye` is the middle that the ball turns around.
 *  `lift` lays a shape of the head on it and takes the skin around along. `turn`: how far the eye is turned in this shape, [down,
 *  to the left] in degrees. It gives how far each of `spots` goes further, and changes the shape. */
export function eyeball(head,balls,eye){
 // The eyeball is not quite round: which way each of its points lies, and how far from the middle. Sorted into boxes by direction.
 const G=8,way=[],far=[],boxes=Array.from({length:G**3},()=>[]),slot=v=>Math.min(G-1,Math.max(0,Math.floor((v+1)*G/2)));
 for(let i=0;i<balls.length;i+=3){
  const x=balls[i]-eye[0],y=balls[i+1]-eye[1],z=balls[i+2]-eye[2];if(Math.abs(x)>.025)continue;const l=Math.hypot(x,y,z);
  boxes[slot(x/l)+G*(slot(y/l)+G*slot(z/l))].push(far.length);way.push(x/l,y/l,z/l);far.push(l);
 }
 // How high a place is above the eyeball, from the three nearest of its points.
 const over=(x,y,z)=>{
  const l=Math.hypot(x,y,z)||1,a=x/l,b=y/l,c=z/l,A=slot(a),B=slot(b),C=slot(c);let d0=9,d1=9,d2=9,i0=0,i1=0,i2=0;
  for(let r=1;r<=G;r++){
   d0=d1=d2=9;
   for(let k=Math.max(0,C-r);k<=Math.min(G-1,C+r);k++)for(let j=Math.max(0,B-r);j<=Math.min(G-1,B+r);j++)for(let i=Math.max(0,A-r);i<=Math.min(G-1,A+r);i++)for(const p of boxes[i+G*(j+G*k)]){
    const d=(way[3*p]-a)**2+(way[3*p+1]-b)**2+(way[3*p+2]-c)**2;
    if(d<d0){d2=d1;i2=i1;d1=d0;i1=i0;d0=d;i0=p}else if(d<d1){d2=d1;i2=i1;d1=d;i1=p}else if(d<d2){d2=d;i2=p}
   }
   // Nothing outside of these boxes can be nearer than this.
   if(d2<(2*r/G)**2)break;
  }
  const u=1/(Math.sqrt(d0)+1e-3),v=1/(Math.sqrt(d1)+1e-3),w=1/(Math.sqrt(d2)+1e-3);return l-(u*far[i0]+v*far[i1]+w*far[i2])/(u+v+w);
 };
 const spots=[],place=[],was=[],CLEAR=2e-4;
 for(let i=0;i<head.length;i+=3){
  const x=head[i]-eye[0],y=head[i+1]-eye[1],z=head[i+2]-eye[2];if(z<.004||Math.hypot(x,y,z)>.024)continue;
  const h=over(x,y,z);if(h<-8e-4)continue;spots.push(i);place.push([x,y,z]);was.push(h);// The others lie behind the eyeball.
 }
 const lack=new Float32Array(spots.length),more=new Float32Array(3*spots.length);
 return {spots,over,lift(shape,[down,left]=[0,0],behind=1e-4){
  const a=down*RAD,b=left*RAD,ca=Math.cos(a),sa=Math.sin(a),cb=Math.cos(b),sb=Math.sin(b),low=[];more.fill(0);
  for(let k=0;k<spots.length;k++){
   lack[k]=0;if(was[k]<-behind)continue;const i=spots[k],[x,y,z]=place[k],X=x+shape[i],Y=y+shape[i+1],Z=z+shape[i+2];
   // The place turns back instead of the eyeball forward.
   const z1=Z*cb+X*sb;lack[k]=Math.max(0,Math.min(was[k],CLEAR)-over(X*cb-Z*sb,Y*ca+z1*sa,z1*ca-Y*sa));if(lack[k])low.push(k);
  }
  low.sort((p,q)=>lack[q]-lack[p]);
  if(low.length)for(let k=0;k<spots.length;k++){
   if(was[k]<-behind)continue;const i=spots[k],[x,y,z]=place[k];let most=0;
   for(const p of low){if(lack[p]<=most)break;const o=place[p];most=Math.max(most,lack[p]*Math.exp(-((o[0]-x)**2+(o[1]-y)**2+(o[2]-z)**2)/1.2e-5))}
   if(!most)continue;const X=x+shape[i],Y=y+shape[i+1],Z=z+shape[i+2],l=Math.hypot(X,Y,Z);more[3*k]=X/l*most;more[3*k+1]=Y/l*most;more[3*k+2]=Z/l*most;
  }
  for(let k=0;k<spots.length;k++)for(let c=0;c<3;c++)shape[spots[k]+c]+=more[3*k+c];
  return more;
 }};
}
/** Lays the lids on the turned eyeball: alone, half way, in two directions at once and half closed. What is missing is added to the
 *  shapes that take part. `fresh` holds the shapes by name. */
export function lidsFit(fresh,ball,side){
 const s=side==='Left'?1:-1,{spots}=ball,sum=new Float32Array(fresh['eyeBlink'+side].length),four=[0,0,0,0];
 const fit=(yaw,pitch,blink)=>{
  lidsFor(yaw,pitch,s,four);const parts=WAYS.map((w,k)=>[fresh['eyeLook'+w+side],four[k]*(1-blink)]).concat([[fresh['eyeBlink'+side],blink]]).filter(p=>p[1]>0);let all=0;
  for(const i of spots)sum[i]=sum[i+1]=sum[i+2]=0;
  for(const [a,w] of parts){all+=w*w;for(const i of spots)for(let c=i;c<i+3;c++)sum[c]+=w*a[c]}
  const more=ball.lift(sum,[pitch,yaw],8e-4);// Some corners lie a little behind it already. They stay as deep as they are.
  for(const [a,w] of parts)for(let k=0;k<spots.length;k++)for(let c=0;c<3;c++)a[spots[k]+c]+=more[3*k+c]*w/all;
 };
 for(const blink of [0,.5])for(const y of [0,-.5,.5,-1,1])for(const p of [0,.5,1,-1])if(y||p||blink)fit(y*(y*s>0?LIMIT.out:LIMIT.in),p*(p>0?LIMIT.down:LIMIT.up),blink);
}
/** The two eyes of a natural face. `set(name,v)` moves a shape of the face, `shut(name)` says how far a lid is closed. */
export function liveEyes(actor,head,seed,set,shut){
 const {joints}=actor,{bones,boneInverses}=head.skeleton,life=eyeLife(seed),turn=new T.Quaternion(),e=new T.Euler(),way=new T.Vector3(),four=[0,0,0,0],glance=[0,0];
 // `level` is how the parent of the eye lies in the calm face. Turns are seen from the face, since every adult's bones lie differently.
 const eyes=SIDES.map((name,i)=>{const [bone,rest]=joints.get(name+'Eye'),level=new T.Quaternion().setFromRotationMatrix(new T.Matrix4().extractRotation(boneInverses[bones.indexOf(bone.parent)])).invert();
  return {bone,side:i?-1:1,out:rest.clone().premultiply(level).invert(),level,back:level.clone().invert(),rest,looks:WAYS.map(w=>'eyeLook'+w+name),blink:'eyeBlink'+name,yaw:0,pitch:0}});
 let time=0,free=0,end=0,move,length=0,pair=false,own=true,awake=true,closed=-Infinity;
 const read=eye=>{turn.copy(eye.level).multiply(eye.bone.quaternion).multiply(eye.out);way.set(0,0,1).applyQuaternion(turn);eye.yaw=Math.atan2(way.x,way.z)/RAD;eye.pitch=-Math.asin(clamp(way.y,-1,1))/RAD};
 const write=eye=>{const o=eye.yaw*eye.side;eye.yaw=clamp(o,-LIMIT.in,LIMIT.out)*eye.side;eye.pitch=clamp(eye.pitch,-LIMIT.up,LIMIT.down);eye.bone.quaternion.copy(eye.back).multiply(turn.setFromEuler(e.set(eye.pitch*RAD,eye.yaw*RAD,0,'YXZ'))).multiply(eye.level).multiply(eye.rest)};
 const below=()=>{for(const eye of eyes){read(eye);const most=upTo(shut(eye.blink));if(eye.pitch<-most){eye.pitch=-most;write(eye)}}};
 const add=({yaw,pitch})=>{if(yaw||pitch)for(const eye of eyes){read(eye);eye.yaw+=yaw;eye.pitch+=pitch;write(eye)}};
 return {
  /** The first thing in each pose. */
  start(t,c){
   if(c.move!==move){move=c.move;const act=routine(move);length=act?.seconds??4;pair=act?.kind==='pair'}
   awake=c.move!=='TPose';own=awake&&!c.gaze;time=t;end=c.face?0:length;free=pair?0:1;
  },
  blink(w,out){
   // The blinks of the caller stay; those of the jumps come on top, but not when the caller has just blinked.
   let jump=0;if(awake){const now=life.at(time,free,end),start=time-now.since;jump=start>=closed&&start<closed+SOON?0:now.blink}
   if(Math.min(w[eyes[0].blink],w[eyes[1].blink])>.5)closed=time;
   for(const eye of eyes)out[eye.blink]=w[eye.blink]=Math.max(w[eye.blink],jump);
  },
  turn(){if(own)add(life.at(time,free,end))},
  // Somebody who holds eye contact looks away less far.
  contact(){if(own)add(life.at(time,pair?0:.5,end));below()},
  /** The same for somebody whose eyes were turned to another person. */
  below,
  /** Lays the lids where the eyes look now. A closing lid leaves the place it has over the turned eye: half closed it is half way. */
  lids(){for(const eye of eyes){read(eye);lidsFor(eye.yaw,eye.pitch,eye.side,four);const open=1-clamp(shut(eye.blink),0,1);for(let k=0;k<4;k++)set(eye.looks[k],four[k]<1e-4?0:four[k]*open)}},
  /** For the Family Story: the small moves around the face of the other one, in radians to the left and up. */
  glance(t){const {yaw,pitch}=life.at(t,.7);glance[0]=yaw*RAD;glance[1]=-pitch*RAD;return glance}
 };
}
