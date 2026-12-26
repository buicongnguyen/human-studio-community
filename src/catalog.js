/* Human Studio Community · Original code © 2026 Bui Cong Nguyen · SolluxLabs.com
 * SPDX-License-Identifier: MPL-2.0
 * This Source Code Form is subject to the terms of the Mozilla Public
 * License, v. 2.0. If a copy of the MPL was not distributed with this
 * file, You can obtain one at https://mozilla.org/MPL/2.0/. */
export const wardrobe={
 female:{haircut:{long01:'Long hair',ponytail01:'Ponytail','waves-long':'Long waves','curls-long':'Long curls','curls-bob':'Curly bob',bob01:'Bob',bob02:'Sleek bob',braid01:'Braid','curls-short':'Short curls',afro01:'Afro'},outfit:{c:'Tee & leggings',s:'Jersey & shorts',tank:'Tank top & shorts'}},
 male:{haircut:{short01:'Short crop',short04:'Slicked back',short02:'Textured crop',short03:'Side part','curls-short':'Short curls','curls-bob':'Curly bob',afro01:'Afro'},outfit:{casual:'Tee & straight jeans',sport:'Jersey & sport shorts'}}
};
// `skin` is the middle cheek color of the bundled skin map. A portrait is matched against it.
export const catalog=[
 {id:'c06',skin:0xecbb9d,route:'a06',height:166,label:'A06',family:'female',pair:'pair',alt:'s06',kit:'c',hair:'long01',color:0x137970},
 {id:'c08',skin:0xe4bba1,route:'a08',height:171,label:'A08',family:'female',pair:'pair',alt:'s08',kit:'c',hair:'ponytail01',color:0x993b57},
 {id:'s06',skin:0xe4bca2,route:'s06',height:169,label:'A06 Studio',family:'female',pair:'studio-pair',alt:'c06',kit:'s',hair:'ponytail01',jersey:17},
 {id:'s08',skin:0xebba9c,route:'s08',height:166,label:'A08 Studio',family:'female',pair:'studio-pair',alt:'c08',kit:'s',hair:'long01',jersey:8},
 {id:'m01',skin:0xd5a88e,route:'m01',height:178,label:'M01',family:'male',pair:'men',alt:'m01alt',kit:'casual',hair:'short01',color:0x366a89},
 {id:'m02',skin:0x5f3c28,lips:1.34,stubble:true,route:'m02',height:184,label:'M02',family:'male',pair:'men',alt:'m02alt',kit:'sport',hair:'short04',jersey:2},
 {id:'m03',skin:0xeeb898,route:'m03',height:181,label:'M03 · Blond',family:'male',pair:'men-blond',partner:'m01',alt:'m03alt',kit:'casual',hair:'short01',color:0x29595b,number:3,hairTint:0xffce8c},
 {id:'f01',skin:0xe4bba0,route:'f01',height:168,label:'F01 · Blonde',family:'female',pair:'women-blonde',partner:'c06',alt:'f01alt',kit:'c',hair:'long01',color:0x655a9c,hairTint:0xffd58c}
];
// These come in a file of their own, for everybody.
export const hairs=['waves-long','curls-long','curls-bob','curls-short','bob01','bob02','braid01','afro01','short02','short03'];
export const codes=catalog.map(c=>c.id);
const kits=[...catalog,{...row('f01'),id:'f01alt',motion:'f01',kit:'s',hair:'ponytail01',jersey:21},...catalog.filter(c=>c.family==='male').map(c=>({...c,id:c.alt,motion:c.id,
 kit:c.kit==='sport'?'casual':'sport',jersey:c.kit==='sport'?0:(c.number||1),color:0x8b473a}))];
// Characters that also have other bodies. Their files load only when they are chosen.
// No inherited names, because the character can come from the address of the page.
export const bodies=Object.assign(Object.create(null),{c06:['white-clay','android'],m01:['white-clay','android']});
const files=new Map();
for(const kit of kits)for(const suffix of ['','-lite']){
 const key=kit.id+suffix;
 files.set(key+'.glb',{...kit,suffix,body:key+'.body',moves:(kit.motion||kit.id)+'.moves',public:codes.includes(kit.id),
  ...(bodies[kit.id]?{clay:key+'.clay',android:key+'.android'}:{})});
}
export const assets=[...new Set(Array.from(files,([src,info])=>[src,info.body,info.moves,info.clay,info.android]).flat().filter(Boolean))];
assets.push('actions.moves','couples.moves','signs.hands');
for(const c of catalog)assets.push(c.id+'.costume',c.id+'-lite.costume');
for(const c of catalog)assets.push(c.id+'.figure');
assets.push('under.skin','gnm.face','gnm.teeth','skin.layout','trousers.outfit');
export const outfits=['hero','santa','pirate','chef','knight','space','wolf','angel','kimono','hoodie','karate','flame','brawler','commando','kungfu','swordsman','mage'];
assets.push(...outfits.map(id=>'outfits/'+id+'.outfit'));
assets.push(...hairs.map(id=>'hair/'+id+'.hair'));
for(const c of catalog)if(c.family==='female')assets.push(c.id+'.sport',c.id+'-lite.sport');
export const storyFiles=['k04f','k04f-costume','k04m','k07f','k07m','k11f','k11m'].map(id=>'kids/'+id+'.glb');
export const lookup=src=>files.get(src);
export function row(id){return catalog.find(c=>c.id===id)}
export function pairFor(index){
 if(index<3)return [3,4];
 const {pair,partner}=catalog[index-3];
 if(partner)return [index,3+codes.indexOf(partner)];
 return catalog.flatMap((c,i)=>c.pair===pair?[i+3]:[]);
}
