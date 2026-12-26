/* Human Studio Community · © 2026 Bui Cong Nguyen · SolluxLabs.com
 * SPDX-License-Identifier: MPL-2.0 */
// Whole trousers for below a coat that hangs. The outfits come without the part their coat hides, and once the coat
// moves, that hole would show. Made from the published outfits by tools/costume/trousers.mjs.
import {unpack} from './body.js';
import {readOutfit} from './garments.js';
import {isLong} from './hanging.js';
import {wants} from './detail.js';
let whole;
// The trousers in that file. A kimono that is cut short, for karate, is a jacket and does not hang.
const made=/^(rehmanpolanski_viking_pants|toigo_wool_pants)$/,over=p=>isLong(p.name)&&!(p.slot==='top'&&/kimono/.test(p.name));
/** The outfit with its trousers completed, one of ours or one from the library. Picture and colour stay the ones of the outfit. */
export async function withTrousers(outfit,{fine=true,file=''}={}){
 // In a still file nothing hangs, and the coat covers what it always covered.
 if(!fine||file==='still'||!wants('cloth')||!outfit.parts.some(over)||!outfit.parts.some(p=>made.test(p.name)))return outfit;
 whole??=unpack('trousers.outfit').then(d=>readOutfit(d,'trousers').parts);let parts;
 // Without a connection the person opens all the same, as it was published. The next one asks again.
 try{parts=await whole}catch(err){whole=undefined;console.error('trousers',err);return outfit}
 return {...outfit,parts:outfit.parts.map(p=>{const w=parts.find(w=>w.name===p.name);if(!w)return p;const {on,share,offset,bone,weight,owner,uv,points,vertices}=w;
  // Each outfit hides another part of them in its boots. One that is not known here gets what all of them have.
  const known=w.low.some(([who])=>who.includes(outfit.meta.id)),mine=(who,i)=>known?who.includes(outfit.meta.id):!i;
  let at=0;const index=Uint16Array.from(w.low.flatMap(([who,n],i)=>{const own=w.index.subarray(at,at+=n);return mine(who,i)?[...own]:[]}));
  return {...p,on,share,offset,bone,weight,owner,uv,index,points,vertices,indices:index.length}})};
}
