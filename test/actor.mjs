/* Human Studio Community · Original code © 2026 Bui Cong Nguyen · SolluxLabs.com
 * SPDX-License-Identifier: MPL-2.0
 * This Source Code Form is subject to the terms of the Mozilla Public
 * License, v. 2.0. If a copy of the MPL was not distributed with this
 * file, You can obtain one at https://mozilla.org/MPL/2.0/. */
// Lets the tests build complete characters in Node: files come from web/, images are stand-ins.
import {readFileSync} from 'node:fs';
const load=globalThis.fetch,Plain=globalThis.Request;
export const page={requests:[],images:0,change:new Map()};
globalThis.self??=globalThis;
globalThis.ProgressEvent??=class extends Event{};
globalThis.Request=class extends Plain{constructor(url,options){super(/^\w+:/.test(url)?url:'http://web/'+url,options)}};
globalThis.fetch=async from=>{
 const url=typeof from==='string'?from:from.url;
 if(url.startsWith('blob:'))return load(url);
 const name=url.replace('http://web/','');page.requests.push(name);
 const edit=page.change.get(name),data=readFileSync(new URL('../web/'+name,import.meta.url));
 return edit?edit(data):new Response(data);
};
globalThis.createImageBitmap=async()=>{page.images++;let open=true;return {width:2,height:2,close(){if(open)page.images--;open=false;this.width=this.height=0}}};
// The jersey is drawn on a canvas. Its strokes do not matter here.
globalThis.document??={createElement:()=>({width:0,height:0,getContext:()=>new Proxy({},{get:()=>()=>{},set:()=>true})})};
export const {dressed}=await import('../src/wardrobe.js');
const {setNatural}=await import('../src/natural.js');
/** A character with the switch for natural movement off. */
export const plain=async(src,style)=>{setNatural(false);try{return await dressed(src,style)}finally{setNatural(true)}};
export const pose=(actor,mode='Studio',profile={},rest={})=>actor.pose([0,0,0,0,.5,.5,0],rest.t??0,{shape:[0,0,0,0,0],mode,move:'Still',gaze:0,profile,...rest});
