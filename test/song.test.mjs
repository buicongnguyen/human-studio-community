/* Human Studio Community · Original code © 2026 Bui Cong Nguyen · SolluxLabs.com
 * SPDX-License-Identifier: MPL-2.0
 * This Source Code Form is subject to the terms of the Mozilla Public
 * License, v. 2.0. If a copy of the MPL was not distributed with this
 * file, You can obtain one at https://mozilla.org/MPL/2.0/. */
import test from 'node:test';
import assert from 'node:assert/strict';
import {caption,score,length,curve,validateTrack} from '../src/song.js';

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
