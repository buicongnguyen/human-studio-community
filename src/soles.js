/* Human Studio Community · © 2026 Bui Cong Nguyen · SolluxLabs.com
 * SPDX-License-Identifier: MPL-2.0 */
// recorded.js sets the height of a movement from the joints of the ankle and the toes. A tilted shoe then floats or sinks
// up to two centimetres, because its edge is far from the joint. The recordings also have small lifts of up to four
// centimetres where nobody jumps. Here the shoe itself decides: its lowest point stands on the floor, and only a real
// jump leaves it.
import * as T from 'three';
import {routine} from './actions.js';
import {flatFeet} from './flat-feet.js';
import {skinHelpers} from './skin-helpers.js';
const FEET=['LeftFoot','LeftToeBase','RightFoot','RightToeBase'],foot=/^(Left|Right)(Foot|Toe)/;
// Straight down, and down with a tilt to all sides. A point that is furthest out in none of them never touches the floor first.
const ways=[[0,-1,0]];for(const slope of [.18,.4,.8,1.6])for(let i=0;i<16;i++){const a=i*Math.PI/8;ways.push([slope*Math.cos(a),-1,slope*Math.sin(a)])}
/** The few corners of a shoe that can reach the floor first. `points` are the vertices to choose from. */
export function corners(position,points){
 const out=new Set();
 for(const [x,y,z] of ways){let best=-Infinity,at=-1;for(const i of points){const d=x*position[3*i]+y*position[3*i+1]+z*position[3*i+2];if(d>best){best=d;at=i}}if(at>=0)out.add(at)}
 return [...out];
}
const SMALL=.04; // of the height of the hips
/** How high a jump is, from the lift in the recording, both in hip heights. Small ones are errors of measurement; high ones stay. */
export const jump=l=>l>SMALL?l-SMALL*Math.exp((SMALL-l)/SMALL):0;
export function soles(actor){
 const {joints,model}=actor,hips=joints.get('Hips')[0],m=new T.Matrix4(),up=new T.Matrix4();let kept,stamp;
 const worn=()=>model.children.filter(o=>o.isSkinnedMesh&&o.visible&&/^mesh_/.test(o.name)&&!/^mesh_(head|hair|eyes|teeth|tongue|brows|lashes|cornea|under-|jeans|leggings|shorts|tee)/.test(o.name));
 // How high the lowest joint and the lowest corner are, below the hips.
 const seen=new Map(),low=({bones,rows})=>{
  // A shoe also hangs on helper joints beside the foot.
  for(const b of bones)b.updateWorldMatrix(true,false);
  up.copy(hips.parent.matrixWorld).invert();for(const b of bones)seen.set(b,m.multiplyMatrices(up,b.matrixWorld).elements.slice());
  const y=hips.position.y,feet=FEET.map(n=>seen.get(joints.get(n)[0])[13]-y);let sole=Infinity;
  for(const row of rows){let h=0;for(const {bone,weight,at} of row){const e=seen.get(bone);h+=weight*(e[1]*at.x+e[5]*at.y+e[9]*at.z+e[13])}sole=Math.min(sole,h-y)}
  return {feet,sole};
 };
 const measure=()=>{
  const rows=[],a=new T.Vector3();
  for(const o of worn()){
   const g=o.geometry,index=g.attributes.skinIndex,weight=g.attributes.skinWeight,position=g.attributes.position,names=o.skeleton.bones.map(b=>b.name),sides={Left:[],Right:[]};
   for(let i=0;i<position.count;i++){let best=0;for(let k=1;k<4;k++)if(weight.getComponent(i,k)>weight.getComponent(i,best))best=k;const side=foot.exec(names[index.getComponent(i,best)])?.[1];if(side)sides[side].push(i)}
   for(const points of Object.values(sides)){
    const place=new Float32Array(3*position.count);for(const i of points)a.fromBufferAttribute(position,i).toArray(place,3*i);
    for(const i of corners(place,points)){
     const row=[];a.fromBufferAttribute(position,i).applyMatrix4(o.bindMatrix);
     for(let k=0;k<4;k++){const w=weight.getComponent(i,k);if(w<.001)continue;const b=index.getComponent(i,k);row.push({bone:o.skeleton.bones[b],weight:w,at:a.clone().applyMatrix4(o.skeleton.boneInverses[b])})}
     rows.push(row);
    }
   }
  }
  // The same feet at rest, standing flat.
  const list={bones:[...new Set([...FEET.map(n=>joints.get(n)[0]),...rows.flat().map(r=>r.bone)])],rows},now=Array.from(joints.values(),([b])=>[b,b.quaternion.clone()]);for(const [b,q] of joints.values())b.quaternion.copy(q);
  const rest=low(list);for(const [b,q] of now)b.quaternion.copy(q);
  return {list,rest};
 };
 const {playMotion}=actor,moves=new Map(),feet=flatFeet(actor),helpers=skinHelpers(actor);
 // The skin at the ankle hangs on joints that go half the way with the foot.
 const turnFeet=turns=>{feet.apply(turns);helpers()};
 // How much higher or lower the hips belong in the pose that is shown now.
 const missing=()=>{
  const now=low(kept.list),joint=Math.min(...now.feet.map((y,i)=>y-kept.rest.feet[i])),tall=actor.home.y,above=hips.position.y-tall;
  // Somebody who lies or kneels rests on more than the feet: there the recording knows better.
  const lift=Math.max(0,(above+joint)/tall),up=T.MathUtils.smoothstep(hips.position.y/tall,.5,.75);
  // In a file of a visitor somebody can also lie or stand on the hands. The shoes say nothing about the height then.
  return ((lift+(jump(lift)-lift)*up)*tall-(above+now.sole-kept.rest.sole))*(actor.stands??1);
 };
 // One picture alone would let the hips and feet twitch when another corner of the shoe comes first. So the pictures
 // around it have a say too. Each is measured once: first how the feet turn, then how high the turned feet stand.
 const mix=(known,time,each)=>{
  // A file of a visitor that plays once rests in its last picture, so that one counts as well.
  const n=Math.max(1,Math.round(known.once*FPS)),f=time/known.once*n,last=known.single?n:n-1;
  for(let i=Math.ceil(f-3*SOFT);i<=Math.floor(f+3*SOFT);i++)each(known.kind==='dance'?T.MathUtils.euclideanModulo(i,n):T.MathUtils.clamp(i,0,last),Math.exp(-.5*((i-f)/SOFT)**2),n);
 };
 const when=(at,n,once)=>Math.min(at/n*once,once-.001);
 const rowOf=name=>{let r=moves.get(name);if(!r)moves.set(name,r={turns:[],high:[]});return r};
 const turning=(name,known,time)=>{
  const row=rowOf(name),sum=[0,1,2,3].map(()=>new T.Quaternion(0,0,0,0));
  mix(known,time,(at,w,n)=>{
   if(!row.turns[at]){playMotion(name,when(at,n,known.once));row.turns[at]=feet.wanted()}
   row.turns[at].forEach((q,k)=>{const o=sum[k],s=q.w<0?-w:w;o.set(o.x+q.x*s,o.y+q.y*s,o.z+q.z*s,o.w+q.w*s)});
  });
  return sum.map(q=>q.normalize());
 };
 const height=(name,known,time)=>{
  const row=rowOf(name);let sum=0,all=0;
  mix(known,time,(at,w,n)=>{
   if(row.high[at]===undefined){const t=when(at,n,known.once),turns=turning(name,known,t);playMotion(name,t);turnFeet(turns);row.high[at]=missing()}
   sum+=w*row.high[at];all+=w;
  });
  return sum/all;
 };
 actor.playMotion=(name,...more)=>{
  const known=routine(name);if(!known||known.kind==='sign')return playMotion(name,...more);
  const next=actor.stamp+'|'+worn().map(o=>o.uuid+o.geometry.uuid);if(next!==stamp){kept=measure();feet.refresh();stamp=next;moves.clear()}
  if(!kept.list.rows.length)return playMotion(name,...more);
  const time=T.MathUtils.euclideanModulo(more[0],known.once),turns=turning(name,known,time),extra=height(name,known,time);
  playMotion(name,...more);turnFeet(turns);hips.position.y+=extra;
 };
}
const FPS=30,SOFT=1.5; // Pictures in a second, and how many of them are mixed.
