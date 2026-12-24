/* Human Studio Community · © 2026 Bui Cong Nguyen · SolluxLabs.com
 * SPDX-License-Identifier: MPL-2.0 */
// What happens in a story and when. Nothing here draws or plays, so all of it can be tested.
import {costumes} from '../costumes.js';
export const clamp=(v,a=0,b=1)=>Math.min(b,Math.max(a,v));
export const smooth=v=>{const t=clamp(v);return t*t*(3-2*t)};
export const FEEL={calm:{smile:.35,brow:.08},happy:{smile:.95,brow:.2},surprised:{smile:.4,brow:.95},worried:{smile:0,brow:.7}};
export const START=1.6,GAP=.55,END=2.2;

const VOWEL=/[aeiouyàáảãạăắằẳẵặâấầẩẫậèéẻẽẹêếềểễệìíỉĩịòóỏõọôốồổỗộơớờởỡợùúủũụưứừửữựỳýỷỹỵ]+/giu,ROUND=/^[ouwôơưóòỏõọốồổỗộớờởỡợúùủũụứừửữự]/iu;
/** Rough mouth movement for a written line: one opening for each vowel, a pause for each comma or stop. */
export function syllables(text){
 const out=[];
 for(const word of text.trim().split(/\s+/)){
  const korean=word.match(/[가-힣]/gu),found=korean||(word.match(VOWEL)??(/\p{L}/u.test(word)?['a']:[]));
  // A final silent e in English does not open the mouth.
  const said=!korean&&found.length>1&&/[^aeiouy]e[.,!?]*$/i.test(word)?found.slice(0,-1):found;
  for(const v of said)out.push({beat:1,round:!korean&&ROUND.test(v)});
  if(out.length&&/[,;:.!?…]$/.test(word))out.push({beat:1.4,rest:true});
 }
 while(out.at(-1)?.rest)out.pop();
 return out;
}
export const spoken=text=>{const beats=syllables(text).reduce((s,v)=>s+v.beat,0);return Math.max(.6,beats*.205)};
/** The mouth of a written line at `t` of `seconds`. */
export function written(text,t,seconds){
 if(t<=0||t>=seconds)return {open:0,round:0};
 const list=syllables(text),total=list.reduce((s,v)=>s+v.beat,0);let at=t/seconds*total,i=0;
 while(i<list.length-1&&at>=list[i].beat)at-=list[i++].beat;
 const v=list[i];if(!v||v.rest)return {open:0,round:0};
 const open=Math.sin(Math.PI*clamp(at))**.8*(.62+.38*Math.abs(Math.sin(i*2.4+1)));
 return {open,round:v.round?open*.8:open*.1};
}
/** Loudness of a recording, 50 values per second, from 0 to 1. Quiet recordings are raised. */
export function loudness(samples,rate){
 const step=Math.round(rate/50),out=new Float32Array(Math.ceil(samples.length/step));
 for(let i=0;i<out.length;i++){let s=0,n=0;for(let k=i*step;k<Math.min(samples.length,(i+1)*step);k++,n++)s+=samples[k]**2;out[i]=Math.sqrt(s/(n||1))}
 const top=Float32Array.from(out).sort()[Math.floor(out.length*.95)]||0,floor=Math.max(.002,top*.07);
 return out.map(v=>top<.004?0:clamp((v-floor)/(top-floor))**.7);
}
export function heard(curve,t){
 const f=t*50,i=Math.floor(f);if(i<0||i>=curve.length)return {open:0,round:0};
 // Short smoothing, or the jaw trembles.
 const at=j=>curve[clamp(j,0,curve.length-1)],mean=j=>(at(j-1)+2*at(j)+at(j+1))/4,open=mean(i)*(1-f+i)+mean(i+1)*(f-i);
 return {open:open*.9,round:open*(.25+.25*Math.sin(t*9))};
}
/** Start and length of each line, and of the whole scene. */
export function timeline(lines){
 let at=START;const rows=lines.map(l=>{const seconds=l.voice?.seconds??spoken(l.text),row={...l,start:at,seconds};at+=seconds+GAP;return row});
 return {rows,seconds:at-GAP+END};
}
/** Who speaks at `t`, and the camera shot. A shot changes a little before the next person speaks. */
export function moment({rows,seconds},t){
 const line=rows.findIndex(r=>t>=r.start-.05&&t<r.start+r.seconds+.05);
 const near=rows.findLastIndex(r=>t>=r.start-.3);
 const shot=near<0?'wide':near===rows.length-1&&t>rows[near].start+rows[near].seconds+.35?'together':rows[near].who;
 return {line,shot,near,over:t>=seconds};
}
/** Eyes close every few seconds, at other times for each person. */
export function blink(t,seed=0){
 const every=3.1+seed*.7,phase=(t+seed*1.9)%every;return Math.max(0,1-Math.abs(phase-.12)/.09);
}
/** A story kept by the browser. Anything unknown falls back to the first story. */
export function readStory(data,first){
 const story=structuredClone(first),has=(list,v)=>typeof v==='string'&&list.includes(v);
 if(!data||typeof data!=='object')return story;
 if(has(['c06','m01'],data.parent))story.parent=data.parent;
 if(has(['k04f','k04m','k07f','k07m','k11f','k11m'],data.child))story.child=data.child;
 for(const i of [0,1])if(data.dress?.[i]===''||Object.hasOwn(costumes,String(data.dress?.[i])))story.dress[i]=data.dress[i];
 story.lines.forEach((line,i)=>{const own=data.lines?.[i];if(typeof own?.text==='string')line.text=own.text.slice(0,160);if(Object.hasOwn(FEEL,String(own?.feel)))line.feel=own.feel});
 return story;
}
