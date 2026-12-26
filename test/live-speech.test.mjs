/* Human Studio Community · © 2026 Bui Cong Nguyen · SolluxLabs.com
 * SPDX-License-Identifier: MPL-2.0 */
// The mouth and the tongue of a grown-up in speech and song. Children keep the plain weights of mouth.js.
import './canvas.mjs';
import test from 'node:test';
import assert from 'node:assert/strict';
import * as T from 'three';
import {middle,hole,still,posed,toLip,edge} from './mouth-line.mjs';
import {line,sung,shapeAt,mix,listener,living,shapes,names,SAID} from '../src/mouth.js';
import {speak,ruled,corners,row,visemes,SOUNDS,SPEECH,TONGUE,STICK} from '../src/live-speech.js';
import {mouthOf} from '../src/story/script.js';
import {village,plain as slow} from '../src/song.js';
const {dressed}=await import('./actor.mjs');
const {codes}=await import('../src/catalog.js');
const natural=async src=>{const a=await dressed(src,{});await a.natural.complete(['face']);return a},is=(o,n)=>o.morphTargetInfluences[o.morphTargetDictionary[n]];
const fast=line('pama taka fava mobi pama taka',2,'es');// 12 syllables in two seconds.

test('every way to a mouth tells what is said, out of sight: story, recording, song, microphone',()=>{
 const row={text:'Good morning!',seconds:1},voice={curve:new Float32Array(50).fill(.6)},hear=listener()(Float32Array.from({length:512},()=>-40),23).mouth;
 for(const mouth of [mouthOf(row,.4),mouthOf({...row,voice},.4),mouthOf({text:'',seconds:1,voice},.4),village(20),slow({open:.7,round:.2}),hear]){
  assert.ok(mouth[SAID]);assert.ok(living({mouth})[SAID]);assert.ok(living({mouth:{...mouth}})[SAID]===undefined,'a copy is only the weights');
  assert.deepEqual(Object.keys(mouth).sort(),[...names].sort(),'nothing new to see for children');
 }
 assert.equal(living({smile:1})[SAID],undefined);
});
test('only known shapes, between 0 and 1; silence is a calm mouth; every sound has its own',()=>{
 assert.deepEqual(Object.keys(SOUNDS).sort(),Object.keys(shapes).sort());
 for(let t=-.3;t<2.4;t+=.01)for(const [n,v] of Object.entries(speak(fast,t)))assert.ok(v>=0&&v<=1&&SPEECH.includes(n),n);
 const vowel=[{v:'A',t:0,e:1}];assert.ok(speak(vowel,.5).jawOpen>.4);for(const v of Object.values(speak(vowel,.5,0)))assert.equal(v,0);
 for(const v of Object.values(speak(fast,3)))assert.ok(v<1e-3);
});
test('fast speech still closes the lips, reaches the teeth and lifts the tongue',()=>{
 for(const s of fast){const mid=speak(fast,(s.t+s.e)/2),why=JSON.stringify(mid);
  if(s.v==='P')assert.ok(mid.mouthSeal>.9&&mid.jawOpen<.05&&mid.mouthOpenLips<.05,why);
  if(s.v==='F')assert.ok(mid.mouthRaise>.85&&mid.mouthUpperUp>.15&&mid.jawOpen<.12,why);
  if(s.v==='T')assert.ok(mid.tongueTip>.85,why);if(s.v==='K')assert.ok(mid.tongueBack>.8,why)}
});
test('a written line in each of the eight languages: lips close, the lower lip bites, vowels open, and it ends calm',()=>{
 const says={en:'Mom, my favourite puppy is very happy.',fr:'Bonjour papa, je vais bien, merci beaucoup.',ja:'ママ、ふわふわのパンが食べたい。',ko:'엄마, 배고파요. 밥 먹어요.',vi:'Mẹ ơi, bữa sáng của mình đâu rồi ạ?',es:'Mamá, vamos a comer pan por la mañana.',pt:'Bom dia, mamãe, você vai fazer pão?',zh:'妈妈，早上好，我们吃包子吧。'};
 for(const [lang,text] of Object.entries(says)){const list=line(text,3,lang);assert.ok(list.length>10,lang);let open=0,closed=0;
  for(const s of list){const w=speak(list,(s.t+s.e)/2);if(s.v==='P'&&s.e-s.t>.03){closed++;assert.ok(w.mouthSeal>.9&&w.jawOpen<.06,lang+' '+JSON.stringify(w))}if(s.v==='A')open=Math.max(open,w.jawOpen)}
  assert.ok(closed>=2&&open>.25,lang+' '+closed+' '+open);for(const v of Object.values(speak(list,3.6)))assert.ok(v<1e-3,lang)}
});
test('the jaw moves without corners: less jerk than the plain weights, at the same speed',()=>{
 const rough=f=>{const a=[];let s=0;for(let t=0;t<2;t+=1/60)a.push(f(t));for(let i=3;i<a.length;i++)s+=(a[i]-3*a[i-1]+3*a[i-2]-a[i-3])**2;return Math.sqrt(s)};
 assert.ok(rough(t=>speak(fast,t).jawOpen)<.8*rough(t=>shapeAt(fast,t).jawOpen));
});
test('a song opens the jaw wider than talking, loud wider than soft; a vowel at the start of a sung word lasts',()=>{
 const song=sung([{w:'la',t:0,e:.8}]),talk=song.slice();assert.ok(speak(song,.5,.8).jawOpen>1.08*speak(talk,.5,.8).jawOpen);assert.ok(speak(talk,.5,.9).jawOpen>1.1*speak(talk,.5,.3).jawOpen);
 for(const [w,lang] of [['oh','en'],['you','en'],['I','en'],['up','en'],['ơi','vi'],['아','ko']]){const s=speak(sung([{w,t:0,e:1.2}],lang),.7,.9);assert.ok(s.jawOpen+s.mouthOpenLips+s.mouthFunnel+s.mouthPucker>.25,w+' closes')}
});
test('lips part in the middle first, and the tongue comes between the teeth only when they are apart',()=>{
 const list=[{v:'P',t:.2,e:.28},{v:'A',t:.28,e:.7}];assert.ok(speak(list,.3)[STICK]>.4);assert.ok(speak(list,.6)[STICK]<.02);
 const side=corners(new Float32Array([1,1,1,1,1,1]),[0,0,0,.02,0,0]);assert.equal(side[1],0);assert.ok(side[4]>1);
 assert.equal(ruled({jawOpen:.02,tongueTeeth:1,tongueTip:0,tongueBack:0}).tongueTeeth,0);assert.deepEqual(mix({A:0}),Object.fromEntries(names.map(n=>[n,0])));
});
test('all adults: lips meet, the lower lip reaches the upper teeth, the tongue goes up but not through the palate, calm stays calm',async()=>{
 for(const code of codes){
  const a=await natural(code+'.glb'),[head,teeth,tongue]=['mesh_head','mesh_teeth','mesh_tongue'].map(n=>a.model.getObjectByName(n)),pose=still(a),say=(v,smile=0)=>pose(living({mouth:shapeAt([{v,t:0,e:.6}],.3),smile}));
  const bite=teeth.geometry.morphAttributes.position[teeth.morphTargetDictionary.jawOpen].array,upper=i=>Math.hypot(bite[3*i],bite[3*i+1],bite[3*i+2])<3e-4;
  say('A');const above=row(posed(teeth),teeth.geometry.index.array,upper,-1);
  say('P',.3);assert.equal(is(head,'mouthSeal'),1);assert.ok(is(head,'mouthOpenLips')<.02&&is(head,'jawOpen')<.02,code);
  // The tongue under the palate, in its three places.
  const was=posed(tongue);
  for(const v of 'TKD'){say(v);const p=posed(tongue);let top=-9;for(let i=0;i<p.length;i+=3){const y=above(p[i],p[i+2]),y0=above(was[i],was[i+2]);if(y===null||y0===null||was[i+1]>y0-3e-4)continue;top=Math.max(top,p[i+1]-y)}assert.ok(top<.0012,code+' '+v+' in the palate '+top);if(v!=='D')assert.ok(top>-.0022,code+' '+v+' does not touch '+top)}
  // The teeth of GNM have a way of their own for each head, so they get the same number.
  say('A');assert.equal(is(teeth,'jawOpen'),is(head,'jawOpen'));assert.ok(is(tongue,'tongueTip')<.05);
  // The singing move makes its own face, and that one is changed too.
  if(code==='c06'){let any=0;for(let t=0;t<2;t+=.1){a.pose([0,0,0,0,.5,.5,0],t,{shape:[0,0,0,0,0],mode:'Studio',move:'Sing',gaze:0,profile:{}});any=Math.max(any,is(tongue,'tongueTip'))}assert.ok(any>.5,'la la la '+any)}
  pose({});pose(living({}));for(const o of [head,teeth,tongue])assert.ok(o.morphTargetInfluences.every(v=>v===0),code+': calm again');
  a.dispose();
 }
});
test('all adults: for m, b, p, f and v the lower lip stays to be seen and the chin nearly still, also in a smile and in running speech',async()=>{
 const lines=[['en','Hello, my name is Sophie. Welcome to my favourite place, very beautiful!',4.2],['vi','Xin chào, mình là Phương. Mời bạn vào nhà uống một ly cà phê phin.',4],['ko','안녕하세요, 제 이름은 소피예요. 만나서 반가워요, 커피 마실래요?',4]];
 for(const code of codes){
  const a=await natural(code+'.glb'),head=a.model.getObjectByName('mesh_head'),teeth=a.model.getObjectByName('mesh_teeth'),pose=still(a),see=face=>{pose(living(face));return middle(head)},calm=see({});
  const g=head.geometry,rest=g.attributes.position.array,part=o=>o.geometry.morphAttributes.position[o.morphTargetDictionary.jawOpen].array,front=edge(teeth.geometry.attributes.position.array,part(teeth)),far=()=>{const skin=posed(head),t=posed(teeth),all=front.map(i=>toLip(T,skin,rest,g.index.array,part(head),new T.Vector3().fromArray(t,3*i))).sort((x,y)=>x-y);return all[all.length>>1]};
  for(const smile of [0,.5]){
   const say=(v,loud=.55)=>see({mouth:shapeAt([{v,t:0,e:.6}],.3,loud),smile}),why=(n,v)=>code+' '+n+' smile '+smile+': '+v.toFixed(2);
   const p=say('P');assert.ok(p.gap<=calm.gap+.05&&p.gap<.9,why('p open',p.gap));assert.ok(p.low>.88*calm.low,why('p lower lip',p.low/calm.low));assert.ok(p.chin-calm.chin<1.5,why('p chin',p.chin-calm.chin));
   const f=say('F'),d=far();assert.ok(Math.abs(d)<1.5,why('f lip to teeth',d));assert.ok(f.low>.7*calm.low,why('f lower lip',f.low/calm.low));assert.ok(f.chin-calm.chin<1.5&&f.gap>1,why('f chin',f.chin-calm.chin));
   // O and U are round: narrower than A, with full lips.
   for(const v of 'OU')assert.ok(say(v).low>1.05*calm.low,why(v+' lower lip',say(v).low/calm.low));
   // The corners come in; an O is a round hole with the tongue as low as in an A, an U a small opening. The gap is measured between points
   // inside the lips: one sees 9 to 10 mm of an O and 2 to 3 mm of an U.
   const corner=()=>1e3*Math.abs(posed(head)[3*2673]),tongue=a.model.getObjectByName('mesh_tongue'),low=()=>tongue.morphTargetInfluences[tongue.morphTargetDictionary.jawOpen];see({});const wide=corner();say('A');const flat=low(),o=say('O');
   assert.ok(o.gap>10.5&&o.gap<14,why('o open',o.gap));assert.ok(corner()<wide-(smile?2.2:3.5),why('o wide',corner()-wide));assert.ok(low()>flat-.05,why('o tongue',low()-flat));const u=say('U');assert.ok(u.gap>3.5&&u.gap<6.5,why('u open',u.gap));assert.ok(corner()<wide-(smile?2.2:3.4),why('u wide',corner()-wide));
   // Running speech: the lip neither goes away nor jumps.
   for(const [lang,text,seconds] of lines){const list=line(text,seconds,lang),low=[];for(let t=-.1;t<seconds+.2;t+=1/30)low.push(see({mouth:shapeAt(list,t),smile}).low/calm.low);
    low.forEach((v,i)=>{assert.ok(v>.65,why(lang+' lower lip',v));for(let k=1;k<=3&&i+k<low.length;k++)assert.ok(Math.abs(low[i+k]-v)<.45,why(lang+' jumps',low[i+k]-v))})}
  }
  a.dispose();
 }
});
// Two faces with a narrow mouth, as Face Fit makes them: only their shape.
const narrow=[{arc:[-.1,-.1,-.1,1.06,.96,.65,.13,-.35,-2.31,-6,-6,-5.09,-.12],chin:7.2,lipY:4.2,noseY:2.6,nose:-1.1,mouth:-3.4,lips:.54,eye:.04,lid:0,tilt:-.16,brow:0,arch:.36,tip:-.19},{arc:[0,-.02,-.75,-2.23,-.96,-.45,-.26,.79,.34,-.32,-.3,.07,-.01],chin:4.24,lipY:-.28,noseY:-.3,nose:-.13,mouth:-1.4,lips:-.28,eye:.35,lid:.04,tilt:.05,brow:-1.04,arch:.03,tip:-.06}]
 .map(shape=>({fit:{v:1,strength:1,shape,basic:{jaw:-.49,nose:-.61,mouth:-.93,lips:.48},colors:{},hair:{valid:false,pulled:false,lift:0},look:{enabled:false,palette:{},overrides:{},patches:{}}}}));
test('go, more, you: an O is a round hole and the lower lip stays a lip, spoken and sung, on all adults and two narrow mouths',async()=>{
 // With all of the funnel and the pucker of GNM at once the red of the lower lip grew to 1.4 times its height and hung over the chin like a tongue.
 // Google's own head does the same with these weights: 1.7 times. Nobody speaks with a mouth that is posed twice.
 for(const [src,style] of [...codes.map(c=>[c+'.glb',{}]),...narrow.map(f=>['c06.glb',f])]){
  const a=await dressed(src,style);await a.natural.complete(['face']);const head=a.model.getObjectByName('mesh_head'),pose=still(a),see=mouth=>{pose(living({mouth}));return hole(head)},calm=see({}).low,name=style.fit?'narrow '+style.fit.shape.mouth:src;
  const lip=(h,what)=>assert.ok(h.low>.85*calm&&h.low<1.25*calm,`${name} ${what}: lower lip ${(h.low/calm).toFixed(2)}`);
  for(const [what,list,t,loud] of [['spoken',[{v:'O',t:0,e:.6}],.3,.55],['loud',[{v:'O',t:0,e:.6}],.3,1],['sung',sung([{w:'oh',t:0,e:1.4}]),.8,.6],['sung loud',sung([{w:'oh',t:0,e:1.4}]),.8,1]]){
   const h=see(shapeAt(list,t,loud));lip(h,'O '+what);assert.ok(h.high>=8&&h.high<=11&&h.round>.76&&h.wide>1.8*h.high&&h.wide<4.5*h.high,name+' O '+what+' '+JSON.stringify(h));
  }
  for(const [what,list,t,loud] of [['spoken',[{v:'U',t:0,e:.6}],.3,.55],['sung loud',sung([{w:'you',t:0,e:1.4}]),.8,1]]){const h=see(shapeAt(list,t,loud));lip(h,'U '+what);assert.ok(h.high>1&&h.high<4.5,name+' U '+what+' '+JSON.stringify(h))}
  for(const word of ['go','more','you']){const list=line(word,.6);for(let t=0;t<.6;t+=.04)lip(see(shapeAt(list,t)),word+' '+t.toFixed(2))}
  a.dispose();
 }
});
test('a long sung note keeps the mouth open to its end, on light heads too, also before the file of the face is there',async()=>{
 for(const [src,file] of [['c06.glb',true],['c06-lite.glb',true],['m02-lite.glb',true],['s08-lite.glb',false]]){
  const a=await dressed(src,{});if(file)await a.natural.complete(['face']);const head=a.model.getObjectByName('mesh_head'),pose=still(a),jaw=(list,t)=>{pose(living({mouth:shapeAt(list,t,.8)}));return is(head,'jawOpen')};
  for(const [w,lang,least] of [['ah','en',.6],['oh','en',.3],['go','en',.3],['day','en',.35],['사랑','ko',.4]]){const list=sung([{w,t:0,e:2}],lang);for(let t=.3;t<1.7;t+=.1)assert.ok(jaw(list,t)>least,src+' '+w+' closes at '+t.toFixed(1)+': '+jaw(list,t));assert.ok(jaw(list,2.5)<.02,'and closes after it')}
  a.dispose();
 }
});
test('a saved VRM figure gets these mouths; one with the plain face keeps its own',()=>{
 const file=names=>({meshes:[{extras:{targetNames:names}}],nodes:[{name:'mesh_head',mesh:0}]}),all={aa:'old'};
 assert.equal(visemes(file(['jawOpen','mouthFunnel','mouthOpenLips',STICK]),all),true);for(const [i,n] of ['jawOpen','mouthFunnel'].entries())assert.ok(Math.abs(all.oh.morphTargetBinds.find(b=>b.index===i).weight-SOUNDS.O[1][n])<1e-9,'oh is the O of speech');assert.ok(all.aa.morphTargetBinds.find(b=>b.index===0).weight>.4);
 const old={aa:'old'};assert.equal(visemes(file(['jawOpen']),old),false);assert.equal(old.aa,'old');assert.ok(TONGUE.length===3);
});
