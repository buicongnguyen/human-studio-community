/* Human Studio Community · Original code © 2026 Bui Cong Nguyen · SolluxLabs.com
 * SPDX-License-Identifier: MPL-2.0
 * This Source Code Form is subject to the terms of the Mozilla Public
 * License, v. 2.0. If a copy of the MPL was not distributed with this
 * file, You can obtain one at https://mozilla.org/MPL/2.0/. */
import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {choices} from '../src/choices.js';
import {entries} from '../src/languages.js';
import {catalog} from '../src/catalog.js';

const page=readFileSync(new URL('../web/index.html',import.meta.url),'utf8');
const app=readFileSync(new URL('../src/app.js',import.meta.url),'utf8');
const all=(re,text=page)=>[...text.matchAll(re)].map(m=>m[1]);

test('the menu follows the order of work and every step has options',()=>{
 const steps=all(/data-panel="(\w+)"/g);
 assert.deepEqual(steps,['Character','Body','Face','Motion','Scene','Save']);
 for(const step of steps)assert.ok(page.includes('<div data-tool="'+step+'"'),step);
 // The options sit beside the steps, before the view.
 assert.ok(page.indexOf('class="rail"')<page.indexOf('<aside>')&&page.indexOf('</aside>')<page.indexOf('class="stage"'));
});
test('options are on screen as buttons, not inside closed menus',()=>{
 assert.deepEqual(all(/<select id="(\w+)"/g),['language']);
 assert.deepEqual(all(/<summary>([^<]+)/g),['Originals · local R26 files']);
});
test('every id that the editor asks for exists once',()=>{
 const ids=all(/\sid="([\w-]+)"/g);
 assert.equal(new Set(ids).size,ids.length);
 const built=/^(fit-|color-$)/;
 const used=['app','body','song','portrait','language-ui'].flatMap(f=>{
  const src=f==='app'?app:readFileSync(new URL('../src/'+f+'.js',import.meta.url),'utf8');
  return all(/(?:\$|getElementById)\('([\w-]+)'\)/g,src);
 });
 for(const id of new Set(used))assert.ok(built.test(id)||ids.includes(id),id);
});
test('all fixed texts and labels of the editor are translated',()=>{
 const own=new Set(['H','EN','◐','→','GitHub ↗','MakeHuman CC0','Google GNM','SolluxLabs.com','Human Studio','· Created by Bui Cong Nguyen ·','Created by Bui Cong Nguyen ·','·','Good Morning, Little Village','▶ Good Morning, Little Village','0.00 / 4 s','A','English']);
 const body=page.slice(page.indexOf('<body>')).replace(/<(script|svg|style)[\s\S]*?<\/\1>/g,'').replaceAll('&amp;','&');
 const texts=all(/>([^<>]+)</g,body).map(t=>t.trim()).filter(Boolean).concat(all(/\s(?:title|aria-label)="([^"]+)"/g,body));
 assert.ok(texts.length>120);
 // Portraits use the theme's colors, so the window stays readable in both themes.
 assert.ok(!/<(?!img)[^>]+\sstyle=/.test(body));
 assert.deepEqual([...new Set(texts)].filter(t=>!own.has(t)&&!entries.has(t)),[]);
});
// With an old mark a browser goes on with the helper that it kept, next to a new page.
test('the helpers have the same version mark as the page',()=>{
 const mark=page.match(/app\.js\?v=(\w+)/)[1],used=['fit/looks','fit/measure','fit/sums-away','away','skin-work'].flatMap(f=>readFileSync(new URL('../src/'+f+'.js',import.meta.url),'utf8').match(/\?v=\w+/g));
 assert.deepEqual(used,Array(5).fill('?v='+mark));
});
test('each character has a portrait in the picture strip',()=>{
 const strip=readFileSync(new URL('../web/cast.webp',import.meta.url));
 // VP8X stores the canvas size minus one in 24-bit fields.
 assert.equal(strip.toString('latin1',12,16),'VP8X');
 assert.equal(strip.readUIntLE(24,3)+1,144*catalog.length);
 const css=readFileSync(new URL('../web/editor.css',import.meta.url),'utf8');
 assert.ok(css.includes('calc(var(--n)*100%/'+(catalog.length-1)+') 0/'+catalog.length*100+'% 100%'));
});

function stage(t){
 const node=tag=>{
  const n={tag,attrs:{},kids:[],dataset:{},disabled:false,setAttribute:(k,v)=>{n.attrs[k]=String(v)},append:(...k)=>{n.kids.push(...k);for(const c of k)c.parent=n},
   remove(){n.parent.kids.splice(n.parent.kids.indexOf(n),1)},replaceChildren(){n.kids=[]},querySelectorAll:()=>n.kids.filter(c=>c.dataset.value),focus(){document.activeElement=n}};
  return n;
 };
 const before=Object.getOwnPropertyDescriptor(globalThis,'document');
 t.after(()=>{if(before)Object.defineProperty(globalThis,'document',before);else delete globalThis.document});
 globalThis.document={createElement:node,activeElement:null};
 return node;
}
const pressed=box=>box.kids.map(b=>b.attrs['aria-pressed']);
test('one tap picks an option, and code can set or clear it without a pick',t=>{
 const box=stage(t)('div'),picked=[];
 const list=choices(box,v=>picked.push(v));
 list.fill([['a','One'],['b','Two']]);
 assert.deepEqual(pressed(box),['false','false']);
 box.kids[1].onclick();
 assert.deepEqual(picked,['b']);assert.equal(list.value,'b');assert.deepEqual(pressed(box),['false','true']);
 box.kids[1].onclick();assert.equal(picked.length,2,'a second tap on an action plays it again');
 list.value='a';assert.deepEqual(pressed(box),['true','false']);assert.equal(picked.length,2);
 list.value=null;assert.deepEqual(pressed(box),['false','false']);
 list.add(3,'Three');list.value=3;assert.deepEqual(pressed(box),['false','false','true']);
 list.remove('3');list.remove('missing');assert.equal(box.kids.length,2);
});
test('buttons already in the page work, and arrow keys skip disabled ones',t=>{
 const node=stage(t),box=node('div'),picked=[];
 for(const v of ['0','Head','90']){const b=node('button');b.dataset.value=v;box.append(b)}
 const list=choices(box,v=>picked.push(v));list.value='0';
 const key=k=>{let stopped=false;box.onkeydown({key:k,preventDefault(){stopped=true}});return stopped};
 assert.equal(key('ArrowRight'),false,'no button has the focus');
 box.kids[0].focus();box.kids[1].disabled=true;
 assert.ok(key('ArrowRight'));assert.equal(document.activeElement,box.kids[2]);
 key('ArrowRight');assert.equal(document.activeElement,box.kids[0]);
 assert.equal(key('Enter'),false);assert.deepEqual(picked,[]);
});
