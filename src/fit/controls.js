/* Human Studio Community · Original code © 2026 Bui Cong Nguyen · SolluxLabs.com
 * SPDX-License-Identifier: MPL-2.0
 * This Source Code Form is subject to the terms of the Mozilla Public
 * License, v. 2.0. If a copy of the MPL was not distributed with this
 * file, You can obtain one at https://mozilla.org/MPL/2.0/. */
import {defaults,hex,portraitPixel} from './palette.js';
import {palettes} from '../face-color.js';

export function controls(refresh){
 const $=id=>document.getElementById(id);
 let look,photo,picking=false,timer;
 const sliders=['amount','detail','makeup'];
 const name=()=>$('region').selectedOptions[0].textContent;
 function setPicking(on){
  picking=on;
  $('pick').textContent=on?'Cancel pick':'Pick from photo';
  $('pick').setAttribute('aria-pressed',String(on));
  $('photo').classList.toggle('picking',on);
  $('pickHint').hidden=!on;
  if(on){
   $('pickText').textContent='Tap the photo to sample '+name().toLowerCase()+'.';
   $('photo').scrollIntoView({block:'center'});
  }
 }
 function sync(){
  const key=$('region').value;
  $('lookStatus').textContent=!look?'Fit a portrait to begin':look.enabled?'Portrait materials':'Original materials';
  $('transfer').checked=look?.enabled??true;
  $('paint').disabled=!look?.enabled;
  // Skin and eyes offer natural colors to choose from. Other regions keep the open picker.
  const preset=palettes[key];
  $('swatch').hidden=!!preset;$('tones').hidden=!preset;
  if($('tones').dataset.region!==key){
   $('tones').dataset.region=key;
   $('tones').replaceChildren(...Object.entries(preset||{}).map(([label,value])=>{
    const button=document.createElement('button');
    button.title=label;button.setAttribute('aria-label',label);button.dataset.tone=value;
    button.style.setProperty('--tone',value);button.onclick=()=>override(value);
    return button;
   }));
  }
  for(const button of $('tones').children)button.setAttribute('aria-pressed',String(look?.overrides[key]===button.dataset.tone));
  $('swatch').value=look?.overrides[key]||look?.palette[key]||'#000000';
  $('undoColor').disabled=!look?.overrides[key];$('pick').disabled=!photo;
  for(const k of sliders){
   const slider=$(k);
   slider.value=Math.round((look||defaults())[k]*100);
   slider.nextElementSibling.textContent=slider.value+'%';
  }
  $('paintHelp').textContent=(look&&!look.hasIris&&!look.overrides.iris?'Using template iris. ':'')+(look&&!look.hasHair&&!['root','hair','shine'].some(k=>look.overrides[k])?'Using template hair color. ':'')+
   (key==='liner'||key==='shadow'?'Raise Makeup to see eyeliner and shadow.':'Makeup adds liner, shadow and lip pigment. Use Hair & skin to see materials.');
 }
 function update(full=false){
  clearTimeout(timer);setPicking(false);sync();refresh(full);
 }
 $('transfer').onchange=()=>{look.enabled=$('transfer').checked;update(true)};
 $('auto').onclick=()=>{Object.assign(look,defaults());update(true)};
 for(const k of sliders){
  const slider=$(k);
  slider.oninput=()=>{
   look[k]=+slider.value/100;
   slider.nextElementSibling.textContent=slider.value+'%';
   clearTimeout(timer);timer=setTimeout(()=>refresh(false),140);
  };
  slider.onchange=()=>update();
 }
 $('region').onchange=()=>{setPicking(false);sync()};
 function override(value){
  const key=$('region').value;
  look.overrides[key]=value;
  if(!look.amount&&key!=='liner'&&key!=='shadow')look.amount=1;
  if((key==='liner'||key==='shadow')&&!look.makeup)look.makeup=.5;
  update();
 }
 $('swatch').onchange=()=>override($('swatch').value);
 $('undoColor').onclick=()=>{delete look.overrides[$('region').value];update()};
 $('pick').onclick=()=>setPicking(!picking);
 $('stopPick').onclick=()=>setPicking(false);
 $('appearance').ontoggle=()=>{if(!$('appearance').open)setPicking(false)};
 document.addEventListener('keydown',e=>{if(e.key==='Escape')setPicking(false)});
 $('ref').onclick=e=>{
  if(!picking||!photo||$('settings').disabled)return;
  const xy=portraitPixel(e.clientX,e.clientY,photo.width,photo.height,$('ref').getBoundingClientRect());
  if(!xy)return;
  const pixel=photo.getContext('2d').getImageData(...xy,1,1).data;
  if(pixel[3]<245){$('pickText').textContent='Choose an opaque pixel.';return}
  override(hex(Array.from(pixel.slice(0,3))));
  $('appearance').scrollIntoView({block:'nearest'});
 };
 return {
  bind(profile,source){
   look=profile;photo=source;$('region').value='skin';
   clearTimeout(timer);setPicking(false);sync();
  },
  pause(){clearTimeout(timer);setPicking(false)}
 };
}
