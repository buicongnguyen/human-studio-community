/* Human Studio Community · © 2026 Bui Cong Nguyen · SolluxLabs.com
 * SPDX-License-Identifier: MPL-2.0 */
// "My movements" in the Motion step. Files are read on this device and kept in the browser. Each file has one card with
// everything on it: play, name, begin and end, round and round or once, delete and back. A file with many movements has a
// list on its card, or sixty cards would push the rest of the step out of sight.
import {choices} from '../choices.js';
import {routine} from '../actions.js';
import {FPS,readMove,unpack} from './file.js';
import {moveOf,forget} from './acts.js';
import {movementStore} from './store.js';
import {kinds,kindOf} from './read.js';
import {sentences,trouble,known} from './trouble.js';
export const LIMIT={phone:20,other:60}; // Megabytes of one file.
const make=(tag,props={},...children)=>{const e=Object.assign(document.createElement(tag),props);e.append(...children);return e};
const amount=b=>b<1e6?Math.max(1,Math.round(b/1e3))+' KB':b<1e9?(b/1e6).toFixed(b<1e7?1:0)+' MB':(b/1e9).toFixed(b<1e10?1:0)+' GB';
export const say=(e,most)=>sentences[known(e)?e.code:'damaged'].replace('{0}',most);
/** Reads one file beside the page. */
async function read(file,most){
 if(!file.size)throw trouble('empty');
 // The first bytes say what it is. Phones and mail programs put other endings behind the name.
 if(!kindOf(new Uint8Array(await file.slice(0,400).arrayBuffer().catch(()=>{throw trouble('memory')}))))throw trouble(kinds.test(file.name)?'damaged':'type');
 if(file.size>most*1e6)throw trouble('size');
 return new Promise((yes,no)=>{
  // The same version as the page.
  const tag=/\?[^#]*/.exec(document.querySelector('script[src^="app.js"]')?.src||'')?.[0]??'',worker=new Worker('motion-worker.js'+tag);let ready=false;
  const end=act=>value=>{clearTimeout(late);worker.terminate();act(value)},fail=end(no),late=setTimeout(()=>fail(trouble('slow')),90000);
  worker.onerror=()=>fail(trouble(ready?'memory':'offline'));
  worker.onmessage=({data})=>{if(data.ready)ready=true;else if(data.error)fail(trouble(data.error));else end(yes)(data)};
  file.arrayBuffer().then(bytes=>worker.postMessage({name:file.name,bytes},[bytes]),()=>fail(trouble('memory')));
 });
}
/** `play(id)` starts a move of the Studio, `show(id,time)` only shows a picture of it, `current()` is the move of now,
 *  `leave()` goes back to standing, `may()` says whether a movement can be used now, `busy()` that a file is being saved, and `song()` that a song plays. */
export function ownMovements({$,phone,message,play,show,current,leave,may,busy,song,open}){
 const most=phone?LIMIT.phone:LIMIT.other,rows=new Map(),cards=new Map(),acts=new Map(),moves=new Map(),gone=[],box=$('movementList');
 const list=choices(box,file=>start(cards.get(file).at)),now=()=>routine(current())?.own??null;
 // Cards belong to a file, movements to a card. `borrowed` is the part that an opened project uses. It is shown and played, but the
 // part that the visitor has chosen stays in the browser and comes back with the next movement.
 const fileOf=key=>key?.replace(/-\d+$/,'')??null,cardOf=key=>cards.get(fileOf(key)),rowOf=key=>{const r=rows.get(key);return r&&borrowed?.key===key?{...r,...borrowed.part}:r};
 let missing=null,borrowed=null,store,queue=Promise.resolve();
 const opened=movementStore(()=>{if(store)refresh()}).then(async s=>{store=s;await refresh()});
 $('movementKinds').textContent='BVH, GLB, glTF, VRMA and FBX files with one person, up to '+most+' MB. The first 2 minutes are used.';
 // Phones do not know these endings and would not let anybody choose such a file.
 if(phone)$('movementFiles').removeAttribute('accept');
 $('movementPick').onclick=()=>$('movementFiles').click();
 $('movementFiles').onchange=e=>{const files=[...e.target.files];e.target.value='';add(files)};
 addEventListener('dragover',e=>{if([...e.dataTransfer?.types||[]].includes('Files')){e.preventDefault();$('movementDrop').classList.add('over')}});
 addEventListener('dragleave',e=>{if(!e.relatedTarget)$('movementDrop').classList.remove('over')});
 addEventListener('drop',e=>{$('movementDrop').classList.remove('over');const files=[...e.dataTransfer?.files||[]];if(!files.length)return;e.preventDefault();if(!may())return message('Show one adult of the Studio, not two, to add a movement.');open();add(files)});

 const partOf=r=>[r.from,r.to,r.loop].join(),built=(row,move)=>Object.assign(moveOf(row,move),{part:partOf(row)});
 /** One movement ready to be shown. */
 async function ready(key){
  if(!moves.has(key)){
   const data=await store.data(key);if(!data)throw trouble('gone');
   moves.set(key,readMove(await unpack(new Uint8Array(data))));
   // A long movement takes some memory. The last three are enough.
   for(const k of moves.keys())if(moves.size>3&&k!==key&&k!==now())moves.delete(k);
  }
  return moves.get(key);
 }
 async function act(key){
  const move=await ready(key),old=acts.get(key),row=rowOf(key);if(!row)throw trouble('gone');
  // Another window can have changed the part.
  if(!old||old.part!==partOf(row)){acts.set(key,built(row,move));if(old)forget(old)}
  for(const [k,a] of acts)if(!moves.has(k)&&k!==now()){forget(a);acts.delete(k)}
  return acts.get(key);
 }
 let asked=0;
 const mark=()=>{const key=now(),card=cardOf(key);if(card&&card.at!==key){card.at=key;card.show()}list.value=card?fileOf(key):null};
 async function start(key){
  const mine=++asked,before=current();
  // While it is loading, somebody can choose something else, or delete it.
  try{const a=await act(key);if(mine!==asked)return;if(current()!==before||!may())return mark();play(a.id)}catch(e){mark();if(mine!==asked||!rows.has(key))return;console.error(e);message(say(e))}
 }
 // One file after the other: together they could need too much memory.
 function add(files){return queue=queue.then(()=>take(files)).catch(e=>{console.error(e);message(say(e,most))})}
 async function take(files){
  await opened;for(const g of gone.splice(0))g.remove();
  // Files that come together stay in their order, above the older ones.
  const wrong=[],fresh=[],known=[];let short=false,added=Date.now();$('movementErrors').hidden=true;
  for(const file of files){
   message('Reading '+file.name+'…');$('movementPick').setAttribute('aria-busy',true);
   try{
    const {moves:list,left,odd}=await read(file,most);
    if(left)wrong.push([file.name,'The page uses the first '+(list.length+odd)+' movements of a file. Left out: '+left]);
    if(odd)wrong.push([file.name,'Left out, because they are not movements of a person: '+odd]);
    for(const {row,data} of list){
     const key=row.print+'-'+row.index,old=rows.get(key);
     // Still on its card, but the browser may have cleared the data.
     if(old){known.push(key);if(!await store.data(key).catch(()=>null)&&!await store.put(old,data)&&store.keeps)short=true;continue}
     fresh.push(key);
     const full={...row,key,file:file.name.slice(-120),from:0,to:row.frames/FPS,size:data.byteLength,added:added-=.01};
     if(!await store.put(full,data)&&store.keeps)short=true;rows.set(key,full);
    }
   }catch(e){console.warn(file.name,e);wrong.push([file.name,say(e,most)])}
  }
  $('movementPick').removeAttribute('aria-busy');
  // What went wrong stays on the page, with the name of the file.
  $('movementErrors').replaceChildren(...wrong.map(([name,text])=>make('li',{},make('output',{textContent:name}),' ',make('span',{textContent:text}))));$('movementErrors').hidden=!wrong.length;
  await refresh();
  const first=fresh[0]??known[0];if(!first)return message(wrong[0]?.[1]??'');
  cardOf(first)?.box.scrollIntoView({block:'nearest'});
  const wanted=missing&&fresh.find(k=>k===missing.print+'-'+missing.index);
  if(wanted){const m=missing;lost(null);await change(wanted,{from:m.from,to:m.to,loop:m.loop});await start(wanted);return message('The movement of the project is back.')}
  if(may())await start(first);
  message(!fresh.length?'Already in the list: '+rows.get(first).name:short?'There is no more room on this device. The new movement stays until you close the page.':missing?'This is another movement. The project needs “'+title(missing)+'”.':fresh.length>1?fresh.length+' movements added.':'Movement added: '+rows.get(fresh[0]).name);
 }
 async function refresh(){
  const all=await store.list(),was=now();rows.clear();for(const r of all)rows.set(r.key,r);
  if(was&&!rows.has(was))leave();
  const files=new Map();for(const r of all){const f=fileOf(r.key);if(files.has(f))files.get(f).push(r);else files.set(f,[r])}
  for(const [file,card] of cards)if(!files.has(file)){list.remove(file);card.box.remove();cards.delete(file)}
  let before=null;
  for(const [file,own] of files){
   let card=cards.get(file);if(!card)cards.set(file,card=build(file));card.keys=own.map(r=>r.key).sort((a,b)=>rows.get(a).index-rows.get(b).index);if(!rows.has(card.at))card.at=card.keys[0];
   if(before?before.nextSibling!==card.box:box.firstChild!==card.box)before?before.after(card.box):box.prepend(card.box);
   before=card.box;card.show();
  }
  mark();room();
 }
 async function room(){
  const size=[...rows.values()].reduce((s,r)=>s+(r.size||0),0),free=await store.free();
  $('movementSpace').textContent=!store.keeps?'This browser keeps nothing here. Your movements last until you close the page.':!rows.size?'':free===null?'Your movements take '+amount(size)+' on this device.':'Your movements take '+amount(size)+' on this device. About '+amount(free)+' are free.';
 }
 // Changes come one after the other: typing a second and then pressing a button makes two.
 async function change(key,more){
  const row=rows.get(key);if(!row)return;
  // Who changes the part of a project makes it his own.
  if(borrowed?.key===key&&!('name' in more)){more={...borrowed.part,...more};borrowed=null}
  Object.assign(row,more);
  const old=acts.get(key),was=old&&current()===old.id;
  if(old&&'name' in more)old.label=row.name;
  else if(old){acts.delete(key);const move=moves.get(key);if(move){const a=built(row,move);acts.set(key,a);if(was)show(a.id,'from' in more||!('to' in more)||row.loop?0:4)}forget(old)}
  cardOf(key)?.show();
  try{await store.change(row)}catch(e){console.warn(e);message('Cannot save on this device. Changes last until you close the page.')}
 }
 function build(file){
  const row=()=>rowOf(card.at),icon=make('i',{textContent:'▶',ariaHidden:'true'}),button=list.add(file,'Play',icon),name=make('input',{type:'text',maxLength:60,id:'name-'+file}),last=()=>row().frames/FPS;
  button.id='play-'+file;button.setAttribute('aria-labelledby',button.id+' '+name.id);name.setAttribute('aria-labelledby','movementName');
  name.onchange=()=>change(card.at,{name:name.value.trim()||row().name});
  const time=k=>{
   const i=make('input',{type:'number',min:0,step:.1,inputMode:'decimal'});
   const value=()=>{let v=Number.isFinite(i.valueAsNumber)?i.valueAsNumber:k==='from'?0:last();v=Math.min(last(),Math.max(0,v));if(k==='to'&&v>last()-.06)v=last();return k==='from'?Math.max(0,Math.min(v,row().to-.5)):Math.min(last(),Math.max(v,row().from+.5))};
   // The picture shows where the part begins or ends while somebody chooses it. Not during a song: the person goes on dancing.
   i.oninput=async()=>{
    i.typing=true;if(!i.value||busy()||song()||!may())return;const key=card.at;
    const old=acts.get(key);try{const move=await ready(key),a=moveOf({...row(),[k]:value(),loop:false},move,{quick:true});acts.set(key,a);show(a.id,k==='from'?0:4);if(old)forget(old)}catch(e){console.error(e)}
   };
   i.onblur=()=>{if(i.typing)i.onchange()};
   i.onchange=()=>{i.typing=false;if(busy()){message('Wait until your file is saved.');return card.show()}change(card.at,{[k]:value()})};
   return i;
  };
  const from=time('from'),to=time('to'),ends=[['Loop',true],['Once',false]].map(([text,loop])=>make('button',{textContent:text,onclick(){if(busy())return message('Wait until your file is saved.');change(card.at,{loop})}}));
  const about=make('p',{className:'hint'}),remove=make('button',{textContent:'Delete',onclick:()=>drop([card.at])});
  // One movement of many: a tap on its name plays it.
  const which=make('select',{onchange(){card.at=which.value;card.show();start(card.at)}}),whole=make('button',{textContent:'Delete all',onclick:()=>drop([...card.keys])}),many=make('div',{className:'many'},which,whole);which.setAttribute('aria-labelledby','movementOfFile');
  const card={at:null,keys:[],box:make('div',{className:'movement'},make('div',{},button,name),many,make('div',{},make('label',{},'Begin',from),make('label',{},'End',to)),make('div',{},...ends,remove),about),show(){
   many.hidden=card.keys.length<2;
   if(!many.hidden){which.replaceChildren(...card.keys.map((k,i)=>new Option((i+1)+' · '+rows.get(k).name,k)));which.value=card.at}
   const {name:text,loop,walk,notes=[]}=row(),part=row().to-row().from;
   if(document.activeElement!==name)name.value=text;
   for(const [i,v] of [[from,row().from],[to,row().to]]){i.max=last().toFixed(1);if(!i.typing)i.value=v.toFixed(1)}
   ends.forEach((b,k)=>b.setAttribute('aria-pressed',!k===!!loop));
   about.replaceChildren(...[part.toFixed(1)+' s'+(part<last()-.06?' / '+last().toFixed(1)+' s':''),walk*.92<.5?'Stays in place.':'Goes '+(walk*.92).toFixed(1)+' m.',...(loop&&walk*.92>=1?['In a loop the way back is part of the movement, so the feet slide.']:[]),
    ...(notes.includes('cut')?['Only the first 2 minutes are used.']:[]),...(notes.includes('people')?['The file has more than one person. This is the first one.']:[]),...(notes.includes('guessed')?['The names of the joints are unknown. The page found the arms and legs by their shape.']:[]),...(borrowed?.key===card.at?['This part comes from the opened project. Your own part comes back when you choose another movement.']:[]),...(store.keeps&&store.only(card.at)?['Stays until you close the page.']:[])].map(t=>make('span',{textContent:t})));
  }};
  return card;
 }
 /** Deletes some movements of one file. */
 async function drop(keys){
  if(busy())return message('Wait until your file is saved.');
  const card=cardOf(keys[0]),old=keys.map(k=>rows.get(k)).filter(Boolean);if(!card||!old.length)return;
  const kept=await Promise.all(old.map(async r=>[r,await store.data(r.key).catch(()=>null)]));if(!old.every(r=>rows.has(r.key)))return;
  if(keys.includes(now()))leave();
  for(const k of keys){if(acts.has(k))forget(acts.get(k));acts.delete(k);moves.delete(k);rows.delete(k)}
  const back=make('div',{className:'movement gone'},make('span',{textContent:'Deleted:'}),make('output',{textContent:old.length>1?old[0].file:old[0].name}),...(kept.every(k=>k[1])?[make('button',{textContent:'Undo',async onclick(){gone.splice(gone.indexOf(back),1);back.remove();for(const [r,data] of kept)await store.put(r,data);await refresh();const c=cardOf(old[0].key);if(c){c.at=old[0].key;c.show();c.box.querySelector('button').focus()}}})]:[]));
  // The way back stands where the card was, or below the card when the file has other movements. Three are kept.
  const next=card.keys.findIndex(k=>keys.includes(k));card.keys=card.keys.filter(k=>!keys.includes(k));
  if(card.keys.length){card.at=card.keys[Math.min(next,card.keys.length-1)];card.show();card.box.after(back)}else{cards.delete(fileOf(keys[0]));list.remove(fileOf(keys[0]));card.box.replaceWith(back)}
  gone.push(back);if(gone.length>3)gone.shift().remove();back.querySelector('button')?.focus();
  try{await store.remove(...keys)}catch(e){console.warn(e)}
  room();
 }
 /** The project of a person needs a movement that is not here. The note stays until it is found or the project is done without it. */
 function lost(m,who){
  missing=m&&{...m,who};$('movementMissing').hidden=!m;if(!m)return;
  $('movementMissing').replaceChildren(make('p',{},make('span',{textContent:'This project uses a movement that is not on this device:'}),' ',make('output',{textContent:title(m)})),make('p',{textContent:'Choose its file, and the project is complete again.'}),make('div',{className:'row'},make('button',{className:'primary',textContent:'Choose the file',onclick:()=>$('movementFiles').click()}),make('button',{textContent:'Go on without it',onclick:()=>lost(null)})));
 }
 const short=({name,file,print,index,from,to,loop})=>({name,...(file&&{file}),print,index,from,to,loop}),title=m=>m.name+(m.file?' ('+m.file+')':'');
 return {
  // In the row of the other groups of moves.
  set value(move){const own=routine(move)?.own??null;if(borrowed&&own!==borrowed.key){const {key}=borrowed;borrowed=null;cardOf(key)?.show()}const card=cardOf(own);if(card&&card.at!==own){card.at=own;card.show()}list.value=card?fileOf(own):null},
  /** Another move was chosen. A movement that is still loading is not wanted any more. */
  newer(){asked++},
  each:act=>list.each(act),
  /** What a project of the person `who` says about the movement of now, or about the one that is missing in it. Others never had that one. */
  async forProject(withData,who){const row=rowOf(now());if(!row)return missing?.who===who?short(missing):null;const out=short(row);if(withData){const bytes=new Uint8Array(await store.data(row.key));let text='';for(let i=0;i<bytes.length;i+=8192)text+=String.fromCharCode(...bytes.subarray(i,i+8192));out.data=btoa(text)}return out},
  /** The size of the movement of now in words, or nothing. */
  size(){const row=rows.get(now());return row?amount(Math.ceil(row.size*4/3)):null},
  /** Gives the move for the movement of a project, or null when it is not here. */
  async fromProject(m,who){
   await opened;lost(null);if(!m)return null;
   const key=m.print+'-'+m.index;
   // Damaged data counts as a movement that is not here: the rest of the project is still good.
   if(!rows.has(key)&&m.data)try{
    const data=Uint8Array.from(atob(m.data),c=>c.charCodeAt(0)),move=readMove(await unpack(data));
    const row={...short(m),key,frames:move.frames,walk:move.walk,fingers:move.fingers,notes:[],size:data.length,added:Date.now()};
    rows.set(key,row);await store.put(row,data.buffer);await refresh();
   }catch(e){console.warn(e)}
   if(!rows.has(key)){lost(m,who);return null}
   const end=rows.get(key).frames/FPS,to=Math.min(end,m.to),from=Math.max(0,Math.min(m.from,to-.5)),part={from,to,loop:m.loop};
   // The card shows the part of the project. What the visitor has chosen for this movement is not overwritten.
   borrowed=null;if(partOf(rows.get(key))!==partOf(part)){borrowed={key,part};cardOf(key)?.show()}
   return (await act(key)).id;
  }
 };
}
