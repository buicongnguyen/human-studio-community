/* Human Studio Community · Original code © 2026 Bui Cong Nguyen · SolluxLabs.com
 * SPDX-License-Identifier: MPL-2.0
 * This Source Code Form is subject to the terms of the Mozilla Public
 * License, v. 2.0. If a copy of the MPL was not distributed with this
 * file, You can obtain one at https://mozilla.org/MPL/2.0/. */
// Recorded moves by name. tools/moves/make.mjs wrote web/actions.moves. Sources: web/motion-credits.txt.
export const packFile='actions.moves';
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
 ['Block','Block',60],['DodgeLeft','Dodge left',70],['DodgeRight','Dodge right',62],['Duck','Duck',49],['Taunt','Taunt',100]
]);
const all=new Map([...dances,...fights].map(a=>[a.id,a]));
// Projects saved before December 2026 name dances that were computed, not recorded.
const old={Dance:'Salsa',ClubHarbourSalsa:'Salsa',ClubNightMarket:'IndianDance',ClubNeonLocks:'ModernDance',ClubSidewalkShuffle:'Charleston',
 ClubSwingExchange:'LindyHop',ClubDiscoRelay:'LindyHop',ClubPartyRewind:'Charleston',ClubCarnivalLights:'IndianStage',
 ClubTopRockRally:'Charleston',ClubGingaCircle:'ModernDance',ClubMidnightCrossover:'Salsa',ClubFestivalFinale:'IndianStage'};
export const routine=id=>all.get(Object.hasOwn(old,id)?old[id]:id);
export function addRoutines(menu){
 for(const [label,moves] of [['Dances',dances],['Fighting',fights]]){
  const group=document.createElement('optgroup');group.label=label;
  for(const a of moves)group.append(new Option(a.label,a.id));
  menu.append(group);
 }
}
