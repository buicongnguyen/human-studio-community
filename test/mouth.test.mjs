/* Human Studio Community · © 2026 Bui Cong Nguyen · SolluxLabs.com
 * SPDX-License-Identifier: MPL-2.0 */
import test from 'node:test';
import assert from 'node:assert/strict';
import {sounds,saying,tongue,lay,line,sung,shapeAt,living,listener,blinkAt,accentAt,FACE,names,SAID} from '../src/mouth.js';
import {village,plain} from '../src/song.js';
import {FEEL,between,mouthOf,glances} from '../src/story/script.js';
import lyrics from '../web/good-morning-little-village.lyrics.json' with {type:'json'};
const fine=o=>Object.values(o).every(v=>Number.isFinite(v)&&v>=0&&v<=1);

test('words become sounds in eight languages',()=>{
 const cases={en:{Mom:'PAP',five:'FAIF',you:'IU',shape:'CEIP',wake:'UEIK',three:'DRI',phone:'FOUT'},fr:{maman:'PAPA',beurre:'PUR',vous:'FU'},es:{mamá:'PAPA',vamos:'PAPOS',jugar:'KUKAR'},pt:{quer:'KER'},vi:{Mẹ:'PE',không:'KOK',làm:'TAP',phở:'F@'},ko:{엄마:'@PPA',밥:'PAP'},ja:{まま:'PAPA',ふ:'FU',きょう:'KOU'},zh:{妈妈:'PAPA',我:'UO'}};
 for(const [lang,list] of Object.entries(cases))for(const [word,want] of Object.entries(list))assert.equal(sounds(word,lang),want,lang+' '+word);
 assert.deepEqual(['Hello','Mẹ ơi','안녕','おはよう','你好','¿Qué?','Não'].map(t=>tongue(t)),['en','vi','ko','ja','zh','es','pt']);
 assert.equal(tongue('Bonjour maman','fr'),'fr');assert.equal(sounds('?!'),'');assert.equal(sounds('123'),'');
});
test('consonants stay short in a long note, and the vowel fills it',()=>{
 for(const D of [.25,.6,3]){
  const list=lay('PAP',1,1+D);assert.ok(Math.abs(list.at(-1).e-1-D)<1e-9);
  for(const s of list)if(s.v==='P')assert.ok(s.e-s.t<=.0851);
  list.forEach((s,i)=>{assert.ok(s.e>s.t);if(i)assert.ok(Math.abs(s.t-list[i-1].e)<1e-9)});
 }
});
test('lips always meet for m, b and p, and touch the teeth for f and v',()=>{
 for(const loud of [.3,.55,1])for(const [text,letter] of [['Mom, bake a big apple pie','P'],['five very fine leaves','F']]){
  const list=line(text,1.9),open=Math.max(...list.filter(s=>s.v==='A').map(s=>shapeAt(list,(s.t+s.e)/2,loud).jawOpen));assert.ok(open>.25,'open '+open);
  for(const s of list.filter(s=>s.v===letter)){const m=shapeAt(list,(s.t+s.e)/2,loud);assert.ok(m.jawOpen<.03&&m.mouthOpenLips<.06,text+' '+s.t);assert.ok(letter==='P'?m.mouthPress>.5:m.mouthRaise>.5)}
 }
});
test('louder opens the jaw and silence closes it; the movement never jumps',()=>{
 const list=line('Of course! What shape would you like?',2.4),a=list.find(s=>s.v==='A'),t=(a.t+a.e)/2;
 assert.ok(shapeAt(list,t,1).jawOpen>shapeAt(list,t,.4).jawOpen);const q=shapeAt(list,t,0);assert.ok(q.jawOpen<.01&&q.mouthOpenLips<.01);
 let last;for(let t=-.5;t<3;t+=1/120){const m=shapeAt(list,t);assert.ok(fine(m));if(last)for(const n of names)assert.ok(Math.abs(m[n]-last[n])<.24,n+' at '+t);last=m}
 assert.ok(Object.values(last).every(v=>v<.02));
});
test('a rounded vowel rounds the lips before it starts',()=>{
 const list=line('see you',1.2),u=list.plain.find(s=>s.v==='U');assert.ok(shapeAt(list,u.t-.03).mouthPucker>.3);
});
test('the song: every word has sounds, and the mouth rests when nobody sings',()=>{
 for(const w of lyrics.lines.flatMap(l=>l.words))assert.ok(sounds(w.w).length,w.w);
 assert.ok(Object.values(village(.3)).every(v=>v<.02));
 const heard=Array.from({length:1300},(_,i)=>village(i/25));assert.ok(heard.every(fine));
 for(const n of ['jawOpen','mouthPucker','mouthPress','mouthStretch'])assert.ok(heard.some(m=>m[n]>.3),n);
 // A caption that starts early waits for the voice.
 assert.ok(sung([{w:'wake',t:0,e:1}],'en',t=>t>.5?1:0)[0].t>=.48);
 assert.ok(fine(plain({open:1,round:1}))&&plain({open:1,round:1}).mouthPucker>plain({open:1,round:0}).mouthPucker);
});
test('a line of the story follows its recording, also without written words',()=>{
 const curve=Float32Array.from({length:150},(_,i)=>i>=60&&i<120?.9:0),row={text:'Mom, look at the star',seconds:3,voice:{curve}},jaw=(r,a,b)=>Math.max(...Array.from({length:30},(_,i)=>mouthOf(r,a+(b-a)*i/29).jawOpen));
 for(const r of [row,{...row,text:''}]){assert.ok(jaw(r,0,1)<.02);assert.ok(jaw(r,1.3,2.3)>.25);assert.ok(jaw(r,2.6,3)<.02)}
 assert.ok(jaw({text:'Hello there',seconds:1},0,1)>.25);assert.ok(Object.values(mouthOf({text:'Hello',seconds:1},5)).every(v=>v===0));
});
test('an unknown sound: open for a dark vowel, wide for a bright one, narrow for a hiss, closed in silence',()=>{
 const hz=47,sound=f=>Float32Array.from({length:512},(_,i)=>f(i*hz)),dark=sound(h=>h>250&&h<950?-28:h<3000?-62:-85),bright=sound(h=>h>250&&h<600?-32:h>1700&&h<2900?-36:-70),hiss=sound(h=>h>4200&&h<8000?-40:-62),none=sound(()=>-Infinity);
 const hear=listener(),run=(s,n)=>{let m;for(let i=0;i<n;i++)m=hear(s,hz).mouth;assert.ok(fine(m));return m};
 for(let i=0;i<6;i++){run(dark,20);run(bright,20)}
 const d=run(dark,15),b=run(bright,15);assert.ok(d.jawOpen>.2&&b.mouthStretch>d.mouthStretch&&d.mouthPucker+d.mouthFunnel>b.mouthPucker+b.mouthFunnel);
 assert.ok(run(hiss,30).jawOpen<.12);const q=run(none,90);assert.ok(q.jawOpen<.01&&q.mouthPress<.02);
});
test('feelings use the whole face and grow slowly; blinks close and come unevenly',()=>{
 for(const f of Object.values(FEEL)){assert.deepEqual(Object.keys(f),Object.keys(FEEL.calm));assert.ok(fine(living(f)))}
 assert.deepEqual(Object.keys(living({})),FACE);
 assert.ok(living(FEEL.happy).eyeSquintLeft>0&&living(FEEL.surprised).eyeWideLeft>.5&&living(FEEL.worried).mouthFrownLeft>.3);
 assert.ok(living({smile:1,mouth:{mouthPucker:.9}}).mouthSmileLeft<living({smile:1}).mouthSmileLeft);
 assert.equal(living({wide:1,blink:1}).eyeWideLeft,0);assert.deepEqual(between(FEEL.calm,FEEL.happy,1),FEEL.happy);
 const starts=[];let shut=false;for(let t=0;t<120;t+=1/60){const b=blinkAt(t,1);assert.ok(b>=0&&b<=1);if(b>.95&&!shut){starts.push(t);shut=true}if(b<.5)shut=false}
 const gaps=starts.slice(1).map((v,i)=>v-starts[i]);assert.ok(starts.length>25&&starts.length<55);assert.ok(Math.max(...gaps)-Math.min(...gaps)>1.5);
 const words=line('She will love it. Let us start together now',4).words;let brow=0;for(let t=0;t<4;t+=.02){const a=accentAt(words,t);brow=Math.max(brow,a.brow);assert.ok(a.brow<=1&&a.nod<=1&&Math.abs(a.sway)<=1);assert.ok(glances(t).every(v=>Math.abs(v)<.05))}
 assert.ok(brow>.4);
});
test('the back teeth lie in shadow',async()=>{
 const {BufferGeometry,BufferAttribute,Mesh,MeshStandardMaterial}=await import('three'),{shadeTeeth}=await import('../src/studio-light.js');
 const g=new BufferGeometry().setAttribute('position',new BufferAttribute(new Float32Array([0,0,.12,.03,0,.09]),3)),m=new Mesh(g,new MeshStandardMaterial());
 shadeTeeth(m);assert.ok(!g.attributes.color,'only teeth');m.name='mesh_teeth';shadeTeeth(m);
 const c=g.attributes.color;assert.ok(m.material.vertexColors&&c.getX(0)>.85&&c.getX(1)<.3);
});
test('an i or u in front of another vowel is short, the vowel behind it is held; words that hold the first one still do',()=>{
 const held={
  en:'you U we I one A wake E yes E why A your O way E wait E with I when E wonder O young A view U quack A mew U wow O are A I A my A oh O day E now O boy O go O moon U fly A few U see I playing E',
  vi:'yêu E hoa A quá A xuân @ quê E tuổi O khoẻ E thúy I quý I hiểu E thuyền E ngoài A giờ @ già A vui U Túi, U mùi U của U mùa U dịu I mía I khuya I mưa @ người @ mai A nói O cây @ đi I',
  ko:'여 @ 요 O 와 A 별 @ 위 I 왜 E 유 U 사 A 의 I',ja:'や A ゆ U よ O わ A きょ O い I',zh:'我 O 要 A 有 O 月 E 小 A 水 E 会 E 花 A 夜 @ 爱 A 飞 E 走 O',
  fr:'oui I moi A nuit I bien A voix A',es:'bien E agua A fuego E muy I día I río I rey E',pt:'água A quando A dia I lua U rio I muito U não A seu E'};
 for(const [lang,words] of Object.entries(held)){const all=words.split(' ');for(let i=0;i<all.length;i+=2){
  const w=all[i],own=sung([{w,t:0,e:1}],lang),vowels=own.filter(s=>'AEIOU@'.includes(s.v)),long=vowels.reduce((a,b)=>b.e-b.t>a.e-a.t?b:a),why=lang+' '+w+': '+own.map(s=>s.v+(s.e-s.t).toFixed(2)).join(' ');
  assert.equal(long.v,all[i+1],why);if(saying(w,lang)[1].filter(v=>v===1).length>1)continue;for(const s of vowels)if(s!==long)assert.ok(s.e-s.t<=.1701,why);assert.ok(own.at(-1).e>.999,why)}}
 // Every sign of a line is a syllable of its own, and so are two vowels side by side.
 for(const [w,lang,n] of [['아이','ko',2],['우유','ko',2],['あおい','ja',3],['おはよう','ja',4],['わたしはうたう','ja',7],['我爱你','zh',3]])assert.equal(saying(w,lang)[1].filter(v=>v===1).length,n,w);
 // Every word of our song.
 const song=lyrics.lines.flatMap(l=>l.words);let some=0;
 for(const x of song){const own=sung([{...x,t:0,e:1}],'en');own.forEach((s,i)=>{if('IU'.includes(s.v)&&'AEIOU@'.includes(own[i+1]?.v??'-')&&!'AEIOU@'.includes(own[i-1]?.v??'-')){some++;assert.ok(s.e-s.t<=.1701&&own[i+1].e-own[i+1].t>s.e-s.t,x.w)}})}assert.ok(some>=16);
});
test('children and the older mouths keep their times: only the first vowel of a word is held now, the y and w stay as they were',()=>{
 // The rule that the Studio had, where the first vowel of a word was short by mistake.
 const vowel=v=>'AEIOU@'.includes(v),was=(s,a,b,first)=>{const all=[...s],D=b-a,cons=all.filter(v=>!vowel(v)).length,long=all.map((v,i)=>vowel(v)?(i?vowel(all[i-1]):first)?.45:1:0),sum=long.reduce((x,y)=>x+y,0),short=cons?Math.min(sum?.085:D/cons,(sum?.55:1)*D/cons):0,left=D-cons*short;let t=a;
  const spans=long.map(l=>l===0?short:l<1?Math.min(.17,left*l/sum):0),rest=left-long.reduce((x,l,i)=>x+(l&&l<1?spans[i]:0),0),held=long.filter(l=>l===1).length;return all.map((v,i)=>{const d=long[i]===1?rest/held:spans[i],row={v,t,e:t+d};t+=d;return row})};
 let same=0;for(const [w,lang] of [['you','en'],['wake','en'],['quack','en'],['good','en'],['I','en'],['yêu','vi'],['hoa','vi'],['mùa','vi'],['우유','ko'],['おはよう','ja'],['我爱你','zh'],['día','es'],['muito','pt']]){
  const list=sung([{w,t:0,e:1.5}],lang),s=sounds(w,lang),starts=vowel(s[0]);assert.deepEqual(list.plain,was(s,0,1.5,false),w);if(!starts){same++;assert.deepEqual(list.plain,was(s,0,1.5,true),w+' is as it was')}
  // The weights for everybody come from these times, the natural face looks at the others.
  for(const t of [.1,.4,.9,1.4]){const mouth=shapeAt(list,t),plain=shapeAt([...list.plain],t);for(const n of names)assert.equal(mouth[n],plain[n],w);assert.equal(mouth[SAID].list,list)}
 }
 assert.ok(same>=5);const own=line('We make good cookies',2),row=own.plain;assert.ok(own.words.length===4&&row.length===own.length);assert.notDeepEqual(row.map(s=>s.t),own.map(s=>s.t));
});
test('a word that begins with a vowel holds it as long as the voice does',()=>{
 // A long "oh" was sung with closed lips after a sixth of a second.
 const oh=lay('OU',0,2);assert.ok(oh[0].e-oh[0].t>1.7,'oh '+(oh[0].e-oh[0].t));assert.ok(oh[1].e-oh[1].t<=.171);
 const ah=lay('A',0,2);assert.ok(Math.abs(ah[0].e-2)<1e-9);
 // Words that begin with another sound keep their times.
 const row=lay('TOU',0,2).map(s=>+(s.e-s.t).toFixed(3));assert.deepEqual(row,[.085,1.745,.17]);
 for(const list of ['OU','A','IU','UAT','TOU','T','AIA']){const all=lay(list,1,3);assert.ok(Math.abs(all.at(-1).e-3)<1e-9,list);assert.ok(all.every(s=>s.e>s.t))}
 const song=sung([{w:'Oh',t:0,e:2}],'en');assert.ok([.3,.8,1.4].every(t=>shapeAt(song,t,.8).jawOpen>.3));
});
