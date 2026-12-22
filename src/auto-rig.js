/* Human Studio Community · Original code © 2026 Bui Cong Nguyen · SolluxLabs.com
 * SPDX-License-Identifier: MPL-2.0
 * This Source Code Form is subject to the terms of the Mozilla Public
 * License, v. 2.0. If a copy of the MPL was not distributed with this
 * file, You can obtain one at https://mozilla.org/MPL/2.0/. */
const clamp=(x,a,b)=>Math.min(b,Math.max(a,x));
export function fit(points){
 const n=points.length/3;
 let left=Infinity,right=-Infinity,bottom=Infinity,top=-Infinity,near=Infinity,far=-Infinity;
 for(let k=0;k<points.length;k+=3){
  const x=points[k],y=points[k+1],z=points[k+2];
  left=Math.min(left,x);right=Math.max(right,x);bottom=Math.min(bottom,y);top=Math.max(top,y);near=Math.min(near,z);far=Math.max(far,z);
 }
 const h=top-bottom,cx=(left+right)/2,span=(right-left)/h;
 if(!Number.isFinite(h+span+near+far)||h<1e-5||span<.5||span>1.3||(far-near)/h>.55)
  throw Error('Use one upright person with arms spread, facing +Z.');
 // Measure sections in height units. Discard isolated outliers at the extremes.
 function section(y,dy,x,dx){
  const xs=[],ys=[],zs=[];
  for(let k=0;k<points.length;k+=3){
   const a=(points[k]-cx)/h,b=(points[k+1]-bottom)/h;
   if(Math.abs(b-y)<=dy&&Math.abs(a-x)<=dx){xs.push(a);ys.push(b);zs.push(points[k+2]/h)}
  }
  if(xs.length<3)throw Error('Cannot find separated arms, torso and legs. Use a complete A/T pose.');
  const quant=(v,q)=>v.sort((a,b)=>a-b)[Math.floor(q*v.length)];
  return [quant(xs,.5),quant(ys,.5),(quant(zs,.1)+quant(zs,.9))/2];
 }
 const bones=[];
 function add(name,parent,x,y,z){
  bones.push({name,parent,p:[cx+x*h,bottom+y*h,z*h]});
  return bones.length-1;
 }
 const hip=section(.53,.04,0,.115)[2],chest=section(.73,.05,0,.1)[2];
 add('Hips',-1,0,.52,hip);
 add('Spine',0,0,.61,(hip+chest)/2);
 add('Spine1',1,0,.735,chest);
 add('Neck',2,0,.82,chest);
 add('Head',3,0,.875,section(.9,.035,0,.066)[2]);
 for(const s of [1,-1]){
  const name=s>0?'Left':'Right';
  const hand=section(.62,.3,s*span*.466,span*.034);
  const arm=section(.7,.19,s*span*.29,span*.035);
  const knee=section(.285,.035,.065*s,.063),ankle=section(.065,.028,.07*s,.068);
  const sh=add(name+'Shoulder',2,.045*s,.775,chest);
  const upper=add(name+'Arm',sh,.105*s,.786,chest);
  const elbow=add(name+'ForeArm',upper,...arm);
  add(name+'Hand',elbow,s*span*.405,.21*arm[1]+.79*hand[1],hand[2]);
  const thigh=add(name+'UpLeg',0,.054*s,.51,hip);
  const shin=add(name+'Leg',thigh,...knee);
  const foot=add(name+'Foot',shin,...ankle);
  add(name+'ToeBase',foot,ankle[0],.022,ankle[2]+.072);
 }
 const indices=new Uint16Array(n*4),weights=new Float32Array(n*4);
 // Skin along the bone shafts, not just the joints. Each vertex keeps at most four influences.
 const shafts=bones.map(({p,parent},i)=>{
  const child=bones.find((b,j)=>b.parent===i&&(![0,2].includes(i)||j===i+1));
  const q=i===4?[cx,top,p[2]]:child?child.p:p.map((v,j)=>v+.55*(v-bones[parent].p[j]));
  const u=q[0]-p[0],v=q[1]-p[1],w=q[2]-p[2];
  return {p,u,v,w,inv:1/(u*u+v*v+w*w||1)};
 });
 for(let k=0;k<n;k++){
  const offset=k*4;
  for(let i=0;i<shafts.length;i++){
   const {p,u,v,w,inv}=shafts[i];
   const x=points[3*k]-p[0],y=points[3*k+1]-p[1],z=points[3*k+2]-p[2];
   const t=clamp((x*u+y*v+z*w)*inv,0,1);
   const r=((x-t*u)**2+(y-t*v)**2+(z-t*w)**2)/(h*h)+.00065;
   const score=1/(r*r*r);
   let j=3;
   if(score<=weights[offset+j])continue;
   while(j>0&&weights[offset+j-1]<score){
    weights[offset+j]=weights[offset+j-1];indices[offset+j]=indices[offset+j-1];j--;
   }
   weights[offset+j]=score;indices[offset+j]=i;
  }
  const sum=weights[offset]+weights[offset+1]+weights[offset+2]+weights[offset+3];
  for(let j=0;j<4;j++)weights[offset+j]/=sum;
 }
 return {indices,weights,bones,h,center:[cx,bottom+h/2,(near+far)/2]};
}
