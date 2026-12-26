/* Human Studio Community · © 2026 Bui Cong Nguyen · SolluxLabs.com
 * SPDX-License-Identifier: MPL-2.0 */
// Hair that swings in programs for VRM: the strings of joints of `hair-swing.js`, in the words of VRMC_springBone 1.0.
const round=v=>Math.round(v*1e5)/1e5;
/** Adds the springs to the description of a VRM file. Returns how many strings of hair swing. */
export function hairSprings(json){
 const at=new Map(json.nodes.map((n,i)=>[n.name,i])),strings=new Map();
 for(const [i,n] of json.nodes.entries()){const m=/^Hair_(\d+)_(\d+)$/.exec(n.name||'');if(m){if(!strings.has(m[1]))strings.set(m[1],[]);strings.get(m[1])[m[2]-1]=i}}
 const chains=[...strings.values()].filter(s=>s.length>1);if(!chains.length)return 0;
 const x=(json.extensions??={}).VRMC_springBone??={specVersion:'1.0',colliders:[],colliderGroups:[],springs:[]};
 if(!json.extensionsUsed.includes('VRMC_springBone'))json.extensionsUsed.push('VRMC_springBone');
 // The trunk and the upper arms, as wide as in someone of this height. Places count from the joint itself.
 const way=n=>json.nodes[at.get(n)]?.translation,arm=way('LeftForeArm'),size=arm?Math.hypot(...arm)/.26:1,first=x.colliders.length;
 for(const [name,to,r] of [['Hips','Spine',.105],['Spine','Spine1',.1],['Spine1','Spine2',.1],['Spine2','Neck',.095],['LeftArm','LeftForeArm',.045],['RightArm','RightForeArm',.045]])
  if(at.has(name)&&way(to))x.colliders.push({node:at.get(name),shape:{capsule:{offset:[0,0,0],tail:way(to).map(round),radius:round(r*size)}}});
 x.colliderGroups.push({name:'Body for hair',colliders:x.colliders.map((_,i)=>i).slice(first)});
 for(const [c,s] of chains.entries())x.springs.push({name:'Hair_'+(c+1),colliderGroups:[x.colliderGroups.length-1],
  joints:s.map((node,k)=>{const d=k/(s.length-1);return {node,hitRadius:.012,stiffness:round(.6-.4*d),gravityPower:round(.2+.15*d),gravityDir:[0,-1,0],dragForce:.4}})});
 return chains.length;
}
