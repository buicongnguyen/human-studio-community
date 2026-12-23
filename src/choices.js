/* Human Studio Community · Original code © 2026 Bui Cong Nguyen · SolluxLabs.com
 * SPDX-License-Identifier: MPL-2.0
 * This Source Code Form is subject to the terms of the Mozilla Public
 * License, v. 2.0. If a copy of the MPL was not distributed with this
 * file, You can obtain one at https://mozilla.org/MPL/2.0/. */
// A group of plain buttons. Every option is on screen and one tap picks it,
// unlike a closed menu, which needs a tap to open and another to choose.
export function choices(box,pick){
 const buttons=new Map();
 let value=null;
 const mark=()=>{for(const [key,button] of buttons)button.setAttribute('aria-pressed',key===value)};
 const own=(key,button)=>{
  buttons.set(key,button);
  button.onclick=()=>{group.value=key;pick(key)};
  return button;
 };
 const group={
  get value(){return value},
  set value(next){value=next==null?null:String(next);mark()},
  get:key=>buttons.get(String(key)),
  each(act){for(const [key,button] of buttons)act(button,key)},
  add(key,label,...before){
   const button=document.createElement('button'),text=document.createElement('span');
   text.textContent=label;button.append(...before,text);
   box.append(own(String(key),button));mark();
   return button;
  },
  remove(key){buttons.get(String(key))?.remove();buttons.delete(String(key))},
  fill(items){box.replaceChildren();buttons.clear();for(const [key,label] of items)group.add(key,label)}
 };
 // Buttons that are already in the page join the group.
 for(const button of box.querySelectorAll('[data-value]'))own(button.dataset.value,button);
 mark();
 box.onkeydown=e=>{
  const step={ArrowRight:1,ArrowDown:1,ArrowLeft:-1,ArrowUp:-1}[e.key];
  if(!step)return;
  const list=[...buttons.values()].filter(b=>!b.disabled),i=list.indexOf(document.activeElement);
  if(i<0)return;
  e.preventDefault();list[(i+step+list.length)%list.length].focus();
 };
 return group;
}
