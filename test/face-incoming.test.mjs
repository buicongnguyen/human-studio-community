/* Human Studio Community · Original code © 2026 Bui Cong Nguyen · SolluxLabs.com
 * SPDX-License-Identifier: MPL-2.0
 * This Source Code Form is subject to the terms of the Mozilla Public
 * License, v. 2.0. If a copy of the MPL was not distributed with this
 * file, You can obtain one at https://mozilla.org/MPL/2.0/. */
// Pictures by paste, by drag and drop, and by link.
import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {pictureLink,incoming,fromClipboard,openLink,messages} from '../src/fit/incoming.js';
const text=name=>readFileSync(new URL('../'+name,import.meta.url),'utf8');
const data=(texts={},files=[])=>({files,getData:type=>texts[type]||''});
const png={type:'image/png'},clip={type:'video/mp4'},pdf={type:'application/pdf'};

test('picture links are cleaned, other text is not a link',()=>{
 for(const [given,want] of Object.entries({
  ' https://a.org/x.jpg?w=2&h=3 ':'https://a.org/x.jpg?w=2&h=3','http://a.org/x.jpg':'https://a.org/x.jpg',
  '//a.org/x.jpg':'https://a.org/x.jpg','a.org/x.jpg':'https://a.org/x.jpg',
  'https://www.google.co.kr/imgres?imgurl=http%3A%2F%2Fa.org%2Fx.jpg&imgrefurl=https%3A%2F%2Fb.org':'https://a.org/x.jpg',
  'data:image/png;base64,AA':'data:image/png;base64,AA'}))assert.equal(pictureLink(given),want,given);
 for(const bad of ['',null,'hello','two words','javascript:alert(1)','file:///c:/x.jpg','blob:https://a.org/1','data:text/html,x','data:image/svg+xml,x','https://me:pw@a.org/x.jpg','https://www.google.com/imgres?q=1'])assert.equal(pictureLink(bad),null,String(bad));
});
test('the picture itself comes before any link',()=>{
 const html='<a href="https://a.org/page"><img alt="x" data-src="https://a.org/no.jpg" src="https://a.org/x.jpg?a=1&amp;b=2"></a>';
 assert.deepEqual(incoming(data({'text/html':html},[png])),{file:png});
 assert.deepEqual(incoming(data({'text/html':html,'text/uri-list':'https://a.org/page'})),{link:'https://a.org/x.jpg?a=1&b=2'});
 assert.deepEqual(incoming(data({'text/uri-list':'# note\r\nhttps://a.org/x.jpg'})),{link:'https://a.org/x.jpg'});
 assert.deepEqual(incoming(data({},[pdf,clip])),{file:clip});assert.deepEqual(incoming(data({},[pdf])),{file:pdf});
 assert.equal(incoming(data({'text/plain':'some words'})),null);assert.equal(incoming(null),null);
});
test('the Paste button reads a picture or a link, and explains a refusal',async()=>{
 const item=parts=>({types:Object.keys(parts),getType:async t=>new Blob([parts[t]],{type:t})}),read=parts=>({read:async()=>[item(parts)]});
 assert.equal((await fromClipboard(read({'text/html':'<img src="https://a.org/x.jpg">','image/png':'x'}))).file.type,'image/png');
 assert.deepEqual(await fromClipboard(read({'text/plain':'https://a.org/x.jpg'})),{link:'https://a.org/x.jpg'});
 await assert.rejects(fromClipboard(read({'text/plain':'words'})),{message:messages.empty});
 await assert.rejects(fromClipboard({read:async()=>{throw Error('NotAllowed')}}),{message:messages.denied});
 await assert.rejects(fromClipboard({}),{message:messages.denied});
});
test('a link opens without cookies or referrer, and a refused or slow website is explained',async()=>{
 let act;globalThis.Image=class{set src(v){this.url=v;if(v)act(this)}};
 try{
  act=i=>queueMicrotask(()=>i.onload());const img=await openLink('https://a.org/x.jpg');
  assert.deepEqual([img.crossOrigin,img.referrerPolicy,img.url],['anonymous','no-referrer','https://a.org/x.jpg']);
  act=i=>queueMicrotask(()=>i.onerror());await assert.rejects(openLink('https://a.org/x.jpg'),{message:messages.blocked});
  act=()=>{};await assert.rejects(openLink('https://a.org/x.jpg',5),{message:messages.slow});
 }finally{delete globalThis.Image}
});
test('the page can read pictures from other websites but not send to them',()=>{
 const html=text('web/fit.html'),csp=/Security-Policy" content="([^"]+)/.exec(html)[1],rule=n=>csp.split(';').map(s=>s.trim()).find(s=>s.startsWith(n+' '));
 assert.match(rule('img-src'),/ https:$/);
 assert.equal(rule('connect-src'),"connect-src 'self' blob: data: https://storage.googleapis.com");
 assert.match(html,/name="referrer" content="no-referrer"/);
 for(const id of ['add','link','paste'])assert.ok(html.includes(`id="${id}"`),id);
 assert.doesNotMatch(text('src/fit/incoming.js'),/fetch\(|XMLHttp|sendBeacon|localStorage/);
});
