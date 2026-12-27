/* Human Studio Community · © 2026 Bui Cong Nguyen · SolluxLabs.com
 * SPDX-License-Identifier: MPL-2.0 */
// How much detail the grown-ups are shown with. `light` is the character as it always was, and nothing more is loaded or
// worked out for it. `fine` adds the costly parts: single hairs, hair and clothes that hang and swing. `auto` is the usual
// setting: phones and computers with little memory stay light, and any other device is measured once, with the first person on its screen.
// The setting belongs to this device, not to a saved project.
const KEY='detail',settings=['light','fine','auto'];
/** The costly parts, and what each switch is called on the page. */
export const labels={hair:'Fine hair',brows:'Fine brows and lashes',swing:'Swinging hair',cloth:'Kimono and long coats hang',soft:'Soft body',skin:'Fine skin',nails:'Fine nails',body:'Fine body'};
// The same question as for the light files. It is asked once, so that a turned or resized window changes nothing.
export const small=!globalThis.matchMedia||matchMedia('(max-width:900px), (pointer:coarse)').matches;
// In gigabytes. Not every browser tells it. A page with everything takes more than one, and so do its programs for the graphics.
const memory=globalThis.navigator?.deviceMemory,little=memory<=4;
/** How many people stay ready when somebody else takes their place. Each of them holds some hundred megabytes. */
export const spare=()=>small||memory<=8?0:1;

/** What was kept, without anything unknown. `slow` is the result of measuring: undefined until then. */
export function readDetail(kept){
 let data;try{data=JSON.parse(kept)}catch{}
 return {set:settings.includes(data?.set)?data.set:'auto',off:Object.keys(labels).filter(k=>data?.off?.includes?.(k)),...typeof data?.slow==='boolean'&&{slow:data.slow}};
}
let now;const calls=[];
const get=()=>{if(now)return now;let kept=null;try{kept=localStorage.getItem(KEY)}catch{}return now=readDetail(kept)};
function change(next){
 const before=JSON.stringify(get()),after=JSON.stringify(now=readDetail(JSON.stringify({...now,...next})));if(after===before)return;
 // Without storage the page remembers it until it is closed.
 try{localStorage.setItem(KEY,after)}catch{}
 for(const act of calls)act();
}
/** The setting: light, fine or auto. */
export const detail=()=>get().set;
export const level=()=>{const {set,slow}=get();return set==='auto'?small||little||slow?'light':'fine':set};
/** Is this part to be made? */
export const wants=part=>level()==='fine'&&!get().off.includes(part);
/** Automatic does not know yet how quick this device is. */
export const unmeasured=()=>get().set==='auto'&&get().slow===undefined&&!small&&!little;
/** The own switch of a part, also while everything is light. */
export const partOn=part=>!get().off.includes(part);
/** All parts that are made now, in one word. A person that was built with another word is out of date. */
export const plan=()=>level()==='fine'?Object.keys(labels).filter(wants).join():'';
// Choosing Automatic again measures again.
export function setDetail(set){change({set,...set==='auto'&&{slow:undefined}})}
/** The graphics gave up more than once. Automatic takes that as a slow device. Gives true if that changes anything. */
export function tooMuch(){if(get().set!=='auto'||level()==='light')return false;change({slow:true});return true}
export function setPart(part,on){change({off:[...get().off.filter(k=>k!==part),...on?[]:[part]]})}
/** Calls back after each change, also of the measured result and of another page of the Studio. */
export function onDetail(act){
 calls.push(act);
 if(calls.length===1)globalThis.addEventListener?.('storage',e=>{if(e.key!==KEY&&e.key!==null)return;now=null;for(const a of calls)a()});
}

/** What the person does while it is measured. Each picture is one step of a dance: the time that has passed is given, so that a
 *  pose in between, which is what people see, does not make it a new dance with a run-up. */
export const trial=(settings,profile)=>({...settings,move:'Salsa',dt:1/30,profile});
/** A picture may take this many milliseconds, from the pose to the last point: 40 pictures in a second. */
export const LIMIT=25;
export const middle=list=>[...list].sort((a,b)=>a-b)[list.length>>1];
let busy=false;
/** Automatic looks once whether this device is quick enough. `picture()` poses the person, draws everything and waits for the
 *  graphics; `after()` puts everything back, and `slow()` is called before people change to light. A page that has just opened has other work too, so only a device that is slow three times is a slow one. The
 *  result is kept, and it never goes back up by itself: nothing changes to and fro while somebody works. */
export async function judge(picture,{after=()=>{},slow=()=>{},wait=ms=>new Promise(f=>setTimeout(f,ms)),next=()=>new Promise(f=>requestAnimationFrame(f)),clock=()=>performance.now(),here=()=>!globalThis.document?.hidden}={}){
 const open=()=>unmeasured()&&level()==='fine';
 if(busy||!open())return null;busy=true;
 try{
  let took=0;
  for(const pause of [0,1500,4000]){
   await wait(pause);const list=[];
   // The first pictures load programs and data for the graphics, and do not count.
   for(let i=0;i<14;i++){await next();if(!open()||!here())return null;const t=clock();if(picture()===false)return null;if(i>3)list.push(clock()-t);after()}
   took=middle(list);if(took<=LIMIT)break;
  }
  if(!open())return null;
  if(took>LIMIT)slow();change({slow:took>LIMIT});return took;
 }finally{busy=false}
}
