/* Human Studio Community · © 2026 Bui Cong Nguyen · SolluxLabs.com
 * SPDX-License-Identifier: MPL-2.0 */
// The upper lid in the picture of the skin. In the open eye the lid is folded away: it has only ten points of the picture (five in
// the light characters), and painted on them were lashes, shade and even a light spot of the eye. A closing eye draws these few
// points out to fifteen millimetres, a dark striped patch like a bruise. Here the lid gets the skin above it, a little darker and
// redder as lids are, a soft fold above and one thin dark line at its edge. Only a better picture: no work for each frame, and right
// in every saved file and film too.
const clamp=(v,a=0,b=1)=>Math.min(b,Math.max(a,v)),ramp=(v,a,b)=>{const t=clamp((v-a)/(b-a));return t*t*(3-2*t)},mix=(a,b,t)=>a+(b-a)*t;
// In points of a map of 2048. The face lies on its side there: x runs from the forehead to the chin, y from ear to ear.
// How far from the middle of the face, where the fold is, where the edge with the lashes is. Measured on all eight adults, who share it.
const MAP=2048,MID=1058.4,ROWS=[[40,1717,1722],[44,1713,1719],[48,1708.5,1716.3],[52,1705,1714.1],[56,1702.5,1712.6],[60,1701,1711.1],[64,1699.5,1709.7],[68,1699,1708.9],[72,1698.5,1708.8],[76,1699.5,1709.2],[80,1700,1710.1],[84,1702,1711],[88,1706,1712.3],[92,1708.5,1714.9],[96,1711.5,1717.3],[100,1714,1719],[112,1722,1726]];
export function lidAt(d){let k=1;while(k<ROWS.length-1&&d>ROWS[k][0])k++;const [a,b]=[ROWS[k-1],ROWS[k]],t=clamp((d-a[0])/(b[0]-a[0]));return [mix(a[1],b[1],t),mix(a[2],b[2],t)]}
/** The part of a map with both eyes, in its own points. */
export const lidArea=W=>({x:Math.floor(1676*W/MAP),y:Math.floor(926*W/MAP),w:Math.ceil(58*W/MAP),h:Math.ceil(265*W/MAP)});
const luma=(r,g,b)=>.3*r+.6*g+.1*b,STEP=2,FROM=36,MANY=40;
/** Outside the eye the painted lashes go on for eight millimetres. With a clean lid beside it this end stood alone, like a small sore. Where it is
 *  darker than the skin around it, it gets the color between the skin above the lid and that of the temple. Changes `data`. */
function corners(data,W,{x:ax,y:ay,w,h}){
 const to=MAP/W,each=run=>{for(let j=0;j<h;j++){const y=(ay+j+.5)*to-MID,d=Math.abs(y);if(d<84||d>131)continue;for(let i=0;i<w;i++)run(4*(j*w+i),(ax+i+.5)*to,d,+(y>0),i)}};
 const near=[0,1].map(()=>[0,0,0,0]),out=[0,1].map(()=>new Float32Array(4*w)),add=(s,k,p)=>{for(let c=0;c<3;c++)s[k+c]+=data[p+c];s[k+3]++};
 each((p,x,d,side,i)=>{const [fold]=lidAt(d);if(d<94&&x>fold-12&&x<fold-3)add(near[side],0,p);if(d>125)add(out[side],4*i,p)});
 for(const s of [...near,...out])for(let k=0;k<s.length;k+=4)for(let c=0;c<3;c++)s[k+c]/=s[k+3]||1;
 each((p,x,d,side,i)=>{
  const place=ramp(d,93,102)*(1-ramp(d,121,129))*ramp(x,1701,1707)*(1-ramp(x,1723,1730));if(!place)return;
  const t=ramp(d,94,126),skin=[0,1,2].map(c=>mix(near[side][c],out[side][4*i+c],t)),on=place*ramp(1-luma(data[p],data[p+1],data[p+2])/luma(...skin),.03,.1);
  if(on)for(let c=0;c<3;c++)data[p+c]=mix(data[p+c],skin[c],on);
 });
}
/** Paints both lids. `data` holds the colors of `area` of a map that is `W` points wide. */
export function paintLids(data,W,area,{male=false}={}){
 const to=MAP/W,late=W<1500?1.4:0,{x:ax,y:ay,w,h}=area,each=run=>{for(let j=0;j<h;j++){const y=(ay+j+.5)*to-MID,d=Math.abs(y);if(d<FROM||d>FROM+STEP*(MANY-1))continue;const [fold,mark]=lidAt(d),edge=mark+late*(1-ramp(d,68,80));for(let i=0;i<w;i++)run(4*(j*w+i),(ax+i+.5)*to,d,+(y>0),fold,edge)}};
 corners(data,W,area);
 // The skin above the fold, along the lid, and the person's own dark line: the darker half of what is painted at the edge.
 const skin=[0,1].map(()=>new Float32Array(4*MANY)),dark=[];
 each((p,x,d,side,fold,edge)=>{
  if(x>fold-12&&x<fold-3){const k=4*Math.round((d-FROM)/STEP),s=skin[side];for(let c=0;c<3;c++)s[k+c]+=data[p+c];s[k+3]++}
  if(d>58&&d<88&&x>edge-.5&&x<edge+5)dark.push([data[p],data[p+1],data[p+2]]);
 });
 for(const s of skin){let last=-1;for(let k=0;k<MANY;k++){const o=s[4*k+3]?k:last;if(o<0)continue;if(o===k)for(let c=0;c<3;c++)s[4*k+c]/=s[4*k+3];else for(let c=0;c<3;c++)s[4*k+c]=s[4*o+c];s[4*k+3]=1;last=k}
  for(let n=0;n<12;n++)for(let c=0;c<3;c++){let was=s[c];for(let k=0;k<MANY;k++){const now=s[4*k+c];s[4*k+c]=.25*was+.5*now+.25*s[4*Math.min(MANY-1,k+1)+c];was=now}}}
 dark.sort((a,b)=>luma(...a)-luma(...b));const few=dark.slice(0,Math.max(1,dark.length>>1)),line=[0,1,2].map(c=>few.reduce((s,v)=>s+v[c],0)/few.length);
 const S=[0,0,0];
 each((p,x,d,side,fold,edge)=>{
  const f=clamp((d-FROM)/STEP,0,MANY-1.001),k=f|0,s=skin[side];for(let c=0;c<3;c++)S[c]=mix(s[4*k+c],s[4*k+4+c],f-k);
  const t=clamp((x-fold)/(edge-fold)),ends=ramp(d,46,54)*(1-ramp(d,98,108)),on=ends*ramp(x,fold-9,fold-2)*(1-ramp(x,1718,1721));if(!on)return;
  // Skin of the lid, the soft fold, a little more shade towards the lashes.
  const lid=ramp(x,fold-4,fold+3),crease=Math.exp(-(((x-fold)/2.2)**2))*ramp(d,50,60)*(1-ramp(d,90,99)),low=ramp(t,.35,1),tone=[[.03,.06,.065],[.11,.16,.17],[.08,.12,.125]];
  const thin=ramp(x,edge-1.3,edge+.5)*(1-ramp(x,edge+2.6,edge+4.6)*mix(.45,.9,Math.max(ramp(d,80,88),1-ramp(d,52,60))))*ramp(d,46,60)*(1-ramp(d,93,101))*(male?.85:1);
  for(let c=0;c<3;c++){const v=S[c]*(1-lid*tone[0][c]-crease*tone[1][c]-low*tone[2][c]);data[p+c]=mix(data[p+c],mix(v,line[c],thin),on)}
 });
 return data;
}
/** The relief of the same place holds the painted lashes and the light spot as bumps. They go, the skin around keeps its own. */
export function calmLids(data,W,{x:ax,y:ay,w,h}){
 const to=MAP/W;
 for(let j=0;j<h;j++){const d=Math.abs((ay+j+.5)*to-MID);if(d<FROM||d>112)continue;const [fold,edge]=lidAt(d),ends=ramp(d,46,54)*(1-ramp(d,98,108));
  for(let i=0;i<w;i++){const x=(ax+i+.5)*to,on=ends*ramp(x,fold-9,fold-2)*(1-ramp(x,1722,1725)),p=4*(j*w+i);if(on){data[p]=mix(data[p],128,on);data[p+1]=mix(data[p+1],128,on);data[p+2]=mix(data[p+2],255,on)}}}
 return data;
}
/** Relief pictures with calm lids. Fine skin keeps one for all women and one for all men, and must not take the one of the other setting. */
export const calmed=new WeakSet();
/** The same on a character: in the picture that its colors are painted on later, so every skin color, make-up and fitted face has it. Head and
 *  body share this picture, but only the two lids in it change. Once, while the character is built and before any color is painted. */
export function closedLids(actor,male=false){
 const head=actor.model.getObjectByName('mesh_head'),skin=head&&(actor.materialOf?.(head)??head.material);if(!skin?.map||typeof document==='undefined')return;
 for(const [map,paint] of [[skin.map,paintLids],[skin.normalMap,calmLids]]){
  const image=map?.image,W=image?.width;if(!W||W<512||W!==image.height||map.flipY)continue;
  const canvas=image.getContext?image:Object.assign(document.createElement('canvas'),{width:W,height:W}),pen=canvas.getContext('2d',{willReadFrequently:true});if(!pen)continue;
  if(canvas!==image)pen.drawImage(image,0,0);
  const area=lidArea(W),part=pen.getImageData(area.x,area.y,area.w,area.h);if(!part?.data)continue;
  paint(part.data,W,area,{male});pen.putImageData(part,area.x,area.y);
  if(canvas!==image){map.image=canvas;image.close?.()}map.needsUpdate=true;if(paint===calmLids)calmed.add(map);
 }
}
