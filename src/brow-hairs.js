/* Human Studio Community · © 2026 Bui Cong Nguyen · SolluxLabs.com
 * SPDX-License-Identifier: MPL-2.0 */
// Grows brows and lashes, hair by hair, on the skin of the head. Only numbers here, no graphics.
// Brow hairs are tied to the triangles below them. A lash stands on the edge of its lid and turns with the lid around the
// middle of the eyeball, as a real one does. So it cannot cut the ball, and closed eyes need no shape of their own.
import {dice,noise,ramp,mix,clamp,dot,cross,norm} from './hair-flow.js';
import {skinFinder} from './hair-line.js';
import {ribbon,pack,sheet,tieTo,MM} from './hair-mesh.js';

/** Counts are for one eye. wide: half width in mm. step: parts of a hair along it. sides: of a lash seen from its tip. */
export const looks={
 full:{brow:900,wide:[.026,.05],step:3,upper:[120,98],lower:[64,50],thick:.04,rings:5,sides:3},
 lite:{brow:520,wide:[.034,.064],step:3,upper:[84,68],lower:[44,36],thick:.05,rings:4,sides:3}
};
// Women, men. Length in mm, curl: how far a lash turns up from root to tip, lean: how close the tips of a group come together. With
// more than that, a group seen from the side is one black spike.
const kinds=[{upper:8,lower:4.3,curl:1.25,brow:.92,lean:.28},{upper:5.4,lower:3.2,curl:.8,brow:1.12,lean:.14}];
const at=(P,i)=>[P[3*i],P[3*i+1],P[3*i+2]],less=(a,b)=>[a[0]-b[0],a[1]-b[1],a[2]-b[2]],plus=(a,b,k=1)=>[a[0]+k*b[0],a[1]+k*b[1],a[2]+k*b[2]];

/** Middle and size of the two eyeballs, left (+x) first. Only the front of a ball is in the mesh. */
export function balls(P){
 return [1,-1].map(side=>{
  const low=[9,9,9],high=[-9,-9,-9];
  for(let i=0;i<P.length;i+=3)if(P[i]*side>0)for(let k=0;k<3;k++){low[k]=Math.min(low[k],P[i+k]);high[k]=Math.max(high[k],P[i+k])}
  const r=(high[1]-low[1])/2;return {side,r,c:[(low[0]+high[0])/2,(low[1]+high[1])/2,high[2]-r]};
 });
}
const point=(I,P,[t,b,c])=>{const i=3*I[3*t],j=3*I[3*t+1],k=3*I[3*t+2],a=1-b-c;return [0,1,2].map(d=>a*P[i+d]+b*P[j+d]+c*P[k+d])};
// A line of places on the head, without the steps between its triangles, and a place on it from 0 to 1.
export function smoothLine(I,P,places){
 let line=places.map(q=>point(I,P,q));for(let n=0;n<5;n++)line=line.map((q,i)=>i&&i<line.length-1?q.map((v,k)=>.5*v+.25*(line[i-1][k]+line[i+1][k])):q);
 return u=>{const f=clamp(u,0,1)*(line.length-1),i=Math.min(line.length-2,Math.floor(f));return line[i].map((v,k)=>mix(v,line[i+1][k],f-i))};
}
/** The front edges of both lids from the inner to the outer corner, as places on the head, found with cuts through it. The blink
 *  tells the lids apart. */
export function lidLines({position:P,index:I,blink},{c,r,side}){
 const mm=r/13.7,near=[],up=[],low=[],line=blink[side>0?0:1];
 for(let t=0;t<I.length;t+=3)if([0,1,2].every(k=>{const i=3*I[t+k];return Math.abs(P[i]-c[0])<24*mm&&Math.abs(P[i+1]-c[1])<17*mm&&P[i+2]>c[2]-4*mm}))near.push(t);
 for(let x=-17;x<=19;x+=.5){
  const X=c[0]+side*x*mm;let a=null,b=null;const spots=[];
  for(const t of near)for(let k=0;k<3;k++){
   const i=3*I[t+k],j=3*I[t+(k+1)%3];if(P[i]<X===P[j]<X)continue;const f=(X-P[i])/(P[j]-P[i]);
   const w=[0,0,0];w[k]=1-f;w[(k+1)%3]=f;spots.push([X,mix(P[i+1],P[j+1],f),mix(P[i+2],P[j+2],f),mix(line[i+1],line[j+1],f),[t/3,w[1],w[2]],mix(line[i+2],line[j+2],f)]);
  }
  const most=Math.min(0,...spots.map(s=>s[3]));if(most>-.8*mm)continue;
  // The edge of the upper lid is what stands lowest in front when the eye is closed. A fold above it can hide it in an open eye.
  const shut=s=>s[2]+s[5]-2.5*(s[1]+s[3]);for(const s of spots)if(s[3]<.5*most&&(!a||shut(s)>shut(a)))a=s;
  for(const s of spots)if(s[3]>.2*most&&s[1]<a[1]+.35*most&&s[1]>a[1]-15*mm&&(!b||s[2]+1.5*s[1]>b[2]+1.5*b[1]))b=s;
  if(b&&a[1]-b[1]>1.2*mm&&Math.abs(a[2]-b[2])<9*mm){up.push(a[4]);low.push(b[4])}else if(up.length>20)break;else up.length=low.length=0;
 }
 return {up,low,mm};
}
/** Lashes of one eye as numbers beside their roots: `at`[along the lid, out of the ball, up] and the triangle that holds the root. */
export function growLashes(head,ball,look,male,random){
 const {up,low,mm}=lidLines(head,ball),out={hairs:[],ball:ball.side>0?0:1,mm,up,low};if(up.length<20)return out;
 const kind=kinds[+male];
 for(const [name,from,to] of [['upper',.1,.99],['lower',.2,.97]]){
  const upper=name==='upper',many=look[name][+male],long=kind[name]*mm;let left=0,group=null;
  for(let i=0;i<many;i++){
   const v=(i+.5+.8*(random()-.5))/many,u=mix(from,to,v);
   // Two to five neighbours lean together, as wet or grown lashes do.
   if(!left){left=2+Math.floor(4*random());group={u:mix(from,to,(i+left/2)/many),lean:.16*(random()-.5),long:.86+.22*random(),up:.16*(random()-.5)}}left--;
   const size=upper?mix(.5,1,ramp(u,.08,.5))*mix(1,.88,ramp(u,.8,1)):mix(.6,1,ramp(u,.2,.65))*mix(1,.85,ramp(u,.85,1)),L=long*size*group.long*(random()<.13?.55+.3*random():.88+.2*random());
   const fan=(upper?mix(-.3,.62,u):mix(-.35,.5,u))+group.lean+.12*(random()-.5),pull=kind.lean*(group.u-u)*(up.length*.5*mm),lift=group.up+.14*(random()-.5);
   const base=upper?-.22+lift:-.05+.5*lift,curl=(upper?kind.curl:-.85)*(.85+.3*random()),rows=[];
   let q=[0,-(.3+(upper?.5:.3)*random())*mm,(upper?-.1:.05)*mm];
   for(let k=0;k<=look.rings;k++){
    const s=k/look.rings,a=base+curl*s**1.25;if(k){const m=(k-.5)/look.rings,b=base+curl*m**1.25,l=L/look.rings;q=[q[0]+l*Math.cos(b)*Math.sin(fan)+pull*(s**1.5-((k-1)/look.rings)**1.5),q[1]+l*Math.cos(b)*Math.cos(fan),q[2]+l*Math.sin(b)]}
    rows.push({q:q.slice(),d:norm([Math.cos(a)*Math.sin(fan)+pull/L*s,Math.cos(a)*Math.cos(fan),Math.sin(a)]),r:k===look.rings?0:look.thick*mm*(upper?1:.78)*(.85+.3*random())*(1-.9*s)});
   }
   out.hairs.push({upper,u,hold:(upper?up:low)[Math.round(u*(up.length-1))],rows,tone:.8+.35*random(),sides:look.sides});
  }
 }
 return out;
}
/** Puts all lashes where the lids are now. P: the head, eyes: the balls, rest: what the first call gave, or nothing. In a blink the
 *  lashes turn a little further than the lid: the upper ones hang over the cheek, the lower ones lie down below them. */
export function standLashes(sets,I,P,eyes,rest=null,out=null){
 const result=rest?null:[];
 let n=0;const total=sets.reduce((s,e)=>s+e.hairs.reduce((m,h)=>m+(h.rows.length-1)*h.sides+1,0),0);out??={position:new Float32Array(3*total),normal:new Float32Array(3*total),tangent:new Float32Array(4*total)};const {position,normal,tangent}=out;
 for(const [e,set] of sets.entries()){
  if(!set.hairs.length){result?.push(null);continue}
  const {c,side}=eyes[set.ball],up=smoothLine(I,P,set.up),low=smoothLine(I,P,set.low),along=less(up(.95),up(.05)),wide=Math.hypot(...along),memory=rest?.[e],now={wide:memory?.wide??wide,hairs:[]},size=now.wide/(set.wide??=now.wide);
  for(const [i,h] of set.hairs.entries()){
   const p=(h.upper?up:low)(h.u),q=(h.upper?low:up)(h.u),R=norm(less(p,c)),high=Math.atan2(R[1],Math.hypot(R[0],R[2])),gap=Math.hypot(...less(p,q)),was=memory?.hairs[i];now.hairs.push([high,gap]);
   const s=dot(along,R),X=norm(plus(along,R,-s)),U=cross(R,X).map(v=>v*side),turn=!was?0:h.upper?(high<was[0]?1.4:.2)*(high-was[0]):-.55*clamp(1-gap/was[1],0,1),co=Math.cos(turn),si=Math.sin(turn);
   const Y=R.map((v,k)=>co*v+si*U[k]),Z=U.map((v,k)=>co*v-si*R[k]),{rows,sides}=h,last=rows.length-1;
   // This runs for every point of every lash and for each face shape, so it works without lists.
   for(let k=0;k<=last;k++){
    const {q:l,d,r}=rows[k],a=l[0]*size,b=l[1]*size,g=l[2]*size,wide=k===last?0:r*size,mx=p[0]+a*X[0]+b*Y[0]+g*Z[0],my=p[1]+a*X[1]+b*Y[1]+g*Z[1],mz=p[2]+a*X[2]+b*Y[2]+g*Z[2];
    const dx=X[0]*d[0]+d[1]*Y[0]+d[2]*Z[0],dy=X[1]*d[0]+d[1]*Y[1]+d[2]*Z[1],dz=X[2]*d[0]+d[1]*Y[2]+d[2]*Z[2];
    if(k===last){position[3*n]=mx;position[3*n+1]=my;position[3*n+2]=mz;normal[3*n]=dx;normal[3*n+1]=dy;normal[3*n+2]=dz}
    let ax=dy*X[2]-dz*X[1],ay=dz*X[0]-dx*X[2],az=dx*X[1]-dy*X[0];const long=Math.hypot(ax,ay,az)||1;ax/=long;ay/=long;az/=long;
    const bx=dy*az-dz*ay,by=dz*ax-dx*az,bz=dx*ay-dy*ax,many=k===last?1:sides;
    for(let j=0;j<many;j++,n++){
     tangent[4*n]=dx;tangent[4*n+1]=dy;tangent[4*n+2]=dz;tangent[4*n+3]=wide;if(k===last)continue;
     const w=2*Math.PI*j/sides,co=Math.cos(w),si=Math.sin(w),nx=ax*co+si*bx,ny=ay*co+si*by,nz=az*co+si*bz;
     position[3*n]=mx+wide*nx;position[3*n+1]=my+wide*ny;position[3*n+2]=mz+wide*nz;normal[3*n]=nx;normal[3*n+1]=ny;normal[3*n+2]=nz;
    }
   }
  }
  result?.push(now);
 }
 return {...out,rest:result};
}
/** Triangles, tones and skin weights of the lashes, which stay the same in every shape. */
export function lashMesh(sets,I,{skinIndex,skinWeight}){
 const index=[],tone=[],spots=[];let n=0;
 for(const {hairs} of sets)for(const h of hairs){
  const last=h.rows.length-1,s=h.sides;
  for(let k=0;k<last;k++)for(let j=0;j<s;j++){const a=n+k*s+j,b=n+k*s+(j+1)%s;if(k===last-1)index.push(a,b,n+last*s);else index.push(a,b,a+s,b,b+s,a+s)}
  for(let i=0;i<=last*s;i++){tone.push(h.tone*mix(.8,1.5,ramp(i/(last*s),.3,1)));spots.push(i?null:h.hold)}
  n+=last*s+1;
 }
 const {skinIndex:bone,skinWeight:weight}=pack({position:{length:3*n},spots,strands:0,...Object.fromEntries('normal tangent tone warm mark uv tri layer index'.split(' ').map(k=>[k,[]]))},{I,P:null},{skinIndex,skinWeight});
 return {index:Uint32Array.from(index),tone:Float32Array.from(tone),skinIndex:bone,skinWeight:weight};
}
/** The two brows. The picture of the old brow tells where hairs grow, so every person keeps the own outline; the way they
 *  lie is that of a real brow: up at the nose, then to the side, from below and above towards the middle. */
export function growBrows(head,brow,eyes,skin,look,male,random){
 const {position:P,index:I,uv,picture:{data,width:w,height:h}}=brow,out=sheet(),kind=kinds[+male];
 const dark=(u,v)=>data[4*(clamp(Math.floor(v*h),0,h-1)*w+clamp(Math.floor(u*w),0,w-1))+3]/255,soft=(u,v)=>{let s=0;for(let x=-2;x<3;x++)for(let y=-2;y<3;y++)s+=dark(u+x*.007,v+y*.007);return s/25};
 for(const {side,c,r} of eyes){
  const mm=r/13.7,tris=[],sum=[0];
  for(let t=0;t<I.length;t+=3)if(P[3*I[t]]*side>0){const [a,b,d]=[0,1,2].map(k=>at(P,I[t+k]));tris.push(t);sum.push(sum.at(-1)+Math.hypot(...cross(less(b,a),less(d,a))))}
  const total=sum.at(-1);if(!total)continue;
  const pick=()=>{const v=random()*total;let a=0,z=tris.length;while(z-a>1){const m=a+z>>1;if(sum[m]<=v)a=m;else z=m}let b=random(),d=random();if(b+d>1){b=1-b;d=1-d}
   const t=tris[a],k=[1-b-d,b,d],on=(A,s)=>Array.from({length:s},(_,j)=>k.reduce((q,f,m)=>q+f*A[s*I[t+m]+j],0));return {p:on(P,3),a:soft(...on(uv,2))}};
  // Middle and height of the brow along its way, from where the picture has hairs.
  const N=24,probe=Array.from({length:6000},pick).filter(s=>s.a>.12),xs=probe.map(s=>s.p[0]*side).sort((a,b)=>a-b),x0=xs[Math.floor(xs.length*.015)],x1=xs[Math.floor(xs.length*.997)];
  const bins=Array.from({length:N},()=>[]);for(const s of probe)bins[clamp(Math.floor((s.p[0]*side-x0)/(x1-x0)*N),0,N-1)].push(s.p);
  let rows=bins.map(b=>{b.sort((a,z)=>a[1]-z[1]);const e=k=>b[Math.floor(b.length*k)];return b.length>4?[e(.06)[1],e(.94)[1],b.reduce((q,p)=>q+p[2],0)/b.length]:null});for(let i=1;i<N;i++)rows[i]??=rows[i-1];for(let i=N-2;i>=0;i--)rows[i]??=rows[i+1];
  for(let n=0;n<2;n++)rows=rows.map((b,i)=>b.map((v,k)=>(rows[Math.max(0,i-1)][k]+v+rows[Math.min(N-1,i+1)][k])/3));
  // The tail lies on the side of the head, so a place on the brow is told by the length of the way and not by x.
  const mid=rows.map(([a,b,z],i)=>[side*(x0+(i+.5)/N*(x1-x0)),(a+b)/2,z]),far=[0];for(let i=1;i<N;i++)far.push(far[i-1]+Math.hypot(...less(mid[i],mid[i-1])));
  const where=p=>{const f=(p[0]*side-x0)/(x1-x0)*N-.5,i=clamp(Math.floor(f),0,N-2),t=f-i,low=mix(rows[i][0],rows[i+1][0],clamp(t,0,1)),high=mix(rows[i][1],rows[i+1][1],clamp(t,0,1));return {s:mix(far[i],far[i+1],t)/far[N-1],i,low,high}};
  // Angle to the way of the brow: steep at the nose, flat at the tail.
  const way=(q,wild)=>{const {s,i,low,high}=where(q.at),n=q.normal,v=clamp((q.at[1]-low)/Math.max(1e-4,high-low),0,1),L0=less(mid[Math.min(N-1,i+2)],mid[Math.max(0,i-1)]),L=norm(plus(L0,n,-dot(L0,n))),U=cross(n,L).map(x=>x*side);
   const below=mix(1.3,.42,ramp(s,0,.35))-.3*ramp(s,.4,.85),above=mix(1.15,-.22,ramp(s,0,.38))+.12*ramp(s,.55,.9),o=mix(below,above,v)+wild*mix(1,.45,ramp(s,.5,.9));return norm(L.map((x,k)=>x*Math.cos(o)+U[k]*Math.sin(o)))};
  // How far a hair reaches over the drawn outline.
  const over=p=>{const {s,low,high}=where(p);return Math.max(low-p[1],p[1]-high,-s*far[N-1],(s-1)*far[N-1]-2*mm)/mm};
  for(let made=0,tries=0;made<look.brow&&tries<look.brow*40;tries++){
   const {p,a}=pick();const {s}=where(p);
   // At the nose a brow begins with a few thin hairs and not with an edge.
   if(random()>(a*(1.5+ramp(s,.45,.8)))**1.25*mix(.22,1,ramp(s,-.02,.17)))continue;
   const first=skin(p);if(!first||first.far>.006*r/.0137)continue;
   const long=kind.brow*mix(4.4,6.6,ramp(s,.02,.35))*mix(1,.6,ramp(s,.6,1))*(.6+.5*random())*mm,wild=.3*(random()-.5)*(random()<.1?2.2:1)+.22*noise(p[0]*420,p[1]*420,3),steps=look.step+1,rise=(.15+.45*random())*mm,bend=.3*(random()-.3);
   // The way goes both ways from here: the picture showed the middle of a hair, not its root.
   const go=(q,k,d)=>skin(plus(q.at,way(q,wild+bend*d),k*long/steps)),line=[first];
   for(let k=0;k<steps/2&&line[0];k++)line.unshift(go(line[0],-1,-.5));while(line.length<=steps&&line.at(-1))line.push(go(line.at(-1),1,.5));
   if(line.some(q=>!q)||Math.max(over(line[0].at),over(line.at(-1).at))>1.6*random()**2)continue;made++;
   const m=line.length-1,W=mix(...look.wide,random()**1.5)*mix(1,.65,ramp(s,.5,.95))*mix(.7,1,ramp(s,0,.15))*mm,wide=(l,u)=>W*mix(.75,1,ramp(u,0,.2))*(1-.92*ramp(u,.3,1));wide.full=W;const tone=.5+random()**1.4;
   ribbon(out,line.map((q,k)=>{const u=k/m,up=k?.05*mm+rise*Math.sin(Math.min(1,u*1.25)*Math.PI*.62):-.12*mm;return [...plus(q.at,q.normal,up),...q.normal,q.t,q.b,q.c]}),{wide,parts:look.step,shade:(l,u)=>tone*mix(.8,1.2,u),step:1,round:.45,unit:mm/MM*.2,warm:random()});
  }
 }
 // The fourth number of the way holds half the width here, for the view from far, and its sign the side.
 const mesh=pack(out,{I:head.index,P:head.position},head),{position:p,tangent}=mesh;for(let i=0;i<p.length;i+=6)tangent[i/3*4+3]=-(tangent[i/3*4+7]=Math.hypot(p[i]-p[i+3],p[i+1]-p[i+4],p[i+2]-p[i+5])/2);return mesh;
}
/** Only the triangles that are used, with points of their own, so that a new shape costs little. Changes the numbers of the triangles in `list`. */
export function patch(I,list){
 const tri=new Map(),point=new Map(),own=[];
 const use=t=>{if(!tri.has(t)){tri.set(t,tri.size);for(let k=0;k<3;k++){const i=I[3*t+k];if(!point.has(i))point.set(i,point.size);own.push(point.get(i))}}return tri.get(t)};
 list(use);const from=Uint32Array.from(point.keys());
 return {I:Uint32Array.from(own),from};
}
const read=(from,P,add,out=new Float32Array(3*from.length))=>{for(let i=0;i<from.length;i++)for(let k=0;k<3;k++)out[3*i+k]=P[3*from[i]+k]+(add?add[3*from[i]+k]:0);return out};
/** Everything for one head, as plain numbers. `head` {position,normal,index,skinIndex,skinWeight,blink:[left,right]}, `eyes` positions
 *  of the eyeballs, `brow` the old brow {position,index,uv,picture}. */
export function growFace(head,eyes,brow,{level='full',male=false,seed=11}={}){
 const random=dice(seed),look=looks[level],skin=skinFinder(head),two=balls(eyes),sets=two.map(b=>growLashes(head,b,look,male,random)),brows=growBrows(head,brow,two,skin,look,male,random),lashes=lashMesh(sets,head.index,head);
 const {I,from}=patch(head.index,use=>{for(let i=0;i<brows.tri.length;i++)brows.tri[i]=use(brows.tri[i]);for(const s of sets){for(const k of ['up','low'])s[k]=s[k].map(([t,b,c])=>[use(t),b,c])}}),rest=read(from,head.position),first=standLashes(sets,I,rest,two);
 Object.assign(lashes,{position:first.position,normal:first.normal,tangent:first.tangent});
 return {brows,lashes,sets,I,from,rest,ends:first.rest,eyes:two};
}
// The first and the last point of each hair of a mesh made of ribbons.
const hairsOf=I=>{const out=[];for(let t=0;t<I.length;t+=3){if(!out.length||I[t]>out.at(-1)[1])out.push([I[t],0]);out.at(-1)[1]=Math.max(I[t],I[t+1],I[t+2])}return out};
/** Lets the hairs of growFace live on their head. `shape(P,eyes)` puts them on a head with new places and says whether
 *  the skin below them has moved, and `move` tells where a face shape takes them. */
export function living({brows,lashes,sets,I,from,rest,ends,eyes:where}){
 const tie=tieTo(I,rest,brows.tri,brows.position,brows.normal,brows.tangent),like=m=>({position:new Float32Array(m.position.length),normal:new Float32Array(m.position.length),tangent:m.tangent.slice()}),spare={brows:like(brows),lashes:like(lashes)},hairs=hairsOf(brows.index),here=new Float32Array(rest.length);let seen=null;
 // Without a head it is the one that they grew on.
 const put=(P,add)=>{if(P)return read(from,P,add,here);for(let i=0;i<here.length;i++)here[i]=rest[i]+add[3*from[i/3|0]+i%3]};
 return {
  shape(P,eyes){
   put(P);where=balls(eyes);const now=Float32Array.of(...here,...where.flatMap(b=>[b.r,...b.c])),same=seen?.every((v,i)=>Math.abs(v-now[i])<1e-7);seen=now;if(same)return false;
   tie(here,brows.position,brows.normal,brows.tangent);ends=standLashes(sets,I,here,where,null,lashes).rest;return true;
  },
  /** Does this face shape reach the skin below the hairs? Most of them do not, and then nothing has to be worked out. */
  reaches:add=>from.some(i=>Math.abs(add[3*i])+Math.abs(add[3*i+1])+Math.abs(add[3*i+2])>1e-5),
  /** How a face shape moves the points of one mesh from where they are now. */
  move(name,P,add,out){
   put(P,add);const to=spare[name];if(name==='brows')tie(here,to.position,to.normal,to.tangent);else standLashes(sets,I,here,where,ends,to);
   const old=(name==='brows'?brows:lashes).position;for(let i=0;i<out.length;i++)out[i]=to.position[i]-old[i];
   // The skin above a raised brow is pressed together unevenly. Each hair moves mostly as a whole there, or the brow would fray.
   if(name==='brows')for(const [a,b] of hairs)for(let k=0;k<3;k++){let mean=0;for(let i=a;i<=b;i++)mean+=out[3*i+k]/(b-a+1);for(let i=a;i<=b;i++)out[3*i+k]=mix(mean,out[3*i+k],.2)}
   return out;
  }};
}
