/* Human Studio Community · Original code © 2026 Bui Cong Nguyen · SolluxLabs.com
 * SPDX-License-Identifier: MPL-2.0
 * This Source Code Form is subject to the terms of the Mozilla Public
 * License, v. 2.0. If a copy of the MPL was not distributed with this
 * file, You can obtain one at https://mozilla.org/MPL/2.0/. */
// The long sums of a fit to several photos: least squares with a leaning toward a smooth, even face. No pictures and no page
// here, so that a worker can do them while the page stays quick. See sums-away.js.
import {field,zero} from './solve.js';
import {project,slopes,nudge} from './camera.js';
import {COLS,ROWS,SIZE,knot,weights,onEye,settle} from './lattice.js';
import {people} from './people.js';

export const MARKS=468; // The five points of each iris follow the look, not the face.
// Limits of the saved format, by setting.
const limits={arc:6,chin:7.2,lipY:4.2,noseY:2.6,nose:2.1,mouth:3.4,lips:1.45,eye:1.35,lid:.62,tilt:1,brow:6.4,arch:1.4,tip:1.25};
const simple=Object.entries(limits).flatMap(([k,max])=>k==='arc'?Array.from({length:13},(_,i)=>({k,i,max})):[{k,max}]);
const units=simple.map(({k,i})=>{const c=zero();if(k==='arc')c.arc[i]=1;else c[k]=1;return field(c)});
const CORE=simple.length+SIZE,CAM=7;
/** All settings of a face in one row of numbers, and back again inside the limits of a saved file. */
export const pack=c=>{const v=new Float64Array(CORE);simple.forEach(({k,i},n)=>v[n]=k==='arc'?c.arc[i]:c[k]);if(c.views)v.set(c.views,simple.length);return v};
export const unpack=v=>{const c=zero();simple.forEach(({k,i,max},n)=>{const x=Math.max(-max,Math.min(max,v[n]));if(k==='arc')c.arc[i]=x;else c[k]=x});c.views=settle(v.subarray(simple.length));return c};

// A symmetric positive A of n x n becomes its lower factor, in place. Only the lower half is read.
function factor(A,n){
 for(let j=0;j<n;j++)for(let i=0;i<=j;i++){
  let s=A[j*n+i],a=j*n,b=i*n;const end=a+i;
  // Four at a time: this loop is most of the work of a fit.
  for(;a+3<end;a+=4,b+=4)s-=A[a]*A[b]+A[a+1]*A[b+1]+A[a+2]*A[b+2]+A[a+3]*A[b+3];
  for(;a<end;a++,b++)s-=A[a]*A[b];
  if(i<j)A[j*n+i]=s/A[i*n+i];else{if(!(s>0))throw Error('The fit did not settle. Try other photos.');A[j*n+j]=Math.sqrt(s)}
 }
}
function through(L,b,n){
 for(let i=0;i<n;i++){let s=b[i];for(let k=0;k<i;k++)s-=L[i*n+k]*b[k];b[i]=s/L[i*n+i]}
 for(let i=n-1;i>=0;i--){b[i]/=L[i*n+i];for(let k=0;k<i;k++)b[k]-=L[i*n+k]*b[i]}
 return b;
}
/** Solves A x = b. Both are used up; the answer is in b. */
export function cholesky(A,b,n){factor(A,n);return through(A,b,n)}
export function inverse(A,n){
 const L=A.slice(),out=new Float64Array(n*n);factor(L,n);
 for(let c=0;c<n;c++){const x=new Float64Array(n);x[c]=1;through(L,x,n);for(let r=0;r<n;r++)out[r*n+c]=x[r]}
 return out;
}
/** How unusual a change of the knots is, for one direction (0 across, 1 down, 2 forward): wide, middle and small changes, `even` of 1 the same on both sides. Returns the weight matrix of the knots. */
export function leaning(direction,{waves,even,depth,nose}){
 const n=COLS*ROWS,K=new Float64Array(n*n),at=Array.from({length:n},(_,i)=>knot(i%COLS,Math.floor(i/COLS))),side=direction===0?-even:even,gain=direction===2?depth**2:1;
 const alike=(p,q,s)=>{const d=(p[0]-s*q[0])**2+(p[1]-q[1])**2+(p[2]-q[2])**2;let k=0;for(const [size,wide] of waves)k+=size*size*Math.exp(-d/(2*wide*wide));return k};
 // No part of a face differs as much as the ridge of the nose, forward and back.
 const ridge=direction===2?at.map(([x,y])=>nose*Math.exp(-((x/13)**2)-((y-22)/32)**2)):null;
 for(let i=0;i<n;i++)for(let j=0;j<=i;j++)K[i*n+j]=K[j*n+i]=gain*(alike(at[i],at[j],1)+side*alike(at[i],at[j],-1))/(1+even)+(ridge?ridge[i]*ridge[j]*Math.exp(-(((at[i][1]-at[j][1])/16)**2)):0)+(i===j?.01:0);
 return inverse(K,n);
}
let kept,keptFor;
const leanings=o=>{const key=JSON.stringify([o.waves,o.even,o.depth,o.nose]);if(key!==keptFor){kept=[0,1,2].map(k=>leaning(k,o));keptFor=key}return kept};
/** Left and right of an even face differ a little after a fit, by chance. A difference as small as that chance, `usual` in millimetres, is mostly taken away, a clear one stays. */
export function steadySides(values,usual){
 const n=COLS*ROWS,odd=new Float64Array(3*n),A=new Float64Array(9),b=new Float64Array(3),seen=[];
 for(let i=0;i<n;i++)for(let k=0,j=i+COLS-1-2*(i%COLS);k<3;k++)odd[3*i+k]=(values[3*i+k]-(k?1:-1)*values[3*j+k])/2;
 // What only moves or turns the whole face is no difference.
 for(let i=0;i<n;i++){const [x,y,z]=knot(i%COLS,Math.floor(i/COLS));if(y<-60||y>100||z<50)continue;seen.push([i,[[1,z-60,y],[0,0,-x],[0,-x,0]]])}
 for(const [i,M] of seen)for(let k=0;k<3;k++)for(let p=0;p<3;p++){b[p]+=M[k][p]*odd[3*i+k];for(let q=0;q<3;q++)A[3*p+q]+=M[k][p]*M[k][q]}
 const r=cholesky(A,b,3);let sum=0;for(const [i,M] of seen)for(let k=0;k<3;k++)sum+=(odd[3*i+k]-M[k][0]*r[0]-M[k][1]*r[1]-M[k][2]*r[2])**2;
 const size=Math.sqrt(sum/seen.length),keep=size**4/(size**4+usual**4);
 return {values:settle(values.map((v,i)=>v-(1-keep)*odd[i])),size,keep};
}
// For one photo: faces lie around the mean of people, in the ways in which people differ, with a small smooth remainder. One weight matrix for all knots,
// the inverse of (ways + remainder) by the formula of Woodbury.
let usual,usualFor;
function folk(o){
 const key=JSON.stringify([o.waves,o.even,o.depth,o.nose,o.people]);if(key===usualFor)return usual;
 const {mean,ways}=people(),n=SIZE,k=SIZE/3,m=ways.length,P0=leanings(o),Q=new Float64Array(n*n),r=1/o.people**2;
 for(let a=0;a<3;a++)for(let i=0;i<k;i++)for(let j=0;j<k;j++)Q[(3*i+a)*n+3*j+a]=r*P0[a][i*k+j];
 const dot=(a,b)=>{let s=0;for(let i=0;i<n;i++)s+=a[i]*b[i];return s},far=ways.map(g=>Float64Array.from(g,(_,i)=>dot(Q.subarray(i*n,i*n+n),g))),S=new Float64Array(m*m);
 for(let a=0;a<m;a++)for(let b=0;b<m;b++)S[a*m+b]=(a===b?1:0)+dot(ways[a],far[b]);
 const I=inverse(S,m),H=far.map((_,a)=>{const v=new Float64Array(n);for(let b=0;b<m;b++)for(let i=0;i<n;i++)v[i]+=I[a*m+b]*far[b][i];return v});
 for(let a=0;a<m;a++)for(let i=0;i<n;i++){const t=far[a][i];for(let j=0;j<n;j++)Q[i*n+j]-=t*H[a][j]}
 usualFor=key;return usual={mean,Q};
}
/** The same as the start of a fit to one photo. `base`: what the simple settings do at each knot, in millimetres. */
export const typical=base=>settle(people().mean.map((v,i)=>v-base[i]));
// How far a state is from the usual, as a slope for each knot, and the weights. The free shape has to do what `o.base` leaves to do for the mean of people.
function pull(x,o){const {mean,Q}=folk(o),m=simple.length,d=mean.map((v,i)=>x[m+i]+o.base[i]-v),s=new Float64Array(SIZE);for(let i=0;i<SIZE;i++)for(let j=0;j<SIZE;j++)s[i]+=Q[i*SIZE+j]*d[j];return {Q,d,s}}
/** How unusual a state is: {x: the settings, cams: the cameras}. */
export function lean({x,cams},o){
 let sum=0;const n=SIZE/3,m=simple.length,P=o.people?null:leanings(o);
 if(o.people){const {d,s}=pull(x,o);d.forEach((v,i)=>sum+=v*s[i])}
 else simple.forEach(({max},i)=>sum+=(x[i]/(max*o.simple))**2);
 if(P)for(let k=0;k<3;k++)for(let i=0;i<n;i++){const v=x[m+3*i+k];if(!v)continue;let s=0;for(let j=0;j<n;j++)s+=P[k][i*n+j]*x[m+3*j+k];sum+=s*v}
 const far=cams.map(c=>Math.log(c.far/o.far)),mid=far.reduce((s,v)=>s+v,0)/far.length;
 sum+=(mid/o.distance)**2;for(const v of far)sum+=((v-mid)/o.apart)**2;
 return sum;
}
// How each setting of the fit moves one point of the head, x to its left, y up, z forward.
function levers({spot:[x,y,z],name,hold}){
 const out=[];
 units.forEach((f,n)=>{const [a,b,c]=f(x,y,z,name);if(a||b||c)out.push([n,hold*a,-hold*b,hold*c])});
 const M=[[1,0,0],[0,1,0],[0,0,1]].map(d=>onEye(x,y,z,d));
 for(const [i,w] of weights(x,y,z))for(let k=0;k<3;k++)out.push([simple.length+3*i+k,hold*w*M[k][0],-hold*w*M[k][1],hold*w*M[k][2]]);
 return out;
}
/** The next state: the settings and all cameras move together. `seen`: for each photo {marks, spots, r, w, hand}, see fitViews(). */
export function advance({x,cams},seen,o,step){
 const n=CORE+CAM*cams.length,A=new Float64Array(n*n),b=new Float64Array(n),k=SIZE/3,m=simple.length,P=o.people?null:leanings(o);
 const id=new Int32Array(99),val=new Float64Array(99);
 seen.forEach(({marks,spots,r,w,hand},v)=>{
  const {R,far}=cams[v],own=CORE+CAM*v;
  spots.forEach((spot,i)=>{
   const {move,spin,far:away}=slopes(R,far,spot.at),l=levers(spot);
   for(const e of [0,1]){
    let len=0;const put=(p,x)=>{id[len]=p;val[len++]=w[i]*x},[X,Y,Z]=move.map(m=>m[e]);
    for(const m of l)put(m[0],X*m[1]+Y*m[2]+Z*m[3]);
    const k=1-hand[i];for(let q=0;q<3;q++)put(own+q,k*spin[q][e]*.05);
    put(own+3+e,k);put(own+5,k*marks[i][e]*.02);put(own+6,k*away[e]*.3);
    // The numbers of the settings rise along a row, so this fills the lower half.
    for(let p=0;p<len;p++){const t=val[p],at=id[p]*n;b[id[p]]+=t*w[i]*r[i][e];for(let q=0;q<=p;q++)A[at+id[q]]+=t*val[q]}
   }
  });
  for(let q=0;q<6;q++)A[(own+q)*(n+1)]+=1e-3;
 });
 // The logarithm of the distances, in steps of .3: about the usual one, and alike for photos of one sitting.
 const m2=cams.length,far=cams.map(c=>Math.log(c.far/o.far)),near=1/o.apart**2;
 for(let v=0;v<m2;v++)for(let u=0;u<m2;u++){const p=CORE+CAM*v+6,q=CORE+CAM*u+6,k=(u===v?near:0)+1/(o.distance**2*m2**2)-near/m2;if(q<=p)A[p*n+q]+=.09*k;b[p]-=.3*k*far[u]}
 if(o.people){
  // The settings of the fit from the front stay as they are, the free shape does the rest.
  const {Q,s}=pull(x,o);for(let i=0;i<m;i++)A[i*(n+1)]+=1e12;
  for(let i=0;i<SIZE;i++){b[m+i]-=s[i];for(let j=0;j<=i;j++)A[(m+i)*n+m+j]+=Q[i*SIZE+j]}
 }else simple.forEach(({max},i)=>{const p=1/(max*o.simple)**2;A[i*(n+1)]+=p;b[i]-=p*x[i]});
 if(P)for(let a=0;a<3;a++)for(let i=0;i<k;i++){let s=0;const p=m+3*i+a;for(let j=0;j<k;j++){const v=P[a][i*k+j];s+=v*x[m+3*j+a];if(j<=i)A[p*n+m+3*j+a]+=v}b[p]-=s}
 if(o.still)for(let i=0;i<CORE;i++)A[i*(n+1)]+=1e12;
 const d=cholesky(A,b,n);
 return {x:x.map((v,i)=>v+step*d[i]),cams:cams.map(({R,far},v)=>{const q=CORE+CAM*v;return {R:nudge(R,[0,1,2].map(j=>.05*step*d[q+j])),far:Math.max(230,Math.min(6000,far*Math.exp(Math.max(-.6,Math.min(.6,.3*step*d[q+6])))))}})};
}
