/* Human Studio Community · Original code © 2026 Bui Cong Nguyen · SolluxLabs.com
 * SPDX-License-Identifier: MPL-2.0
 * This Source Code Form is subject to the terms of the Mozilla Public
 * License, v. 2.0. If a copy of the MPL was not distributed with this
 * file, You can obtain one at https://mozilla.org/MPL/2.0/. */
import timing from '../web/good-morning-little-village.mouth.json' with {type:'json'};
import lyrics from '../web/good-morning-little-village.lyrics.json' with {type:'json'};
import {sung,shapeAt,mix,listener} from './mouth.js';
import {readLyrics,tapped,worded,lyricsFile} from './lyrics.js';

// The first caption leads the vocal by 640 ms. Ignore the short breath
// before the instrumental intro, but allow a small lead-in to the first word.
const firstWord=lyrics.lines[0].words[0];
const firstVocal=timing.open.findIndex((v,i)=>i/timing.fps>=firstWord.t&&i/timing.fps<firstWord.e&&v>timing.scale*.1);
const welcomeStart=Math.max(0,(firstVocal<0?firstWord.t:firstVocal/timing.fps)-.2);

export function caption(t,lines=lyrics.lines){
 const line=lines.find(l=>l.t<=t&&t<l.e);
 return {line,word:line?.words.findIndex(w=>w.t<=t&&t<w.e)??-1};
}
function karaoke(box){
 let previous,highlight=-1;
 return (t,lines)=>{
  const {line,word}=caption(t,lines);
  if(line!==previous){
   previous=line;highlight=-1;box.hidden=!line;
   box.replaceChildren(...(line?.words||[]).map(({w})=>{
    const span=document.createElement('span');span.textContent=w;return span;
   }));
  }
  if(word!==highlight){
   box.children[highlight]?.classList.remove('now');
   box.children[word]?.classList.add('now');highlight=word;
  }
 };
}
// An original vowel melody. The audio and the mouth envelope share a score.
const notes=[60,64,67,69,67,64,62,0,62,65,69,72,71,67,64,0,69,67,64,60,62,64,67,0,65,64,62,59,60,60,60,0];
export const length=notes.length*.4;
export function score(t){
 const i=Math.floor(t/.4),u=t/.4-i;
 const note=notes[i];
 const open=note?Math.min(1,u*9,(1-u)*5):0;
 return {note,open,round:i%3===1?open:0};
}
export function curve(track,t){
 const f=t*track.fps,i=Math.floor(f),a=f-i;
 const at=v=>((v?.[i]||0)*(1-a)+(v?.[i+1]||0)*a)/track.scale;
 return {open:at(track.open),round:at(track.pucker)};
}
// The words of our song give the shapes, and the voice opens the jaw.
const words=lyrics.lines.flatMap(l=>l.words),said=sung(words,'en',t=>curve(timing,t).open);
/** The mouth for a moment of our song. */
export const village=t=>shapeAt(said,t,Math.max(curve(timing,t).open,.85*curve(timing,t+.06).open));
/** A track with only an opening and a rounding. */
export const plain=({open,round})=>{const r=Math.min(open,round);return mix({A:.95*(open-r),E:.1*open,O:.65*r,U:.35*r})};
export function validateTrack(x){
 const valid=v=>Array.isArray(v)&&v.length===x.open.length&&v.every(n=>Number.isFinite(n)&&n>=0&&n<=x.scale);
 if(!Number.isFinite(x?.fps)||x.fps<=0||x.fps>240||!Number.isFinite(x.scale)||x.scale<=0||
    !x.open?.length||!valid(x.open)||(x.pucker!=null&&!valid(x.pucker)))throw Error('Invalid mouth track');
 return x;
}
function melody(){
 const rate=22050,n=Math.round(rate*length),bytes=new ArrayBuffer(44+n*2),v=new DataView(bytes);
 const tag=(k,s)=>[...s].forEach((c,i)=>v.setUint8(k+i,c.charCodeAt(0)));
 tag(0,'RIFF');v.setUint32(4,36+n*2,true);tag(8,'WAVEfmt ');v.setUint32(16,16,true);
 v.setUint16(20,1,true);v.setUint16(22,1,true);v.setUint32(24,rate,true);
 v.setUint32(28,2*rate,true);v.setUint16(32,2,true);v.setUint16(34,16,true);
 tag(36,'data');v.setUint32(40,n*2,true);
 let phase=0;
 for(let i=0;i<n;i++){
  const t=i/rate,{note,open,round}=score(t);
  const hz=440*2**((note-69)/12);
  phase+=2*Math.PI*hz*(1+.005*Math.sin(32*t))/rate;
  let voice=0;
  for(let h=1;h<=11;h++){
   const f=hz*h,peak=(center,w)=>Math.exp(-(((f-center)/w)**2));
   const gain=.65/h+peak(round?410:800,155)*.51+peak(round?850:1280,205)*.27+peak(2700,260)*.09;
   voice+=gain*Math.sin(phase*h);
  }
  v.setInt16(44+i*2,Math.round(15000*open*Math.tanh(voice)),true);
 }
 return new Blob([bytes],{type:'audio/wav'});
}
// A local lookup key, never the recording. Bound memory even for a long audio file.
async function wordsKey(file){
 const spans=[0,.25,.5,.75,1].map(t=>Math.floor(t*Math.max(0,file.size-16384)));
 const bytes=await new Blob(spans.map(i=>file.slice(i,i+16384))).arrayBuffer();
 const hash=await crypto.subtle.digest('SHA-256',bytes);
 return 'studio-words-'+file.size+'-'+Array.from(new Uint8Array(hash),n=>n.toString(16).padStart(2,'0')).join('');
}
export function singer($,draw,stop,message,restore){
 const audio=$('music'),showLyrics=karaoke($('lyrics'));
 // `own` holds the words of somebody's own song, `tap` the taps while they get their times.
 let own=null,tap=null,title='',output,ctx,meter,delay,bins,hear,heardAt=0,track,demo=false,active=false,frame,url,serial=0;
 function sample(){
  const t=audio.currentTime;
  if(track===timing)showLyrics(t);else if(own?.lines)showLyrics(t,own.lines);
  let mouth;
  if(demo)mouth=score(t);
  else if(track)mouth=curve(track,t);
  else{
   meter.getFloatFrequencyData(bins);
   const now=ctx.currentTime,{mouth:shape,level}=hear(bins,ctx.sampleRate/meter.fftSize,Math.min(.1,Math.max(0,now-heardAt)));heardAt=now;
   // Known words give the shapes, and the sound only opens the jaw.
   if(own?.lines)return {t,open:level,round:0,mouth:shapeAt(own.said,t,.35+.55*level),words:own.words};
   return {t,open:level,round:0,mouth:shape,words:[]};
  }
  return {t,...mouth,mouth:track===timing?village(t):own?.lines?shapeAt(own.said,t,Math.max(mouth.open,.85*curve(track,t+.06).open)):plain(mouth),words:track===timing?words:own?.words??[]};
 }
 function paint(){
  cancelAnimationFrame(frame);
  if(!active)return;
  draw();
  if(!audio.paused)frame=requestAnimationFrame(paint);
 }
 function wear(lyrics){
  const voice=track&&track!==timing?t=>curve(track,t).open:null,lines=worded(lyrics,voice),list=lines.flatMap(l=>l.words);
  own={lyrics,lines,words:list,said:sung(list,lyrics.language,voice)};if(!title)return;
  message('The lips follow your words.');
 }
 // One tap at the start of each line.
 function next(){
  const rows=tap.lyrics.lines,at=rows[tap.times.length];
  $('songTap').hidden=!at;$('songTapText').textContent=at?at.text:'';
  if(!at)finish();
 }
 let localKey=null;
 function saveTimes(lyrics){
  const id=serial;
  localKey?.then(key=>{
   try{
    if(!key)throw Error();
    localStorage.setItem(key,JSON.stringify({language:lyrics.language,lines:lyrics.lines}));
   }catch{if(id===serial)message('Cannot keep the times on this device. Use Save lyrics.')}
  });
 }
 function finish(){
  const {lyrics,times}=tap;tap=null;$('songTapBox').hidden=true;
  if(times.length){wear(tapped(lyrics,times));saveTimes(own.lyrics);$('songKeep').hidden=false;message('Lyrics and times stay on this device. Save lyrics for a copy.')}
 }
 function words_(source){
  const lyrics=readLyrics(source,document.documentElement.lang?.slice(0,2)||'en');
  if(lyrics.timed){tap=null;$('songTapBox').hidden=true;wear(lyrics);paint();return}
  own=null;showLyrics(-1);tap={lyrics,times:[]};$('songTapBox').hidden=false;$('songKeep').hidden=true;audio.currentTime=0;audio.play().catch(()=>{});next();
  message('Tap the button at the start of each line.');
 }
 function close(){
  if(tap?.times.length)saveTimes(tapped(tap.lyrics,tap.times));
  ++serial;own=tap=localKey=null;title='';$('songText').value='';for(const id of ['songTapBox','songKeep','songWordsBox'])$(id).hidden=true;$('songWords').hidden=true;
  active=false;audio.pause();cancelAnimationFrame(frame);
  $('songBar').hidden=true;$('play').parentElement.hidden=false;
  showLyrics(-1);
  if(audio.hasAttribute('src')){audio.removeAttribute('src');audio.load();if(url)URL.revokeObjectURL(url);url=null}
  restore();
 }
 function start(file,timingFile,village=false,fromVocals=false,wordsFile=null){
  stop();close();
  demo=!file&&!village;track=village?validateTrack(timing):null;hear=listener();
  const id=serial;
  if(timingFile&&timingFile.size<3000000)timingFile.text().then(s=>{
   if(id!==serial)return;
   track=validateTrack(JSON.parse(s));if(own)wear(own.lyrics);message('Exact lip timing is on.');
  }).catch(()=>{if(id===serial)message('The lip timing file is not valid. Lips follow the sound instead.')});
  if(file){
   title=file.name.replace(/\.[^.]+$/,'');$('songWords').hidden=false;
   localKey=wordsKey(file).catch(()=>null);
   if(!wordsFile)localKey.then(key=>{
    if(!key||id!==serial||own||tap||$('songText').value)return;
    try{
     const stored=localStorage.getItem(key);if(!stored)return;
     const lyrics=readLyrics(stored);if(!lyrics.timed)return;
     wear(lyrics);$('songKeep').hidden=false;
     $('songText').value=lyrics.lines.map(l=>l.text).join('\n');
     message('Lyrics and times restored from this device.');
    }catch{}
   });
  }
  if(wordsFile&&wordsFile.size<300000)wordsFile.text().then(s=>{if(id===serial)words_(s)}).catch(()=>{if(id===serial)message('The lyrics file could not be read. Lips follow the sound instead.')});
  try{
   if(!ctx){
    ctx=new AudioContext();
    meter=ctx.createAnalyser();meter.fftSize=1024;meter.smoothingTimeConstant=.38;
    bins=new Float32Array(meter.frequencyBinCount);delay=ctx.createDelay(.2);
    ctx.createMediaElementSource(audio).connect(meter);meter.connect(delay);delay.connect(ctx.destination);
   }
   // Lips move a little before the sound they make. For an unknown song the sound waits for them.
   delay.delayTime.value=village||demo?0:.06;
   ctx.resume().catch(()=>{if(id===serial)message('Tap play to start the sound.')});
   active=true;
   $('play').parentElement.hidden=true;$('songBar').hidden=false;
   if(village){
    audio.src='good-morning-little-village.m4a';
    // Queue a seek on the same media clock as the mouth and captions.
    // Keep play() inside the tap handler, including on mobile Safari.
    if(fromVocals)audio.currentTime=welcomeStart;
   }
   else{url=URL.createObjectURL(file||melody());audio.src=url;}
   message(village?'Good Morning, Little Village · 55 s':demo?'♪ Short melody':file.name);
   audio.play().catch(()=>{if(id===serial)message('Tap play to start the sound.')});
  }catch{close();message('Could not play this audio. Try MP3 or WAV.')}
 }
 audio.onplay=()=>{ctx?.resume();paint()};
 audio.onended=()=>{if(tap){finish();return}if(active&&audio.ended&&track===timing)close()};
 audio.onpause=audio.onseeked=paint;
 audio.onerror=()=>{if(active){close();message('Could not play this audio. Try MP3 or WAV.')}};
 $('songEnd').onclick=close;
 $('village').onclick=()=>start(null,null,true);
 $('songDemo').onclick=()=>start();
 $('songPick').onclick=()=>$('songFile').click();
 $('songFile').onchange=e=>{
  const files=[...e.target.files];e.target.value='';
  const file=files.find(f=>/\.(mp3|wav|m4a|ogg|aac|flac)$/i.test(f.name));
  if(!file)return message('Could not play this audio. Try MP3 or WAV.');
  const name=file.name.replace(/\.[^.]+$/,''),text=files.filter(f=>f!==file&&!f.name.endsWith('.mouth.json'));
  // Times come before plain words.
  const lines=['.lyrics.json','.lrc','.txt','.md'].map(e=>text.find(f=>f.name.toLowerCase().endsWith(e))).find(Boolean);
  start(file,files.find(f=>f.name===name+'.mouth.json'),false,false,lines);
 };
 $('songWords').onclick=()=>{const box=$('songWordsBox');box.hidden=!box.hidden;if(!box.hidden)$('songText').focus()};
 $('songUse').onclick=()=>{try{words_($('songText').value);$('songWordsBox').hidden=true}catch{message('Paste the lyrics of the song first.')}};
 $('songTap').onclick=()=>{if(!tap)return;const t=Math.max((tap.times.at(-1)??-1)+.1,audio.currentTime-.12);tap.times.push(+Math.max(0,t).toFixed(2));next()};
 $('songBack').onclick=()=>{if(!tap)return;tap.times.pop();audio.currentTime=Math.max(0,(tap.times.at(-1)??0)-1);audio.play().catch(()=>{});next()};
 $('songDone').onclick=()=>tap&&finish();
 $('songKeep').onclick=()=>{
  if(!own)return;const a=document.createElement('a'),link=URL.createObjectURL(new Blob([lyricsFile(own.lyrics,title)],{type:'application/json'}));
  a.href=link;a.download=title+'.lyrics.json';a.click();setTimeout(()=>URL.revokeObjectURL(link),6e4);
 };
 return {playWelcome:()=>start(null,null,true,true),recordAudio(){
  if(!output){output=ctx.createMediaStreamDestination();delay.connect(output)}
  return output.stream.getAudioTracks()[0].clone();
 },get active(){return active},sample,close,pause:()=>audio.pause(),
  toggle:()=>audio.paused?audio.play().catch(()=>message('Tap play to start the sound.')):audio.pause()};
}
