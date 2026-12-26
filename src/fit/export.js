/* Human Studio Community · Original code © 2026 Bui Cong Nguyen · SolluxLabs.com
 * SPDX-License-Identifier: MPL-2.0
 * This Source Code Form is subject to the terms of the Mozilla Public
 * License, v. 2.0. If a copy of the MPL was not distributed with this
 * file, You can obtain one at https://mozilla.org/MPL/2.0/. */
import {GLTFExporter} from 'three/addons/exporters/GLTFExporter.js';
import {vrmBlob,tPose} from '../vrm.js';
import {bakeSkinTint} from '../finish.js';
import {make,after,verify} from './engine.js';
import {CREDIT} from './saved.js';
export async function packed(row,vrm=false,strength=1,level=vrm){
 const a=await make(row.hair.pulled);
 try{
  after(a,row,strength,true);
  if(!verify(a).valid)throw Error('Invalid surface. Reset the shape and try again.');
  bakeSkinTint(a.model);
  a.model.removeFromParent();
  a.model.updateMatrixWorld(true);
  a.model.userData={studio:'Human Studio Community · Face Fit',terms:'See Human Studio Community EXPORT_LICENSE.md · personal evaluation',...row.usual&&{face:CREDIT}};
  if(level)tPose(a.model);
  const bytes=await new GLTFExporter().parseAsync(a.model,{binary:true,trs:true});
  return vrm?vrmBlob(bytes,'Human Studio A06 · Portrait'):new Blob([bytes],{type:'model/gltf-binary'});
 }finally{a.reset();a.dispose()}
}
