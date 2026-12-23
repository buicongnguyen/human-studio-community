/* Human Studio Community · © 2026 Bui Cong Nguyen · SolluxLabs.com
 * SPDX-License-Identifier: MPL-2.0 */

// The skin map is painted in separate pieces. Where the foot meets the shin, and
// down the back of the leg, both sides have their own color. Move each side to the
// middle and let that fade out over the skin beside it, along the mesh itself, so
// neighbouring pieces of the map (mouth, hands) are never touched.
const TOP=.9,REACH=.075,LIMIT=46;
export function seamShift(data,w,h,{position,uv,index}){
 const p=position,n=p.length/3,near=Array.from({length:n},()=>new Set()),mean=new Float32Array(n*4);
 const low=i=>p[3*i+1]<TOP;
 for(let t=0;t<index.length;t+=3){
  const tri=[index[t],index[t+1],index[t+2]];
  if(!tri.every(low))continue;
  const cu=(uv[2*tri[0]]+uv[2*tri[1]]+uv[2*tri[2]])/3,cv=(uv[2*tri[0]+1]+uv[2*tri[1]+1]+uv[2*tri[2]+1])/3;
  for(const [k,i] of tri.entries()){
   near[i].add(tri[(k+1)%3]).add(tri[(k+2)%3]);
   // Read a little inside the piece. Its painted border is often darker.
   for(const f of [.3,.6]){
    const x=Math.min(w-1,Math.max(0,Math.floor((uv[2*i]*(1-f)+cu*f)*w))),y=Math.min(h-1,Math.max(0,Math.floor((uv[2*i+1]*(1-f)+cv*f)*h)));
    const j=4*(y*w+x);
    for(let c=0;c<3;c++)mean[4*i+c]+=data[j+c];
    mean[4*i+3]++;
   }
  }
 }
 const groups=new Map(),shift=new Float32Array(n*3),far=new Float32Array(n).fill(Infinity),queue=[];
 for(let i=0;i<n;i++)if(mean[4*i+3]){
  const key=[0,1,2].map(k=>Math.round(p[3*i+k]*2e4)).join();
  (groups.get(key)??groups.set(key,[]).get(key)).push(i);
 }
 for(const list of groups.values()){
  const parts=list.filter((i,k)=>!list.slice(0,k).some(j=>Math.hypot(uv[2*i]-uv[2*j],uv[2*i+1]-uv[2*j+1])<.004));
  if(parts.length<2)continue;
  for(let c=0;c<3;c++){
   const middle=parts.reduce((s,i)=>s+mean[4*i+c]/mean[4*i+3],0)/parts.length;
   for(const i of list)shift[3*i+c]=Math.max(-LIMIT,Math.min(LIMIT,middle-mean[4*i+c]/mean[4*i+3]));
  }
  for(const i of list){far[i]=0;queue.push(i)}
 }
 if(!queue.length)return null;
 const seam=queue.slice(),d=(i,j)=>Math.hypot(p[3*i]-p[3*j],p[3*i+1]-p[3*j+1],p[3*i+2]-p[3*j+2]);
 // Average along the seam: freckles and veins are not part of the difference.
 for(let pass=0;pass<3;pass++){
  const old=shift.slice();
  for(const i of seam){
   const row=[i,i,...[...near[i]].filter(j=>far[j]===0)];
   for(let c=0;c<3;c++)shift[3*i+c]=row.reduce((s,j)=>s+old[3*j+c],0)/row.length;
  }
 }
 for(let q=0;q<queue.length;q++){
  const i=queue[q];
  for(const j of near[i]){
   const to=far[i]+d(i,j);
   if(to<far[j]-1e-6&&to<REACH){far[j]=to;queue.push(j)}
  }
 }
 const inner=[...new Set(queue)].filter(i=>far[i]>0);
 for(let pass=0;pass<40;pass++)for(const i of inner){
  const keep=1-.5*(far[i]/REACH)**2;
  for(let c=0;c<3;c++){
   let s=0;
   for(const j of near[i])s+=shift[3*j+c];
   shift[3*i+c]=keep*s/near[i].size;
  }
 }
 for(const i of inner){const t=1-far[i]/REACH,f=Math.min(1,t*2.5);for(let c=0;c<3;c++)shift[3*i+c]*=f}
 return shift;
}
export function levelSeams(data,w,h,geometry){
 const shift=seamShift(data,w,h,geometry);
 if(!shift)return false;
 const {uv,index}=geometry,done=new Uint8Array(w*h),moved=i=>shift[3*i]||shift[3*i+1]||shift[3*i+2];
 // First the triangles, then a border of three pixels for the smaller mip levels.
 for(const border of [0,3])for(let t=0;t<index.length;t+=3){
  const a=index[t],b=index[t+1],c=index[t+2];
  if(!moved(a)&&!moved(b)&&!moved(c))continue;
  const ax=uv[2*a]*w-.5,ay=uv[2*a+1]*h-.5,bx=uv[2*b]*w-.5,by=uv[2*b+1]*h-.5,cx=uv[2*c]*w-.5,cy=uv[2*c+1]*h-.5;
  const area=(bx-ax)*(cy-ay)-(cx-ax)*(by-ay);
  if(Math.abs(area)<1e-6)continue;
  // Distance to an edge in pixels, as a share of the height over that edge.
  const ga=border*Math.hypot(cx-bx,cy-by)/Math.abs(area),gb=border*Math.hypot(ax-cx,ay-cy)/Math.abs(area),gc=border*Math.hypot(bx-ax,by-ay)/Math.abs(area);
  const x0=Math.max(0,Math.ceil(Math.min(ax,bx,cx)-border)),x1=Math.min(w-1,Math.floor(Math.max(ax,bx,cx)+border));
  const y0=Math.max(0,Math.ceil(Math.min(ay,by,cy)-border)),y1=Math.min(h-1,Math.floor(Math.max(ay,by,cy)+border));
  for(let y=y0;y<=y1;y++)for(let x=x0;x<=x1;x++){
   const k=y*w+x;
   if(done[k])continue;
   let u=((bx-x)*(cy-y)-(cx-x)*(by-y))/area,v=((cx-x)*(ay-y)-(ax-x)*(cy-y))/area,q=1-u-v;
   if(u<-ga-1e-6||v<-gb-1e-6||q<-gc-1e-6)continue;
   done[k]=1;
   if(border){u=Math.max(0,u);v=Math.max(0,v);q=Math.max(0,q);const s=u+v+q;u/=s;v/=s;q/=s}
   for(let e=0;e<3;e++)data[4*k+e]+=u*shift[3*a+e]+v*shift[3*b+e]+q*shift[3*c+e];
  }
 }
 return true;
}

// computeVertexNormals() treats both sides of a cut in the map as separate
// surfaces, which draws the cut as a line in the light. List the vertices that
// share a place and were smooth in the original model. Hems and other folds,
// where the original normals differ, stay sharp.
export function smoothJoins(...parts){
 const places=new Map(),joins=[];
 parts.forEach(([p,n],part)=>{
  for(let i=0;i<p.length;i+=3){
   const key=Math.round(p[i]*2e4)+','+Math.round(p[i+1]*2e4)+','+Math.round(p[i+2]*2e4);
   const v=[part,i,n[i],n[i+1],n[i+2]];
   (places.get(key)??places.set(key,[]).get(key)).push(v);
  }
 });
 for(const list of places.values())while(list.length>1){
  const a=list.shift(),same=list.filter(b=>a[2]*b[2]+a[3]*b[3]+a[4]*b[4]>.97);
  if(!same.length)continue;
  for(const b of same)list.splice(list.indexOf(b),1);
  joins.push([a,...same].map(v=>[v[0],v[1]]));
 }
 return joins;
}
export function joinNormals(joins,...normals){
 for(const list of joins){
  let x=0,y=0,z=0;
  for(const [k,i] of list){const n=normals[k];x+=n[i];y+=n[i+1];z+=n[i+2]}
  const size=Math.hypot(x,y,z);
  if(size<1e-6)continue;
  for(const [k,i] of list){const n=normals[k];n[i]=x/size;n[i+1]=y/size;n[i+2]=z/size}
 }
}
// Keep a copy of the original shape beside each geometry, and find its joins
// only when it is first shaded.
const authored=new WeakMap();
export const keepSmooth=(geometry,position,normal)=>authored.set(geometry,{position,normal});
export function shadeSmooth(geometry){
 geometry.computeVertexNormals();
 const from=authored.get(geometry);
 if(from)joinNormals(from.joins??=smoothJoins([from.position,from.normal]),geometry.attributes.normal.array);
}
