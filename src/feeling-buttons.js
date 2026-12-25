/* Human Studio Community · © 2026 Bui Cong Nguyen · SolluxLabs.com
 * SPDX-License-Identifier: MPL-2.0 */
// The feelings in the step "Face". One of them holds on every grown-up face, over the time bar, a song or a dance, until it is
// pressed again. `second()` gives the moment that is on the screen, because a wink begins there. `change(feeling)` draws it.
import {choices} from './choices.js';
import {buttons,readFeeling} from './feelings.js';

export function feelingButtons($,second,change){
 const strong=$('feelingSize'),shown=$('feelingShown');let held=null;
 const show=()=>{group.value=held?.name??null;if(held)strong.value=Math.round(100*held.size);shown.value=strong.value+' %'};
 const set=feeling=>{held=readFeeling(feeling);show();change(held)};
 const group=choices($('feeling'),name=>set(held?.name===name?null:{name,size:strong.value/100,at:second()}));
 group.fill(buttons);show();
 strong.oninput=()=>held?set({...held,size:strong.value/100}):show();
 return {get value(){return held},set value(feeling){set(feeling)}};
}
