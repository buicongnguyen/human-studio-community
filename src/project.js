/* Human Studio Community · Original code © 2026 Bui Cong Nguyen · SolluxLabs.com
 * SPDX-License-Identifier: MPL-2.0
 * This Source Code Form is subject to the terms of the Mozilla Public
 * License, v. 2.0. If a copy of the MPL was not distributed with this
 * file, You can obtain one at https://mozilla.org/MPL/2.0/. */
import {routine} from './club.js';
import {wardrobe,row,shells} from './catalog.js';
import {codes,readBuild} from './body.js';
import {validate} from './motion.js';

export function readStyle(style,id){
 if(!style||typeof style!=='object'||Array.isArray(style))throw Error('Invalid style');
 const result={};
 for(const [key,color] of Object.entries(style)){
  if(key==='portrait'){
   if(![color?.width,color?.length].every(v=>Number.isFinite(v)&&Math.abs(v)<=.065))throw Error('Invalid portrait');
   result.portrait={width:color.width,length:color.length};continue;
  }
  // Human is the default and is not stored. Only some characters have another body.
  if(key==='bodyMode'&&(color==='human'||color==='android'&&shells.includes(id))){
   if(color==='android')result.bodyMode=color;
   continue;
  }
  if(['haircut','outfit'].includes(key)&&typeof color==='string'&&
    Object.hasOwn(wardrobe[row(id)?.family||'female'][key],color)){result[key]=color;continue}
  if(!['hair','shirt','bottom'].includes(key)||typeof color!=='string'||!/^#[a-f0-9]{6}$/i.test(color))
   throw Error('Invalid tint');
  result[key]=color;
 }
 return result;
}
export function withMode(style,mode){
 const {bodyMode,...rest}=style;
 return mode==='android'?{...rest,bodyMode:mode}:rest;
}
// A link can ask for a body for one visit, like ?body=android#a06. Only known words count.
export function linkedMode(id,search){
 const mode=new URLSearchParams(search).get('body');
 return shells.includes(id)&&['human','android'].includes(mode)?mode:null;
}
export function savedStyle(id){
 try{return readStyle(JSON.parse(localStorage.getItem('look-'+id)),id)}catch{return {}}
}
export function project(data){
 if(data?.format!=='hs-project/1'||!codes.includes(data.id)||
   !routine(data.move)&&!['Still','TPose','Idle','Walk','Run','Skip','LookAround','Talk','SitIdle','Wave','Dance','Sing','Sway','Reach'].includes(data.move)||
   !Number.isFinite(data.gaze)||Math.abs(data.gaze)>.22||
   !Number.isFinite(data.time)||data.time<0||data.time>4)throw Error('Invalid project');
 if(data.contact!==undefined&&typeof data.contact!=='boolean')throw Error('Invalid contact');
 return {...(data.contact===undefined?{}:{contact:data.contact}),format:data.format,id:data.id,style:readStyle(data.style,data.id),
  shape:readBuild({format:'hs-body/1',shape:data.shape},data.id),move:data.move,gaze:data.gaze,time:data.time,
  keys:validate({format:'hs-motion/1',keys:data.keys}).keys};
}
