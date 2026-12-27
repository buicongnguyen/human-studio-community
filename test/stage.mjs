/* Human Studio Community · © 2026 Bui Cong Nguyen · SolluxLabs.com
 * SPDX-License-Identifier: MPL-2.0 */
// Runs the script of a page in Node, with its own functions and none of its pictures. A name that the test does not give is a
// stand-in: it can be called, read, written and walked through, and does nothing.
import {readFileSync} from 'node:fs';
export const none=()=>{const own=new Map();return new Proxy(function(){},{apply:()=>none(),construct:()=>none(),has:()=>true,set:(_,k,v)=>(own.set(k,v),true),
 get:(_,k)=>k==='then'?undefined:k===Symbol.toPrimitive?()=>0:k===Symbol.iterator?function*(){}:own.has(k)?own.get(k):(own.set(k,none()),own.get(k))})};
/** An element that keeps its text, value, classes and attributes. */
export function element(){
 const classes=new Set(),marks=new Map(),own={textContent:'',value:'',hidden:false,disabled:false,dataset:{},classList:{add:c=>classes.add(c),remove:c=>classes.delete(c),contains:c=>classes.has(c),toggle(c,on=!classes.has(c)){on?classes.add(c):classes.delete(c)}},
  setAttribute:(k,v)=>marks.set(k,String(v)),getAttribute:k=>marks.get(k)??null,removeAttribute:k=>marks.delete(k),heard:{},addEventListener(type,act){(own.heard[type]??=[]).push(act)},say(type){for(const act of own.heard[type]||[])act({preventDefault(){}})}},rest=none();
 return new Proxy(own,{get:(o,k)=>k in o?o[k]:rest[k],set:(o,k,v)=>(o[k]=v,true)});
}
/** `given` are the names that the test brings, with `queried` for lists of elements, `out` the ones of the page that it wants to see. */
export async function stage(file,given,out){
 const ids=new Map(),$=id=>{if(!ids.has(id))ids.set(id,element());return ids.get(id)},known={document:Object.assign(element(),{getElementById:$,querySelector:s=>$(s),querySelectorAll:s=>given.queried?.(s)??none()}),location:{hash:'',search:'',pathname:'/',href:'http://web/'},history:{replaceState(){},pushState(){}},matchMedia:()=>({matches:false}),setTimeout,clearTimeout,...given},stand=new Map();
 const source=readFileSync(new URL('../src/'+file,import.meta.url),'utf8').replace(/^import [^;]*;/gm,'').replace(/^export /gm,'');
 const names=new Proxy({},{has:(_,k)=>typeof k==='string'&&(k in known||!(k in globalThis)||/^(add|remove)EventListener$|^(navigator|localStorage|fetch|Worker)$/.test(k)),get:(_,k)=>{if(k===Symbol.unscopables)return;if(k in known)return known[k];if(!stand.has(k))stand.set(k,none());return stand.get(k)},set:(_,k,v)=>(known[k]=v,true)});
 const page=await new (Object.getPrototypeOf(async function(){}).constructor)('names','with(names){'+source+'\n;return {'+out.map(n=>`get ${n}(){return ${n}},set ${n}(v){${n}=v}`).join()+'}}')(names);return Object.assign(page,{$});
}
