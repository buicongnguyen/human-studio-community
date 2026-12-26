/* Human Studio Community · Original code © 2026 Bui Cong Nguyen · SolluxLabs.com
 * SPDX-License-Identifier: MPL-2.0
 * This Source Code Form is subject to the terms of the Mozilla Public
 * License, v. 2.0. If a copy of the MPL was not distributed with this
 * file, You can obtain one at https://mozilla.org/MPL/2.0/. */
// Keeps the skin under the hair. On the untouched head every haircut lies over the skin. A freer face also moves the skin behind the ears, at the
// temples and at the tips of the ears, and hair that hangs there does not know of it. So where skin would come out, the hair moves out too, never in.
const REACH=.025,GAP=.003,CELL=.008; // Metres: how far hair can be to count as lying over the skin, and how much of its old distance is enough.
const known=new WeakMap();
/** For each point of the skin with hair closely over it on the untouched head: which triangle of the hair this is, where in it, how far away and in which direction.
 * `snug`: does the hair lie on the skin below the eyes as well? */
export function over(hair,index,rest,normal,eye){
 const kept=known.get(rest);if(kept?.hair===hair)return kept;
 const least=[1e9,1e9,1e9],most=[-1e9,-1e9,-1e9],cells=new Map(),cell=v=>Math.floor(v/CELL),key=(x,y,z)=>(x+512)*1048576+(y+512)*1024+z+512;
 for(let i=0;i<rest.length;i++){const k=i%3;least[k]=Math.min(least[k],rest[i]-REACH);most[k]=Math.max(most[k],rest[i]+REACH)}
 for(let t=0;t<index.length;t+=3){
  const lo=[],hi=[];for(let k=0;k<3;k++){const a=hair[3*index[t]+k],b=hair[3*index[t+1]+k],c=hair[3*index[t+2]+k];lo.push(Math.max(least[k],Math.min(a,b,c)));hi.push(Math.min(most[k],Math.max(a,b,c)))}
  if(lo.some((v,k)=>v>hi[k]))continue;
  for(let x=cell(lo[0]);x<=cell(hi[0]);x++)for(let y=cell(lo[1]);y<=cell(hi[1]);y++)for(let z=cell(lo[2]);z<=cell(hi[2]);z++){const n=key(x,y,z),list=cells.get(n);if(list)list.push(t);else cells.set(n,[t])}
 }
 const points=[],tried=new Int32Array(index.length/3).fill(-1);
 for(let i=0;i<rest.length;i+=3){
  const x=rest[i],y=rest[i+1],z=rest[i+2],a=normal[i],b=normal[i+1],c=normal[i+2],up=Math.max(0,y-eye-.02);
  // Only skin that looks outwards. The back of an ear looks at the hair behind it, but that hair lies on the head.
  if(a*x+b*up+c*(z-.02)<.3*Math.hypot(x,up,z-.02))continue;
  let far=REACH,found=null,last;
  for(let r=0;r<far+CELL;r+=CELL/2){
   const n=key(cell(x+a*r),cell(y+b*r),cell(z+c*r));if(n===last)continue;last=n;
   for(const t of cells.get(n)||[]){
    if(tried[t/3]===i)continue;tried[t/3]=i;
    // Where the line from the skin meets the triangle.
    const p=3*index[t],q=3*index[t+1],s=3*index[t+2],ex=hair[q]-hair[p],ey=hair[q+1]-hair[p+1],ez=hair[q+2]-hair[p+2],fx=hair[s]-hair[p],fy=hair[s+1]-hair[p+1],fz=hair[s+2]-hair[p+2];
    const hx=b*fz-c*fy,hy=c*fx-a*fz,hz=a*fy-b*fx,det=ex*hx+ey*hy+ez*hz;if(Math.abs(det)<1e-14)continue;
    const sx=x-hair[p],sy=y-hair[p+1],sz=z-hair[p+2],u=(sx*hx+sy*hy+sz*hz)/det;if(u<0||u>1)continue;
    const kx=sy*ez-sz*ey,ky=sz*ex-sx*ez,kz=sx*ey-sy*ex,v=(a*kx+b*ky+c*kz)/det;if(v<0||u+v>1)continue;
    const d=(fx*kx+fy*ky+fz*kz)/det;if(d>0&&d<far){far=d;found=[p,q,s,u,v]}
   }
  }
  if(found)points.push([i,...found,Math.min(far,GAP),a,b,c]);
 }
 // Where the picture of the hair is cut, a point stands there two or three times. The copies go together, or a gap would open: `next` leads from one to the other.
 const next=Int32Array.from(hair,(_,i)=>i),same=new Map();
 for(let i=0;i<hair.length;i+=3){const [x,y,z]=[0,1,2].map(k=>Math.round(hair[i+k]*1e5)),n=((x+4e4)*1e5+z+4e4)*3e5+y,j=same.get(n);if(j===undefined)same.set(n,i);else{next[i]=next[j];next[j]=i}}
 // Short hair and a ponytail lie on the skin below the eyes too, long hair hangs beside it.
 const low=[];for(let i=0;i<hair.length;i+=3)if(eye-hair[i+1]>.02&&eye-hair[i+1]<.1&&hair[i+2]>-.03)low.push(i);
 const step=Math.max(1,Math.floor(low.length/150)),away=low.filter((_,n)=>n%step===0).map(i=>{let d=1;for(let j=0;j<rest.length;j+=3)d=Math.min(d,(rest[j]-hair[i])**2+(rest[j+1]-hair[i+1])**2+(rest[j+2]-hair[i+2])**2);return Math.sqrt(d)}).sort((a,b)=>a-b);
 const out={hair,points,next,snug:away[away.length>>1]<.012};known.set(rest,out);return out;
}
/** Moves the points `p` of the hair, in place. `hair`: where they are on the untouched head, `index`: its triangles, `skin`: {rest, normal, now}, the points of the untouched head, their normals, and the fitted head. */
export function cover(p,hair,index,{rest,normal,now},eye){
 const {points,next}=over(hair,index,rest,normal,eye);
 // Twice, since a push for one point can take a little away from its neighbour.
 for(let turn=0;turn<2;turn++)for(const [i,a,b,c,u,v,gap,x,y,z] of points){
  const at=k=>p[a+k]*(1-u-v)+p[b+k]*u+p[c+k]*v-now[i+k],short=gap-at(0)*x-at(1)*y-at(2)*z;
  if(short>0)for(const first of [a,b,c]){let j=first;do{p[j]+=short*x;p[j+1]+=short*y;p[j+2]+=short*z;j=next[j]}while(j!==first)}
 }
}
