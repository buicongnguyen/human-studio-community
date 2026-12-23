/* Human Studio Community · Original code © 2026 Bui Cong Nguyen · SolluxLabs.com
 * SPDX-License-Identifier: MPL-2.0
 * This Source Code Form is subject to the terms of the Mozilla Public
 * License, v. 2.0. If a copy of the MPL was not distributed with this
 * file, You can obtain one at https://mozilla.org/MPL/2.0/. */
// Keep native activation for mouse, keyboard, assistive tech and primary taps.
// A second finger (while steering) may deliver pointerup without a click.
export function onPress(button,act){
 let touch=null,handled=null;
 const cancel=()=>{touch=null};
 button.onpointerdown=e=>{
  if(e.pointerType!=='touch'||e.isPrimary||e.button!==0){handled=null;return}
  if(touch)return;
  handled=e.pointerId;
  touch={id:e.pointerId,x:e.clientX,y:e.clientY};
 };
 button.onpointermove=e=>{
  if(touch?.id===e.pointerId&&Math.hypot(e.clientX-touch.x,e.clientY-touch.y)>14)cancel();
 };
 button.onpointercancel=button.onlostpointercapture=e=>{
  if(touch?.id===e.pointerId)cancel();
 };
 button.onpointerup=e=>{
  if(touch?.id!==e.pointerId)return;
  button.onpointermove(e);
  if(!touch)return;
  cancel();act();
 };
 button.onclick=e=>{
  if(e.detail!==0&&handled!==null&&(e.pointerId==null||e.pointerId===handled)){
   handled=null;return;
  }
  act();
 };
 return cancel;
}
