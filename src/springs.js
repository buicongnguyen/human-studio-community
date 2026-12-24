/* Human Studio Community · © 2026 Bui Cong Nguyen · SolluxLabs.com
 * SPDX-License-Identifier: MPL-2.0 */
// Ribbons that fly in other programs too. For a VRM file each ribbon gets a chain of joints with the spring
// settings of VRM 1.0 (VRMC_springBone), and the body gets simple shapes that keep the ribbons outside.
import * as T from 'three';
import {lay} from './ribbons.js';

const {lerp,clamp}=T.MathUtils,round=v=>Math.round(v*1e5)/1e5,M=new T.Matrix4();
// A ribbon that is held in the middle has two free ends. What lies between the hands stays with the body:
// a chain of VRM has one fixed end only.
export function freeEnds(path){
 const pins=path.map((q,i)=>q.pin?i:-1).filter(i=>i>=0),out=[],from=pins[0],to=pins.at(-1);
 if(from>0)out.push(Array.from({length:from+1},(_,k)=>from-k));
 if(to<path.length-1)out.push(Array.from({length:path.length-to},(_,k)=>to+k));
 return out;
}
/** Turn the resting ribbons of an export rig into chains. Gives the springs by joint name, or null. */
export function springRig(actor,every=2){
 const ribbons=actor.costume?.ribbons?.()??[];if(!ribbons.length)return null;
 const springs=[],chains=[],{skeleton}=ribbons[0].mesh,bone=name=>skeleton.bones.findIndex(b=>b.name===name);
 for(const {mesh,name,ribbon} of ribbons){
  const {path}=ribbon;
  const bones=[...skeleton.bones],inverses=[...skeleton.boneInverses],{skinIndex,skinWeight}=mesh.geometry.attributes;
  for(const [e,rows] of freeEnds(path).entries()){
   // Joints on every second point, and always one at the end.
   const at=[];for(let k=0;k<rows.length-1;k+=every)at.push(k);
   if(rows.length-1-at.at(-1)<every)at.pop();
   at.push(rows.length-1);
   const holder=bone(path[rows[0]].bones[0][0]),first=bones.length,title='Ribbon_'+name+(e?'_b':'')+'_',joints=[];
   let parent=skeleton.bones[holder];
   for(const [n,k] of at.entries()){
    const q=path[rows[k]],b=new T.Bone();b.name=title+String(n+1).padStart(2,'0');
    if(n)b.position.subVectors(q.at,path[rows[at[n-1]]].at);
    else{M.makeTranslation(q.at).premultiply(skeleton.boneInverses[holder]).decompose(b.position,b.quaternion,b.scale);b.scale.setScalar(1);b.hangs=true}
    parent.add(b);parent=b;bones.push(b);inverses.push(new T.Matrix4().makeTranslation(-q.at.x,-q.at.y,-q.at.z));
    const d=k/(rows.length-1);
    joints.push({node:b.name,hitRadius:.012,stiffness:round(lerp(.42,.1,Math.min(1,1.6*d))),gravityPower:round(lerp(.1,.16,d)),gravityDir:[0,-1,0],dragForce:.28});
   }
   // A row turns with the joint above it, with a soft change at each joint. The last joint only marks the end.
   for(const [k,row] of rows.entries()){
    if(!k)continue;
    const n=clamp(at.findLastIndex(x=>x<=k),0,at.length-2),d=(k-at[n])/(at[n+1]-at[n]),near=d<.5?n-1:n+1,share=near<0||near>at.length-2?0:Math.abs(.5-d);
    for(let c=0;c<3;c++){const i=3*row+c;skinIndex.setXYZW(i,first+n,share?first+near:0,0,0);skinWeight.setXYZW(i,1-share,share,0,0)}
   }
   chains.push({ribbon,bones:bones.slice(first),points:at.map(k=>rows[k])});
   springs.push({name:title.slice(0,-1),joints,colliderGroups:[0]});
  }
  mesh.bind(new T.Skeleton(bones,inverses),mesh.bindMatrix);
 }
 // The body, from the same measures that the ribbons on screen use. Places count from the joint itself.
 const {bars,rings,cz}=actor.costume.kit().obstacles(),colliders=[],put=(name,from,to,r)=>{const inv=skeleton.boneInverses[bone(name)],a=from.clone().applyMatrix4(inv),b=to.clone().applyMatrix4(inv);colliders.push({node:name,shape:{capsule:{offset:a.toArray().map(round),radius:round(r),tail:b.toArray().map(round)}}})};
 for(const b of bars)put(b.bone,b.from,b.to,b.r);
 // The trunk is wide and flat: bars from side to side.
 const N=rings.rows[0].length;
 for(const {bone:name,y0,y1} of rings.parts)for(const f of name==='Hips'?[.62,.9]:[.12,.45,.75]){
  const y=lerp(y0,y1,f),r=rings.rows[clamp(Math.round((y-rings.low)/rings.step),0,rings.rows.length-1)],back=r[N/2],front=r[0],deep=Math.min(.16,(back+front)/2),wide=Math.max(0,Math.max(r[N/4],r[3*N/4])-deep),z=cz-back+deep;
  put(name,new T.Vector3(-wide,y,z),new T.Vector3(wide,y,z),deep);
 }
 return {colliders,springs,chains};
}
/** The flight of the ribbons for a file with a motion. After each pose, `follow(dt)` turns the joints of the chains
 *  towards the points that fly on screen, and `rest()` puts them back. */
export function ribbonFlight(actor,chains){
 const home=chains.map(c=>c.bones.map(b=>b.quaternion.clone())),X=new T.Vector3(),Y=new T.Vector3(),Z=new T.Vector3(),up=new T.Quaternion(),flies=new Map();
 // The frame of a piece: along the band, and across it.
 const frame=(points,sides,i,k,out)=>{X.subVectors(points[k],points[i]).normalize();Z.crossVectors(X,sides[i]).normalize();Y.crossVectors(Z,X);return out.setFromRotationMatrix(M.makeBasis(X,Y,Z))};
 // Which side of a band is its front does not matter on screen, but a joint must not turn over. So the width goes on
 // from the last picture and only leans towards the one on screen.
 const kept=chains.map(c=>c.bones.map(()=>null));
 const calm=(now,i,k,seen)=>{
  X.subVectors(now.points[k],now.points[i]).normalize();
  const w=Z.copy(now.sides[i]);if(!seen)return w.clone();
  if(w.dot(seen)<0)w.negate();
  seen.addScaledVector(X,-seen.dot(X)).normalize().lerp(w,.2);return seen.addScaledVector(X,-seen.dot(X)).normalize();
 };
 const rest=chains.map(({ribbon,points})=>{
  const at=ribbon.path.map(q=>q.at),sides=at.map(()=>new T.Vector3());lay(ribbon,at,ribbon.side,0,new Float32Array(9*at.length),sides);
  return points.slice(0,-1).map((i,n)=>frame(at,sides,i,points[n+1],new T.Quaternion()).invert());
 });
 return {
  follow(dt){
   actor.costume.flow(dt);
   if(!flies.size)for(const r of actor.costume.ribbons())flies.set(r.ribbon,r.fly());
   for(const [i,{ribbon,bones,points}] of chains.entries()){
    const now=flies.get(ribbon),sides=[];
    for(let n=0;n<bones.length-1;n++){
     const b=bones[n];b.parent.updateWorldMatrix(true,false);
     const wide=kept[i][n]=calm(now,points[n],points[n+1],kept[i][n]);sides[points[n]]=wide;
     frame(now.points,sides,points[n],points[n+1],b.quaternion).multiply(rest[i][n]).premultiply(b.parent.getWorldQuaternion(up).invert());
     b.updateMatrixWorld(true);
    }
   }
  },
  /** Put the joints back, and forget the flight. */
  rest(){for(const k of kept)k.fill(null);chains.forEach((c,i)=>c.bones.forEach((b,n)=>b.quaternion.copy(home[i][n])));actor.costume.rest()}
 };
}
/** The same in the words of the file format: joints are numbers of nodes. */
export function springExtension(json,{colliders,springs}){
 const index=new Map(json.nodes.map((n,i)=>[n.name,i])),node=name=>{if(!index.has(name))throw Error('Missing '+name);return index.get(name)};
 return {specVersion:'1.0',colliders:colliders.map(c=>({...c,node:node(c.node)})),colliderGroups:[{name:'Body',colliders:colliders.map((_,i)=>i)}],
  springs:springs.map(s=>({...s,joints:s.joints.map(j=>({...j,node:node(j.node)}))}))};
}
