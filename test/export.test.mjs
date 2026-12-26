/* Human Studio Community · Original code © 2026 Bui Cong Nguyen · SolluxLabs.com
 * SPDX-License-Identifier: MPL-2.0
 * This Source Code Form is subject to the terms of the Mozilla Public
 * License, v. 2.0. If a copy of the MPL was not distributed with this
 * file, You can obtain one at https://mozilla.org/MPL/2.0/. */
import test from 'node:test';
import assert from 'node:assert/strict';
import {exportRig} from '../src/export.js';
import {readFileSync} from 'node:fs';

test('export rejects non-public rigs and local animation sources before loading',async()=>{
 for(const src of ['blob:local','private.glb','../s06.glb','s09.glb','s06.glb?alt','x/s08.glb'])
  await assert.rejects(exportRig({src,move:'Walk'}),/Unsupported/);
 await assert.rejects(exportRig({src:'s06.glb',move:'my:gone:1'}),/Unsupported/);
});
test('both editor pages expose identical license and export controls',()=>{
 const read=n=>readFileSync(new URL('../web/'+n+'.html',import.meta.url),'utf8');
 assert.equal(read('index'),read('playground'));
 for(const id of ['record','glb','animated'])assert.ok(read('index').includes('id="'+id+'"'));
 assert.ok(read('support').includes('MPL 2.0'));
});
