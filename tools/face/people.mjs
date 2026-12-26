/* Human Studio Community · Original code © 2026 Bui Cong Nguyen · SolluxLabs.com
 * SPDX-License-Identifier: MPL-2.0
 * This Source Code Form is subject to the terms of the Mozilla Public
 * License, v. 2.0. If a copy of the MPL was not distributed with this
 * file, You can obtain one at https://mozilla.org/MPL/2.0/. */
// First and last step for src/fit/people.js. What they need is named in people.py.
import {readFileSync,writeFileSync,mkdirSync} from 'node:fs';import {join} from 'node:path';
import {weights,onEye,ease,SIZE,COLS} from '../../src/fit/lattice.js';
import {leaning,inverse} from '../../src/fit/sums.js';
const [what,work]=process.argv.slice(2);if(!/^(heads|lattice)$/.test(what)||!work)throw Error('heads or lattice, and a work folder');mkdirSync(work,{recursive:true});
if(what==='heads'){
 const {plain}=await import('../../test/actor.mjs'),out={};
 for(const id of ['f01','c06']){
  const a=await plain(id+'.glb',{});a.fit({});const head=a.model.getObjectByName('mesh_head'),{attributes:{position:p,uv},index,morphAttributes}=head.geometry,ball=a.model.getObjectByName('mesh_eyes').geometry.attributes.position,eyes=[1,-1].map(s=>{const lo=[9,9,9],hi=[-9,-9,-9];for(let i=0;i<ball.count;i++){const v=[ball.getX(i),ball.getY(i),ball.getZ(i)];if(v[0]*s>0)v.forEach((x,k)=>{lo[k]=Math.min(lo[k],x);hi[k]=Math.max(hi[k],x)})}return lo.map((x,k)=>(x+hi[k])/2)});
  out[id]={p:[...p.array],ix:[...index.array],eyes,uv:Array.from({length:2*uv.count},(_,i)=>i%2?uv.getY(i>>1):uv.getX(i>>1)),jaw:[...morphAttributes.position[head.morphTargetDictionary.jawOpen].array],left:a.joints.get('LeftEye')[0].getWorldPosition(a.root.position.clone()).toArray()};
 }
 writeFileSync(join(work,'heads.json'),JSON.stringify(out));console.log(out.f01.p.length/3,'points');process.exit(0);
}
// Least squares with a little smoothness: which values of the knots move the points like this?
const f=new Float32Array(readFileSync(join(work,'people.f32')).buffer.slice(0)),M=40,N=f.length/(7+3*M),at=f.subarray(0,3*N),area=f.subarray(3*N,4*N),part=k=>f.subarray(4*N+3*N*k,7*N+3*N*k);
const A=new Float64Array(SIZE*SIZE),rows=[],n=SIZE/3,sure=400/.3**2;
for(let p=0;p<N;p++){
 const x=at[3*p],y=-at[3*p+1],z=at[3*p+2],w=y>106||y<-72?[]:weights(x,y,z),E=[[1,0,0],[0,1,0],[0,0,1]].map(d=>onEye(x,y,z,d));
 rows.push(w.length&&[0,1,2].map(e=>w.flatMap(([i,q])=>[0,1,2].map(k=>[3*i+k,q*E[k][e]]))));
 for(const l of rows[p]||[])for(const [a,u] of l)for(const [b,v] of l)A[a*SIZE+b]+=sure*area[p]*u*v;
}
for(let k=0;k<3;k++){const P=leaning(k,{waves:[[4,45],[2.5,20],[1.2,10]],even:.98,depth:1,nose:0});for(let i=0;i<n;i++)for(let j=0;j<n;j++)A[(3*i+k)*SIZE+3*j+k]+=P[i*n+j]}
const I=inverse(A,SIZE),half=(COLS+1)/2;
// Above the brows the mean is left out: there our skull has its own shape, and the hair begins. How high the brows and the edge of the jaw are,
// the photo shows itself; where the mean moved them far and then had to end, the skin folded. So its height ends early, its depth later.
const usual=(y,e)=>e===2?1-ease(16,42,y):(1-ease(-15,20,y))*(1-ease(75,112,-y));
/** The values for one movement of all points. */
function knots(d,mean){
 const b=new Float64Array(SIZE);for(let p=0;p<N;p++)if(rows[p])for(let e=0;e<3;e++){const k=mean?usual(at[3*p+1],e):1;for(const [a,u] of rows[p][e])b[a]+=k*sure*area[p]*u*(e===1?-1:1)*d[3*p+e]}
 const v=Float64Array.from(b,(_,i)=>{let s=0;for(let j=0;j<SIZE;j++)s+=I[i*SIZE+j]*b[j];return s});
 // Every way is the same on both sides, or the opposite.
 const even=s=>v.map((x,j)=>{const i=Math.floor(j/3),k=j%3,c=i%COLS;return (x+s*(k?1:-1)*v[3*(i-c+COLS-1-c)+k])/2}),[a,o]=[1,-1].map(even),size=x=>x.reduce((s,y)=>s+y*y,0);
 return size(a)>=size(o)?[1,a]:[-1,o];
}
const bytes=[];let most=0;
for(let m=0;m<=M;m++){
 let [side,v]=knots(part(m),!m);v=v.map(x=>Math.max(-24,Math.min(24,x)));
 const step=Math.max(...v.map(Math.abs))/127,left=[];for(let i=0;i<n;i++)if(i%COLS<half)for(let k=0;k<3;k++)left.push(Math.round(v[3*i+k]/step));
 bytes.push(Buffer.from(Float32Array.of(side*step).buffer),Buffer.from(Int8Array.from(left).buffer));most=Math.max(most,step/2);
}
const data=Buffer.concat(bytes),file=new URL('../../src/fit/people.js',import.meta.url),old=readFileSync(file,'utf8');
writeFileSync(file,old.replace(/data='[^']*'/,"data='"+data.toString('base64')+"'"));console.log(N,'points,',data.length,'bytes, rounded by at most',most.toFixed(3),'mm');
