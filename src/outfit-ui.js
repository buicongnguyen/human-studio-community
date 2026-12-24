/* Human Studio Community · © 2026 Bui Cong Nguyen · SolluxLabs.com
 * SPDX-License-Identifier: MPL-2.0 */
// The controls for an outfit of your own, for highlights and for the swing of the hair.
import {choices} from './choices.js';
import {ideas,lengths,bottoms,patterns,places,cloth,readDesign} from './design.js';
import {streaks} from './streaks.js';
const $=id=>document.getElementById(id),MOST=12;
export const hairTones={Black:'#231d1e','Dark brown':'#4a3226',Brown:'#6f4a33',Chestnut:'#8a4b2e',Auburn:'#a34a2a',Ginger:'#d9742f','Honey blonde':'#dda75a','Golden blonde':'#f2ca74','Ash blonde':'#cfb894','Strawberry blonde':'#efab7c','Pale blonde':'#fbe3ac',Platinum:'#fff2d8',Silver:'#d6d9df',Pink:'#f09cc0',Blue:'#5d93e6'};
const hairColors={Blonde:'#e0b36a',Honey:'#b9783a',Copper:'#a8502c',Red:'#a02a2c',Pink:'#e58ab0',Purple:'#7d55b8',Blue:'#4a7fd0',Teal:'#2f9c95',Silver:'#cfd2d8',Brown:'#5a3a26'};
export function readOutfits(text){
 try{
  const list=JSON.parse(text);if(!Array.isArray(list))return [];
  return list.slice(0,MOST).flatMap(d=>{try{return [readDesign(d)]}catch{return []}});
 }catch{return []}
}
/** `look()` is the style now, `wear(style)` changes clothes, `keep(style)` saves it, and `live(style)` only shows it. */
export function outfitPanel({look,wear,keep,live,message}){
 let saved=[];try{saved=readOutfits(localStorage.getItem('my-outfits'))}catch{}
 const same=(a,b)=>JSON.stringify(a)===JSON.stringify(b),design=()=>look()?.outfit==='mine'?look().design:null;
 const put=design=>{const {footwear,...style}=look();return wear({...style,outfit:'mine',design:{...design}})};
 const change=part=>{const d=design();if(d)keep({...look(),design:{...d,...part}})};
 const start=choices($('ideas'),key=>put(ideas[key].design));start.fill(Object.entries(ideas).map(([k,i])=>[k,i.label]));
 const mine=choices($('myOutfits'),i=>put(saved[i]));
 function list(){
  mine.fill(saved.map((_,i)=>[i,String(i+1)]));
  mine.each((button,i)=>{const d=saved[i];button.title='Outfit '+(+i+1);for(const [n,c] of ['main','second','low','shoes'].entries())button.style.setProperty('--c'+n,d[c])});
  $('myOutfitsRow').hidden=!saved.length;
 }
 const store=()=>{list();sync();try{localStorage.setItem('my-outfits',JSON.stringify(saved));return true}catch{message('Cannot save on this device. Changes last until you close the page.')}};
 $('saveOutfit').onclick=()=>{
  const d=design();if(!d)return;
  if(saved.some(s=>same(s,d)))return message('This outfit is saved already.');
  if(saved.length>=MOST)return message('You have 12 outfits. Remove one first.');
  saved.push(readDesign(d));if(store())message('Outfit saved. Every character can wear it.');
 };
 $('removeOutfit').onclick=()=>{const i=saved.findIndex(s=>same(s,design()));if(i<0)return;saved.splice(i,1);if(store())message('Outfit removed from the list.')};
 const slider=(box,name,write)=>{
  const label=document.createElement('label'),input=document.createElement('input'),output=document.createElement('output');
  input.type='range';input.min=0;input.max=100;label.append(name,input,output);box.append(label);
  input.oninput=()=>{output.textContent=input.value+'%';write(+input.value,false)};input.onchange=()=>write(+input.value,true);
  return {input,set(v){if(document.activeElement===input&&input.matches(':active'))return;input.value=v;output.textContent=v+'%'}};
 };
 const sliders=Object.fromEntries(Object.entries(lengths).map(([key,name])=>[key,slider($('lengths'),name,(v,done)=>{
  const d=design();if(!d)return;
  const style={...look(),design:{...d,[key]:v}};done?keep(style):live(style);
 })]));
 const pick=(id,key,names)=>{const group=choices($(id),v=>change({[key]:v}));group.fill(Object.entries(names));return group};
 const groups={bottom:pick('bottomKind','bottom',bottoms),pattern:pick('pattern','pattern',patterns),on:pick('patternPlace','on',places)};
 const tones=(id,colors,write)=>{const group=choices($(id),write);for(const [name,value] of Object.entries(colors)){const b=group.add(value,name);b.title=name;b.style.setProperty('--tone',value)}return group};
 for(const [id,key] of [['cloth-main','main'],['cloth-second','second'],['cloth-low','low'],['cloth-shoes','shoes']])groups[key]=tones(id,cloth,v=>change({[key]:v}));
 // Hair.
 const streak=choices($('streak'),v=>{const {streak:_,...style}=look();keep(v?{...style,streak:v,streakColor:style.streakColor||hairColors.Blonde}:style)});
 streak.fill([['','None'],...Object.entries(streaks)]);
 const streakColor=tones('streakColor',hairColors,v=>keep({...look(),streak:look().streak||'streaks',streakColor:v}));
 const swing=slider($('hairSwing'),'Hair swing',(v,done)=>{const {swing:_,...style}=look(),next=v===50?style:{...style,swing:v};done?keep(next):live(next)});
 function sync(){
  const style=look();if(!style)return;
  const d=design();
  $('designer').hidden=!d;
  start.value=d?Object.keys(ideas).find(k=>same(ideas[k].design,d))??null:null;
  const at=saved.findIndex(s=>same(s,d));mine.value=at<0?null:at;$('removeOutfit').hidden=at<0;
  streak.value=style.streak||'';streakColor.value=style.streak?style.streakColor||hairColors.Blonde:null;swing.set(style.swing??50);
  if(!d)return;
  for(const key in sliders)sliders[key].set(d[key]);
  for(const key in groups)groups[key].value=d[key];
  // A skirt starts at the waist, with the top tucked in.
  sliders.top.input.disabled=d.bottom==='skirt';
  $('patternExtra').hidden=d.pattern==='plain';
 }
 list();
 return {sync};
}
