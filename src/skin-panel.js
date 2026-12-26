/* Human Studio Community · © 2026 Bui Cong Nguyen · SolluxLabs.com
 * SPDX-License-Identifier: MPL-2.0 */
// The three sliders under the skin colors, for a grown-up with fine skin. What they show is a part of the look and is saved with it.
import {usual,complexion} from './fine-skin.js';
import {level,wants,onDetail} from './detail.js';

const names={smooth:'Smooth',tone:'Even tone',glow:'Glow'};
/** Only what differs from the usual skin goes into the look. */
export function withSkin(style,values){
 const {complexion:_,...rest}=style,own=Object.fromEntries(Object.entries(values).filter(([k,v])=>v!==usual[k]));
 return Object.keys(own).length?{...rest,complexion:own}:rest;
}
/** `change(values,last)` with `last` false while somebody still moves a slider. */
export function skinPanel(box,change){
 const sliders=new Map(),note=document.createElement('p'),reset=document.createElement('button');let shown={},open=true,wait;
 const values=()=>Object.fromEntries([...sliders].map(([k,i])=>[k,+i.value]));
 const buttons=()=>{reset.hidden=Object.entries(values()).every(([k,v])=>v===usual[k]);reset.disabled=!open||!wants('skin')};
 for(const [key,name] of Object.entries(names)){
  const label=document.createElement('label'),input=document.createElement('input'),output=document.createElement('output');
  Object.assign(input,{type:'range',min:0,max:100,step:5,id:'skin-'+key});label.append(name,input,output);box.append(label);sliders.set(key,input);
  // The sums take about a second, so they start when the slider rests.
  input.oninput=()=>{output.textContent=input.value+'%';buttons();clearTimeout(wait);wait=setTimeout(()=>change(values(),false),250)};
  input.onchange=()=>{clearTimeout(wait);change(values(),true)};
 }
 reset.id='clearSkin';reset.textContent='Reset skin';reset.onclick=()=>{clearTimeout(wait);show(shown);change(usual,true)};
 box.append(note,reset);
 function show(style,on=open){
  shown=style;open=on;const now=complexion(style),fine=wants('skin');
  box.hidden=!!style.bodyMode; // White Clay and Android have no skin.
  for(const [key,input] of sliders){if(input!==document.activeElement||!wait)input.value=now[key];input.disabled=!on||!fine;input.nextElementSibling.textContent=input.value+'%'}
  note.hidden=fine;note.textContent=fine?'':level()==='light'?'For fine skin, set Detail to Detailed.':'Fine skin is switched off under Detail.';buttons();
 }
 onDetail(()=>show(shown));
 return {show,cancel(){clearTimeout(wait);wait=null}};
}
