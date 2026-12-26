/* Human Studio Community · Original code © 2026 Bui Cong Nguyen · SolluxLabs.com
 * SPDX-License-Identifier: MPL-2.0
 * This Source Code Form is subject to the terms of the Mozilla Public
 * License, v. 2.0. If a copy of the MPL was not distributed with this
 * file, You can obtain one at https://mozilla.org/MPL/2.0/. */
import {glasses,frames} from './glasses.js';
import {routine} from './actions.js';
import {weapons} from './weapons.js';
import {wardrobe,row,bodies} from './catalog.js';
import {costumesFor} from './costumes.js';
import {libraryId} from './library.js';
import {readDesign} from './design.js';
import {streaks} from './streaks.js';
import {codes,readBuild} from './body.js';
import {validate} from './motion.js';
import {readPortrait} from './face-measure.js';
import {readFace} from './face-shape.js';
import {readFit} from './fit/saved.js';
import {readFeeling} from './feelings.js';
import {readComplexion} from './fine-skin.js';

export function readStyle(style,id){
 if(!style||typeof style!=='object'||Array.isArray(style))throw Error('Invalid style');
 const result={};
 for(const [key,color] of Object.entries(style)){
  if(key==='portrait'){
   result.portrait=readPortrait(color);continue;
  }
  if(key==='face'){
   const face=readFace(color);
   if(Object.keys(face).length)result.face=face;
   continue;
  }
  if(key==='complexion'){
   const skin=readComplexion(color);
   if(Object.keys(skin).length)result.complexion=skin;
   continue;
  }
  if(key==='fit'&&id==='c06'){result.fit=readFit(color);continue}
  // Human is the default and is not stored. Only some characters have another body.
  if(key==='bodyMode'&&(color==='human'||bodies[id]?.includes(color))){
   if(color!=='human')result.bodyMode=color;
   continue;
  }
  if(key==='footwear'&&color==='bare'&&row(id)?.family==='female'&&style.outfit==='tank'){
   result.footwear=color;continue;
  }
  if(key==='glasses'&&typeof color==='string'&&Object.hasOwn(glasses,color)){result.glasses=color;continue}
  if(key==='frame'&&Object.values(frames).includes(color)){result.frame=color;continue}
  // The design of an outfit stays when another one is worn.
  if(key==='design'){result.design=readDesign(color);continue}
  if(key==='outfit'&&libraryId(color)){result.outfit=color;continue}
  if(key==='variant'&&typeof color==='string'&&Object.hasOwn(costumesFor(row(id)?.family)[style.outfit]?.colors||{},color)){result.variant=color;continue}
  if(key==='outfit'&&color==='mine'&&style.design){result.outfit=color;continue}
  if(key==='streak'&&typeof color==='string'&&Object.hasOwn(streaks,color)){result.streak=color;continue}
  if(key==='swing'&&Number.isFinite(color)&&color>=0&&color<=100){result.swing=Math.round(color);continue}
  if(key==='outfit'&&typeof color==='string'&&Object.hasOwn(costumesFor(row(id)?.family),color)){result.outfit=color;continue}
  if(['haircut','outfit'].includes(key)&&typeof color==='string'&&
    Object.hasOwn(wardrobe[row(id)?.family||'female'][key],color)){result[key]=color;continue}
  if(!['hair','streakColor','shirt','bottom','skin','iris','lips','blush'].includes(key)||typeof color!=='string'||!/^#[a-f0-9]{6}$/i.test(color))
   throw Error('Invalid tint');
  result[key]=color;
 }
 return result;
}
export function withMode(style,mode){
 const {bodyMode,...rest}=style;
 return mode&&mode!=='human'?{...rest,bodyMode:mode}:rest;
}
// A link can ask for a body for one visit, like ?body=android#a06. Only known words count.
export function linkedMode(id,search){
 const mode=new URLSearchParams(search).get('body');
 return bodies[id]&&['human',...bodies[id]].includes(mode)?mode:null;
}
export function savedStyle(id){
 try{return readStyle(JSON.parse(localStorage.getItem('look-'+id)),id)}catch{return {}}
}
/** A movement of the visitor in a project: its name, the name and the fingerprint of its file, and the part that is shown. The movement
 *  itself is only there when somebody asked for it. */
function readMovement(m){
 const {name,file,print,index,from,to,loop,data}=m??{};
 if(file!==undefined&&(typeof file!=='string'||file.length>120)||typeof name!=='string'||!name||name.length>60||!/^[0-9a-f]{16}$/.test(print)||!Number.isInteger(index)||index<0||index>59||![from,to].every(v=>Number.isFinite(v)&&v>=0&&v<=120)||from>=to||typeof loop!=='boolean'||
  data!==undefined&&(typeof data!=='string'||data.length>5.6e6||!/^[A-Za-z0-9+/]+={0,2}$/.test(data)))throw Error('Invalid movement');
 return {name,...(file&&{file}),print,index,from,to,loop,...(data===undefined?{}:{data})};
}
export function project(data){
 if(data?.format!=='hs-project/1'||!codes.includes(data.id)||
   (!routine(data.move)||routine(data.move).own)&&!['Still','TPose','Idle','Walk','Run','Skip','LookAround','Talk','SitIdle','Wave','Sing','Sway','Reach'].includes(data.move)||
   !Number.isFinite(data.gaze)||Math.abs(data.gaze)>.22||
   !Number.isFinite(data.time)||data.time<0||data.time>4)throw Error('Invalid project');
 if(data.contact!==undefined&&typeof data.contact!=='boolean')throw Error('Invalid contact');
 if(data.weapon!==undefined&&!weapons.includes(data.weapon))throw Error('Invalid weapon');
 const feeling=readFeeling(data.feeling);
 return {...(feeling&&{feeling}),...(data.movement===undefined?{}:{movement:readMovement(data.movement)}),...(data.weapon===undefined?{}:{weapon:data.weapon}),...(data.contact===undefined?{}:{contact:data.contact}),format:data.format,id:data.id,style:readStyle(data.style,data.id),
  shape:readBuild({format:'hs-body/1',shape:data.shape},data.id),move:routine(data.move)?.id??data.move,gaze:data.gaze,time:data.time,
  keys:validate({format:'hs-motion/1',keys:data.keys}).keys};
}
