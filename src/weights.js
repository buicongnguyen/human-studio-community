/* Human Studio Community · © 2026 Bui Cong Nguyen · SolluxLabs.com
 * SPDX-License-Identifier: MPL-2.0 */
// Which joints carry a point. Some parts of the natural movement give a mesh other joints: the shoulders, the soft body,
// the hanging clothes. Others measure the clothes and need the joints that they came with. Both are kept here.
const known=new WeakMap(),cover=new WeakMap();
const wear=(g,{skinIndex,skinWeight})=>{if(g.attributes.skinIndex!==skinIndex||g.attributes.skinWeight!==skinWeight){g.setAttribute('skinIndex',skinIndex);g.setAttribute('skinWeight',skinWeight)}};
const only=({skinIndex,skinWeight})=>({skinIndex,skinWeight});
/** The joints and weights that a mesh came with. Takes a geometry, or its attributes. */
export const firstWeights=g=>known.get(g)?.first??g.attributes??g;
/** The same with the natural shoulders: only joints of the body, no soft ones and none of the hanging cloth. */
export const bodyWeights=g=>known.get(g)?.body??g.attributes;
export const isKnown=g=>known.has(g);
export const hangs=g=>cover.has(g);
/** New joints and weights for a mesh. `body` says that they are joints of the body itself. */
export function change(g,next,body=false){
 let own=known.get(g);if(!own){const first=only(g.attributes);known.set(g,own={first,body:first,now:first});known.set(g.attributes,own)}
 own.now=only(next);if(body)own.body=own.now;wear(g,own.now);
}
/** While somebody measures the clothes they have what they came with, and afterwards what they wear. */
export const asMade=model=>{for(const o of model.children){const own=known.get(o.geometry);if(own)wear(o.geometry,own.first)}};
export const asWorn=model=>{for(const o of model.children){const own=known.get(o.geometry);if(own)wear(o.geometry,own.now)}};
/** The faces of a hanging garment that still lie on the body. The body under the clothes goes along with these only. */
export const setCover=(g,index)=>cover.set(g,index);
export const coverOf=g=>cover.get(g)??g.index;
