/* Human Studio Community · © 2026 Bui Cong Nguyen · SolluxLabs.com
 * SPDX-License-Identifier: MPL-2.0 */
// Where the skin lies in its picture. All eight grown-ups share this, so one small file serves them all.
// All places are given in points of a picture of 2048 x 2048. The face lies on its side there: x runs from the forehead to
// the chin, y from ear to ear, and the middle of the face is y = 1058.
export const MAP=2048,MID=1058;
/** The part of the picture with the face. Its fine detail has a picture of its own. */
export const FACE={x:1568,y:754,w:416,h:608};
/** Points of the detail picture for one point of the skin picture. A phone gets the small one: 832 x 1216 instead of 1456 x 2128. */
export const sharp=small=>small?2:3.5;

// For a saved file the head gets a whole picture of its own, because other programs know nothing of a detail picture.
// Each piece of the skin picture that the head uses: [x, y, width, height]. The first is the head, below it three small ones.
const HEAD=[1296,360,752,1392],REST=[[660,80,256,232],[8,736,316,204],[1536,1756,376,276]],GAP=8;
/** The picture for a file. A point of the face is `k` times as large as before. */
export function page(small){
 const width=small?1024:1504,k=width/HEAD[2],low=Math.ceil(HEAD[3]*k)+GAP;let x=0;
 const pieces=[[...HEAD,0,0,k],...REST.map(([a,b,w,h])=>{const p=[a,b,w,h,x,low,1];x+=w+GAP;return p})];
 return {pieces,width,height:4*Math.ceil((low+Math.max(...REST.map(r=>r[3])))/4)};
}
/** The place of a point of the head in that picture, both from 0 to 1. */
export function moved({pieces,width,height},u,v){
 const x=u*MAP,y=v*MAP,p=pieces.find(([a,b,w,h])=>x>=a&&x<=a+w&&y>=b&&y<=b+h);
 if(!p)throw Error('No place for the head at '+[x,y]);
 return [(p[4]+(x-p[0])*p[6])/width,(p[5]+(y-p[1])*p[6])/height];
}

// The file: how many points, then faces, the place on the body and the place in the picture. Points at a seam share a place on
// the body. Every number is kept as the step from the one before, in two bytes that lie apart, which packs to half the size.
const rows=(n,m)=>[[m,3],[n,1],[n,1],[n,1]];
export function writeLayout({index,owner,uv}){
 const n=owner.length,m=index.length,whole=Array.from(uv,v=>Math.round(v*65535)),lists=[index,owner,whole.filter((_,i)=>i%2===0),whole.filter((_,i)=>i%2)],steps=[];
 lists.forEach((list,k)=>{const back=rows(n,m)[k][1];for(let i=0;i<list.length;i++)steps.push(list[i]-(i>=back?list[i-back]:0)&65535)});
 const out=new Uint8Array(8+2*steps.length);out.set([72,83,76,1,n&255,n>>8,m/3&255,m/3>>8]);
 steps.forEach((s,i)=>{const t=s<<1^(s&32768?131071:0);out[8+i]=t&255;out[8+steps.length+i]=t>>8});
 return out;
}
export function readLayout(bytes){
 const n=bytes[4]+256*bytes[5],m=3*(bytes[6]+256*bytes[7]),all=m+3*n;
 if([72,83,76,1].some((v,i)=>bytes[i]!==v)||!n||!m||bytes.length!==8+2*all)throw Error('Invalid skin layout');
 const steps=new Uint16Array(all);for(let i=0;i<all;i++){const t=bytes[8+i]|bytes[8+all+i]<<8;steps[i]=t&1?~(t>>1):t>>1}
 let at=0;const list=(size,back)=>{const a=steps.subarray(at,at+size);at+=size;for(let i=back;i<size;i++)a[i]+=a[i-back];return a};
 const [index,owner,u,v]=rows(n,m).map(([size,back])=>list(size,back)),uv=new Float32Array(2*n);
 if(index.some(i=>i>=n))throw Error('Invalid skin layout');
 for(let i=0;i<n;i++){uv[2*i]=u[i]/65535;uv[2*i+1]=v[i]/65535}
 return {index:index.slice(),owner:owner.slice(),uv};
}
