/* Human Studio Community · Original code © 2026 Bui Cong Nguyen · SolluxLabs.com
 * SPDX-License-Identifier: MPL-2.0
 * This Source Code Form is subject to the terms of the Mozilla Public
 * License, v. 2.0. If a copy of the MPL was not distributed with this
 * file, You can obtain one at https://mozilla.org/MPL/2.0/. */
import {batch} from './batch.js';
async function save(canvas,name){
 const blob=await new Promise(done=>canvas.toBlob(done,'image/webp',.94));
 const link=document.createElement('a');
 link.href=URL.createObjectURL(blob);link.download=name+'.webp';link.textContent='Save '+name;
 document.querySelector('main').append(link);
}
document.querySelector('button').onclick=async()=>{
 const input=document.querySelector('input[type=file]');
 const files=[...input.files].sort((a,b)=>a.name.localeCompare(b.name,undefined,{numeric:true}));
 if(!files.length||files.length>12||files.some(f=>f.size>12e6)){
  document.querySelector('pre').textContent='Choose 1–12 images up to 12 MB each.';return;
 }
 input.disabled=true;
 const mode=document.querySelector('input[type=checkbox]');
 mode.disabled=true;
 document.querySelector('pre').textContent='Cheek RGB: input | '+(mode.checked?'Basic fit':'original fit')+' | regional transfer · Export bytes · Basic → fitted landmark error';
 try{await batch(files,save,{gallery:mode.checked})}catch(e){document.querySelector('pre').textContent+='\n'+e.message}
};
