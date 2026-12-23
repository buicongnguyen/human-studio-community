/* Human Studio Community · Original code © 2026 Bui Cong Nguyen · SolluxLabs.com
 * SPDX-License-Identifier: MPL-2.0
 * This Source Code Form is subject to the terms of the Mozilla Public
 * License, v. 2.0. If a copy of the MPL was not distributed with this
 * file, You can obtain one at https://mozilla.org/MPL/2.0/. */
const el=id=>document.getElementById(id);
const shareLabel=el('share').textContent,focusLabel=el('focus').textContent;
try{document.body.classList.toggle('light',localStorage.theme==='light')}catch{}
el('theme').onclick=()=>{
 const light=document.body.classList.toggle('light');
 try{localStorage.theme=light?'light':'dark'}catch{}
};
el('focus').onclick=()=>{
 const focus=document.body.classList.toggle('focus');
 el('focus').textContent=focus?'Exit':focusLabel;
};
el('share').onclick=async()=>{
 const url=new URL(location.pathname,location.href);
 url.hash=window.publicView?.()||'';
 try{await navigator.clipboard.writeText(url.href);el('share').textContent='Copied';
 el('share').classList.add('copied');
 setTimeout(()=>{el('share').textContent=shareLabel;el('share').classList.remove('copied')},1600)}
 catch{prompt('Copy public view (no edits)',url.href)}
};
document.addEventListener('keydown',e=>{
 if(e.key==='Escape'&&document.body.classList.contains('focus'))el('focus').click();
 if(e.code==='Space'&&(e.target===document.body||e.target.tagName==='CANVAS')){
   e.preventDefault();
   (el('play')||(!el('pause').hidden?el('pause'):el('playReel'))).click();
 }
});
