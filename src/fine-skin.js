/* Human Studio Community · © 2026 Bui Cong Nguyen · SolluxLabs.com
 * SPDX-License-Identifier: MPL-2.0 */
// Fine skin and fingernails for a grown-up, a part of natural.js. The skin stays one picture for head and body, on which the
// colors are painted as before. Here it is made calm and even, the relief loses its hard lines, and the face gets a detail
// picture with pores, shared by all women and by all men. All of it is worked out beside the page. Until it is ready, the person
// wears the skin it came with.
import {CanvasTexture,DataTexture,Float32BufferAttribute,LinearFilter,LinearMipmapLinearFilter,NoColorSpace} from 'three';
import {unpack} from './body.js';
import {releaseImage} from './finish.js';
import {forgetWith} from './leave.js';
import {wants} from './detail.js';
import {readLayout,sharp,page,moved} from './skin-layout.js';
import {handsOf} from './nails.js';
import {skinLight,ready as canDraw} from './skin-light.js';
import {send} from './renderer.js';
import {work} from './skin-work.js';
import {calmed} from './lids.js';

/** The three sliders, from 0, the skin as it came, to 100. */
export const usual={smooth:60,tone:60,glow:50};
const none={smooth:0,tone:0,glow:0};
/** What a style asks for. A style without it, like one from an older project, gets the usual skin. */
export const complexion=style=>({...usual,...style?.complexion});
/** From a file or a link: only known numbers, and nothing where it is the usual skin. */
export function readComplexion(data){
 if(!data||typeof data!=='object'||Array.isArray(data)||Object.entries(data).some(([k,v])=>!Object.hasOwn(usual,k)||!Number.isFinite(v)||v<0||v>100))throw Error('Invalid skin');
 return Object.fromEntries(Object.entries(data).map(([k,v])=>[k,Math.round(v)]).filter(([k,v])=>v!==usual[k]));
}

let layout;
const whole=()=>layout??=unpack('skin.layout').then(readLayout).catch(e=>{layout=null;throw e});
function pixels(image){
 const own=image.getContext,canvas=own?image:document.createElement('canvas'),{width,height}=image;if(!own){canvas.width=width;canvas.height=height}
 const ctx=canvas.getContext('2d',{willReadFrequently:true});if(!own)ctx?.drawImage(image,0,0);
 const all=ctx?.getImageData(0,0,width,height)?.data;if(!own)releaseImage(canvas);if(!all)throw Error('The picture cannot be read');return all;
}
// A bitmap goes to the graphics card much faster than a canvas, and it can be painted on a canvas later.
async function bitmap(data,width,height){
 const image=new ImageData(data,width,height);
 try{return await createImageBitmap(image,{premultiplyAlpha:'none',colorSpaceConversion:'none'})}catch{
  const canvas=document.createElement('canvas');canvas.width=width;canvas.height=height;canvas.getContext('2d').putImageData(image,0,0);return canvas;
 }
}
// As PNG the relief alone would make a saved file 5 MB larger.
const texture=(image,like,name)=>{const t=new CanvasTexture(image);t.userData.mimeType='image/jpeg';return Object.assign(t,{name,colorSpace:like.colorSpace,flipY:false,wrapS:like.wrapS,wrapT:like.wrapT,anisotropy:4})};
// New clothes build a person again, while the one before is still on the screen. The same skin is then copied, and not worked out
// once more: here is everybody who wears one now, with a mark of all that it was made from. The last two of those who left stay
// here too, because the picture is not the same for clothes that show the legs.
const wearers=new Set(),KEPT=2,kept=[];
const leave=k=>{releaseImage(k.start);releaseImage(k.ready)};
/** Nobody needs fine skin any more, so nothing is kept for the next one. */
export const forget=()=>{for(const k of kept.splice(0))leave(k)};
forgetWith(forget);
const mark=a=>{let h=7;for(let i=0;i<a.length;i+=388)h=Math.imul(h^(a[i]|a[i+1]<<8|a[i+2]<<16),16777619);return h>>>0};
const same=image=>createImageBitmap(image,{premultiplyAlpha:'none',colorSpaceConversion:'none'});
async function copied(name){
 const i=kept.findIndex(k=>k.name===name);if(i>=0)return kept.splice(i,1)[0];
 for(const w of wearers)if(w.name===name){const [start,ready]=w.pictures()||[];if(start)try{return {start:await same(start),ready:ready&&await same(ready)}}catch{}}// That one has just gone.
}
// Several people on one page share these pictures. The last one who leaves takes them away.
const shared=new Map();
function share(key,make){
 let e=shared.get(key);if(!e){shared.set(key,e={users:0,made:make()});e.made.catch(()=>{if(shared.get(key)===e)shared.delete(key)})}
 e.users++;let held=true;
 return {made:e.made,release(){if(!held)return;held=false;if(--e.users)return;if(shared.get(key)===e)shared.delete(key);e.made.then(m=>{m.texture.dispose();releaseImage(m.texture.image)},()=>{})}};
}
const reliefOf=(old,family,{smooth,tone,glow})=>{
 const amounts={smooth:Math.min(60,smooth),tone:0,glow:Math.min(60,smooth+tone+glow)-Math.min(60,smooth)};
 return share([family,'relief',amounts.smooth,amounts.glow,calmed.has(old)].join(),async()=>{
  // Reading a picture takes a moment, so the page gets one in between.
  await new Promise(f=>setTimeout(f));const {width:w,height:h}=old.image,data=pixels(old.image),out=await work('relief',{data,w,h,layout:await whole(),amounts},[data.buffer]);
  return {texture:texture(await bitmap(out,w,h),old,'Skin relief')};
 });
};
const detailOf=(family,small)=>share([family,'face',small].join(),async()=>{
 const fine=await work('fineFace',{K:sharp(small),male:family==='male'}),t=new DataTexture(fine.data,fine.width,fine.height);
 Object.assign(t,{name:'Skin of the face',colorSpace:NoColorSpace,magFilter:LinearFilter,minFilter:LinearMipmapLinearFilter,generateMipmaps:true,anisotropy:4,needsUpdate:true});return {texture:t};
});

export function fineSkin(actor,{kit,style}){
 const part=n=>actor.model.getObjectByName('mesh_'+n),head=part('head'),body=part('body'),base=actor.skinBase;
 if(!canDraw||!base||!head?.material.map||head.material.map!==body?.material.map||!body.material.normalMap)return;
 const male=kit.family==='male',small=!!kit.suffix,old=body.material.normalMap,light=skinLight(),mine=new Set();
 const me={name:'',pictures:()=>{const p=actor.skinPicture;return p&&p.key===me.colors&&[p.image,p.shown]}};
 let look=style||{},gone=false,busy=null,failed='',first=null,relief=null,detail=null,worn={start:'/',relief:''},pages=null;
 // Fine hair gives the head another material later. It gets the same, and with `likeSkin` before the graphics learn it.
 const tend=()=>{for(const m of new Set([head,body].map(o=>actor.materialOf(o)))){light.on(m);mine.add(m);const now=relief?.texture||old;if(m.normalMap!==now)m.normalMap=now}};
 tend();
 {const {likeSkin}=actor;actor.likeSkin=m=>{light.on(likeSkin?.(m)??m);return m}}
 const wish=()=>{
  const amounts=wants('skin')?complexion(look):none,{smooth,tone,glow}=amounts,sum=smooth+tone+glow,nails=wants('nails');
  return {amounts,sum,nails,calm:!!(smooth+tone),start:[smooth+tone?[smooth,tone,Math.min(60,sum)]:'',nails?'nails':''].join('/'),relief:sum?[Math.min(60,smooth),Math.min(60,sum)].join():''};
 };
 const word=w=>[w.start,w.relief,w.amounts.glow].join('|');
 /** Works out what is wanted and puts it on in one step. False: something else was chosen in the meantime. */
 async function wear(want){
  const skin=actor.skinPicture;if(!skin)return false;
  const colors=skin.key,{amounts,sum,nails}=want,made={};let next=relief,fine=detail,name='';
  const drop=()=>{releaseImage(made.start);releaseImage(made.ready);if(next!==relief)next?.release();if(fine!==detail)fine?.release()};
  const paint=async()=>{
   // The first picture stays in memory for the way back.
   const from=first||skin.image,{width:w,height:h}=from,data=pixels(from),paint=colors?{skin:look.skin,lips:look.lips,blush:look.blush}:null;
   const hands=nails?handsOf(body):null;name=want.start.length>1?[want.start,colors,w,h,kit.id,base,calmed.has(old),mark(data),hands?.uv.length,hands?.uv.slice(0,9)].join('|'):'';
   const twin=name&&await copied(name);if(twin){made.start=twin.start;made.ready=twin.ready;return}
   const {start,ready}=await work('skin',{data,w,h,layout:want.calm?await whole():null,amounts,person:{male,stubble:!!kit.stubble,lips:kit.lips,base},hands,look:paint},[data.buffer]);
   if(gone)return;if(start)made.start=await bitmap(start,w,h);if(ready)made.ready=await bitmap(ready,w,h);
  };
  // All three at the same time.
  if(want.relief!==worn.relief)next=want.relief?reliefOf(old,kit.family,amounts):null;
  if(!sum)fine=null;else if(!detail)fine=detailOf(kit.family,small);
  const all=await Promise.allSettled([want.start!==worn.start&&paint(),...[next,fine].map(async s=>{if(s)await send(s.texture=(await s.made).texture)})]),failed=all.find(r=>r.reason);
  if(failed||gone||actor.skinPicture.key!==colors||word(wish())!==word(want)){drop();if(failed)throw failed.reason;return false}
  if(want.start!==worn.start){
   Object.assign(me,{name,colors});const start=made.start||first;first??=skin.image;const before=skin.put(start,made.ready);if(before!==first&&before!==start)releaseImage(before);
  }
  if(next!==relief){relief?.release();relief=next;if(next)old.dispose()}
  light.set(fine?.texture,Math.min(1,sum/60),amounts.glow/50);if(fine!==detail){detail?.release();detail=fine}
  worn=want;tend();wearers.add(me);return true;
 }
 return {
  style(next){look=next||{};tend()},
  /** Gives true when there is something new to draw. */
  ready:()=>busy??=(async()=>{
   // Not before `busy` is set, also when there is nothing to do.
   let some=false;failed='';await null;
   try{
    // What was chosen while the last one was worked out comes next.
    for(let want=wish();!gone&&word(want)!==word({amounts:none,...worn})&&word(want)!==failed;want=wish())
     try{if(await wear(want)){some=true;actor.skinFault=false}else if(!actor.skinPicture)break}catch(err){failed=word(want);actor.skinFault=true;console.error('skin',err)}
   }finally{busy=null}
   return some;
  })(),
  /** About how many bytes more a saved file has. Less with a fitted face: its skin came as a large PNG. */
  bytes:()=>!worn.sum?0:look.fit?small?-3e5:-2.3e6:small?8e5:1.3e6,
  /** For a saved file: the head gets ordinary pictures of its own, because other programs know nothing of a detail picture. */
  async save(){
   if(!worn.sum||!detail||!relief)return;
   const from=actor.materialOf(head),{image}=from.map,normal=relief.texture.image,where=page(small),uv=head.geometry.attributes.uv,places=Array.from({length:uv.count},(_,i)=>moved(where,uv.getX(i),uv.getY(i))).flat(),{image:{data,width,height}}=detail.texture;
   const color=pixels(image),slopes=pixels(normal),out=await work('headPage',{pictures:{color,w:image.width,h:image.height,normal:slopes,nw:normal.width,nh:normal.height,fine:{data,width,height}},where,amounts:worn.amounts},[color.buffer,slopes.buffer]);
   if(gone)return;
   // The skin of a fitted face came as PNG, which takes ten times as much here.
   from.map.userData.mimeType='image/jpeg';
   const own=from.clone(),w=where.width,h=where.height;own.name='Skin of the head';
   pages=[texture(await bitmap(out.color,w,h),from.map,'Skin of the head'),texture(await bitmap(out.normal,w,h),old,'Relief of the head'),texture(await bitmap(out.rough,w/2,h/2),old,'Shine of the head')];
   [own.map,own.normalMap,own.roughnessMap]=pages;own.metalnessMap=own.roughnessMap;own.roughness=1;own.metalness=0;head.material=own;actor.replaceSurface(head,head);
   head.geometry.setAttribute('uv',new Float32BufferAttribute(places,2));
  },
  free(){
   gone=true;wearers.delete(me);const last=me.name&&me.pictures();
   // The pictures go to the next one, and not away with the person.
   if(last){actor.skinPicture.put(first,undefined,true);const k={name:me.name,start:last[0],ready:last[1]};if(wants('skin')||wants('nails')){kept.unshift(k);kept.splice(KEPT).forEach(leave)}else leave(k)}
   for(const m of mine)m.normalMap=old;light.set(null,0,0);relief?.release();detail?.release();relief=detail=null;
   if(first&&actor.skinPicture?.image!==first)releaseImage(first);for(const t of pages||[]){t.dispose();releaseImage(t.image)}
  }
 };
}
