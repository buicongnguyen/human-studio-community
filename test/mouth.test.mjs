/* Human Studio Community · © 2026 Bui Cong Nguyen · SolluxLabs.com
 * SPDX-License-Identifier: MPL-2.0 */
import test from 'node:test';
import assert from 'node:assert/strict';
import {sounds,tongue,lay,line,sung,shapeAt,living,listener,blinkAt,accentAt,FACE,names} from '../src/mouth.js';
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
 const list=line('see you',1.2),u=list.find(s=>s.v==='U');assert.ok(shapeAt(list,u.t-.03).mouthPucker>.3);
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
