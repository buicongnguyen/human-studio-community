/* Human Studio Community · Original code © 2026 Bui Cong Nguyen · SolluxLabs.com
 * SPDX-License-Identifier: MPL-2.0
 * This Source Code Form is subject to the terms of the Mozilla Public
 * License, v. 2.0. If a copy of the MPL was not distributed with this
 * file, You can obtain one at https://mozilla.org/MPL/2.0/. */
// A smooth change of the whole face in millimetres, left and right on their own. field() in solve.js knows only equal halves and no depth.
// Knots lie on a sheet around the head: columns go round it, closer together at the nose, rows go down. What lies behind the skin, such as teeth, goes along.
export const COLS=17,ROWS=19,SIZE=COLS*ROWS*3,LIMIT=12,STEP=.1;
const MID=30,TOP=-105,DOWN=12.5,A=18.3,B=.3; // The axis of the head, the first row and the way to the next; how columns spread.
export const EYE=[30,0,117];
export const ease=(a,b,x)=>{const t=Math.min(1,Math.max(0,(x-a)/(b-a)));return t*t*(3-2*t)};
const asinh=Math.asinh,half=(COLS-1)/2;
/** The place of a knot on the sheet, as a point near the skin. The solver measures distances here. */
export function knot(col,row){
 const turn=A*Math.sinh(B*(col-half))*Math.PI/180,r=60+48*Math.cos(turn)**2;
 return [r*Math.sin(turn),TOP+DOWN*row,MID+r*Math.cos(turn)];
}
const cubic=f=>[(1-f)**3/6,(4-6*f*f+3*f**3)/6,(1+3*f+3*f*f-3*f**3)/6,f**3/6];
const near=(v,n)=>{const t=Math.min(n-1,Math.max(0,v)),lo=Math.min(n-2,Math.floor(t));const [a,b,c,d]=cubic(t-lo);
 // At the rim the outer knots fall together.
 return lo===0?[[0,a+b],[1,c],[2,d]]:lo===n-2?[[lo-1,a],[lo,b],[lo+1,c+d]]:[[lo-1,a],[lo,b],[lo+1,c],[lo+2,d]]};
/** Which knots move a point, and how much. x to the left of the person, y down from the eyes, z to the front. */
export function weights(x,y,z){
 const keep=ease(-44,5,z)*(1-ease(-70,-103,y))*(1-ease(101,115.5,y));
 if(!keep)return [];
 const col=near(half+asinh(Math.atan2(x,z-MID)*180/Math.PI/A)/B,COLS),row=near((y-TOP)/DOWN,ROWS),out=[];
 for(const [j,b] of row)for(const [i,a] of col)if(a*b)out.push([j*COLS+i,a*b*keep]);
 return out;
}
// The eyeball stays where it is, so the lids may slide over it but never leave it or cut into it.
export function onEye(x,y,z,d){
 const s=x<0?-1:1,n=[x-s*EYE[0],y-EYE[1],z-EYE[2]],r=Math.hypot(...n),w=1-ease(15,27,r);
 if(!w)return d;
 const out=(d[0]*n[0]+d[1]*n[1]+d[2]*n[2])/(r*r||1);
 for(let k=0;k<3;k++)d[k]=(d[k]-w*out*n[k])*(1-.55*w);
 return d;
}
export function lattice(values){
 return (x,y,z)=>{
  const d=[0,0,0];
  for(const [i,w] of weights(x,y,z))for(let k=0;k<3;k++)d[k]+=w*values[3*i+k];
  return onEye(x,y,z,d);
 };
}
/** What the solver found, in the steps of the saved file, so that the page shows exactly what is saved. */
export const settle=values=>Array.from(values,v=>Math.round(Math.min(LIMIT,Math.max(-LIMIT,v))/STEP)*STEP);
export function packLattice(values){
 const bytes=Int8Array.from(values,v=>Math.round(v/STEP));
 return btoa(String.fromCharCode(...new Uint8Array(bytes.buffer)));
}
export function readLattice(text){
 if(typeof text!=='string'||text.length!==4*Math.ceil(SIZE/3)||!/^[A-Za-z0-9+/]+$/.test(text))throw Error('Invalid face fit');
 const bytes=Int8Array.from(atob(text),c=>c.charCodeAt(0));
 if(bytes.length!==SIZE||bytes.some(v=>Math.abs(v)>LIMIT/STEP))throw Error('Invalid face fit');
 return Array.from(bytes,v=>v*STEP);
}
