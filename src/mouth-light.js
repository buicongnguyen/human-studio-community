/* Human Studio Community · © 2026 Bui Cong Nguyen · SolluxLabs.com
 * SPDX-License-Identifier: MPL-2.0 */
// The lamp behind the head has no shadow, so it shone into the mouth: a white line on the wet edge of the lower lip that looked like
// teeth, most of all between dark lips. The head itself is in the way of that lamp, so on the lips only light from the side of the
// viewer shines. Inside the mouth nothing shines: the other lamps made its dark red lining gray. The teeth of a full head shine as far as light
// comes to them, in front and between open lips. And brows that go down push the skin between them into two short folds. A part of natural.js,
// for grown-ups only, and only on the screen: saved files hold ordinary materials.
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
/** The teeth: not from behind either, and the less the darker a point is painted or the closer the lips are. */
const teeth=`float mouthRim(vec3 seen,vec3 lamp){
#ifdef USE_COLOR
	return smoothstep(-.5,.4,dot(seen,lamp))*smoothstep(.04,.45,vColor.r)*min(diffuse.r,1.0);
#else
	return 1.0;
#endif
}
`;
// By the two upright folds between the brows one knows an angry face. The points of the head stand 7 mm apart there, too far for a fold, so it is relief
// and shade: a soft hollow with a thin dark ground. skinQ tells the place, down and to the side, in points of a picture of 2048 (.55 mm).
const FOLDS=[1683/2048,1058.4/2048],folds=`
#ifdef USE_MAP
	if(skinFrown>.001){
		vec2 skinQ=(vMapUv-vec2(${FOLDS.map(v=>v.toFixed(6))}))*2048.;
		float skinU=(abs(skinQ.y)-10.0+.15*skinQ.x)/3.4,skinK=skinFrown*smoothstep(-15.0,-4.0,skinQ.x)*(1.0-smoothstep(1.0,11.0,skinQ.x+(skinQ.y>0.0?0.0:2.0))),skinB=skinK*exp(-skinU*skinU);
		diffuseColor.rgb*=(1.0-skinB*vec3(.13,.2,.2))*(1.0-skinK*exp(-9.0*skinU*skinU)*vec3(.16,.25,.25));
		vec3 skinA=dFdx(-vViewPosition),skinC=dFdy(-vViewPosition),skinE=cross(skinC,normal),skinF=cross(normal,skinA);float skinD=dot(skinA,skinE)*faceDirection;
		normal=normalize(abs(skinD)*normal-sign(skinD)*.0019*skinB*skinU*(dFdx(skinU)*skinE+dFdy(skinU)*skinF));
	}
#endif`;
/** How deep the folds are when the brows are so far down, 1 is all the way. A little of it, as in sorrow, makes none. */
export function folding(down){const k=Math.min(1,Math.max(0,(down-.35)/.65));return k*k*(3-2*k)*Math.max(1,Math.min(1.3,down))}
/** The light of the library with this rule. Another version of it that has other names keeps its usual light. */
export const chunk=(text=ShaderChunk.lights_physical_pars_fragment,own=rule)=>shine.test(text)?own+text.replace(shine,'$1*mouthRim(geometryViewDir,directLight.direction);'):text;
// Fine skin has a light of its own (skin-light.js). Then the rule goes into that one.
const first='struct PhysicalMaterial',usual='#include <lights_physical_pars_fragment>',known=new WeakSet();
const put=(text,own)=>{if(text.includes(usual))return text.replace(usual,()=>chunk(undefined,own));const i=text.indexOf(first);return i<0?text:text.slice(0,i)+chunk(text.slice(i),own)};
const bump='#include <normal_fragment_maps>';
/** `material`: the skin of the head, or with `name` "teeth" that of the teeth, before the first picture. `frown` is {value}, how deep the folds
 *  between the brows of this person are now. */
export function mouthLight(material,name='mouth',frown={value:0}){
 if(known.has(material))return material;known.add(material);
 const before=material.onBeforeCompile,key=material.customProgramCacheKey();
 material.onBeforeCompile=function(shader,renderer){before.call(this,shader,renderer);const text=put(shader.fragmentShader,name==='teeth'?teeth:rule);
  if(name!=='mouth'||!text.includes(bump)){shader.fragmentShader=text;return}
  Object.assign(shader.uniforms??={},{skinFrown:frown});shader.fragmentShader='uniform float skinFrown;\n'+text.replace(bump,m=>m+folds);
 };
 material.customProgramCacheKey=()=>key+'/'+name;material.needsUpdate=true;return material;
}
