/* Human Studio Community · © 2026 Bui Cong Nguyen · SolluxLabs.com
 * SPDX-License-Identifier: MPL-2.0 */
// What happens in a story and when. Nothing here draws or plays, so all of it can be tested.
import {costumes} from '../costumes.js';
import {line,shapeAt,mix} from '../mouth.js';
import {codes} from '../catalog.js';
import {children} from './list.js';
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
/** Where people stand: x, z and how far each one turns to the middle. Nobody hides another one. */
export const PLACES={2:[[-.42,.02,.2],[.38,.2,-.16]],3:[[-.8,.25,.5],[0,-.2,0],[.8,.25,-.5]],4:[[-1.12,.4,.65],[-.39,-.12,.2],[.39,-.12,-.2],[1.12,.4,-.65]]};
/** Whom somebody looks at: the one who speaks. The speaker looks at the one who spoke before, or at the one who answers.
 *  Gives the one before, the one now and how far the eyes have gone from the first to the second. */
export function attention(rows,people,me,t){
 const others=people.filter(p=>p!==me),i=people.indexOf(me),near=people[i?i-1:1];
 const at=k=>{
  const who=rows[k]?.who;if(who&&who!==me)return who;
  return rows.slice(0,Math.max(0,k)).findLast(r=>r.who!==me)?.who??rows.slice(k+1).find(r=>r.who!==me)?.who??near;
 };
 // Not everybody turns at the same moment.
 const late=.08*i,k=Math.max(0,rows.findLastIndex(r=>t>=r.start-.3+late)),now=at(k),before=k?at(k-1):now;
 return others.length?{before,now,part:rows[k]?smooth((t-rows[k].start+.3-late)/.65):1}:null;
}
/** Small quick moves of the eyes, in radians. They stay on the other person. */
export function glances(t,seed=0){
 const of=(n,k)=>{const x=Math.sin((n+seed*31)*91.7+k*47.3)*9631.7;return x-Math.floor(x)-.5},n=Math.floor(t/.85+seed*.4),w=smooth((t/.85+seed*.4-n)*12);
 return [0,1].map(k=>(of(n-1,k)+(of(n,k)-of(n-1,k))*w)*(k?.035:.07));
}
export const MOST={people:4,lines:8},LEAST={people:2,lines:1};
/** A story kept by the browser. The line says by number who speaks. Anything unknown falls back to the first story. */
export function readStory(data,first){
 const story=structuredClone(first),known=[...codes,...children.map(([id])=>id)];
 if(!data||typeof data!=='object')return story;
 // Before Christmas 2026 a story had one parent and one child.
 const old=!Array.isArray(data.people),list=old?[data.parent,data.child].map((id,i)=>({id,dress:data.dress?.[i]})):data.people;
 const people=list.slice(0,MOST.people).map((p,i)=>({id:known.includes(p?.id)?p.id:first.people[i]?.id??known[0],dress:typeof p?.dress==='string'&&Object.hasOwn(costumes,p.dress)?p.dress:''}));
 if(people.length<LEAST.people)return story;
 story.people=people;
 const lines=(Array.isArray(data.lines)?data.lines:[]).slice(0,MOST.lines).filter(l=>typeof l?.text==='string').map(l=>{
  const who=old?({parent:0,child:1})[l.who]:l.who;
  return {who:Number.isInteger(who)&&who>=0&&who<people.length?who:0,text:l.text.slice(0,160),feel:Object.hasOwn(FEEL,String(l.feel))?l.feel:'calm'};
 });
 if(lines.length)story.lines=lines;
 for(const l of story.lines)if(l.who>=people.length)l.who=0;
 return story;
}
