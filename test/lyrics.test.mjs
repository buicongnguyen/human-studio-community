/* Human Studio Community · © 2026 Bui Cong Nguyen · SolluxLabs.com
 * SPDX-License-Identifier: MPL-2.0 */
import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {readLyrics,tapped,worded,lyricsFile,split} from '../src/lyrics.js';
import {hanzi} from '../src/hanzi.js';
const plain='# My song\nby somebody\n\n[Verse 1]\nHello sunny morning\n(soft)\nWalk with me\n\n[Chorus]\nLa la la';
test('plain lyrics drop the title, sections and notes, and wait for times',()=>{
 const l=readLyrics(plain);
 assert.deepEqual(l.lines.map(x=>x.text),['Hello sunny morning','Walk with me','La la la']);assert.equal(l.timed,false);
 assert.throws(()=>readLyrics('[Verse]\n\n'));assert.throws(()=>readLyrics('{"lines":3}'));
});
test('lrc files bring their times, also several for one line',()=>{
 const l=readLyrics('[ti:Song]\n[00:12.50]Good night\n[00:02.00][00:20.00]Good day\n[00:05.00]');
 assert.equal(l.timed,true);assert.deepEqual(l.lines.map(x=>[x.t,x.text]),[[2,'Good day'],[12.5,'Good night'],[20,'Good day']]);
 assert.ok(l.lines[0].e<=5);
});
test('taps become times, and the saved file reads back the same',()=>{
 const l=tapped(readLyrics(plain),[1,4.5,9]),words=worded(l).flatMap(x=>x.words);
 assert.equal(words.length,9);for(let i=1;i<words.length;i++)assert.ok(words[i].t>=words[i-1].t&&words[i].e>words[i].t);
 const again=readLyrics(lyricsFile(l,'My song'));
 assert.equal(again.timed,true);assert.deepEqual(again.lines.map(x=>[x.t,x.text]),[[1,'Hello sunny morning'],[4.5,'Walk with me'],[9,'La la la']]);
 assert.equal(tapped(readLyrics(plain),[1]).lines.length,1);
});
test('the lyrics of our own song read with their words',()=>{
 const l=readLyrics(readFileSync(new URL('../web/good-morning-little-village.lyrics.json',import.meta.url),'utf8'));
 assert.ok(l.timed&&l.lines.every(x=>x.words.length));
});
test('languages without spaces are cut into signs',()=>{assert.deepEqual(split('你好，世界'),['你','好，','世','界']);assert.deepEqual(split('きょうは'),['きょ','う','は'])});
test('Chinese characters that no list names get their sound',()=>{
 for(const [c,p] of Object.entries({饼:'P',梦:'P',飞:'F',夫:'F'}))assert.equal(hanzi(c)[0],p,c+' '+hanzi(c));
 assert.match(hanzi('夏'),/A/);
});
