/* Human Studio Community · © 2026 Bui Cong Nguyen · SolluxLabs.com
 * SPDX-License-Identifier: MPL-2.0 */

// The packed tank follows the triangles of the body it was cut from. That leaves
// saw-tooth openings, and skin right behind the fabric that shows at large sizes.
// Both are settled once from the bind shape. Only a small sum is left per fit.
const dist=(p,i,q,j)=>Math.hypot(p[i]-q[j],p[i+1]-q[j+1],p[i+2]-q[j+2]);

// Vertices split for shading or UVs count as one point. Returns the point of each
// vertex, one vertex per point, the neighbours, and the closed edges in order.
export function outline({p,n,index}){
 const ids=new Map(),point=new Uint16Array(n),first=[];
 for(let i=0;i<n;i++){
  const key=[0,1,2].map(k=>Math.round(p[3*i+k]*1e5)).join();
  if(!ids.has(key)){ids.set(key,ids.size);first.push(i)}
  point[i]=ids.get(key);
 }
 const near=first.map(()=>new Set()),open=new Map();
 for(let i=0;i<index.length;i++){
  const a=point[index[i]],b=point[index[i%3===2?i-2:i+1]];
  if(a===b)continue;
  near[a].add(b);near[b].add(a);
  // The two triangles beside an inner edge run along it in opposite directions.
  if(!open.delete(b+'/'+a))open.set(a+'/'+b,[a,b]);
 }
 const next=new Map(open.values()),loops=[];
 while(next.size){
  const loop=[];
  for(let v=next.keys().next().value;next.has(v);){const to=next.get(v);next.delete(v);loop.push(v);v=to}
  loops.push(loop);
 }
 return {point,first,near:near.map(s=>[...s]),loops};
}
function openings(part,net){
 const height=loop=>loop.reduce((s,v)=>s+part.p[3*net.first[v]+1],0)/loop.length;
 const rows=[...net.loops].sort((a,b)=>height(a)-height(b));
 if(rows.length!==4)throw Error('Invalid tank');
 return {hem:rows[0],rims:rows.slice(1)};
}

// Even out the neckline, the armholes and the hem along their own length. Points slide
// over the surface, never towards the skin. The fabric beside an edge follows.
// `tuck`: how far, in metres, each edge leans in so that it does not float.
const NECK=.032,ARM=.024,DEPTH=5;
export function evenEdges(part,tuck){
 const net=outline(part),{first,near,point}=net,{p}=part;
 const rows=[],ring=new Int8Array(first.length).fill(-1);
 const {hem,rims}=openings(part,net),low=new Set(hem);
 for(const loop of [hem,...rims]){
  // Only the neckline crosses the middle.
  const spread=loop!==hem&&loop.some(v=>p[3*first[v]]>0)&&loop.some(v=>p[3*first[v]]<0)?NECK:ARM;
  const at=[0];
  for(let i=0;i<loop.length;i++)at.push(at[i]+dist(p,3*first[loop[i]],p,3*first[loop[(i+1)%loop.length]]));
  const length=at.pop();
  loop.forEach((v,i)=>{
   ring[v]=0;
   const row=[];let sum=0;
   loop.forEach((u,j)=>{
    const d=Math.abs(at[i]-at[j]),gap=Math.min(d,length-d);
    if(gap>3*spread)return;
    // Weigh by the length of edge each point stands for: the spacing is uneven.
    const before=at[(j+loop.length-1)%loop.length],after=j+1<loop.length?at[j+1]:length;
    const w=Math.exp(-gap*gap/(2*spread*spread))*(after-(j?before:before-length))/2;
    row.push([u,w]);sum+=w;
   });
   for(const r of row)r[1]/=sum;
   rows.push([v,row]);
  });
 }
 const inner=[];
 for(let depth=1,edge=rows.map(r=>r[0]);depth<DEPTH;depth++){
  const found=[];
  for(const v of edge)for(const u of near[v])if(ring[u]<0){ring[u]=depth;found.push(u)}
  inner.push(...edge=found);
 }
 const copies=first.map(()=>[]);
 point.forEach((v,i)=>copies[v].push(i));
 const shift=new Float32Array(3*first.length);
 return (pos,normal,scale)=>{
  shift.fill(0);
  const slide=(v,sink,lift=0)=>{
   // Average the normals of split copies, then keep the part along the surface.
   let x=0,y=0,z=0;
   for(const i of copies[v]){x+=normal[3*i];y+=normal[3*i+1];z+=normal[3*i+2]}
   const l=Math.hypot(x,y,z)||1,k=3*v,out=(shift[k]*x+shift[k+1]*y+shift[k+2]*z)/(l*l),d=out-Math.max(0,out)*lift+sink*scale/l;
   shift[k]-=d*x;shift[k+1]-=d*y;shift[k+2]-=d*z;
  };
  for(const [v,row] of rows){
   for(let c=0;c<3;c++){
    let s=-pos[3*first[v]+c];
    for(const [u,w] of row)s+=w*pos[3*first[u]+c];
    shift[3*v+c]=s;
   }
   // An edge may also rise off the skin to become even.
   slide(v,0,1);
  }
  for(let pass=0;pass<14;pass++)for(const v of inner)for(let c=0;c<3;c++){
   let s=0;
   for(const u of near[v])s+=shift[3*u+c];
   shift[3*v+c]=s/near[v].length;
  }
  for(const v of inner)slide(v,0,1);
  for(const [v] of rows)slide(v,low.has(v)?0:tuck,1);
  for(const v of [...rows.map(r=>r[0]),...inner])for(const i of copies[v])
   for(let c=0;c<3;c++)pos[3*i+c]+=shift[3*v+c];
 };
}

// Leave out skin that opaque fabric covers on every side. A band behind each
// opening stays, so that no angle or pose looks past the end of the skin.
const BAND=.034,LOW=.10;
export function hideCovered(index,skin,part){
 const net=outline(part),{hem,rims}=openings(part,net),{p,normal,n}=part;
 const point=loop=>loop.map(v=>3*net.first[v]),edge=rims.flatMap(point),low=point(hem);
 const hidden=new Uint8Array(skin.n);
 let floor=Infinity,top=-Infinity;
 for(let i=1;i<p.length;i+=3){floor=Math.min(floor,p[i]);top=Math.max(top,p[i])}
 for(let i=0;i<skin.n;i++){
  const a=3*i,q=skin.p;
  if(q[a+1]<floor||q[a+1]>top)continue;
  let best=.03,at=-1;
  for(let j=0;j<3*n;j+=3){
   if(Math.abs(p[j+1]-q[a+1])>best)continue;
   const d=dist(q,a,p,j);
   if(d<best){best=d;at=j}
  }
  // An arm beside the ribs faces the other way.
  if(at<0||normal[at]*skin.normal[a]+normal[at+1]*skin.normal[a+1]+normal[at+2]*skin.normal[a+2]<.4)continue;
  if(edge.some(j=>dist(q,a,p,j)<BAND)||low.some(j=>dist(q,a,p,j)<LOW))continue;
  hidden[i]=1;
 }
 const kept=[];
 for(let i=0;i<index.length;i+=3)
  if(!hidden[index[i]]||!hidden[index[i+1]]||!hidden[index[i+2]])kept.push(index[i],index[i+1],index[i+2]);
 return Uint16Array.from(kept);
}
