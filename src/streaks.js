/* Human Studio Community · © 2026 Bui Cong Nguyen · SolluxLabs.com
 * SPDX-License-Identifier: MPL-2.0 */
// Highlights and coloured tips, painted into the picture of the hair, so that files keep them too.
import * as T from 'three';
export const streaks={streaks:'Highlights',tips:'Colored tips'};
const N=256,ramp=T.MathUtils.smoothstep;
// Smooth random numbers around a circle.
const rough=i=>{const v=Math.sin(i*91.7+11.3)*24634.6345;return v-Math.floor(v)};
const wave=(x,n)=>{x=(x-Math.floor(x))*n;const i=Math.floor(x),f=x-i;return T.MathUtils.lerp(rough(i+n),rough((i+1)%n+n),f*f*(3-2*f))};
export const strand=a=>ramp(.4*wave(a,61)+.6*wave(a,227),.5,.68);

/** Works out once how strong the second colour is at each pixel. Then `paint(kind, color, tint)` is quick. */
export function hairPainter(mesh){
 const {material}=mesh,plain=material.map,image=plain?.image;
 if(!image?.data)return null;
 const {width:w,height:h,data}=image,{position:p,uv}=mesh.geometry.attributes,ix=mesh.geometry.index.array;
 const box=new T.Box3().setFromBufferAttribute(p),mid=box.getCenter(new T.Vector3()),falls=/long/.test(mesh.name);
 // Long hair falls down from the crown. Other hair is combed to the back.
 const angle=i=>(falls?Math.atan2(p.getX(i),p.getZ(i)-mid.z):Math.atan2(p.getX(i),p.getY(i)-(box.max.y*.35+box.min.y*.65)))/(2*Math.PI);
 const share={};
 const field=kind=>share[kind]??=(()=>{
  const out=new Uint8Array(w*h);
  for(let t=0;t<ix.length;t+=3){
   const v=[ix[t],ix[t+1],ix[t+2]],[a,b,c]=v,ax=uv.getX(a)*w,ay=uv.getY(a)*h,bx=uv.getX(b)*w,by=uv.getY(b)*h,cx=uv.getX(c)*w,cy=uv.getY(c)*h,area=(bx-ax)*(cy-ay)-(cx-ax)*(by-ay);
   if(Math.abs(area)<1e-6)continue;
   const s=v.map(angle);for(let k=1;k<3;k++)s[k]+=Math.round(s[0]-s[k]); // Across the seam behind the head.
   const y=v.map(i=>(p.getY(i)-box.min.y)/(box.max.y-box.min.y));
   for(let j=Math.max(0,Math.floor(Math.min(ay,by,cy))-1);j<=Math.min(h-1,Math.max(ay,by,cy)+1);j++)for(let i=Math.max(0,Math.floor(Math.min(ax,bx,cx))-1);i<=Math.min(w-1,Math.max(ax,bx,cx)+1);i++){
    const w1=((i+.5-ax)*(cy-ay)-(cx-ax)*(j+.5-ay))/area,w2=((bx-ax)*(j+.5-ay)-(i+.5-ax)*(by-ay))/area,w0=1-w1-w2;
    if(w0<-.08||w1<-.08||w2<-.08)continue;
    const at=w0*s[0]+w1*s[1]+w2*s[2],high=w0*y[0]+w1*y[1]+w2*y[2];
    out[j*w+i]=255*(kind==='tips'?1-ramp(high+.12*(wave(at,97)-.5),.16,.5):.88*strand(at)*(1-.35*ramp(high,.9,1)));
   }
  }
  return out;
 })();
 // How light the picture is where hair is drawn. A dark one swallows a light colour.
 let sum=0,n=0;for(let i=0;i<uv.count;i+=3){const j=4*(Math.min(h-1,Math.floor((uv.getY(i)%1+1)%1*h))*w+Math.min(w-1,Math.floor((uv.getX(i)%1+1)%1*w)));if(data[j+3]>127){sum+=.3*data[j]+.6*data[j+1]+.1*data[j+2];n++}}
 const mean=n?sum/n/255:1;
 let own,last;
 return {
  /** `tint` is the colour of the hair. Gives the colour the material needs now. */
  paint(kind,color,tint){
   const lift=mean<.45&&.3*tint.r+.6*tint.g+.1*tint.b>.2;
   if(!kind&&!lift){last=null;if(own){material.map=plain;own.dispose();own=null;material.needsUpdate=true}return tint}
   const second=new T.Color(color),c=new T.Color(),peak=Math.max(tint.r,tint.g,tint.b,second.r,second.g,second.b);
   const key=[kind,lift,color,tint.r,tint.g,tint.b].join();
   if(key===last)return c.setRGB(peak,peak,peak);
   last=key;const weight=kind?field(kind):new Uint8Array(w*h);if(!kind)second.copy(tint);
   // Both colours in one picture. The material carries the brightness, so that dark hair keeps fine steps.
   const table=[...'rgb'].map(k=>[tint,second].map((q,n)=>Uint8ClampedArray.from({length:256},(_,v)=>{c.setRGB(n?(v/255)**.62:lift?Math.min(1,.76*(v/255/mean)**.65):v/255,0,0,T.SRGBColorSpace);c.r*=q[k]/peak;return Math.round(255*c.convertLinearToSRGB().r)})));
   const out=new Uint8ClampedArray(data.length);
   for(let i=0,j=0;i<out.length;i+=4,j++){const f=weight[j]/255;for(let k=0;k<3;k++){const v=data[i+k],a=table[k][0][v];out[i+k]=a+(table[k][1][v]-a)*f}out[i+3]=data[i+3]}
   own?.dispose();own=plain.clone();own.isDataTexture=true;own.source=new T.TextureSource({data:out,width:w,height:h});own.needsUpdate=true;
   material.map=own;material.needsUpdate=true;
   return c.setRGB(peak,peak,peak);
  }
 };
}
