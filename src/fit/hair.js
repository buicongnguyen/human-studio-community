/* Human Studio Community · Original code © 2026 Bui Cong Nguyen · SolluxLabs.com
 * SPDX-License-Identifier: MPL-2.0
 * This Source Code Form is subject to the terms of the Mozilla Public
 * License, v. 2.0. If a copy of the MPL was not distributed with this
 * file, You can obtain one at https://mozilla.org/MPL/2.0/. */
import * as T from 'three';
import {hairMaterial} from '../studio-light.js';
import {alignData,mean} from './measure.js';
import {smooth,clamp} from './solve.js';
import {lattice} from './lattice.js';
import {over,cover} from './cover.js';
const quant=(v,q)=>v.length?v.sort((a,b)=>a-b)[Math.floor(q*(v.length-1))]:0;
export function hairstyle(ref){
 const {dx,dy,cx,cy}=alignData(ref.p),xScale=384/ref.canvas.width,yScale=480/ref.canvas.height;
 const mask=(x,y)=>{
  const i=Math.round((cx+x*dx-y*dy)*xScale),j=Math.round((cy+x*dy+y*dx)*yScale);
  return i<0||i>=384||j<0||j>=480?null:ref.mask[j*384+i]===1;
 };
 const tail=[[],[]],sizes=[],ends=[],top=[],tones=[],sides=[[],[]],fringe=[];
 const pix=ref.canvas.getContext('2d').getImageData(0,0,ref.canvas.width,ref.canvas.height).data;
 let cropped=0;
 for(let j=0;j<480;j+=2)for(let i=0;i<384;i+=2){
  if(ref.mask[j*384+i]!==1)continue;
  if(j>=472)cropped++;
  const x=i/xScale-cx,y=j/yScale-cy,d=dx*dx+dy*dy;
  const u=(x*dx+y*dy)/d,v=(y*dx-x*dy)/d;
  if(Math.abs(u)>2.7)continue;
  ends.push(v);
  if(v<0)top.push(v);
  if(v>.77&&v<2.22)tail[+(u>0)].push(Math.abs(u));
  if(v>-.6&&v<1.3)sides[+(u>0)].push(Math.abs(u));
  const index=4*(Math.floor((j+.5)/yScale)*ref.canvas.width+Math.floor((i+.5)/xScale));
  if(pix[index+3]>=245)tones.push([pix[index],pix[index+1],pix[index+2]]);
 }
 for(let k=0;k<33;k++){
  const x=(k-16)/20;
  let end=-1.45;
  for(let v=-1.42;v<.04;v+=.035){
   if(mask(x,v)&&mask(x,v-.04)&&(mask(x-.03,v)||mask(x+.03,v)))end=v;
  }
  fringe.push(end);
 }
 const lower=quant(ends,.993),bound=(ref.canvas.height-cy)/Math.hypot(dx,dy);
 const incomplete=cropped>8||lower>bound-.08;
 for(let v=.25;v<1.62;v+=.06){
  for(const sign of [-1,1]){
   let w=0;
   for(let u=.7;u<1.85;u+=.04)if(mask(u*sign,v))w+=.04;
   sizes.push(w);
  }
 }
 const down=mean(sizes),pulled=down<.32&&!incomplete&&lower<2.8;
 const cut=pulled?'Swept back':incomplete?'Long · cropped':lower<2.55?'Bob':lower<3.2?'Shoulder':'Long';
 const width=mean(sides.map(a=>quant(a,.975)));
 const cover=fringe.slice(4,-4).filter(v=>v>-.72).length/25;
 const spread=clamp(width/1.46,.95,1.17);
 const length=incomplete?.648:clamp(lower*.064,.124,.59);
 const center=clamp((quant(sides[1],.86)-quant(sides[0],.86))*.018,-.008,.008);
 const h=quant(top,.01);
 const crown=clamp((-h-1.68)*.034,0,.012);
 const color=new T.Color(...[0,1,2].map(k=>quant(tones.map(v=>v[k]),.6)/255)).convertSRGBToLinear();
 const curtains=tail.map(v=>v.length>75?clamp(quant(v,.94)*.065,.054,.096):0);
 return {curtains,cut,lower,pulled,down,cover,center,spread,length,crown,fringe,color:'#'+color.getHexString(),incomplete,valid:ends.length>200&&tones.length>200};
}
// Additional volume in millimetres, fading out above the hairline.
export function crownLift(yAboveEyes,mm=2){
 return .001*clamp(mm,0,6)*smooth(.054,.099,yAboveEyes);
}
export function liftOnly(geometry,eye,mm){
 const p=geometry.attributes.position;
 for(let i=0;i<p.count;i++)p.setY(i,p.getY(i)+crownLift(p.getY(i)-eye,mm));
 p.needsUpdate=true;
 geometry.computeBoundingBox();geometry.computeBoundingSphere();
}
// The free shape may bring the forehead forward. Hair goes along with the skin under it, down to the ears. Lower down it hangs as before,
// only short hair and a ponytail lie on the skin down to the neck and go along there as well. `geometry`: the whole hair, `plain`: its points on the untouched head, `skin`: see cover().
export function rideAlong(hair,geometry,plain,fringe,skin,eye,c,strength=1){
 if(!c.views||!strength)return;
 const shift=lattice(c.views),{snug}=over(plain,geometry.index.array,skin.rest,skin.normal,eye);
 for(const g of [geometry,fringe?.geometry])if(g){
  const p=g.attributes.position;
  for(let i=0;i<p.count;i++){
   const x=p.getX(i),y=p.getY(i),z=p.getZ(i),k=strength/1000*(snug?1:1-smooth(0,.06,eye-y));if(!k)continue;
   const [dx,dy,dz]=shift(x*1000,(eye-y)*1000,z*1000);
   p.setXYZ(i,x+dx*k,y-dy*k,z+dz*k);
  }
  p.needsUpdate=true;
 }
 cover(geometry.attributes.position.array,plain,geometry.index.array,skin,eye);
 if(hair.geometry!==geometry){hair.trimmed.follow();for(const k of ['position','normal'])hair.geometry.attributes[k].needsUpdate=true}
 for(const g of [geometry,hair.geometry,fringe?.geometry])if(g){g.computeBoundingBox();g.computeBoundingSphere()}
}
export function styleHair(mesh,actor,params,strength){
 const {position:p,skinIndex:joint,skinWeight:weight}=mesh.geometry.attributes;
 const h=mesh.skeleton.bones.findIndex(b=>b.name==='Head'),n=mesh.skeleton.bones.findIndex(b=>b.name==='Neck');
 const spine=mesh.skeleton.bones.findIndex(b=>b.name==='Spine2');
 const {center,spread,crown,length,pulled}=params;
 const eye=actor.eye;
 for(let i=0;i<p.count;i++){
  const x=p.getX(i),z=p.getZ(i),y=p.getY(i),d=eye-y;
  const cap=smooth(-.032,-.096,d),side=smooth(-.075,.012,d);

  const short=!pulled&&length<.39;
  const lock=short?smooth(.00,.10,d):0;
  const taper=1-.19*lock*smooth(.075,.14,d);
  const tucked=pulled?smooth(-.012,-.055,d):0;
  const xx=x*(1+(spread-1)*side*(pulled?.22:.85)+.046*tucked)*taper+center*side;
  const zz=z+(z-.04)*(.022*cap+.015*side)+lock*.027*smooth(-.042,.05,z);
  // Short ends turn in toward the neck.
  const end=short?smooth(length-.075,length+.02,d)*smooth(.24,.17,length):0;
  const xe=xx*(1-.10*end),ze=zz+end*.16*Math.max(0,-.02-zz);
  p.setXYZ(i,T.MathUtils.lerp(x,xe,strength),y+strength*(crown*cap+crownLift(-d,params.lift)-.008*tucked*smooth(.065,.108,z)),T.MathUtils.lerp(z,ze,strength));
  if(strength>0&&short){
   const actual=eye-p.getY(i);
   const low=smooth(.069,.205,actual),top=smooth(.155,.285,actual);
   // Skin by the new height. No legs, hips or shoulder joints in a chin-length style.
   // From the shoulders down, keep how much the original style follows the head, neck and back.
   const own=smooth(.15,.23,length),was=[0,0,0];
   for(let k=0;k<4;k++){const b=joint.getComponent(i,k);was[b===h?0:b===n?1:2]+=weight.getComponent(i,k)}
   const mix=[1-low,low*(1-top),low*top].map((v,k)=>T.MathUtils.lerp(v,was[k],own));
   joint.setXYZW(i,h,n,spine,0);weight.setXYZW(i,...mix,0);
  }
 }
 for(const k of [p,joint,weight])k.needsUpdate=true;
 if(!pulled&&length<.39)trim(mesh,eye,length);
 mesh.geometry.computeBoundingSphere();mesh.geometry.computeBoundingBox();
}
// Tapered ribbons on the forehead, separate from the original cap. All roots
// follow the head bone, with each end inferred from the local mask column.
export function bangs(actor,groom,material){
 if(groom.cover<.1&&!groom.pulled)return;
 const geo=new T.BufferGeometry(),position=[],index=[],color=[],skin=[],weight=[];
 const head=actor.model.getObjectByName('mesh_head'),skeleton=head.skeleton;
 const h=skeleton.bones.findIndex(b=>b.name==='Head');
 let seed=72;
 const rand=()=>((seed=(1664525*seed+1013904223)>>>0)/4294967296);
 const count=groom.cover<.1?0:260;
 for(let i=0;i<count;i++){
  const u=(i+rand())/count,k=Math.floor(32*u),t0=32*u-k;
  const end=T.MathUtils.lerp(groom.fringe[k],groom.fringe[k+1],t0);
  if(end<-.94)continue;
  const tipX=(u-.5)*(groom.pulled?.132:.116);
  const endY=clamp(-end*.065-.003+.009*rand(),.010,.06);
  const sway=(rand()-.5)*.004+.003*Math.sin(16*u),thick=(.00021+rand()*.00088)*(.72+.40*groom.cover);
  const shade=.6+rand()*.9,depth=rand()*.003;
  for(let j=0;j<=12;j++){
   const t=j/12,root=groom.pulled?.111:.094,y=root+(endY-root)*t;
   const x=tipX*(.61+.39*Math.sin(t*1.57))+sway*Math.sin(t*3.14)+groom.center*(1-t);
   const z=.141+(groom.pulled?.004:0)-.036*(x/.068)**2-.034*((y-.028)/.07)**2+.003*Math.sin(t*3.14)+depth;
   const w=thick*(.27+.73*Math.sin(t*2.75))*(1-.96*smooth(.56,1,t));
   const base=position.length/3;
   for(const s of [-1,1]){
    position.push(x+s*w,actor.eye+y+crownLift(y,groom.lift),z-s*w*.25);
    color.push(shade,shade,shade);skin.push(h,0,0,0);weight.push(1,0,0,0);
   }
   if(j)index.push(base-2,base,base-1,base-1,base,base+1);
  }
 }
 // Segment-guided wisps: keep the ponytail but add the visible loose
 // locks behind the ears. Derive each side separately from the observed mask.
 if(groom.pulled)for(const [side,width] of groom.curtains.entries()){
  if(!width)continue;
  const sign=side?1:-1;
  const neck=skeleton.bones.findIndex(b=>b.name==='Neck'),chest=skeleton.bones.findIndex(b=>b.name==='Spine2');
  const amount=Math.ceil(150*clamp((width-.04)/.05,.28,1));
  for(let i=0;i<amount;i++){
   const phase=rand()*6.28,k=rand(),tone=.55+rand()*.65;
   const tip=clamp(groom.lower*.080,.113,.204)*(.92+.20*rand()),thick=.00038+.00072*rand();
   const back=.012*rand(),origin=.054+.019*k;
   for(let j=0;j<=18;j++){
    const t=j/18,d=-.042+(.042+tip)*t;
    const release=smooth(-.015,.098,d);
    const x=sign*(origin+(width*(.54+.55*k)-origin)*release+.002*Math.sin(t*6+phase));
    const y=actor.eye-d;
    const z=.013-back-.033*smooth(-.046,.034,d)-.042*smooth(.07,.19,d)+.002*Math.sin(phase+t*7);
    const w=thick*(1-.97*smooth(.65,1,t));
    const a=smooth(.043,.14,d),b=smooth(.105,.19,d);
    const base=position.length/3;
    for(const dir of [-1,1]){
     position.push(x+dir*w,y,z+dir*w*Math.sin(phase));
     color.push(tone,tone,tone);skin.push(h,neck,chest,0);weight.push(1-a,a*(1-b),a*b,0);
    }
    if(j)index.push(base-2,base,base-1,base-1,base,base+1);
   }
  }
 }
 if(!index.length)return;
 for(const [name,a,size] of [['position',position,3],['color',color,3],['skinWeight',weight,4]])geo.setAttribute(name,new T.Float32BufferAttribute(a,size));
 geo.setAttribute('skinIndex',new T.Uint16BufferAttribute(skin,4));geo.setIndex(index);geo.computeVertexNormals();
 const mat=hairMaterial(new T.MeshStandardMaterial({color:material.color.clone().multiplyScalar(.46),vertexColors:true,side:T.DoubleSide}));
 const fringe=new T.SkinnedMesh(geo,mat);fringe.name='mesh_fringe';fringe.frustumCulled=false;
 actor.model.add(fringe);fringe.bind(skeleton,head.bindMatrix);return fringe;
}
// Clip to an arc rather than compressing torso-length locks under the ears.
// Share intersections along original edges and interpolate UVs, weights and normals.
function trim(mesh,eye,length){
 const g=mesh.geometry,src=g.attributes,index=g.index.array;
 const keys=Object.keys(src),out=Object.fromEntries(keys.map(k=>[k,[]])),verts=new Map(),indices=[],from=[];
 const signed=Array.from({length:src.position.count},(_,i)=>{
  const x=src.position.getX(i),z=src.position.getZ(i);
  // Pointed locks of different lengths. A level cut lay on the shoulders like a shelf.
  const around=Math.atan2(x,-z-.02),point=(n,by)=>{const v=around*n/Math.PI+by;return Math.abs(2*(v-Math.floor(v))-1)};
  const locks=.020*point(7,20.3)+.012*point(17,40.7)+.006*Math.sin(5*around+1)+.0017*Math.sin(295*x+47*z);
  return src.position.getY(i)-eye+length+.010*smooth(.006,.094,z)-.009*smooth(.06,.112,Math.abs(x))-locks+.012;
 });
 function emit(i,j=i){
  if(i>j)[i,j]=[j,i];
  const t=i===j?0:signed[i]/(signed[i]-signed[j]);
  if(t<1e-6)j=i;else if(t>.999999)i=j;
  const key=i*src.position.count+j;
  if(verts.has(key))return verts.get(key);
  const n=verts.size;
  for(const k of keys){
   const a=src[k];
   // Joint numbers are names, not amounts. Mixed and rounded down, a head became a foot, and a lock of
   // hair was pulled across the neck. Both ends have the same joints here, see styleHair.
   for(let b=0;b<a.itemSize;b++)out[k].push(k==='skinIndex'?a.getComponent(i,b):T.MathUtils.lerp(a.getComponent(i,b),a.getComponent(j,b),t));
  }
  from.push([i,j,t]);
  verts.set(key,n);return n;
 }
 for(let i=0;i<index.length;i+=3){
  const face=[];
  for(let j=0;j<3;j++){
   const v=index[i+j],w=index[i+(j+1)%3];
   if(signed[v]>=0)face.push(emit(v));
   if((signed[v]>=0)!==(signed[w]>=0))face.push(emit(v,w));
  }
  for(let k=2;k<face.length;k++)if(new Set([face[0],face[k-1],face[k]]).size===3)indices.push(face[0],face[k-1],face[k]);
 }
 const next=new T.BufferGeometry();
 for(const k of keys){
  const a=src[k];
  // getComponent already decodes normalized unsigned-short weights into floats.
  next.setAttribute(k,a.normalized?new T.Float32BufferAttribute(out[k],a.itemSize):new T.BufferAttribute(new a.array.constructor(out[k]),a.itemSize));
 }
 next.setIndex(indices);next.normalizeNormals();mesh.geometry=next;mesh.normalizeSkinWeights();
 // The body shape still works on the uncut hair. Take its new places and normals over.
 mesh.trimmed={source:g,follow(){
  for(const k of ['position','normal']){
   const to=next.attributes[k];if(!to)continue;
   from.forEach(([i,j,t],n)=>{for(let c=0;c<3;c++)to.setComponent(n,c,T.MathUtils.lerp(src[k].getComponent(i,c),src[k].getComponent(j,c),t))});
  }
  next.normalizeNormals();
 }};
}
