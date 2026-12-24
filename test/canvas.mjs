/* Human Studio Community · © 2026 Bui Cong Nguyen · SolluxLabs.com
 * SPDX-License-Identifier: MPL-2.0 */
// A canvas without pictures for tests that paint clothes. Import it before actor.mjs.
const image=(width,height)=>({width,height,data:new Uint8ClampedArray(4*width*height)});
const own={createImageData:()=>image,getImageData:()=>(x,y,w,h)=>image(w,h),createLinearGradient:()=>()=>({addColorStop(){}})};
globalThis.document??={createElement:()=>({width:0,height:0,getContext:()=>new Proxy({},{get:(_,name)=>own[name]?.()??(()=>{}),set:()=>true})})};
