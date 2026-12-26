/* Human Studio Community · Original code © 2026 Bui Cong Nguyen · SolluxLabs.com
 * SPDX-License-Identifier: MPL-2.0
 * This Source Code Form is subject to the terms of the Mozilla Public
 * License, v. 2.0. If a copy of the MPL was not distributed with this
 * file, You can obtain one at https://mozilla.org/MPL/2.0/. */
// Where a photo was taken from. All in millimetres of the A06 head: x to its left, y up from the eyes, z forward from PIVOT, a point inside the head.
export const PIVOT=60;
const rad=Math.PI/180;
export const turn=(R,[x,y,z])=>[R[0]*x+R[1]*y+R[2]*z,R[3]*x+R[4]*y+R[5]*z,R[6]*x+R[7]*y+R[8]*z];
export const back=(R,v)=>turn([R[0],R[3],R[6],R[1],R[4],R[7],R[2],R[5],R[8]],v);
const times=(A,B)=>[0,3,6].flatMap(r=>[0,1,2].map(c=>A[r]*B[c]+A[r+1]*B[c+3]+A[r+2]*B[c+6]));
export const axis=(k,a)=>{const c=Math.cos(a),s=Math.sin(a);return k===0?[1,0,0,0,c,-s,0,s,c]:k===1?[c,0,s,0,1,0,-s,0,c]:[c,-s,0,s,c,0,0,0,1]};
/** Yaw turns the nose to the right of the picture, pitch up, roll against the clock, in degrees. */
export const rotation=(yaw,pitch,roll)=>times(axis(2,roll*rad),times(axis(0,-pitch*rad),axis(1,yaw*rad)));
export const nudge=(R,[a,b,c])=>times(axis(0,a),times(axis(1,b),times(axis(2,c),R)));
export const angles=R=>({yaw:Math.atan2(-R[6],R[8])/rad,pitch:-Math.asin(Math.max(-1,Math.min(1,R[7])))/rad,roll:Math.atan2(-R[1],R[4])/rad});
/** The turn the face model reports, as a clean rotation. */
export function fromMatrix(m){
 const unit=v=>{const n=Math.hypot(...v);return v.map(x=>x/n)},z=unit([m[8],m[9],m[10]]),dot=m[4]*z[0]+m[5]*z[1]+m[6]*z[2];
 const y=unit([m[4]-dot*z[0],m[5]-dot*z[1],m[6]-dot*z[2]]),x=[y[1]*z[2]-y[2]*z[1],y[2]*z[0]-y[0]*z[2],y[0]*z[1]-y[1]*z[0]];
 return [x[0],y[0],z[0],x[1],y[1],z[1],x[2],y[2],z[2]];
}
/** The same, measured from how the model sees our own head from the front. */
export function straightened(m,own){const A=fromMatrix(m),B=fromMatrix(own);return times(A,[B[0],B[3],B[6],B[1],B[4],B[7],B[2],B[5],B[8]])}
/** A point of the head on the picture plane through PIVOT, in millimetres, y down. `far` is the distance of the camera. */
export function project(R,far,v){const [x,y,z]=turn(R,v),w=1/(1-z/far);return [x*w,-y*w]}
/** How that place changes with the point itself (2 x 3), with small turns, and with the logarithm of the distance. */
export function slopes(R,far,v){
 const [x,y,z]=turn(R,v),w=1/(1-z/far),g=w*w/far,move=[],spin=[];
 for(let k=0;k<3;k++)move.push([w*R[k]+x*g*R[6+k],-(w*R[3+k]+y*g*R[6+k])]);
 for(const [a,b,c] of [[0,-z,y],[z,0,-x],[-y,x,0]])spin.push([w*a+x*g*c,-(w*b+y*g*c)]);
 return {move,spin,far:[-x*z*g,y*z*g]};
}
