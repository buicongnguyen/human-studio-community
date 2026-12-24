/* Human Studio Community · © 2026 Bui Cong Nguyen · SolluxLabs.com
 * SPDX-License-Identifier: MPL-2.0 */
// An outfit designed by the user: a few numbers, a pattern and four colours. It fits everybody.
export const patterns={plain:'Plain',stripes:'Stripes',pinstripes:'Pinstripes',checks:'Checks',plaid:'Plaid',dots:'Dots',stars:'Stars',hearts:'Hearts',flowers:'Flowers'};
export const places={top:'Top',bottom:'Bottom',both:'Both'};
export const bottoms={trousers:'Trousers',skirt:'Skirt'};
export const lengths={sleeve:'Sleeves',top:'Top length',loose:'Loose fit',legs:'Trouser or skirt length'};
export const cloth={White:'#f4f1ea',Black:'#24252b',Gray:'#8b919b',Navy:'#25304f',Blue:'#3d6fb6',Sky:'#9cc7e6',Teal:'#1d7f78',Green:'#4f8a4b',Yellow:'#efc04a',Orange:'#e07b2e',Red:'#b83238',Pink:'#e89ab2',Purple:'#6a4a9c',Brown:'#6b4a35',Sand:'#d8c3a0'};
const {White,Black,Gray,Navy,Blue,Sky,Teal,Green,Yellow,Red,Pink,Brown,Sand}=cloth;
const idea=(label,sleeve,top,loose,bottom,legs,pattern,on,main,second,low,shoes)=>({label,design:{sleeve,top,loose,bottom,legs,pattern,on,main,second,low,shoes}});
// Starting points. Each is a complete outfit that can be changed.
export const ideas={
 summer:idea('Summer dress',0,15,35,'skirt',30,'flowers','both',Yellow,White,Yellow,White),
 sailor:idea('Sailor',55,15,25,'trousers',100,'stripes','top',White,Navy,Navy,White),
 school:idea('School',100,15,15,'skirt',15,'plaid','bottom',White,Red,Navy,Black),
 street:idea('Street',10,30,85,'trousers',100,'plain','top',Black,Gray,Gray,White),
 cozy:idea('Cozy',100,45,70,'trousers',100,'hearts','top',Pink,White,Gray,Sand),
 picnic:idea('Picnic',35,15,30,'trousers',30,'checks','top',White,Red,Blue,Brown),
 garden:idea('Garden',25,15,40,'skirt',85,'dots','both',Teal,White,Teal,Sand),
 office:idea('Office',100,15,10,'trousers',100,'pinstripes','top',Sky,White,Navy,Black)
};
const text={bottom:bottoms,pattern:patterns,on:places},colours=['main','second','low','shoes'];
export function readDesign(data){
 const fail=()=>{throw Error('Invalid outfit')};
 if(!data||typeof data!=='object'||Array.isArray(data))fail();
 const out={};
 for(const key of Object.keys(lengths)){const v=data[key];if(!Number.isFinite(v)||v<0||v>100)fail();out[key]=Math.round(v)}
 for(const [key,known] of Object.entries(text)){if(typeof data[key]!=='string'||!Object.hasOwn(known,data[key]))fail();out[key]=data[key]}
 for(const key of colours){if(typeof data[key]!=='string'||!/^#[a-f0-9]{6}$/i.test(data[key]))fail();out[key]=data[key].toLowerCase()}
 if(Object.keys(data).some(k=>!Object.hasOwn(out,k)))fail();
 return out;
}

// How much of the second colour a point has. One cell is one repeat; u runs around, v runs down.
const soft=(d,w=.04)=>Math.min(1,Math.max(0,.5-d/w/2)),part=x=>x-Math.floor(x);
const band=(x,half)=>soft(Math.abs(part(x)-.5)-half);
function motif(u,v,inside){const row=Math.floor(v),x=part(u+(row&1)/2)-.5,y=part(v)-.5;return inside(x,y)}
export const weave={
 plain:()=>0,
 stripes:(u,v)=>band(v,.25),
 pinstripes:u=>band(u*2,.09),
 checks:(u,v)=>{const a=band(u,.25),b=band(v,.25);return a*(1-b)+b*(1-a)},
 plaid:(u,v)=>Math.min(1,.5*band(u,.27)+.5*band(v,.27)+.35*band(u+.5,.03)+.35*band(v+.5,.03)),
 dots:(u,v)=>motif(u,v,(x,y)=>soft(Math.hypot(x,y)-.2)),
 stars:(u,v)=>motif(u,v,(x,y)=>{const a=Math.atan2(x,-y),k=Math.PI/5,b=Math.abs(part(a/(2*k)+.5)-.5)*2*k,r=Math.hypot(x,y);
  // The edge of a star runs straight from a tip to the next inner corner.
  const tx=.36,ix=.15*Math.cos(k),iy=.15*Math.sin(k),px=r*Math.cos(b),py=r*Math.sin(b),l=Math.hypot(tx-ix,iy);return soft((py*(tx-ix)-(tx-px)*iy)/l)}),
 hearts:(u,v)=>motif(u,v,(x,y)=>{const X=Math.abs(x)/.27,Y=(-y+.03)/.27;return soft((Math.hypot(X,1.15*Y-.62*Math.sqrt(X))-.95)*.2)}),
 flowers:(u,v)=>motif(u,v,(x,y)=>{const r=Math.hypot(x,y),a=Math.atan2(x,y);return soft(r-.25-.09*Math.cos(5*a))*(1-.85*soft(r-.08))})
};
/** The plan for the tailor. `cut` holds where sleeves, top and legs end. */
export function planOf(d){
 const skirt=d.bottom==='skirt',f=d.legs/100,on=k=>d.on===k||d.on==='both'?d.pattern:'plain';
 const upper={pattern:on('top'),main:d.main,second:d.second},lower={pattern:on('bottom'),main:d.low,second:d.second};
 const extras=[];
 // One tube of cloth from the waist down, for a skirt and for a long top.
 const tube=(name,plan,end,flare,close)=>{let now;extras.push({name,size:[1024,512],make:k=>{const y0=close?k.hem+.3*k.s:k.waist,y1=end(k);now={long:y0-y1,from:k.waist-y0,wide:close?k.widths()(y0):0};return {...k.skirt(y0,y1,flare,12,close),close,wide:1.7}},cloth:()=>({...plan,...now})})};
 const leg=(k,t)=>{const hip=k.hips.y;return hip-t*(hip-k.joint('LeftFoot').y)};
 if(skirt){
  tube('skirt',lower,k=>leg(k,.43+.5*f),.1+.35*d.loose/100);
  extras.push({name:'waistband',color:d.low,make:k=>k.belt(k.waist,.17*k.s,.03*k.s)});
 }else if(d.top>15)tube('tunic',upper,k=>k.hem+(leg(k,.5)-k.hem)*((d.top-15)/85),.03+.2*d.loose/100,true);
 return {shoes:d.shoes,top:upper,legs:lower,extras,loose:d.loose/100,
  cut:{sleeve:d.sleeve>=100?9:.36+.6*d.sleeve/100,hem:skirt?null:Math.min(1,d.top/15),legs:skirt?.35:f>=1?9:.35+.6*f}};
}
