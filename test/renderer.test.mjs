/* Human Studio Community · © 2026 Bui Cong Nguyen · SolluxLabs.com
 * SPDX-License-Identifier: MPL-2.0 */
import test from 'node:test';
import assert from 'node:assert/strict';
import {MeshStandardMaterial,MeshBasicMaterial,MeshPhysicalMaterial,ShaderLib,ShaderChunk} from 'three';
import {supportsRenderer} from '../src/renderer.js';
import {studioMaterial} from '../src/studio-light.js';

test('renderer startup checks both weak reference APIs on older browsers',()=>{
 assert.equal(supportsRenderer({WeakRef}),false);
 assert.equal(supportsRenderer({FinalizationRegistry}),false);
 assert.equal(supportsRenderer({WeakRef,FinalizationRegistry}),true);
});

test('studio fill is diffuse for nonmetallic characters, without changing export material values',()=>{
 const material=new MeshStandardMaterial({roughness:.52});
 const key=material.customProgramCacheKey();
 const before=material.toJSON();
 studioMaterial(material);
 assert.notEqual(material.customProgramCacheKey(),key);
 assert.deepEqual(material.toJSON(),before);
 const shader={fragmentShader:ShaderLib.standard.fragmentShader};
 material.onBeforeCompile(shader);
 const source=shader.fragmentShader;
 const start=source.indexOf('#include <lights_fragment_begin>');
 const fill=source.indexOf('radiance = vec3( 0.0 );');
 const maps=source.indexOf('#include <lights_fragment_maps>');
 const end=source.indexOf('#include <lights_fragment_end>');
 assert.match(ShaderChunk.lights_fragment_begin,/vec3 radiance = getIndirectLightRadiance/);
 assert.ok(start>=0&&start<fill&&fill<maps&&maps<end);
 assert.ok(source.indexOf('reflectedLight.directDiffuse /= 0.96;')>end);
 for(const other of [new MeshStandardMaterial({metalness:1}),new MeshPhysicalMaterial(),new MeshBasicMaterial()]){
  const compile=other.onBeforeCompile;
  assert.equal(studioMaterial(other).onBeforeCompile,compile);
 }
});
