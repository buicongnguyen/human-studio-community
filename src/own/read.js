/* Human Studio Community · © 2026 Bui Cong Nguyen · SolluxLabs.com
 * SPDX-License-Identifier: MPL-2.0 */
// One file of the visitor: what kind it is, and all movements in it.
import {openBvh} from './bvh.js';
import {openGltf} from './gltf.js';
import {takeFrom} from './take.js';
import {fingerprint} from './file.js';
import {trouble,known} from './trouble.js';
export const kinds=/\.(bvh|glb|gltf|vrma|vrm|fbx)$/i;
/** Text with two bytes for a letter, as some programs for Windows save it, becomes ordinary text. A mark at the start tells. */
const plain=bytes=>{const mark=bytes[0]<<8|bytes[1];return mark===0xfffe||mark===0xfeff?new TextEncoder().encode(new TextDecoder(mark===0xfffe?'utf-16le':'utf-16be').decode(bytes)):bytes};
/** What the bytes are. The ending of the name can be wrong or missing. */
export function kindOf(bytes){
 const text=new TextDecoder('latin1').decode(plain(bytes.subarray(0,400))).replace(/^\xef\xbb\xbf/,'').trimStart();
 if(text.startsWith('glTF'))return 'gltf';
 if(text.startsWith('Kaydara FBX')||/^;?\s*FBX \d/.test(text)||text.startsWith('; FBX'))return 'fbx';
 if(/^HIERARCHY\b/i.test(text))return 'bvh';
 if(text.startsWith('{'))return 'gltf';
 return null;
}
/** All movements of a file as {name,move}, its fingerprint, how many movements more than the page takes it has (`left`), and
 *  how many of them are no movement of a person (`odd`). `fbx` gives the reader for FBX when it is needed. */
export async function readFile(name,bytes,{fbx}={}){
 if(!bytes.length)throw trouble('empty');
 const kind=kindOf(bytes);if(!kind)throw trouble(kinds.test(name)?'damaged':'type');
 const print=fingerprint(bytes);bytes=plain(bytes);const source=kind==='bvh'?openBvh(bytes):kind==='gltf'?openGltf(bytes):(await fbx())(bytes);
 const base=name.replace(/^.*[\\/]/,'').replace(/\.[a-z0-9]{2,5}$/i,'').replace(kinds,'').trim().slice(0,60).trim()||'Movement',{clips}=source,moves=[];let error=null;
 for(const [i,clip] of clips.entries()){
  // One movement that does not fit leaves the others alone.
  try{const own=clip.name.split('|').pop().trim().slice(0,60);moves.push({name:clips.length>1&&own?own:base,index:i,move:takeFrom(source,clip)})}catch(e){if(!known(e))throw e;error??=e}
 }
 if(!moves.length)throw error;
 return {print,moves,left:source.left||0,odd:clips.length-moves.length};
}
