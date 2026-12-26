/* Human Studio Community · Original code © 2026 Bui Cong Nguyen · SolluxLabs.com
 * SPDX-License-Identifier: MPL-2.0
 * This Source Code Form is subject to the terms of the Mozilla Public
 * License, v. 2.0. If a copy of the MPL was not distributed with this
 * file, You can obtain one at https://mozilla.org/MPL/2.0/. */
import {mean,spline,outline,guards,mae,edgeError} from './measure.js';
import {lattice} from './lattice.js';
export const clamp=(v,a,b)=>Math.min(b,Math.max(a,v));
export const smooth=(a,b,x)=>{let t=clamp((x-a)/(b-a),0,1);return t*t*(3-2*t)};
const bell=(x,y)=>Math.exp(-x*x-y*y);
const m=(p,...ids)=>mean(ids.map(i=>p[i][1]));
export const zero=()=>({arc:Array(13).fill(0),chin:0,lipY:0,noseY:0,nose:0,mouth:0,lips:0,eye:0,lid:0,tilt:0,brow:0,arch:0,tip:0});
// Symmetric residuals in eye-normalized space. Position and derivatives are shared
// at adjacent spline spans. Depth of the nose/skull is not observed by this solve.
export function refine(ref,obs,seed=zero(),step=1){
 const ok=guards(ref);
 if(!ok.supported)throw Error('Yaw too large for frontal fit');
 const a=outline(ref),b=outline(obs),p=ref.points,q=obs.points;
 const d=(...ids)=>m(p,...ids)-m(q,...ids);
 const size=63; // A06 eye separation, mm, not the subject's physical eye spacing
 const set=(k,v,limit)=>clamp(seed[k]+step*v,-limit,limit);
 const ratio=(i,k,limit)=>clamp(seed[k]+step*size*(ref.metrics[i]-obs.metrics[i])*.5,-limit,limit);
 const arc=seed.arc.map((v,i)=>{
  const level=-1.3+i*.25;
  // Solve x at fixed heights, not at the same landmark index near the chin.
  function width(line){
   const y=level*(level>0?line.at(-1)[1]/1.65:1);
   let lo=0,hi=1;
   for(let j=0;j<10;j++){
    const t=(lo+hi)/2;
    if(spline(line,t)[1]<y)lo=t;else hi=t;
   }
   return spline(line,(lo+hi)/2)[0];
  }
  const reliability=level<-.4?.5:level>1.3?.6:1;
  const shift=clamp((width(a)-width(b))*size,-6,6);
  return clamp(v+step*shift*reliability,-6,6);
 });
 const result={arc,chin:ok.jaw?set('chin',d(152)*size,7.2):0,
  lipY:ok.jaw?set('lipY',d(13,14)*size*.85,4.2):0,noseY:set('noseY',d(2,98,327)*size*.75,2.6),
  nose:ratio(3,'nose',2.1),mouth:ok.jaw?ratio(4,'mouth',3.4):0,
  lips:ok.jaw?ratio(5,'lips',1.45):0,eye:ratio(6,'eye',1.35),
  lid:ok.eye?set('lid',(d(145,374)-d(159,386))*size*.24,.62):0,
  tilt:set('tilt',(d(33,263)-d(133,362))*size*.34,1),
  brow:set('brow',d(105,334,66,296,63,293)*size*.83,6.4),
  arch:set('arch',(d(105,334)-d(70,107,300,336))*size*.62,1.4),
  tip:ok.jaw?set('tip',(d(17)-d(152))*size*.1,1.25):0};
 return result;
}
export const scaled=(c,t)=>Object.fromEntries(Object.entries(c).map(([k,x])=>[k,Array.isArray(x)?x.map(v=>v*t):x*t]));
// Evaluate a smooth 3-D control lattice in millimetres with cubic local support.
const weights=f=>[(1-f)**3/6,(4-6*f*f+3*f**3)/6,(1+3*f+3*f*f-3*f**3)/6,f**3/6];
const basis=(v,min,step,n)=>{
 const t=clamp((v-min)/step,0,n-1),lo=Math.floor(t);
 return weights(t-lo).map((w,i)=>[clamp(lo+i-1,0,n-1),w]);
};
export function cage(c){
 const grid=[];
 for(let j=0;j<13;j++)for(let i=0;i<6;i++)for(let k=0;k<5;k++){
  const x=i*18,z=k*43-43,y=j*15.75-81.9;
  const side=smooth(15,70,x),depth=smooth(-45,80,z);
  const dx=side*c.arc[j]*(.12+.88*depth);
  const dz=c.arc[j]*.19*bell((y-30)/32,(x-48)/26)*depth;
  grid.push([dx,dz]);
 }
 return (x,y,z)=>{
  let dx=0,dz=0;
  const a=basis(Math.abs(x),0,18,6),b=basis(y,-81.9,15.75,13),d=basis(z,-43,43,5);
  for(const [i,wi] of a)for(const [j,wj] of b)for(const [k,wk] of d){
   const [ux,uz]=grid[(j*6+i)*5+k],w=wi*wj*wk;
   dx+=ux*w;dz+=uz*w;
  }
  return [Math.sign(x)*dx,dz];
 };
}
// `c.views` is the freer second part of a fit to three photos.
export function field(c){
 const simple=plain(c);if(!c.views)return simple;
 const free=lattice(c.views);
 return (x,y,z,name)=>{const a=simple(x,y,z,name),b=free(x,y,z);return [a[0]+b[0],a[1]+b[1],a[2]+b[2]]};
}
function plain(c){
 const hull=cage(c);
 return (x,y,z,name)=>{
  const a=Math.abs(x),s=Math.sign(x);
  if(y>=115||z< -44)return [0,0,0];
  const protect=(1-smooth(98,115,y))*smooth(12,80,z);
  const [hx,hz]=hull(x,y,z);
  const w=smooth(80,122,z),lip=bell((y-72)/16,x/34),nose=bell((y-38)/15,x/22);
  const e=bell(y/13,(a-32)/24),b=bell((y+13)/13,(a-32)/25);
  const nearEye=1-.96*bell(y/11,(a-32)/19);
  const lower=smooth(16,45,y);
  const fall=1-smooth(105,115,y);
  const edge=fall*smooth(-44,-5,z)*(1-smooth(72,105,y)*(1-protect));
  const jaw=bell((y-95)/21,a/48);
  const brow=name.startsWith('mesh_brows');

  let dx=hx*edge*nearEye;
  dx+=w*(c.nose*x/14*nose*1.22+c.mouth*x/23*lip*1.45+c.eye*s*(a-32)/13*e*1.24);
  let dy=(c.noseY*nose+c.lipY*lip+c.lips*(y-72)/10*lip*1.2)*lower*w;
  dy+=w*e*(c.tilt*(a-32)/15+c.lid*Math.tanh(y/4));
  dy+=(c.brow+c.arch*(1-2*clamp(Math.abs(a-34)/20,0,1)))*(brow?1:b*.23*smooth(2,12,-y))*w;
  dy+=c.chin*smooth(71,99,y)*protect*(1-.22*smooth(26,58,a));
  const dz=hz*edge*nearEye+c.tip*.45*jaw*protect;
  return [dx,dy*fall,dz];
 };
}
export function loss(ref,obs){
 const score=mae(ref,obs),contour=edgeError(ref,obs);
 const extra=[33,133,159,145,263,362,386,374,1,2,13,14,17,63,293,66,296,61,291];
 const vertical=100*mean(extra.map(i=>Math.abs(ref.points[i][1]-obs.points[i][1])));
 return .56*score+.29*contour+.15*vertical;
}
