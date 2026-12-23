/* Human Studio Community · © 2026 Bui Cong Nguyen · SolluxLabs.com
 * SPDX-License-Identifier: MPL-2.0 */
import * as T from 'three';
import {shadeSmooth} from './seams.js';

// A tank top is fitted standing. On a chair the thighs lift the shorts through
// its hem, and the back hangs lower than the seat. Lay the lower part of the
// fabric over the shorts once, in the seated pose, and keep it as a second shape.
const REGION=.24,MARGIN=.007,REACH=.022;
export function lapFit(actor,top,layers){
 const {model}=actor,g=top.geometry,{position,normal}=g.attributes;
 const left=model.getObjectByName('LeftUpLeg'),right=model.getObjectByName('RightUpLeg');
 if(!left||!right||!actor.seatedPose)return null;
 const l=actor.joints.get('LeftUpLeg')[1],r=actor.joints.get('RightUpLeg')[1];
 let stand,sit,last=0;
 return seated=>{
  if(!seated&&!last)return;
  const bend=Math.min(l.angleTo(left.quaternion),r.angleTo(right.quaternion));
  const w=seated?T.MathUtils.smoothstep(bend,.82,1.36):0;
  if(w===last)return;
  if(!sit){
   stand=[position.array.slice(),normal.array.slice()];
   const back=actor.seatedPose();
   try{position.array.set(settle(model,top,layers))}finally{back()}
   shadeSmooth(g);
   sit=[position.array.slice(),normal.array.slice()];
  }
  last=w;
  for(const [k,a] of [position,normal].entries()){
   const from=stand[k],to=sit[k];
   if(w===0||w===1)a.array.set(w?to:from);
   else for(let i=0;i<from.length;i++)a.array[i]=from[i]+w*(to[i]-from[i]);
   a.needsUpdate=true;
  }
 };
}
// The matrix that carries one vertex from the bind pose to the current pose.
const part=new T.Matrix4();
function carrier(mesh,i,out){
 const {skinIndex,skinWeight}=mesh.geometry.attributes,{bones,boneInverses}=mesh.skeleton,e=out.elements.fill(0);
 for(let k=0;k<4;k++){
  const w=skinWeight.getComponent(i,k),b=skinIndex.getComponent(i,k);
  if(!w)continue;
  part.multiplyMatrices(bones[b].matrixWorld,boneInverses[b]);
  for(let n=0;n<16;n++)e[n]+=w*part.elements[n];
 }
 return out.multiply(mesh.bindMatrix).premultiply(mesh.bindMatrixInverse);
}
function settle(model,top,layers){
 model.updateMatrixWorld(true);
 const {position,normal}=top.geometry.attributes,rest=position.array,out=rest.slice(),index=top.geometry.index.array;
 let low=Infinity;
 for(let i=1;i<rest.length;i+=3)low=Math.min(low,rest[i]);
 const m=new T.Matrix4(),v=new T.Vector3(),n=new T.Vector3();
 // Everything the fabric rests on, in the seated pose.
 const solid=[];let floor=Infinity;
 for(const [mesh,cloth] of layers){
  const {position:p,normal:d}=mesh.geometry.attributes;
  for(const i of new Set(mesh.geometry.index.array)){
   const y=p.getY(i);
   // The skin higher up is covered, and pressed flat under the shorts.
   if(y>low+(cloth?REGION:0)||y<low-.22||Math.abs(p.getX(i))>.3)continue;
   carrier(mesh,i,m);v.fromBufferAttribute(p,i).applyMatrix4(m);n.fromBufferAttribute(d,i).transformDirection(m);
   solid.push(v.x,v.y,v.z,n.x,n.y,n.z);
   if(cloth)floor=Math.min(floor,v.y);
  }
 }
 // Copies on both sides of a cut in the map move as one point.
 const ids=new Map(),point=[],first=[];
 for(let i=0;i<position.count;i++){
  const key=[0,1,2].map(k=>Math.round(rest[3*i+k]*2e4)).join();
  if(!ids.has(key)){ids.set(key,ids.size);first.push(i)}
  point[i]=ids.get(key);
 }
 const near=first.map(()=>new Set());
 for(let i=0;i<index.length;i++){const a=point[index[i]],b=point[index[i%3===2?i-2:i+1]];if(a!==b){near[a].add(b);near[b].add(a)}}
 const loose=first.map(i=>1-T.MathUtils.smoothstep(rest[3*i+1]-low,REGION*.65,REGION));
 const moving=first.flatMap((i,k)=>loose[k]?[k]:[]);
 const start=new Float32Array(3*first.length),shift=new Float32Array(3*first.length),lists=[];
 for(const k of moving){carrier(top,first[k],m);v.fromArray(rest,3*first[k]).applyMatrix4(m).toArray(start,3*k)}
 // Signed distance to the surface through the closest points, and the way out.
 function outside(k){
  const x=start[3*k]+shift[3*k],y=start[3*k+1]+shift[3*k+1],z=start[3*k+2]+shift[3*k+2];
  let best=Infinity,sum=0,s=0;n.set(0,0,0);
  for(const j of lists[k])best=Math.min(best,(x-solid[j])**2+(y-solid[j+1])**2+(z-solid[j+2])**2);
  for(const j of lists[k]){
   const a=x-solid[j],b=y-solid[j+1],c=z-solid[j+2],w=Math.exp((best-a*a-b*b-c*c)/(REACH*REACH));
   if(w<.002)continue;
   sum+=w;s+=w*(a*solid[j+3]+b*solid[j+4]+c*solid[j+5]);
   n.x+=w*solid[j+3];n.y+=w*solid[j+4];n.z+=w*solid[j+5];
  }
  n.normalize();
  return best>.01?1:s/sum;
 }
 function clear(k){
  const gap=outside(k);
  if(gap<MARGIN)for(let c=0;c<3;c++)shift[3*k+c]+=Math.min(MARGIN-gap,.02)*n.getComponent(c);
  const under=floor+.002-start[3*k+1]-shift[3*k+1];
  if(under>0)shift[3*k+1]+=under;
 }
 for(let pass=0;pass<24;pass++){
  if(pass%6===0)for(const k of moving){
   const x=start[3*k]+shift[3*k],y=start[3*k+1]+shift[3*k+1],z=start[3*k+2]+shift[3*k+2],list=[];
   // Everything up to 3 cm beyond the closest point.
   let best=.0121;
   for(let j=0;j<solid.length;j+=6)best=Math.min(best,(x-solid[j])**2+(y-solid[j+1])**2+(z-solid[j+2])**2);
   const far=(Math.sqrt(best)+.03)**2;
   for(let j=0;j<solid.length;j+=6)if((x-solid[j])**2+(y-solid[j+1])**2+(z-solid[j+2])**2<far)list.push(j);
   lists[k]=list;
  }
  // Neighbours follow, so that a push becomes a soft fold and not a spike.
  if(pass<20){
   const old=shift.slice();
   for(const k of moving)for(let c=0;c<3;c++){
    let s=0;for(const j of near[k])s+=old[3*j+c];
    shift[3*k+c]=loose[k]*(.45*old[3*k+c]+.55*s/near[k].size);
   }
  }
  for(const k of moving)clear(k);
 }
 for(let i=0;i<position.count;i++){
  const k=point[i];
  if(!loose[k])continue;
  carrier(top,i,m).invert();
  v.set(start[3*k]+shift[3*k],start[3*k+1]+shift[3*k+1],start[3*k+2]+shift[3*k+2]).applyMatrix4(m).toArray(out,3*i);
 }
 return out;
}
