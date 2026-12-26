/* Human Studio Community · © 2026 Bui Cong Nguyen · SolluxLabs.com
 * SPDX-License-Identifier: MPL-2.0 */
// Reads a file beside the page, so that the picture goes on and a damaged file cannot stop the Studio. All memory is given
// back when the page closes this worker.
import {readFile} from './read.js';
import {writeMove,pack} from './file.js';
import {trouble,known} from './trouble.js';
const fbx=()=>{
 self.window??=self; // The loader for FBX expects a page.
 try{importScripts('motion-fbx.js'+self.location.search)}catch{throw trouble('offline')}
 return self.openFbx;
};
self.onmessage=async({data})=>{
 try{
  const {print,moves,left,odd}=await readFile(data.name,new Uint8Array(data.bytes),{fbx}),out=[];
  for(const {name,index,move:{frames,walk,loop,fingers,notes},move} of moves)out.push({row:{name,index,print,frames,walk,loop,fingers,notes},data:(await pack(writeMove(move))).buffer});
  self.postMessage({moves:out,left,odd},out.map(m=>m.data));
 }catch(e){self.postMessage({error:known(e)?e.code:e instanceof RangeError?'memory':'damaged'})}
};
self.postMessage({ready:true});
