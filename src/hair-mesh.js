/* Human Studio Community · © 2026 Bui Cong Nguyen · SolluxLabs.com
 * SPDX-License-Identifier: MPL-2.0 */
// Turns the ways of hairs into thin ribbons, takes the skin weights of the old hair, and ties the new mesh to the old one.
import {mix,clamp,ramp,dot,cross,norm} from './hair-flow.js';
export const MM=.001;
export const sheet=()=>({position:[],normal:[],tangent:[],tone:[],warm:[],mark:[],uv:[],tri:[],layer:[],index:[],spots:[],strands:0});
/** One hair. `path` has rows of [x,y,z, nx,ny,nz, triangle, b, c]. wide(s,u): half width in metres. shade(s,u): how light.
 *  step: the length of a straight part; bends get more points. round: how much light bends around the ribbon.
 *  stray: a single hair, which is left out from far away; the sign of its tangent says so.
 *  tilt, slope: turns the light on this hair a little to the side, or along it, so that the shine does not end in one line. */
export function ribbon(out,path,{layer=0,wide,shade,step,lean=()=>0,round=.2,warm=1,mark=0,shift=0,flip=1,phase=0,unit=1,most=90,tilt=0,slope=0,parts=0,stray=false}){
 const n=path.length,cum=[0],len=[0],way=(i,j)=>norm([path[j][0]-path[i][0],path[j][1]-path[i][1],path[j][2]-path[i][2]]);
 for(let i=1;i<n;i++){
  const a=path[i-1],b=path[i],d=Math.hypot(b[0]-a[0],b[1]-a[1],b[2]-a[2]);len.push(len[i-1]+d);
  const c=i>1&&i<n-1?dot(way(i-2,i-1),way(i,i+1)):1;cum.push(cum[i-1]+d+.055*unit*Math.acos(clamp(c,-1,1)));
 }
 const L=len[n-1];if(L<.006*unit)return;const count=parts||clamp(Math.round(cum[n-1]/step),3,most),pts=[];
 for(let k=0,j=1;k<=count;k++){
  const v=cum[n-1]*k/count;while(j<n-1&&cum[j]<v)j++;
  const f=clamp((v-cum[j-1])/((cum[j]-cum[j-1])||1),0,1),a=path[j-1],b=path[j],s=mix(len[j-1],len[j],f),r=f<.5?a:b;
  pts.push({p:[mix(a[0],b[0],f),mix(a[1],b[1],f),mix(a[2],b[2],f)],n:norm([mix(a[3],b[3],f),mix(a[4],b[4],f),mix(a[5],b[5],f)]),t:r[6],s,u:s/L});out.spots.push([r[6],r[7],r[8]],null);
 }
 const base=out.position.length/3;
 for(let k=0;k<=count;k++){
  const {p,n:N,t,s,u}=pts[k],a=pts[Math.max(0,k-1)].p,b=pts[Math.min(count,k+1)].p,D=norm([b[0]-a[0],b[1]-a[1],b[2]-a[2]]),X=norm(cross(D,N)),M=cross(X,D),l=lean(s,u),c=Math.cos(l),i=Math.sin(l),w=wide(s,u),tone=shade(s,u);
  for(const e of [-1,1]){
   for(let d=0;d<3;d++)out.position.push(p[d]+e*w*(X[d]*c+M[d]*i));
   out.normal.push(...norm([0,1,2].map(d=>N[d]+(e*round+tilt)*X[d]+slope*D[d])));out.tangent.push(D[0],D[1],D[2],stray?-1:1);
   out.tone.push(tone);out.warm.push(warm);out.mark.push(mark);out.uv.push(shift+flip*(e*.5+.5)*wide.full/MM/unit*.11,phase+s/unit*1.6);out.tri.push(t);out.layer.push(layer);
  }
  if(k){const i=base+2*k;out.index.push(i-2,i-1,i,i-1,i+1,i)}
 }
 out.strands++;
}
/** Makes the arrays of the mesh. `mesh` is the old surface {I,P}, `hair` has its skin weights. */
export function pack(out,{I,P},hair){
 const n=out.position.length/3,bone=new Uint16Array(4*n),weight=new Float32Array(4*n),{skinWeight:W,skinIndex:B}=hair;
 for(let i=0;i<n;i++){
  const spot=out.spots[i];if(!spot){bone.copyWithin(4*i,4*i-4,4*i);weight.copyWithin(4*i,4*i-4,4*i);continue} // The other side of the ribbon.
  const [t,b,c]=spot,sum=new Map();
  for(const [k,w] of [[0,1-b-c],[1,b],[2,c]])for(let j=0;j<4;j++){const at=4*I[3*t+k]+j,v=w*W[at];if(v>0)sum.set(B[at],(sum.get(B[at])||0)+v)}
  const best=[...sum].sort((x,y)=>y[1]-x[1]).slice(0,4),all=best.reduce((s,r)=>s+r[1],0)||1;
  for(let k=0;k<best.length;k++){bone[4*i+k]=best[k][0];weight[4*i+k]=best[k][1]/all}
 }
 const floats=k=>Float32Array.from(out[k]),position=floats('position'),normal=floats('normal'),tangent=floats('tangent'),tri=Uint32Array.from(out.tri);
 return {position,normal,tangent,tone:floats('tone'),warm:floats('warm'),mark:floats('mark'),uv:floats('uv'),layer:Uint8Array.from(out.layer),index:Uint32Array.from(out.index),skinIndex:bone,skinWeight:weight,tri,strands:out.strands,frame:I,rest:P};
}
// The frame of a triangle: two edges and its normal.
const frames=(I,P)=>{const F=new Float32Array(3*I.length);for(let t=0;t<I.length;t+=3){const a=3*I[t],b=3*I[t+1],c=3*I[t+2],e=[P[b]-P[a],P[b+1]-P[a+1],P[b+2]-P[a+2]],f=[P[c]-P[a],P[c+1]-P[a+1],P[c+2]-P[a+2]];F.set(e,3*t);F.set(f,3*t+3);F.set(norm(cross(e,f)),3*t+6)}return F};
/** Remembers every point in the frame of its triangle. The result puts all points on a mesh with new places. */
export function tieTo(I,P,tri,position,normal,tangent){
 const F=frames(I,P),n=tri.length,own=new Float32Array(9*n);
 for(let i=0;i<n;i++){
  const o=9*tri[i],a=3*I[3*tri[i]],e=F.subarray(o,o+3),f=F.subarray(o+3,o+6),k=F.subarray(o+6,o+9),ee=dot(e,e),ff=dot(f,f),ef=dot(e,f),det=ee*ff-ef*ef||1;
  const write=(at,x,y,z)=>{const d=[x,y,z],de=dot(d,e),df=dot(d,f);own[at]=(ff*de-ef*df)/det;own[at+1]=(ee*df-ef*de)/det;own[at+2]=dot(d,k)};
  write(9*i,position[3*i]-P[a],position[3*i+1]-P[a+1],position[3*i+2]-P[a+2]);write(9*i+3,normal[3*i],normal[3*i+1],normal[3*i+2]);write(9*i+6,tangent[4*i],tangent[4*i+1],tangent[4*i+2]);
 }
 return (P,position,normal,tangent)=>{
  const F=frames(I,P);
  const turn=(q,o,to,i)=>{let x=own[q]*F[o]+own[q+1]*F[o+3]+own[q+2]*F[o+6],y=own[q]*F[o+1]+own[q+1]*F[o+4]+own[q+2]*F[o+7],z=own[q]*F[o+2]+own[q+1]*F[o+5]+own[q+2]*F[o+8],l=1/(Math.sqrt(x*x+y*y+z*z)||1);to[i]=x*l;to[i+1]=y*l;to[i+2]=z*l};
  for(let i=0;i<n;i++){
   const o=9*tri[i],a=3*I[3*tri[i]],q=9*i;
   for(let k=0;k<3;k++)position[3*i+k]=P[a+k]+own[q]*F[o+k]+own[q+1]*F[o+3+k]+own[q+2]*F[o+6+k];
   turn(q+3,o,normal,3*i);turn(q+6,o,tangent,4*i);
  }
 };
}
/** Hair that has come from a worker as plain numbers can follow the old mesh with `tie`. */
export const tied=g=>Object.assign(g,{tie:tieTo(g.frame,g.rest,g.tri,g.position,g.normal,g.tangent)});
