/* Human Studio Community · © 2026 Bui Cong Nguyen · SolluxLabs.com
 * SPDX-License-Identifier: MPL-2.0 */
const mix=(a,b,t)=>a+(b-a)*t;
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
/** How the posed lids lie over the posed eyeballs and corneas, seen from the middle of each eye, in mm and degrees. The first look at
 *  each eye must be the calm face: what already lies so there does not count. poke: mm² of ball outside the skin beside the opening,
 *  deep: how far, open: mm² of ball in the opening, up and low: the lid edge farthest from the ball. */
export function lidsOver(T,a){
 const head=a.model.getObjectByName('mesh_head'),g=head.geometry,P=g.attributes.position.array,I=g.index.array,shapes=g.morphAttributes.position,slots=head.morphTargetDictionary;
 const {bones,boneInverses}=head.skeleton,balls=['mesh_eyes','mesh_cornea'].map(n=>a.model.getObjectByName(n)).filter(Boolean);
 const joint=n=>new T.Vector3().setFromMatrixPosition(boneInverses[bones.findIndex(b=>b.name===n)].clone().invert()).toArray();
 const J=[joint('LeftEye'),joint('RightEye')],size=Math.hypot(...J[0].map((v,k)=>v-J[1][k]))/.0592,N=300,S=1.5;// half width of the picture as x/z
 const lines=[0,1].map(s=>lidLines({position:P,index:I,blink:[shapes[slots.eyeBlinkLeft].array,shapes[slots.eyeBlinkRight].array]},{c:J[s],r:.0137*size,side:s?-1:1}));
 const near=[0,1].map(s=>{const out=[];for(let t=0;t<I.length;t+=3){let ok=false;for(let k=0;k<3;k++){const i=3*I[t+k];if(Math.hypot(P[i]-J[s][0],P[i+1]-J[s][1],P[i+2]-J[s][2])<.08*size&&P[i+2]-J[s][2]>.001)ok=true}if(ok)out.push(t)}return out});
 const raster=(tri,get)=>{const z=new Float32Array(N*N);// Depth along each ray from the middle of the eye; the farthest wins.
  const A=[0,0,0],B=[0,0,0],C=[0,0,0];
  for(const t of tri){get(t,0,A);get(t,1,B);get(t,2,C);if(A[2]<1e-3||B[2]<1e-3||C[2]<1e-3)continue;
   const p=[A,B,C].map(v=>[(v[0]/v[2]/S+1)*N/2,(v[1]/v[2]/S+1)*N/2,1/v[2]]),x0=Math.max(0,Math.ceil(Math.min(p[0][0],p[1][0],p[2][0]))),x1=Math.min(N-1,Math.floor(Math.max(p[0][0],p[1][0],p[2][0]))),y0=Math.max(0,Math.ceil(Math.min(p[0][1],p[1][1],p[2][1]))),y1=Math.min(N-1,Math.floor(Math.max(p[0][1],p[1][1],p[2][1])));
   const d=(p[1][0]-p[0][0])*(p[2][1]-p[0][1])-(p[2][0]-p[0][0])*(p[1][1]-p[0][1]);if(Math.abs(d)<1e-9)continue;
   for(let y=y0;y<=y1;y++)for(let x=x0;x<=x1;x++){const u=((x-p[0][0])*(p[2][1]-p[0][1])-(p[2][0]-p[0][0])*(y-p[0][1]))/d,v=((p[1][0]-p[0][0])*(y-p[0][1])-(x-p[0][0])*(p[1][1]-p[0][1]))/d;if(u<-1e-6||v<-1e-6||u+v>1+1e-6)continue;const w=1/((1-u-v)*p[0][2]+u*p[1][2]+v*p[2][2]);const k=y*N+x;if(w>z[k])z[k]=w}}
  return z};
 const calm=[null,null];
 return (s,yaw,pitch)=>{
  const w=head.morphTargetInfluences,Q=Float32Array.from(P);for(let k=0;k<shapes.length;k++)if(w[k]){const d=shapes[k].array;for(let i=0;i<Q.length;i++)Q[i]+=w[k]*d[i]}
  const turn=new T.Quaternion().setFromEuler(new T.Euler(pitch*Math.PI/180,yaw*Math.PI/180,0,'YXZ')),v=new T.Vector3(),c=J[s];
  const skin=raster(near[s],(t,k,o)=>{const i=3*I[t+k];for(let d=0;d<3;d++)o[d]=(Q[i+d]-c[d])*1000});
  let ball=new Float32Array(N*N);for(const b of balls){const p=b.geometry.attributes.position.array,ix=b.geometry.index.array,tri=[];for(let t=0;t<ix.length;t+=3)if(Math.abs(p[3*ix[t]]-c[0])<.025)tri.push(t);const z=raster(tri,(t,k,o)=>{const i=3*ix[t+k];v.set(p[i]-c[0],p[i+1]-c[1],p[i+2]-c[2]).applyQuaternion(turn);o[0]=v.x*1000;o[1]=v.y*1000;o[2]=v.z*1000});for(let i=0;i<z.length;i++)ball[i]=Math.max(ball[i],z[i])}
  // The edges of the lids in the picture, and how far each lies in front of the ball.
  const edge=n=>lines[s][n].map(([t,b,d])=>{const o=[0,0,0];[1-b-d,b,d].forEach((f,k)=>{const i=3*I[3*t+k];for(let q=0;q<3;q++)o[q]+=f*(Q[i+q]-c[q])*1000});return o});
  const up=edge('up'),low=edge('low'),px=o=>[(o[0]/o[2]/S+1)*N/2,(o[1]/o[2]/S+1)*N/2],lift=e=>Math.max(...e.slice(6,-6).map(o=>{const [x,y]=px(o).map(Math.round),b=ball[y*N+x];return b?Math.hypot(...o)*(1-b/o[2]):0}));
  const A=up.map(px),B=low.map(px),at=(L,x)=>{let best=null,far=1e9;for(let i=1;i<L.length;i++){const [p,q]=[L[i-1],L[i]];if((p[0]-x)*(q[0]-x)<=0&&p[0]!==q[0]){return p[1]+(q[1]-p[1])*(x-p[0])/(q[0]-p[0])}const d=Math.abs(p[0]-x);if(d<far){far=d;best=null}}return best};
  const diff=Float32Array.from(ball,(b,k)=>b&&skin[k]?b-skin[k]:b?9:-9),first=!calm[s];calm[s]??=diff;// Only what does not already lie so in the calm face.
  let poke=0,deep=0,seen=0,where=null;const xs=A.map(p=>p[0]),x0=Math.min(...xs)+4,x1=Math.max(...xs)-4,mm=17/(N/2)*S;
  for(let x=Math.ceil(x0);x<=x1;x++){const u=at(A,x),l=at(B,x);if(u==null||l==null)continue;for(let y=0;y<N;y++){const k=y*N+x;if(!ball[k]||Math.hypot(x-N/2,y-N/2)>.85*N/2)continue;const d=ball[k]-skin[k];
    if(y<u&&y>l){if(d>0)seen++;continue}
    if((first||calm[s][k]<0)&&d>.05&&(y>u?y-u:l-y)*mm>.5&&(y>u?y-u:l-y)*mm<14){poke++;if(d>deep){deep=d;where=[(x/N*2-1)*S*17,(y/N*2-1)*S*17].map(Math.round)}}}}
  return {poke:poke*mm*mm,deep:Math.min(deep,99),where,open:seen*mm*mm,up:lift(up),low:lift(low)};
 };
}
