/* Human Studio Community · © 2026 Bui Cong Nguyen · SolluxLabs.com
 * SPDX-License-Identifier: MPL-2.0 */
//   node tools/hands/make.mjs <folder of Handcraft, with hands.glb> web/signs.hands
// Handcraft by Kevin Ngo (MIT) has hand moves as finger turns. This keeps the ones that the Studio shows, seen in the
// frame of the hand (x along the middle finger, y to the index finger, z = x × y), so that every hand can wear them.
// Left and right mirror each other there, so the right hand is enough.
import {readFileSync,writeFileSync} from 'node:fs';
import {gzipSync} from 'node:zlib';
import {join} from 'node:path';
import * as T from 'three';
const [folder,out]=process.argv.slice(2),FPS=20,UNIT=8192;
// name here: name there
const takes={Rest:'Rest',Point:'Point',Stop:'Halt',ComeHere:'Beckon',Peace:'Two',OK:'Circle',ThumbsUp:'Approve',Calm:'Easy',CountDown:'Countdown',Quotes:'Quotation',Hello:'Wave'};
const FINGERS=['thumb','index','middle','ring','pinky'],Q=T.Quaternion;
const file=readFileSync(join(folder,'hands.glb')),size=file.readUInt32LE(12),head=JSON.parse(file.toString('utf8',20,20+size)),bin=file.subarray(28+size);
const read=i=>{const a=head.accessors[i],v=head.bufferViews[a.bufferView],n={SCALAR:1,VEC3:3,VEC4:4}[a.type];
 if(a.componentType!==5126||v.byteStride&&v.byteStride!==4*n)throw Error('Unknown numbers');
 const at=(v.byteOffset||0)+(a.byteOffset||0);return new Float32Array(bin.buffer.slice(bin.byteOffset+at,bin.byteOffset+at+4*n*a.count))};
const nodes=new Map(head.nodes.map(n=>[n.name,n])),clips=new Map(head.animations.map(a=>[a.name,a]));
function load(name,side){
 const clip=clips.get(name+'_'+side);let end=0;
 const tracks=new Map(clip.channels.filter(c=>c.target.path==='rotation').map(c=>{const s=clip.samplers[c.sampler],t=read(s.input);end=Math.max(end,t.at(-1));
  return [head.nodes[c.target.node].name,new T.QuaternionLinearInterpolant(t,read(s.output),4)]}));
 const frames=Math.round(end*FPS),rows=[];
 for(let i=0;i<=frames;i++){
  const row=[];
  for(const f of FINGERS){
   const bind=new Q(),pose=new Q();
   for(const n of [1,2,3]){
    const key=f+'_0'+n+'_'+side,rest=new Q(...nodes.get(key).rotation);
    bind.multiply(rest);pose.multiply(tracks.has(key)?new Q(...tracks.get(key).evaluate(i*end/frames)).normalize():rest);
    row.push(pose.clone().multiply(bind.clone().invert()).normalize());
   }
  }
  rows.push(row);
 }
 return rows;
}
const mirror=q=>new Q(-q.x,-q.y,q.z,q.w);let worst=0;
const data=[],pack={format:'hs-hands/1',fps:FPS,unit:UNIT,rest:[],clips:{}};
// Where each finger part points on the flat hand.
for(const f of FINGERS){const bind=new Q();for(const n of [1,2,3]){bind.multiply(new Q(...nodes.get(f+'_0'+n+'_r').rotation));pack.rest.push(new T.Vector3(1,0,0).applyQuaternion(bind).toArray().map(v=>+v.toFixed(4)))}}
for(const [id,name] of Object.entries(takes)){
 const right=load(name,'r'),left=load(name,'l');
 right.forEach((row,i)=>row.forEach((q,j)=>{worst=Math.max(worst,q.angleTo(mirror(left[i][j])))}));
 pack.clips[id]=right.length;
 for(let j=0;j<15;j++){let last;const old=[0,0,0,0];for(const row of right){const q=row[j];if(last&&last.dot(q)<0)q.set(-q.x,-q.y,-q.z,-q.w);last=q;q.toArray().forEach((v,k)=>{const n=Math.round(v*UNIT);data.push(n-old[k]);old[k]=n})}}
}
console.log('left against right, degrees',(worst*180/Math.PI).toFixed(2));
const raw=Buffer.from(Int16Array.from(data).buffer),planes=Buffer.alloc(raw.length);raw.forEach((v,i)=>{planes[(i>>1)+(i&1)*data.length]=v});
const packed=gzipSync(Buffer.concat([Buffer.from(JSON.stringify(pack)+'\n'),planes]),{level:9});writeFileSync(out,packed);
console.log(Object.keys(pack.clips).length,'hand moves',(packed.length/1024).toFixed(1)+' KB',JSON.stringify(pack.clips));
console.log('rest',JSON.stringify(pack.rest));
