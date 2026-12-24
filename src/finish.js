/* Human Studio Community · © 2026 Bui Cong Nguyen · SolluxLabs.com
 * SPDX-License-Identifier: MPL-2.0 */
import {Color,MathUtils,TextureSource} from 'three';
import {levelSeams} from './seams.js';

// The bundled skin maps use the same layout at 1K and 2K, independent of
// outfit and body type. Work in source sRGB, before applying portrait tints.
// Sample paired inner patches, not an average of skin, clothing and shadow.
function patch(data,w,h,x,y){
 const mid=[[],[],[]];
 const i0=Math.round(x*w),j0=Math.round(y*h),d=Math.max(2,Math.round(w*.012));
 for(let j=j0-d;j<=j0+d;j+=2)for(let i=i0-d;i<=i0+d;i+=2){
   const k=4*(j*w+i);
   if(data[k+3]<244||data[k+1]<16||data[k+1]>247)continue;
   for(let c=0;c<3;c++)mid[c].push(data[k+c]);
 }
 if(mid[0].length<6)return null;
 return mid.map(row=>row.sort((a,b)=>a-b)[row.length>>1]);
}
export function skinLift(data,w,h){
 const arms=[],legs=[];
 for(const side of [0,1]){
   const x=u=>side ? .762-u : u;
   arms.push(patch(data,w,h,x(.158),.174),patch(data,w,h,x(.12),.184));
   legs.push(patch(data,w,h,x(.216),.644),patch(data,w,h,x(.188),.77));
 }
 const all=[...arms,...legs];
 if(all.some(p=>!p))return null;
 const center=rows=>[0,1,2].map(i=>{
   const samples=rows.map(p=>p[i]).sort((a,b)=>a-b);
   return (samples[1]+samples[2])/2;
 });
 const arm=center(arms),leg=center(legs);
 if(leg[1]>=arm[1]-3||arm[1]>leg[1]*1.45)return null;
 return leg.map((v,i)=>MathUtils.clamp((arm[i]-v)*.94,0,Math.min(v*.32,36)));
}
const ramp=MathUtils.smoothstep;
// Mirror the leg islands. The wedge between the thighs contains the mouth
// and ear UVs, and the sole and hand islands start just beneath the calves.
export function legMask(u,v){
 const x=Math.min(u,.762-u);
 if(v<.49||v>.853||x<.10||u>=.637)return 0;
 const inner=.381-Math.max(0,v-.613)*.6;
 return ramp(x,.10,.127)*(1-ramp(x,inner,inner+.024))*
   ramp(v,.49,.621)*(1-ramp(v,.81,.853))*(1-ramp(u,.626,.637));
}
export function balanceSkin(ctx,w,h){
 const sample=ctx.canvas.ownerDocument.createElement('canvas');
 sample.width=sample.height=256;
 const thumb=sample.getContext('2d',{willReadFrequently:true});
 if(!thumb)return false;
 thumb.drawImage(ctx.canvas,0,0,256,256);
 const lift=skinLift(thumb.getImageData(0,0,256,256).data,256,256);
 sample.width=sample.height=1;
 if(!lift)return false;
 const x=Math.floor(.098*w),y=Math.floor(.489*h);
 const part=ctx.getImageData(x,y,Math.ceil(.567*w),Math.ceil(.365*h));
 const bytes=part.data;
 const response=Float32Array.from({length:256},(_,v)=>ramp(v,0,56)*(1-ramp(v,212,255)));
 for(let j=0;j<part.height;j++)for(let i=0;i<part.width;i++){
   const t=legMask((i+x)/w,(j+y)/h);
   if(!t)continue;
   const k=4*(j*part.width+i);
   for(let c=0;c<3;c++){
     const v=bytes[k+c];
     bytes[k+c]+=t*lift[c]*response[v];
   }
 }
 ctx.putImageData(part,x,y);
 return true;
}

// Roll off baked white streaks on the grayscale cards. Leave fine strands,
// dark roots, transparency and user-selected pigment alone.
const shoulder=Uint8ClampedArray.from({length:256},(_,i)=>{
 const d=Math.max(0,i-119);
 return i-.74*d*d/(d+85);
});
export function softenHair(data){
 for(let i=0;i<data.length;i+=4){
   if(!data[i+3])continue;
   for(let c=i;c<i+3;c++)data[c]=shoulder[data[c]];
 }
}

// Hidden pixels between the strands are black in the source images. Smaller mip
// levels mix them in, which darkens the edges of distant hair. Give them the
// average color of the hair around them. Their opacity stays 0.
export function spreadHair(data,w,h){
 const levels=[8,64,Math.max(w,h)].map(size=>{
   const across=Math.ceil(w/size),sums=new Float64Array(across*Math.ceil(h/size)*4);
   for(let y=0,i=0;y<h;y++)for(let x=0;x<w;x++,i+=4){
     const a=data[i+3];if(!a)continue;
     const k=4*(Math.floor(y/size)*across+Math.floor(x/size));
     sums[k]+=data[i]*a;sums[k+1]+=data[i+1]*a;sums[k+2]+=data[i+2]*a;sums[k+3]+=a;
   }
   return {size,across,sums};
 });
 for(let y=0,i=0;y<h;y++)for(let x=0;x<w;x++,i+=4){
   if(data[i+3])continue;
   for(const {size,across,sums} of levels){
     const k=4*(Math.floor(y/size)*across+Math.floor(x/size));
     if(!sums[k+3])continue;
     for(let c=0;c<3;c++)data[i+c]=sums[k+c]/sums[k+3];
     break;
   }
 }
}
// A closed bitmap or an empty canvas gives its memory back at once. Phones
// have a small budget for canvases, and collect old ones late.
export function releaseImage(image){
 if(!image)return;
 if(image.close)image.close();
 else if(image.getContext)image.width=image.height=1;
}

// Once per visible outfit, before the first GPU upload. Reuse the texture
// object so the head, arms and legs continue sharing one skin texture.
const finished=new WeakSet();
function finishMap(material,body){
 const map=material.map,hair=!body;
 const image=map?.image;
 if(!image||finished.has(map.source)||map.flipY||image.width<256||image.width>2048||
    image.width!==image.height||typeof document==='undefined')return;
 const {width:w,height:h}=image;
 const canvas=document.createElement('canvas');
 canvas.width=w;canvas.height=h;
 try{
   const ctx=canvas.getContext('2d',{willReadFrequently:true});
   if(!ctx)return;
   ctx.drawImage(image,0,0);
   if(hair){
     const pixels=ctx.getImageData(0,0,w,h);
     softenHair(pixels.data);spreadHair(pixels.data,w,h);
     // A canvas drops the color of clear pixels. Hand the bytes over directly.
     const next=map.clone();
     next.isDataTexture=true;next.source=new TextureSource({data:pixels.data,width:w,height:h});
     next.needsUpdate=true;material.map=next;
     finished.add(next.source);map.dispose();image.close?.();
     return;
   }
   const lifted=balanceSkin(ctx,w,h);
   const {position,uv}=body.attributes,y=Math.floor(h/2);
   const legs=ctx.getImageData(0,y,w,h-y);
   // The lower half of the map holds both legs and both feet.
   const half={position:position.array,uv:uv.array.map((v,i)=>i%2?2*v-y/h*2:v),index:body.index.array};
   if(levelSeams(legs.data,w,h-y,half))ctx.putImageData(legs,0,y);
   else if(!lifted)return;
   map.image=canvas;
   map.needsUpdate=true;
   finished.add(map.source);
   image.close?.();
 }catch(e){
   // Canvas readback may be unavailable in a privacy-restricted browser.
   if(e.name!=='SecurityError')throw e;
 }finally{
   if(map.image!==canvas)canvas.width=canvas.height=1;
 }
}
// A file cannot hold a tint above 1, which a photo lighter than the model needs.
// Put it into the skin map of the disposable export rig instead.
export function bakeSkinTint(model){
 const maps=new Map(),done=new Set();
 for(const name of ['mesh_head','mesh_body']){
   const material=model.getObjectByName(name)?.material;
   if(!material?.color||done.has(material))continue;
   done.add(material);
   const {color,map}=material;
   if(Math.max(color.r,color.g,color.b)<=1)continue;
   if(map?.image&&!maps.has(map.source))maps.set(map.source,tinted(map,color));
   const next=maps.get(map?.source);
   if(next){material.map=next;color.set(0xffffff)}
   else for(const c of 'rgb')color[c]=Math.min(1,color[c]);
 }
}
function tinted(map,color){
 const {width,height}=map.image,canvas=document.createElement('canvas');
 canvas.width=width;canvas.height=height;
 const ctx=canvas.getContext('2d',{willReadFrequently:true});
 ctx?.drawImage(map.image,0,0);
 const pixels=ctx?.getImageData(0,0,width,height);
 if(!pixels?.data)return null;
 const c=new Color(),curve=[...'rgb'].map(k=>Uint8ClampedArray.from({length:256},(_,v)=>{
   c.set(0).setRGB(v/255,0,0,'srgb');c.r=Math.min(1,c.r*color[k]);
   return Math.round(255*c.convertLinearToSRGB().r);
 }));
 const data=pixels.data;
 for(let i=0;i<data.length;i+=4)for(let k=0;k<3;k++)data[i+k]=curve[k][data[i+k]];
 ctx.putImageData(pixels,0,0);
 const next=map.clone();next.source=new TextureSource(canvas);
 return next;
}
export function finishLook(actor){
 const hair=actor.model.children.find(m=>m.name.startsWith('mesh_hair-'));
 const body=actor.model.getObjectByName('mesh_body');
 if(hair)finishMap(hair.material);
 const exposed=actor.model.children.some(m=>/^mesh_(?:shorts-denim|base-shorts)$/.test(m.name));
 if(!actor.clay&&!actor.android&&(exposed||actor.costume&&actor.designed)){
   finishMap(body.material,body.geometry);
 }
}

