/* Human Studio Community · Original code © 2026 Bui Cong Nguyen · SolluxLabs.com
 * SPDX-License-Identifier: MPL-2.0
 * This Source Code Form is subject to the terms of the Mozilla Public
 * License, v. 2.0. If a copy of the MPL was not distributed with this
 * file, You can obtain one at https://mozilla.org/MPL/2.0/. */
import * as T from 'three';
import {clamp,rgb,luma} from './palette.js';

const mix=(a,b,t)=>a+(b-a)*t;
// The editor light multiplies the skin map and adds a small gloss, both in linear light.
// Undo that in the same space. A fixed sRGB offset would lift and gray dark skin.
// Measured on A06 under the editor light. The upper lip faces down, the lower lip faces up.
const response={
 skin:{gain:[1.299,1.393,1.492],gloss:[.0142,.008,.0071]},
 upper:{gain:[1.726,1.696,1.649],gloss:[.0028,.0023,.0018]},
 lower:{gain:[1.11,1.148,1.183],gloss:[.0117,.0115,.0101]}
};
export function unlit(color,{gain,gloss}){
 const light=new T.Color(...color.map(v=>v/255)).convertSRGBToLinear().toArray();
 return new T.Color(...light.map((v,k)=>Math.max(0,gain[k]*v-gloss[k]))).convertLinearToSRGB().toArray().map(v=>255*v);
}
function ramp(t){
 t=clamp(t);return t*t*(3-2*t);
}
function relief(patch,x,y){
 if(!patch)return 0;
 const {n,values}=patch;
 const u=(x+1)*(n-1)*.5,v=(y+1)*(n-1)*.5,a=Math.floor(u),b=Math.floor(v),i=b*n+a;
 if(a<0||b<0||a>=n-1||b>=n-1)return 0;
 return mix(mix(values[i],values[i+1],u-a),mix(values[i+n],values[i+n+1],u-a),v-b);
}
// The color of each channel after the fit, for the 256 levels of the skin map.
function curve({skin},amount){
 // The skin atlas already has diffuse shading. Preserve it with the same
 // per-channel curve across every island (including the neck and ears).
 // Reserve room for highlights without clipping just the red channel.
 const diffuse=unlit(skin,response.skin);
 const exposure=Math.min(1,251/Math.max(...diffuse));
 const full=[237,191,166].map((base,k)=>{
  const level=clamp(diffuse[k]*exposure/base,.08,1.55);
  return Uint8ClampedArray.from({length:256},(_,v)=>{
   const t=v*level;
   return t<241?t:241+14*(1-Math.exp((241-t)/14));
  });
 });
 return {full,exposure,table:amount===1?full:full.map(channel=>channel.map((v,i)=>mix(i,v,amount)))};
}
// These UV anchors belong to Community A06, not arbitrary imported models.
// Coordinates are in the upright face plane relative to the eye midpoint.
export function skinMap(data,w,h,p,look){
 if(w!==2048||h!==2048)throw Error('Unrecognized A06 skin map');
 const {amount,makeup,detail,patches}=look;
 const skin=p.skin;
 const {full,table,exposure}=curve(p,amount);
 const lips={upper:unlit(p.upper,response.upper),lower:unlit(p.lower,response.lower)};
 // This lip rectangle does not overlap the other masks. Keep its original pixels
 // for intermediate settings only, not a second copy of the entire skin atlas.
 const lipStart=4*((1058-48)*w+1716+114),stride=65*4;
 const original=amount>0&&amount<1?new Uint8ClampedArray(97*stride):null;
 if(original)for(let row=0;row<97;row++){
  const start=lipStart+row*w*4;
  original.set(data.subarray(start,start+stride),row*stride);
 }
 const endpoints=new Uint8ClampedArray(2);
 for(let i=0;i<data.length;i+=4){
  data[i]=table[0][data[i]];data[i+1]=table[1][data[i+1]];data[i+2]=table[2][data[i+2]];
 }
 for(let x=-166;x<=166;x++)for(let y=-152;y<=181;y++){
  const i=4*((1058-x)*w+1716+y);
  const a=Math.abs(x),side=x<0?'left':'right';
  function region(name,tint,u,v){
   const weight=ramp(1-u*u-v*v);if(!weight)return;
   const texture=relief(patches[name],u,v)*detail*1.65;
   for(let k=0;k<3;k++)data[i+k]+=weight*(texture+amount*clamp(p[tint][k]-skin[k],-55,55));
  }
  if(y>28)region(side,'cheek',(a-99)/67,(y-78)/50);
  if(y<-25)region('forehead','forehead',x/120,(y+88)/62);
  if(a<28&&y>0)region('nose','nose',x/27,(y-47)/44);
  if(y>=114&&y<179&&a<49){
   const t=a/48,seam=140+1.5*t,upper=y<seam;
   const edge=upper?17+5*Math.exp(-(((a-12)/10)**2)):33;
   const weight=ramp((1-(t*t+((y-seam)/edge)**2))/.48);
   if(!weight)continue;
   const key=upper?'upper':'lower',target=p[key];
   const base=upper?[189,97,86]:[215,123,110];
   const texture=relief(patches[key],x/42,(y-seam+(upper?9:-13))/(upper?9:13))*detail;
   for(let k=0;k<3;k++){
    const change=lips[key][k]*exposure-full[k][base[k]];
    const pigment=(target[k]-luma(target))*.32-7;
    const accent=texture+makeup*pigment;
    if(original){
     // Vary color exactly once. Detail and makeup are present at both ends.
     const v=original[(48-x)*stride+4*(y-114)+k];
     endpoints[0]=v+weight*accent;
     endpoints[1]=full[k][v]+weight*(change*.82+accent);
     data[i+k]=mix(endpoints[0],endpoints[1],amount);
    }else data[i+k]+=weight*(amount*change*.82+accent);
   }
  }
  if(makeup&&a>31&&a<125&&y<8&&y>-39){
   const t=(a-78)/41,arc=y+6-10*t*t+2*t;
   const liner=ramp((1-t*t)/.27)*ramp(1-Math.abs(arc)/4);
   const shade=ramp(1-t*t-((arc+10)/18)**2);
   for(let k=0;k<3;k++){
    const shadow=clamp(p.shadow[k]-skin[k],-100,0);
    data[i+k]=mix(data[i+k]+shadow*.54*shade*makeup,p.liner[k],.78*liner*makeup);
   }
  }
 }
}
export function irisMap(data,w,h,p,{amount}){
 if(w!==512||h!==512)throw Error('Unrecognized A06 iris map');
 for(const [cx,cy] of [[360.5,152.5],[147.5,363.5]]){
  for(let x=-58;x<=58;x++)for(let y=-58;y<=58;y++){
   const r=Math.hypot(x,y),alpha=amount*ramp((r-20)/6)*ramp((58-r)/7);
   if(!alpha)continue;
   const i=4*((cy+y-.5)*w+cx+x-.5);
   const light=.3*data[i]+.6*data[i+1]+.1*data[i+2];
   const striation=clamp((light-38)*.9,-28,65);
   for(let k=0;k<3;k++)data[i+k]=mix(data[i+k],p.iris[k]+striation,alpha);
  }
 }
}
function browMap(data,w,h,p,{density,contrast,amount},base){
 const factor=.76+density*.34+contrast*.28;
 for(let i=0;i<data.length;i+=4){
  const l=data[i];
  for(let k=0;k<3;k++)data[i+k]=mix(l*base[k],p.brow[k]+.54*(l-86),amount);
  data[i+3]*=mix(1,factor,amount);
 }
}
function hairMap(data,w,h,p,{amount},base){
 const ramp=[0,1,2].map(k=>Uint8ClampedArray.from({length:256},(_,v)=>{
  const pigment=v<140?mix(p.root[k],p.hair[k],clamp((v-77)/63)):mix(p.hair[k],p.shine[k],.72*clamp((v-140)/68));
  return mix(v*base[k],pigment+.19*(v-140),amount);
 }));
 for(let i=0;i<data.length;i+=4){
  if(!data[i+3])continue;
  const v=data[i];
  for(let k=0;k<3;k++)data[i+k]=ramp[k][v];
 }
}
const maps={
 skin:[skinMap,'skin cheek forehead nose upper lower liner shadow'],
 eyes:[irisMap,'iris'],brow:[browMap,'brow'],hair:[hairMap,'root hair shine']
};
// Redraw the previous map in place: a second 2048 px canvas is 16 MB on a phone.
function bake(part,type,p,look,old){
 const src=part.map,canvas=old?.image||document.createElement('canvas');
 const {width,height}=src.image;
 if(!old){canvas.width=width;canvas.height=height}
 // The lite character has the same skin map at half the size. Paint it at full size.
 const large=type==='skin'&&width===1024&&height===1024,w=large?2048:width,h=large?2048:height;
 const sheet=large?document.createElement('canvas'):canvas;
 if(large)sheet.width=sheet.height=2048;
 const ctx=sheet.getContext('2d',{willReadFrequently:true});
 ctx.clearRect(0,0,w,h);
 if(src.isDataTexture)ctx.putImageData(new ImageData(src.image.data,w,h),0,0);
 else ctx.drawImage(src.image,0,0,w,h);
 const image=ctx.getImageData(0,0,w,h);
 if(!image?.data)return null;
 const base=part.tint.clone().convertLinearToSRGB().toArray();
 maps[type][0](image.data,w,h,p,look,base);
 ctx.putImageData(image,0,0);
 if(large){
  const small=canvas.getContext('2d');small.clearRect(0,0,width,height);
  small.imageSmoothingQuality='high';small.drawImage(sheet,0,0,width,height);sheet.width=sheet.height=1;
 }
 if(old){old.needsUpdate=true;return old}
 // Do not clone Texture and assign .image: clones share the source.
 const tex=new T.CanvasTexture(canvas);
 for(const k of ['flipY','colorSpace','wrapS','wrapT','minFilter','magFilter','channel','anisotropy'])tex[k]=src[k];
 tex.name='Portrait '+type;
 return tex;
}
function discard(tex){
 tex.dispose();tex.image.width=tex.image.height=1;
}
export function restoreMaps(a,release=false){
 for(const {material,map} of a.parts)material.map=map;
 if(release){
  for(const entry of Object.values(a.baked||{}))discard(entry.tex);
  a.baked={};
 }
}
function pigments(look){
 const p=Object.fromEntries(Object.entries({...look.palette,...look.overrides}).map(([k,v])=>[k,rgb(v)]));
 // A skin override should preserve measured regional offsets, not leave
 // the old cheeks superimposed on the new base.
 if(look.overrides.skin){
  const old=rgb(look.palette.skin);
  for(const k of ['cheek','nose','forehead'])if(!look.overrides[k]){
   p[k]=p[k].map((v,i)=>v+p.skin[i]-old[i]);
  }
 }
 return p;
}
// What the middle of the cheek becomes. Presets are painted relative to it.
export function skinTone(base,look){
 const p=pigments(look),{table}=curve(p,look.amount);
 return base.map((v,k)=>clamp(table[k][v]+look.amount*clamp(p.cheek[k]-p.skin[k],-55,55),1,255));
}
export function applyAppearance(a,look){
 const p=pigments(look),cache=a.baked??={};
 for(const part of a.parts){
  const {o,material,map,tint}=part;
  const type=/^mesh_(head|body)$/.test(o.name)?'skin':o.name==='mesh_eyes'?'eyes':
   o===a.hair?'hair':o.name.startsWith('mesh_brows-')?'brow':null;
  if(!type||!map)continue;
  const keepEyes=type==='eyes'&&!look.hasIris&&!look.overrides.iris;
  const keepHair=type==='hair'&&!look.hasHair&&!['root','hair','shine'].some(k=>look.overrides[k]);
  if(keepEyes||keepHair||!look.amount&&(type!=='skin'||!look.makeup&&!look.detail)){
   material.map=map;material.color.copy(tint);continue;
  }
  const key=[look.amount,...maps[type][1].split(' ').map(k=>p[k]),...(type==='skin'?[look.detail,look.makeup]:[])].join('/');
  const entry=cache[type];
  if(entry?.look!==look||entry.key!==key){
   const tex=bake(part,type,p,look,entry?.tex);
   if(!tex)continue; // The browser does not let us read a canvas.
   cache[type]={key,tex,look};
  }
  material.map=cache[type].tex;material.color.set(0xffffff);
 }
 if(a.fringe){
  const hair=a.parts.find(part=>part.o===a.hair);
  const strength=hair.material.map===hair.map?0:look.amount;
  const pigment=new T.Color(...p.hair.map(v=>v/255)).convertSRGBToLinear();
  a.fringe.material.color.copy(hair.tint).lerp(pigment,strength).multiplyScalar(mix(.46,.85,strength));
 }
}
