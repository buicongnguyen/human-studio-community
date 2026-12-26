/* Human Studio Community · © 2026 Bui Cong Nguyen · SolluxLabs.com
 * SPDX-License-Identifier: MPL-2.0 */
// Draws the fine detail of the face over the usual skin, and softens the light in it: light goes a little way through skin, red
// the furthest, so the edge of a shadow is soft and warm, not gray. The skin itself stays one picture for head and body, and a
// new color costs nothing more than before. Saved files hold ordinary pictures instead, see headPage() in skin-map.js.
import {DataTexture,ShaderChunk} from 'three';
import {MAP,FACE} from './skin-layout.js';
import {DETAIL,GLOSS} from './skin-map.js';
const num=v=>Number.isInteger(v)?v+'.':String(v);
const parts=[
 ['#include <map_fragment>',`#include <map_fragment>
	vec4 skinFine=texture2D(skinDetail,(vMapUv*${num(MAP)}-vec2(${num(FACE.x)},${num(FACE.y)}))/vec2(${num(FACE.w)},${num(FACE.h)}))-128./255.;
	float skinTint=skinFine.b*skinAmount*${num(255*DETAIL.light*2.2)};
	diffuseColor.rgb*=1.+skinTint*(skinTint>0.?inversesqrt(max(diffuseColor.rgb,vec3(.01)))-1.:vec3(1.));`],
 ['#include <roughnessmap_fragment>',`#include <roughnessmap_fragment>
	roughnessFactor+=max(${num(GLOSS)},skinFine.a*skinGlow*${num(255*DETAIL.shine)});`],
 ['#include <normal_fragment_maps>',ShaderChunk.normal_fragment_maps.replace('mapN.xy *= normalScale;',`mapN.xy+=skinFine.xy*(mapN.z*skinAmount*${num(255*DETAIL.slope)});
	mapN.xy *= normalScale;`)]
];
// Only near the edge of the shadow. The lit side stays as it is.
const diffuse='reflectedLight.directDiffuse += irradiance * diffuseBRDF * ( 1.0 - F );';
const all='#include <lights_physical_pars_fragment>',soft=`vec3 skinFar=vec3(.09,.026,.013)*skinSoft;
	float skinNL=dot(geometryNormal,directLight.direction),skinEdge=saturate(1.0-abs(skinNL)/0.5);
	reflectedLight.directDiffuse+=(irradiance+skinFar*skinEdge*skinEdge*directLight.color)*diffuseBRDF*(1.0-F);`;
// The mouth may have changed this light already, see mouth-light.js.
const soften=text=>text.replace(all,()=>ShaderChunk.lights_physical_pars_fragment).replace(diffuse,()=>soft);
/** False when the drawing library has changed and the detail would not be seen. */
export const ready=parts[2][1].includes('skinFine')&&soften(all).includes('skinSoft');
// Nothing to see: 128 is the 0 of all four numbers.
const nothing=new DataTexture(new Uint8Array([128,128,128,128]),1,1);nothing.needsUpdate=true;
const known=new WeakSet();
/** The light of one person. `on(material)` once for each material of the skin. All amounts can change at any time. */
export function skinLight(){
 const uniforms={skinDetail:{value:nothing},skinAmount:{value:0},skinGlow:{value:0},skinSoft:{value:0}};
 return {
  on(material){
   if(!material||known.has(material))return false;known.add(material);
   const before=material.onBeforeCompile,key=material.customProgramCacheKey();
   material.onBeforeCompile=function(shader,renderer){
    before.call(this,shader,renderer);Object.assign(shader.uniforms,uniforms);
    let text=shader.fragmentShader;for(const [old,now] of parts)text=text.replace(old,()=>now);
    shader.fragmentShader='uniform sampler2D skinDetail;\nuniform float skinAmount,skinGlow,skinSoft;\n'+soften(text);
   };
   material.customProgramCacheKey=()=>key+'/skin';material.needsUpdate=true;return true;
  },
  /** `detail` is the picture from fineFace(), or nothing. */
  set(detail,amount,glow){uniforms.skinDetail.value=detail||nothing;uniforms.skinAmount.value=detail?amount:0;uniforms.skinGlow.value=detail?glow:0;uniforms.skinSoft.value=Math.min(2,glow)}
 };
}
