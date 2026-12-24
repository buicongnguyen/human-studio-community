/* Human Studio Community · © 2026 Bui Cong Nguyen · SolluxLabs.com
 * SPDX-License-Identifier: MPL-2.0 */
// Ribbons that fly in other programs too. For a VRM file each ribbon gets a chain of joints with the spring
// settings of VRM 1.0 (VRMC_springBone), and the body gets simple shapes that keep the ribbons outside.
import * as T from 'three';

const {lerp,clamp}=T.MathUtils,round=v=>Math.round(v*1e5)/1e5;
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
 const springs=[],{skeleton}=ribbons[0].mesh,bone=name=>skeleton.bones.findIndex(b=>b.name===name),M=new T.Matrix4();
 for(const {mesh,name,ribbon:{path}} of ribbons){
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
 return {colliders,springs};
}
/** The same in the words of the file format: joints are numbers of nodes. */
export function springExtension(json,{colliders,springs}){
 const index=new Map(json.nodes.map((n,i)=>[n.name,i])),node=name=>{if(!index.has(name))throw Error('Missing '+name);return index.get(name)};
 return {specVersion:'1.0',colliders:colliders.map(c=>({...c,node:node(c.node)})),colliderGroups:[{name:'Body',colliders:colliders.map((_,i)=>i)}],
  springs:springs.map(s=>({...s,joints:s.joints.map(j=>({...j,node:node(j.node)}))}))};
}
