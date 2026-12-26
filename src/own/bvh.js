/* Human Studio Community · © 2026 Bui Cong Nguyen · SolluxLabs.com
 * SPDX-License-Identifier: MPL-2.0 */
// BVH: a text file with a skeleton, then one line of numbers for each picture. It is read from the bytes, because the
// text of a long recording would need twice the memory.
import {Quaternion} from 'three/src/math/Quaternion.js';
import {Vector3} from 'three/src/math/Vector3.js';
import {trouble} from './trouble.js';
const RAD=Math.PI/180,AXES={x:new Vector3(1,0,0),y:new Vector3(0,1,0),z:new Vector3(0,0,1)};
// The word stands alone on its line.
const find=(bytes,word)=>{const a=[...word].map(c=>c.charCodeAt(0));for(let i=1;i+a.length<=bytes.length;i++)if((bytes[i-1]===10||bytes[i-1]===13)&&a.every((c,k)=>(bytes[i+k]&~32)===c)&&!(bytes[i+a.length]>32))return i;return -1};
export function openBvh(bytes,{most=120,joints=600}={}){
 const cut=find(bytes,'MOTION');if(cut<0||cut>4e6)throw trouble('damaged');
 const lines=new TextDecoder().decode(bytes.subarray(0,cut)).split(/[\r\n]+/).map(l=>l.trim()).filter(Boolean);
 const nodes=[],open=[],order=[];let last=-1,ends=0;
 for(const line of lines){
  // Some programs write the bracket behind the name.
  const text=line.replace(/\{\s*$/,'').trim(),[word]=text.split(/\s+/),up=word?.toUpperCase();
  if(up==='ROOT'||up==='JOINT'||up==='END'){
   last=nodes.push({name:up==='END'?'':text.slice(word.length).trim(),end:up==='END',parent:open.at(-1)??-1,p:new Vector3(),q:new Quaternion(),s:new Vector3(1,1,1)})-1;
   if(nodes.length>joints*2)throw trouble('joints');
  }else if(up==='OFFSET'||up==='CHANNELS'){
   if(last<0)throw trouble('damaged');
   const more=text.split(/\s+/).slice(1);
   if(up==='OFFSET'){const v=more.slice(0,3).map(t=>+t.replace(',','.'));if(v.length<3||!v.every(Number.isFinite))throw trouble('numbers');nodes[last].p.fromArray(v)}
   else for(const c of more.slice(1)){const [,axis,kind]=/^([xyz])(position|rotation)$/i.exec(c)||[];if(!axis)throw trouble('damaged');order.push({node:last,axis:axis.toLowerCase(),turn:/^r/i.test(kind)})}
  }
  if(line.endsWith('{'))open.push(last);
  if(line.startsWith('}')){open.pop();ends++}
 }
 if(!nodes.length||open.length||!ends||!order.length)throw trouble('damaged');
 const head=new TextDecoder().decode(bytes.subarray(cut,cut+400)),step=/Frame\s*Time\s*:\s*([^\s]+)/i.exec(head),said=+(/Frames\s*:\s*(\d+)/i.exec(head)?.[1]??0);
 if(!step)throw trouble('damaged');
 // Seconds for one picture. Slow recordings exist. A number like 33.3 can only be meant in milliseconds.
 let dt=+step[1].replace(',','.');if(!(dt>0))dt=1/30;if(dt>5)dt/=1000;if(dt>5)throw trouble('damaged');
 const wide=order.length,room=Math.ceil(most/dt)+1,list=new Float32Array(wide*Math.min(room,Math.max(1,said||room),Math.ceil((bytes.length-cut)/(2*wide))));
 let n=0;
 for(let i=cut+step.index+step[0].length;i<bytes.length&&n<list.length;){
  while(bytes[i]<=32)i++;
  if(i>=bytes.length||!bytes[i])break;
  const from=i;while(bytes[i]>32)i++;
  const v=number(bytes,from,i);if(!Number.isFinite(v))throw trouble('numbers');
  list[n++]=v;
 }
 const frames=Math.floor(n/wide);if(!frames)throw trouble('still');
 // Places of the joints below the hips are only repeated, and some programs write zeros there. The reader does not know who the
 // hips are: `hips(i)` tells it, and then the joints from the first one down to them travel.
 const rows=order.map((o,k)=>({...o,k})),turns=[];for(const r of rows)if(r.turn)(turns[r.node]??=[]).push(r);
 const places=rows.filter(r=>!r.turn),travel=i=>places.filter(r=>i.includes(r.node)&&(nodes[r.node].parent<0||places.some(o=>o.node===r.node&&Array.from({length:frames},(_,f)=>list[f*wide+o.k]).some(v=>v!==0))));
 let root=travel(nodes.flatMap((n,i)=>n.parent<0?[i]:[]));const a=new Quaternion(),b=new Quaternion(),one=new Quaternion();
 const at=(node,f,out)=>{out.identity();for(const {axis,k} of turns[node])out.multiply(one.setFromAxisAngle(AXES[axis],list[f*wide+k]*RAD));return out};
 return {kind:'bvh',nodes,clips:[{name:'',seconds:(frames-1)*dt,more:said*dt>most+dt,
  hips(i){const way=[];for(;i>=0;i=nodes[i].parent)way.push(i);root=travel(way)},
  pose(t,q,p){
   const f=Math.min(frames-1,Math.max(0,t/dt)),i=Math.min(Math.floor(f),Math.max(0,frames-2)),j=Math.min(frames-1,i+1),w=f-i;
   for(const n in turns)q[n].copy(at(n,i,a)).slerp(at(n,j,b),w);
   for(const {node,axis,k} of root)p[node][axis]=list[i*wide+k]*(1-w)+list[j*wide+k]*w;
  }}]};
}
/** One number of the text. A comma can stand for the point. */
function number(bytes,i,end){
 let sign=1,v=0,scale=0,digits=0;
 if(bytes[i]===45){sign=-1;i++}else if(bytes[i]===43)i++;
 for(;i<end;i++){
  const c=bytes[i];
  if(c>=48&&c<=57){v=v*10+c-48;digits++;if(scale)scale*=10}
  else if((c===46||c===44)&&!scale)scale=1;
  else if((c===101||c===69)&&digits)return digits?sign*v/(scale||1)*10**Number(String.fromCharCode(...bytes.subarray(i+1,end))):NaN;
  else return NaN;
 }
 return digits?sign*v/(scale||1):NaN;
}
