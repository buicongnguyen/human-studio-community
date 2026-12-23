/* Human Studio Community · Original code © 2026 Bui Cong Nguyen · SolluxLabs.com
 * SPDX-License-Identifier: MPL-2.0
 * This Source Code Form is subject to the terms of the Mozilla Public
 * License, v. 2.0. If a copy of the MPL was not distributed with this
 * file, You can obtain one at https://mozilla.org/MPL/2.0/. */
export function portraitFit([a,b,l,r,c]){
 const dx=b.x-a.x,dy=b.y-a.y,d=dx*dx+dy*dy;
 const x=p=>((p.x-a.x)*dx+(p.y-a.y)*dy)/d;
 const y=p=>((p.y-a.y)*dx-(p.x-a.x)*dy)/d;
 const width=x(r)-x(l),height=y(c);
 if(!(dx>10&&Math.abs(dy)<dx*.45&&width>1.6&&width<2.9&&height>1.15&&height<2.25&&
   x(l)<-.2&&x(r)>1.2&&Math.abs(x(c)-.5)<.32&&[l,r].every(p=>y(p)>-.15&&y(p)<.95)))return null;
 const limit=v=>Math.min(.065,Math.max(-.065,v));
 return {width:limit(.55*(width/2.16-1)),length:limit(.5*(height/1.65-1))};
}


export const features=['jaw','nose','mouth','eyes','brows','lips'];
export const tints=['skin','hair','brow','iris'];
const clamp=(x,max)=>Math.max(-max,Math.min(max,x));
export function readPortrait(p){
 if(![p?.width,p?.length].every(v=>Number.isFinite(v)&&Math.abs(v)<=.065))throw Error('Invalid portrait');
 const result={width:p.width,length:p.length};
 for(const key of features)if(Object.hasOwn(p,key)){
  if(!Number.isFinite(p[key])||Math.abs(p[key])>1)throw Error('Invalid face measurement');
  result[key]=p[key];
 }
 for(const key of tints)if(Object.hasOwn(p,key)){
  if(typeof p[key]!=='string'||!/^#[a-f0-9]{6}$/i.test(p[key]))throw Error('Invalid portrait color');
  result[key]=p[key];
 }
 return result;
}

// Project onto the pupil line to remove roll. Only ratios leave this function.
export function measure(points){
 if(points.length<478||points.some(p=>!Number.isFinite(p.x+p.y)))return null;
 const a=points[468],b=points[473],dx=b.x-a.x,dy=b.y-a.y,d=dx*dx+dy*dy;
 if(dx<42||Math.abs(dy)>.35*dx)return null;
 const x=i=>((points[i].x-a.x)*dx+(points[i].y-a.y)*dy)/d;
 const y=i=>((points[i].y-a.y)*dx-(points[i].x-a.x)*dy)/d;
 const span=(l,r)=>x(r)-x(l);
 const base=portraitFit([a,b,points[234],points[454],points[152]]);
 if(!base||Math.abs(x(1)-.5)>.19||Math.abs(x(10)-.5)>.25||y(1)<.3||y(1)>.97)return null;
 const mouthOpen=y(14)-y(13)>.07;
 const eyeWidth=(span(33,133)+span(362,263))/2;
 if(eyeWidth<.26||eyeWidth>.75||Math.min(y(145)-y(159),y(374)-y(386))<.055)return null;
 const score=(value,mid,range)=>clamp((value-mid)/range,1);
 const fit={...base,jaw:score(span(172,397)/span(234,454),.81,.12),
  nose:score(span(98,327),.55,.14),eyes:score(eyeWidth,.46,.11),
  brows:score(-(y(105)+y(334))/2,.31,.14)};
 if(!mouthOpen){
  fit.mouth=score(span(61,291),.79,.2);
  fit.lips=score(y(17)-y(0),.31,.14);
 }else fit.length=0;
 return {fit,distance:Math.sqrt(d),mouthOpen};
}

// Robust swatches, not photo textures. Discard glare, shadows and clipped samples.
export function sampleColors(ctx,points,d){
 const w=ctx.canvas.width,h=ctx.canvas.height;
 function color(ids,r,kind){
  const rgb=[];
  for(const id of ids){
   const {x,y}=points[id],radius=Math.max(1,Math.round(r*d));
   if(x<radius||y<radius||x+radius>=w||y+radius>=h)continue;
   const p=ctx.getImageData(Math.round(x)-radius,Math.round(y)-radius,2*radius,2*radius).data;
   for(let i=0;i<p.length;i+=4){
    const l=(p[i]+p[i+1]+p[i+2])/3;
    if(p[i+3]>245&&l>10&&l<246&&(kind!=='iris'||l<165))rgb.push([p[i],p[i+1],p[i+2]]);
   }
  }
  if(rgb.length<3)return;
  rgb.sort((a,b)=>a[1]-b[1]);
  const v=rgb[Math.floor(rgb.length*(kind==='brow'?.25:.5))];
  return '#'+v.map(n=>n.toString(16).padStart(2,'0')).join('');
 }
 const root=points[10];
 const samples=[.19,.32,.45].flatMap(r=>[-.45,0,.45].map(k=>({x:root.x+k*d,y:root.y-r*d})));
 const colors={skin:color([50,280,101,330],.065,'skin'),brow:color([105,334,66,296],.04,'brow')};
 const pupil=[468,473].flatMap(i=>[-1,1].map(s=>({x:points[i].x+s*.052*d,y:points[i].y})));
 points=points.concat(samples,pupil);
 const n=points.length;
 // Require repeated evidence away from the skin tone and bright backgrounds.
 const rgb=hex=>[1,3,5].map(i=>parseInt(hex.slice(i,i+2),16));
 const difference=(a,b)=>Math.hypot(...rgb(a).map((v,i)=>v-rgb(b)[i]));
 const hair=samples.map((_,i)=>color([n-4-samples.length+i],.05,'hair'))
  .filter(v=>v&&colors.skin&&difference(v,colors.skin)>68&&rgb(v)[1]<200);
 const matches=v=>hair.filter(x=>difference(v,x)<45).length;
 hair.sort((a,b)=>matches(b)-matches(a));
 if(hair.length&&matches(hair[0])>=3)colors.hair=hair[0];
 colors.iris=color([n-4,n-3,n-2,n-1],.014,'iris');
 return Object.fromEntries(Object.entries(colors).filter(([,v])=>v));
}
