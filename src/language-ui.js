/* Human Studio Community · © 2026 Bui Cong Nguyen · SolluxLabs.com
 * SPDX-License-Identifier: MPL-2.0 */
import {languages,translate,preferred} from './languages.js';

const picker=document.getElementById('language');
for(const [key,name] of Object.entries(languages))picker.add(new Option(name,key));
let saved;
try{saved=localStorage.getItem('hs-language')}catch{}
picker.value=preferred(saved,navigator.language);

// Keep the original UI copy, not a translation of the previous language.
// Option text also acts as its value in HTML unless explicitly pinned.
const originals=new WeakMap();
function localize(node){
 const el=node.parentElement;
 if(!el||el.closest('script,style,svg,#language,#languageCode,#lyrics,#take,textarea,output'))return;
 const text=node.data.trim(),key=originals.get(node)??text;
 if(!key)return;
 // One English word can have two meanings. Such a place says with data-word which row it takes.
 const word=el.closest('[data-word]')?.dataset.word,label=word&&picker.value!=='en'?translate(word,picker.value):translate(key,picker.value);
 if(text===label)return;
 if(el.tagName==='OPTION'&&!el.hasAttribute('value'))el.value=key;
 originals.set(node,key);
 node.data=node.data.replace(text,()=>label);
}
function scan(root){
 if(root.nodeType===Node.TEXT_NODE)return localize(root);
 if(root.nodeType!==Node.ELEMENT_NODE)return;
 const iter=document.createTreeWalker(root,NodeFilter.SHOW_TEXT);
 while(iter.nextNode())localize(iter.currentNode);
}
function update(){
 document.documentElement.lang=picker.value;
 document.getElementById('shot').dataset.loading=translate('Opening character…',picker.value);
 document.getElementById('languageCode').textContent=picker.value.toUpperCase();
 scan(document.body);
 for(const el of document.querySelectorAll('[aria-label],[title],[placeholder]')){
  for(const name of ['title','aria-label','placeholder']){
   const attr=el.getAttributeNode(name);
   if(!attr)continue;
   if(!originals.has(attr))originals.set(attr,attr.value);
   attr.value=translate(originals.get(attr),picker.value);
  }
 }
}
picker.onchange=()=>{
 try{localStorage.setItem('hs-language',picker.value)}catch{}
 update();
};
// Let shell.js capture the original Share label before translating the UI.
document.addEventListener('DOMContentLoaded',()=>{
 update();
 // Observe UI changes, never the renderer, lyrics or the ticking clock.
 const observer=new MutationObserver(records=>{
  for(const change of records)for(const node of change.addedNodes)scan(node);
 });
 for(const root of document.querySelectorAll('header,aside,.tools,#status,#play,#songEnd,#record')){
  observer.observe(root,{childList:true,subtree:true});
 }
},{once:true});
