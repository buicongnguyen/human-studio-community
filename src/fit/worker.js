/* Human Studio Community · Original code © 2026 Bui Cong Nguyen · SolluxLabs.com
 * SPDX-License-Identifier: MPL-2.0
 * This Source Code Form is subject to the terms of the Mozilla Public
 * License, v. 2.0. If a copy of the MPL was not distributed with this
 * file, You can obtain one at https://mozilla.org/MPL/2.0/. */
// A detector for one picture after the other. No uploads.
import {FaceLandmarker,ImageSegmenter,FilesetResolver} from '@mediapipe/tasks-vision';
let wasm,faces,hair;
const files=()=>wasm??=FilesetResolver.forVisionTasks(new URL('.',self.location.href).href.slice(0,-1));
const opts=async (path,hash)=>{
 const response=await fetch('https://storage.googleapis.com/mediapipe-models/'+path,{
  integrity:'sha256-'+hash,credentials:'omit',referrerPolicy:'no-referrer'});
 if(!response.ok)throw Error('Model unavailable');
 return {baseOptions:{modelAssetBuffer:new Uint8Array(await response.arrayBuffer())}};
};
const loadFaces=async()=>FaceLandmarker.createFromOptions(await files(),{...await opts('face_landmarker/face_landmarker/float16/1/face_landmarker.task','ZBhOIpsmMQe8K4BMZiXbE0H/K7cxh0sLzC/mVE4Lyf8='),numFaces:2,outputFaceBlendshapes:true,outputFacialTransformationMatrixes:true});
// The model for hair is four times as large. Only the front photo needs it.
const loadHair=async()=>{
 try{return await ImageSegmenter.createFromOptions(await files(),{...await opts('image_segmenter/selfie_multiclass_256x256/float32/1/selfie_multiclass_256x256.tflite','xnSLElOpkGfvcffibKcQls1Em676jxAZAOojAWUH4OA='),outputCategoryMask:true,outputConfidenceMasks:false})}catch{hair=null /* Keep the face solver available without segmentation. */}
};
const oneFace='One clear face required',old='This browser cannot run face detection. Update it, or use a current Chrome, Edge, Firefox or Safari.';
self.onmessage=async({data:{image,segment,every,job}})=>{
 try{
  if(typeof OffscreenCanvas==='undefined')throw Error(old); // MediaPipe cannot start in this worker.
  const face=await(faces??=loadFaces());
  const result=face.detect(image);
  const seen=result.faceLandmarks.map((marks,i)=>({p:marks.map(({x,y})=>({x:x*image.width,y:y*image.height})),
   expression:Object.fromEntries(result.faceBlendshapes[i].categories.map(c=>[c.categoryName,c.score])),matrix:result.facialTransformationMatrixes[i].data}));
  // looks.js takes any number of faces, also turned ones, and judges by itself.
  if(every)return postMessage({job,faces:seen});
  if(seen.length!==1)throw Error(oneFace);
  const msg={...seen[0],job},hairs=segment&&await(hair??=loadHair());
  if(hairs)try{
   const c=new OffscreenCanvas(384,480);
   c.getContext('2d').drawImage(image,0,0,384,480);
   const r=hairs.segment(c);
   try{msg.mask=r.categoryMask.getAsUint8Array().slice()}finally{r.close()}
  }catch{ /* An unsupported segmentation backend must not discard the face. */ }
  postMessage(msg,msg.mask?[msg.mask.buffer]:[]);
 }catch(e){if(e.message!==oneFace)faces=wasm=null;postMessage({job,view:e.message===oneFace,error:[oneFace,old].includes(e.message)?e.message:'Cannot run face detection. Check your connection and try again.'})}finally{image.close()}
};
