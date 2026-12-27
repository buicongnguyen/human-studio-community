/* Human Studio Community · © 2026 Bui Cong Nguyen · SolluxLabs.com
 * SPDX-License-Identifier: MPL-2.0 */
import './canvas.mjs';
import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {gunzipSync,gzipSync} from 'node:zlib';
import {dressed,page} from './actor.mjs';
import {Stopped} from '../src/change.js';
import {setDetail} from '../src/detail.js';
import {LIBRARY} from '../src/library.js';
import {ideas,readDesign} from '../src/design.js';
// Each kind of clothes, hair and body takes another way through the wardrobe, and asks this often whether somebody still waits:
// after each file, before it is unpacked, and after each long step. Detailed has two long steps more.
const own=readDesign(Object.values(ideas)[0].design||Object.values(ideas)[0]);
const ways={plain:['c06.glb',{},2],ponytail:['c06.glb',{haircut:'ponytail01'},3],curls:['c06.glb',{haircut:'curls'},3],donor:['m01.glb',{haircut:'m02'},3],alternate:['m01.glb',{haircut:'m02',outfit:'sport'},2],tank:['c06.glb',{outfit:'tank'},3],
 mine:['c06.glb',{outfit:'mine',design:own},4],kimono:['c06.glb',{outfit:'kimono'},3],coat:['c06.glb',{outfit:'kimono',coat:true},3],library:['m01.glb',{outfit:'library:stand-in'},3],clay:['c06.glb',{bodyMode:'white-clay'},2],android:['m01.glb',{bodyMode:'android'},2]};
const load=globalThis.fetch,hero=gunzipSync(readFileSync(new URL('../web/outfits/hero.outfit',import.meta.url))),cut=hero.indexOf(10),row=Buffer.concat([Buffer.from(JSON.stringify({...JSON.parse(hero.subarray(0,cut)),id:'stand-in',family:'male'})),hero.subarray(cut)]);
globalThis.fetch=async from=>String(from.url||from).startsWith(LIBRARY)?new Response(gzipSync(row)):load(from);
for(const level of ['light','fine'])for(const [name,[src,style,most]] of Object.entries(ways))test('a build stops at each of its steps and leaves nobody: '+name+', '+level,async()=>{
 setDetail(level);let steps=0;(await dressed(src,style,{wanted:()=>{steps++;return true}})).dispose();const before=page.images;assert.equal(steps,most+2*(level==='fine'));
 for(let stop=1;stop<=steps;stop++){let asked=0;await assert.rejects(dressed(src,style,{wanted:()=>++asked<stop}),err=>{if(err instanceof Stopped)return true;throw err});assert.equal(asked,stop);assert.equal(page.images,before,name+' leaves a picture behind at '+stop)}
});
