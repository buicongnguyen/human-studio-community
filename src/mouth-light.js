/* Human Studio Community · © 2026 Bui Cong Nguyen · SolluxLabs.com
 * SPDX-License-Identifier: MPL-2.0 */
// The lamp behind the head has no shadow, so it shone into the mouth: a white line on the wet edge of the lower lip that looked like
// teeth, most of all between dark lips. The head itself is in the way of that lamp, so on the lips only light from the side of the
// viewer shines. Inside the mouth nothing shines: the other lamps made its dark red lining gray. A part of natural.js, for grown-ups
// only, and only on the screen: saved files hold ordinary materials.
import {ShaderChunk} from 'three';

/** In the picture of the skin: the middle of the lips and how far they reach, and the corner and size of the lining. A fingertip lies in
 *  the first corner of it, so that is left out. */
export const LIPS=[.9055,.5168,.028,.034],LINING=[.755,.858,.17,.132];
const f=n=>n.toFixed(4),two=(a,b)=>`vec2(${f(a)},${f(b)})`,shine=/(reflectedLight\.directSpecular \+= irradiance \* [^;]+);/;
const rule=`float mouthRim(vec3 seen,vec3 lamp){
#ifdef USE_MAP
	vec2 p=(vMapUv-${two(LIPS[0],LIPS[1])})/${two(LIPS[2],LIPS[3])},q=(vMapUv-${two(LINING[0],LINING[1])})/${two(LINING[2],LINING[3])};
	float lips=1.0-smoothstep(.8,1.2,length(p)),inside=step(0.0,min(min(q.x,q.y),min(1.0-q.x,1.0-q.y)))*max(step(.766,vMapUv.x),step(.9,vMapUv.y));
	return (1.0-inside)*(1.0-lips*(1.0-smoothstep(-.5,.4,dot(seen,lamp))));
#else
	return 1.0;
#endif
}
`;
/** The light of the library with this rule. Another version of it that has other names keeps its usual light. */
export const chunk=(text=ShaderChunk.lights_physical_pars_fragment)=>shine.test(text)?rule+text.replace(shine,'$1*mouthRim(geometryViewDir,directLight.direction);'):text;
/** `material`: the skin of the head, before the first picture. */
export function mouthLight(material){
 const before=material.onBeforeCompile,key=material.customProgramCacheKey();
 material.onBeforeCompile=function(shader,renderer){before.call(this,shader,renderer);shader.fragmentShader=shader.fragmentShader.replace('#include <lights_physical_pars_fragment>',chunk())};
 material.customProgramCacheKey=()=>key+'/mouth';material.needsUpdate=true;return material;
}
