/* Human Studio Community · © 2026 Bui Cong Nguyen · SolluxLabs.com
 * SPDX-License-Identifier: MPL-2.0 */
// Calm skin with fine detail, made from the skin picture of a character. Plain arithmetic without a page, for a worker and for
// tests. All places are given in points of the skin picture, see skin-layout.js.
import {MAP,MID,FACE} from './skin-layout.js';
const clamp=(v,a=0,b=1)=>v<a?a:v>b?b:v,ramp=t=>{t=clamp(t);return t*t*(3-2*t)},mix=(a,b,t)=>a+(b-a)*t;
const oval=(x,y,cx,cy,rx,ry,soft)=>clamp((1+soft-Math.hypot((x-cx)/rx,(y-cy)/ry))/soft);
const hill=(x,y,cx,cy,rx,ry)=>Math.exp(-(((x-cx)/rx)**2+((y-cy)/ry)**2));
// The scalp is round. In the corners that it leaves free lie the palm and the end of the forearm, which are no part of the head.
const rim=[[1296,1380],[1336,1482],[1359,1536],[1399,1588],[1463,1647],[1530,1683],[1598,1710],[1660,1752]];
const corner=(x,y)=>{y=MID+Math.abs(y-MID);if(y<1380||x>=1660)return false;let k=1;while(x>rim[k][0])k++;const [[a,p],[b,q]]=[rim[k-1],rim[k]];return y>p+(q-p)*(x-a)/(b-a)};
const inHead=(x,y)=>x>1296&&y>360&&y<1752&&!corner(x,y);
// How far down the forehead, the temples and the neck the shaved hair is painted: [distance from the middle, x].
const hairline=[[0,1575],[130,1592],[200,1625],[262,1700],[330,1775],[430,1815],[700,1840]];
// The inside of the mouth is drawn in two places. At the second one the tips of two fingers are close to it.
const mouthPart=(x,y)=>x<326&&y>730&&y<938||y>1750&&x>(y<1815?1574:1550);
/** 0 where the hair is painted, 1 on the skin around it. */
function hairless(x,y){
 const d=Math.abs(y-MID);let k=1;while(k<hairline.length-1&&d>hairline[k][0])k++;
 const [[a,p],[b,q]]=[hairline[k-1],hairline[k]];return ramp((x-mix(p,q,clamp((d-a)/(b-a))))/50);
}
/** 1 on open skin; 0 on eyes, lips, nostrils, hair and inside the mouth, which stay as they are painted. */
export function openSkin(x,y){
 if(mouthPart(x,y))return 0;
 if(!inHead(x,y))return 1;
 const d=Math.abs(y-MID),skin=hairless(x,y);
 if(!skin||x<1640||d>360)return skin;
 return skin*(1-Math.max(oval(x,d,1714,76,20,35,.2),oval(x,d,1864,0,31,45,.3),oval(x,d,1798,16.5,9,8,.35),.85*oval(x,d,1735,288,44,46,.35)));
}
export const lipPart=(x,y)=>inHead(x,y)?oval(x,y,1862,1061,21,35,.35):0;
/** Where the face has its own fine detail. It fades out before the neck, the hair and the ears. */
export const faceDetail=(x,y)=>inHead(x,y)?openSkin(x,y)*ramp((1975-x)/45)*ramp((300-Math.abs(y-MID))/60):0;
const beard=(x,y)=>inHead(x,y)?ramp((x-1815)/40)*ramp((235-Math.abs(y-MID))/60)*ramp((1975-x)/40):0;
// The shins reach down between the hands and the feet in the picture.
const shin=(x,y)=>y<1768&&(x>258&&x<445||x>1105&&x<1310);
const isHand=(x,y)=>y>1640&&x>730&&x<1570&&!shin(x,y),isFoot=(x,y)=>y>1690&&x<=730&&!shin(x,y);
// The nose from the brows to its tip. Its painted light and dark gives it its height, so it keeps most of it.
const nosePart=(x,y)=>Math.min(1,1.6*hill(x,Math.abs(y-MID),1752,0,56,70));

/** The settings of 0 to 100 as working strengths. 60, 60 and 50 are the usual look, and men keep more of their own skin. */
export function strengths({smooth,tone,glow},male){
 const s=smooth/60,t=tone/60;
 return {keep:v=>1-Math.min(.96,(1-v)*s),pull:v=>Math.min(.96,v*t),mid:male?.42:.24,fine:male?.75:.5,relief:Math.min(1,(smooth+tone+glow)/60)};
}
// Three quick passes with a box are close to a soft lens. A point has `c` numbers.
export function soften(a,w,h,c,r){
 const n=2*r+1,line=new Float32Array(w*c),sum=new Float64Array(w*c);
 for(let pass=0;pass<3;pass++){
  for(let y=0;y<h;y++){
   const from=y*w*c;
   for(let k=0;k<c;k++){
    let s=0;for(let i=-r;i<=r;i++)s+=a[from+clamp(i,0,w-1)*c+k];
    for(let i=0;i<w;i++){line[i*c+k]=s/n;s+=a[from+Math.min(w-1,i+r+1)*c+k]-a[from+Math.max(0,i-r)*c+k]}
   }
   a.set(line,from);
  }
  // Down the picture whole rows are added at once, which is several times faster than one column after the other. The rows
  // that are still needed are kept, because their places have their new numbers already.
  const kept=Array.from({length:n},()=>new Float32Array(w*c)),row=y=>a.subarray(y*w*c,(y+1)*w*c);sum.fill(0);
  for(let i=-r;i<=r;i++){const from=row(clamp(i,0,h-1)),k=kept[i+r];k.set(from);for(let x=0;x<sum.length;x++)sum[x]+=k[x]}
  for(let y=0,first=0;y<h;y++){
   const out=row(y),old=kept[first];if(y+r+1<h)line.set(row(y+r+1));else line.set(kept[(first+n-1)%n]);
   for(let x=0;x<sum.length;x++){out[x]=sum[x]/n;sum[x]+=line[x]-old[x]}
   old.set(line);first=(first+1)%n;
  }
 }
 return a;
}
/** Goes over every point of the picture that a face covers, then over a small border for the smaller copies of the picture. */
export function everyPoint({index,uv},w,h,border,paint){
 const done=new Uint8Array(w*h);
 for(const b of border?[0,border]:[0])for(let t=0;t<index.length;t+=3){
  const i=index[t],j=index[t+1],k=index[t+2],ax=uv[2*i]*w-.5,ay=uv[2*i+1]*h-.5,bx=uv[2*j]*w-.5,by=uv[2*j+1]*h-.5,cx=uv[2*k]*w-.5,cy=uv[2*k+1]*h-.5,area=(bx-ax)*(cy-ay)-(cx-ax)*(by-ay);
  if(Math.abs(area)<1e-6)continue;
  const e=b?b/Math.abs(area):0,ga=e*Math.hypot(cx-bx,cy-by)+1e-6,gb=e*Math.hypot(ax-cx,ay-cy)+1e-6,gc=e*Math.hypot(bx-ax,by-ay)+1e-6;
  const x0=Math.max(0,Math.ceil(Math.min(ax,bx,cx)-b)),x1=Math.min(w-1,Math.floor(Math.max(ax,bx,cx)+b)),y0=Math.max(0,Math.ceil(Math.min(ay,by,cy)-b)),y1=Math.min(h-1,Math.floor(Math.max(ay,by,cy)+b));
  for(let y=y0;y<=y1;y++)for(let x=x0;x<=x1;x++){
   const at=y*w+x;if(done[at])continue;
   let u=((bx-x)*(cy-y)-(cx-x)*(by-y))/area,v=((cx-x)*(ay-y)-(ax-x)*(cy-y))/area,q=1-u-v;
   if(u<-ga||v<-gb||q<-gc)continue;
   done[at]=1;
   if(b){u=Math.max(0,u);v=Math.max(0,v);q=Math.max(0,q);const s=u+v+q;u/=s;v/=s;q/=s}
   paint(at,x,y,i,j,k,u,v,q);
  }
 }
}
// Soft clouds of light and dark, the same on every computer.
function cloud(seed){
 const N=256,a=new Float32Array(N*N);let s=seed;for(let i=0;i<a.length;i++){s=s+0x6d2b79f5|0;let t=Math.imul(s^s>>>15,1|s);t^=t+Math.imul(t^t>>>7,61|t);a[i]=2*(((t^t>>>14)>>>0)/4294967296)-1}
 return (x,y)=>{const i=Math.floor(x),j=Math.floor(y),u=x-i,v=y-j,p=u*u*(3-2*u),q=v*v*(3-2*v),i0=i&255,i1=i+1&255,j0=(j&255)*N,j1=(j+1&255)*N;return 1.7*mix(mix(a[j0+i0],a[j0+i1],p),mix(a[j1+i0],a[j1+i1],p),q)};
}
// Pores and the fine net of lines between them, as cells of about a millimetre. Each place on the skin has the same ones in
// every picture. The answer: how far the next cell is, how far the one after it, and how large the next one is.
function cells(x0,y0,w,h,step,seed){
 const cols=Math.ceil(w/step)+3,rows=Math.ceil(h/step)+3,at=new Float32Array(3*cols*rows);let s=seed;
 const next=()=>{s=Math.imul(s^s>>>15,1|s);s^=s+Math.imul(s^s>>>7,61|s);return ((s^s>>>14)>>>0)/4294967296};
 for(let i=0;i<cols*rows;i++){s=seed+Math.imul(i,0x6d2b79f5);at[3*i]=x0+(i%cols-1+.5+.92*(next()-.5))*step;s=seed+7+Math.imul(i,0x6d2b79f5);at[3*i+1]=y0+(Math.floor(i/cols)-1+.5+.92*(next()-.5))*step;s=seed+13+Math.imul(i,0x6d2b79f5);at[3*i+2]=.45+.8*next()}
 const best=new Float32Array(3);
 return (x,y)=>{
  const a=Math.floor((x-x0)/step)+1,b=Math.floor((y-y0)/step)+1;let one=1e9,two=1e9,big=1;
  for(let j=Math.max(0,b-1);j<=b+1&&j<rows;j++)for(let i=Math.max(0,a-1);i<=a+1&&i<cols;i++){const k=3*(j*cols+i),d=(at[k]-x)**2+(at[k+1]-y)**2;if(d<one){two=one;one=d;big=at[k+2]}else if(d<two)two=d}
  best[0]=Math.sqrt(one);best[1]=Math.sqrt(two);best[2]=big;return best;
 };
}

/** Even out the skin in place. The color of every place on the body is followed along the body itself, not along the picture,
 *  so both sides of a cut in the picture come to the same color. `base` is the color of the cheek. */
export function calm(data,w,h,layout,settings,{male=false,stubble=false,base}){
 const s=strengths(settings,male),to=MAP/w,{index,owner,uv}=layout,n=owner.length;
 // Around each point: the color without pores and spots, from open skin well inside its piece of the picture. Half the points
 // are enough for that, and a phone does not have the memory for more.
 const cut=Math.max(1,w>>10),W=w/cut,H=h/cut,wide=MAP/W,mid=new Float32Array(4*W*H),inside=new Float32Array(W*H);
 everyPoint(layout,W,H,0,at=>{inside[at]=1});soften(inside,W,H,1,1);
 for(let y=0,i=0;y<H;y++)for(let x=0;x<W;x++,i++){
  const t=inside[i]&&ramp((inside[i]-.62)/.36)*openSkin((x+.5)*wide,(y+.5)*wide);if(!t)continue;
  for(let c=0;c<3;c++){let v=0;for(let b=0;b<cut;b++)for(let a=0;a<cut;a++)v+=data[4*((y*cut+b)*w+x*cut+a)+c];mid[4*i+c]=t*v/(cut*cut)}
  mid[4*i+3]=t;
 }
 soften(mid,W,H,4,Math.max(1,Math.round(5/wide)));
 // Points of the body, joined over the cuts of the picture.
 const count=owner.reduce((a,b)=>Math.max(a,b),0)+1,color=new Float32Array(4*count),around=Array.from({length:count},()=>new Set()),first=new Int32Array(count).fill(-1),seams=new Float32Array(count),even=new Float32Array(count),size=new Float32Array(count);
 for(let i=0;i<n;i++){
  const o=owner[i],x=Math.min(W-1,Math.floor(uv[2*i]*W)),y=Math.min(H-1,Math.floor(uv[2*i+1]*H)),k=4*(y*W+x),X=uv[2*i]*MAP,Y=uv[2*i+1]*MAP;
  if(mouthPart(X,Y))continue;
  if(mid[k+3]>.02){for(let c=0;c<3;c++)color[4*o+c]+=mid[k+c]/mid[k+3];color[4*o+3]++}
  if(first[o]<0)first[o]=i;else if(Math.hypot(uv[2*i]-uv[2*first[o]],uv[2*i+1]-uv[2*first[o]+1])>.004)seams[o]=1;
  // Palms and soles have their own color. The face keeps more of its light and dark than the body.
  even[o]+=isHand(X,Y)||isFoot(X,Y)?.12:inHead(X,Y)?.42-.24*nosePart(X,Y):.7;size[o]++;
 }
 for(let o=0;o<count;o++){const m=color[4*o+3];if(m)for(let c=0;c<4;c++)color[4*o+c]/=m;if(size[o])even[o]/=size[o]}
 for(let t=0;t<index.length;t+=3){const f=[0,1,2].map(k=>owner[index[t+k]]);if(mouthPart(uv[2*index[t]]*MAP,uv[2*index[t]+1]*MAP))continue;for(let k=0;k<3;k++)around[f[k]].add(f[(k+1)%3]).add(f[(k+2)%3])}
 const near=around.map(a=>Array.from(a));
 // The mean over a few centimetres of skin. Hair, eyes and lips take no part and are filled from their edge.
 for(let pass=0;pass<26;pass++)for(let k=0;k<count;k++){
  const o=pass%2?count-1-k:k,list=near[o];if(!list.length)continue;
  let t=color[4*o+3],r=color[4*o]*t,g=color[4*o+1]*t,b=color[4*o+2]*t;
  for(const m of list){const q=color[4*m+3];r+=q*color[4*m];g+=q*color[4*m+1];b+=q*color[4*m+2];t+=q}
  if(t>1e-4){color[4*o]=r/t;color[4*o+1]=g/t;color[4*o+2]=b/t;color[4*o+3]=t/(list.length+1)}
 }
 for(let pass=0;pass<12;pass++)for(let o=0;o<count;o++){const l=near[o];if(!l.length)continue;let e=even[o];for(const m of l)e+=even[m];even[o]=e/(l.length+1);if(seams[o]!==1&&pass<3){let a=0;for(const m of l)a=Math.max(a,seams[m]);seams[o]=Math.max(seams[o],a*.6)}}
 const luma=(r,g,b)=>.3*r+.6*g+.1*b,own=luma(...base),goal=new Float32Array(3*count);
 for(let o=0;o<count;o++){
  const c=[color[4*o],color[4*o+1],color[4*o+2]],l=luma(...c),chroma=s.pull(Math.min(.85,even[o]*1.25)),light=s.pull(even[o]*.75);
  // Same light and dark, and the hue of the cheek at that brightness, by the wanted share.
  const L=l+(own-l)*light;for(let k=0;k<3;k++)goal[3*o+k]=L+mix(c[k]-l,(base[k]-own)*L/own,chroma);
 }
 const out=new Float32Array(3),soft=new Float32Array(4),n2=cloud(5),n3=cloud(9);
 everyPoint(layout,w,h,3,(at,x,y,i,j,k,u,v,q)=>{
  const X=(x+.5)*to,Y=(y+.5)*to,head=inHead(X,Y),open=openSkin(X,Y),p=4*at;
  // Below the hair the picture is red. At a parting or a high hairline that looked like a rash.
  if(open<1&&head){const t=s.pull(.6)*(1-hairless(X,Y)),l=luma(data[p],data[p+1],data[p+2])/own;if(t)for(let e=0;e<3;e++)data[p+e]=mix(data[p+e],base[e]*l,t)}
  // The picture with shaved hair has light nostrils, which shine white on a light tone.
  const nose=stubble&&head?s.pull(1)*oval(X,Math.abs(Y-MID),1798,16.5,9,7,.9):0;
  if(nose){const l=luma(data[p],data[p+1],data[p+2])/own,dark=Math.min(l,.6);for(let e=0;e<3;e++)data[p+e]=mix(data[p+e],base[e]*dark*[1.12,.95,.95][e],nose)}
  if(!open)return;
  const a=owner[i],b=owner[j],c=owner[k];if(u*color[4*a+3]+v*color[4*b+3]+q*color[4*c+3]<1e-3)return;
  // The soft color between the points of the smaller picture.
  const sx=clamp((x+.5)/cut-.5,0,W-1.001),sy=clamp((y+.5)/cut-.5,0,H-1.001),i0=sx|0,j0=sy|0,fx=sx-i0,fy=sy-j0,m=j0*W+i0,f0=(1-fx)*(1-fy),f1=fx*(1-fy),f2=(1-fx)*fy,f3=fx*fy;
  for(let e=0;e<4;e++)soft[e]=f0*mid[4*m+e]+f1*mid[4*m+4+e]+f2*mid[4*(m+W)+e]+f3*mid[4*(m+W)+4+e];
  const t=soft[3],known=clamp(t*8),edge=ramp((f0*inside[m]+f1*inside[m+1]+f2*inside[m+W]+f3*inside[m+W+1]-.55)/.4),seam=u*seams[a]+v*seams[b]+q*seams[c];
  const foot=isFoot(X,Y),left=foot||isHand(X,Y)?.6:Math.max(male?s.mid+.25*beard(X,Y):s.mid,head?.85*nosePart(X,Y):0),part=s.keep(left)*(1-seam)*known*edge,fine=s.keep(s.fine)*edge*known;
  const d=Math.abs(Y-MID),rosy=head&&settings.tone?Math.min(1,settings.tone/60)*(.9*hill(X,d,1790,123,52,46)+.5*hill(X,Y,1790,MID,18,20)+.3*hill(X,Y,1912,MID,20,26)):0;
  for(let e=0;e<3;e++){
   const m=t>1e-4?soft[e]/t:data[p+e],low=u*color[4*a+e]+v*color[4*b+e]+q*color[4*c+e];
   out[e]=(u*goal[3*a+e]+v*goal[3*b+e]+q*goal[3*c+e]+part*(m-low)+fine*clamp(data[p+e]-m,male?-60:-26,9))*(1+rosy*[.012,-.022,-.016][e]);
  }
  // The toes in the picture of the men have dark red marks.
  if(foot&&male){const l=luma(...out)/own,red=s.pull(1.2)*ramp((out[0]*base[1]/Math.max(1,out[1]*base[0])-1.03)/.12);if(red)for(let e=0;e<3;e++)out[e]=mix(out[e],base[e]*mix(l,Math.max(l,.92),.6),red)}
  // Living skin is never of one color: small clouds, a little more red here and a little less there.
  const face=head?s.relief*faceDetail(X,Y):0;
  if(face){const v=face*(.010*n2(X/7,Y/7)+.008*n3(X/27,Y/27)),hue=face*(.004*n2(X/7+50,Y/7)+.005*n3(X/27+50,Y/27));out[0]*=1+v+hue;out[1]*=1+v-hue;out[2]*=1+v-.7*hue}
  for(let e=0;e<3;e++)data[p+e]=mix(data[p+e],out[e],open);
  // The same picture is gray and uneven between the nose and the upper lip.
  const above=stubble&&head?s.pull(.9)*oval(X,d,1822,0,20,60,.6)*(1-lipPart(X,Y)):0;
  if(above){const l=luma(data[p],data[p+1],data[p+2]),L=mix(l,luma(...[0,1,2].map(e=>u*goal[3*a+e]+v*goal[3*b+e]+q*goal[3*c+e])),.35)/own;for(let e=0;e<3;e++)data[p+e]=mix(data[p+e],base[e]*L,above)}
 });
 return data;
}

// The relief that came with the skin was once made from its colors, and so the outline of each piece of the picture became a
// ridge: a line around the wrist and along the fingers. Along these outlines the relief is made flat.
/** The outlines of the pieces: edges that belong to one face only, as pairs of places in the picture. */
export function outlines({index,uv}){
 const place=new Map(),same=Float64Array.from({length:uv.length/2},(_,i)=>{const key=Math.round(uv[2*i]*32767)*65536+Math.round(uv[2*i+1]*32767);if(!place.has(key))place.set(key,i);return place.get(key)}),n=same.length,seen=new Map();
 for(let t=0;t<index.length;t+=3)for(let k=0;k<3;k++){const a=same[index[t+k]],b=same[index[t+(k+1)%3]],key=Math.min(a,b)*n+Math.max(a,b);seen.set(key,(seen.get(key)||0)+1)}
 const out=[];
 for(const [key,times] of seen){
  if(times>1)continue;const a=Math.floor(key/n),b=key%n,x=uv[2*a]*MAP,y=uv[2*a+1]*MAP;
  // The eyes, the lips and the nostrils are outlines too, and keep their form. The end of the neck does not.
  if(inHead(x,y)&&x<1985||mouthPart(x,y))continue;out.push([uv[2*a],uv[2*a+1],uv[2*b],uv[2*b+1]]);
 }
 return out;
}
/** Flat within `near` points of an outline, untouched from `far` on. */
export function flatten(data,width,height,edges,near=5,far=11){
 const k=width/MAP,N=near*k,F=far*k,keep=new Map();
 for(const [au,av,bu,bv] of edges){
  const ax=au*width-.5,ay=av*height-.5,dx=(bu-au)*width,dy=(bv-av)*height,l=dx*dx+dy*dy||1e-9;
  const x0=Math.max(0,Math.ceil(Math.min(ax,ax+dx)-F)),x1=Math.min(width-1,Math.floor(Math.max(ax,ax+dx)+F)),y0=Math.max(0,Math.ceil(Math.min(ay,ay+dy)-F)),y1=Math.min(height-1,Math.floor(Math.max(ay,ay+dy)+F));
  for(let y=y0;y<=y1;y++)for(let x=x0;x<=x1;x++){
   const t=clamp(((x-ax)*dx+(y-ay)*dy)/l),d=Math.hypot(x-ax-t*dx,y-ay-t*dy);if(d>=F)continue;
   const share=ramp((d-N)/(F-N)),i=y*width+x,old=keep.get(i);if(old===undefined||share<old)keep.set(i,share);
  }
 }
 for(const [i,share] of keep)for(const [c,flat] of [[0,128],[1,128],[2,255]])data[4*i+c]=flat+(data[4*i+c]-flat)*share;
 return keep.size;
}
/** The relief of the whole skin, calmer than the old one, with a fine net of lines. The face has its own, see fineFace(). */
export function relief(normal,w,h,settings,layout){
 const s=strengths(settings,false),K=w/MAP,out=new Uint8ClampedArray(4*w*h),net=cells(-4,-4,MAP+8,MAP+8,3.1,97),n2=cloud(5),plain=.5*Math.min(1,settings.smooth/60);
 // How much of the old relief stays at each point. Three rows of heights are enough: the slope looks one point on, to the right and down.
 let row=new Float32Array(w+1),next=new Float32Array(w+1),open=new Float32Array(w+1),open2=new Float32Array(w+1);
 const fill=y=>{
  const Y=(y+.5)/K;
  for(let x=0;x<=w;x++){
   const X=(x+.5)/K,own=openSkin(X,Y),lip=lipPart(X,Y),rest=(1-Math.max(faceDetail(X,Y),lip))*Math.max(own,lip);open2[x]=Math.max(own,lip);next[x]=0;
   if(rest>.002){const [one,two]=net(X,Y);next[x]=s.relief*rest*(-.05*Math.exp(-(((two-one)/.8)**2))+.05*n2(X/7,Y/7))}
  }
 };
 fill(0);
 for(let y=0,p=0;y<h;y++){
  [row,next]=[next,row];[open,open2]=[open2,open];fill(y+1);
  for(let x=0;x<w;x++,p+=4){
   const calmer=1-plain*open[x],z=Math.max(.2,normal[p+2]/127.5-1),gx=(normal[p]/127.5-1)/z*calmer-(row[x+1]-row[x])*K,gy=(normal[p+1]/127.5-1)/z*calmer+(next[x]-row[x])*K,l=127.5/Math.sqrt(gx*gx+gy*gy+1);
   out[p]=gx*l+127.5;out[p+1]=gy*l+127.5;out[p+2]=l+127.5;out[p+3]=255;
  }
 }
 flatten(out,w,h,outlines(layout));return out;
}

/** What the four numbers of the detail picture mean: the slopes, how much lighter or darker, how much duller or shinier. All of
 *  them are 0 at 128. */
export const DETAIL={slope:1/254,light:1/1000,shine:1/600};
/** The detail of the face, `K` points for each point of the skin picture: pores, the net of lines, the grooves of the lips and
 *  where the skin shines. The same for all women and for all men. How much of it is seen is decided when it is drawn. */
export function fineFace(K,male){
 const {x:X0,y:Y0,w:W0,h:H0}=FACE,w=Math.round(W0*K),h=Math.round(H0*K),out=new Uint8Array(4*w*h);
 // The parts of the face once for each point of the skin picture, because every finer point asks for them.
 const n=W0*H0,face=new Float32Array(n),lip=new Float32Array(n),zone=new Float32Array(n),shine=new Float32Array(n);
 for(let j=0,i=0;j<H0;j++)for(let k=0;k<W0;k++,i++){
  const X=X0+k+.5,Y=Y0+j+.5,d=Math.abs(Y-MID);face[i]=faceDetail(X,Y);lip[i]=lipPart(X,Y);
  zone[i]=(.45+.75*hill(X,d,1788,73,38,40)+.7*hill(X,Y,1785,MID,32,26)+.3*hill(X,Y,1650,MID,45,90)+.35*hill(X,Y,1912,MID,22,34))*(1-.75*clamp(hill(X,d,1735,73,22,48)));
  shine[i]=-.05*hill(X,Y,1650,MID,55,90)-.09*hill(X,Y,1765,MID,55,20)-.035*hill(X,d,1775,108,45,45)-.04*hill(X,Y,1912,MID,25,35);
 }
 const n1=cloud(3),n2=cloud(5),n4=cloud(17),pore=cells(X0-28,Y0-54,500,720,2.12,41),slope=1/DETAIL.slope,light=1/DETAIL.light,bright=1/DETAIL.shine;
 let row=new Float32Array(w+1),next=new Float32Array(w+1),tint=new Float32Array(w+1),tint2=new Float32Array(w+1),gloss=new Float32Array(w+1),gloss2=new Float32Array(w+1);
 const fill=y=>{
  const Y=Y0+(y+.5)/K,j=Math.min(H0-1,Math.floor((y+.5)/K))*W0;
  for(let x=0;x<=w;x++){
   const X=X0+(x+.5)/K,i=j+Math.min(W0-1,Math.floor((x+.5)/K)),f=face[i],l=lip[i];let v=0,c=0,r=0;
   if(f>.002){
    const [one,two,big]=pore(X,Y),dot=Math.exp(-((one/(.39*big))**2))*big*zone[i],line=Math.exp(-(((two-one)/.38)**2))*(.6+.4*zone[i]),a=n1(X/1.7,Y/1.7),b=n2(X/6,Y/6);
    v+=f*(-.09*dot-.033*line+.05*b+.012*a);c+=f*(.010*a-.035*dot-.012*line);r=f*(shine[i]*(male?.7:1)+.02*b);
   }
   if(l>.002){const g=n4(X/7,Y/1.15);v+=l*.055*g;c+=l*.03*g;r=mix(r,male?-.07:-.15,l)}
   next[x]=v;tint2[x]=c;gloss2[x]=r;
  }
 };
 fill(0);
 for(let y=0,p=0;y<h;y++){
  [row,next]=[next,row];[tint,tint2]=[tint2,tint];[gloss,gloss2]=[gloss2,gloss];fill(y+1);
  for(let x=0;x<w;x++,p+=4){
   const edge=x&&y&&x<w-1&&y<h-1?1:0; // Everything around the face is drawn with the numbers of the border.
   out[p]=clamp(128.5-edge*slope*K*(row[x+1]-row[x]),0,255);out[p+1]=clamp(128.5+edge*slope*K*(next[x]-row[x]),0,255);out[p+2]=clamp(128.5+edge*light*tint[x],0,255);out[p+3]=clamp(128.5+edge*bright*gloss[x],0,255);
  }
 }
 return {data:out,width:w,height:h};
}

/** How shiny a place is at most, however much glow is wanted. */
export const GLOSS=-.2;
/** The pictures of the head for a saved file, as `where` says, see page(): the color, the relief and the shine in one each. */
export function headPage({color,w,h,normal,nw,nh,fine},where,settings){
 const {pieces,width,height}=where,s=strengths(settings,false).relief,glow=settings.glow/50,n=4*width*height,out={color:new Uint8ClampedArray(n),normal:new Uint8ClampedArray(n),rough:new Uint8ClampedArray(n/4),width,height};
 for(let i=0;i<n;i+=4){out.color[i+3]=out.normal[i+3]=255;out.normal[i]=out.normal[i+1]=128;out.normal[i+2]=255}
 for(let i=0;i<out.rough.length;i+=4){out.rough[i]=out.rough[i+3]=255;out.rough[i+1]=133}
 const look=(a,w,h,c,x,y,to)=>{
  x=clamp(x-.5,0,w-1.001);y=clamp(y-.5,0,h-1.001);const i=x|0,j=y|0,u=x-i,v=y-j,p=c*(j*w+i),q=p+c*w;
  for(let k=0;k<c;k++)to[k]=(1-v)*((1-u)*a[p+k]+u*a[p+c+k])+v*((1-u)*a[q+k]+u*a[q+c+k]);
 };
 const tone=new Float32Array(4),slope=new Float32Array(4),more=new Float32Array(4);
 for(const [px,py,pw,ph,nx,ny,k] of pieces)for(let y=0;y<Math.floor(ph*k);y++)for(let x=0;x<Math.floor(pw*k);x++){
  const X=px+(x+.5)/k,Y=py+(y+.5)/k,o=4*((ny+y)*width+nx+x);look(color,w,h,4,X*w/MAP,Y*h/MAP,tone);look(normal,nw,nh,4,X*nw/MAP,Y*nh/MAP,slope);
  let gx=slope[0]/127.5-1,gy=slope[1]/127.5-1,z=slope[2]/127.5-1,light=0,shine=0;
  if(X>FACE.x&&X<FACE.x+FACE.w&&Y>FACE.y&&Y<FACE.y+FACE.h){look(fine.data,fine.width,fine.height,4,(X-FACE.x)*fine.width/FACE.w,(Y-FACE.y)*fine.height/FACE.h,more);gx+=s*z*(more[0]-128)*DETAIL.slope;gy+=s*z*(more[1]-128)*DETAIL.slope;light=s*(more[2]-128)*DETAIL.light;shine=Math.max(GLOSS,glow*(more[3]-128)*DETAIL.shine)}
  for(let c=0;c<3;c++){const v=tone[c];out.color[o+c]=v+light*(light>0?255-v:v)}
  const l=127.5/Math.sqrt(gx*gx+gy*gy+z*z);out.normal[o]=gx*l+127.5;out.normal[o+1]=gy*l+127.5;out.normal[o+2]=z*l+127.5;
  if(shine&&!(x&1)&&!(y&1)){const r=4*((ny+y>>1)*(width/2)+(nx+x>>1))+1;out.rough[r]=133+255*shine}
 }
 return out;
}
