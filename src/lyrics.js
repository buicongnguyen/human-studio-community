/* Human Studio Community · © 2026 Bui Cong Nguyen · SolluxLabs.com
 * SPDX-License-Identifier: MPL-2.0 */
// The words of somebody's own song, from a file or from pasted text. Words without times get them from taps:
// one at the start of each line. Guessing the times from the sound alone was wrong by many seconds in tests.
import {sounds,tongue} from './mouth.js';
const beats=(w,lang)=>[...sounds(w,lang)].filter((v,i,a)=>'AEIOU@'.includes(v)&&!'AEIOU@'.includes(a[i-1]||'')).length||1;
/** Words of a line. Chinese and Japanese are not written with spaces, so there each sign counts. */
export const split=text=>text.trim().split(/\s+/).flatMap(w=>/[ぁ-ヿ一-鿿]/.test(w)?w.match(/[^、。，；：！？,.!?][ゃゅょャュョー]?[、。，；：！？,.!?]*/g)??[]:[w]).filter(Boolean);
/** Words between two times, longer ones longer. `voice(t)` pulls the ends to what is heard. */
export function spread(text,t,e,lang,voice){
 const words=split(text),size=words.map(w=>beats(w,lang)+.35),sum=size.reduce((a,b)=>a+b,0);
 if(voice){while(e-t>.6&&voice(t)<.1)t+=.02;while(e-t>.6&&voice(e)<.1)e-=.02}
 let at=0;return words.map((w,i)=>({w,t:t+(e-t)*at/sum,e:t+(e-t)*(at+=size[i])/sum}));
}
/** The end of a line: the start of the next one, or earlier when the singer has a long pause. */
const lasts=(l,next=Infinity)=>Math.min(next,l.t+Math.max(1.2,1+.55*split(l.text).reduce((s,w)=>s+beats(w,'en'),0)));
const number=v=>Number.isFinite(v)&&v>=0&&v<36000;
// Above the first [Verse] stand title and credits.
const sung=text=>{const rows=text.split(/\r?\n/),first=rows.findIndex(r=>/^\s*\[[^\d\]][^\]]*\]\s*$/.test(r));return rows.some(r=>/^\s*\[\d+:/.test(r))||first<0?rows:rows.slice(first)};
/** Reads .lyrics.json, .lrc or plain text. Lines without a time have none in the answer. */
export function readLyrics(source,hint='en'){
 if(source.length>300000)throw Error('Lyrics are too long.');
 const text=source.replace(/^\ufeff/,'').trim();let lines=[],data;
 if(text[0]==='{'){
  data=JSON.parse(text);if(!Array.isArray(data.lines))throw Error('No lyrics in this file.');
  lines=data.lines.slice(0,2000).filter(l=>l&&typeof l.text==='string'&&l.text.trim()).map(l=>{
   const row={text:l.text.trim().slice(0,300)};if(!number(l.t)||!number(l.e)||l.e<=l.t)return row;
   const words=Array.isArray(l.words)?l.words.filter(w=>typeof w?.w==='string'&&number(w.t)&&number(w.e)&&w.e>w.t).map(({w,t,e})=>({w:w.slice(0,60),t,e})):[];
   return {...row,t:l.t,e:l.e,...words.length&&{words}};
  });
 }else for(const raw of sung(text)){
  const stamps=[...raw.matchAll(/\[(\d{1,3}):(\d{1,2}(?:[.:]\d{1,3})?)\]/g)].map(m=>+m[1]*60+ +m[2].replace(':','.'));
  // Section names, headings and notes are not sung.
  const line=raw.replace(/\[[^\]]*\]/g,' ').replace(/<\d+:[\d.:]+>/g,' ').replace(/[*_~]{1,3}/g,'').replace(/^\s*\([^)]*\)\s*$/,'').trim();
  if(/^#|^(---|===)/.test(line))continue;
  if(!line||!/[\p{L}]/u.test(line)){for(const t of stamps)lines.push({t,text:''});continue}
  const row={text:line.slice(0,300)};if(stamps.length)for(const t of stamps)lines.push({...row,t});else lines.push(row);
 }
 if(lines.some(l=>l.t!=null))lines=lines.filter(l=>l.t!=null).sort((a,b)=>a.t-b.t);
 const all=lines.map(l=>l.text).join(' ');if(!all.trim())throw Error('No lyrics in this file.');
 const named=typeof data?.language==='string'&&['en','fr','ja','ko','vi','es','pt','zh'].includes(data.language)?data.language:null;
 lines=lines.map((l,i)=>l.t!=null&&l.e==null?{...l,e:lasts(l,lines[i+1]?.t)}:l).filter(l=>l.text&&(l.e==null||l.e>l.t));
 return {language:named||tongue(all,hint),timed:lines.length>0&&lines.every(l=>l.t!=null),lines};
}

/** Gives lines the times at which somebody tapped. Lines after the last tap stay out. */
export function tapped(lyrics,taps){
 const lines=lyrics.lines.slice(0,taps.length).map((l,i)=>({text:l.text,t:taps[i]}));
 return {...lyrics,timed:true,lines:lines.map((l,i)=>({...l,e:lasts(l,lines[i+1]?.t)})).filter(l=>l.e>l.t)};
}
/** Every line with words that have a time. */
export const worded=(lyrics,voice)=>lyrics.lines.map(l=>({...l,words:l.words??spread(l.text,l.t,l.e,lyrics.language,voice)}));
/** The file to keep, in the form that this page and the Avatar Studio read. */
export const lyricsFile=(lyrics,id)=>JSON.stringify({version:1,id,language:lyrics.language,lines:worded(lyrics).map(({text,t,e,words})=>({t:+t.toFixed(2),e:+e.toFixed(2),text,words:words.map(w=>({w:w.w,t:+w.t.toFixed(2),e:+w.e.toFixed(2)}))}))});
