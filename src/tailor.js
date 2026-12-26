/* Human Studio Community · © 2026 Bui Cong Nguyen · SolluxLabs.com
 * SPDX-License-Identifier: MPL-2.0 */
// Cuts a costume for whoever wears it. The design is painted on the sweater and the trousers, and skirts,
// belts, fur, capes and hats are measured on the clothes and the hair of this person, so they fit every
// character, every body setting and also the children of a story.
import {firstWeights} from './weights.js';
import * as T from 'three';
import {studioMaterial} from './studio-light.js';
import {shadeSmooth} from './seams.js';
import {bounds} from './body.js';
import {weave} from './design.js';
import {band,bodyOf,flying} from './ribbons.js';

const N=40,ramp=T.MathUtils.smoothstep,clamp=T.MathUtils.clamp;
const ARM=/^(Left|Right)(Arm|ForeArm|Hand|Finger|Wrist)/;
const noise=i=>{const v=Math.sin(i*127.1+3.7)*43758.5453;return v-Math.floor(v)};

// Everything is measured in the bind pose.
function measureOn(actor,parts){
 const {bones,boneInverses}=parts.top.skeleton,index=new Map(bones.map((b,i)=>[b.name,i]));
 const joint=n=>new T.Vector3().setFromMatrixPosition(boneInverses[index.get(n)].clone().invert());
 // Helper joints of the arm hang below it, whatever their names are.
 const side=bones.map(b=>{for(let p=b;p;p=p.parent)if(ARM.test(p.name))return p.name.startsWith('Left')?1:-1;return 0});
 const armOf=(g,i)=>{const {skinIndex:b,skinWeight:w}=firstWeights(g);let s=0;for(let k=0;k<4;k++)s+=side[b.getComponent(i,k)]*w.getComponent(i,k);return s};
 const reach=joint('LeftArm').x,hips=joint('Hips');
 let top=-Infinity,hem=Infinity;
 {const g=parts.top.geometry.attributes,p=g.position;for(let i=0;i<p.count;i++)if(Math.abs(armOf(g,i))<.3){top=Math.max(top,p.getY(i));hem=Math.min(hem,p.getY(i))}}
 return {index,joint,armOf,s:reach,hips,top,hem,length:(top-hem)/reach,floor:Math.min(joint('LeftToeBase').y,joint('LeftFoot').y)};
}
// The outline of meshes in one plane, as a radius for each of N directions around `o`.
export function outline(meshes,{o,a,u,v},h,keep){
 const out=new Float32Array(N),p=new T.Vector3(),pts=[0,1,2].map(()=>[0,0,0]);
 for(const mesh of meshes){
  const g=mesh.geometry.attributes,ix=mesh.geometry.index.array;
  for(let t=0;t<ix.length;t+=3){
   let up=0,skip=false;
   for(let k=0;k<3;k++){
    const i=ix[t+k];p.fromBufferAttribute(g.position,i).sub(o);
    const q=pts[k];q[0]=p.dot(a)-h;if(q[0]>0)up++;q[1]=p.dot(u);q[2]=p.dot(v);
    if(keep&&!keep(g,i))skip=true;
   }
   if(skip||up===0||up===3)continue;
   const cut=[];
   for(let k=0;k<3;k++){const A=pts[k],B=pts[(k+1)%3];if(A[0]>0!==B[0]>0){const w=A[0]/(A[0]-B[0]);cut.push([A[1]+(B[1]-A[1])*w,A[2]+(B[2]-A[2])*w])}}
   if(cut.length<2)continue;
   const [[x0,y0],[x1,y1]]=cut,n=Math.ceil(Math.hypot(x1-x0,y1-y0)/.004)+1;
   for(let k=0;k<=n;k++){const x=x0+(x1-x0)*k/n,y=y0+(y1-y0)*k/n,at=Math.round(Math.atan2(x,y)/(2*Math.PI)*N+N)%N;out[at]=Math.max(out[at],Math.hypot(x,y))}
  }
 }
 const hits=out.reduce((n,r)=>n+(r>0),0);
 // Directions without a hit take a value between their neighbours.
 if(out.some(r=>r)){
  const known=Array.from(out);
  for(let i=0;i<N;i++)if(!known[i]){let l=1,r=1;while(!known[(i-l+N)%N])l++;while(!known[(i+r)%N])r++;out[i]=(known[(i-l+N)%N]*r+known[(i+r)%N]*l)/(l+r)}
 }
 return Object.assign(out,{hits});
}
// Points on the open edges of a garment. Points on a seam of its picture are one point.
function opening(geo,keep){
 const p=geo.attributes.position,ix=geo.index.array,name=i=>[p.getX(i),p.getY(i),p.getZ(i)].map(v=>Math.round(v*1e5)).join(),edges=new Map();
 for(let t=0;t<ix.length;t+=3)for(let k=0;k<3;k++){const a=ix[t+k],b=ix[t+(k+1)%3],key=[name(a),name(b)].sort().join('/');edges.set(key,edges.has(key)?null:[a,b])}
 const out=[];
 for(const e of edges.values())if(e){const [A,B]=e.map(i=>[p.getX(i),p.getY(i),p.getZ(i)]);if(keep(A)&&keep(B))for(let k=0;k<4;k++)out.push(A.map((v,c)=>v+(B[c]-v)*k/4))}
 return out;
}
const soften=(r,times=1)=>{for(;times--;)r=r.map((x,i)=>Math.max(x,(r[(i+N-1)%N]+r[(i+1)%N])/2));return r};

// One closed tube from rows of [height, radii]. The first and the last row may close to a point.
function tube(frame,rows,{jitter=0}={}){
 const p=[],uv=[],index=[],M=rows.length,w=N+1;
 for(const [j,[h,r]] of rows.entries())for(let i=0;i<=N;i++){
  const k=i%N,th=k/N*2*Math.PI,q=(typeof r==='number'?r:r[k])*(1+jitter*(noise(j*N+k)-.5)),y=h+jitter*.02*(noise(j*N+k+911)-.5);
  for(const c of 'xyz')p.push(frame.o[c]+frame.a[c]*y+frame.u[c]*q*Math.sin(th)+frame.v[c]*q*Math.cos(th));
  uv.push(i/N,1-j/(M-1));
 }
 for(let j=0;j<M-1;j++)for(let i=0;i<N;i++){const a=j*w+i,b=a+1,c=a+w,d=c+1;index.push(a,c,b,b,c,d)}
 return {p,uv,index};
}
function ball(center,r,jitter=0){
 const frame={o:center,a:new T.Vector3(0,1,0),u:new T.Vector3(1,0,0),v:new T.Vector3(0,0,1)};
 return tube(frame,Array.from({length:10},(_,j)=>{const f=Math.PI*j/9;return [r*Math.cos(f),r*Math.sin(f)+1e-4]}),{jitter});
}
const join=list=>{const out={p:[],uv:[],index:[]};for(const g of list){const n=out.p.length/3;out.p.push(...g.p);out.uv.push(...g.uv);out.index.push(...g.index.map(i=>i+n))}return out};

// The tools a design can use. Every tool gives {p,uv,index,rule}, where `rule` says which joints carry it.
function kitOf(actor,parts){
 const m=measureOn(actor,parts),{s,hips,joint}=m,Y=new T.Vector3(0,1,0),X=new T.Vector3(1,0,0),Z=new T.Vector3(0,0,1);
 const cz=hips.z,torso={o:new T.Vector3(0,0,cz),a:Y,u:X,v:Z},clothes=[parts.top,parts.bottom].filter(Boolean);
 const trunk=(g,i)=>Math.abs(m.armOf(g,i))<.35;
 const crown=[parts.head,parts.hair].filter(Boolean),skull={o:new T.Vector3(0,0,joint('Head').z+.02*s/.16),a:Y,u:X,v:Z};
 const around=(y,extra=0)=>soften(outline(clothes,torso,y,trunk)).map(r=>r+extra);
 // Hair that falls on the shoulders is wide. A hat only follows it down to the ears.
 // A ponytail must not pull it back.
 const ringOf=y=>{const r=soften(outline(crown,skull,y),2),wide=Math.max(r[N/4],r[3*N/4]);return r.map(x=>Math.min(x,wide*1.38))};
 const headAt=(y,extra=0)=>{let r=ringOf(y);if(y>kit.brow){const low=ringOf(kit.brow);r=r.map((x,i)=>Math.max(x,low[i]))}return r.map(x=>x+extra)};
 const eye=joint('LeftEye').y,scalp=Math.max(...crown.map(o=>{const p=o.geometry.attributes.position;let y=-9;for(let i=0;i<p.count;i++)y=Math.max(y,p.getY(i));return y}));
 const loop=(frame,h,r,high,thick)=>tube(frame,[[h-high/2,r],[h-high/2,r.map(x=>x+thick)],[h+high/2,r.map(x=>x+thick)],[h+high/2,r]]);
 const roll=(frame,h,r,size,jitter=.12)=>tube(frame,Array.from({length:8},(_,k)=>{const f=2*Math.PI*k/7;return [h-size*Math.cos(f),r.map(x=>x+size*.55-size*Math.sin(f)*1.0)]}),{jitter});
 // `part` 0 is the forearm. A short sleeve ends on part 1, the upper arm. Heights count from the elbow.
 const arm=(side,part)=>{
  const elbow=joint(side+'ForeArm'),a=part?elbow.clone().sub(joint(side+'Arm')):joint(side+'Hand').sub(elbow),long=a.length();a.normalize();
  const v=new T.Vector3(0,0,1).addScaledVector(a,-a.z).normalize(),u=new T.Vector3().crossVectors(a,v);
  return {frame:{o:elbow,a,u,v},long,sign:side==='Left'?1:-1};
 };
 const sleeve=side=>{
  for(const part of [0,1]){
   const {frame,long,sign}=arm(side,part),own=(g,i)=>m.armOf(g,i)*sign>.6,ringAt=h=>soften(outline([parts.top],frame,h,own));
   const low=part?-.8*long:0;let end=part?0:long;
   while(end>low&&outline([parts.top],frame,end,own).hits<.7*N)end-=.03*long;
   if(end>low||part)return {frame,long,end,ringAt,short:!!part};
  }
 };
 const at=y=>m.top-y*s; // Heights are counted from the shoulder down, in shoulder widths, like the drawings.
 const kit={
  ...m,at,waist:clamp(joint('Spine').y,m.hem+.25*s,m.top),eye,scalp,torso,skull,
  belt:(y=kit.waist,high=.24*s,thick=.05*s)=>({...loop(torso,y,around(y,.012*s),high,thick),rule:'near'}),
  buckle(y=kit.waist,w=.16*s,h=.17*s){const r=around(y)[0]+.075*s,z=cz+r,b=.045*s,box=(x0,x1,y0,y1)=>({p:[x0,y0,z,x1,y0,z,x1,y1,z,x0,y1,z],uv:[0,0,1,0,1,1,0,1],index:[0,1,2,0,2,3]});
   return {...join([box(-w,w,y+h-b,y+h),box(-w,w,y-h,y-h+b),box(-w,-w+b,y-h+b,y+h-b),box(w-b,w,y-h+b,y+h-b)]),rule:'near'}},
  // Half the width of the trunk at any height. Above the arms it stays as wide as the chest.
  widths(){const n=24,low=m.hem,high=m.top-.75*s,row=Array.from({length:n+1},(_,i)=>{const r=around(low+(high-low)*i/n);return Math.max(r[N/4],r[3*N/4])*1.02});return y=>{const f=clamp((y-low)/(high-low),0,1)*n,i=Math.min(n-1,Math.floor(f));return row[i]+(row[i+1]-row[i])*(f-i)}},
  // `close`: the upper edge lies on the cloth itself, for a longer top.
  skirt(y0,y1,flare,rows=9,close=false){
   const list=[];let last=null;
   for(let j=0;j<rows;j++){
    const d=j/(rows-1),y=T.MathUtils.lerp(y0,y1,d),own=around(y,close?s*.012+Math.min(.043*s,.03*(y0-y)):.055*s),first=list[0]?.[1];
    let r=soften(own,3);if(first)r=r.map((x,i)=>Math.max(x,first[i]+flare*(y0-y),last[i]));
    // Soft folds towards the lower edge.
    list.push([y,r]);last=r;
   }
   return {...tube(torso,list.map(([y,r],j)=>[y,r.map((x,i)=>x+.035*s*(j/(rows-1))**1.5*Math.sin(i/N*2*Math.PI*10))])),rule:'skirt',y0,y1};
  },
  // The same skirt lying close on the hips and the thighs. It goes there while a leg is raised, see `flow`.
  lap(y){const r=outline([...clothes,parts.body],torso,y,trunk),hip=kit.hug??=around(kit.hips.y);return soften(r,3).map((x,i)=>Math.max(x+.05*s,.93*hip[i]))},
  party(y1,flare,rows=14){
   const g=kit.skirt(kit.waist,y1,flare,rows),tight=g.p.slice(),w=N+1;
   for(let j=0;j<rows;j++){const y=g.p[3*j*w+1],r=kit.lap(y);for(let i=0;i<=N;i++){const a=3*(j*w+i),x=g.p[a],z=g.p[a+2]-cz,k=Math.min(1,r[i%N]/Math.hypot(x,z));tight[a]=x*k;tight[a+2]=cz+z*k}}
   kit.wide={p:g.p,rows,w};
   return {...g,tight};
  },
  // A ribbon from a point on the back or the side of the belt, on the head or on a wrist. It falls and drifts away.
  ribbon({from,bone,way,long,wide=.1*s,side=X,points=15,hold=[30,1.5],seed=0,twist=.5,curl=.12*s}){
   const dir=way.clone().normalize(),out=new T.Vector3().crossVectors(dir,side).normalize();
   return band(Array.from({length:points},(_,i)=>{const d=i/(points-1);return {at:from.clone().addScaledVector(dir,long*d).addScaledVector(out,curl*Math.sin(7*d+seed)*d),bones:[[bone,1]],pin:!i,hold:hold[0]+(hold[1]-hold[0])*Math.min(1,d*3.5)}}),{wide,side,seed,twist});
  },
  // The long scarf of the heavenly dancers of Japan, the hagoromo: over both forearms and high behind the back.
  scarf({wide=.24*s,high=.35*s,deep=1.7*s,tail=5*s}={}){
   const path=[],pin=side=>{const {frame,long}=arm(side,0);return frame.o.clone().addScaledVector(frame.a,.3*long).addScaledVector(Z,-.12*s).addScaledVector(X,side==='Left'?.3*s:-.3*s)},L=pin('Left'),R=pin('Right'),A=22,B=13,top=joint('Neck').y+high;
   const end=(o,x,d)=>o.clone().add(new T.Vector3(x*(.42*d+.05*Math.sin(6*d)),-.8*d,-.45*d-.06*Math.sin(5*d)).multiplyScalar(tail));
   for(let i=B;i>0;i--)path.push({at:end(L,1,i/B),bones:[['LeftForeArm',1]],hold:1.2});
   for(let i=0;i<=A;i++){
    const u=i/A,c=Math.sin(Math.PI*u),at=L.clone().lerp(R,u);at.z-=deep*c**.7;at.y+=(top-at.y)*c**.9;
    const l=1-ramp(u,0,.3),r=ramp(u,.7,1);
    path.push({at,bones:[['Spine2',1-l-r],['LeftForeArm',l],['RightForeArm',r]].filter(([,k])=>k>0).sort((x,y)=>y[1]-x[1]),pin:i===0||i===A,hold:7});
   }
   for(let i=1;i<=B;i++)path.push({at:end(R,-1,i/B),bones:[['RightForeArm',1]],hold:1.2});
   const g=band(path,{wide,side:Y,seed:1,twist:.55});g.ribbon.lead=B+A/2;return g;
  },
  // Places where a ribbon begins: the back of the belt, any side of it, and the back of the head.
  beltAt(th){const r=around(kit.waist)[(Math.round(th/(2*Math.PI)*N)+N)%N]+.07*s;return new T.Vector3(Math.sin(th)*r,kit.waist,cz+Math.cos(th)*r)},
  waistBack:()=>kit.beltAt(Math.PI),
  headBack(e){const y=scalp-.45*s,r=headAt(y,.03*s),th=Math.PI-e*.5;return new T.Vector3(Math.sin(th)*r[Math.round(th/(2*Math.PI)*N)],y,skull.o.z+Math.cos(th)*r[Math.round(th/(2*Math.PI)*N)])},
  neckBack(e){const f=kit.throat();return f.o.clone().addScaledVector(f.a,.25*f.long).add(new T.Vector3(e*.12*s,0,-.52*s))},
  // Three plates of armour on the left shoulder.
  pauldron(){const elbow=joint('LeftForeArm'),o=joint('LeftArm'),a=elbow.clone().sub(o).normalize(),v=Z.clone().addScaledVector(a,-a.z).normalize(),u=new T.Vector3().crossVectors(a,v),own=(g,i)=>m.armOf(g,i)>.2;
   const size=Math.max(.42*s,...soften(outline([parts.top],{o,a,u,v},.35*s,own)))+.05*s,list=[];
   for(const [k,[from,to,r0,r1]] of [[-.42,.3,.02,1.06],[.1,.55,.92,1.0],[.36,.82,.86,.94]].entries())list.push(tube({o,a,u,v},Array.from({length:8},(_,j)=>{const d=j/7,r=size*(k?r0+(r1-r0)*d:Math.max(.02,r1*Math.sin(Math.PI/2*d**.62)));return [(from+(to-from)*d)*s,r+(j===7?.02*s:0)]})));
   return {...join(list),rule:'left arm'}},
  obstacles(){
   const n=22,low=kit.wide?kit.wide.p[3*(kit.wide.rows-1)*kit.wide.w+1]:m.hem,high=m.top-.1*s,rings=[],far=[...clothes,parts.hair].filter(Boolean);
   for(let j=0;j<=n;j++){
    const y=low+(high-low)*j/n;let r=y>m.hem-.5*s?soften(outline(far,torso,y,trunk),2):new Float32Array(N);
    if(kit.wide&&y<=kit.waist){const {p,rows,w}=kit.wide,f=clamp((p[1]-y)/(p[1]-p[3*(rows-1)*w+1]),0,1)*(rows-1),k=Math.min(rows-2,Math.floor(f)),own=(q,i)=>Math.hypot(p[3*(q*w+i)],p[3*(q*w+i)+2]-cz);r=r.map((x,i)=>Math.max(x,own(k,i)+(own(k+1,i)-own(k,i))*(f-k)))}
    rings.push(r);
   }
   const bar=(bone,from,to,r)=>({bone,from,to,r,a:new T.Vector3(),b:new T.Vector3()}),bars=[],head=joint('Head');
   for(const S of ['Left','Right'])bars.push(bar(S+'Arm',joint(S+'Arm'),joint(S+'ForeArm'),.34*s),bar(S+'ForeArm',joint(S+'ForeArm'),joint(S+'Hand'),.26*s),bar(S+'Leg',joint(S+'Leg'),joint(S+'Foot'),.42*s),bar(S+'UpLeg',joint(S+'UpLeg').lerp(joint(S+'Leg'),.5),joint(S+'Leg'),.5*s));
   const mid=(scalp+head.y)/2;bars.push(bar('Head',new T.Vector3(0,mid,skull.o.z),new T.Vector3(0,mid+.1*s,skull.o.z),(scalp-head.y)*.56));
   return {cz,bars,rings:{rows:rings,low,step:(high-low)/n,parts:[{bone:'Hips',y0:low,y1:kit.waist},{bone:'Spine2',y0:kit.waist,y1:high}]}};
  },
  partyFur(y1,flare,size){
   const g=kit.party(y1,flare),w=13*(N+1),ring=p=>Float32Array.from({length:N},(_,i)=>Math.hypot(p[3*(w+i)],p[3*(w+i)+2]-cz));
   return {...roll(torso,y1,ring(g.p),size),tight:roll(torso,y1,ring(g.tight),size*.8).p,rule:'skirt',y0:kit.waist,y1};
  },
  hemFur:(y,flare,y0,size=.12*s)=>{const g=kit.skirt(y0,y,flare),r=new Float32Array(N),w=(N+1)*8;for(let i=0;i<N;i++)r[i]=Math.hypot(g.p[3*(w+i)],g.p[3*(w+i)+2]-cz);return {...roll(torso,y,r,size),rule:'skirt',y0,y1:y}},
  cuff:(side,size=.13*s)=>{const {frame,end,ringAt}=sleeve(side),h=end-size*.6;return {...roll(frame,h,ringAt(h),size),rule:'near'}},
  band:(side,back=.12*s,high=.12*s)=>{const {frame,end,ringAt,short}=sleeve(side),h=end-(short?high*.7:back);return {...loop(frame,h,ringAt(h).map(r=>r+.01*s),high,.035*s),rule:'near'}},
  // Wide sleeves hang down from the forearm.
  bell(side,drop=.75*s){const {frame,long,end,ringAt}=sleeve(side),from=Math.min(-.1*long,end-.3*long),down=new T.Vector3(0,-1,0).addScaledVector(frame.a,frame.a.y).normalize();
   const cu=down.dot(frame.u),cv=down.dot(frame.v),rows=[];
   for(let j=0;j<8;j++){const d=j/7,h=T.MathUtils.lerp(from,end-.02*s,d),r=ringAt(h);rows.push([h,r.map((x,i)=>{const th=i/N*2*Math.PI,c=Math.max(0,Math.sin(th)*cu+Math.cos(th)*cv);return x+.03*s+drop*d*c**3+.08*s*d})])}
   return {...tube(frame,rows),rule:'near'}},
  // A band on the bare wrist, a little wider towards the elbow.
  wrist(side,from=.52,to=.9,extra=.03*s){const {frame,long,sign}=arm(side,0),own=(g,i)=>m.armOf(g,i)*sign>.6,rows=[],thick=.03*s;
   for(let j=0;j<6;j++){const d=j/5,r=soften(outline([parts.body],frame,T.MathUtils.lerp(from,to,d)*long,own));rows.push([T.MathUtils.lerp(from,to,d)*long,r.map(x=>x+extra+.035*s*(1-d)**2)])}
   return {...tube(frame,[[rows[0][0],rows[0][1].map(x=>x-thick)],...rows,[rows[5][0],rows[5][1].map(x=>x-thick)]]),rule:'skin'}},
  // Fur along the upper edge of a dress without straps.
  rim:(size=.13*s)=>kit.collar(size,cz,q=>q[1]>kit.waist+.3*s),
  // A band over the crown from ear to ear, leaning back at the ears, and a bow on top of it.
  crown(high=.12*s,thick=.045*s){const f=kit.over(),r=soften(outline(crown,f,0),2).map(x=>x+.012*s),g=loop(f,0,r,high,thick),index=[];
   for(let t=0;t<g.index.length;t+=6){const th=(t/6%N+.5)/N*2*Math.PI;if(Math.cos(th)>-.12)index.push(...g.index.slice(t,t+6))}
   return {...g,index,rule:'head'}},
  over(){const a=new T.Vector3(0,-.16,1).normalize();return {o:new T.Vector3(0,eye,skull.o.z+.12*s),a,u:X,v:new T.Vector3().crossVectors(a,X).normalize()}},
  bow(size=.42*s){const f=kit.over(),r=soften(outline(crown,f,0),2)[0]+.09*s;return kit.loops(f.o.clone().addScaledVector(f.v,r).addScaledVector(f.a,.05*s),f,size,'head')},
  // Two loops and a knot. The loops spread along X, and `f.a` points to the viewer.
  loops(o,f,size,rule,lift=.16){const list=[ball(o.clone().addScaledVector(f.a,.12*size),.226*size)];
   for(const side of [-1,1]){
    const a=new T.Vector3(side,lift,0).normalize(),u=f.a,v=new T.Vector3().crossVectors(a,u).multiplyScalar(-side).normalize();
    list.push(tube({o,a,u,v},Array.from({length:9},(_,j)=>{const d=j/8,wide=size*(.13+.44*Math.min(1,d*1.25)**.8),deep=size*(.1+.2*Math.sin(Math.PI*Math.min(1,d*.95)));
     return [size*d*1.02,Float32Array.from({length:N},(_,i)=>{const th=i/N*2*Math.PI,q=1/Math.hypot(Math.sin(th)/deep,Math.cos(th)/wide);return (q*(1-.1*(1-d)*Math.cos(6*th))+1e-4)*(j===8?.12:1)})]})));
   }
   return {...join(list),rule}},
  // A stiff collar on the bare neck, and a bow tie in front of it.
  throat(){const a=joint('Neck'),b=joint('Head').sub(a),long=b.length(),dir=b.divideScalar(long),v=Z.clone().addScaledVector(dir,-dir.z).normalize();return {o:a,a:dir,u:X,v,long}},
  choker(high,thick=.03*s){const f=kit.throat(),h=.42*f.long,ring=y=>soften(outline([parts.body,parts.head],f,y,trunk),2),r=[-.5,0,.5].map(k=>ring(h+k*high)),own=r[1].map((x,i)=>Math.max(x,r[0][i]*.94,r[2][i])+.02*s);
   return {...tube(f,[[h-high/2,own],[h-high/2,own.map(x=>x+thick*1.5)],[h+high/2,own.map(x=>x+thick)],[h+high/2,own]]),rule:'throat'}},
  tie(size=.27*s){const f=kit.throat(),h=.36*f.long,r=soften(outline([parts.body,parts.head],f,h,trunk),2)[0]+.1*s;return kit.loops(f.o.clone().addScaledVector(f.a,h).addScaledVector(f.v,r),{a:f.v},size,'throat',0)},
  // Tall ears on the band, open to the front and bent back a little.
  bunny(long=1.5*s){const f=kit.over(),r=outline(crown,f,0),list=[];
   for(const side of [-1,1]){
    const th=side*.42,o=f.o.clone().addScaledVector(f.v,r[(Math.round(th/(2*Math.PI)*N)+N)%N]*Math.cos(th)-.03*s).addScaledVector(X,Math.sin(th)*r[0]),a=new T.Vector3(side*.2,1,-.06).normalize(),v=Z.clone().addScaledVector(a,-a.z).normalize(),u=new T.Vector3().crossVectors(a,v);
    const g=tube({o,a,u,v},Array.from({length:14},(_,j)=>{const d=j/13,w=s*(.07+.2*Math.sin(Math.PI*d**.8)**.8)*(j===13?.1:1);return [d*long,Float32Array.from({length:N},(_,i)=>{const q=i/N*2*Math.PI,c=Math.cos(q);return w*(.22+.78*Math.abs(Math.sin(q))**1.6)*(c>0?.8:1)+1e-4})]}));
    for(let i=0;i<g.p.length;i+=3){const d=clamp((g.p[i+1]-o.y)/long,0,1);g.p[i+2]-=.16*long*d*d;g.p[i]+=side*.07*long*d*d}
    list.push(g);
   }
   return {...join(list),rule:'head'}},
  // Around the neck opening of the sweater itself.
  collar(size=.16*s,middle=joint('Neck').z,keep=q=>Math.abs(q[0])<.8*s&&q[1]>joint('Neck').y-.9*s){
   const o=new T.Vector3(0,0,middle),r=new Float32Array(N),y=new Float32Array(N),seen=new Float32Array(N);
   for(const [px,py,pz] of opening(parts.top.geometry,keep)){
    const k=Math.round(Math.atan2(px,pz-o.z)/(2*Math.PI)*N+N)%N;r[k]+=Math.hypot(px,pz-o.z);y[k]+=py;seen[k]++;
   }
   for(let k=0;k<N;k++)if(seen[k]){r[k]/=seen[k];y[k]/=seen[k]}
   const fill=a=>{const out=a.slice();for(let k=0;k<N;k++)if(!seen[k]){let l=1,q=1;while(!seen[(k-l+N)%N]&&l<N)l++;while(!seen[(k+q)%N]&&q<N)q++;out[k]=(a[(k-l+N)%N]*q+a[(k+q)%N]*l)/(l+q)}return out};
   const R=fill(r),H=fill(y),rows=[];
   for(let k=0;k<8;k++){const f=2*Math.PI*k/7;rows.push([-size*.8*Math.cos(f)+size*.25,R.map(x=>x+size*.45-size*.8*Math.sin(f))])}
   const g=tube({o,a:Y,u:X,v:Z},rows,{jitter:.05});
   for(let q=0;q<rows.length;q++)for(let k=0;k<=N;k++)g.p[3*(q*(N+1)+k)+1]+=(H[(k+N-1)%N]+2*H[k%N]+H[(k+1)%N])/4;
   return {...g,rule:'near'};
  },
  // A cape hangs from the shoulders behind the back and behind long hair.
  cape(drop,wide=1){
   const C=15,R=16,p=[],uv=[],index=[],g=parts.top.geometry.attributes,high=x=>{let y=-9,z=0;for(let i=0;i<g.position.count;i++)if(Math.abs(g.position.getX(i)-x)<.16*s&&g.position.getY(i)>y){y=g.position.getY(i);z=g.position.getZ(i)}return [y,z]};
   const all=[...clothes,parts.hair].filter(Boolean),behind=y=>{let z=9;for(const o of all){const q=o.geometry.attributes;for(let i=0;i<q.position.count;i++)if(Math.abs(q.position.getY(i)-y)<.12*s&&Math.abs(q.position.getX(i))<.9*s&&trunk(q,i))z=Math.min(z,q.position.getZ(i))}return z};
   const y0=m.top,start=y0-.3*s;let z=0;const depths=Array.from({length:R},(_,j)=>{if(!j)return 0;const y=T.MathUtils.lerp(start,start-drop,(j-1)/(R-2)),b=behind(y);z=j===1?b:Math.min(z,b===9?z:b);return z-.07*s});
   for(let j=0;j<R;j++)for(let i=0;i<C;i++){
    const e=i/(C-1)*2-1,d=j?(j-1)/(R-2):0,x=e*s*(.86+.32*d)*wide;
    if(!j){const [y,zz]=high(x*.9);p.push(x*.9,y+.02*s,zz+.05*s)}
    else p.push(x,start-drop*d-.12*s*e*e*(1-d),depths[j]+.22*s*e*e*(1-d)-.1*s*d+.05*s*d*Math.cos(e*13));
    uv.push(i/(C-1),1-j/(R-1));
   }
   for(let j=0;j<R-1;j++)for(let i=0;i<C-1;i++){const a=j*C+i;index.push(a,a+1,a+C,a+1,a+C+1,a+C)}
   return {p,uv,index,rule:'chest',hinge:{bone:'Spine2',y:start,z:depths[1],drop}};
  },
  tail(long=2.1*s){const y=m.hem+.35*s,r=around(y)[N/2],o=new T.Vector3(0,y,cz-r*.92),dir=new T.Vector3(0,-.86,-.5).normalize(),u=X,v=new T.Vector3().crossVectors(dir,u);
   const rows=Array.from({length:12},(_,j)=>{const d=j/11;return [d*long,s*(.09+.24*Math.sin(Math.PI*Math.min(1,d*1.02))**.8*(1-.25*d))*(j===11?.05:1)]});
   return {...tube({o,a:dir,u,v},rows,{jitter:.08}),rule:'hips',hinge:{bone:'Hips',y,z:o.z,drop:long*.86,wag:.22}}},
  wings(span=2.7*s){const list=[],zb=kit.back(1.15)-.12*s,y=at(1.05);
   for(const side of [-1,1])for(let row=0;row<2;row++)for(let k=0;k<9-row;k++){
    const f=k/(8-row),ang=T.MathUtils.lerp(1.12,-1.05,f),len=span*(row?.5:.95)*(1-.42*f),w=.27*s*(row?.9:1.1),n=6,p=[],uv=[],index=[];
    const bx=side*(.16+.5*(1-f))*s,by=y+(.7-.95*f)*s,dx=Math.cos(ang)*side,dy=Math.sin(ang);
    for(let i=0;i<=n;i++){const d=i/n,h=w*Math.sin(Math.PI*Math.min(1,.18+d*.82))**.7;for(const e of [-1,0,1])p.push(bx+dx*len*d-dy*h*e,by+dy*len*d+dx*h*e,zb-.025*s*k-.3*s*d*d-(row?.1*s:0)-(e?0:.04*s)),uv.push(e*.5+.5,d)}
    for(let i=0;i<n;i++)for(let e=0;e<2;e++){const a=i*3+e;index.push(a,a+1,a+3,a+1,a+4,a+3)}
    list.push({p,uv,index});
   }
   return {...join(list),rule:'chest'}},
  back:y=>{const r=outline(clothes,torso,at(y),trunk);return cz-r[N/2]},
  pack(){const z=kit.back(1.1),y=at(1.25),w=.55*s,h=.68*s,d=.42*s,rows=[[-h,.001],[-h,.93],[-h*.93,1],[h*.93,1],[h,.93],[h,.001]];
   const box=Array.from({length:N},(_,i)=>{const th=i/N*2*Math.PI,x=Math.sin(th),v=Math.cos(th),q=(Math.abs(x)**5+Math.abs(v)**5)**(-1/5);return Math.hypot(x*q*w,v*q*d/2)});
   return {...tube({o:new T.Vector3(0,y,z-d/2+.02*s),a:Y,u:X,v:Z},rows.map(([a,k])=>[a,Float32Array.from(box,r=>r*k)])),rule:'chest'}},
  // Hats. `low` is the height of the edge over the eyes.
  brow:eye+.27*s,
  dome(low,rise,{shrink=.0,extra=.075*s,point=0}={}){
   const base=headAt(low,extra),top=Math.max(scalp+.05*s,low+rise),rows=[[low,base]];
   for(let j=1;j<=9;j++){const d=j/9,y=low+(top-low)*(point?d:Math.sin(d*Math.PI/2)),own=ringOf(Math.min(y,scalp-.02*s)).map(x=>x+extra),k=point?(1-d)**point:Math.max(0,1-d**2.6)**.5;
    rows.push([y,j===9?1e-4:base.map((r,i)=>y<scalp-.02*s?Math.max(r*k*(1-shrink*d),own[i]):r*k)])}
   return {...tube(skull,rows),rule:'head',top}},
  headband:(y,high,thick=.05*s,extra=.03*s)=>({...loop(skull,y,headAt(y,extra),high,thick),rule:'head'}),
  headFur:(y,size=.13*s)=>({...roll(skull,y,headAt(y,.0),size),rule:'head'}),
  brim(y,wide,curl){const r=headAt(y,.03*s),rows=[];for(let j=0;j<5;j++){const d=j/4;rows.push([y,r.map((x,i)=>x+wide*d)])}
   const g=tube(skull,rows);for(let j=0;j<5;j++)for(let i=0;i<=N;i++)g.p[3*(j*(N+1)+i)+1]+=curl(i/N*2*Math.PI,j/4);return {...g,rule:'head'}},
  // Three corners, with the sides between them folded up against the crown.
  tricorn(y,wide){const r=headAt(y,.03*s),rows=[],fold=i=>(.5-.5*Math.cos(3*i/N*2*Math.PI))**.8;for(let j=0;j<7;j++){const d=j/6;rows.push([y,r.map((x,i)=>x+wide*d*(1-.72*fold(i)))])}
   const g=tube(skull,rows);for(let j=0;j<7;j++)for(let i=0;i<=N;i++){const d=j/6;g.p[3*(j*(N+1)+i)+1]+=s*(.2*d*d+.72*d*fold(i))}return {...g,rule:'head'}},
  puff(y,high){const r=headAt(y,.03*s),rows=[];for(let j=0;j<=10;j++){const d=j/10,b=1+.42*Math.sin(Math.PI*Math.min(1,d*1.05))**.8;rows.push([y+high*d,j===10?1e-4:r.map((x,i)=>x*b*(d>.75?Math.sqrt(Math.max(.02,1-((d-.75)/.25)**2)):1)*(1+.045*Math.sin(i/N*2*Math.PI*8)*d))])}
   return {...tube(skull,rows),rule:'head'}},
  // Bend the upper part of a pointed cap over to one side.
  droop(g,from,amount){for(let i=0;i<g.p.length;i+=3){const d=Math.max(0,(g.p[i+1]-from)/(g.top-from));g.p[i]+=amount*d*d;g.p[i+1]-=amount*.62*d**3;g.p[i+2]-=amount*.25*d*d}return g},
  ball:(x,y,z,r,jitter=0,rule='head')=>({...ball(new T.Vector3(x,y,z),r,jitter),rule}),
  ears(){const list=[];for(const side of [-1,1]){const y=scalp-.16*s,o=new T.Vector3(side*.38*s,y,skull.o.z+.02*s),a=new T.Vector3(side*.28,1,.05).normalize(),u=new T.Vector3(1,0,0).addScaledVector(a,-a.x).normalize(),v=new T.Vector3().crossVectors(u,a);
    list.push(tube({o,a,u,v},Array.from({length:6},(_,j)=>{const d=j/5;return [.55*s*d,Float32Array.from({length:N},(_,i)=>{const th=i/N*2*Math.PI;return s*(.24*Math.abs(Math.sin(th))+.09)*(1-d)**.75*(Math.cos(th)>0?.75:1)+1e-4})]})))}
   return {...join(list),rule:'head'}},
  halo(){const r=.62*s,t=.05*s,p={o:new T.Vector3(0,scalp+.38*s,skull.o.z),a:Y,u:X,v:Z};return {...tube(p,Array.from({length:9},(_,k)=>{const f=2*Math.PI*k/8;return [t*Math.sin(f),r+t*Math.cos(f)]})),rule:'head'}},
  plume(low,rise){const list=[],high=Math.max(scalp+.05*s,low+rise)-low,back=headAt(low,.04*s)[N/2];for(let k=0;k<9;k++){const f=T.MathUtils.lerp(.5,-1.25,k/8);list.push(ball(new T.Vector3(0,low+(high+.1*s)*Math.cos(f),skull.o.z+(back+.06*s)*Math.sin(f)),.16*s*(1-.3*Math.abs(k/8-.4)),.25))}return {...join(list),rule:'head'}}
 };
 return kit;
}

// Which joints carry a point, from the rule of its part.
function weigh(part,kit,parts){
 const n=part.p.length/3,bone=new Uint16Array(4*n),weight=new Float32Array(4*n),{index}=kit;
 if(part.ribbon){part.ribbon.path.forEach(({bones},i)=>{for(let c=0;c<3;c++)bones.slice(0,4).forEach(([name,share],k)=>{bone[4*(3*i+c)+k]=index.get(name);weight[4*(3*i+c)+k]=share})});return [bone,weight]}
 const rigid={head:'Head',chest:'Spine2',hips:'Hips',throat:'Neck','left arm':'LeftArm'}[part.rule];
 const source=(part.rule==='skin'?parts.body:parts.top).geometry.attributes,low=part.rule==='skin'?null:parts.bottom?.geometry.attributes;
 for(let i=0;i<n;i++){
  const x=part.p[3*i],y=part.p[3*i+1],z=part.p[3*i+2];
  if(rigid){bone[4*i]=index.get(rigid);weight[4*i]=1;continue}
  let best=Infinity,from,at=0;
  for(const g of part.rule==='skirt'?[source]:[source,low])if(g)for(let k=0;k<g.position.count;k++){const d=(g.position.getX(k)-x)**2+(g.position.getY(k)-y)**2+(g.position.getZ(k)-z)**2;if(d<best){best=d;from=g;at=k}}
  const own=new Map(),put=(b,w)=>{if(w>0)own.set(b,(own.get(b)||0)+w)};
  if(part.rule==='skirt'){
   // From the belt down the hips take over, and then each thigh takes its side.
   const d=clamp((part.y0-y)/(part.y0-Math.min(part.y1,kit.hips.y-.9*kit.s)),0,1),front=ramp(z,kit.hips.z-.2*kit.s,kit.hips.z+.35*kit.s),thigh=(.72+.26*front)*ramp(d,.22-.12*front,.95-.4*front),wide=.55*(part.wide||1)*kit.s,left=ramp(x,-wide,wide),knee=kit.joint('LeftLeg').y,shin=.8*ramp(knee-y,-.12*kit.s,.7*kit.s);
   // A longer top moves with the top as far as that goes.
   const waist=part.close?1-ramp(kit.hem-y,-.15*kit.s,.35*kit.s):1-ramp(d,0,.3);
   for(let k=0;k<4;k++)put(from.skinIndex.getComponent(at,k),from.skinWeight.getComponent(at,k)*waist);
   put(index.get('Hips'),(1-waist)*(1-thigh));
   for(const [name,w] of [['Left',left],['Right',1-left]]){put(index.get(name+'UpLeg'),(1-waist)*thigh*w*(1-shin));put(index.get(name+'Leg'),(1-waist)*thigh*w*shin)}
  }else for(let k=0;k<4;k++)put(from.skinIndex.getComponent(at,k),from.skinWeight.getComponent(at,k));
  const list=[...own].sort((a,b)=>b[1]-a[1]).slice(0,4),sum=list.reduce((t,[,w])=>t+w,0);
  list.forEach(([b,w],k)=>{bone[4*i+k]=b;weight[4*i+k]=w/sum});
 }
 return [bone,weight];
}

const canvasOf=(w,h)=>{const c=document.createElement('canvas');c.width=w;c.height=h;return c};
// A pattern in two colours as a function of the place on the cloth, counted in cells.
function dye({pattern,main,second}){
 const [a,b]=[main,second].map(c=>{const n=new T.Color(c).getHex();return [n>>16,n>>8&255,n&255]}),at=weave[pattern];
 return (u,v)=>{const f=at(u,v);return [0,1,2].map(k=>a[k]+(b[k]-a[k])*f)};
}
const CELL=.42; // Size of one cell in shoulder widths.
const AROUND={arm:4,leg:6}; // Whole numbers, so that a pattern closes behind the limb.
// Around the trunk a pattern runs from the middle to both sides, in front and behind. It meets at the side seams.
const across=(x,wide)=>wide*Math.asin(clamp(x/wide,-1,1));
// Paint a garment. Every pixel of its picture looks up its place on the body, so a drawing made for the
// front or the back of a person keeps its form, whatever the picture layout of the garment is.
function paint(mesh,kit,design,size){
 const g=mesh.geometry,{position,uv,normal}=g.attributes,ix=g.index.array,legs=!!design.legs||design.leg,PX=size>1024?300:150;
 const out=canvasOf(size,size),ctx=out.getContext('2d'),image=ctx.createImageData(size,size),data=image.data;
 const free=design.pattern&&dye(design),sheets=legs||free?[]:[design.front,design.back||design.front].map(draw=>{
  const c=canvasOf(3*PX,Math.ceil(kit.length*PX)+4),x=c.getContext('2d',{willReadFrequently:true});
  x.fillStyle=design.base;x.fillRect(0,0,c.width,c.height);x.scale(PX,PX);x.translate(1.5,0);x.lineCap=x.lineJoin='round';draw(x,kit.length);
  return x.getImageData(0,0,c.width,c.height);
 });
 const tone=c=>{const n=new T.Color(c).getHex();return [n>>16,n>>8&255,n&255]};
 const bands=free?[]:(legs?design.legs:design.sleeve).map(([t,c])=>[t,tone(c)]),pick=t=>{let c=bands[0][1];for(const [from,k] of bands)if(t>=from)c=k;return c};
 const low=kit.joint('LeftFoot').y,hip=kit.joint('LeftUpLeg').x,arm=['Left','Right'].map(n=>{const a=kit.joint(n+'Arm'),b=kit.joint(n+'Hand').sub(a);const long=b.length();return [a,b.divideScalar(long*long),long]}),limbs=free&&!legs?['Left','Right'].map(n=>{const e=kit.joint(n+'ForeArm');return [[kit.joint(n+'Arm'),e],[e,kit.joint(n+'Hand')]].map(([a,b])=>{const d=b.clone().sub(a),long=d.length();d.divideScalar(long);const v=new T.Vector3(0,0,1).addScaledVector(d,-d.z).normalize();return {a,d,long,v,u:new T.Vector3().crossVectors(d,v)}})}):null,wide=free&&!legs?kit.widths():null,P=new T.Vector3();
 const vert=Array.from({length:position.count},(_,i)=>{
  const x=position.getX(i),y=position.getY(i),z=position.getZ(i),side=legs?0:kit.armOf(g.attributes,i);
  const [a,b]=arm[side<0?1:0];
  return [x,y,normal.getZ(i),legs?(kit.hips.y-y)/(kit.hips.y-low):P.set(x,y,z).sub(a).dot(b),Math.abs(side),z];
 });
 for(let t=0;t<ix.length;t+=3){
  const [a,b,c]=[ix[t],ix[t+1],ix[t+2]],ax=uv.getX(a)*size,ay=uv.getY(a)*size,bx=uv.getX(b)*size,by=uv.getY(b)*size,cx=uv.getX(c)*size,cy=uv.getY(c)*size;
  const area=(bx-ax)*(cy-ay)-(cx-ax)*(by-ay);if(Math.abs(area)<1e-6)continue;
  // A little over the edge, or the seams show a line of another colour.
  const lap=2.5*Math.max(Math.hypot(bx-ax,by-ay),Math.hypot(cx-bx,cy-by),Math.hypot(ax-cx,ay-cy))/Math.abs(area);
  // One side for the whole triangle: near the seam the normals are not decided.
  const back=vert[a][2]+vert[b][2]+vert[c][2]<0?1:0;
  for(let y=Math.max(0,Math.floor(Math.min(ay,by,cy))-2);y<=Math.min(size-1,Math.max(ay,by,cy)+2);y++)for(let x=Math.max(0,Math.floor(Math.min(ax,bx,cx))-2);x<=Math.min(size-1,Math.max(ax,bx,cx)+2);x++){
   const w1=((x+.5-ax)*(cy-ay)-(cx-ax)*(y+.5-ay))/area,w2=((bx-ax)*(y+.5-ay)-(x+.5-ax)*(by-ay))/area,w0=1-w1-w2;
   if(w0<-lap||w1<-lap||w2<-lap)continue;
   const at=4*(y*size+x),inside=w0>=0&&w1>=0&&w2>=0;
   if(data[at+3]===255&&!inside)continue;
   const v=k=>w0*vert[a][k]+w1*vert[b][k]+w2*vert[c][k];
   let color;
   if(free){
    const X=v(0),Y=v(1),Z=v(5),cell=CELL*kit.s;let u,down,end;
    if(legs){u=Math.atan2(X-Math.sign(X)*hip,Z-kit.hips.z)/(2*Math.PI)*AROUND.leg;down=(kit.hips.y-Y)/cell;end=(v(3)-design.end)*(kit.hips.y-low)}
    else if(v(4)>.5){// Along the upper arm, and after the elbow along the forearm.
     const [up,fore]=limbs[X<0?1:0];let q=up,on=P.set(X,Y,Z).sub(up.a).dot(up.d),far=0;
     if(on>up.long){q=fore;far=up.long;on=Math.max(0,P.set(X,Y,Z).sub(fore.a).dot(fore.d))}
     u=Math.atan2(P.dot(q.u),P.dot(q.v))/(2*Math.PI)*AROUND.arm;down=(far+on)/cell;end=(v(3)-design.sleeve)*arm[0][2]}
    else{u=across(X,wide(Y))/cell;down=(kit.waist-Y)/cell;end=design.hem-Y}
    color=free(u,down);
    // A seam along the cut.
    if(end>-.011*kit.s/.16&&end<9)color=color.map(c=>c*(end>-.0085*kit.s/.16?.9:.66));
   }else if(legs||v(4)>.5)color=pick(v(3));
   else{const s=sheets[back],px=clamp(Math.round((v(0)/kit.s*(back?-1:1)+1.5)*PX),0,s.width-1),py=clamp(Math.round((kit.top-v(1))/kit.s*PX),0,s.height-1),k=4*(py*s.width+px);color=[s.data[k],s.data[k+1],s.data[k+2]]}
   // A fine weave, so that large plain areas do not look like plastic.
   const weave=.965+.05*noise(at)+.012*((x+y)%4<2?1:-1);
   for(let k=0;k<3;k++)data[at+k]=color[k]*weave;
   data[at+3]=inside?255:254;
  }
 }
 for(let i=3;i<data.length;i+=4)data[i]=255;
 ctx.putImageData(image,0,0);
 const map=new T.CanvasTexture(out);map.colorSpace=T.SRGBColorSpace;map.flipY=false;map.anisotropy=4;
 return map;
}
function sheet(draw,w=512,h=256){
 const c=canvasOf(w,h),x=c.getContext('2d');draw(x,w,h);
 const map=new T.CanvasTexture(c);map.colorSpace=T.SRGBColorSpace;map.anisotropy=4;return map;
}
const LOOK={cloth:{roughness:.84},fur:{roughness:1},leather:{roughness:.55},metal:{roughness:.32,metalness:.75},glow:{roughness:.5,emissiveIntensity:.8}};

/** Dress an actor. `parts` are its meshes: top, bottom, shoes, head, hair and body. The clothes must have
 * their own materials. Gives the new meshes, `refit()` for a changed body, and `flow()` for each frame. */
export function tailor(actor,design,parts,{small=false,draft=false}={}){
 let kit=kitOf(actor,parts);
 const whole=[parts.top,parts.bottom].map(o=>o?.geometry.index);
 const {skeleton,bindMatrix}=parts.top,textures=[],meshes=[],size=draft?512:small?1024:2048;
 for(const [mesh,plan] of [[parts.top,design.top],[parts.bottom,design.legs&&(design.legs.pattern?design.legs:{legs:design.legs})]])if(mesh&&plan){
  const map=paint(mesh,kit,plan,plan.front||plan.pattern&&!plan.leg?size:Math.min(size,1024));textures.push(map);
  Object.assign(mesh.material,{map});mesh.material.color.set(0xffffff);if(plan.metal)Object.assign(mesh.material,{metalness:plan.metal,roughness:.5});mesh.material.needsUpdate=true;
 }
 if(parts.shoes&&design.shoes){parts.shoes.material.color.set(design.shoes);parts.shoes.material.map=null;parts.shoes.material.needsUpdate=true}
 const extras=design.extras.map(({make,color,kind='cloth',draw,cloth,size:wide,name,sheer})=>{
  const part=make(kit),geo=new T.BufferGeometry(),[bone,weight]=weigh(part,kit,parts);
  geo.setIndex(part.index);geo.setAttribute('position',new T.Float32BufferAttribute(part.p,3));geo.setAttribute('uv',new T.Float32BufferAttribute(part.uv,2));
  geo.setAttribute('skinIndex',new T.BufferAttribute(bone,4));geo.setAttribute('skinWeight',new T.BufferAttribute(weight,4));
  geo.setAttribute('normal',new T.BufferAttribute(new Float32Array(part.p.length),3));
  const material=studioMaterial(new T.MeshStandardMaterial({side:T.DoubleSide,color:draw||cloth?'#ffffff':color,...LOOK[kind]}));
  if(sheer)Object.assign(material,{transparent:true,opacity:sheer,depthWrite:false});
  if(kind==='glow')material.emissive.set(color);
  if(cloth){
   const plan=cloth(),free=dye(plan),cell=CELL*kit.s,long=plan.long/cell,half=part.p.length/6,mid=Math.floor(half/(N+1))*(N+1);
   let r=0;for(let i=0;i<N;i++)r+=Math.hypot(part.p[3*(mid+i)],part.p[3*(mid+i)+2]-kit.hips.z)/N;
   const cells=2*Math.round(Math.PI*r/cell),u=x=>plan.wide?across(plan.wide*Math.sin(2*Math.PI*x),plan.wide)/cell:x*cells;
   material.color.set('#ffffff');
   material.map=sheet((x,w,h)=>{
    const image=x.createImageData(w,h),out=image.data;
    for(let j=0,at=0;j<h;j++)for(let i=0;i<w;i++,at+=4){
     // The same fine weave and the same seam as on the garments.
     const c=free(u(i/w),plan.from/cell+(j+.5)/h*long),end=(1-j/h)*plan.long,k=(.965+.05*noise(at)+.012*((i+j)%4<2?1:-1))*(end<.0085*kit.s/.16?.9:end<.011*kit.s/.16?.66:1);
     out[at]=c[0]*k;out[at+1]=c[1]*k;out[at+2]=c[2]*k;out[at+3]=255;
    }
    x.putImageData(image,0,0);
   },...wide.map(n=>draft?n/2:n));
   material.map.wrapS=T.RepeatWrapping;textures.push(material.map);
  }
  if(draw){material.map=sheet(draw);textures.push(material.map)}
  const mesh=new T.SkinnedMesh(geo,material);mesh.name='mesh_costume-'+name;mesh.frustumCulled=false;mesh.bind(skeleton,bindMatrix);
  const row={mesh,make,part,rest:Float32Array.from(part.p),swing:part.hinge&&{x:0,z:0,vx:0,vz:0}};
  shade(row);meshes.push(mesh);return row;
 });
 // What a skirt covers is not drawn: legs would come through it in a stride.
 const cover=extras.find(e=>e.part.rule==='skirt'&&!e.part.tight&&e.part.index.length>N*18*3)?.part;
 if(cover)for(const [mesh,from,to] of [[parts.top,-9,cover.y0-.1*kit.s],[design.cut?null:parts.bottom,cover.y1<kit.joint('LeftLeg').y-.5*kit.s?cover.y1-.15*kit.s:cover.y1+.2*kit.s,9]])if(mesh){
  const g=mesh.geometry,p=g.attributes.position,ix=g.index.array,keep=[];
  for(let t=0;t<ix.length;t+=3){const hidden=[0,1,2].every(k=>{const y=p.getY(ix[t+k]);return y>from&&y<to&&Math.abs(kit.armOf(g.attributes,ix[t+k]))<.35});if(!hidden)keep.push(ix[t],ix[t+1],ix[t+2])}
  g.setIndex(new T.BufferAttribute(new ix.constructor(keep),1));
 }
 // All ribbons share one body to go around.
 let body;
 const free=()=>{body=null;for(const row of extras)row.fly=null};
 const blow=(dt)=>{
  const rows=extras.filter(r=>r.part.ribbon);if(!rows.length)return;
  if(!body){body=bodyOf({index:kit.index,skeleton},kit.obstacles());for(const row of rows){for(const q of row.part.ribbon.path)for(const [n] of q.bones)body.names.add(n);row.fly=flying(row.part.ribbon,{index:kit.index,skeleton},body)}}
  const hips=skeleton.bones[kit.index.get('Hips')],size=hips.getWorldScale(place).x;body.read(size);
  // The quicker the arms, the hips and the chest, the more air.
  let speed=0;if(dt>0&&wind.last)for(const [n,at] of wind.last){place.setFromMatrixPosition(skeleton.bones[kit.index.get(n)].matrixWorld).divideScalar(size);speed=Math.max(speed,Math.min(3,place.distanceTo(at)/dt)*(n.endsWith('ForeArm')?.4:1))}
  wind.last=['Hips','Spine2','LeftForeArm','RightForeArm'].map(n=>[n,new T.Vector3().setFromMatrixPosition(skeleton.bones[kit.index.get(n)].matrixWorld).divideScalar(size)]);
  wind.air=dt>0?wind.air+(clamp(speed*1.7,0,1.5)-wind.air)*Math.min(1,dt*2.5):0;
  hips.getWorldQuaternion(world).multiply(bindTurn('Hips'));g.set(0,0,-1).applyQuaternion(world);g.y=0;g.normalize();
  for(const row of rows){row.fly.move(dt,wind.air,g,row.mesh.geometry.attributes.position.array);row.mesh.geometry.attributes.position.needsUpdate=true;row.moved=true;shade(row)}
 };
 const wind={air:0,last:null};
 function shade({mesh}){shadeSmooth(mesh.geometry);closeSeam(mesh.geometry);bounds(mesh.geometry)}
 const turn=new T.Quaternion(),world=new T.Quaternion(),g=new T.Vector3(),place=new T.Vector3(),still=new Map();let fresh=true;
 // The turn of a joint against its bind pose, without the place and the size of the figure.
 const bindTurn=name=>{if(!still.has(name))still.set(name,new T.Quaternion().setFromRotationMatrix(new T.Matrix4().extractRotation(skeleton.boneInverses[kit.index.get(name)])));return still.get(name)};
 // Cloth falls on a raised thigh. Without this the front of a wide skirt would stand up like a bell.
 const raised=side=>{
  const [hips,thigh]=['Hips',side+'UpLeg'].map(n=>{const b=skeleton.bones[kit.index.get(n)];b.updateWorldMatrix(true,false);return b.getWorldQuaternion(new T.Quaternion()).multiply(bindTurn(n))});
  g.set(0,-1,0).applyQuaternion(hips.invert().multiply(thigh));
  return ramp(Math.atan2(g.z,-g.y),.12,.95);
 };
 function settle(row){
  const l=raised('Left'),r=raised('Right');
  if(Math.abs(l-(row.l??0))+Math.abs(r-(row.r??0))<.002)return;
  row.l=l;row.r=r;
  const p=row.mesh.geometry.attributes.position,a=p.array,b=row.rest,c=row.part.tight,w=.35*kit.s,most=Math.max(l,r);
  for(let i=0;i<a.length;i+=3){
   const side=ramp(b[i],-w,w),front=ramp(b[i+2]-kit.hips.z,-.5*kit.s,.2*kit.s),t=Math.max(r+(l-r)*side,.75*most)*front;
   for(let k=i;k<i+3;k++)a[k]=b[k]+t*(c[k]-b[k]);
   // In a lap the cloth lies across both legs, and its edge hangs down between them like a curtain.
   // Down is behind, as long as the leg is straight.
   const both=Math.min(l,r)*front*(1-ramp(Math.abs(b[i]),.3*kit.s,.75*kit.s)),long=row.part.y0-row.part.y1,d=(row.part.y0-b[i+1])/long;
   a[i+2]-=both*(1.25*kit.s*ramp(d,.62,1)+.12*kit.s*ramp(d,.3,.6));
  }
  p.needsUpdate=true;shade(row);
 }
 return {meshes,textures,kit:()=>kit,
  /** For a file: the ribbons and the way each one takes. */
  ribbons:()=>extras.filter(r=>r.part.ribbon).map(row=>({mesh:row.mesh,ribbon:row.part.ribbon,name:row.mesh.name.slice(13),fly:()=>row.fly})),
  refit(){
   // Measure the complete clothes, also what is not drawn.
   const drawn=[parts.top,parts.bottom].map((o,i)=>{const now=o?.geometry.index;o?.geometry.setIndex(whole[i]);return now});
   kit=kitOf(actor,parts);still.clear();fresh=true;free();
   for(const row of extras){row.l=row.r=0;row.part=row.make(kit);row.rest.set(row.part.p);row.mesh.geometry.attributes.position.array.set(row.rest);row.mesh.geometry.attributes.position.needsUpdate=true;shade(row)}
   [parts.top,parts.bottom].forEach((o,i)=>o?.geometry.setIndex(drawn[i]));
  },
  /** Capes and tails hang down and swing. `dt` 0 puts them where they come to rest. */
  flow(dt){
   for(const row of extras)if(row.part.tight)settle(row);
   blow(dt);
   for(const row of extras)if(row.swing){
    const {hinge}=row.part,w=row.swing,bone=skeleton.bones[kit.index.get(hinge.bone)];
    bone.updateWorldMatrix(true,false);bone.getWorldQuaternion(world);
    const size=bone.getWorldScale(place).x;place.setFromMatrixPosition(bone.matrixWorld).divideScalar(size);
    turn.copy(world).multiply(bindTurn(hinge.bone)).invert();
    // The model itself may be turned: only the direction of the ground counts.
    g.set(0,-1,0);let speed=0;
    if(dt>0&&w.last){const move=place.clone().sub(w.last).divideScalar(dt).clampLength(0,3);speed=move.length();g.addScaledVector(move,-.42)}
    w.air=dt>0?(w.air||0)+(speed-(w.air||0))*Math.min(1,dt*4):0;
    w.last=(w.last||new T.Vector3()).copy(place);
    g.applyQuaternion(turn);
    // Never forward through the back.
    // The air under a moving cape lifts and flutters it.
    const lift=Math.min(.5,.75*w.air)*(.8+.2*Math.sin((w.time||0)*9)),down=Math.max(.15,-g.y),tx=clamp(Math.max(0,Math.atan2(-g.z,down))+lift,0,1.25),tz=clamp(Math.atan2(g.x,down),-.6,.6);
    if(!(dt>0)||dt>.2){w.x=tx;w.z=tz;w.vx=w.vz=0;w.time=0}
    else{
     w.time=(w.time||0)+dt;const wag=hinge.wag?hinge.wag*Math.sin(w.time*5):0,n=Math.ceil(dt*90),h=dt/n;
     for(let i=0;i<n;i++){w.vx+=((tx-w.x)*46-w.vx*7)*h;w.vz+=((tz+wag-w.z)*46-w.vz*7)*h;w.x+=w.vx*h;w.z+=w.vz*h}
     w.x=clamp(w.x,-.02,1.3);
    }
    if(Math.abs(w.x-(w.sx??9))+Math.abs(w.z-(w.sz??9))<.0008)continue;
    w.sx=w.x;w.sz=w.z;
    const p=row.mesh.geometry.attributes.position,a=p.array,r=row.rest;
    for(let i=0;i<a.length;i+=3){
     const d=hinge.y-r[i+1];if(d<=0){a[i]=r[i];a[i+1]=r[i+1];a[i+2]=r[i+2];continue}
     // The lower part follows more than the part at the shoulders.
     const k=Math.min(1,.7+.9*d/hinge.drop),ax=w.x*k,az=w.z*k,dz=r[i+2]-hinge.z;
     const y=d*Math.cos(ax),z=-d*Math.sin(ax)+dz;
     a[i]=r[i]+y*Math.sin(az);a[i+1]=hinge.y-y*Math.cos(az);a[i+2]=hinge.z+z;
    }
    p.needsUpdate=true;shade(row);
   }
  },
  /** Follow the clock of a preview. A jump in time puts everything to rest, a paused one changes nothing. */
  play(time,period,moving){
   let dt=time-this.time;if(dt<0&&period>0)dt+=period;
   this.time=time;
   if(moving&&dt===0&&!fresh)return;
   fresh=false;this.flow(moving&&dt>0&&dt<=.2?dt:0);
  },
  rest(){for(const row of extras)if(row.part.tight&&(row.l||row.r)){row.l=row.r=0;row.mesh.geometry.attributes.position.array.set(row.rest);row.mesh.geometry.attributes.position.needsUpdate=true;shade(row)}
   for(const row of extras)if(row.moved){row.moved=false;row.fly?.forget();row.mesh.geometry.attributes.position.array.set(row.rest);row.mesh.geometry.attributes.position.needsUpdate=true;shade(row)}
   for(const row of extras)if(row.swing){row.mesh.geometry.attributes.position.array.set(row.rest);row.mesh.geometry.attributes.position.needsUpdate=true;row.swing.sx=9;shade(row)}},
  dispose(){for(const t of textures)t.dispose();for(const m of meshes){m.geometry.dispose();m.material.dispose()}}
 };
}
// The first and the last column of a tube are the same line. One normal for both.
function closeSeam(geo){
 const {position:p,normal:n}=geo.attributes,seen=geo.userData.twins??=(()=>{const at=new Map(),list=[];for(let i=0;i<p.count;i++){const k=[p.getX(i),p.getY(i),p.getZ(i)].map(v=>Math.round(v*2e5)).join();if(at.has(k))list.push([at.get(k),i]);else at.set(k,i)}return list})();
 for(const [a,b] of seen){const x=n.getX(a)+n.getX(b),y=n.getY(a)+n.getY(b),z=n.getZ(a)+n.getZ(b),l=Math.hypot(x,y,z)||1;n.setXYZ(a,x/l,y/l,z/l)}
 for(const [a,b] of seen)n.setXYZ(b,n.getX(a),n.getY(a),n.getZ(a));
 n.needsUpdate=true;
}
