/* Human Studio Community · Original code © 2026 Bui Cong Nguyen · SolluxLabs.com
 * SPDX-License-Identifier: MPL-2.0
 * This Source Code Form is subject to the terms of the Mozilla Public
 * License, v. 2.0. If a copy of the MPL was not distributed with this
 * file, You can obtain one at https://mozilla.org/MPL/2.0/. */
import test from 'node:test';
import assert from 'node:assert/strict';
import {caption,score,length,curve,validateTrack,singer} from '../src/song.js';
import lyrics from '../web/good-morning-little-village.lyrics.json' with {type:'json'};
import timing from '../web/good-morning-little-village.mouth.json' with {type:'json'};

test('welcome vocals start on the first tap, share the lyric clock and leave the full song intact',t=>{
 const mock=(key,value)=>{
  const old=Object.getOwnPropertyDescriptor(globalThis,key);
  Object.defineProperty(globalThis,key,{value,configurable:true});
  t.after(()=>{if(old)Object.defineProperty(globalThis,key,old);else delete globalThis[key]});
 };
 mock('cancelAnimationFrame',()=>{});
 mock('AudioContext',class{
  createDelay(){return {delayTime:{value:0},connect(){}}}
  createAnalyser(){return {frequencyBinCount:512,connect(){}}}
  createMediaElementSource(){return {connect:node=>node}}
  resume(){return Promise.resolve()}
 });
 const starts=[];
 const music={
  currentTime:0,play(){starts.push([this.src,this.currentTime]);return Promise.resolve()},
  pause(){},hasAttribute(){return !!this.src},removeAttribute(){delete this.src},load(){this.currentTime=0}
 };
 const elements={music,play:{parentElement:{}},songBar:{hidden:true},lyrics:{},songEnd:{},village:{},songDemo:{},songPick:{},songFile:{},...Object.fromEntries(['songWords','songKeep','songWordsBox','songText','songUse','songTapBox','songTapText','songTap','songBack','songDone'].map(id=>[id,{}]))};
 const noop=()=>{};
 const song=singer(id=>elements[id],noop,noop,noop,noop);
 assert.deepEqual(starts,[]);
 song.playWelcome();
 assert.equal(starts.length,1);
 const [[src,start]]=starts;
 assert.equal(src,'good-morning-little-village.m4a');
 assert.ok(start>=lyrics.lines[0].t&&start<lyrics.lines[0].words[0].e);
 assert.equal(elements.songBar.hidden,false);
 assert.equal(song.active,true);
 assert.equal(caption(start).word,0);
 assert.equal(curve(timing,start).open,0);
 assert.ok(Array.from({length:10},(_,i)=>curve(timing,start+i/25).open).some(open=>open>.1));
 music.ended=true;
 music.onended();
 assert.equal(song.active,false);
 assert.equal(elements.play.parentElement.hidden,false);
 elements.village.onclick();
 assert.deepEqual(starts[1],['good-morning-little-village.m4a',0]);
 elements.songEnd.onclick();
 assert.equal(elements.songBar.hidden,true);
});

test('vowel demo closes during breaks and at the end',()=>{
 assert.equal(score(2.91).open,0);
 assert.equal(score(length).open,0);
 assert.equal(score(.59).round,1);
});
test('vocal tracks interpolate between frames and end at rest',()=>{
 const track=validateTrack({fps:25,scale:99,open:[0,99],pucker:[99,0]});
 assert.deepEqual(curve(track,.02),{open:.5,round:.5});
 assert.deepEqual(curve(track,2),{open:0,round:0});
});
test('malformed timing data cannot overdrive mouth controls',()=>{
 const track={fps:25,scale:99,open:[10]};
 for(const bad of [{fps:0},{open:[100]},{pucker:[]},{scale:0},{open:['10']}]){
  assert.throws(()=>validateTrack({...track,...bad}));
 }
});
test('song lyrics follow playback time, including backward seeks',()=>{
 assert.equal(caption(0).line,undefined);
 assert.equal(caption(6.9).word,2);
 assert.equal(caption(4.6).word,0);
 assert.equal(caption(10.5).line.t,10.5);
 assert.equal(caption(54).line,undefined);
});
