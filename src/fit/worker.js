/* Human Studio Community · Original code © 2026 Bui Cong Nguyen · SolluxLabs.com
 * SPDX-License-Identifier: MPL-2.0
 * This Source Code Form is subject to the terms of the Mozilla Public
 * License, v. 2.0. If a copy of the MPL was not distributed with this
 * file, You can obtain one at https://mozilla.org/MPL/2.0/. */
// A single detector instance per fit. No uploads.
import {FaceLandmarker,ImageSegmenter,FilesetResolver} from '@mediapipe/tasks-vision';
let models;
async function load(){
 const wasm=await FilesetResolver.forVisionTasks(new URL('.',self.location.href).href.slice(0,-1));
 const opts=async (path,hash)=>{
  const response=await fetch('https://storage.googleapis.com/mediapipe-models/'+path,{
   integrity:'sha256-'+hash,credentials:'omit',referrerPolicy:'no-referrer'});
  if(!response.ok)throw Error('Model unavailable');
  return {baseOptions:{modelAssetBuffer:new Uint8Array(await response.arrayBuffer())}};
 };
 const face=await FaceLandmarker.createFromOptions(wasm,{...await opts('face_landmarker/face_landmarker/float16/1/face_landmarker.task','ZBhOIpsmMQe8K4BMZiXbE0H/K7cxh0sLzC/mVE4Lyf8='),numFaces:2,outputFaceBlendshapes:true,outputFacialTransformationMatrixes:true});
 let hair;
 try{hair=await ImageSegmenter.createFromOptions(wasm,{...await opts('image_segmenter/selfie_multiclass_256x256/float32/1/selfie_multiclass_256x256.tflite','xnSLElOpkGfvcffibKcQls1Em676jxAZAOojAWUH4OA='),outputCategoryMask:true,outputConfidenceMasks:false})}catch{ /* Keep the face solver available without segmentation. */ }
 return {face,hair};
}
const oneFace='One clear face required',old='This browser cannot run face detection. Update it, or use a current Chrome, Edge, Firefox or Safari.';
self.onmessage=async({data:{image,segment,job}})=>{
 try{
  if(typeof OffscreenCanvas==='undefined')throw Error(old); // MediaPipe cannot start in this worker.
  const {face,hair}=await(models??=load());
  const result=face.detect(image);
  if(result.faceLandmarks.length!==1)throw Error(oneFace);
  const p=result.faceLandmarks[0].map(({x,y})=>({x:x*image.width,y:y*image.height}));
  const expression=Object.fromEntries(result.faceBlendshapes[0].categories.map(c=>[c.categoryName,c.score]));
  const matrix=result.facialTransformationMatrixes[0].data;
  const msg={p,expression,matrix,job};
  if(segment&&hair)try{
   const c=new OffscreenCanvas(384,480);
   c.getContext('2d').drawImage(image,0,0,384,480);
   const r=hair.segment(c);
   try{msg.mask=r.categoryMask.getAsUint8Array().slice()}finally{r.close()}
  }catch{ /* An unsupported segmentation backend must not discard the face. */ }
  postMessage(msg,msg.mask?[msg.mask.buffer]:[]);
 }catch(e){postMessage({job,view:e.message===oneFace,error:[oneFace,old].includes(e.message)?e.message:'Cannot run face detection. Check your connection and try again.'})}finally{image.close()}
};
