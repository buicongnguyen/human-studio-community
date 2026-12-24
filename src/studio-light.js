/* Human Studio Community · © 2026 Bui Cong Nguyen · SolluxLabs.com
 * SPDX-License-Identifier: MPL-2.0 */
import {BufferAttribute,MathUtils} from 'three';

// Our portrait calibration treats the hemisphere as a diffuse softbox.
// r188 also puts its reflection into radiance, washing out dark albedo.
// Remove only that term *before* environment maps and keep direct highlights.
// Restore the 4% diffuse loss for these nonmetallic materials (F0 = .04).
function diffuseFill(shader){
 shader.fragmentShader=shader.fragmentShader.replace('#include <lights_fragment_maps>',`
  #if defined( RE_IndirectSpecular ) && NUM_HEMI_LIGHTS > 0
   radiance = vec3( 0.0 );
  #endif
  #include <lights_fragment_maps>`).replace('#include <lights_fragment_end>',`
  #include <lights_fragment_end>
  #if NUM_HEMI_LIGHTS > 0
   reflectedLight.directDiffuse /= 0.96;
   reflectedLight.indirectDiffuse /= 0.96;
  #endif`);
}

export function studioMaterial(material){
 if(material.isMeshStandardMaterial&&!material.metalness&&!material.isMeshPhysicalMaterial){
  material.onBeforeCompile=diffuseFill;
 }
 return material;
}

// Hair cards already contain streaks of reflected light. Keep a soft
// directional sheen without adding a hard white rim to each separate card.
function hairFill(shader){
 diffuseFill(shader);
 shader.fragmentShader=shader.fragmentShader.replace('#include <lights_fragment_end>',`
  #include <lights_fragment_end>
  reflectedLight.directSpecular *= 0.22;
  reflectedLight.indirectSpecular *= 0.22;
  reflectedLight.directDiffuse *= 0.84;
  reflectedLight.indirectDiffuse *= 1.08;`);
}
export function hairMaterial(material){
 material.metalness=0;
 material.roughness=.88;
 material.alphaToCoverage=false;
 material.onBeforeCompile=hairFill;
 return material;
}
/** Little light reaches the back of a mouth. Without this the back teeth are as bright as the front ones, and seem to
 *  stand before the corners of the lips when the jaw opens. */
export function shadeTeeth(mesh){
 if(mesh.name!=='mesh_teeth'||mesh.geometry.attributes.color)return;
 const p=mesh.geometry.attributes.position,c=new Float32Array(3*p.count);let front=-Infinity,wide=0;
 for(let i=0;i<p.count;i++){front=Math.max(front,p.getZ(i));wide=Math.max(wide,Math.abs(p.getX(i)))}
 for(let i=0;i<p.count;i++){const back=(front-p.getZ(i))/wide,v=.9-.72*MathUtils.smoothstep(back,.12,.75);c[3*i]=v;c[3*i+1]=v*(.97-.05*back);c[3*i+2]=v*(.95-.08*back)}
 mesh.geometry.setAttribute('color',new BufferAttribute(c,3));mesh.material.vertexColors=true;mesh.material.needsUpdate=true;
}
