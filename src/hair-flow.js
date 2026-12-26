/* Human Studio Community · © 2026 Bui Cong Nguyen · SolluxLabs.com
 * SPDX-License-Identifier: MPL-2.0 */
// Which way hair runs over the mesh of a hairstyle. The picture on the mesh shows drawn strands: their direction, laid
// on the surface and made smooth, is a field that can be followed from the root of a hair to its tip.
export const mix=(a,b,t)=>a+(b-a)*t,clamp=(v,a,b)=>v<a?a:v>b?b:v;
export const ramp=(v,a,b)=>{const t=clamp((v-a)/(b-a),0,1);return t*t*(3-2*t)};
/** Always the same row of random numbers. */
export function dice(seed){let a=seed>>>0;return()=>{a=a+0x6D2B79F5|0;let t=Math.imul(a^a>>>15,1|a);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296}}
const hash=(x,y,z)=>{let h=Math.imul(x,374761393)+Math.imul(y,668265263)+Math.imul(z,2147483647)|0;h=Math.imul(h^h>>>13,1274126177);return((h^h>>>16)>>>0)/4294967296};
/** Smooth random numbers in space, -1 to 1. */
export function noise(x,y,z){
 const i=Math.floor(x),j=Math.floor(y),k=Math.floor(z);let u=x-i,v=y-j,w=z-k;u*=u*(3-2*u);v*=v*(3-2*v);w*=w*(3-2*w);
 const row=(b,c)=>mix(hash(i,j+b,k+c),hash(i+1,j+b,k+c),u);
 return 2*mix(mix(row(0,0),row(1,0),v),mix(row(0,1),row(1,1),v),w)-1;
}
const unit=(a,o=0)=>{const l=Math.hypot(a[o],a[o+1],a[o+2])||1;a[o]/=l;a[o+1]/=l;a[o+2]/=l;return a};
export const dot=(a,b)=>a[0]*b[0]+a[1]*b[1]+a[2]*b[2],cross=(a,b)=>[a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]],norm=v=>unit(v);

/** A mesh whose cuts in the picture are closed again: points, neighbours over each edge, smooth normals. */
export function surface({position:P,index:I}){
 const n=P.length/3,own=new Int32Array(n),first=new Map(),near=new Int32Array(I.length).fill(-1),edges=new Map();
 for(let i=0;i<n;i++){const k=Math.round(P[3*i]*2e4)+','+Math.round(P[3*i+1]*2e4)+','+Math.round(P[3*i+2]*2e4);if(!first.has(k))first.set(k,i);own[i]=first.get(k)}
 const flat=new Float32Array(I.length),area=new Float32Array(I.length/3),N=new Float32Array(3*n);
 for(let t=0;t<I.length;t+=3){
  const [a,b,c]=[3*I[t],3*I[t+1],3*I[t+2]],v=cross([P[b]-P[a],P[b+1]-P[a+1],P[b+2]-P[a+2]],[P[c]-P[a],P[c+1]-P[a+1],P[c+2]-P[a+2]]);
  area[t/3]=Math.hypot(...v)/2;
  for(let k=0;k<3;k++){const o=3*own[I[t+k]];for(let d=0;d<3;d++)N[o+d]+=v[d]}
  unit(v);flat.set(v,t);
  for(let k=0;k<3;k++){
   const p=own[I[t+k]],q=own[I[t+(k+1)%3]];if(p===q)continue;
   const key=p<q?p*n+q:q*n+p,other=edges.get(key);
   if(other===undefined)edges.set(key,t+k);else if(near[other]<0){near[other]=t+k;near[t+k]=other}
  }
 }
 for(let i=0;i<n;i++){if(own[i]===i)unit(N,3*i);else for(let d=0;d<3;d++)N[3*i+d]=N[3*own[i]+d]}
 // The old mesh is coarse. Its normals take part of their neighbours, or every edge would show as a bend in the light.
 for(let r=0;r<3;r++){
  const sum=N.slice();
  for(let t=0;t<I.length;t+=3)for(let k=0;k<3;k++){const a=3*own[I[t+k]],b=3*own[I[t+(k+1)%3]];if(N[a]*N[b]+N[a+1]*N[b+1]+N[a+2]*N[b+2]>.3)for(let d=0;d<3;d++){sum[a+d]+=.3*N[b+d];sum[b+d]+=.3*N[a+d]}}
  for(let i=0;i<n;i++)if(own[i]===i)unit(sum,3*i);N.set(sum);
 }
 for(let i=0;i<n;i++)if(own[i]!==i)for(let d=0;d<3;d++)N[3*i+d]=N[3*own[i]+d];
 // Pieces that hang together.
 const piece=new Int32Array(I.length/3).fill(-1);let pieces=0;
 for(let s=0;s<piece.length;s++){if(piece[s]>=0)continue;const stack=[s];piece[s]=pieces;while(stack.length){const t=stack.pop();for(let k=0;k<3;k++){const o=near[3*t+k];if(o>=0&&piece[o/3|0]<0){piece[o/3|0]=pieces;stack.push(o/3|0)}}}pieces++}
 return {P,I,N,own,near,flat,area,piece,pieces};
}
/** The direction of the hair at each point of the mesh. `picture` is {data,width,height}. */
export function flowField(mesh,uv,picture,{rounds=10}={}){
 const {P,I,N,own}=mesh,{data,width:w,height:h}=picture,n=P.length/3,grey=(x,y)=>{const i=4*(clamp(y,0,h-1)*w+clamp(x,0,w-1));return data[i]+data[i+1]+data[i+2]};
 const own6=new Float32Array(6*n),add=(o,d,s)=>{own6[o]+=s*d[0]*d[0];own6[o+1]+=s*d[1]*d[1];own6[o+2]+=s*d[2]*d[2];own6[o+3]+=s*d[0]*d[1];own6[o+4]+=s*d[0]*d[2];own6[o+5]+=s*d[1]*d[2]};
 for(let t=0;t<I.length;t+=3){
  const v=[I[t],I[t+1],I[t+2]],x=v.map(i=>uv[2*i]*w),y=v.map(i=>uv[2*i+1]*h),det=(x[1]-x[0])*(y[2]-y[0])-(x[2]-x[0])*(y[1]-y[0]);
  if(Math.abs(det)<1e-3)continue;
  let xx=0,yy=0,xy=0,many=clamp(Math.ceil(Math.sqrt(Math.abs(det))/2),3,9);
  for(let a=0;a<many;a++)for(let b=0;a+b<many;b++){
   const p=(a+.33)/many,q=(b+.33)/many,i=Math.floor(x[0]+p*(x[1]-x[0])+q*(x[2]-x[0])),j=Math.floor(y[0]+p*(y[1]-y[0])+q*(y[2]-y[0]));
   const at=4*(clamp(j,0,h-1)*w+clamp(i,0,w-1));if(data[at+3]<128)continue;
   const gx=grey(i+1,j)-grey(i-1,j)+.5*(grey(i+1,j-1)-grey(i-1,j-1)+grey(i+1,j+1)-grey(i-1,j+1)),gy=grey(i,j+1)-grey(i,j-1)+.5*(grey(i-1,j+1)-grey(i-1,j-1)+grey(i+1,j+1)-grey(i+1,j-1)),g=1/(gx*gx+gy*gy+400);
   xx+=gx*gx*g;yy+=gy*gy*g;xy+=gx*gy*g;
  }
  const sum=xx+yy;if(sum<1e-6)continue;
  // Strands run across the change of light.
  const turn=.5*Math.atan2(2*xy,xx-yy)+Math.PI/2,sure=Math.hypot(xx-yy,2*xy)/sum,dx=Math.cos(turn),dy=Math.sin(turn);
  const p=(dx*(y[2]-y[0])-dy*(x[2]-x[0]))/det,q=(dy*(x[1]-x[0])-dx*(y[1]-y[0]))/det,d=[0,1,2].map(k=>p*(P[3*v[1]+k]-P[3*v[0]+k])+q*(P[3*v[2]+k]-P[3*v[0]+k]));
  norm(d);for(const i of v)add(6*own[i],d,mesh.area[t/3]*1e4*sure*sure+1e-6);
 }
 // Each point asks its neighbours, and keeps part of what its own picture says.
 let now=own6.slice();
 for(let r=0;r<rounds;r++){
  const next=own6.slice();for(let i=0;i<next.length;i++)next[i]*=.5;
  for(let t=0;t<I.length;t+=3)for(let k=0;k<3;k++){const a=6*own[I[t+k]],b=6*own[I[t+(k+1)%3]];for(let d=0;d<6;d++){next[a+d]+=.16*now[b+d];next[b+d]+=.16*now[a+d]}}
  now=next;
 }
 const F=new Float32Array(3*n);
 for(let i=0;i<n;i++){
  if(own[i]!==i)continue;
  const m=now.subarray(6*i,6*i+6),k=[N[3*i],N[3*i+1],N[3*i+2]];let d=[.13,-.9,.21];
  const flat=()=>{const s=dot(d,k);d=norm([d[0]-s*k[0],d[1]-s*k[1],d[2]-s*k[2]])};flat();
  if(m[0]+m[1]+m[2]>0)for(let r=0;r<24;r++){d=norm([m[0]*d[0]+m[3]*d[1]+m[4]*d[2],m[3]*d[0]+m[1]*d[1]+m[5]*d[2],m[4]*d[0]+m[5]*d[1]+m[2]*d[2]]);if(!(dot(d,d)>.5)){d=[0,-1,0];break}flat()}
  F.set(d,3*i);
 }
 for(let i=0;i<n;i++)if(own[i]!==i)F.copyWithin(3*i,3*own[i],3*own[i]+3);
 return F;
}
/** Smooth place and normal of a point inside a triangle: the flat mesh gets the roundness that its normals promise. */
export function place(mesh,t,b,c,out,round=.75){
 const {P,I,N}=mesh,v=[3*I[3*t],3*I[3*t+1],3*I[3*t+2]],w=[1-b-c,b,c];let x=0,y=0,z=0,p=0,q=0,r=0;
 for(let k=0;k<3;k++){x+=w[k]*P[v[k]];y+=w[k]*P[v[k]+1];z+=w[k]*P[v[k]+2];p+=w[k]*N[v[k]];q+=w[k]*N[v[k]+1];r+=w[k]*N[v[k]+2]}
 let X=0,Y=0,Z=0;
 for(let k=0;k<3;k++){const o=v[k],s=w[k]*((x-P[o])*N[o]+(y-P[o+1])*N[o+1]+(z-P[o+2])*N[o+2]);X-=s*N[o];Y-=s*N[o+1];Z-=s*N[o+2]}
 const l=Math.hypot(p,q,r)||1;
 out[0]=x+round*X;out[1]=y+round*Y;out[2]=z+round*Z;out[3]=p/l;out[4]=q/l;out[5]=r/l;return out;
}
/** Follow the hair from a point in triangle `t`. `fall(p)` says roughly where tips are; `sway(p)` turns the way a little.
 *  Gives rows of [x,y,z, nx,ny,nz, triangle, b, c] and why it ended: edge, ridge (a parting), clear (no hair in the picture) or long. */
export function follow(mesh,F,t,b,c,{down=true,fall,sway=()=>0,open=()=>true,most=2,step=.008,over=0,course=null,wall=null}){
 const {P,I,near,flat}=mesh,rows=[],p=new Array(6);let gone=0,last=null,why='long',side0=null;
 for(let n=0;n<600;n++){
  place(mesh,t,b,c,p);
  // The parting is a wall between both sides. The last point lies on it.
  if(wall){
   const at=wall(p);if(at===null)side0=null;
   else if(side0!==null&&side0*at<0){const q=rows.at(-1),f=side0/(side0-at),r=[...p,t,b,c];for(let k=0;k<6;k++)r[k]=q[k]+(p[k]-q[k])*f;rows.push(r);why='ridge';break}
   else side0=at;
  }
  rows.push([...p,t,b,c]);
  if(gone>=most)break;
  if(n&&!open(t,b,c)){why='clear';break}
  const i=[I[3*t],I[3*t+1],I[3*t+2]],w=[1-b-c,b,c],d=[0,0,0],k=[flat[3*t],flat[3*t+1],flat[3*t+2]],a=[F[3*i[0]],F[3*i[0]+1],F[3*i[0]+2]];
  for(let j=0;j<3;j++){const o=3*i[j],s=j&&a[0]*F[o]+a[1]*F[o+1]+a[2]*F[o+2]<0?-w[j]:w[j];d[0]+=s*F[o];d[1]+=s*F[o+1];d[2]+=s*F[o+2]}
  const lean=dot(d,k);for(let j=0;j<3;j++)d[j]-=lean*k[j];
  norm(d);if(!(dot(d,d)>.5))break;
  const way=course??fall(p);let s=dot(d,way);
  if(course){for(let j=0;j<3;j++)d[j]=course[j]-dot(course,k)*k[j];norm(d);s=1}
  // Where hair changes its side is the parting. In flat places the last direction decides.
  else if(last){const on=dot(d,last);if(!down&&why!=='over'&&on*s>0&&Math.abs(s)>.12){why='ridge';if(!over)break;most=Math.min(most,gone+over);why='over'}s=on<0?-1:1;if(!down)s=-s}
  if(s<0)for(let j=0;j<3;j++)d[j]=-d[j];
  const turn=sway(p),side=cross(k,d);for(let j=0;j<3;j++)d[j]+=turn*side[j];
  if(!down)for(let j=0;j<3;j++)d[j]=-d[j];
  last=d.slice();
  // The same step in the measure of the triangle.
  const A=3*i[0],B=3*i[1],C=3*i[2],e=[P[B]-P[A],P[B+1]-P[A+1],P[B+2]-P[A+2]],f=[P[C]-P[A],P[C+1]-P[A+1],P[C+2]-P[A+2]];
  const ee=dot(e,e),ff=dot(f,f),ef=dot(e,f),de=dot(d,e),df=dot(d,f),det=ee*ff-ef*ef;if(!(det>1e-20)){if(n)rows.pop();break} // A triangle without a surface cannot carry a hair.
  const u=(ff*de-ef*df)/det,v=(ee*df-ef*de)/det,q=-u-v;
  let go=step,out=-1;
  for(const [k,now,rate] of [[0,c,v],[1,1-b-c,q],[2,b,u]])if(rate<-1e-9){const g=Math.max(0,-now/rate);if(g<go){go=g;out=k}} // Edge k lies opposite: 0 is c=0, 1 is a=0, 2 is b=0.
  b+=go*u;c+=go*v;gone+=go;
  if(out<0)continue;
  const o=near[3*t+out];if(o<0){place(mesh,t,b,c,p);rows.push([...p,t,b,c]);why='edge';break}
  const to=o/3|0;if(flat[3*to]*k[0]+flat[3*to+1]*k[1]+flat[3*to+2]*k[2]<-.3){why='edge';break}
  // Where on the edge: measured from its first corner, and turned round on the other side.
  const w2=[1-b-c,b,c],share=clamp(w2[(out+1)%3]/((w2[out]+w2[(out+1)%3])||1),0,1),x=[0,0,0],m=o%3,same=mesh.own[I[o]]===mesh.own[i[out]];
  x[m]=same?1-share:share;x[(m+1)%3]=1-x[m];
  // A little inside, so that the next step starts on this side.
  t=to;b=mix(x[1],1/3,1e-3);c=mix(x[2],1/3,1e-3);
 }
 return {rows,why,length:gone};
}
