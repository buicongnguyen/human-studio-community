/* Human Studio Community · Original code © 2026 Bui Cong Nguyen · SolluxLabs.com
 * SPDX-License-Identifier: MPL-2.0
 * This Source Code Form is subject to the terms of the Mozilla Public
 * License, v. 2.0. If a copy of the MPL was not distributed with this
 * file, You can obtain one at https://mozilla.org/MPL/2.0/. */
import {alignData} from './measure.js';

export const clamp=(n,lo=0,hi=1)=>Math.min(hi,Math.max(lo,n));
export const rgb=hex=>[1,3,5].map(i=>parseInt(hex.slice(i,i+2),16));
export const hex=v=>'#'+v.map(x=>Math.round(clamp(x,0,255)).toString(16).padStart(2,'0')).join('');
export const luma=c=>.2126*c[0]+.7152*c[1]+.0722*c[2];
export function tone(samples,q=.5){
 if(!samples.length)return null;
 const sorted=samples.slice().sort((a,b)=>luma(a)-luma(b));
 const at=Math.floor((samples.length-1)*q),r=Math.min(at,sorted.length-1-at,Math.floor(samples.length*.07));
 return [0,1,2].map(k=>{
  let sum=0;
  for(let i=at-r;i<=at+r;i++)sum+=sorted[i][k];
  return sum/(2*r+1);
 });
}
export function portraitPixel(x,y,w,h,rect){
 const s=Math.min(rect.width/w,rect.height/h);
 if(!(s>0))return null;
 const u=Math.floor((x-rect.left-rect.width/2)/s+w/2);
 const v=Math.floor((y-rect.top-rect.height/2)/s+h/2);
 return u>=0&&u<w&&v>=0&&v<h?[u,v]:null;
}

// Extract only band-limited luminance residuals. Reject edges, deep shadow,
// clipped highlights and incomplete neighborhoods instead of filling them.
export function residual(values,n){
 const out=new Int8Array(n*n);
 for(let y=2;y<n-2;y++)for(let x=2;x<n-2;x++){
  const i=y*n+x;
  let sum=0,count=0;
  for(let j=-2;j<=2;j++)for(let k=-2;k<=2;k++){
   const v=values[i+j*n+k];
   if(Number.isFinite(v)){sum+=v;count++}
  }
  const delta=values[i]-sum/25;
  if(count===25&&Math.abs(delta)<18)out[i]=Math.round(clamp(delta,-8,8));
 }
 return out;
}
export const defaults=()=>({enabled:true,amount:1,detail:.7,makeup:0,overrides:{}});
export function extractAppearance({p,canvas,mask,colors,expression={}}){
 const {width:w,height:h}=canvas,data=canvas.getContext('2d').getImageData(0,0,w,h).data;
 const {d,dx,dy,cx,cy}=alignData(p);
 const category=(x,y)=>mask?.[Math.floor(480*y/h)*384+Math.floor(384*x/w)];
 function pixel(x,y){
  x=Math.floor(x);y=Math.floor(y);
  if(x<0||x>=w||y<0||y>=h)return null;
  const i=(y*w+x)*4;
  if(data[i+3]<245)return null;
  const c=[data[i],data[i+1],data[i+2]];
  return luma(c)>4&&luma(c)<250?c:null;
 }
 const mid=(a,b)=>({x:(p[a].x+p[b].x)/2,y:(p[a].y+p[b].y)/2});
 function sample(sites,r,face=false,inner=0,accept=null){
  const all=[],R=Math.max(1,r*d);
  for(const site of sites){
   const {x,y}=typeof site==='number'?p[site]:site;
   for(let j=Math.floor(y-R);j<=y+R;j++)for(let i=Math.floor(x-R);i<=x+R;i++){
    const dist=((i+.5-x)**2+(j+.5-y)**2)/(R*R);
    if(dist>1||dist<inner*inner||face&&mask&&category(i,j)!==3)continue;
    if(accept&&!accept(i+.5,j+.5))continue;
    const c=pixel(i,j);if(c)all.push(c);
   }
  }
  return all;
 }
 const sides=[sample([50,101,205],.065,true),sample([280,330,425],.065,true)];
 const cheeks=sides.flat(),forehead=sample([67,297,151],.068,true),nose=sample([6,197,5],.034,true);
 const skin=tone([...cheeks,...forehead,...nose])||rgb(colors.skin||'#dcab93');
 const scale=luma(skin);
 // Pool symmetric sites; use a bounded gray correction so light direction
 // is not carried into the albedo. No inferred color balance from ethnicity.
 const regional=(v,limit)=>{
  const t=tone(v)||skin;
  const shift=clamp(scale-luma(t),-30,30);
  return t.map((x,i)=>skin[i]+clamp(x+.85*shift-skin[i],-limit,limit));
 };
 const upper=[mid(37,82),mid(0,13),mid(267,312)],lower=[mid(84,87),mid(17,14),mid(314,317)];
 const lipstick=(sites,ratio)=>{
  const c=tone(sample(sites,.016));
  return c&&luma(c)>scale*.25&&luma(c)<scale*1.17?c:skin.map((v,i)=>v*ratio[i]);
 };
 const iris=[];
 for(const [id,top,bottom,side] of [[468,159,145,'Right'],[473,386,374,'Left']]){
  if(expression['eyeBlink'+side]>.28)continue;
  const radii=[1,2,3,4].map(t=>Math.hypot(p[id+t].x-p[id].x,p[id+t].y-p[id].y));
  const r=radii.reduce((a,b)=>a+b,0)/4;
  // Reject lids, lash line, pupil and catchlights; compensate for camera roll.
  const vert=(x,y)=>((y-p[id].y)*dx-(x-p[id].x)*dy)/d;
  const hi=vert(p[top].x,p[top].y),lo=vert(p[bottom].x,p[bottom].y);
  if(r<2||r>=.14*d||lo-hi<.78*r||hi>=0||lo<=0)continue;
  const visible=(x,y)=>{
   const t=vert(x,y);
   return t>Math.max(hi+.19*r,-.45*r)&&t<Math.min(lo-.08*r,.68*r);
  };
  // Reflections are brighter than the skin, except that a light iris can be too on dark skin.
  iris.push(...sample([id],.83*r/d,false,.54,visible).filter(c=>luma(c)<clamp(.91*scale,130,186)));
 }
 const brow=sample([mid(105,52),mid(334,282),mid(66,65),mid(296,295),mid(107,55),mid(336,285)],.032);
 const contrast=clamp(1-luma(tone(brow,.23)||skin)/Math.max(1,scale));
 const density=brow.filter(c=>luma(c)<.72*scale).length/Math.max(1,brow.length);
 const hair=[],roots=[];
 if(mask)for(let y=3;y<477;y+=3)for(let x=3;x<381;x+=3){
  const i=y*384+x;
  if(mask[i]!==1||mask[i-2]!==1||mask[i+2]!==1||mask[i-768]!==1||mask[i+768]!==1)continue;
  const u=(x+.5)*w/384,v=(y+.5)*h/480;
  const c=pixel(u,v);if(!c)continue;
  hair.push(c);
  if(Math.abs(u-cx)<.8*d&&v<cy-.55*d&&v>cy-1.6*d)roots.push(c);
 }
 if(hair.length<=40){hair.length=0;roots.length=0}
 const baseHair=hair.length?tone(hair,.54):rgb(colors.hair||'#332b32');
 const palette={
  skin,cheek:regional(cheeks,22),forehead:regional(forehead,14),nose:regional(nose,13),
  upper:lipstick(upper,[.88,.62,.64]),lower:lipstick(lower,[.96,.74,.74]),
  iris:iris.length>=5?tone(iris,.52):[96,67,54],
  brow:tone(brow,.2)||baseHair,
  root:tone(roots.length>=12?roots:hair,.18)||baseHair.map(v=>v*.76),
  hair:baseHair,shine:tone(hair,.91)||baseHair.map(v=>v*1.3),
  liner:tone(sample([159,386,160,385,158,387],.013),.18)||baseHair,
  shadow:tone(sample([mid(159,52),mid(386,282),mid(160,53),mid(387,283)],.024),.35)||skin
 };
 const patches={};
 function patch(name,{x,y},rx,ry,n){
  if(ry*d<3||rx*d<4)return;
  const values=[];
  for(let j=0;j<n;j++)for(let i=0;i<n;i++){
   const a=(2*i/(n-1)-1)*rx,b=(2*j/(n-1)-1)*ry;
   const u=x+a*dx-b*dy,v=y+a*dy+b*dx,c=pixel(u,v);
   values.push(c&&(!mask||category(u,v)===3)&&luma(c)>.45*scale?luma(c):NaN);
  }
  patches[name]={n,values:residual(values,n)};
 }
 patch('left',p[50],.30,.23,51);patch('right',p[280],.30,.23,51);
 patch('forehead',p[151],.48,.22,61);patch('nose',p[5],.105,.18,29);
 patch('upper',upper[1],.23,.033,21);patch('lower',lower[1],.23,.038,21);
 return {...defaults(),palette:Object.fromEntries(Object.entries(palette).map(([k,v])=>[k,hex(v)])),
  density,contrast,patches,hasHair:hair.length>40,hasIris:iris.length>=5};
}
