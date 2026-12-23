/* Human Studio Community · Original code © 2026 Bui Cong Nguyen · SolluxLabs.com
 * SPDX-License-Identifier: MPL-2.0
 * This Source Code Form is subject to the terms of the Mozilla Public
 * License, v. 2.0. If a copy of the MPL was not distributed with this
 * file, You can obtain one at https://mozilla.org/MPL/2.0/. */
import {inspect} from './check.js';
import {detect,finishDetection,mae} from '../../src/fit/measure.js';
import * as T from 'three';
import {make,scene,solver,solve,before,after,verify} from '../../src/fit/engine.js';
const $=q=>document.querySelector(q);
function canvas(w,h){
 const c=document.createElement('canvas');c.width=w;c.height=h;return c;
}
export function toneCheck(c,{p}){
 const data=c.getContext('2d').getImageData(0,0,c.width,c.height).data;
 const values=[[],[],[]],R=Math.max(1,Math.round(.045*(p[473].x-p[468].x)));
 for(const id of [50,280,101,330]){
  const {x,y}=p[id];
  for(let j=-R;j<=R;j++)for(let i=-R;i<=R;i++){
   const u=Math.round(x+i),v=Math.round(y+j);
   if(u<0||v<0||u>=c.width||v>=c.height)continue;
   const offset=4*(v*c.width+u);
   if(data[offset+3]<245)continue;
   for(let k=0;k<3;k++)values[k].push(data[offset+k]);
  }
 }
 return values.map(v=>v.sort((a,b)=>a-b)[Math.floor(v.length/2)]);
}
export async function batch(files,save,{gallery=false}={}){
 $('button').disabled=true;
 const r=new T.WebGLRenderer({antialias:true,preserveDrawingBuffer:true}),s=scene(),cam=new T.PerspectiveCamera(23,.8,.01,10);
 const w=352,h=440,gap=6,left=28,top=104,width=left*2+5*w+4*gap;
 r.setSize(w,h,false);s.background=new T.Color('#e3e8ed');
 const loop=solver(),actors=[];
 async function load(pulled=false){
  const a=await make(pulled);actors.push(a);return a;
 }
 let count=0;
 const scores=[0,0];let closer=0;
 try{
 const base=await load(),loose=await load();
 let tied,oldTied;
 for(let i=1;i<=files.length;i++){
   const id=String(i).padStart(2,'0');
   $('pre').textContent+='\n'+id+' fitting…';
   const pic=await createImageBitmap(files[i-1]);
   if(pic.width*pic.height>24e6||Math.min(pic.width,pic.height)<100){
    pic.close();throw Error('Unsupported portrait size: '+id);
   }
   const scale=Math.min(1,1200/Math.max(pic.width,pic.height));
   const input=canvas(Math.round(scale*pic.width),Math.round(scale*pic.height));
   input.getContext('2d',{willReadFrequently:true}).drawImage(pic,0,0,input.width,input.height);pic.close();
   const row=await solve(input,loose,loop.snap,()=>{});
   if(!row.geo.valid||row.hair.lift!==2)throw Error('Incomplete fit '+id);
   if(!row.hair.valid)row.hair={valid:false,pulled:false,lift:2,cut:'Template'};
   if(row.hair.pulled){tied??=await load(true);oldTied??=await load(true)}
   const actor=row.hair.pulled?tied:loose;
   const prev=row.hair.pulled?oldTied:base;
   after(prev,{...row,appearance:null},1,true);after(actor,row,1,true);
   for(const m of actor.model.children.filter(o=>o.isMesh)){
    const old=prev.model.getObjectByName(m.name);
    if(!m.geometry.attributes.position.array.every((v,i)=>old.geometry.attributes.position.array[i]===v))throw Error('Position changed '+id);
   }
   const colors=[toneCheck(input,row.ref)];
   const cache=Object.values(actor.baked).map(item=>item.tex);
   after(actor,row,1,true);
   if(!Object.values(actor.baked).every(({tex},index)=>cache[index]===tex))throw Error('Rebake on redraw');
   if(actor.model.getObjectByName('mesh_head').material.map!==actor.model.getObjectByName('mesh_body').material.map)throw Error('Split skin texture');
   if(!verify(actor).valid)throw Error('Geometry failed '+id);
   // The public gallery matches the editor: Basic fit, then the full fit.
   // The development comparison instead isolates the material change.
   if(gallery)before(base,row,true);
   const sheet=canvas(width,top+2*h+60+26),ctx=sheet.getContext('2d');
   const pair=canvas(440,275),thumb=pair.getContext('2d');
   const label=(txt,x,y,color='#ffffff',font='600 25px Segoe UI')=>{
    ctx.fillStyle=color;ctx.font=font;ctx.fillText(txt,x,y);
   };
   ctx.fillStyle='#171920';ctx.fillRect(0,0,sheet.width,sheet.height);
   label('HUMAN STUDIO    /    FACE FIT    /    '+id,left,41,'#c7baff','700 24px Segoe UI');
   ctx.textAlign='right';label('A06     •     One portrait     /     Five camera angles',width-left,41,'#cad0db','500 23px Segoe UI');
   ctx.textAlign='left';
   for(const [k,a] of [gallery?base:prev,actor].entries()){
     const off=top+k*(h+60);
     label(gallery?(k?'After    /    Face Fit + portrait materials':'Before    /    Basic fit'):
       (k?'After    /    Regional transfer':'Before    /    Original Face Fit'),left,off-16,k?'#83e7ce':'#f3f6fe','600 27px Segoe UI');
     if(k){ctx.textAlign='right';label(row.hair.cut.replace(' · cropped',' (cropped input)')+'     ·     100% shape     ·     +2 mm crown',width-left,off-16,'#cad0db','500 22px Segoe UI');ctx.textAlign='left'}
     s.add(a.model);
     for(const [j,yaw] of [-82,-45,0,45,82].entries()){
       const theta=yaw*Math.PI/180,y=a.eye-.019,x=left+(w+gap)*j;
       cam.position.set(.92*Math.sin(theta),y,.058+.92*Math.cos(theta));cam.lookAt(0,y,.058);
       r.render(s,cam);ctx.drawImage(r.domElement,x,off);
       if(j===2){
        const cropped=canvas(w,h);cropped.getContext('2d').drawImage(r.domElement,0,0);
        colors.push(toneCheck(cropped,await detect(cropped)));
       }
       if(j===2)thumb.drawImage(r.domElement,220*k,0,220,275);
       const data=ctx.getImageData(x+120,off+140,110,142).data;
       let dark=0;for(let n=1;n<data.length;n+=4)if(data[n]<200)dark++;
       if(dark<5000)throw Error('Empty '+id+' '+yaw);
       const text=yaw?(yaw>0?'+':'−')+Math.abs(yaw)+'°':'Front';
       ctx.fillStyle='#171920de';ctx.fillRect(x+10,off+10,76,34);
       ctx.textAlign='center';label(text,x+48,off+34,'#ffffff','600 21px Segoe UI');ctx.textAlign='left';
       count++;
     }
     s.remove(a.model);
   }
   thumb.fillStyle='#171920';thumb.fillRect(219,0,2,275);
   const errors=colors.slice(1).map(rgb=>rgb.reduce((sum,c,k)=>sum+Math.abs(c-colors[0][k]),0)/3);
   if(!errors.every(Number.isFinite))throw Error('No cheek color');
   if(errors[1]<errors[0])closer++;
   errors.forEach((v,k)=>scores[k]+=v/files.length);
   if(!row.appearance.hasIris)$('pre').textContent+=' (template iris)';
   if(!row.appearance.hasHair)$('pre').textContent+=' (template hair color)';
   $('pre').textContent+=' '+colors.map(c=>c.join(',')).join(' | ');
   for(const vrm of [false,true]){
    const result=await inspect(row,actor,vrm);
    $('pre').textContent+=' '+(vrm?'VRM':'GLB')+' '+result.bytes;
   }
   await save(sheet,'sheet-'+id);await save(pair,'pair-'+id);
   $('main').append(sheet);
   $('pre').textContent+=' '+row.hair.cut+'   '+[row.before,row.after].map(v=>mae(row.ref,v).toFixed(2)).join(' → ');
 }
 $('pre').textContent+='\nDone: '+count+' renders.';
 $('pre').textContent+=' Mean cheek error (sRGB 0–255): '+scores.map(v=>v.toFixed(2)).join(' → ')+'. Closer: '+closer+'/'+files.length;
 }finally{
  loop.close();r.dispose();r.forceContextLoss();finishDetection();
  for(const a of actors){a.reset();a.dispose()}
 }
}
