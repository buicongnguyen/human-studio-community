/* Human Studio Community · Original code © 2026 Bui Cong Nguyen · SolluxLabs.com
 * SPDX-License-Identifier: MPL-2.0
 * This Source Code Form is subject to the terms of the Mozilla Public
 * License, v. 2.0. If a copy of the MPL was not distributed with this
 * file, You can obtain one at https://mozilla.org/MPL/2.0/. */
import test from 'node:test';
import assert from 'node:assert/strict';
import {languages,entries,preferred,translate} from '../src/languages.js';
import {builds,maleBuilds} from '../src/body.js';
test('every body type has a name in all languages',()=>{for(const name of [...Object.keys(builds),...Object.keys(maleBuilds)])assert.ok(entries.has(name),name)});
test('All languages retain parameters and support regional defaults',()=>{
 assert.equal(preferred('vi','en-US'),'vi');
 assert.equal(preferred(null,'pt-BR'),'pt');
 assert.equal(preferred('unknown','de-DE'),'en');
 for(const [key,row] of entries){
  const tokens=s=>s.match(/\{\d+\}/g)?.sort();
  assert.equal(row.length,Object.keys(languages).length);
  for(const v of row){assert.ok(v.trim());assert.deepEqual(tokens(v),tokens(key))}
 }
 assert.equal(translate('Keyframe saved at 1.22 s.','vi'),'Đã lưu khung khóa tại 1.22 giây.');
 assert.equal(translate('Video saved · WEBM','fr'),'Vidéo enregistrée · WEBM');
 assert.equal(translate('A06','ko'),'A06');
 assert.equal(translate('Opening A06…','vi'),'Đang mở A06…');
 for(const lang of Object.keys(languages).filter(k=>k!=='en')){
  for(const label of ['Play song','Switch theme','Language','End song']){
   assert.notEqual(translate(label,lang),label);
  }
 }
});
