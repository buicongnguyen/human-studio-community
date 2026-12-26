/* Human Studio Community · © 2026 Bui Cong Nguyen · SolluxLabs.com
 * SPDX-License-Identifier: MPL-2.0 */
// From the skeleton of a file to a movement of the Studio. What counts is how far each joint turns away from a person who
// stands straight, seen in the frame of the body: with up, ahead and left. So the length of the bones, the unit, the axis
// that points up, the names, the way the joints are turned at rest and a T-pose or an A-pose make no difference.
import {Matrix4} from 'three/src/math/Matrix4.js';
import {Quaternion} from 'three/src/math/Quaternion.js';
import {Vector3} from 'three/src/math/Vector3.js';
import {byName,byShape,FINGERS} from './bones.js';
import {upOf,ground} from './ground.js';
import {BODY,FPS,MOST} from './file.js';
import {trouble} from './trouble.js';
const Q=Quaternion,V=Vector3,UP=new V(0,1,0),SIDES=['Left','Right'],DEG=Math.PI/180;
const NEED=['Hips',...SIDES.flatMap(s=>['UpLeg','Leg','Foot','Arm','ForeArm'].map(n=>s+n))],FEET=SIDES.flatMap(s=>[s+'Foot',s+'ToeBase']);
const bend=(a,b,c)=>b.clone().sub(a).angleTo(c.clone().sub(b));

/** How a person stands: which way is up, how far that is from standing straight, and the frame of the body. `odd` is a skeleton
 *  that nobody can stand in, although trunk and legs are straight: all its bones lie along one line, also the feet and shoulders. */
export function stance(at){
 const mid=(a,b)=>at(a).clone().add(at(b)).multiplyScalar(.5),hips=mid('LeftUpLeg','RightUpLeg'),torso=mid('LeftArm','RightArm').sub(hips),legs=hips.clone().sub(mid('LeftFoot','RightFoot'));
 if(!torso.lengthSq()||!legs.lengthSq())return null;
 torso.normalize();legs.normalize();
 const body=torso.clone().add(legs),big=body.toArray().map(Math.abs),up=new V(),axis=big.indexOf(Math.max(...big));up.setComponent(axis,Math.sign(body.getComponent(axis))||1);
 const level=v=>v.addScaledVector(up,-v.dot(up)).normalize(),wide=level(at('LeftUpLeg').clone().sub(at('RightUpLeg'))),across=level(at('LeftArm').clone().sub(at('RightArm')));
 const left=wide.clone().add(across);if(left.length()<.5)return null;left.normalize();
 const lean=Math.max(torso.angleTo(up),legs.angleTo(up)),knees=SIDES.reduce((s,n)=>s+bend(at(n+'UpLeg'),at(n+'Leg'),at(n+'Foot')),0),elbows=at('LeftHand')&&at('RightHand')?SIDES.reduce((s,n)=>s+bend(at(n+'Arm'),at(n+'ForeArm'),at(n+'Hand')),0):0;
 const ahead=left.clone().cross(up),turn=new Q().setFromRotationMatrix(new Matrix4().makeBasis(left,up,ahead)).invert();
 const out=(a,b)=>at(a)&&at(b)?at(b).clone().sub(at(a)).normalize():null,odd=SIDES.some((s,k)=>{const toe=out(s+'Foot',s+'ToeBase'),side=out(s+'Shoulder',s+'Arm');return toe&&Math.abs(toe.dot(up))>.9||side?.lengthSq()&&side.dot(left)*(k?-1:1)<.3});
 return {lean,knees,odd,torso,cost:torso.angleTo(up)+legs.angleTo(up)+.5*knees+wide.angleTo(across)+.15*elbows,up,ahead,turn};
}
/** Nobody stands quite straight in a picture of a movement. Trunk and legs are set upright, the neck leans a little ahead, and the
 *  feet are flat and point ahead. The arms may stay where they are: their direction is known. */
function straighten({kept,up,ahead,torso}){
 const q=new Q().setFromUnitVectors(torso,up),was=new Map(Array.from(kept,([r,[p]])=>[r,p.clone()]));let leg=0;
 for(const [r,[,o]] of kept)if(/^(Hips|#.*|.*Shoulder)$/.test(r))o.premultiply(q);
 // Turns joint `a` until the way to `b` is the wanted one, and moves `b` there. The way back is how far that is.
 const set=(a,b,aim)=>{
  if(!was.has(a)||!was.has(b))return 0;
  const way=was.get(b).clone().sub(was.get(a)),size=way.length();if(!size)return 0;
  const to=aim(size).normalize();kept.get(a)[1].premultiply(q.setFromUnitVectors(way.normalize(),to));kept.get(b)[0].copy(kept.get(a)[0]).addScaledVector(to,size);return size;
 };
 const down=()=>up.clone().negate(),flat=size=>ahead.clone().addScaledVector(up,-Math.min(.7,.052*leg/size));
 set('Neck','Head',()=>ahead.clone().addScaledVector(up,3));
 for(const s of SIDES){leg=set(s+'UpLeg',s+'Leg',down)+set(s+'Leg',s+'Foot',down);if(set(s+'Foot',s+'ToeBase',flat))kept.get(s+'ToeBase')[1].premultiply(q)}
}
const heading=(q,out=new Q())=>{out.set(0,q.y,0,q.w);return out};
export function takeFrom(source,clip){
 const {nodes}=source,order=sorted(nodes),q=nodes.map(n=>n.q.clone()),p=nodes.map(n=>n.p.clone()),turn=nodes.map(()=>new Q()),place=nodes.map(()=>new V()),size=nodes.map(()=>new V(1,1,1));
 const solve=list=>{
  for(const i of list){
   const {parent:u,s}=nodes[i];
   if(u<0){turn[i].copy(q[i]);place[i].copy(p[i]);size[i].copy(s);continue}
   place[i].copy(p[i]).multiply(size[u]).applyQuaternion(turn[u]).add(place[u]);turn[i].multiplyQuaternions(turn[u],q[i]);size[i].multiplyVectors(size[u],s);
  }
 };
 const show=(t,list=order)=>{clip.pose(t,q,p);solve(list)};
 solve(order);
 const still={turn:turn.map(o=>o.clone()),place:place.map(o=>o.clone())};
 const person=known(source)||byName(nodes)||byName(nodes,true)||shape();
 if(!person||!NEED.every(n=>person.map.has(n))||!person.map.has('Head')&&!person.map.has('Neck'))throw trouble('bones');
 // In a BVH every joint can travel. The way of the body is in the ones down to the hips.
 clip.hips?.(person.map.get('Hips'));
 const {map,spine}=person,roles=[...map.keys()],list=new Set();
 for(let i of [...map.values(),...spine])for(;i>=0&&!list.has(i);i=nodes[i].parent)list.add(i);
 const used=order.filter(i=>list.has(i));

 // Every picture as turns and places.
 const n=Math.min(MOST*FPS,Math.max(15,Math.round(clip.seconds*FPS))),turns=new Map(),spots=new Map(),kept=[...roles.map(r=>[r,map.get(r)]),...spine.map((i,k)=>['#'+k,i])];
 for(const [r] of kept){turns.set(r,new Float32Array(4*(n+1)));spots.set(r,new Float32Array(3*(n+1)))}
 for(let i=0;i<=n;i++){show(Math.min(clip.seconds,i/FPS),used);for(const [r,k] of kept){turn[k].toArray(turns.get(r),4*i);place[k].toArray(spots.get(r),3*i)}}
 for(const l of [...turns.values(),...spots.values()])if(!l.every(Number.isFinite))throw trouble('numbers');
 const spot=(r,i,out=new V())=>out.fromArray(spots.get(r),3*i),turned=(r,i,out=new Q())=>out.fromArray(turns.get(r),4*i);

 // The person who stands straight: the pose at rest, or where the skin was bound. Some recordings have a skeleton that is
 // folded up at rest, or all in one line. Then the straightest picture of the movement has to do.
 const refs=[],add=(at,rot,same)=>{const s=roles.every(r=>at(r)||!NEED.includes(r))&&stance(at);if(s&&s.lean<35*DEG)refs.push({...s,at,rot,same})};
 add(r=>map.has(r)?still.place[map.get(r)]:undefined,r=>still.turn[r[0]==='#'?spine[r.slice(1)]:map.get(r)],true);
 if(source.bind&&[...map.values(),...spine].every(i=>source.bind.has(i))){
  const seen=new Map([...source.bind].map(([i,m])=>{const a=new V(),b=new Q(),c=new V();m.decompose(a,b,c);return [i,[a,b]]}));
  add(r=>seen.get(map.get(r))?.[0],r=>seen.get(r[0]==='#'?spine[r.slice(1)]:map.get(r))[1],false);
 }
 refs.sort((a,b)=>a.cost-b.cost);let ref=refs.find(s=>!s.odd);
 if(!ref){
  // Somebody who only crouches or sits has none. Arms and legs are known by their direction, so a bent picture is good enough.
  const straight=(lean,knees)=>{let best=null;for(let i=0;i<=n;i++){const s=stance(r=>turns.has(r)?spot(r,i):undefined);if(!s||s.lean>lean*DEG||s.knees>knees*DEG)continue;s.cost+=(s.up.y>.9?0:s.up.z>.9?.3:2)+(s.odd?1:0);if(!best||s.cost<best.cost)best={...s,i}}return best},best=straight(20,70)||straight(65,360);
  if(!best&&!refs.length)throw trouble('stand');
  // A copy, because the pictures are turned to the front below.
  if(best){const kept=new Map(Array.from(turns.keys(),r=>[r,[spot(r,best.i).clone(),turned(r,best.i).clone()]]));ref={...best,same:true,kept,at:r=>kept.get(r)?.[0],rot:r=>kept.get(r)[1]}}
  // Nobody stands in it. Arms and legs are still right.
  else ref=refs[0];
 }
 // Names on the wrong side would bend the knees backwards. The toes show it.
 if(map.has('LeftToeBase')&&map.has('RightToeBase')&&SIDES.every(s=>{const d=ref.at(s+'ToeBase').clone().sub(ref.at(s+'Foot'));d.addScaledVector(ref.up,-d.dot(ref.up));return d.normalize().dot(ref.ahead)<-.5})){
  if(source.swapped)throw trouble('stand');
  return takeFrom({...source,swapped:true,human:{map:new Map([...map].map(([r,i])=>[r.replace(/^(Left|Right)/,s=>s==='Left'?'Right':'Left'),i])),spine,guessed:person.guessed,people:person.people}},clip);
 }
 if(ref.kept)straighten(ref);
 // The height of the hips of a person who stands, from the length of the legs.
 const leg=SIDES.reduce((s,k)=>s+spot(k+'UpLeg',0).distanceTo(spot(k+'Leg',0))+spot(k+'Leg',0).distanceTo(spot(k+'Foot',0)),0)/2;
 const low=ref.at('LeftUpLeg').clone().add(ref.at('RightUpLeg')).multiplyScalar(.5),own=SIDES.reduce((s,k)=>s+ref.at(k+'UpLeg').distanceTo(ref.at(k+'Leg'))+ref.at(k+'Leg').distanceTo(ref.at(k+'Foot')),0)/2;
 const tall=leg*(1+Math.max(-.2,Math.min(.4,ref.at('Hips').clone().sub(low).dot(ref.up)/own)))*1.09;if(!(tall>0))throw trouble('bones');
 // From the space of the file to the space of the body. Where the skin was bound can be another space than the movement, and
 // a skeleton can lie at rest while the person stands.
 const rest=ref.same?ref.up:UP,up=upOf({n,rest,spot,joints:roles,leg,fps:FPS,sure:source.kind!=='bvh'}),same=up.dot(rest)>.9,space=!same?new Q().setFromUnitVectors(up,UP):ref.same?ref.turn:new Q(),dir=(a,b)=>{const [x,y]=[ref.at(a),ref.at(b)];if(!x||!y)return null;const d=y.clone().sub(x);return d.lengthSq()>1e-14?d.normalize().applyQuaternion(ref.turn):null};
 const t=new Q(),back=new Q();
 for(const [r] of kept){back.copy(ref.turn).multiply(ref.rot(r)).normalize().invert();const l=turns.get(r);for(let i=0;i<=n;i++)t.fromArray(l,4*i).premultiply(space).multiply(back).normalize().toArray(l,4*i)}
 const v=new V();for(const l of spots.values())for(let i=0;i<=n;i++)v.fromArray(l,3*i).applyQuaternion(space).toArray(l,3*i);

 // To the front. Recordings start in any direction. Somebody who stands a little to the side in a game file does it on purpose.
 const mean=(from,to)=>{const m=new Q(0,0,0,0);for(let i=from;i<=to;i++){heading(turned('Hips',i,t),back);const s=m.dot(back)<0?-1:1;m.set(0,m.y+s*back.y,0,m.w+s*back.w)}return {q:m,sure:m.length()/(to-from+1)}};
 const begin=mean(0,Math.min(n,15));let front=mean(0,n);if(front.sure<.6)front=begin;
 if(front.q.length()>1e-6){
  front.q.normalize();const away=q=>{const yaw=2*Math.abs(Math.atan2(q.y,q.w));return Math.min(yaw,2*Math.PI-yaw)};
  if(source.kind==='bvh'||!same?away(front.q)>1*DEG:Math.min(away(front.q),away(begin.q))>60*DEG){front.q.invert();for(const l of turns.values())for(let i=0;i<=n;i++)t.fromArray(l,4*i).premultiply(front.q).toArray(l,4*i);for(const l of spots.values())for(let i=0;i<=n;i++)v.fromArray(l,3*i).applyQuaternion(front.q).toArray(l,3*i)}
 }

 const feet=FEET.filter(r=>spots.has(r)),chain=spine.map((_,k)=>'#'+k),first=chain[0]??'Hips',top=chain.at(-1)??'Hips';
 const {over,lift:high,whole}=ground({n,tall,feet,fps:FPS,y:(r,i)=>spots.get(r)[3*i+1],turned,parts:new Map([...roles.map(r=>[r,r]),['Spine2',top]])});
 const hips=spots.get('Hips'),span=k=>{let a=Infinity,b=-Infinity;for(let i=k;i<hips.length;i+=3){a=Math.min(a,hips[i]);b=Math.max(b,hips[i])}return (b-a)/tall};
 // Without a way of the hips in the file, bent legs would lift the feet. The lowest part stays on the floor then.
 const lift=span(1)<.003?high.map(()=>0):high,move=[];
 for(let i=0;i<=n;i++)for(let k=0;k<3;k++)move.push((hips[3*i+k]-(k===1?0:hips[k]))/tall);
 // Somebody who walks on the spot: the foot on the floor moves all the time. It must not be held there.
 const speed=[];for(let i=1;i<=n;i++){const r=feet.reduce((a,b)=>over(b,i)<over(a,i)?b:a);if(over(r,i)<.05)speed.push(Math.hypot(spots.get(r)[3*i]-spots.get(r)[3*i-3],spots.get(r)[3*i+2]-spots.get(r)[3*i-1])/tall*FPS)}
 speed.sort((a,b)=>a-b);const free=speed.length>5&&speed[speed.length>>1]>.45&&Math.max(span(0),span(2))<.5;

 // Feet are level while they stand. In some files they are not at rest.
 for(const r of feet){
  const u=new V(),l=turns.get(r);let count=0;
  for(let i=0;i<=n;i++)if(over(r,i)<.02){u.add(v.copy(UP).applyQuaternion(t.fromArray(l,4*i).invert()));count++}
  const sure=u.length()/count,angle=count?u.angleTo(UP):0;
  if(count>4&&sure>.96&&angle>4*DEG&&angle<32*DEG){back.setFromUnitVectors(UP,u.normalize());for(let i=0;i<=n;i++)t.fromArray(l,4*i).multiply(back).toArray(l,4*i)}
 }
 // Parts that the file does not have take their turn from the neighbours.
 const between=(a,b,k)=>{const [x,z]=[turns.get(a),turns.get(b)],out=new Float32Array(x.length);for(let i=0;i<=n;i++)t.fromArray(x,4*i).slerp(back.fromArray(z,4*i),k).toArray(out,4*i);return out};
 const far=[0];
 chain.slice(1).forEach((r,k)=>far.push(far[k]+spot(r,0).distanceTo(spot(chain[k],0))));
 const rows={Spine:chain.length>1?turns.get(first):between('Hips',top,.4),Spine1:chain.length>2?turns.get(chain.reduce((a,b,k)=>Math.abs(far[k]-far.at(-1)/2)<Math.abs(far[chain.indexOf(a)]-far.at(-1)/2)?b:a)):between(chain.length>1?first:'Hips',top,chain.length>1?.5:.7),Spine2:turns.get(top)};
 for(const [r,l] of Object.entries(rows))turns.set(r,l);
 if(!turns.has('Head'))turns.set('Head',turns.get('Neck'));if(!turns.has('Neck'))turns.set('Neck',between('Spine2','Head',.5));
 for(const s of SIDES)for(const [r,from] of [['Shoulder','Spine2'],['Hand',s+'ForeArm'],['ToeBase',s+'Foot']])if(!turns.has(s+r))turns.set(s+r,turns.get(from));

 const next={},palm={},fingers=SIDES.filter(s=>map.has(s+'HandIndex1')).flatMap(s=>FINGERS.flatMap(f=>[1,2,3].map(k=>s+'Hand'+f+k).filter(r=>turns.has(r))));
 const points=(a,b)=>{const d=dir(a,b);if(d)next[a]=d.toArray().map(x=>Math.round(x*1e4)/1e4)};
 for(const s of SIDES){
  for(const [a,b] of [['Arm','ForeArm'],['ForeArm','Hand'],['UpLeg','Leg'],['Leg','Foot']])points(s+a,s+b);
  if(!map.has(s+'HandIndex1'))continue;
  points(s+'Hand',s+'HandMiddle1');for(const f of FINGERS)for(const k of [1,2])points(s+'Hand'+f+k,s+'Hand'+f+(k+1));
  const d=dir(s+'HandIndex1',s+'HandPinky1');if(d&&next[s+'Hand'])palm[s+'Hand']=d.toArray().map(x=>Math.round(x*1e4)/1e4);
 }
 const joints=[...BODY,...fingers],out=new Float32Array(4*(n+1)*joints.length);
 joints.forEach((r,j)=>{
  const l=turns.get(r),o=4*(n+1)*j;out.set(l,o);
  // The same turn has two signs. Neighbours stay on one side, so that they can be blended.
  for(let i=4;i<l.length;i+=4){let s=0;for(let k=0;k<4;k++)s+=out[o+i+k]*out[o+i+k-4];if(s<0)for(let k=0;k<4;k++)out[o+i+k]*=-1}
 });
 const gap=BODY.reduce((s,r)=>{const l=turns.get(r);return s+t.fromArray(l,0).angleTo(back.fromArray(l,4*n))},0)/BODY.length,way=i=>Math.hypot(move[3*i]-move[0],move[3*i+2]-move[2]);
 let walk=0;for(let i=0;i<=n;i++)walk=Math.max(walk,way(i));
 return {frames:n,joints,fingers:fingers.length>0,next,...(Object.keys(palm).length?{palm}:{}),free,whole,walk,move,lift,turns:out,loop:n>=15&&clip.seconds>.4&&gap<14*DEG&&(way(n)<.25||free),
  // Said on the card.
  notes:[...(clip.more||clip.seconds>MOST+.05?['cut']:[]),...(person.guessed?['guessed']:[]),...(person.people>1?['people']:[])]};

 // Unknown names: look at the pose at rest, then at a few pictures of the movement.
 function shape(){
  const times=Array.from({length:Math.min(40,Math.max(1,Math.round(clip.seconds*4)))},(_,i,l)=>clip.seconds*i/40),knees=(a,b)=>{
   let sum=0,all=0;const line=new V(),out=new V();
   for(const s of times){
    show(s);const wide=place[a[0]].clone().sub(place[b[0]]);
    for(const [h,k,f] of [a,b]){line.copy(place[h]).sub(place[f]);out.copy(place[k]).sub(place[f]);const w=line.lengthSq();if(!w)continue;out.addScaledVector(line,-out.dot(line)/w);if(out.lengthSq()<w*.0036)continue;const c=out.dot(wide.clone().cross(line))/(wide.length()*line.length());sum+=c;all+=Math.abs(c)}
   }
   return all&&Math.abs(sum)>.6*all?sum/all:0;
  };
  let found=byShape(nodes,still.place,knees);
  for(let i=0;!found&&i<times.length;i+=8){show(times[i]);found=byShape(nodes,place.map(o=>o.clone()),knees)}
  return found;
 }
}
const known=({human})=>human&&NEED.every(n=>human.map.has(n))?{guessed:false,people:1,...human}:null;
/** Parents come before children. */
function sorted(nodes){
 const kids=nodes.map(()=>[]),out=[];nodes.forEach((n,i)=>{if(n.parent>=0)kids[n.parent].push(i)});
 const open=nodes.flatMap((n,i)=>n.parent<0?[i]:[]);while(open.length){const i=open.pop();out.push(i);open.push(...kids[i])}
 if(out.length!==nodes.length)throw trouble('damaged');return out;
}
