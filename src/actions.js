/* Human Studio Community · Original code © 2026 Bui Cong Nguyen · SolluxLabs.com
 * SPDX-License-Identifier: MPL-2.0
 * This Source Code Form is subject to the terms of the Mozilla Public
 * License, v. 2.0. If a copy of the MPL was not distributed with this
 * file, You can obtain one at https://mozilla.org/MPL/2.0/. */
// Recorded moves by name. tools/moves/make.mjs wrote web/actions.moves. Sources: web/motion-credits.txt.
import {signList,signSeconds} from './sign-list.js';
export const packFile='actions.moves',coupleFile='couples.moves';
// id, label, frames of one pass at 30 per second
const list=(kind,rows)=>rows.map(([id,label,frames])=>{const once=frames/30;return {
 // Short moves repeat, so that the four-second face timeline never has to run faster.
 id,label,once,kind,seconds:once*Math.ceil(4/once)
}});
export const dances=list('dance',[
 ['Salsa','Salsa',171],['Charleston','Charleston',40],['LindyHop','Lindy hop',41],
 ['IndianDance','Indian dance',142],['IndianStage','Indian stage dance',237],['ModernDance','Modern dance',111]
]);
export const fights=list('fight',[
 ['Guard','Guard',48],['Jab','Jab',27],['Cross','Cross punch',47],['Hook','Hook punch',51],['HookLeft','Left hook',50],
 ['Uppercut','Uppercut',50],['Backfist','Backfist',54],['FrontKick','Front kick',55],['SideKick','Side kick',61],
 ['Roundhouse','Roundhouse kick',57],['SpinKick','Spin kick',57],['AxeKick','Axe kick',65],['DoubleKick','Double kick',79],
 ['Block','Block',60],['DodgeLeft','Dodge left',70],['DodgeRight','Dodge right',62],['Duck','Duck',49],['Taunt','Taunt',100],
 ['SpinCrescent','Spinning crescent kick',56],['Capoeira','Capoeira kick',53],['JumpKick','Jump kick',75],['FlyingKick','Flying kick',81],
 ['JumpSpinKick','Jumping spin kick',78],['Combo','Fight combo',233],['Boxing','Boxing combo',229]
]);
export const flips=list('flip',[
 ['Backflip','Backflip',72],['CartwheelFlip','Cartwheel and backflip',63],['KickFlip','Kick flip',84],['JumpTwist','Jump twist',96]
]);
// A sign with the hands, from src/signs.js. These are made while they play.
export const signs=list('sign',signList.map(([id,label])=>['Sign'+id,label,30*signSeconds]));
// These take a weapon into the hand.
export const swords=list('sword',[
 ['SwordGuard','Guard and cut',120],['SwordAttack','Attack',237],['SwordLunge','Lunge',88]
]);
// Two people. The recording of the second person has the same name with ~2.
export const pairs=list('pair',[
 ['Handshake','Handshake',63],['HighFive','High five',52],['Conversation','Conversation',176],['Argument','Argument',171],
 ['Comfort','Comfort',120],['Protect','Protect',117],['TugOfWar','Pull by the hand',138],['SpinTogether','Spin together',120],
 ['SalsaCouple','Salsa for two',263],['Sparring','Sparring',270],['BoxingMatch','Boxing match',180],['SwordDuel','Sword duel',240]
]);
// Two grown-ups close to each other. Nobody recorded these: tools/moves/couples.mjs made them, src/embrace.js brings them together.
export const couples=list('pair',[
 ['Hug','Hug',180],['LongHug','Long hug',240],['CheekKiss','Kiss on the cheek',150],['ForeheadKiss','Kiss on the forehead',180],['Kiss','Kiss',210],
 ['HoldHands','Hold hands',180],['SlowDance','Slow dance',240],['Twirl','Twirl',180],['PhotoTogether','Photo together',180],['HeartTogether','Heart together',150],
 ['FistBump','Fist bump',120],['Bow','Bow to each other',120]
]);
pairs.push(...couples);
// Hands that hold another person are empty. Sword moves are never done with an empty hand.
const staged=new Set(['Sparring','BoxingMatch','SwordDuel']);
export function weaponFor(id,chosen='none'){
 const act=routine(id),name=act?.id.replace('~2','');
 if(act?.kind==='sign'||act?.kind==='pair'&&!staged.has(name))return 'none';
 return chosen==='none'&&(act?.kind==='sword'||name==='SwordDuel')?'sword':chosen;
}
/** Moves with punches, kicks or cuts. */
export const strikes=id=>{const act=routine(id);return !!act&&(act.kind==='fight'||act.kind==='sword'||staged.has(act.id.replace('~2','')))};
export const partOf=(id,second)=>second&&routine(id)?.kind==='pair'&&!id.endsWith('~2')?id+'~2':id;
const all=new Map([...dances,...fights,...flips,...swords,...signs,...pairs,...pairs.map(a=>({...a,id:a.id+'~2'}))].map(a=>[a.id,a]));
// Projects saved before December 2026 name dances that were computed, not recorded.
const old={Dance:'Salsa',ClubHarbourSalsa:'Salsa',ClubNightMarket:'IndianDance',ClubNeonLocks:'ModernDance',ClubSidewalkShuffle:'Charleston',
 ClubSwingExchange:'LindyHop',ClubDiscoRelay:'LindyHop',ClubPartyRewind:'Charleston',ClubCarnivalLights:'IndianStage',
 ClubTopRockRally:'Charleston',ClubGingaCircle:'ModernDance',ClubMidnightCrossover:'Salsa',ClubFestivalFinale:'IndianStage'};
export const routine=id=>all.get(Object.hasOwn(old,id)?old[id]:id);
// The movements of the visitor (own/acts.js) join the others while the page is open.
export const addRoutine=act=>{all.set(act.id,act)},dropRoutine=id=>{all.delete(id)};
/** A movement that plays once stays at its last picture. */
export const moment=(id,time)=>{const act=routine(id);return act?.single?Math.min(time,act.once-.001):time};
export function addRoutines(menu){
 for(const [label,moves] of [['Dances',dances],['Hand signs',signs],['Fighting',fights],['Flips and jumps',flips]]){
  const group=document.createElement('optgroup');group.label=label;
  for(const a of moves)group.append(new Option(a.label,a.id));
  menu.append(group);
 }
}
