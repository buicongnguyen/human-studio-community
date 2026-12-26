/* Human Studio Community · Original code © 2026 Bui Cong Nguyen · SolluxLabs.com
 * SPDX-License-Identifier: MPL-2.0
 * This Source Code Form is subject to the terms of the Mozilla Public
 * License, v. 2.0. If a copy of the MPL was not distributed with this
 * file, You can obtain one at https://mozilla.org/MPL/2.0/. */
// The way from Face Fit back to the editor. The sample is the fit of a picture of character F01.
import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {Color} from 'three';
import {dressed,pose} from './actor.mjs';
import {make,after,reopen} from '../src/fit/engine.js';
import {packFit,openFit,readFit,withFit} from '../src/fit/saved.js';
import {skinTone} from '../src/fit/materials.js';
import {readStyle,project} from '../src/project.js';
import {defaults} from '../src/fit/palette.js';
import {codes} from '../src/body.js';
import {setNatural} from '../src/natural.js';
// The fitting page works on the plain head. Natural teeth stand a little lower.
setNatural(false);

const text=name=>readFileSync(new URL('../'+name,import.meta.url),'utf8');
const sample=()=>JSON.parse(text('test/data/fitted-f01-render.json')).fit;
const part=(a,name)=>a.model.children.find(o=>o.name.startsWith('mesh_'+name));
const place=(a,name)=>part(a,name).geometry.attributes.position.array;
const apart=(a,b)=>{assert.equal(a.length,b.length);let d=0;for(let i=0;i<a.length;i++)d=Math.max(d,Math.abs(a[i]-b[i]));return d*1000};
const bangs=f=>{f.hair.cover=.6;f.hair.fringe.fill(-.3);return f};
const variants={
 bangs,
 'shoulder hair':f=>f,
 'jaw kept from the simple fit':f=>{Object.assign(f.shape,{retain:.8,retainCore:.5});return f},
 'half strength':f=>{f.strength=.5;return f},
 'swept back':f=>{f.hair.pulled=true;return f},
 'no hair found':f=>{f.hair={valid:false,pulled:false,lift:4};return f}
};
for(const [name,change] of Object.entries(variants))test('the editor builds the head of the fitting page: '+name,async()=>{
 const fit=readFit(change(sample())),row=openFit(fit);
 const page=await make(fit.hair.pulled);reopen(page,row);after(page,row,fit.strength,true);
 const a=await dressed('c06.glb',withFit({},fit));a.fit({});
 for(const id of ['head','brows-','lashes-','tongue','teeth','hair-','fringe'])if(part(page,id)||part(a,id))
  assert.ok(apart(place(page,id),place(a,id))<.002,id+' '+apart(place(page,id),place(a,id))+' mm');
 // The editor also joins the light of head and body along the ring at the neck.
 const [n,m]=[page,a].map(x=>part(x,'head').geometry.attributes.normal.array);
 assert.ok(apart(n,m)/1000<1e-3,'shading '+apart(n,m)/1000);
 page.dispose();a.dispose();
});
test('a fitted person comes with the hair in its shape once, not twice',async()=>{
 // Fine hair grows on the person as it is then. Raised two times, it had a bald strip along the parting.
 setNatural(true);const style=withFit({},readFit(sample()));
 try{const a=await dressed('c06.glb',style),fresh=place(a,'hair-').slice();a.applyStyle(style);a.fit({height:20});a.fit({});assert.ok(apart(place(a,'hair-'),fresh)<.001,apart(place(a,'hair-'),fresh)+' mm');a.dispose()}finally{setNatural(false)}
});
test('body, face sliders and height work on top, and nothing adds up',async()=>{
 const style=withFit({},readFit(bangs(sample()))),a=await dressed('c06.glb',style);
 a.fit({});const start=['head','hair-','fringe'].map(id=>place(a,id).slice());
 a.fit({height:100});
 for(const [k,id] of ['head','hair-','fringe'].entries()){
  const top=v=>v.reduce((m,x,i)=>i%3===1?Math.max(m,x):m,0);
  const grown=top(place(a,id))/top(start[k]);assert.ok(Math.abs(grown-1.075)<.004,id+' '+grown);
 }
 a.applyStyle({...style,face:{jaw:80}});a.fit({});
 const jaw=apart(place(a,'head'),start[0]);assert.ok(jaw>1.5&&jaw<6,'jaw '+jaw);
 a.applyStyle(style);a.fit({});
 for(const [k,id] of ['head','hair-','fringe'].entries())assert.ok(apart(place(a,id),start[k])<.001,id);
 a.dispose();
});
test('it stays on every outfit, haircut and body, and on the lite character',async()=>{
 const fit=readFit(sample()),plain=await dressed('c06.glb',{}),lite=await dressed('c06-lite.glb',{});
 plain.fit({});lite.fit({});
 for(const [src,more] of [['c06.glb',{outfit:'s'}],['c06.glb',{outfit:'tank'}],['c06.glb',{haircut:'ponytail01'}],['c06.glb',{bodyMode:'android'}],['c06.glb',{bodyMode:'white-clay'}],['c06-lite.glb',{}],['c06-lite.glb',{outfit:'tank',haircut:'ponytail01'}]]){
  const a=await dressed(src,{...withFit({},fit),...more});pose(a);
  const p=place(a,'head'),moved=apart(place(a,'head'),place(src==='c06.glb'?plain:lite,'head')),name=src+' '+JSON.stringify(more);
  // The skin under long hair lies up to 3 mm deeper than under a ponytail.
  assert.ok(moved>2&&moved<12,name+' '+moved);
  assert.ok([...p].every(Number.isFinite)&&[...place(a,'hair-')].every(Number.isFinite));
  a.dispose();
 }
 plain.dispose();lite.dispose();
});
test('the head stays on the neck, also at the largest fit',async()=>{
 for(const src of ['c06.glb','c06-lite.glb'])for(const side of [0,6,-6]){
  const fit=sample();if(side){fit.shape.arc.fill(side);fit.shape.chin=side}
  const plain=await dressed(src,{}),a=await dressed(src,withFit({},readFit(fit)));plain.fit({});a.fit({});
  const key=(p,i)=>[0,1,2].map(k=>Math.round(p[i+k]*2e4)).join(),body=place(plain,'body'),q=place(plain,'head'),p=place(a,'head'),ring=new Set();
  for(let i=0;i<body.length;i+=3)ring.add(key(body,i));
  let joined=0;
  for(let i=0;i<q.length;i+=3)if(ring.has(key(q,i))){joined++;assert.ok(Math.hypot(p[i]-q[i],p[i+1]-q[i+1],p[i+2]-q[i+2])<1e-6,src+' '+side)}
  assert.ok(joined>50);plain.dispose();a.dispose();
 }
});
test('a borrowed haircut takes the fitted color, and a color picked by hand still works',async()=>{
 const fit=readFit(sample());fit.look.enabled=false;fit.hair.pulled=true;
 const style=withFit({},fit),a=await dressed('c06.glb',style),hair=()=>part(a,'hair-').material.color.getHexString();
 const fitted=hair();
 assert.equal(fitted,new Color(fit.hair.color).multiplyScalar(1.15).getHexString());
 a.applyStyle({...style,hair:'#3355aa'});assert.equal(hair(),'3355aa');
 a.applyStyle(style);assert.equal(hair(),fitted);
 a.dispose();
});
test('saving and opening give the same fit, without the photo',()=>{
 const f=sample(),row=openFit(readFit(f));
 assert.deepEqual(packFit(row,f.strength),f);
 assert.ok(JSON.stringify(f).length<24000);
 row.ref.canvas={secret:1};row.appearance.photo='x';row.hair.image='x';
 assert.deepEqual(packFit(row,f.strength),f);
 assert.deepEqual(Object.keys(defaults()).filter(k=>!(k in f.look)),[]);
});
test('changed files are refused, and other characters never take a fit',()=>{
 const bad=[f=>f.shape.arc.pop(),f=>f.shape.chin=99,f=>f.shape.nose=null,f=>f.strength=2,f=>f.look.palette.skin='red',f=>delete f.look.palette.iris,
  f=>f.look.patches.nose='AAAA',f=>f.look.patches.left=btoa(String.fromCharCode(...Array(51*51).fill(100))),f=>f.hair.fringe[3]=NaN,f=>f.basic.width=1,f=>f.look.enabled=1,f=>f.v=2];
 for(const change of bad){const f=sample();change(f);assert.throws(()=>readStyle({fit:f},'c06'),change.toString())}
 const f=sample();f.more='x';f.look.patches.other='x';
 const clean=readStyle({fit:f},'c06').fit;assert.ok(!('more' in clean)&&!('other' in clean.look.patches));
 for(const id of codes.filter(c=>c!=='c06'))assert.throws(()=>readStyle({fit:sample()},id));
});
test('the face replaces older face settings, and clothes, body and projects keep working',()=>{
 const style=withFit({portrait:{width:0,length:0},face:{jaw:9},skin:'#112233',hair:'#112233',haircut:'ponytail01',shirt:'#445566',outfit:'tank',bodyMode:'android'},sample());
 assert.deepEqual(Object.keys(style).sort(),['bodyMode','fit','outfit','shirt']);
 const p=project({format:'hs-project/1',id:'c06',style,shape:{},move:'Still',gaze:0,time:0,keys:[[0,0,0,0,0,.5,.5,0],[4,0,0,0,0,.5,.5,0]]});
 assert.deepEqual(p.style.fit,sample());assert.ok(JSON.stringify(p).length<131072);
});
test('presets are painted relative to the fitted skin',()=>{
 const {look}=sample(),base=[236,187,157];
 assert.deepEqual(skinTone(base,{...look,amount:0}).map(Math.round),base);
 const dark={...look,palette:{...look.palette,skin:'#5a3a28',cheek:'#5a3a28'}},tone=skinTone(base,dark);
 assert.ok(tone[0]<150&&tone[0]>60,tone.join());
});
test('the pages lead into each other in the same tab',()=>{
 for(const page of ['web/index.html','web/playground.html']){
  const links=text(page).match(/<a [^>]*href="fit\.html[^>]*>/g);assert.equal(links.length,2);
  for(const a of links)assert.ok(!a.includes('target='),page);
 }
 const page=text('web/fit.html');assert.match(page,/id="use"/);assert.equal(page.match(/class="[^"]*home"/g).length,2);
});
