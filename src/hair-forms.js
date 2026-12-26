/* Human Studio Community · © 2026 Bui Cong Nguyen · SolluxLabs.com
 * SPDX-License-Identifier: MPL-2.0 */
// Two styles that are not combed over the old mesh, because their shape is made of something else: an afro of small coils
// that stand on the scalp, and hair drawn back from the hairline into a plait of three strands. Only numbers here, no graphics.
// The old mesh still says where they are: where hair begins, how high it stands, how the plait hangs.
import {surface,dice,noise,ramp,mix,clamp,dot,cross,norm} from './hair-flow.js';
import {skinFinder,hairline,shadeScalp} from './hair-line.js';
import {ribbon,pack,sheet} from './hair-mesh.js';
export const forms={afro01:'afro',braid01:'plait'};
const add=(a,b,k=1)=>[a[0]+k*b[0],a[1]+k*b[1],a[2]+k*b[2]],sub=(a,b)=>[a[0]-b[0],a[1]-b[1],a[2]-b[2]],len=a=>Math.hypot(a[0],a[1],a[2]),mid3=(a,b,t)=>[mix(a[0],b[0],t),mix(a[1],b[1],t),mix(a[2],b[2],t)];
/** The big closed parts of a cap, without the single cards that stand on it. */
function hood({position,index}){
 const all=surface({position,index}),size=new Float32Array(all.pieces);all.area.forEach((a,t)=>{size[all.piece[t]]+=a});
 const top=size.indexOf(Math.max(...size)),own=[];all.piece.forEach((k,t)=>{if(k===top)own.push(index[3*t],index[3*t+1],index[3*t+2])});
 return surface({position,index:Uint32Array.from(own)});
}
/** What both need to know of the scalp: for each of its points how far it is behind the hairline (0: no hair there). */
function scalpOf(head,cap,eye){
 const mid=[eye[0],eye[1]+.02,eye[2]-.09],skin=skinFinder(head),outer=skinFinder({position:cap.P,index:cap.I,normal:cap.N}),{position:P,normal:N,index:I}=head,n=P.length/3,behind=new Float32Array(n);let begin=hairline(cap,head,skin,outer,eye,mid,1);
 const around=new Map();for(let t=0;t<I.length;t++){const a=begin.same(I[t]),b=begin.same(I[t-t%3+(t+1)%3]);if(a!==b)for(const [x,y] of [[a,b],[b,a]])(around.get(x)??around.set(x,new Set()).get(x)).add(y)}
 const smooth=(field,times)=>{for(let r=0;r<times;r++){const old=field.slice();for(const [i,list] of around){let s=2*old[i],w=2;for(const j of list){s+=old[j];w++}field[i]=s/w}}for(let i=0;i<n;i++)field[i]=field[begin.same(i)];return field};
 // The ear carries no hair. It stands out further than the cheek in front of it and the head behind it, at the same height.
 const ear=new Uint8Array(n);
 for(const way of [-1,1]){
  const list=[...around.keys()].filter(i=>way*(P[3*i]-eye[0])>.04&&Math.abs(P[3*i+1]-eye[1]+.02)<.05),wide=(y,z)=>{let w=0;for(const i of list)if(Math.abs(P[3*i+1]-y)<.009&&Math.abs(P[3*i+2]-z)<.009)w=Math.max(w,way*(P[3*i]-eye[0]));return w};
  for(const i of list){const y=P[3*i+1],t=(eye[2]-.07-P[3*i+2])/.068;if(t<0||t>1||Math.abs(y-eye[1]+.02)>.04)continue;const a=wide(y,eye[2]-.07),b=wide(y,eye[2]-.138);if(way*(P[3*i]-eye[0])>mix(a||b,b||a,t)+.0035+.006*t*(1-t)*4*.5)ear[i]=1}
 }
 // How far a place is behind the hairline: the line of the old cap is jagged, this field is smooth.
 for(const i of around.keys()){
  const out=begin.cover(i);let d=1;for(const e of begin.line)d=Math.min(d,(e.at[0]-P[3*i])**2+(e.at[1]-P[3*i+1])**2+(e.at[2]-P[3*i+2])**2);d=Math.min(.05,Math.sqrt(d));behind[i]=P[3*i+1]<eye[1]-.09?-.02:out>.0045?-Math.min(.02,d):d;
 }
 smooth(behind,5);for(const i of around.keys())if(ear[i])behind[i]=-.02;for(let i=0;i<n;i++)behind[i]=behind[begin.same(i)];
 // The line itself, in pieces, each with the way out of the hair.
 const line=[];for(let t=0;t<I.length;t+=3){
  const v=[I[t],I[t+1],I[t+2]];if(v.some(i=>ear[begin.same(i)]))continue;const ends=[],p=i=>[P[3*i],P[3*i+1],P[3*i+2]];for(let k=0;k<3;k++){const a=v[k],b=v[(k+1)%3];if(behind[a]>0===behind[b]>0)continue;ends.push(mid3(p(a),p(b),behind[a]/(behind[a]-behind[b])))}
  if(ends.length<2)continue;const e=sub(ends[1],ends[0]),long=len(e);if(long<1e-5)continue;const o=v.reduce((m,i)=>behind[i]<behind[m]?i:m,v[0]),c=sub(p(o),ends[0]);line.push({from:ends[0],to:ends[1],at:mid3(...ends,.5),way:norm(add(c,e,-dot(c,e)/long/long)),long});
 }
 begin={line,same:begin.same,cover:i=>Math.max(0,.0045-behind[i])+(ear[begin.same(i)]?.02:0)};
 const tris=[],sum=[0];
 for(let t=0;t<I.length;t+=3){const v=[I[t],I[t+1],I[t+2]];if(!v.some(i=>behind[i]>0))continue;const [a,b,c]=v.map(i=>[P[3*i],P[3*i+1],P[3*i+2]]);tris.push(v);sum.push(sum.at(-1)+len(cross(sub(b,a),sub(c,a)))/2)}
 /** A place on the scalp for a number from 0 to 1. */
 const pick=(g,random)=>{const v=g*sum.at(-1);let a=0,b=tris.length;while(b-a>1){const m=a+b>>1;if(sum[m]<=v)a=m;else b=m}let x=random(),y=random();if(x+y>1){x=1-x;y=1-y}const c=tris[a],w=[1-x-y,x,y];return {at:[0,1,2].map(d=>w[0]*P[3*c[0]+d]+w[1]*P[3*c[1]+d]+w[2]*P[3*c[2]+d]),of:f=>w[0]*f[c[0]]+w[1]*f[c[1]]+w[2]*f[c[2]],normal:norm([0,1,2].map(d=>w[0]*N[3*c[0]+d]+w[1]*N[3*c[1]+d]+w[2]*N[3*c[2]+d]))}};
 // The ground stays a little behind the line, cut in small pieces there, or its corners would be seen.
 const ground=(back,put)=>{const cut=(v,w,deep)=>{const e=w.map(q=>q[0]*behind[v[0]]+q[1]*behind[v[1]]+q[2]*behind[v[2]]);if(e.every(x=>x<back))return;if(deep<3&&e.some(x=>x<back+.004)){const m=(a,b)=>a.map((x,k)=>(x+b[k])/2),[a,b,c]=w,ab=m(a,b),bc=m(b,c),ca=m(c,a);for(const q of [[a,ab,ca],[ab,b,bc],[ca,bc,c],[ab,bc,ca]])cut(v,q,deep+1);return}if(e.some(x=>x<back))return;put(w.map((q,k)=>{const of=f=>q[0]*f[v[0]]+q[1]*f[v[1]]+q[2]*f[v[2]];return {at:[0,1,2].map(d=>q[0]*P[3*v[0]+d]+q[1]*P[3*v[1]+d]+q[2]*P[3*v[2]+d]),of,edge:e[k]}}))};for(const v of tris)cut(v,[[1,0,0],[0,1,0],[0,0,1]],0)};
 return {ground,mid,skin,outer,begin,behind,tris,pick,smooth,n,area:sum.at(-1)};
}
/** The nearest triangle of the old mesh: it gives the skin weights, and carries the new hair into other shapes. */
function binder(mesh){
 const near=skinFinder({position:mesh.P,index:mesh.I,normal:mesh.N}),{P,I}=mesh;let last=[0,.33,.33];
 return p=>{const q=near(p);if(q)return last=[q.t,q.b,q.c];let best=0,far=9;for(let t=0;t<I.length;t+=3){const a=3*I[t],d=(P[a]-p[0])**2+(P[a+1]-p[1])**2+(P[a+2]-p[2])**2;if(d<far){far=d;best=t/3}}return last=[best,.33,.33]};
}
// A closed surface under the hair, dark, so that no gap shows the skin.
function lay(out,corners,bind,tone){
 for(const {p,n,d} of corners){const s=bind(p),X=norm(cross(d,n));out.index.push(out.position.length/3);out.position.push(...p);out.normal.push(...n);out.tangent.push(...d,1);out.tone.push(tone);out.warm.push(.5);out.mark.push(.3);out.uv.push(dot(p,X)*110,dot(p,d)*1.6);out.tri.push(s[0]);out.layer.push(0);out.spots.push(s)}
}
/** Turns the light on a ribbon: each hair is lit as a part of the whole head of hair, and only a little by itself. */
const relight=(out,from,way,own)=>{for(let i=from;i<out.normal.length;i+=3){const w=way(out.position.slice(i,i+3)),n=norm([0,1,2].map(k=>own*out.normal[i+k]+(1-own)*w[k]));for(let k=0;k<3;k++)out.normal[i+k]=n[k]}};
function growAfro(out,mesh,head,cap,eye,{triangles,random,detail}){
 const S=scalpOf(head,cap,eye),{mid,behind,outer}=S,{position:P,normal:N}=head,bind=binder(mesh),roots=[],way=new Float32Array(3*S.n),high=new Float32Array(S.n);
 // How high it stands: as the old cap, a little rounder, low at the hairline.
 for(let i=0;i<S.n;i++){
  const p=[P[3*i],P[3*i+1],P[3*i+2]],o=norm(sub(p,mid)),n=[N[3*i],N[3*i+1],N[3*i+2]];way.set(norm(add(o,n,.35)),3*i);
  if(behind[i]>0){const q=outer(p);high[i]=(q?Math.min(.05,q.far):.02)+.007}
 }
 S.smooth(high,14);for(let i=0;i<S.n;i++)high[i]=behind[i]>0?Math.max(.0035,high[i]*ramp(behind[i],-.012,.036)):0;S.smooth(high,3);
 const D=[0,1,2].map(k=>S.smooth(Float32Array.from({length:S.n},(_,i)=>way[3*i+k]),6)),dirAt=q=>norm(D.map(f=>q.of(f))),round=p=>norm(sub(p,mid));
 // The ground: the scalp itself, lifted, with small hills. It is not much darker than the coils, or light hair would look patchy.
 S.ground(.005,c=>lay(out,c.map(({at,of,edge})=>{const d=dirAt({of});return {p:add(at,d,mix(.0003,.68*of(high),ramp(edge,.005,.02))),n:d,d:norm(cross(d,[1,.3,.2]))}}),bind,.66));
 let g=random();
 for(let k=0;k<200000&&out.index.length/3<.88*triangles;k++){
  g=(g+.6180339887498949)%1;const q=S.pick(g,random),h=q.of(high),edge=q.of(behind);if(h<.002||edge<.0045*random()-.001)continue;
  const d=dirAt(q),side=norm(cross(d,Math.abs(d[1])<.9?[0,1,0]:[1,0,0])),over=cross(d,side),deep=random(),fringe=1-ramp(edge,.003,.02);
  // Tight at the hairline, wider on top. They lean every way, as hair does that pushes itself apart.
  const lean=random()*6.283,much=mix(.25,.9,random())*(fringe>.5?1.5:1),axis=norm([0,1,2].map(j=>d[j]+much*(Math.cos(lean)*side[j]+Math.sin(lean)*over[j]))),R=mix(.0015,.0031,random())*mix(1,.55,fringe)*(detail>1?.85:1),long=mix(.009,.017,random())*mix(1,.45,fringe),pitch=R*mix(1.35,2,random());
  const top=h*mix(.86,1.1,deep)+.0016*(noise(...q.at.map(v=>v*70))),from=add(q.at,d,Math.max(.0004,top-long*Math.max(.4,dot(axis,d)))),turns=long/pitch,steps=Math.max(6,Math.round(turns*(detail>1?9:7))),u=norm(cross(axis,Math.abs(axis[1])<.9?[0,1,0]:[1,0,0])),w=cross(axis,u),a0=random()*6.283,hand=random()<.5?-1:1,rows=[],bend=.25*(random()-.5),spot=bind(from);
  for(let i=0;i<=steps;i++){const f=i/steps,a=a0+hand*f*turns*6.283,r=R*mix(.75,1.05,f)*(1-.45*ramp(f,.8,1)),o=[0,1,2].map(j=>Math.cos(a)*u[j]+Math.sin(a)*w[j]),p=add(add(from,axis,f*long),side,bend*long*f*f);rows.push([...add(p,o,r),...o,...spot])}
  const own=random(),tone=mix(.8,1.12,own),W=mix(.0004,.0009,random())/Math.sqrt(detail)*(R/.0022),wide=(s,f)=>W*mix(.35,1,ramp(f,0,.12))*(1-.8*ramp(f,.82,1));wide.full=W;
  const at=out.normal.length;ribbon(out,rows,{layer:deep<.4?1:2,wide,parts:steps,round:.3,warm:random(),mark:own,shift:Math.floor(random()*16)/16,phase:random()*7,most:400,shade:(s,f)=>tone*mix(.74,1.13,ramp(f,0,.75))});
  relight(out,at,p=>round(p),.42);
  if(edge>.004&&(edge<.014||k%9===0))roots.push(q.at);
 }
 // Single thin hairs at the forehead and the neck make the line soft.
 for(let k=0;out.index.length/3<triangles&&S.begin.line.length&&k<9000;k++){
  const e=S.begin.line[Math.floor(random()*S.begin.line.length)],p=add(add(mid3(e.from,e.to,random()),e.way,mix(-.004,.0016,random())),[0,0,0]),f=S.skin(p);if(!f||f.far>.004)continue;
  const n=f.normal,c=norm(cross(n,e.way)),R=mix(.0011,.002,random()),turn=mix(.8,1.7,random()),a0=random()*6.28,hand=random()<.5?-1:1,spot=bind(f.at),rows=[];
  for(let i=0;i<=12;i++){const a=a0+hand*i/12*turn*6.283,o=[0,1,2].map(j=>Math.cos(a)*c[j]+Math.sin(a)*e.way[j]);rows.push([...add(add(add(f.at,o,R),e.way,-.004*i/12),n,.0004+.0011*i/12),...n,...spot])}
  const W=.00016/Math.sqrt(detail),wide=()=>W;wide.full=W;ribbon(out,rows,{layer:5,wide,parts:12,stray:true,warm:random(),mark:random(),shade:()=>.85});roots.push(f.at);
 }
 return {S,roots};
}
/** Where the middle of the old plait runs and how wide it is, from its beginning at the neck down to its end. */
export function plaitLine(mesh,eye){
 const {P,I,piece,pieces}=mesh,low=new Float32Array(pieces).fill(9);piece.forEach((k,t)=>{for(let j=0;j<3;j++)low[k]=Math.min(low[k],P[3*I[3*t+j]+1])});
 const list=[];piece.forEach((k,t)=>{if(low[k]<eye[1]-.24)for(let j=0;j<3;j++){const i=3*I[3*t+j];list.push([P[i],P[i+1],P[i+2]])}});if(list.length<60)return null;
 const ys=list.map(p=>p[1]).sort((a,b)=>a-b),end=ys[0],top=ys[Math.floor(.985*ys.length)],rows=[];
 for(let y=top;y>=end-1e-6;y-=.01){const s=[0,0,0];let w=0;for(const p of list){const k=Math.exp(-(((p[1]-y)/.014)**2));w+=k;s[0]+=k*p[0];s[2]+=k*p[2]}rows.push([s[0]/w,y,s[2]/w])}
 for(let r=0;r<6;r++)for(let i=1;i<rows.length-1;i++)for(const k of [0,2])rows[i][k]=.5*rows[i][k]+.25*(rows[i-1][k]+rows[i+1][k]);
 return rows;
}
function growPlait(out,mesh,head,cap,eye,{triangles,random,detail}){
 const S=scalpOf(head,cap,eye),{mid,behind}=S,{position:P}=head,bind=binder(mesh),roots=[],line=plaitLine(mesh,eye);if(!line)return null;
 // How far out the head is in every direction from its middle, as a smooth map: hair lies over the ear, not around it.
 const U=96,V=48,far=new Float32Array(U*V),cell=(d,f)=>{const a=(Math.atan2(d[0],d[2])/(2*Math.PI)+.5)*U,b=Math.acos(clamp(d[1],-1,1))/Math.PI*V-.5;return f(a,b)};
 {const I=head.index;for(let t=0;t<I.length;t+=3){const c=[0,1,2].map(k=>[0,1,2].map(d=>P[3*I[t+k]+d]));if(c.some(p=>p[1]<eye[1]-.13))continue;for(let i=0;i<=4;i++)for(let j=0;j<=4-i;j++){const p=[0,1,2].map(d=>(c[0][d]*(4-i-j)+c[1][d]*i+c[2][d]*j)/4),o=sub(p,mid),l=len(o);cell(o.map(v=>v/l),(a,b)=>{const k=clamp(Math.round(b),0,V-1)*U+(Math.floor(a)%U+U)%U;far[k]=Math.max(far[k],l)})}}
  for(let r=0;r<40;r++){const old=far.slice();for(let b=0;b<V;b++)for(let a=0;a<U;a++){let s=0,w=0;for(const [x,y] of [[0,0],[1,0],[-1,0],[0,1],[0,-1]]){const v=y+b<0||y+b>=V?0:old[(b+y)*U+(a+x+U)%U];if(v){s+=v;w++}}if(w&&(r>7||!old[b*U+a]))far[b*U+a]=old[b*U+a]?mix(old[b*U+a],s/w,.6):s/w}if(r>13)break}}
 const reach=d=>cell(d,(a,b)=>{const i=Math.floor(a),j=clamp(Math.floor(b),0,V-2),x=a-i,y=clamp(b-j,0,1),g=(x,y)=>far[(j+y)*U+((i+x)%U+U)%U];return mix(mix(g(0,0),g(1,0),x),mix(g(0,1),g(1,1),x),y)});
 const knot=line[0],w0=.032,toKnot=norm(sub(knot,mid)),turn=(a,b,t)=>{const c=clamp(dot(a,b),-1,1),o=Math.acos(c);if(o<1e-3)return norm(mid3(a,b,t));const s=Math.sin(o);return norm([0,1,2].map(k=>(Math.sin((1-t)*o)*a[k]+Math.sin(t*o)*b[k])/s))};
 // One way from the skin over the head to the knot. Hair of the temple goes back above the ear first.
 const comb=(at,lift,own,edge)=>{
  const a=norm(sub(at,mid)),x=a[0],front=ramp(a[2],-.5,.55),via=norm([.86*clamp(x/.7,-1,1),mix(.62,.12,ramp(Math.abs(x),.1,.95)),-.62]),rows=[],r0=len(sub(at,mid)),many=30;
  const across=norm(cross(toKnot,[0,1,0])),up=cross(across,toKnot);
  for(let i=0;i<=many;i++){
   const t=i/many,b=turn(turn(a,via,t*mix(.55,1,front)),turn(via,toKnot,t),t),far=reach(b),rise=ramp(t,0,.3),h=mix(r0+.0006,far+.0035+lift,Math.max(rise,ramp(edge+t*.12,.004,.03)));
   let p=add(mid,b,h);
   // Then together, each hair at its own side of the knot.
   const k=ramp(t,.62,1);if(k>0){const side=[dot(sub(p,mid),across)-dot(sub(knot,mid),across),dot(sub(p,mid),up)-dot(sub(knot,mid),up)],l=Math.hypot(...side)||1,q=add(add(knot,across,w0*.92*own*side[0]/l),up,w0*.7*own*side[1]/l);p=mid3(p,q,ramp(k,0,1))}
   // Close over the skin, above the ground and above what begins further back.
   if(t<.62){const f=S.skin(p);if(f&&f.far<.03){const least=mix(.0003,.002+Math.max(0,lift)*.7,ramp(t,0,.07)),up=dot(sub(p,f.at),f.normal);if(up<least)p=add(p,f.normal,least-up)}}
   rows.push(p);
  }
  // On into the plait, or it would end with a cut.
  const last=rows.at(-1),down=norm(sub(line[3],line[0]));rows.push(add(add(last,down,.012),sub(knot,last),.12),add(add(last,down,.026),sub(knot,last),.35));
  for(let r=0;r<3;r++)for(let i=1;i<rows.length-1;i++)rows[i]=rows[i].map((v,k)=>.5*v+.25*(rows[i-1][k]+rows[i+1][k]));
  return rows;
 };
 const lit=(rows,i)=>{const p=rows[i],o=sub(p,mid),t=i/(rows.length-1),d=norm(sub(rows[Math.min(rows.length-1,i+1)],rows[Math.max(0,i-1)])),k=ramp(t,.75,1),c=norm(mid3(norm(o),norm(sub(p,mid3(line[0],line[2],.5))),k)),s=dot(c,d);return norm(add(c,d,-s))};
 const hair=(rows,W,tone,o={})=>{const wide=(s,u)=>W*mix(o.root??.35,1,ramp(s,0,.006))*(1-.75*ramp(u,.9,1));wide.full=W;const spots=rows.map(bind);ribbon(out,rows.map((p,i)=>[...p,...lit(rows,i),...spots[i]]),{layer:2,wide,step:.03/Math.sqrt(detail),round:.22,warm:random(),mark:random(),tilt:.24*(random()-.5),slope:.4*(random()-.5),shift:Math.floor(random()*16)/16,flip:random()<.5?-1:1,phase:random()*7,shade:(s,u)=>tone*mix(.86,1,ramp(s,0,.03))*mix(1,.72,ramp(u,.84,1)),...o})};
 // The ground: the scalp under it, dark, close to the skin.
 S.ground(.006,c=>lay(out,c.map(({at,edge})=>{const d=norm(sub(at,mid));return {p:add(at,d,mix(0,.0004,ramp(edge,.006,.02))),n:d,d:norm(cross(cross(d,toKnot),d))}}),bind,.46));
 const before=()=>out.index.length/3,plaitShare=.46*triangles,headUntil=triangles-plaitShare;
 // Broad ones below, finer above, in soft locks that lie a little higher or lower.
 let g=random();
 for(const [until,wide,high,tone] of [[.24,[.0025,.0042],[-.0015,0],[.74,.84]],[.62,[.0007,.0012],[0,.0018],[.86,.97]],[.93,[.00025,.00055],[.0012,.0034],[.93,1.08]],[1,[.00012,.0002],[.002,.0052],[.9,1.05]]]){
  const goal=headUntil*until;
  for(let k=0;k<60000&&before()<goal;k++){
   g=(g+.6180339887498949)%1;const q=S.pick(g,random),edge=q.of(behind);if(edge>.03&&random()<.45)continue; // They all pass over the crown: most of them begin at the front.
   if(edge<(wide[0]>.002?.007:.003*random()))continue;
   const a=norm(sub(q.at,mid)),lock=noise(a[0]*9+3,a[1]*9,Math.sign(a[0])*4+a[2]*2);
   hair(comb(q.at,mix(...high,random())+.0016*lock,mix(.7,1,random()),edge),mix(...wide,random())/Math.sqrt(detail)*(edge<.01?.6:1),mix(...tone,random())*(1+.07*lock),{layer:wide[0]>.002?0:2,stray:wide[0]<.0002,root:wide[0]>.002?.1:.35});if(edge>.003&&(edge<.02||k%5===0))roots.push(q.at);
  }
 }
 // The first hairs: thin, close, a little uneven.
 const rim=S.begin.line,some=Math.round(1800*Math.sqrt(detail)),rimUntil=before()+.1*triangles;
 for(let k=0;k<some&&rim.length&&before()<rimUntil;k++){
  const e=rim[Math.floor(random()*rim.length)],p=add(mid3(e.from,e.to,random()),e.way,mix(-.006,.0022,random()**1.6)),f=S.skin(p);if(!f||f.far>.004)continue;
  const rows=comb(f.at,mix(0,.0025,random()),mix(.7,1,random()),0),brief=random()<.3;hair(brief?rows.slice(0,5+Math.floor(5*random())):rows,mix(.0001,.00026,random())/Math.sqrt(detail),mix(.86,1.02,random()),{stray:brief,layer:5,root:.4,step:brief?.004:.034/Math.sqrt(detail)});roots.push(f.at);
 }
 // The plait. Its three strands go from side to side, and each lies on top when it crosses the middle.
 const cum=[0];for(let i=1;i<line.length;i++)cum.push(cum[i-1]+len(sub(line[i],line[i-1])));
 const L=cum.at(-1),tail=Math.min(.075,.26*L),tied=L-tail,at=s=>{let i=1;while(i<line.length-1&&cum[i]<s)i++;return mid3(line[i-1],line[i],(s-cum[i-1])/(cum[i]-cum[i-1]))};
 const frame=s=>{const c=at(s),d=norm(sub(at(Math.min(L,s+.012)),at(Math.max(0,s-.012)))),x=norm(add([1,0,0],d,-d[0]));return {c,d,x,z:cross(x,d)}},size=s=>w0*mix(.7,1,ramp(s,-.004,.035))*mix(1,.62,ramp(s,0,tied))*(1-.35*ramp(s,tied-.012,tied));
 const back=dot(frame(.1*L).z,[0,0,-1])>0?1:-1,period=.082,strand=(k,s)=>{const f=frame(s),w=size(s),a=(s/period+k/3)*6.283;return {c:add(add(f.c,f.x,.56*w*Math.sin(a)),f.z,back*.3*w*Math.sin(2*a)),w,f}};
 const whole=before(),plaitEnd=triangles-.05*triangles,smooth=ramp;
 for(let n=0;n<40000&&before()<plaitEnd;n++){
  const k=n%3,broad=n<54,th=random()*6.283,rho=broad?.8:mix(.86,1.05,random()),twist=(random()-.5)*.5+.9,flat=.62,stray=!broad&&random()<.05,over=stray?mix(1.05,1.25,random()):1,rows=[],norms=[],s0=stray?random()*.7*tied:-.004,s1=stray?s0+.05+.06*random():tied+.004,many=stray?14:46;
  for(let i=0;i<=many;i++){
   const s=clamp(mix(s0,s1,i/many),0,tied),A=strand(k,Math.max(0,s-.004)),B=strand(k,Math.min(L,s+.004)),{c,w,f}=strand(k,s),d=norm(sub(B.c,A.c)),x=norm(add(f.x,d,-dot(f.x,d))),z=cross(x,d),a=th+twist*s/.05,r=.53*w*rho*over*(1+.05*noise(th*3,s*60,k)),o=[0,1,2].map(j=>Math.cos(a)*x[j]+Math.sin(a)*z[j]/1);
   const p=add(add(c,x,r*Math.cos(a)),z,r*flat*1.25*Math.sin(a)),out1=norm(sub(p,f.c));rows.push(p);norms.push(norm(add(o,out1,.35)));
  }
  const W=(broad?.0032:mix(.00025,.0008,random()))/Math.sqrt(detail),tone=broad?.62:mix(.9,1.08,random()),deep=i=>i,wide=(s,u)=>W*(stray?mix(.3,1,ramp(u,0,.2))*(1-.8*ramp(u,.7,1)):1);wide.full=W;
  const spots=rows.map(bind),half=i=>{const s=clamp(mix(s0,s1,i/many),0,tied),f=frame(s),v=sub(rows[i],f.c),w=size(s);return clamp(dot(v,v)/(w*w)/.62,0,1)},open=rows.map((_,i)=>half(i));
  ribbon(out,rows.map((p,i)=>[...p,...norms[i],...spots[i]]),{layer:broad?0:2,wide,step:.0042/Math.sqrt(detail)**.5,most:150,round:.2,stray,warm:random(),mark:random(),tilt:.2*(random()-.5),slope:.3*(random()-.5),shift:Math.floor(random()*16)/16,flip:random()<.5?-1:1,phase:random()*7,shade:(s,u)=>tone*mix(.42,1.04,ramp(open[Math.round(u*many)],.15,.75))});
 }
 // A band of hair around the end, and the loose end below it.
 for(let n=0;n<Math.round(26*Math.sqrt(detail));n++){
  const s=tied+mix(-.004,.006,random()),f=frame(s),r=.0122*mix(.94,1.06,random()),a0=random()*6.283,rows=[];for(let i=0;i<=16;i++){const a=a0+i/16*6.6,o=[0,1,2].map(j=>Math.cos(a)*f.x[j]+Math.sin(a)*f.z[j]);rows.push([...add(add(f.c,o,r),f.d,.0015*Math.sin(a+n)),...o,...bind(f.c)])}
  const W=.0008/Math.sqrt(detail),wide=()=>W;wide.full=W;ribbon(out,rows,{layer:2,wide,parts:18,round:.2,warm:random(),mark:random(),shade:()=>mix(.62,.8,n%5/5)});
 }
 for(let n=0;n<20000&&before()<triangles;n++){
  const th=random()*6.283,rho=Math.sqrt(random()),end=mix(.62,1,random()),rows=[],bow=random()*.25;
  for(let i=0;i<=10;i++){const u=i/10*end,f=frame(tied+.002+(tail-.002)*u),r=rho*.016*(.55+1.3*smooth(u,0,.35))*(1-.72*smooth(u,.4,1)),o=[0,1,2].map(j=>Math.cos(th+bow*u)*f.x[j]+Math.sin(th+bow*u)*f.z[j]);rows.push([...add(f.c,o,r),...norm(add(o,f.z,.1)),...bind(f.c)])}
  const W=mix(.0003,.0009,random())/Math.sqrt(detail),wide=(s,u)=>W*mix(.6,1,ramp(u,0,.2))*(1-.9*ramp(u,.6,1));wide.full=W;ribbon(out,rows,{layer:2,wide,parts:10,round:.2,warm:random(),mark:random(),shade:(s,u)=>mix(.7,1,rho)*mix(.75,1.05,ramp(u,0,.3))});
 }
 return {S,roots};
}
/** Like growStrands. `guide` is a cap whose edge says where the hair of the plait begins on the head. */
export function growForm(hair,head,{form,guide,triangles=140000,fine:detail=1,eye,seed=11}){
 const out=sheet(),random=dice(seed),mesh=surface({position:hair.position,index:Uint32Array.from(hair.index)}),options={triangles,random,detail};
 const made=form==='afro'?growAfro(out,mesh,head,hood(hair),eye,options):growPlait(out,mesh,head,hood(guide),eye,options);if(!made)throw Error('No plait found');
 const bare=made.S.begin.line.map(e=>e.at);
 return {...pack(out,mesh,hair),bare,scalp:shadeScalp(head,made.S.begin,made.roots,eye,made.S.mid,1).map((v,i)=>v*ramp(made.S.behind[i],.001,.0095))};
}
