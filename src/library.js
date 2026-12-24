/* Human Studio Community · © 2026 Bui Cong Nguyen · SolluxLabs.com
 * SPDX-License-Identifier: MPL-2.0 */
// More outfits, from a site of their own: https://github.com/buicongnguyen/human-studio-outfits
// The list is read when its place on the page comes into view, and an outfit is downloaded when somebody wants it.
// It then stays on this device, so it also opens without a connection.
import {readOutfit} from './garments.js';

const local=()=>typeof location!=='undefined'&&['127.0.0.1','localhost'].includes(location.hostname);
export const LIBRARY=local()?'library/':'https://buicongnguyen.github.io/human-studio-outfits/';
const NAME=/^library:([a-z0-9][a-z0-9-]{0,39})$/,MOST=8e6;
/** The name of a library outfit in a saved look, or null. */
export const libraryId=outfit=>NAME.exec(typeof outfit==='string'?outfit:'')?.[1]??null;
export function readList(data){
 if(data?.format!=='hs-outfits/1'||!Array.isArray(data.outfits))throw Error('Invalid outfit list');
 return data.outfits.filter(o=>typeof o?.id==='string'&&libraryId('library:'+o.id)&&['female','male','both'].includes(o.family)&&typeof o.label==='string'&&o.label.length<60&&/^[a-f0-9]{8,64}$/.test(o.hash)&&o.bytes>0&&o.bytes<MOST)
  .slice(0,200).map(({id,label,family,bytes,hash})=>({id,label,family,bytes,hash,picture:LIBRARY+id+'.webp?v='+hash.slice(0,8)}));
}
let listing;
export const outfitList=()=>listing??=fetch(LIBRARY+'library.json',{cache:'no-cache'}).then(r=>{if(!r.ok)throw Error('Outfit list');return r.json()}).then(readList).catch(e=>{listing=null;throw e});

const store=async()=>{try{return await caches.open('outfits')}catch{return null}};
const key=id=>LIBRARY+id+'.outfit';
/** Which outfits are on this device already. */
export async function kept(){
 const box=await store();if(!box)return new Set();
 return new Set((await box.keys()).map(r=>/([a-z0-9-]+)\.outfit$/.exec(r.url)?.[1]));
}
async function open(response,id){
 const file=await response.arrayBuffer();
 if(file.byteLength>MOST)throw Error('Outfit too large');
 const data=new Uint8Array(await new Response(new Blob([file]).stream().pipeThrough(new DecompressionStream('gzip'))).arrayBuffer());
 return [readOutfit(data,id),file];
}
/** One outfit for a woman or a man. What was kept is used first. A new version in the list replaces it. */
export async function fetchOutfit(id,family){
 const fits=outfit=>{const f=outfit.meta.family;if(f!=='both'&&f!==family)throw Error('Outfit for another character');return outfit};
 const box=await store(),old=await box?.match(key(id)).catch(()=>null),row=listing&&(await listing.catch(()=>[])).find(o=>o.id===id);
 if(old&&(!row||old.headers.get('x-hash')===row.hash))try{return fits((await open(old,id))[0])}catch(e){if(e.message==='Outfit for another character')throw e}
 const response=await fetch(key(id)+(row?'?v='+row.hash.slice(0,8):''));
 if(!response.ok)throw Error('Outfit '+id);
 const [outfit,file]=await open(response,id);
 // Without room on the device the outfit is worn all the same.
 try{await box?.put(key(id),new Response(file,{headers:{'content-type':'application/octet-stream','x-hash':row?.hash||''}}))}catch{}
 return fits(outfit);
}

/** The cards. `wear(outfit)` puts one on and is awaited, `family()` is who stands there now. */
export function libraryPanel({box,note,family,worn,wear}){
 const cards=new Map();let ready=false;
 const say=text=>{note.textContent=text;note.hidden=!text};
 function sync(){
  const who=family(),now=libraryId(worn());
  for(const [id,{button,row}] of cards){button.hidden=row.family!=='both'&&row.family!==who;button.setAttribute('aria-pressed',id===now)}
 }
 async function mark(){const have=await kept();for(const [id,{button,size}] of cards){button.classList.toggle('kept',have.has(id));size.hidden=have.has(id)}}
 async function fill(){
  if(ready)return;ready=true;say('Loading more outfits…');
  try{
   for(const row of await outfitList()){
    const button=document.createElement('button'),image=document.createElement('img'),text=document.createElement('span'),size=document.createElement('small');
    image.src=row.picture;image.alt='';image.loading='lazy';image.decoding='async';image.width=160;image.height=200;
    text.textContent=row.label;size.textContent=(row.bytes/1e6).toFixed(1)+' MB';
    button.append(image,text,size);box.append(button);cards.set(row.id,{button,row,size});
    button.onclick=async()=>{button.setAttribute('aria-busy','true');try{await wear(libraryId(worn())===row.id?null:'library:'+row.id)}finally{button.removeAttribute('aria-busy');sync();mark()}};
   }
   say('');sync();mark();
  }catch(e){
   console.error(e);ready=false;say('');note.hidden=false;
   const again=document.createElement('button');again.textContent='Try again';again.onclick=fill;note.append('More outfits could not load. ',again);
  }
 }
 // Nothing is asked from the other site before somebody comes to this part of the page.
 new IntersectionObserver((rows,seen)=>{if(rows.some(r=>r.isIntersecting)){seen.disconnect();fill()}},{rootMargin:'200px'}).observe(box.parentElement);
 return {sync};
}
