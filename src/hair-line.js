/* Human Studio Community · © 2026 Bui Cong Nguyen · SolluxLabs.com
 * SPDX-License-Identifier: MPL-2.0 */
// Where hair meets skin: the nearest place on the head, and the line where a hairstyle begins.
import {clamp,dot,norm,ramp} from './hair-flow.js';
/** The nearest place on the skin of the head: a grid of its points, then the triangles around the best one. */
export function skinFinder({position:P,index:I,normal:N}){
 const size=.012,n=P.length/3,low=[9,9,9],high=[-9,-9,-9];for(let i=0;i<P.length;i++){const k=i%3;low[k]=Math.min(low[k],P[i]);high[k]=Math.max(high[k],P[i])}
 const many=low.map((v,k)=>Math.floor((high[k]-v)/size)+1),cells=Array.from({length:many[0]*many[1]*many[2]},()=>[]),round=Array.from({length:n},()=>[]),at=(v,k)=>Math.floor((v-low[k])/size);
 for(let i=0;i<n;i++)cells[(at(P[3*i],0)*many[1]+at(P[3*i+1],1))*many[2]+at(P[3*i+2],2)].push(i);
 for(let t=0;t<I.length;t++)round[I[t]].push(t-t%3);
 return p=>{
  const [X,Y,Z]=p,cx=at(X,0),cy=at(Y,1),cz=at(Z,2);let best=-1,far=9;
  for(let r=1;r<4&&best<0;r++)for(let x=Math.max(0,cx-r);x<=cx+r&&x<many[0];x++)for(let y=Math.max(0,cy-r);y<=cy+r&&y<many[1];y++)for(let z=Math.max(0,cz-r);z<=cz+r&&z<many[2];z++)for(const i of cells[(x*many[1]+y)*many[2]+z]){const d=(P[3*i]-X)**2+(P[3*i+1]-Y)**2+(P[3*i+2]-Z)**2;if(d<far){far=d;best=i}}
  if(best<0)return null;
  // Lay the point on the plane of each triangle that meets there, and keep it inside.
  let on=-1,U=0,V=0;far=9;
  const test=t=>{
   const a=3*I[t],b=3*I[t+1],c=3*I[t+2],ax=P[a],ay=P[a+1],az=P[a+2],ex=P[b]-ax,ey=P[b+1]-ay,ez=P[b+2]-az,fx=P[c]-ax,fy=P[c+1]-ay,fz=P[c+2]-az,dx=X-ax,dy=Y-ay,dz=Z-az;
   const ee=ex*ex+ey*ey+ez*ez,ff=fx*fx+fy*fy+fz*fz,ef=ex*fx+ey*fy+ez*fz,de=dx*ex+dy*ey+dz*ez,df=dx*fx+dy*fy+dz*fz,det=ee*ff-ef*ef;if(det<1e-20)return;
   let u=clamp((ff*de-ef*df)/det,0,1),v=clamp((ee*df-ef*de)/det,0,1);if(u+v>1){const s=u+v;u/=s;v/=s}
   const l=(u*ex+v*fx-dx)**2+(u*ey+v*fy-dy)**2+(u*ez+v*fz-dz)**2;if(l<far){far=l;on=t;U=u;V=v}
  };
  round[best].forEach(test);
  // On the rim of the triangle, the right one can be the next one: in the large triangles of a file for phones, the nearest corner
  // is often one of another triangle.
  if(on<0||U<1e-6||V<1e-6||U+V>1-1e-6)for(const c of new Set(round[best].flatMap(t=>[I[t],I[t+1],I[t+2]])))if(c!==best)round[c].forEach(test);
  if(on<0)return null;
  const a=3*I[on],b=3*I[on+1],c=3*I[on+2],mid=(M,k)=>(1-U-V)*M[a+k]+U*M[b+k]+V*M[c+k];
  return {t:on/3,b:U,c:V,at:[mid(P,0),mid(P,1),mid(P,2)],far:Math.sqrt(far),normal:norm([mid(N,0),mid(N,1),mid(N,2)])};
 };
}
/** The skin of a file for phones has so few points that the hairline would get corners: there each triangle is cut in four.
 *  The first points stay the same. */
export function closer(head,eye,unit){
 const {position:P,normal:N,index:I}=head,sides=[];
 for(let t=0;t<I.length;t+=3)if(P[3*I[t]+1]>eye[1]+.03*unit)for(let k=0;k<3;k++){const a=3*I[t+k],b=3*I[t+(k+1)%3];sides.push(Math.hypot(P[a]-P[b],P[a+1]-P[b+1],P[a+2]-P[b+2]))}
 if(!(sides.sort((a,b)=>a-b)[sides.length>>1]>.017*unit))return head;
 const position=Array.from(P),normal=Array.from(N),index=[],known=new Map(),half=(a,b)=>{const k=a<b?a*1e6+b:b*1e6+a;let i=known.get(k);if(i===undefined){known.set(k,i=position.length/3);const at=[0,1,2].map(d=>(P[3*a+d]+P[3*b+d])/2);position.push(...at);normal.push(...norm([0,1,2].map(d=>N[3*a+d]+N[3*b+d])))}return i};
 for(let t=0;t<I.length;t+=3){const [a,b,c]=[I[t],I[t+1],I[t+2]],d=half(a,b),e=half(b,c),f=half(c,a);index.push(a,d,f,d,b,e,f,e,c,d,e,f)}
 return {position:Float32Array.from(position),normal:Float32Array.from(normal),index:Uint32Array.from(index)};
}
/** Where hair begins on bare skin. The edge of the old mesh is jagged and has notches, so the line is drawn on the head: how far
 *  each point of the skin is from the hair above it, made smooth, gives a line with the way out of the hair at each of its pieces.
 *  `place` finds the nearest place on the hair. */
export function hairline(mesh,head,skin,place,eye,mid,unit){
 const {P,I,own,near}=mesh,n=P.length/3,cell=.012*unit,cells=new Map(),key=(x,y,z)=>x*73856093^y*19349663^z*83492791,at=v=>Math.floor(v/cell),reach=2;
 const put=(x,y,z)=>{const k=key(at(x),at(y),at(z));(cells.get(k)??cells.set(k,[]).get(k)).push(x,y,z)};
 const sides=[[.5,.5,0],[0,.5,.5],[.5,0,.5],[1/3,1/3,1/3]];
 for(let t=0;t<I.length;t+=3){
  const v=[0,1,2].map(k=>3*I[t+k]);if(v.every(a=>P[a+1]<eye[1]-.12*unit))continue;
  for(const [a,b,c] of sides)put(...[0,1,2].map(k=>a*P[v[0]+k]+b*P[v[1]+k]+c*P[v[2]+k]));
  for(let k=0;k<3;k++)if(near[t+k]<0){const a=v[k],b=v[(k+1)%3],m=Math.ceil(Math.hypot(P[a]-P[b],P[a+1]-P[b+1],P[a+2]-P[b+2])/(.003*unit));for(let j=0;j<=m;j++)put(...[0,1,2].map(d=>P[a+d]+(P[b+d]-P[a+d])*j/m))}
 }
 const {position:H,normal:N,index:J}=head,m=H.length/3,same=new Map(),id=new Int32Array(m),most=.024*unit;let far=new Float32Array(m).fill(most);
 for(let i=0;i<m;i++){const k=Math.round(H[3*i]*2e4)+','+Math.round(H[3*i+1]*2e4)+','+Math.round(H[3*i+2]*2e4);if(!same.has(k))same.set(k,i);id[i]=same.get(k)}
 for(let i=0;i<m;i++){
  const [x,y,z]=[H[3*i],H[3*i+1],H[3*i+2]];if(id[i]!==i||y<eye[1]-.12*unit)continue;let best=most**2;
  for(let a=-reach;a<=reach;a++)for(let b=-reach;b<=reach;b++)for(let c=-reach;c<=reach;c++){
   const list=cells.get(key(at(x)+a,at(y)+b,at(z)+c));if(!list)continue;
   for(let j=0;j<list.length;j+=3){const p=list[j]-x,q=list[j+1]-y,r=list[j+2]-z,h=p*N[3*i]+q*N[3*i+1]+r*N[3*i+2];if(h<-.008*unit||h>.02*unit)continue;const d=p*p+q*q+r*r-h*h;if(d<best)best=d}
  }
  // Under hair that stands off, or behind the ear, the skin is covered too.
  if(best>.004**2*unit*unit)lift:for(const h of [.026,.038,.05,.062]){
   const p=x+h*unit*N[3*i],q=y+h*unit*N[3*i+1],r=z+h*unit*N[3*i+2];
   for(let a=-1;a<2;a++)for(let b=-1;b<2;b++)for(let c=-1;c<2;c++){const list=cells.get(key(at(p)+a,at(q)+b,at(r)+c));if(list)for(let j=0;j<list.length;j+=3)if((list[j]-p)**2+(list[j+1]-q)**2+(list[j+2]-r)**2<(.0095*unit)**2){best=0;break lift}}
  }
  far[i]=Math.sqrt(Math.max(0,best));
 }
 for(let pass=0;pass<3;pass++){
  const sum=far.map(v=>2*v),many=new Float32Array(m).fill(2);
  for(let k=0;k<J.length;k++){const a=id[J[k]],b=id[J[k-k%3+(k+1)%3]];sum[a]+=far[b];sum[b]+=far[a];many[a]++;many[b]++}
  far=sum.map((v,i)=>v/many[i]);
 }
 const cut=.0045*unit,line=[],outside=i=>far[id[i]]>cut;
 for(let t=0;t<J.length;t+=3){
  const v=[J[t],J[t+1],J[t+2]],o=v.map(outside);if(o[0]===o[1]&&o[1]===o[2])continue;
  const ends=[];for(let k=0;k<3;k++){const a=v[k],b=v[(k+1)%3];if(o[k]===o[(k+1)%3])continue;const f=(cut-far[id[a]])/(far[id[b]]-far[id[a]]);ends.push([0,1,2].map(d=>H[3*a+d]+f*(H[3*b+d]-H[3*a+d])))}
  const e=ends[1].map((x,d)=>x-ends[0][d]),long=Math.hypot(...e),p=ends[0].map((x,d)=>x+e[d]/2);if(long<1e-5||p[2]>mid[2]&&p[1]<eye[1]-.005*unit||p[1]<eye[1]-.1*unit)continue;
  // Out of the hair: across the line, towards the corner that is outside.
  const lone=o.indexOf(o.filter(Boolean).length===1),c=[0,1,2].map(d=>H[3*v[lone]+d]-p[d]),s=o[lone]?1:-1,l=dot(c,e)/long/long,way=norm(c.map((x,d)=>s*(x-l*e[d])));
  const q=place(p.map((x,d)=>x-.006*unit*way[d]));if(!q||q.far>.017*unit)continue;
  line.push({from:ends[0],to:ends[1],at:p,way,long,place:q});
 }
 // One piece alone says little: the way out is the mean of its neighbours.
 for(const e of line)e.even=[0,0,0];
 for(const e of line)for(const f of line){const d=(e.at[0]-f.at[0])**2+(e.at[1]-f.at[1])**2+(e.at[2]-f.at[2])**2,k=f.long*Math.exp(-d/(2*(.007*unit)**2));for(let j=0;j<3;j++)e.even[j]+=k*f.way[j]}
 for(const e of line)e.way=norm(e.even);
 return {line,cover:i=>far[id[i]],same:i=>id[i],outside:s=>{const j=[0,1,2].map(k=>J[3*s.t+k]);return (1-s.b-s.c)*far[id[j[0]]]+s.b*far[id[j[1]]]+s.c*far[id[j[2]]]>cut}};
}
/** What most of the line around a piece says, instead of each piece alone. That closes notches and teeth. */
export function agree(line,test,unit,reach=.011){
 const own=line.map(e=>test(e)?1:-1);
 return line.filter(e=>line.reduce((s,f,i)=>s+own[i]*f.long*Math.exp(-((e.at[0]-f.at[0])**2+(e.at[1]-f.at[1])**2+(e.at[2]-f.at[2])**2)/(2*(reach*unit)**2)),0)>0);
}
/** How much of the skin takes the colour of the hair, for each point of the head: full where many roots are and under the hair
 *  of the crown, and nothing on a forehead below a fringe or on a cheek beside long hair. `parted` tells how close a point is to the
 *  parting: skin as light as the face would be a row of bright dots between dark hairs there. */
export function shadeScalp({position:H,index:J},{cover,same},roots,eye,mid,unit,parted=()=>0){
 const n=H.length/3,cell=.01*unit,cells=new Map(),at=v=>Math.floor(v/cell),out=new Float32Array(n),wide=.005*unit;
 for(const p of roots){const k=p.map(at).join();(cells.get(k)??cells.set(k,[]).get(k)).push(p)}
 for(let i=0;i<n;i++){
  if(same(i)!==i)continue;const [x,y,z]=[H[3*i],H[3*i+1],H[3*i+2]];if(y<eye[1]-.1*unit)continue;let sum=0;
  for(let a=-1;a<2;a++)for(let b=-1;b<2;b++)for(let c=-1;c<2;c++)for(const p of cells.get([at(x)+a,at(y)+b,at(z)+c].join())??[]){const d=(p[0]-x)**2+(p[1]-y)**2+(p[2]-z)**2;if(d<cell*cell)sum+=Math.exp(-d/(2*wide*wide))}
  const under=1-ramp(cover(i),.001*unit,.006*unit),top=ramp(y,eye[1]+.08*unit,eye[1]+.095*unit),behind=ramp(mid[2]-z,0,.02*unit)*ramp(y,eye[1]+.015*unit,eye[1]+.035*unit);
  out[i]=Math.max(1-Math.exp(-sum/5),under*Math.max(top,behind),parted([x,y,z]));
 }
 for(let i=0;i<n;i++)out[i]=out[same(i)];return out;
}
/** For every point of the hair mesh: how far it is from the hairline, and from any open edge. */
export function distances(mesh,skin,{line,outside},eye,unit){
 const {P,I,own,near}=mesh,n=P.length/3,points=line.flatMap(e=>[e.from,e.at]),measure=new Float32Array(n).fill(1);
 if(points.length)for(let i=0;i<n;i++)if(own[i]===i&&P[3*i+1]>eye[1]-.13*unit){
  const s=skin([P[3*i],P[3*i+1],P[3*i+2]]);if(!s||s.far>.03*unit)continue;let d=1;
  for(const q of points)d=Math.min(d,(q[0]-s.at[0])**2+(q[1]-s.at[1])**2+(q[2]-s.at[2])**2);
  d=Math.sqrt(d);if(d<.03*unit&&outside(s))d=0;
  measure[i]=Math.max(d,2.5*(s.far-.011*unit)); // Hair that stands off there, a fringe, does not belong to the line.
 }
 for(let i=0;i<n;i++)measure[i]=measure[own[i]];
 // How far each point is from an open edge. Where pieces meet in a point, the one that goes on there counts.
 const rim=new Float32Array(n),parts=Array.from({length:n},()=>new Set()),rims=[];for(let t=0;t<I.length;t++)parts[own[I[t]]].add(mesh.piece[t/3|0]);
 for(let t=0;t<I.length;t+=3)for(let k=0;k<3;k++)if(near[t+k]<0)(rims[mesh.piece[t/3]]??=[]).push(3*I[t+k],3*I[t+(k+1)%3]);
 for(let i=0;i<n;i++)if(own[i]===i)for(const k of parts[i]){const list=rims[k]??[];let least=1;for(let j=0;j<list.length;j+=2){
  const a=list[j],b=list[j+1],x=P[3*i]-P[a],y=P[3*i+1]-P[a+1],z=P[3*i+2]-P[a+2];if(Math.abs(x)>.05||Math.abs(y)>.05||Math.abs(z)>.05)continue;
  const u=P[b]-P[a],v=P[b+1]-P[a+1],w=P[b+2]-P[a+2],f=clamp((x*u+y*v+z*w)/(u*u+v*v+w*w||1),0,1),d=(x-f*u)**2+(y-f*v)**2+(z-f*w)**2;if(d<least)least=d;
 }rim[i]=Math.max(rim[i],least)}
 for(let i=0;i<n;i++)if(own[i]===i)rim[i]=Math.sqrt(rim[i]);for(let i=0;i<n;i++)rim[i]=rim[own[i]];
 return {far:measure,rim};
}
