/* Human Studio Community · © 2026 Bui Cong Nguyen · SolluxLabs.com
 * SPDX-License-Identifier: MPL-2.0 */
// "Natural proportions" in the Body step: a switch that lets other sliders follow the one that moves, and a button for a
// new natural body. Both only set the sliders that are there already, so clothes, projects, Undo and files work as before.
// Neither does anything while nobody touches them. The sums are in natural-body.js.
import {choices} from './choices.js';
import {again,another,linked,move,start} from './natural-body.js';
const KEY='natural-body';
/** For the body editor. `id()`: who stands there. `shape()`: the sliders now. `still()`: sliders that cannot move now.
 *  `apply(shape)`: a new body, one step of Undo. */
export function naturalPanel({id,shape,still,apply}){
 const $=name=>document.getElementById(name),notes=new WeakMap(),last=new Map(),written=new Map();let on=false;
 try{on=localStorage.getItem(KEY)==='on'}catch{}
 // Which sliders were set by hand is kept beside the body, so that a page that is loaded again still knows it.
 const stored=()=>{try{return again(JSON.parse(localStorage.getItem(KEY+'-'+id())))}catch{return null}};
 function keep(){
  const n=last.get(id()),text=n?.held.length?JSON.stringify(n):null;if(text===written.get(id()))return;written.set(id(),text);
  try{if(text)localStorage.setItem(KEY+'-'+id(),text);else localStorage.removeItem(KEY+'-'+id())}catch{}
 }
 /** Which sliders of this body were set by hand. A body that differs only in muscle or bust has the same answer, and one
  *  from somewhere else has none. */
 function note(body){
  let n=notes.get(body);
  if(!n){const old=last.get(id())??stored();n=old&&linked.every(k=>(old.shape[k]||0)===(body[k]||0))?old:start(body);notes.set(body,n)}
  last.set(id(),n);return n;
 }
 const box=choices($('proportions'),name=>{
  on=name==='on';try{localStorage.setItem(KEY,name)}catch{}
  // Nothing moves now. From here on the others follow, and what was set by hand stays.
  const body=shape();notes.set(body,start(body,note(body).held));note(body);keep();
 });
 box.fill([['on','On'],['off','Off']]);box.value=on?'on':'off';
 $('newBody').onclick=()=>{
  // The words come first: when the browser cannot keep the body, it says so in their place.
  $('status').textContent='New body. Undo brings back the previous one.';
  apply({...shape(),...Object.fromEntries(linked.map(k=>[k,0])),...another(id(),Math.floor(Math.random()*2**32))});
 };
 // On a phone the Undo of the panel is far below.
 $('undoNew').onclick=()=>$('undoBody').click();
 return {
  /** The whole body when one slider goes to a value. */
  slide(body,field,value){
   const next={...body,[field]:value};if(!linked.includes(field))return next;
   const to=move(id(),note(body),field,value,{on,still:still()});last.set(id(),to);
   for(const k of linked)next[k]=to.shape[k]||0;
   return next;
  },
  show(body,undo){note(body);$('undoNew').disabled=!undo},keep};
}
