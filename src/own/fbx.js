/* Human Studio Community · © 2026 Bui Cong Nguyen · SolluxLabs.com
 * SPDX-License-Identifier: MPL-2.0 */
// FBX, with the loader of three.js. It is a file of its own (motion-fbx.js) that is loaded when somebody opens an FBX.
// Meshes and pictures of the file are left out.
import * as T from 'three';
import {FBXLoader} from 'three/addons/loaders/FBXLoader.js';
import {trouble,known} from './trouble.js';
import {curve,CLIPS} from './gltf.js';
/** The loader itself, without the pictures of the file. */
export function parseFbx(bytes){
 const manager=new T.LoadingManager();
 manager.setURLModifier(url=>{if(!/^(blob:|data:)/i.test(url))throw trouble('alone');return url});
 // Three creates URLs for *all* embedded videos before asking the manager
 // for textures. Unreferenced images never reach the manager at all.
 const create=URL.createObjectURL,owned=new Set(),{warn,error}=console;
 URL.createObjectURL=function(blob){const url=create.call(this,blob);owned.add(url);return url};
 try{
  // A movement does not use pictures. They are neither decoded nor asked for.
  manager.addHandler(/./,{setPath(path){this.path=path},load:()=>new T.Texture()});
  console.warn=console.error=()=>{};
  return new FBXLoader(manager).parse(bytes.buffer.slice(bytes.byteOffset,bytes.byteOffset+bytes.byteLength),'');
 }catch(e){throw known(e)?e:trouble('damaged')}
 finally{
  Object.assign(console,{warn,error});URL.createObjectURL=create;
  for(const url of owned)URL.revokeObjectURL(url);
 }
}
export function openFbx(bytes,{joints=6000}={}){
 const root=parseFbx(bytes),nodes=[],list=[],index=new Map(),names=new Map();
 try{
  root.traverse(o=>{
   if(o.isMesh)return;
   index.set(o,nodes.length);list.push(o);if(!names.has(o.name))names.set(o.name,nodes.length);
   nodes.push({name:o.name,parent:index.get(o.parent)??-1,p:o.position.clone(),q:o.quaternion.clone().normalize(),s:o.scale.clone()});
  });
  if(nodes.length>joints)throw trouble('joints');
  let bind=null;
  root.traverse(o=>{if(o.isSkinnedMesh)o.skeleton.bones.forEach((b,k)=>{if(index.has(b)&&o.skeleton.boneInverses[k])(bind??=new Map()).set(index.get(b),o.skeleton.boneInverses[k].clone().invert())})});
  const clips=(root.animations||[]).slice(0,CLIPS).map(clip=>{
   const rows=[];let from=Infinity,to=-Infinity,moves=false;
   for(const t of clip.tracks){
    const [,name,kind]=/^(.*)\.(quaternion|position)$/.exec(t.name)||[],node=names.get(name);if(node===undefined)continue;
    const size=kind==='quaternion'?4:3;if(!t.times.length||t.values.length<t.times.length*size)continue;
    if(![t.times,t.values].every(l=>l.every(Number.isFinite)))throw trouble('numbers');
    from=Math.min(from,t.times[0]);to=Math.max(to,t.times.at(-1));if(size===3)moves=true;
    rows.push([node,size,curve(t.times,t.values,size)]);
   }
   return {name:clip.name,seconds:to-from,moves,turns:rows.filter(r=>r[1]===4).length,pose(t,q,p){for(const [node,size,at] of rows)at(from+t,size===4?q[node]:p[node])}};
  }).filter(c=>c.turns&&c.seconds>=0);
  if(!clips.length)throw trouble('still');
  return {kind:'fbx',nodes,bind,clips,left:Math.max(0,root.animations.length-CLIPS)};
 }finally{
  root.traverse(o=>{o.geometry?.dispose();for(const m of [].concat(o.material||[])){for(const item of Object.values(m))if(item?.isTexture)item.dispose();m.dispose()}});
 }
}
