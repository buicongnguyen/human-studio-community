/* Human Studio Community · © 2026 Bui Cong Nguyen · SolluxLabs.com
 * SPDX-License-Identifier: MPL-2.0 */
import './canvas.mjs';import test from 'node:test';import assert from 'node:assert/strict';
import {page} from './actor.mjs';import {Stopped} from '../src/change.js';import {child,adult} from '../src/story/people.js';
globalThis.matchMedia??=()=>({matches:false});
for(const [name,make] of [['a child',()=>child('k04f','')],['a child in a costume',()=>child('k04f','kimono')],['a grown-up',()=>adult('c06','')]])test(name+' takes the pictures along',async()=>{
 const before=page.images,a=await make();assert.ok(page.images>before);a.dispose();assert.equal(page.images,before);
});
test('a grown-up of the story stops, too, when nobody waits',async()=>{const before=page.images;await assert.rejects(adult('c06','',{wanted:()=>false}),Stopped);assert.equal(page.images,before)});
