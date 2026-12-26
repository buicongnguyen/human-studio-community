/* Human Studio Community · © 2026 Bui Cong Nguyen · SolluxLabs.com
 * SPDX-License-Identifier: MPL-2.0 */
// How fine hair looks: many hairs drawn on each ribbon, and a shine that runs across them and moves with the view. In a saved
// file the same material is a plain one of glTF, so other programs show the hair without this shine.
import * as T from 'three';
import {hairMaterial} from './studio-light.js';
import {dice} from './hair-flow.js';
// Several hairs side by side, changing slowly from root to tip.
const W=256,H=256;let drawn;
const view=new T.Vector4();
function draw(){
 const random=dice(5),light=new Float32Array(W*H).fill(.7);
 for(let f=0;f<620;f++){
  const x0=random()*W,y0=random()*H,long=H*(.25+.6*random()),v=.5+.5*random(),thick=.6+1.1*random(),a=random()*6.3,sway=.6+1.6*random();
  for(let i=0;i<long;i++){
   const u=i/long,y=Math.floor(y0+i)%H,x=x0+sway*Math.sin(a+i/H*2*Math.PI),k0=Math.min(1,6*u,6*(1-u));
   for(let j=Math.floor(x-thick);j<=x+thick+1;j++){const k=k0*Math.max(0,1-Math.abs(j-x)/(thick+.5)),o=y*W+(j%W+W)%W;light[o]+=(v-light[o])*k}
  }
 }
 const data=new Uint8Array(4*W*H);let sum=0;
 for(let i=0;i<W*H;i++){const s=Math.min(1,.2+.82*light[i]);sum+=((s+.055)/1.055)**2.4;data[4*i]=data[4*i+1]=data[4*i+2]=Math.round(255*s);data[4*i+3]=255}
 return {data,light:sum/W/H};
}
/** The picture of the hairs, and its mean light. The bytes are drawn once; each character owns its texture. */
export function fibres(){
 drawn??=draw();const map=new T.DataTexture(drawn.data,W,H);
 map.colorSpace=T.SRGBColorSpace;map.wrapS=map.wrapT=T.RepeatWrapping;map.generateMipmaps=true;map.minFilter=T.LinearMipmapLinearFilter;map.magFilter=T.LinearFilter;map.anisotropy=8;map.needsUpdate=true;
 return {map,light:drawn.light};
}
/** The shine after Kajiya and Kay. The alpha of the vertex colour says how open a place is to the light, whatever its colour. */
export function strandMaterial(map){
 const material=hairMaterial(new T.MeshStandardMaterial({map,vertexColors:true,side:T.DoubleSide})),before=material.onBeforeCompile,high={value:0};
 // Seen from far, a single hair is much thinner than a point of the screen and only makes the edge flicker. There it goes under the others.
 material.onBeforeRender=renderer=>{high.value=renderer.getCurrentViewport(view).w};
 material.customProgramCacheKey=()=>'fine-hair';
 material.onBeforeCompile=function(shader,renderer){
  before.call(this,shader,renderer);shader.uniforms.strandView=high;
  shader.vertexShader=shader.vertexShader.replace('#include <common>','#include <common>\n#ifndef USE_TANGENT\nattribute vec4 tangent;\n#endif\nvarying vec3 vStrand;\nuniform float strandView;')
   .replace('#include <begin_vertex>',`#include <begin_vertex>
  if(tangent.w<0.0&&strandView>0.0){
   vec4 strandAt=projectionMatrix*modelViewMatrix*vec4(position,1.0);
   float point=2.0*strandAt.w/(projectionMatrix[1][1]*strandView*length(modelViewMatrix[1].xyz));
   transformed-=normal*.006*smoothstep(.0008,.002,point);
  }`)
   .replace('#include <skinnormal_vertex>',`#include <skinnormal_vertex>
  vec3 strandWay=tangent.xyz;
  #ifdef USE_SKINNING
   strandWay=(skinMatrix*vec4(strandWay,0.0)).xyz;
  #endif
  vStrand=(modelViewMatrix*vec4(strandWay,0.0)).xyz;`);
  // A ribbon is lit like the head of hair that it is part of, seen from either side.
  shader.fragmentShader=shader.fragmentShader.replace('#include <common>','#include <common>\nvarying vec3 vStrand;').replace('#include <normal_fragment_begin>','#include <normal_fragment_begin>\n normal*=faceDirection;').replace('#include <opaque_fragment>',`
  #if NUM_DIR_LIGHTS > 0
  {
   vec3 way=normalize(vStrand),seen=normalize(vViewPosition),shine=vec3(0.0),middle;float t1,t2,lit,own=sampledDiffuseColor.g-.5; // Each hair shines at a place of its own.
   vec3 tint=diffuseColor.rgb/max(.35,sampledDiffuseColor.g*1.6);
   #pragma unroll_loop_start
   for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
    middle=normalize(directionalLights[ i ].direction+seen);
    lit=smoothstep(-.25,.75,dot(normal,directionalLights[ i ].direction));
    t1=dot(normalize(way+normal*(.10+.35*own)),middle);t2=dot(normalize(way-normal*(.16+.5*own)),middle);
    shine+=directionalLights[ i ].color*lit*((vec3(.013)+.09*tint)*pow(max(0.0,1.0-t1*t1),36.0)+.33*tint*pow(max(0.0,1.0-t2*t2),8.0));
   }
   #pragma unroll_loop_end
   outgoingLight+=shine*vColor.a*vColor.a*(.55+.9*sampledDiffuseColor.g);
  }
  #endif
  #include <opaque_fragment>`);
 };
 return material;
}
