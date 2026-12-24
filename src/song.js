/* Human Studio Community · Original code © 2026 Bui Cong Nguyen · SolluxLabs.com
 * SPDX-License-Identifier: MPL-2.0
 * This Source Code Form is subject to the terms of the Mozilla Public
 * License, v. 2.0. If a copy of the MPL was not distributed with this
 * file, You can obtain one at https://mozilla.org/MPL/2.0/. */
import timing from '../web/good-morning-little-village.mouth.json' with {type:'json'};
import lyrics from '../web/good-morning-little-village.lyrics.json' with {type:'json'};
import {sung,shapeAt,mix,listener} from './mouth.js';

// The first caption leads the vocal by 640 ms. Ignore the short breath
// before the instrumental intro, but allow a small lead-in to the first word.
const firstWord=lyrics.lines[0].words[0];
const firstVocal=timing.open.findIndex((v,i)=>i/timing.fps>=firstWord.t&&i/timing.fps<firstWord.e&&v>timing.scale*.1);
const welcomeStart=Math.max(0,(firstVocal<0?firstWord.t:firstVocal/timing.fps)-.2);

export function caption(t){
 const line=lyrics.lines.find(l=>l.t<=t&&t<l.e);
 return {line,word:line?.words.findIndex(w=>w.t<=t&&t<w.e)??-1};
}
function karaoke(box){
 let previous,highlight=-1;
 return t=>{
  const {line,word}=caption(t);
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
export function singer($,draw,stop,message,restore){
 const audio=$('music'),showLyrics=karaoke($('lyrics'));
 let output,ctx,meter,delay,bins,hear,heardAt=0,track,demo=false,active=false,frame,url,serial=0;
 function sample(){
  const t=audio.currentTime;
  if(track===timing)showLyrics(t);
  let mouth;
  if(demo)mouth=score(t);
  else if(track)mouth=curve(track,t);
  else{
   meter.getFloatFrequencyData(bins);
   const now=ctx.currentTime,{mouth:shape,level}=hear(bins,ctx.sampleRate/meter.fftSize,Math.min(.1,Math.max(0,now-heardAt)));heardAt=now;
   return {t,open:level,round:0,mouth:shape,words:[]};
  }
  return {t,...mouth,mouth:track===timing?village(t):plain(mouth),words:track===timing?words:[]};
 }
 function paint(){
  cancelAnimationFrame(frame);
  if(!active)return;
  draw();
  if(!audio.paused)frame=requestAnimationFrame(paint);
 }
 function close(){
  ++serial;
  active=false;audio.pause();cancelAnimationFrame(frame);
  $('songBar').hidden=true;$('play').parentElement.hidden=false;
  showLyrics(-1);
  if(audio.hasAttribute('src')){audio.removeAttribute('src');audio.load();if(url)URL.revokeObjectURL(url);url=null}
  restore();
 }
 function start(file,timingFile,village=false,fromVocals=false){
  stop();close();
  demo=!file&&!village;track=village?validateTrack(timing):null;hear=listener();
  const id=serial;
  if(timingFile&&timingFile.size<3000000)timingFile.text().then(s=>{
   if(id!==serial)return;
   track=validateTrack(JSON.parse(s));message('Exact lip timing is on.');
  }).catch(()=>{if(id===serial)message('The lip timing file is not valid. Lips follow the sound instead.')});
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
 audio.onended=()=>{if(active&&audio.ended&&track===timing)close()};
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
  const name=file.name.replace(/\.[^.]+$/,'.mouth.json');
  start(file,files.find(f=>f.name===name));
 };
 return {playWelcome:()=>start(null,null,true,true),recordAudio(){
  if(!output){output=ctx.createMediaStreamDestination();delay.connect(output)}
  return output.stream.getAudioTracks()[0].clone();
 },get active(){return active},sample,close,pause:()=>audio.pause(),
  toggle:()=>audio.paused?audio.play().catch(()=>message('Tap play to start the sound.')):audio.pause()};
}
