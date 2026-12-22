/* Human Studio Community · Original code © 2026 Bui Cong Nguyen · SolluxLabs.com
 * SPDX-License-Identifier: MPL-2.0
 * This Source Code Form is subject to the terms of the Mozilla Public
 * License, v. 2.0. If a copy of the MPL was not distributed with this
 * file, You can obtain one at https://mozilla.org/MPL/2.0/. */
// Normalized motion tracks, independent of the geometry and camera.
export const channels = ['smile','blink','jaw','brow','turn','tilt','wave'];
export const duration = 4;
export function validate(take) {
  if (take?.format !== 'hs-motion/1' || !Array.isArray(take.keys) ||
      take.keys.length < 2 || take.keys.length > 241) throw Error('Expected a 4-second Human Studio motion file.');
  let last = -1;
  for (const k of take.keys) {
    if (!Array.isArray(k) || k.length !== channels.length+1 || !k.every(Number.isFinite) ||
        k[0]<=last || k[0]>duration || k.slice(1).some(v=>v<0 || v>1)) throw Error('Invalid keyframe.');
    last=k[0];
  }
  if (take.keys[0][0]!==0 || last!==duration) throw Error('Missing endpoints.');
  return {format:'hs-motion/1',keys:take.keys.map(k=>k.slice())};
}
export function sample(keys,t) {
  t=Math.min(duration,Math.max(0,t));
  const end=Math.max(1,keys.findIndex(k=>k[0]>=t));
  const a=keys[end-1],b=keys[end];
  if(t===b[0])return b.slice(1);
  const w=(t-a[0])/(b[0]-a[0]);
  return a.slice(1).map((v,i)=>v+(b[i+1]-v)*w*w*(3-2*w));
}
export function put(keys,t,p) {
  const row=[Math.round(100*t)/100,...p];
  const i=keys.findIndex(k=>k[0]>=row[0]);
  if(i<0)throw Error('Outside timeline.');
  keys.splice(i,Number(keys[i][0]===row[0]),row);
}
export const hello=[
  [0,.23,0,0,.3,.48,.5,.08],[.43,.42,.02,.03,.53,.66,.55,.32],
  [.65,.46,1,0,.54,.65,.56,.56],[.78,.64,0,.37,.72,.64,.6,.83],
  [1.22,.96,0,.82,.84,.49,.76,1],[1.56,.9,.05,.28,.73,.44,.72,.78],
  [2,.98,.07,.58,.64,.43,.65,.99],[2.4,.89,0,.13,.56,.45,.6,.79],
  [2.82,.93,.03,.34,.57,.5,.4,1],[3.24,.78,0,.04,.49,.54,.38,.42],
  [3.42,.68,1,.02,.49,.53,.4,.25],[3.59,.5,0,0,.46,.51,.45,.16],[4,.23,0,0,.3,.48,.5,.08]
];
export const listen=[
 [0,.24,0,0,.26,.5,.5,0],[.66,.09,0,.3,.85,.27,.75,.06],
 [1.2,.12,.05,.48,1,.2,.84,.08],[1.49,.1,1,.1,.42,.32,.72,.07],
 [1.63,.26,0,.03,.48,.45,.57,.02],[2.3,.87,0,.16,.6,.76,.3,.16],
 [3,.92,0,.58,.79,.7,.39,.14],[4,.24,0,0,.26,.5,.5,0]
];
// The final three channels belong to the head and arm, not the expression.
export const expressions={
 Neutral:[0,0,0,0],Friendly:[.37,0,.03,.08],Happy:[.68,.15,.24,.1],
 Curious:[.14,0,.06,.42],Surprised:[0,0,.55,.76],Blink:[0,1,0,0]
};
export function expression(name,values){
 return [...expressions[name],...values.slice(4)];
}
