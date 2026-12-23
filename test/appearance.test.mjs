/* Human Studio Community · Original code © 2026 Bui Cong Nguyen · SolluxLabs.com
 * SPDX-License-Identifier: MPL-2.0
 * This Source Code Form is subject to the terms of the Mozilla Public
 * License, v. 2.0. If a copy of the MPL was not distributed with this
 * file, You can obtain one at https://mozilla.org/MPL/2.0/. */
import {test} from 'node:test';
import assert from 'node:assert/strict';
import {extractAppearance,defaults,residual,portraitPixel} from '../src/fit/palette.js';
import {toneCheck} from './review/batch.js';
import {detect,finishDetection} from '../src/fit/measure.js';
import {hairstyle} from '../src/fit/hair.js';
import {skinMap,irisMap} from '../src/fit/materials.js';

test('portrait picker ignores letterbox margins and accounts for scroll and scale',()=>{
 const box={left:20,top:-40,width:300,height:400};
 assert.equal(portraitPixel(35,9,1200,1200,box),null);
 assert.deepEqual(portraitPixel(170,160,1200,1200,box),[600,600]);
 assert.equal(portraitPixel(170,310,1200,1200,box),null);
 assert.equal(portraitPixel(60,150,400,800,box),null);
 assert.deepEqual(portraitPixel(70,155,400,800,box),[0,390]);
});
test('high pass ignores a lighting ramp, a missing pixel and a specular dot',()=>{
 const ramp=Array.from({length:81},(_,i)=>80+i%9+Math.floor(i/9)*2);
 assert.ok(residual(ramp,9).every(v=>v===0));
 ramp[40]+=6;assert.equal(residual(ramp,9)[40],6);
 ramp[39]=NaN;assert.equal(residual(ramp,9)[40],0);
 ramp[39]=90;ramp[40]=245;assert.equal(residual(ramp,9)[40],0);
});
test('iris recoloring protects the pupils, eye whites and alpha on both islands',()=>{
 const map=new Uint8ClampedArray(512*512*4).fill(80);
 const color=(x,y)=>[...map.slice(4*(y*512+x),4*(y*512+x)+4)];
 irisMap(map,512,512,{iris:[32,88,150]},defaults());
 for(const [x,y] of [[360,152],[147,363]]){
  for(const offset of [-64,-18,0,20,58,100])assert.deepEqual(color(x+offset,y),[80,80,80,80]);
  const [r,g,b,a]=color(x+35,y);
  assert.ok(r<g&&g<b&&a===80);
 }
 assert.throws(()=>irisMap(map,512,256,{},defaults()));
});
test('regional masks keep skin continuous and makeup independent of color strength',()=>{
 const data=new Uint8ClampedArray(2048*2048*4).fill(150);
 const at=(x,y)=>data[4*((1058-x)*2048+1716+y)];
 const p=Object.fromEntries('skin cheek forehead nose upper lower liner shadow'.split(' ').map(k=>[k,[150,130,110]]));
 p.upper=[250,25,50];p.lower=[10,40,120];p.liner=[15,30,45];
 const look={...defaults(),patches:{}};
 skinMap(data,2048,2048,p,look);
 assert.equal(at(135,-160),data[0]);
 assert.ok(at(0,132)>data[0]&&at(0,151)<data[0]);
 data.fill(150);skinMap(data,2048,2048,p,{...look,amount:0,detail:0,makeup:1});
 assert.equal(at(0,20),150);
 assert.ok(at(78,-6)<100&&at(-78,-6)<100);
 assert.equal(data[3],150);
});
function fixture(size=100){
 const p=Array.from({length:478},()=>({x:.5*size,y:.5*size}));
 p[468].x=.3*size;p[473].x=.7*size;
 const data=new Uint8ClampedArray(size*size*4);
 for(let i=0;i<data.length;i+=4)data.set([180,120,90,255],i);
 const canvas={width:size,height:size,getContext:()=>({getImageData:()=>({data})})};
 return {canvas,p,data,colors:{}};
}
test('segmentation missing or transparent areas do not inject black pixels',()=>{
 const ref=fixture();
 const look=extractAppearance(ref);
 assert.equal(look.hasHair,false);
 assert.equal(look.hasIris,false);
 assert.equal(look.palette.skin,'#b4785a');
 assert.ok(Object.values(look.palette).every(c=>/^#[a-f0-9]{6}$/.test(c)));
 ref.data.fill(0);
 assert.equal(extractAppearance(ref).palette.skin,'#dcab93');
});
test('small portraits sample the last hair row strictly inside the canvas',()=>{
 const ref=fixture();ref.mask=new Uint8Array(384*480);
 ref.mask.fill(1,476*384);
 const hair=hairstyle(ref);
 assert.ok(hair.valid);
 assert.equal(hair.color,'#b4785a');
 ref.data.fill(0);assert.equal(hairstyle(ref).valid,false);
});
test('upper and lower lip samples do not include the open mouth',()=>{
 const ref=fixture(300);
 for(const id of [37,0,267,82,13,312])ref.p[id].y=192;
 for(const id of [84,17,314,87,14,317])ref.p[id].y=219;
 for(const [y,color] of [[192,[127,57,60,255]],[219,[197,89,100,255]]]){
  for(let j=y-6;j<y+6;j++)for(let i=145;i<155;i++)ref.data.set(color,(j*300+i)*4);
 }
 const {palette}=extractAppearance(ref);
 assert.equal(palette.upper,'#7f393c');assert.equal(palette.lower,'#c55964');
});
test('a closed eye cannot donate lash or eyelid colors to the iris',()=>{
 const ref=fixture(300);
 for(const [i,top,bottom] of [[468,159,145],[473,386,374]]){
  const {x,y}=ref.p[i];
  for(let j=0;j<4;j++)ref.p[i+1+j]={x:x+10*Math.sin(j*Math.PI/2),y:y+10*Math.cos(j*Math.PI/2)};
  ref.p[top]={x,y:y-8};ref.p[bottom]={x,y:y+8};
  for(let v=-10;v<10;v++)for(let u=-10;u<10;u++)ref.data.set([62,100,154,255],4*((y+v)*300+x+u));
 }
 assert.equal(extractAppearance(ref).palette.iris,'#3e649a');
 ref.expression={eyeBlinkLeft:.88,eyeBlinkRight:.98};
 assert.equal(extractAppearance(ref).hasIris,false);
 delete ref.expression;ref.p[145].y=ref.p[374].y=141;
 assert.equal(extractAppearance(ref).hasIris,false);
});
test('review samples do not wrap across rows or include transparent pixels',()=>{
 const {canvas,p,data}=fixture();
 for(const i of [50,280,101,330])p[i]={x:0,y:1};
 for(let y=0;y<5;y++){
  for(let x=0;x<2;x++)data.set([0,0,0,0],4*(100*y+x));
  for(let x=98;x<100;x++)data.set([10,200,40,255],4*(100*y+x));
 }
 assert.deepEqual(toneCheck(canvas,{p}),[180,120,90]);
});
test('an old detector error cannot terminate the next request',async t=>{
 const workers=[];
 const prev={Worker:globalThis.Worker,createImageBitmap:globalThis.createImageBitmap};
 t.after(()=>{
  finishDetection();
  for(const [k,v] of Object.entries(prev))if(v===undefined)delete globalThis[k];else globalThis[k]=v;
 });
 globalThis.createImageBitmap=async()=>({close(){}});
 globalThis.Worker=class{
  constructor(){workers.push(this)}
  terminate(){this.terminated=true}
  postMessage({job}){
   queueMicrotask(()=>{
    if(this===workers[0])this.onerror();
    else{
     workers[0].onerror();
     this.onmessage({data:{job,error:'second response'}});
    }
   });
  }
 };
 await assert.rejects(detect({}),/timed out/);
 await assert.rejects(detect({}),/second response/);
 assert.equal(workers.length,2);
 assert.ok(workers[0].terminated&&!workers[1].terminated);
});
