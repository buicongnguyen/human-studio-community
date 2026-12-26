/* Human Studio Community · © 2026 Bui Cong Nguyen · SolluxLabs.com
 * SPDX-License-Identifier: MPL-2.0 */
// The pictures of the hair, before they are shown. The page does this, or a worker beside it: so nothing else is used here.

// Roll off baked white streaks on the grayscale cards. Leave fine strands,
// dark roots, transparency and user-selected pigment alone.
const shoulder=Uint8ClampedArray.from({length:256},(_,i)=>{
 const d=Math.max(0,i-119);
 return i-.74*d*d/(d+85);
});
export function softenHair(data){
 for(let i=0;i<data.length;i+=4){
   if(!data[i+3])continue;
   for(let c=i;c<i+3;c++)data[c]=shoulder[data[c]];
 }
}

// Hidden pixels between the strands are black in the source images. Smaller mip
// levels mix them in, which darkens the edges of distant hair. Give them the
// average color of the hair around them. Their opacity stays 0.
export function spreadHair(data,w,h){
 const levels=[8,64,Math.max(w,h)].map(size=>{
   const across=Math.ceil(w/size),sums=new Float64Array(across*Math.ceil(h/size)*4);
   for(let y=0,i=0;y<h;y++)for(let x=0;x<w;x++,i+=4){
     const a=data[i+3];if(!a)continue;
     const k=4*(Math.floor(y/size)*across+Math.floor(x/size));
     sums[k]+=data[i]*a;sums[k+1]+=data[i+1]*a;sums[k+2]+=data[i+2]*a;sums[k+3]+=a;
   }
   return {size,across,sums};
 });
 for(let y=0,i=0;y<h;y++)for(let x=0;x<w;x++,i+=4){
   if(data[i+3])continue;
   for(const {size,across,sums} of levels){
     const k=4*(Math.floor(y/size)*across+Math.floor(x/size));
     if(!sums[k+3])continue;
     for(let c=0;c<3;c++)data[i+c]=sums[k+c]/sums[k+3];
     break;
   }
 }
}
