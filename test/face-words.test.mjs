/* Human Studio Community · Original code © 2026 Bui Cong Nguyen · SolluxLabs.com
 * SPDX-License-Identifier: MPL-2.0
 * This Source Code Form is subject to the terms of the Mozilla Public
 * License, v. 2.0. If a copy of the MPL was not distributed with this
 * file, You can obtain one at https://mozilla.org/MPL/2.0/. */
// Every visible word of the Face Fit page in eight languages.
import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync,readdirSync} from 'node:fs';
import {languages,entries as studio} from '../src/languages.js';
import {word,entries} from '../src/fit/words.js';
import {bounds,sort,doubt,check,little} from '../src/fit/checks.js';
import {hints} from '../src/fit/frames.js';
import {messages} from '../src/fit/incoming.js';
import {palettes} from '../src/face-color.js';
import {handles} from '../src/fit/overlay.js';
const others=Object.keys(languages).slice(1),read=name=>readFileSync(new URL('../'+name,import.meta.url),'utf8');
// Names, and words that are the same in some languages.
const same=new Set(['Face Fit · Human Studio','Human Studio','Face Fit','H','COMMUNITY / A06','A06','·','→','','100%','70%','0%','2 mm']);
// Bones, parts of a face and what an exported file says about itself: never on the page.
const inside=/^(Head|Neck|Spine2|Lip|Left|Right|Model unavailable|Escape|Arrow\w+|Stopped|NotAllowedError|[\w+/]{43}=|Invalid displacement|Human-Studio-Face-Fit|Human Studio .*|See Human Studio .*)$/;
const known=text=>entries.has(text)||studio.has(text)||others.every(l=>word(text,l)!==text);
const at=(yaw,more={})=>({faces:1,yaw,size:300,inside:.1,sharp:.5,light:120,clipped:0,mouth:.02,smile:0,eyes:.1,pitch:0,...more});

test('all rows are complete and keep their numbers',()=>{
 const marks=s=>s.match(/\{\d\}/g)?.sort();
 for(const [key,row] of entries){assert.equal(row.length,others.length+1,key);for(const cell of row){assert.ok(cell.trim()===cell&&cell,key);assert.deepEqual(marks(cell),marks(key),key+' / '+cell)}}
});
test('everything written on the page has a translation',()=>{
 const html=read('web/fit.html').replace(/<head>[^]*<\/head>|<svg[^]*?<\/svg>|<script[^]*?<\/script>|<!--[^]*?-->|<output[^]*?<\/output>/g,''),lost=[];
 const plain=s=>s.replaceAll('&amp;','&').replaceAll('&nbsp;',' ').trim().replace(/\s+/g,' ');
 for(const text of html.split(/<[^>]*>/).map(plain))if(!same.has(text)&&!/^[−+]\d+°$/.test(text)&&!known(text))lost.push(text);
 for(const [,text] of html.matchAll(/\s(?:title|aria-label|placeholder)="([^"]*)"/g))if(!known(plain(text)))lost.push(text);
 assert.deepEqual(lost,[]);
});
test('every sentence of the code has a translation',()=>{
 const lost=[];
 for(const file of readdirSync(new URL('../src/fit/',import.meta.url)).filter(f=>!/^(words|materials|saved|lattice|people)\.js$/.test(f))){
  // Sentences and labels start with a capital letter. Parts of sentences are tested below, where they are put together.
  for(const [,text] of read('src/fit/'+file).replace(/\/\*[^]*?\*\/|\/\/ .*$/gm,'').matchAll(/'([A-Z][^'\n]*[a-z][^'\n]*)'/g))
   if(!/ $|45°\.$/.test(text)&&!inside.test(text)&&!known(text))lost.push(file+': '+text);
 }
 assert.deepEqual(lost,[]);
});
test('sentences that are put together are translated as a whole',()=>{
 const said=new Set([...Object.values(hints),...Object.values(messages),...Object.values(handles),
  ...Object.keys(palettes.skin),...Object.keys(palettes.iris),'about 42° · to your left','12° · to your right','about 3° · straight','Export ready. Three photos joined. Look at the face over each photo below.',
  'Shoulder · Front error 4.54 → 2.17% of eye spacing at full fit, with hair held fixed. Not a likeness score.','Preparing GLB…','Refining the face · 2 / 4','4 good front views found. Fit face & hair joins them.','More photos that take part: 2. They make the result steadier.',
  'No clear view turned to your left was found. Turn slowly from one shoulder to the other, with light on the face.','No clear front view found. Move a little closer, then try again.','Using template iris. Using template hair color. Raise Makeup to see eyeliner and shadow.','Tap the photo to sample skin.']);
 for(const i of [0,1,2])for(const p of [at(i*40),at(40),at(5),at(80),at(40,{size:9,inside:-1,light:9,sharp:.1,pitch:40,eyes:.9,mouth:.9}),at(40,{light:15}),at(40,{light:250,sharp:.2,smile:.9})]){const r=check(p,i,i?at(0):undefined);for(const s of [...r.stop,...r.warn])said.add(s)}
 for(const m of [bounds.miss+1,2,.5]){const r=doubt([{yaw:0,far:300,miss:m},{yaw:20,far:900,miss:m,mouth:3},{yaw:-20,far:900,miss:m}]);for(const s of [...r.stop,...r.warn])said.add(s)}
 for(const r of [sort([at(0),{faces:0},{faces:2}]),sort([at(0),at(30),at(42)]),sort([at(0),at(30)])])for(const s of r.stop)said.add(s);
 for(const p of ['front photo','photo turned to the left','photo turned to the right'])for(const s of [' shows no clear face. Use a clear photo of one face.',' shows more than one face. Cut the picture so that only one is left.',' is turned to the side. Look straight at the camera.'])said.add('The '+p+s);
 said.add(little(20,1));
 for(const lang of others)for(const s of said){
  const t=word(s,lang);assert.ok(t!==s||studio.has(s)||entries.has(s),lang+': '+s);
  assert.doesNotMatch(t,/\{\d\}|\b(The|the photo|photo turned|and photo)\b/,lang+': '+t);
 }
 assert.equal(word('No such text','ko'),'No such text');assert.match(word('about 42° · to your left','ko'),/42°/);assert.equal(word('Clear','en'),'Clear');
});
