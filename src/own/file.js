/* Human Studio Community · © 2026 Bui Cong Nguyen · SolluxLabs.com
 * SPDX-License-Identifier: MPL-2.0 */
// A movement in the form of the recorded moves (recorded.js), so that everybody plays it like those: the way by leg
// length, feet that stand still, hands clear of the clothes, and saved files. One line of text, then numbers.
import {Quaternion} from 'three/src/math/Quaternion.js';
import {trouble,known} from './trouble.js';
export const FORMAT='hs-move/1',FPS=30,MOST=120; // Pictures in a second, and the longest movement in seconds.
const UNIT=8192,BLEND=12,Q=Quaternion;
const FINGERS=['Thumb','Index','Middle','Ring','Pinky'].flatMap(f=>[1,2,3].map(i=>f+i));
export const BODY=['Hips','Spine','Spine1','Spine2','Neck','Head',...['Left','Right'].flatMap(s=>['UpLeg','Leg','Foot','ToeBase','Shoulder','Arm','ForeArm','Hand'].map(n=>s+n))];
export const JOINTS=[...BODY,...['Left','Right'].flatMap(s=>FINGERS.map(f=>s+'Hand'+f))];

export function writeMove({frames,joints,next,palm,free,whole,walk,loop,move,lift,turns}){
 const round=(l,n)=>Array.from(l,v=>Math.round(v*n)/n),head=new TextEncoder().encode(JSON.stringify({format:FORMAT,unit:UNIT,frames,joints,next,...(palm&&{palm}),...(free&&{free}),...(whole&&{whole}),walk:round([walk],100)[0],loop:!!loop,move:round(move,1e4),lift:round(lift,1e4)})+'\n');
 // Steps between pictures are small numbers, and small numbers pack well. First all low bytes, then all high bytes.
 const n=frames+1,count=turns.length,out=new Uint8Array(head.length+2*count);out.set(head);
 for(let j=0,at=head.length;j<joints.length;j++)for(let k=0;k<4;k++)for(let i=0,last=0;i<n;i++,at++){const v=Math.round(turns[4*(j*n+i)+k]*UNIT),d=v-last&65535;last=v;out[at]=d&255;out[at+count]=d>>8}
 return out;
}
const numbers=(l,n,most)=>Array.isArray(l)&&l.length===n&&l.every(v=>Number.isFinite(v)&&Math.abs(v)<=most);
const ways=l=>l&&typeof l==='object'&&Object.entries(l).every(([k,v])=>JOINTS.includes(k)&&numbers(v,3,1.01)&&Math.hypot(...v)>.9);
/** Reads and checks. A project can bring a movement from anywhere. */
export function readMove(bytes){
 const line=bytes.indexOf(10);let h;try{h=line>0&&line<3e6?JSON.parse(new TextDecoder().decode(bytes.subarray(0,line))):null}catch{}
 const n=h?.frames+1,data=bytes.subarray(line+1),half=data.length/2;
 if(h?.format!==FORMAT||!Number.isInteger(n)||n<2||n>MOST*FPS+1||!(h.unit>0)||!Array.isArray(h.joints)||new Set(h.joints).size!==h.joints.length||!BODY.every(b=>h.joints.includes(b))||!h.joints.every(b=>JOINTS.includes(b))||
  half!==4*n*h.joints.length||!numbers(h.lift,n,100)||!numbers(h.move,3*n,1e4)||!ways(h.next)||h.palm!==undefined&&!ways(h.palm)||!Number.isFinite(h.walk))throw trouble('damaged');
 const turns=new Float32Array(half);
 for(let j=0,at=0;j<h.joints.length;j++)for(let k=0;k<4;k++)for(let i=0,sum=0;i<n;i++,at++){sum=(sum+(data[at]|data[at+half]<<8))<<16>>16;turns[4*(j*n+i)+k]=sum/h.unit}
 for(let i=0;i<half;i+=4)if(Math.abs(Math.hypot(turns[i],turns[i+1],turns[i+2],turns[i+3])-1)>.05)throw trouble('damaged');
 return {frames:h.frames,joints:h.joints,next:h.next,palm:h.palm,free:!!h.free,whole:!!h.whole,walk:h.walk,loop:!!h.loop,move:h.move,lift:h.lift,turns,fingers:h.joints.length>BODY.length};
}
// The files are packed. A small file must not unpack to more than the page can hold.
const through=async(bytes,stream,most=Infinity)=>{
 const reader=new Blob([bytes]).stream().pipeThrough(stream).getReader(),parts=[];let size=0;
 for(;;){const {done,value}=await reader.read();if(done)break;size+=value.length;if(size>most){reader.cancel().catch(()=>{});throw trouble('damaged')}parts.push(value)}
 const out=new Uint8Array(size);let at=0;for(const p of parts){out.set(p,at);at+=p.length}return out;
};
export const pack=bytes=>through(bytes,new CompressionStream('gzip'));
export const unpack=bytes=>through(bytes,new DecompressionStream('gzip'),1.2e7).catch(e=>{throw known(e)?e:trouble('damaged')});

/** First and last picture of a part of a movement. At least half a second stays, whatever was asked for. */
export function range(frames,from=0,to=Infinity){
 const at=v=>Math.min(frames,Math.max(0,Math.round(v*FPS)||0)),a=at(from),b=Number.isFinite(to)?at(to):frames;
 return b-a>=Math.min(15,frames)?[a,b]:[0,frames];
}
/** The part from second `from` to second `to` as a clip for recorded.js. `back`: so many pictures are added at the end of a `loop`, and in
 *  them the last picture becomes the first one again. Without them the loop does that during its last pictures. */
export function clipOf(move,{from=0,to=Infinity,loop=false,quick=false,back=0}={}){
 const [a,b]=range(move.frames,from,to),n=b-a+back,all=move.frames+1,{joints}=move,turns=new Float32Array(joints.length*(n+1)*4);
 joints.forEach((_,j)=>turns.set(move.turns.subarray(4*(j*all+a),4*(j*all+b+1)),4*j*(n+1)));
 const way=Array.from(move.move.slice(3*a,3*b+3)),lift=Array.from(move.lift.slice(a,b+1));
 for(let i=b-a+1;i<=n;i++){way.push(...way.slice(-3));lift.push(lift.at(-1));joints.forEach((_,j)=>turns.copyWithin(4*(j*(n+1)+i),4*(j*(n+1)+i-1),4*(j*(n+1)+i)))}
 if(loop)close();
 // The middle of the way is the middle of the stage.
 for(const k of [0,2]){let low=Infinity,high=-Infinity;for(let i=k;i<way.length;i+=3){low=Math.min(low,way[i]);high=Math.max(high,way[i])}for(let i=k;i<way.length;i+=3)way[i]-=(low+high)/2}
 // `quick` leaves out the feet that stand still, which takes a moment: for a picture while somebody chooses the part.
 return {frames:n,seconds:n/FPS,start:0,turns,next:move.next,palm:move.palm,move:way,lift,fingers:{},...(move.free||quick?{free:true}:{}),...(move.whole?{whole:true}:{}),...(loop?{}:{open:true})};
 // Lead the end back to the start. The way back over the floor is spread over the whole movement.
 function close(){
  const m=back||Math.min(BLEND,n>>1),ease=i=>{const x=Math.min(1,Math.max(0,(i-n+m)/m));return x*x*x*(x*(x*6-15)+10)},gap=new Q(),p=new Q(),q=new Q(),none=new Q();
  for(const k of [0,2]){const d=way[k]-way[3*n+k];for(let i=0;i<=n;i++)way[3*i+k]+=d*i/n}
  const d=lift[0]-lift[n];for(let i=n-m;i<=n;i++)lift[i]+=d*ease(i);
  for(let j=0;j<joints.length;j++){
   const at=i=>4*(j*(n+1)+i);
   gap.fromArray(turns,at(0)).normalize().multiply(p.fromArray(turns,at(n)).normalize().invert());if(gap.w<0)gap.set(-gap.x,-gap.y,-gap.z,-gap.w);
   for(let i=n-m;i<=n;i++)p.fromArray(turns,at(i)).normalize().premultiply(q.slerpQuaternions(none,gap,ease(i))).toArray(turns,at(i));
  }
 }
}
/** A short name for the bytes of a file, the same on every device. It finds a movement again and is no secret code. */
export function fingerprint(bytes){
 let a=0xdeadbeef^bytes.length,b=0x41c6ce57^bytes.length;
 for(let i=0;i<bytes.length;i++){a=Math.imul(a^bytes[i],2654435761);b=Math.imul(b^bytes[i],1597334677)}
 a=Math.imul(a^a>>>16,2246822507)^Math.imul(b^b>>>13,3266489909);b=Math.imul(b^b>>>16,2246822507)^Math.imul(a^a>>>13,3266489909);
 return [a,b].map(v=>(v>>>0).toString(16).padStart(8,'0')).join('');
}
