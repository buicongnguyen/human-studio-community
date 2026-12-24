/* Human Studio Community · © 2026 Bui Cong Nguyen · SolluxLabs.com
 * SPDX-License-Identifier: MPL-2.0 */
// Ribbons that fly. Each one is a chain of points with little weight. Some points are pinned to a joint, the
// others are pulled softly towards the shape of the design, blown by the air and kept outside the body.
// The settings have the meaning of the spring bones of VRM: stiffness, gravity, drag and colliders.
import * as T from 'three';

const {smoothstep:ramp,clamp}=T.MathUtils,COLUMNS=3;
/** A band along `path`. Each point is {at,bones:[[name,share],…],pin,hold}; `side` is the direction of its width. */
export function band(path,{wide,side,ends=.35,twist=0,seed=0}){
 const n=path.length,ribbon={path,side,twist,seed,wide:path.map((_,i)=>{const d=i/(n-1);return wide*Math.min(1,ends+(1-ends)*Math.min(d,path[0].pin?1:1-d)*5)*(path[0].pin?1:Math.min(1,ends+(1-ends)*(1-d)*5))})};
 const p=new Float32Array(9*n),uv=[],index=[];
 lay(ribbon,path.map(q=>q.at),side,0,p);
 for(let i=0;i<n;i++)for(let c=0;c<COLUMNS;c++){uv.push(c/(COLUMNS-1),1-i/(n-1));if(i&&c){const a=(i-1)*COLUMNS+c-1,b=a+COLUMNS;index.push(a,b,a+1,a+1,b,b+1)}}
 return {p:Array.from(p),uv,index,rule:'ribbon',ribbon};
}
const t=new T.Vector3(),w=new T.Vector3(),q=new T.Vector3(),last=new T.Vector3();
// The width turns slowly along the band, and its middle bulges a little, as light cloth does.
export function lay({wide,twist,seed},points,side,time,out,sides){
 const n=points.length;last.copy(side);
 for(let i=0;i<n;i++){
  t.subVectors(points[Math.min(n-1,i+1)],points[Math.max(0,i-1)]).normalize();
  w.copy(side).addScaledVector(t,-side.dot(t));
  // Where the band runs along `side`, it keeps the width it had before.
  if(w.lengthSq()<.05)w.copy(last).addScaledVector(t,-last.dot(t));
  w.normalize().lerp(last,.45).addScaledVector(t,-w.dot(t)).normalize();last.copy(w);
  const d=i/(n-1),turn=twist*Math.sin(5*d+seed-2.2*time)*Math.min(1,3*d);
  q.copy(w).applyAxisAngle(t,turn);sides?.[i].copy(q);const up=w.crossVectors(t,q);
  for(let c=0;c<COLUMNS;c++){const e=c-1;for(const [k,a] of ['x','y','z'].entries())out[9*i+3*c+k]=points[i][a]+q[a]*wide[i]*e+up[a]*wide[i]*(e?0:.18)}
 }
}
const M=()=>new T.Matrix4(),STEP=1/90;
/** The moving state of one band. `bones` gives the joints, `body` what it must not enter. */
export function flying(ribbon,{index,skeleton},body){
 const {path}=ribbon,n=path.length,now=path.map(()=>new T.Vector3()),old=path.map(()=>new T.Vector3()),goal=path.map(()=>new T.Vector3()),sides=path.map(()=>new T.Vector3()),skin=path.map(M),long=[],side=new T.Vector3(),v=new T.Vector3();
 for(let i=1;i<n;i++)long.push(path[i].at.distanceTo(path[i-1].at));
 let ready=false,time=0,debt=0;
 // Bind pose to scene, in the size of the person.
 const carry=size=>{for(let i=0;i<n;i++){const e=skin[i].elements.fill(0);for(const [name,share] of path[i].bones){const m=body.frame(name).elements;for(let k=0;k<16;k++)e[k]+=m[k]*share}goal[i].copy(path[i].at).applyMatrix4(skin[i])}};
 function step(h,air,back){
  time+=h;
  for(let i=0;i<n;i++){
   const {pin,hold}=path[i];if(pin){old[i].copy(now[i]);now[i].copy(goal[i]);continue}
   const x=now[i],run=ribbon.seed+i*.42;
   v.subVectors(x,old[i]).multiplyScalar(Math.exp(-2.6*h));old[i].copy(x);
   x.add(v);
   const g=h*h;
   x.y-=g*(3.4-1.5*Math.min(1,air));
   x.addScaledVector(back,g*(1.4+7*air));
   // A wave runs along the band to its end.
   const s=g*(1.3+3.2*air);
   x.x+=s*Math.sin(3.1*time-run);x.y+=s*.9*Math.sin(2.3*time-1.3*run+1);x.z+=s*.6*Math.sin(2.7*time-run+2);
   x.addScaledVector(v.subVectors(goal[i],x),1-Math.exp(-hold*h));
  }
  for(let r=0;r<6;r++){
   for(let k=0;k<n-1;k++){const a=now[k],b=now[k+1],pa=path[k].pin,pb=path[k+1].pin;if(pa&&pb)continue;v.subVectors(b,a);const d=v.length()||1e-6,f=(d-long[k])/d;if(pa)b.addScaledVector(v,-f);else if(pb)a.addScaledVector(v,f);else{a.addScaledVector(v,.5*f);b.addScaledVector(v,-.5*f)}}
   if(r%2)for(let i=0;i<n;i++)if(!path[i].pin)body.push(now[i]);
  }
 }
 return {
  /** `dt` 0 lets the band come to rest where it is. */
  move(dt,air,back,out){
   carry();
   if(ready&&now[0].distanceTo(goal[0])>1.2)ready=false;
   if(!ready||!(dt>0)){for(let i=0;i<n;i++){now[i].copy(goal[i]);old[i].copy(goal[i])}time=0;debt=0;ready=dt>0;if(!ready)for(let k=0;k<45;k++)step(STEP,0,back)}
   else{debt=Math.min(debt+dt,.1);while(debt>=STEP){step(STEP,air,back);debt-=STEP}}
   side.copy(ribbon.side).transformDirection(body.frame(path[ribbon.lead??0].bones[0][0]));
   lay(ribbon,now,side,time,out,sides);
   // Back to the pose the mesh is stored in.
   for(let i=0;i<n;i++){const m=body.back.copy(skin[i]).invert();for(let c=0;c<COLUMNS;c++)v.fromArray(out,9*i+3*c).applyMatrix4(m).toArray(out,9*i+3*c)}
  },
  /** The points of the last move and the direction of the width there, in the scene, for a person of size 1. */
  points:now,sides,
  forget(){ready=false}
 };
}
/** What the ribbons go around: the clothes as rings of radii, and arms, shins and head as round bars. */
export function bodyOf({index,skeleton},{rings,bars,cz}){
 const frames=new Map(),scale=new T.Matrix4(),v=new T.Vector3(),a=new T.Vector3(),b=new T.Vector3();
 const self={back:new T.Matrix4(),
  frame(name){return frames.get(name)},
  /** Read the joints once for each frame. */
  read(size){
   scale.makeScale(1/size,1/size,1/size);
   for(const name of self.names){const i=index.get(name),bone=skeleton.bones[i];bone.updateWorldMatrix(true,false);const m=frames.get(name)??frames.set(name,M()).get(name);m.multiplyMatrices(bone.matrixWorld,skeleton.boneInverses[i]).premultiply(scale)}
   for(const r of rings.parts)(r.back??=M()).copy(frames.get(r.bone)).invert();
   for(const r of bars){r.a.copy(r.from).applyMatrix4(frames.get(r.bone));r.b.copy(r.to).applyMatrix4(frames.get(r.bone))}
  },
  push(x){
   for(const {bone,back,y0,y1} of rings.parts){
    v.copy(x).applyMatrix4(back);if(v.y<y0||v.y>=y1)continue;
    const f=clamp((v.y-rings.low)/rings.step,0,rings.rows.length-1.001),j=Math.floor(f),A=rings.rows[j],B=rings.rows[j+1],N=A.length,d=Math.hypot(v.x,v.z-cz)||1e-5,k=(Math.atan2(v.x,v.z-cz)/(2*Math.PI)*N+N)%N,i=Math.floor(k),u=k-i,at=r=>r[i%N]*(1-u)+r[(i+1)%N]*u;
    const r=at(A)+(at(B)-at(A))*(f-j)+.012;
    if(d<r){v.x*=r/d;v.z=cz+(v.z-cz)*r/d;x.copy(v).applyMatrix4(frames.get(bone))}
   }
   for(const r of bars){
    a.subVectors(r.b,r.a);const k=clamp(b.subVectors(x,r.a).dot(a)/a.lengthSq(),0,1);
    b.copy(r.a).addScaledVector(a,k);v.subVectors(x,b);const d=v.length()||1e-5;if(d<r.r)x.copy(b).addScaledVector(v,r.r/d);
   }
  }};
 self.names=new Set([...rings.parts.map(r=>r.bone),...bars.map(r=>r.bone)]);
 return self;
}
