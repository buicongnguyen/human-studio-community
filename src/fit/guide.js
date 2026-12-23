/* Human Studio Community · Original code © 2026 Bui Cong Nguyen · SolluxLabs.com
 * SPDX-License-Identifier: MPL-2.0
 * This Source Code Form is subject to the terms of the Mozilla Public
 * License, v. 2.0. If a copy of the MPL was not distributed with this
 * file, You can obtain one at https://mozilla.org/MPL/2.0/. */
import {trace,spline} from './measure.js';
export function guide(canvas,ref,enabled){
 const c=canvas.getContext('2d');canvas.width=ref.canvas.width;canvas.height=ref.canvas.height;c.drawImage(ref.canvas,0,0);
 if(!enabled)return;
 const mask=document.createElement('canvas');mask.width=384;mask.height=480;
 const m=mask.getContext('2d'),im=m.createImageData(384,480);
 ref.mask?.forEach((v,i)=>{if(v===1)im.data.set([57,151,234,88],4*i)});
 m.putImageData(im,0,0);c.drawImage(mask,0,0,canvas.width,canvas.height);
 for(const p of ref.p){c.fillStyle='#143e41a8';c.beginPath();c.arc(p.x,p.y,2,0,Math.PI*2);c.fill()}
 for(const [k,ids] of Object.entries(trace)){
  const line=ids.map(i=>[ref.p[i].x,ref.p[i].y]);
  c.beginPath();
  for(let j=0;j<=100;j++)c.lineTo(...spline(line,j/100));
  c.lineWidth=6;c.strokeStyle='#0a1618a1';c.stroke();
  c.lineWidth=2.8;c.strokeStyle=k.includes('Lip')||k==='seam'?'#ffe29b':'#74ffe0';c.stroke();
  for(const [x,y] of line){c.beginPath();c.arc(x,y,3,0,Math.PI*2);c.fillStyle='#fff';c.fill()}
 }
}
