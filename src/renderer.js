/* Human Studio Community · © 2026 Bui Cong Nguyen · SolluxLabs.com
 * SPDX-License-Identifier: MPL-2.0 */
import {Camera,Group,WebGLRenderer} from 'three';

// r187+ requires weak references as well as WebGL 2. Keep the pre-rendered
// viewer usable on older phones and devices with disabled GPU acceleration.
export function supportsRenderer(platform=globalThis){
 return typeof platform.WeakRef==='function'&&typeof platform.FinalizationRegistry==='function';
}

let own;
/** The page draws with this one. */
export const drawsWith=renderer=>own=renderer;
/** The graphics learn how to draw new surfaces before somebody on the page gets them. Learnt in the middle of a dance they
 *  would stop the page for a third of a second. Somebody who is not on the page does not wait. */
export async function learn(actor,meshes){
 let scene=actor.root;while(scene?.parent)scene=scene.parent;if(!own||!scene?.isScene)return;
 const group=new Group();group.add(...meshes);
 // At worst the page stops for a moment, as it would without this.
 try{await Promise.race([own.compileAsync(group,new Camera(),scene),new Promise(f=>setTimeout(f,3000))])}catch(err){console.error(err)}
 group.clear();
}
/** Large pictures go to the graphics one after the other, and the page goes on in between. */
export async function send(...maps){
 if(own)for(const map of maps)if(map){const t=performance.now();own.initTexture(map);if(performance.now()-t>3)await new Promise(f=>setTimeout(f))}
}
/** Somebody new: the pictures and programs go to the graphics before the person is seen, one after the other, so that the page
 *  goes on in between. */
export async function ready({root},scene){
 if(!own)return;const maps=new Set();
 root.traverse(o=>{for(const m of [o.material].flat())if(o.visible)for(const v of Object.values(m||{}))if(v?.isTexture&&v.image)maps.add(v)});
 try{
  await send(...maps);
  await Promise.race([own.compileAsync(root,new Camera(),scene),new Promise(f=>setTimeout(f,3000))]);
 }catch(err){console.error(err)}
}
export function createRenderer(options){
 try{
  if(!supportsRenderer())throw Error('Missing weak-reference support');
  return drawsWith(new WebGLRenderer(options));
 }catch(error){
  location.replace('reel.html');
  throw error;
 }
}
const point=new Uint8Array(4);
/** Waits until the graphics have drawn everything, to measure how long a picture really takes. */
export function drawn(renderer){const gl=renderer.getContext();gl.readPixels(0,0,1,1,gl.RGBA,gl.UNSIGNED_BYTE,point)}
