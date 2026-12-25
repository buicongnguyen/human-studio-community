/* Human Studio Community · © 2026 Bui Cong Nguyen · SolluxLabs.com
 * SPDX-License-Identifier: MPL-2.0 */
// Heights along the middle line of a grown-up face with all its weights, in mm. The mesh is the same for all eight adults.
const UP=[403,399,398,514,515,512,513,521],LOW=[694,701,706,715,718,728,731],NOSE=331,RED=[403,731],TIP=1725,UNDER=1114;
/** All points of a part as they stand now. */
export const posed=o=>{const p=Float64Array.from(o.geometry.attributes.position.array);o.geometry.morphAttributes.position.forEach((s,i)=>{const w=o.morphTargetInfluences[i];if(w)for(let k=0;k<p.length;k++)p[k]+=w*s.array[k]});return p};
/** The red of both lips that one sees, the gap between them, and the way from the nose to the tip of the chin and to under it. */
export function middle(head){
 const p=head.geometry.attributes.position.array,M=head.geometry.morphAttributes.position,y=i=>{let v=p[3*i+1];head.morphTargetInfluences.forEach((w,k)=>{if(w)v+=w*M[k].array[3*i+1]});return 1e3*v};
 const low=Math.max(...LOW.map(y)),up=Math.min(...UP.map(y));return {low:Math.min(low,up)-y(RED[1]),up:y(RED[0])-up,gap:up-low,tip:y(NOSE)-y(TIP),under:y(NOSE)-y(UNDER),chin:y(TIP)};
}
/** One pose without a body or a gaze of its own. */
export const still=a=>(face,feeling)=>a.pose([0,0,0,0,.5,.5,0],0,{shape:[0,0,0,0,0],mode:'Studio',move:'Still',gaze:0,profile:{},face,feeling});
/** How far a point is from the skin of the lower lip, in mm: + in front of it, - inside it. `head` and `rest` are the points now and at rest. */
export function toLip(T,head,rest,index,drop,point){
 let best=1,side=1;const at=new T.Vector3();
 for(let k=0;k<index.length;k+=3){const t=[index[k],index[k+1],index[k+2]];if(!t.every(i=>drop[3*i+1]<-.006&&Math.abs(rest[3*i])<.02&&Math.abs(rest[3*i+1]-point.y)<.03&&rest[3*i+2]>point.z-.02))continue;
  const face=new T.Triangle(...t.map(i=>new T.Vector3().fromArray(head,3*i)));face.closestPointToPoint(point,at);const d=at.distanceTo(point);if(d<best){best=d;side=Math.sign(face.getNormal(new T.Vector3()).dot(at.sub(point)))>0?-1:1}}
 return 1e3*best*side;
}
/** Points at the edge of the upper front teeth, one for each 2 mm. */
export function edge(teeth,jaw){
 let front=-9,low=9;const all=[];for(let i=2;i<teeth.length;i+=3)front=Math.max(front,teeth[i]);
 for(let x=-9;x<=9;x+=2){let best=-1;for(let i=0;i<teeth.length;i+=3)if(Math.hypot(jaw[i],jaw[i+1],jaw[i+2])<3e-4&&Math.abs(1e3*teeth[i]-x)<1&&teeth[i+2]>front-.012&&(best<0||teeth[i+1]<teeth[best+1]))best=i;if(best>=0){all.push(best/3);low=Math.min(low,teeth[best+1])}}
 return all.filter(i=>teeth[3*i+1]<low+.0016);
}
/** How far something inside the mouth comes through the skin of the chin, in mm, seen from `yaw`. Below 0 it stays behind. */
export function through(head,uv,index,inner,yaw=0){
 const lip=head[3*RED[1]+1],c=Math.cos(yaw),s=Math.sin(yaw),X=(p,i)=>c*p[3*i]-s*p[3*i+2],Z=(p,i)=>s*p[3*i]+c*p[3*i+2],lining=i=>uv[2*i]>.755&&uv[2*i]<.925&&uv[2*i+1]>.855,skin=[];let worst=-99;
 for(let t=0;t<index.length;t+=3){const v=[index[t],index[t+1],index[t+2]];if(v.some(lining))continue;const y=v.map(i=>head[3*i+1]);if(Math.min(...y)>lip||Math.max(...y)<lip-.07)continue;const x=v.map(i=>X(head,i));if((x[1]-x[0])*(y[2]-y[0])-(x[2]-x[0])*(y[1]-y[0])>0)skin.push([x,y,v.map(i=>Z(head,i))])}
 for(let i=0;i<inner.length/3;i++){const y=inner[3*i+1];if(y>lip-.001||y<lip-.06)continue;const x=X(inner,i);let top=-9;
  for(const [a,b,d] of skin){if(x<Math.min(...a)||x>Math.max(...a)||y<Math.min(...b)||y>Math.max(...b))continue;const D=(a[1]-a[0])*(b[2]-b[0])-(a[2]-a[0])*(b[1]-b[0]),u=((x-a[0])*(b[2]-b[0])-(a[2]-a[0])*(y-b[0]))/D,w=((a[1]-a[0])*(y-b[0])-(x-a[0])*(b[1]-b[0]))/D;if(u>=0&&w>=0&&u+w<=1)top=Math.max(top,d[0]+u*(d[1]-d[0])+w*(d[2]-d[0]))}
  if(top>-9)worst=Math.max(worst,1e3*(Z(inner,i)-top))}
 return worst;
}
