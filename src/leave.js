/* Human Studio Community · © 2026 Bui Cong Nguyen · SolluxLabs.com
 * SPDX-License-Identifier: MPL-2.0 */
// A browser keeps the page that somebody leaves for its Back button, with everything that this page has in the graphics. Some
// pages of the Studio in a row took more than two gigabytes in this way. So a page gives its people and its graphics back when it
// is left, and asks for them again when somebody returns. What was typed, recorded or not saved yet stays in the page all the time.
import {Color} from 'three';
const notes=[];
/** For results that are only kept to be quick the next time: `act` throws them away when the page is left. */
export const forgetWith=act=>{notes.push(act)};
export const forgetAll=()=>{for(const act of notes)try{act()}catch(err){console.error(err)}};
/** Lost graphics keep their memory until each thing in it is given back. What the scenes are made of stays in the page, and goes to
 *  the graphics again with the next picture. */
export function unload(...scenes){
 const all=new Set(),add=v=>{if(v?.dispose)all.add(v)};
 for(const scene of scenes)scene.traverse(o=>{
  add(o.geometry);add(o.skeleton);add(o.shadow);
  for(const m of [o.material,o.customDepthMaterial].flat())if(m){add(m);for(const v of [...Object.values(m),...Object.values(m.uniforms||{}).map(u=>u?.value)])if(v?.isTexture)add(v)}
 });
 for(const v of all)v.dispose();return all.size;
}
/** Call it before the page listens to its canvas itself: these losses are none of its business. `free()` lets the people go while
 *  the graphics are still there, `again()` brings them back when the graphics are there again, and `failed()` says that they did
 *  not come. Gives back a function that tells whether the page has been left. */
export function whenLeft(renderer,{free=()=>{},again=()=>{},failed=()=>{}},page=globalThis){
 const canvas=renderer.domElement;let left=false,lost=false,asked=false,late,next,size=[];const colour=new Color();let alpha=0;
 // The browser takes the question only when the page has heard of the loss, and that may be after it is shown again. A question that
 // comes too early is lost without a word, so it is asked again.
 const ask=(ms=0)=>{page.clearTimeout(next);if(left&&lost&&asked)next=page.setTimeout(()=>{renderer.forceContextRestore();ask(1000)},ms)};
 const home=()=>{
  page.clearTimeout(late);page.clearTimeout(next);left=lost=asked=false;
  // A window that got another size in the meantime has set it already.
  if(canvas.width*canvas.height===1)[canvas.width,canvas.height]=size;
  // three.js took the area to draw in from the canvas of one point, and sets it only when the target changes.
  renderer.setRenderTarget(null);again();
 };
 canvas.addEventListener('webglcontextlost',e=>{
  // three.js starts again with a black background, whoever took the graphics.
  renderer.getClearColor(colour);alpha=renderer.getClearAlpha();if(!left)return;e.stopImmediatePropagation();lost=true;ask()});
 canvas.addEventListener('webglcontextrestored',e=>{renderer.setClearColor(colour,alpha);if(!left)return;e.stopImmediatePropagation();home()});
 page.addEventListener('pagehide',e=>{
  // Without `persisted` the browser throws the page away, and everything goes with it.
  if(!e.persisted||left)return;
  left=true;lost=renderer.getContext().isContextLost();asked=false;try{free()}catch(err){console.error(err)}forgetAll();
  // The picture itself takes some ten megabytes, too.
  size=[canvas.width,canvas.height];canvas.width=canvas.height=1;
  // It remembers everybody who was in the last picture.
  renderer.renderLists?.dispose();
  // Firefox does not tell a page that it keeps of the loss, and never gives such graphics back. There they stay, but empty.
  if(!/Gecko\//.test(globalThis.navigator?.userAgent))renderer.forceContextLoss();
 });
 page.addEventListener('pageshow',()=>{if(!left||asked)return;if(!renderer.getContext().isContextLost())return home();asked=true;
  // They may still come later, or on the next visit.
  late=page.setTimeout(()=>{asked=false;failed()},8000);ask()});
 return ()=>left;
}
