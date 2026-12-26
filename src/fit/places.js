/* Human Studio Community · Original code © 2026 Bui Cong Nguyen · SolluxLabs.com
 * SPDX-License-Identifier: MPL-2.0
 * This Source Code Form is subject to the terms of the Mozilla Public
 * License, v. 2.0. If a copy of the MPL was not distributed with this
 * file, You can obtain one at https://mozilla.org/MPL/2.0/. */
// The three places for photos: front, turned to the left, turned to the right. They say what each photo is good for, before any fit.
// The page keeps the front photo itself, since one photo alone works as well.
import {read,MOST} from './photos.js';
import {sides,bounds,arrange,check,helps,little,photoOf} from './checks.js';
const $=id=>document.getElementById(id),turnedTo=['','left','right'],twins='Two photos show the same side. If one of them is a mirrored selfie, press Flip. If not, take one again with the head turned the other way.';
/** `act(name, place)`: a button of a place was pressed: choose, flip or remove. `free()`: may buttons be used? */
export function places({act,free}){
 const all=sides.map((side,i)=>{
  const el=document.querySelector('.place[data-side='+side+']'),p={side,i,el,canvas:null,seen:null,found:null,moved:null,angle:el.querySelector('.angle'),buttons:[...el.querySelectorAll('[data-act]')]};
  for(const b of p.buttons)b.onclick=()=>free()&&act(b.dataset.act,p);
  el.querySelector('.how').onclick=()=>free()&&act('choose',p);
  return p;
 }),[front,left,right]=all;
 let extra=[],told=[]; // extra: good photos beyond the three places.
 const both=()=>!!(left.canvas&&right.canvas);
 function note(list){told=list;$('notes').replaceChildren(...list.map(([kind,text])=>{const li=document.createElement('li');li.className=kind;li.textContent=text;return li}))}
 function sync(){
  const wait=!free();
  for(const p of all)for(const b of p.buttons){b.disabled=wait;if(b.dataset.act!=='choose')b.hidden=!p.canvas}
 }
 function draw(p){
  const yaw=p.found??(p.seen?.faces===1?p.seen.yaw:null),n=Math.round(Math.abs(yaw));
  p.angle.textContent=yaw==null?'':(p.found==null?'about ':'')+n+'°'+(n<8?' · straight':yaw>0?' to your left':' to your right');
  p.el.classList.toggle('full',!!p.canvas);
  if(p.i){
   const c=p.el.querySelector('canvas');c.hidden=!p.canvas;p.el.querySelector('.how').hidden=!!p.canvas;
   if(c.shown!==p.canvas){c.shown=p.canvas;c.width=p.canvas?.width||1;c.height=p.canvas?.height||1;if(p.canvas)c.getContext('2d').drawImage(p.canvas,0,0)}
  }
 }
 /** What the photos themselves tell. */
 function tell(){
  const list=[];let same=false;
  for(const p of all){
   if(p.moved)list.push(['info',p.moved]);
   let state='';
   if(p.seen){
    const {faces,yaw}=p.seen;let stop=[],warn=[];
    if(faces!==1)stop.push('The '+photoOf[p.side]+(faces?' shows more than one face. Cut the picture so that only one is left.':' shows no clear face. Use a clear photo of one face.'));
    else if(!p.i&&Math.abs(yaw)>bounds.front)stop.push('The front photo is turned to the side. Look straight at the camera.');
    else if(p.i&&Math.sign(yaw)!==(p.i===1?1:-1)&&Math.abs(yaw)>=bounds.turned){stop.push(twins);same=true}
    else({stop,warn}=check(p.seen,p.i,front.seen?.faces===1?front.seen:undefined));
    if(p.i&&!stop.length&&Math.abs(yaw)<bounds.little)warn.push(little(yaw,p.i));
    state=stop.length?'stop':warn.length?'warn':'good';list.push(...stop.map(s=>['stop',s]),...warn.map(s=>['warn',s]));
   }
   p.el.dataset.state=state;draw(p);
  }
  if(front.canvas&&!left.canvas!==!right.canvas)list.push(['info','Add the photo of the other side too. Until then only the front photo is used.']);
  if((left.canvas||right.canvas)&&!front.canvas)list.push(['info','Add a front photo.']);
  if(extra.length)list.push(['info','More photos that take part: '+extra.length+'. They make the result steadier.']);
  if(both()&&!same)list.push(['info','Selfies are often saved mirrored. If a mole or the parting of your hair is on the wrong side, press Flip.']);
  note(list);sync();
 }
 /** Puts a photo in its place, or none. */
 function put(p,photo){
  if(p.canvas&&p.canvas!==photo?.canvas&&p.i&&!photo?.keep)p.canvas.width=p.canvas.height=1; // Gives the memory back at once.
  p.canvas=photo?.canvas||null;p.seen=photo?.seen||null;p.moved=null;extra=[];for(const q of all)q.found=null;
 }
 return {all,put,tell,sync,both,
  /** A photo that no fit can use. One photo alone is still tried when only its quality is in doubt. */
  bad:()=>all.some(p=>p.seen&&(p.seen.faces!==1||p.el.dataset.state==='stop'&&(p.i||both()||Math.abs(p.seen.yaw)>bounds.front))),
  /** Where photos belong: their numbers in `list` for [front, left, right]. `side`: the place they were given to. */
  sort:(list,side)=>arrange(list.map(p=>p.seen),side,all.map(p=>!!p.canvas)),
  /** After sort(): fills the two side places, and keeps good photos that are left over. The front has its photo already. */
  fill(list,at,side){
   for(const k of [1,2])if(at[k]!==undefined)put(all[k],list[at[k]]);
   for(const p of all)p.moved=null;
   if(side&&list.length===1&&at[sides.indexOf(side)]===undefined){const p=all[at.findIndex(i=>i===0)];p.moved=p.i?'This photo shows a head turned to the '+turnedTo[p.i]+', so it is now under '+(p.i===1?'Left 45°.':'Right 45°.'):'This photo shows the face from the front, so it is now under Front.'}
   const left=list.filter((_,i)=>!at.includes(i));
   if(list.length>2)extra=both()?left.filter(p=>p.seen?.faces===1&&helps(p.seen,front.seen||undefined)).slice(0,MOST):[];
   for(const p of left)if(!extra.includes(p))p.canvas.width=p.canvas.height=1;
   tell();if(left.length>extra.length)note([...told,['info','Not every photo was used.']]);
  },
  /** Files that could not be used: [[name, why]]. */
  lost(list){note([...list.map(([name,why])=>['warn',(name.length>40?name.slice(0,26)+'…'+name.slice(-12):name)+': '+why]),...told])},
  /** The photos for the next fit, front first. One of them alone, until both sides are there. */
  photos:()=>[front,...both()?[left,right,...extra]:[]].map(p=>p.canvas),
  /** After a fit: the angles that it found, and what the person should look at. */
  done(row){
   for(const v of row.photos){const p=all[v.photo];if(p){p.found=v.yaw;draw(p)}}
   note([...row.warn.map(s=>['warn',s]),['info','Compare the lines with your lips and eyes in every photo. A smile, an open mouth or another person is not always noticed.'],['info','Other photos of the same person give a slightly different face. Try a second set if this one is not right.']]);
  },
  /** The fit could not use the photos. */
  refused(reasons=[]){tell();const said=s=>told.some(([,text])=>text===s||text===twins&&s.includes(' show the same side.'));note([...told,...reasons.filter(s=>!said(s)).map(s=>['stop',s])])},
  hover(side){for(const p of all)p.el.classList.toggle('dropping',p.side===side||side==='any')},
  clear(){for(const p of all)put(p,null);tell()}
 };
}
/** What a photo shows. Null when the models cannot load: one photo from the front can be used without it. */
export const seen=async canvas=>{const {canvas:_,p,matrix,expression,...rest}=await read(canvas);return rest};
