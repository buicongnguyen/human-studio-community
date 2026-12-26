/* Human Studio Community · © 2026 Bui Cong Nguyen · SolluxLabs.com
 * SPDX-License-Identifier: MPL-2.0 */
// Waves and curls of Community are single flat strips. Each becomes a lock: round in its bends, and made of many fine ribbons.
import {mix,ramp,dot,cross,norm,clamp} from './hair-flow.js';
import {ribbon,MM} from './hair-mesh.js';
/** Finds pieces that are a ladder: two rows of points from root to tip. Rows are [left point, right point, triangle]. */
export function findLocks({I,piece,pieces,near},uv){
 const list=Array.from({length:pieces},()=>[]);piece.forEach((k,t)=>list[k].push(t));const out=[];
 for(const [k,tris] of list.entries()){
  if(tris.length<12)continue;
  const at=new Map();for(const t of tris)for(let j=0;j<3;j++){const v=I[3*t+j];if(!at.has(v))at.set(v,t)}
  if(at.size!==tris.length+2)continue;
  const points=[...at.keys()].sort((a,b)=>uv[2*a+1]-uv[2*b+1]||uv[2*a]-uv[2*b]),rows=[];let ok=points.length%2===0;
  for(let i=0;ok&&i<points.length;i+=2){const [a,b]=[points[i],points[i+1]];if(Math.abs(uv[2*a+1]-uv[2*b+1])>.002)ok=false;else rows.push(uv[2*a]<uv[2*b]?[a,b]:[b,a])}
  if(!ok)continue;
  // The triangles between two rows, for the tie to the old mesh.
  const row=new Map();rows.forEach((r,i)=>{row.set(r[0],i);row.set(r[1],i)});const cells=rows.map(()=>[]);
  for(const t of tris)cells[Math.min(row.get(I[3*t]),row.get(I[3*t+1]),row.get(I[3*t+2]))].push(t);
  if(cells.slice(0,-1).every(c=>c.length===2))out.push({piece:k,rows,cells,side:new Map(rows.flatMap(([a,b])=>[[a,0],[b,1]]))});
 }
 return out.length>20?out:[];
}
const curve=(a,b,c,d,t)=>.5*(2*b+(c-a)*t+(2*a-5*b+4*c-d)*t*t+(3*b-a-3*c+d)*t*t*t);
/** Fills `out` with ribbons along the locks. */
export function growLocks(out,{I,P},locks,{triangles,random,mid,unit,detail}){
 const start=out.index.length/3,share=locks.map(l=>l.rows.length*6+20),all=share.reduce((a,b)=>a+b,0);let spent=0;
 for(const [n,l] of locks.entries()){
  spent+=share[n];const until=start+triangles*spent/all,R=l.rows.length,own=random();
  // A place on the lock: `s` runs over the rows, `x` across from -1 to 1.
  const centre=[],half=[];
  for(const [a,b] of l.rows){centre.push([0,1,2].map(d=>(P[3*a+d]+P[3*b+d])/2));half.push([0,1,2].map(d=>(P[3*b+d]-P[3*a+d])/2))}
  const get=(A,s,d)=>{const i=clamp(Math.floor(s),0,R-2),f=s-i,q=j=>A[clamp(j,0,R-1)][d];return curve(q(i-1),q(i),q(i+1),q(i+2),f)};
  // About eight ribbons on each lock, with as many points as that allows. In a file for phones a long curl has only three.
  const few=triangles<450*locks.length,parts=clamp(Math.round(triangles*share[n]/all/2/(8*detail)),Math.round(R*(few?.75:.9)),Math.round(R*(R>40?1.8:2.6)));
  for(let k=0;k<400&&(k<(few?3:4)||out.index.length/3<until);k++){
   const broad=k<2,x0=broad?(k?.38:-.38):(random()*2-1)*1.05,wideShare=broad?.62:mix(.07,.2,random())/Math.sqrt(detail),spread=broad?0:(random()*2-1),wave=random()*6.3,cut=(broad?.97:1-.22*random()**2)*(R-1),from=random()**2*(broad?.02:.1)*(R-1),rows=[];
   const N=parts;
   for(let i=0;i<=N;i++){
    const s=from+(cut-from)*i/N,c=[0,1,2].map(d=>get(centre,s,d)),w=[0,1,2].map(d=>get(half,s,d)),a=[0,1,2].map(d=>get(centre,s+.4,d)-get(centre,s-.4,d)),D=norm(a),u=s/(R-1);
    let M=norm(cross(D,w));const o=[c[0]-mid[0],Math.max(-.02*unit,c[1]-mid[1]),c[2]-mid[2]],l1=Math.hypot(...o)||1;if(dot(M,o)<0)M=M.map(v=>-v);
    const across=x0*(1-.55*ramp(u,.55,1))+.12*Math.sin(wave+u*9),lift=(broad?-.8*k:2.6*spread*(1-Math.abs(x0)*.6)+.5)*MM*unit;
    const p=[0,1,2].map(d=>c[d]+across*w[d]+lift*M[d]),nn=norm([0,1,2].map(d=>.62*M[d]+.7*o[d]/l1+.35*across*w[d]/(Math.hypot(...w)||1)));
    // The triangle of the old lock at this place.
    const row=clamp(Math.floor(s),0,R-2),f=clamp(s-row,0,1),y=clamp(across*.5+.5,0,1);let best=null,miss=9;
    for(const t of l.cells[row]){
     const q=[0,1,2].map(j=>{const v=I[3*t+j];return [l.side.get(v),l.rows[row].includes(v)?0:1]}),det=(q[1][0]-q[0][0])*(q[2][1]-q[0][1])-(q[2][0]-q[0][0])*(q[1][1]-q[0][1]);
     const b=((y-q[0][0])*(q[2][1]-q[0][1])-(q[2][0]-q[0][0])*(f-q[0][1]))/det,g=((q[1][0]-q[0][0])*(f-q[0][1])-(y-q[0][0])*(q[1][1]-q[0][1]))/det,m=Math.max(0,-b,-g,b+g-1);if(m<miss){miss=m;best=[t,b,g]}}
    rows.push([...p,...nn,...best]);
   }
   const W=wideShare*Math.hypot(...half[R>>1]),tone=(broad?.8:mix(.9,1.06,random())+.05*spread)*(.93+.14*own),wide=(s,u)=>W*mix(.15,1,ramp(u,0,broad?.07:.14))*(1-.95*ramp(u,broad?.75:.6,1));wide.full=W;
   ribbon(out,rows,{layer:broad?0:2,wide,parts,round:.18,tilt:.12*(random()-.5),slope:.3*(random()-.5),lean:()=>broad?0:.5*spread,warm:random(),mark:own,shift:Math.floor(random()*16)/16,flip:random()<.5?-1:1,phase:random()*7,unit,most:240,
    shade:(s,u)=>tone*mix(.72,1,ramp(u,0,.12))*mix(.95,1.06,u)});
  }
 }
}
