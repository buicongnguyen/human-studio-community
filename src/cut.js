/* Human Studio Community · © 2026 Bui Cong Nguyen · SolluxLabs.com
 * SPDX-License-Identifier: MPL-2.0 */
// Scissors for clothes. A garment keeps its complete shape in the background, where it is fitted to the body.
// What is worn is cut from it: every new point on a cut lies on an edge and remembers the two points beside it.
import * as T from 'three';
import {bounds} from './body.js';

/** Keep the part of a garment where all `fields` (one number for each point) are positive. */
export function cutGarment(source,fields){
 const base=source.attributes,n=base.position.count,born=[],values=fields.map(f=>Array.from(f));
 let faces=Array.from(source.index.array);
 for(const value of values){
  const next=[],made=new Map();
  const between=(a,b)=>{
   if(a>b)[a,b]=[b,a];
   const key=a+'/'+b;
   if(!made.has(key)){const t=value[a]/(value[a]-value[b]);made.set(key,n+born.length);born.push([a,b,t]);for(const v of values)v.push(v[a]+(v[b]-v[a])*t);value[value.length-1]=0}
   return made.get(key);
  };
  for(let i=0;i<faces.length;i+=3){
   const tri=faces.slice(i,i+3),ring=[];
   for(let k=0;k<3;k++){const a=tri[k],b=tri[(k+1)%3],A=value[a]>=0,B=value[b]>=0;if(A)ring.push(a);if(A!==B&&value[a]!==0&&value[b]!==0)ring.push(between(a,b))}
   for(let k=2;k<ring.length;k++)next.push(ring[0],ring[k-1],ring[k]);
  }
  faces=next;
 }
 // Only the points in use, in a new order.
 const slot=new Map(),order=[];
 for(const i of faces)if(!slot.has(i)){slot.set(i,order.length);order.push(i)}
 const geo=new T.BufferGeometry(),count=order.length;geo.setIndex(new T.BufferAttribute(Uint16Array.from(faces,i=>slot.get(i)),1));
 const all=(name,size)=>{
  const a=base[name],out=new Float32Array((n+born.length)*size);
  return ()=>{for(let i=0;i<n;i++)for(let k=0;k<size;k++)out[size*i+k]=a.getComponent(i,k);
   born.forEach(([a,b,t],j)=>{for(let k=0;k<size;k++)out[size*(n+j)+k]=out[size*a+k]+(out[size*b+k]-out[size*a+k])*t});return out};
 };
 const read={position:all('position',3),normal:all('normal',3)},put=(name,values,size)=>{
  const to=geo.attributes[name]?.array||new Float32Array(count*size);
  order.forEach((i,j)=>{for(let k=0;k<size;k++)to[size*j+k]=values[size*i+k]});
  if(geo.attributes[name])geo.attributes[name].needsUpdate=true;else geo.setAttribute(name,new T.BufferAttribute(to,size));
 };
 put('uv',all('uv',2)(),2);
 // The joints of a new point are those of both sides.
 const skin=Array.from({length:n},(_,i)=>[0,1,2,3].map(k=>[base.skinIndex.getComponent(i,k),base.skinWeight.getComponent(i,k)]));
 for(const [a,b,t] of born){
  const sum=new Map();for(const [from,w] of [[a,1-t],[b,t]])for(const [bone,v] of skin[from])if(v*w)sum.set(bone,(sum.get(bone)||0)+v*w);
  const four=[...sum].sort((x,y)=>y[1]-x[1]).slice(0,4),total=four.reduce((s,x)=>s+x[1],0);
  skin.push([0,1,2,3].map(k=>four[k]?[four[k][0],four[k][1]/total]:[0,0]));
 }
 geo.setAttribute('skinIndex',new T.BufferAttribute(Uint16Array.from(order.flatMap(i=>skin[i].map(v=>v[0]))),4));
 geo.setAttribute('skinWeight',new T.BufferAttribute(Float32Array.from(order.flatMap(i=>skin[i].map(v=>v[1]))),4));
 const follow=()=>{put('position',read.position(),3);put('normal',read.normal(),3);bounds(geo)};
 follow();
 return {geo,follow};
}
