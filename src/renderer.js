/* Human Studio Community · © 2026 Bui Cong Nguyen · SolluxLabs.com
 * SPDX-License-Identifier: MPL-2.0 */
import {WebGLRenderer} from 'three';

// r187+ requires weak references as well as WebGL 2. Keep the pre-rendered
// viewer usable on older phones and devices with disabled GPU acceleration.
export function supportsRenderer(platform=globalThis){
 return typeof platform.WeakRef==='function'&&typeof platform.FinalizationRegistry==='function';
}

export function createRenderer(options){
 try{
  if(!supportsRenderer())throw Error('Missing weak-reference support');
  return new WebGLRenderer(options);
 }catch(error){
  location.replace('reel.html');
  throw error;
 }
}
