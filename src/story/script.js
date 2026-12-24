/* Human Studio Community · © 2026 Bui Cong Nguyen · SolluxLabs.com
 * SPDX-License-Identifier: MPL-2.0 */
// What happens in a story and when. Nothing here draws or plays, so all of it can be tested.
import {costumes} from '../costumes.js';
import {line,shapeAt,mix} from '../mouth.js';
export const clamp=(v,a=0,b=1)=>Math.min(b,Math.max(a,v));
export const smooth=v=>{const t=clamp(v);return t*t*(3-2*t)};
export const FEEL={calm:{smile:.35,brow:.08,wide:0,worry:0},happy:{smile:.95,brow:.2,wide:0,worry:0},surprised:{smile:.3,brow:.85,wide:.9,worry:0},worried:{smile:0,brow:.3,wide:0,worry:1}};
/** A feeling grows out of the one before. */
export const between=(a,b,w)=>Object.fromEntries(Object.keys(a).map(k=>[k,a[k]+(b[k]-a[k])*w]));
export const START=1.6,GAP=.55,END=2.2;

const VOWEL=/[aeiouyàáảãạăắằẳẵặâấầẩẫậèéẻẽẹêếềểễệìíỉĩịòóỏõọôốồổỗộơớờởỡợùúủũụưứừửữựỳýỷỹỵ]+/giu,ROUND=/^[ouwôơưóòỏõọốồổỗộớờởỡợúùủũụứừửữự]/iu;
/** The beats of a written line, which give its length: one for each vowel, a pause for each comma or stop. */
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
const lines=new WeakMap();
/** The sounds of a row of the timeline. A recording tells when they are said. */
export function soundsOf(row,hint='en'){
 let kept=lines.get(row);if(!kept||kept.hint!==hint)lines.set(row,kept={hint,list:line(row.text,row.seconds,hint,row.voice?.curve)});
 return kept.list;
}
/** The mouth of a row, `t` seconds after its start. */
export function mouthOf(row,t,hint='en'){
 const list=soundsOf(row,hint);if(t<=-.12||t>=row.seconds+.12)return mix({});
 if(!row.voice)return shapeAt(list,t);
 const loud=Math.max(heard(row.voice.curve,t),.85*heard(row.voice.curve,t+.06));
 // A recording without written words still moves the jaw.
 return list.length?shapeAt(list,t,loud):mix({A:.55*loud,E:.35*loud});
}
/** Loudness of a recording, 50 values per second, from 0 to 1. Quiet recordings are raised. */
export function loudness(samples,rate){
 const step=Math.round(rate/50),out=new Float32Array(Math.ceil(samples.length/step));
 for(let i=0;i<out.length;i++){let s=0,n=0;for(let k=i*step;k<Math.min(samples.length,(i+1)*step);k++,n++)s+=samples[k]**2;out[i]=Math.sqrt(s/(n||1))}
 const top=Float32Array.from(out).sort()[Math.floor(out.length*.95)]||0,floor=Math.max(.002,top*.07);
 return out.map(v=>top<.004?0:clamp((v-floor)/(top-floor))**.7);
}
/** How loud a recording is at a moment. */
export function heard(curve,t){
 const f=t*50,i=Math.floor(f);if(i<0||i>=curve.length)return 0;
 // Short smoothing, or the jaw trembles.
 const at=j=>curve[clamp(j,0,curve.length-1)],mean=j=>(at(j-1)+2*at(j)+at(j+1))/4;
 return mean(i)*(1-f+i)+mean(i+1)*(f-i);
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
/** Small quick moves of the eyes, in radians. They stay on the other person. */
export function glances(t,seed=0){
 const of=(n,k)=>{const x=Math.sin((n+seed*31)*91.7+k*47.3)*9631.7;return x-Math.floor(x)-.5},n=Math.floor(t/.85+seed*.4),w=smooth((t/.85+seed*.4-n)*12);
 return [0,1].map(k=>(of(n-1,k)+(of(n,k)-of(n-1,k))*w)*(k?.035:.07));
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
