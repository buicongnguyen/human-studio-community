/* Human Studio Community · © 2026 Bui Cong Nguyen · SolluxLabs.com
 * SPDX-License-Identifier: MPL-2.0 */
// Sliders that follow each other and new natural bodies: who gets them, what never moves, and the way back.
import test from 'node:test';import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';import {gzipSync} from 'node:zlib';
import {codes,storyFiles,catalog} from '../src/catalog.js';
import {builds,maleBuilds,controlsFor,clean} from '../src/body.js';
import {LINKS} from '../src/body-links.js';
import {again,another,followers,grown,linked,move,own,slim,start,together} from '../src/natural-body.js';
const adults=Object.keys(LINKS.adults),bust=['cupsize','bustHeight','bustSpacing','support'],alone=['muscle','proportions','shoulderMuscle','pectoral','dorsi','vShape'];
const same=(a,b)=>{const c=s=>Object.fromEntries(Object.entries(s).filter(([,v])=>v).sort());return JSON.stringify(c(a))===JSON.stringify(c(b))};
const mine=s=>Object.fromEntries(linked.map(k=>[k,s[k]||0])); // Without muscle and bust, which these functions do not hand out.
const way=(id,k,by)=>{const body=own(id);return {...body,[k]:Math.max(-100,Math.min(100,(body[k]||0)+by))}};
test('Only the eight adults: children and unknown names are refused by every function',()=>{
 assert.deepEqual([...adults].sort(),[...codes].sort());
 const kids=storyFiles.map(f=>f.match(/k\d+[fm]/)[0]);assert.ok(kids.length);
 for(const id of [...kids,...kids.map(k=>k+'.glb'),'','c06.glb','__proto__','constructor','toString',undefined,null,{},['c06']]){
  assert.equal(grown(id),false,String(id));
  for(const f of [()=>own(id),()=>together(id,{},'weight'),()=>another(id,1),()=>move(id,start({}),'weight',10),()=>slim(id,{})])assert.throws(f,/eight adults only/,String(id));
 }
});
test('Each adult starts from the body it comes with, and its sliders exist',()=>{
 for(const id of adults){const {family}=catalog.find(c=>c.id===id),usual=(family==='male'?maleBuilds:builds).Balanced,allowed=[...controlsFor(id),'height'];
  for(const k of linked){assert.equal(own(id)[k]||0,usual[k]||0,id+' '+k);assert.ok(allowed.includes(k),id+' '+k)}}
 assert.ok(followers.every(k=>linked.includes(k)));for(const k of [...bust,...alone,'fingerLength'])assert.ok(!linked.includes(k),k);
});
test('Bust, muscle and form never change, nothing goes over its limits, and only whole steps',()=>{
 for(const id of adults){const extra=Object.fromEntries([...bust,...alone].map((k,i)=>[k,i+3]));
  for(const k of linked)for(const by of [-100,-30,30,100]){const shape={...way(id,k,by),...extra},out=together(id,shape,k);
   for(const e in extra)assert.equal(out[e],extra[e]);assert.equal(out[k],shape[k],'the slider that was moved');assert.equal(out.height,shape.height,'the height');
   for(const [f,v] of Object.entries(out)){assert.ok(Number.isInteger(v)&&Math.abs(v)<=100,f+' '+v);if(f!==k&&!(f in extra))assert.ok(Math.abs(v-(own(id)[f]||0))<=Math.abs(shape[k]-(own(id)[k]||0))/2+1,`${id} ${k} moves ${f} too far`)}
   const kept=clean(out);for(const f in out)if(f!=='support')assert.equal(kept[f]||0,out[f]||0,'the editor keeps it as it is');}
  assert.deepEqual(together(id,{...own(id),muscle:50},'muscle'),{...own(id),muscle:50},'muscle moves alone');
 }
});
test('Nothing moved gives the same body, and a slider that comes back brings the body back',()=>{
 for(const id of adults){assert.ok(same(together(id,own(id),'weight'),own(id)));assert.ok(same(another(id,7,0),mine(own(id))),'amount 0');
  for(const from of [own(id),{},{waist:-20,thighLength:15,weight:9}])for(const k of linked){
   let n=start(from);const first=n.shape,at=from[k]||0;
   for(const v of [at+7,at+31,at-24,at-3])n=move(id,n,k,v);assert.ok(same(n.shape,first)===false);n=move(id,n,k,at);assert.ok(same(n.shape,mine(from)),`${id} ${k}`);
  }}
 assert.ok(same(together('c06',{},'waist',{body:{}}),{}),'all at zero stays at zero');
});
test('The way to a value does not matter, and one step never makes another slider jump',()=>{
 let most=0;for(const id of ['c06','m02'])for(const k of linked){let slow=start(own(id)),last=slow.shape;const from=own(id)[k]||0;
  for(let v=from;v<=60;v++){slow=move(id,slow,k,v);for(const f of followers)if(f!==k)most=Math.max(most,Math.abs((slow.shape[f]||0)-(last[f]||0)));last=slow.shape}
  if(from<60)assert.ok(same(slow.shape,move(id,start(own(id)),k,60).shape));}
 assert.ok(most<=2,'jump '+most);
});
test('Several sliders that all come back bring the body back, in any order',()=>{
 for(const id of ['c06','m02'])for(const a of linked)for(const b of linked)if(a!==b){
  const body=own(id),first=start(body),to=(n,k,by)=>move(id,n,k,Math.max(-100,Math.min(100,(body[k]||0)+by))),both=to(to(first,a,40),b,-40);
  for(const [p,q] of [[a,b],[b,a]]){const one=to(both,p,0);assert.equal(one.shape[q]||0,both.shape[q]||0);const n=to(one,q,0);assert.ok(same(n.shape,first.shape),`${id} ${a} ${b}`);assert.deepEqual(n.held,[])}
 }
 let a=7;const roll=n=>(a=a*48271%2147483647)%n;
 for(let play=0;play<40;play++){const id=adults[play%8],body=own(id),five=Array.from({length:5},()=>linked[roll(linked.length)]);let n=start(body);
  for(let i=0;i<20;i++)n=move(id,n,five[roll(5)],roll(121)-60);for(const k of five)n=move(id,n,k,body[k]||0);assert.ok(same(n.shape,mine(body)),id+' '+five)}
});
test('A second slider does not make the others jump when it is touched',()=>{
 for(const id of ['c08','m03'])for(const a of linked)for(const b of linked)if(a!==b){
  const n=move(id,start(own(id)),a,(own(id)[a]||0)+40),next=move(id,n,b,(n.shape[b]||0)+1);
  for(const k of followers)if(k!==b)assert.ok(Math.abs((next.shape[k]||0)-(n.shape[k]||0))<=2,`${id} ${a} then ${b}: ${k}`);
 }
});
test('Others follow as the numbers of real bodies say, with the right table for each adult',()=>{
 const steps=(id,k,by)=>{const s=together(id,way(id,k,by),k);return Object.fromEntries(followers.filter(f=>f!==k).map(f=>[f,(s[f]||0)-(own(id)[f]||0)]))};
 // At the same height longer thighs come with a shorter trunk. Written down from the table of 26 December 2026.
 for(const id of adults)for(const [f,v] of Object.entries({torsoLength:-20,shinLength:18,upperArmLength:18,forearmLength:10,shoulderWidth:-20,footLength:7}))assert.ok(Math.abs(steps(id,'thighLength',40)[f]-v)<=2,id+' '+f);
 const heavy={c06:{neckGirth:7,chestDepth:5,waist:0,ankle:7},c08:{neckGirth:6,waist:6,ankle:7},s06:{neckGirth:7,waist:5,ankle:7},s08:{neckGirth:7,waist:4,ankle:7},f01:{neckGirth:5,waist:1,ankle:5},m01:{neckGirth:15,waist:1,footWidth:7},m02:{neckGirth:20,waist:19,ankle:2,footWidth:13},m03:{neckGirth:15,waist:10,ankle:2,footWidth:10}};
 const slim={thigh:[-9,-9,-9,-9,-10,-16,-15,-15],upperArm:[-14,-14,-14,-14,-15,-15,-14,-15],chestDepth:Array(8).fill(-20)},order=['c06','c08','s06','s08','f01','m01','m02','m03'];
 for(const [i,id] of order.entries()){for(const [f,v] of Object.entries(heavy[id]))assert.ok(Math.abs(steps(id,'weight',40)[f]-v)<=2,`${id} weight, ${f}: ${steps(id,'weight',40)[f]}`);for(const f in slim)assert.ok(Math.abs(steps(id,'hipWidth',-40)[f]-slim[f][i])<=2,`${id} hipWidth, ${f}`)}
 // Every follower goes the way its own size usually goes: the mean of people with this height and this one other size, counted again here.
 const place={bones:{torsoLength:'torso',neckLength:'neckFace',thighLength:'thigh',shinLength:'shin',upperArmLength:'upperArm',forearmLength:'forearm',shoulderWidth:'shoulderWidth',handSize:'handLength',footLength:'footLength'},soft:{weight:'volume',neckGirth:'neckGirth',chestDepth:'chestGirth',waist:'waistGirth',hipWidth:'hipGirth',hipDepth:'hipGirth',upperArm:'upperArmGirth',forearm:'forearmGirth',thigh:'thighGirth',calf:'calfGirth',ankle:'ankleGirth',footWidth:'footWidth'}};
 let went=0,all=0;
 for(const name in place){const {sizes,sd,link}=LINKS[name],c=(i,j)=>i===j?1.05:link[Math.max(i,j)*(Math.max(i,j)-1)/2+Math.min(i,j)]/1000;
  for(const id of adults)for(const k in place[name])for(const by of [-40,40]){
   const shape=way(id,k,by),y=sizes.map((_,i)=>[shape,own(id)].reduce((s,b,n)=>{const v=b[k]||0;return s+(n?-1:1)*LINKS.adults[id][name][k][+(v>0)][i]*Math.abs(v)/100/sd[i]},0)),t=sizes.indexOf(place[name][k]),ways=steps(id,k,by);
   const goal=i=>{if(name==='soft')return c(i,t)/1.05*y[t];const d=1.05**2-c(0,t)**2,u=(1.05*y[0]-c(0,t)*y[t])/d,v=(1.05*y[t]-c(0,t)*y[0])/d;return c(i,0)*u+c(i,t)*v};
   for(const f in place[name]){const i=sizes.indexOf(place[name][f]);if(i===t)continue;const g=goal(i)-(name==='bones'?y[i]:0);if(Math.abs(g)<.15)continue;all++;if(ways[f]*g>0)went++;if(name==='soft')assert.ok(ways[f]*g>=0,`${id} ${k} ${by}: ${f}`)}
  }}
 assert.ok(went>.8*all,went+' of '+all);
});
test('What was set by hand stays, and so does what cannot move',()=>{
 for(const id of adults){let n=start(own(id));n=move(id,n,'thigh',33);n=move(id,n,'shinLength',-22);n=move(id,n,'weight',45);n=move(id,n,'height',-50);
  assert.equal(n.shape.thigh,33);assert.equal(n.shape.shinLength,-22);assert.equal(n.shape.weight,45);assert.deepEqual([...n.held].sort(),['height','shinLength','thigh','weight']);
  const still=['waist','calf'],s=move(id,start(own(id)),'weight',60,{still});for(const k of still)assert.equal(s.shape[k]||0,own(id)[k]||0);
  const off=move(id,start(own(id)),'weight',60,{on:false});assert.ok(same(off.shape,{...mine(own(id)),weight:60}),'switched off');
  // These data say nothing about weight and height, so the sliders for girths stay. (The one for the height makes everything larger.)
  const tall=together(id,way(id,'height',60),'height');for(const k of Object.keys(LINKS.adults[id].soft))if(k!=='chestWidth')assert.equal(tall[k]||0,own(id)[k]||0,k);
 }
});
test('New bodies: the same for the same seed, different for others, inside the limits, never thinner than usual or than the character',()=>{
 for(const id of adults){const seen=new Set(),body=own(id),least=Math.min(18.5,slim(id,body))+.05;
  for(let seed=1;seed<=25;seed++){const a=another(id,seed);assert.deepEqual(a,another(id,seed));seen.add(JSON.stringify(a));
   for(const [k,v] of Object.entries(a)){assert.ok(linked.includes(k));assert.ok(Number.isInteger(v)&&Math.abs(v)<=100);assert.ok(Math.abs(v-(body[k]||0))<=61,k)}
   assert.ok(slim(id,a)>=least,`${id} ${seed}: ${slim(id,a)}`);}
  assert.equal(seen.size,25);}
 // Draws that were too thin or far too heavy once.
 for(const [id,...seeds] of [['c06',2704924160,19567849],['s08',3724640256,950280]])for(const seed of seeds){const a=another(id,seed),b=own(id);assert.ok(slim(id,a)>=slim(id,b),id+' '+seed);for(const k of linked)assert.ok(Math.abs((a[k]||0)-(b[k]||0))<=60,k)}
});
test('In new bodies long thighs come with long shins, and the best of eight draws is taken',()=>{
 const {sizes}=LINKS.bones,size=(id,s,n)=>Object.entries(LINKS.adults[id].bones).reduce((t,[k,r])=>t+r[+((s[k]||0)>0)][sizes.indexOf(n)]*Math.abs(s[k]||0)/100,0),mean=l=>l.reduce((s,x)=>s+x,0)/l.length;
 for(const id of ['c06','m02']){const all=Array.from({length:120},(_,i)=>another(id,i+1));
  // Lengths drawn without their links agree by .3 to .45 only, because the slider for the height moves both.
  for(const pair of [['thigh','shin'],['upperArm','forearm']]){const [p,q]=pair.map(n=>{const v=all.map(s=>size(id,s,n)),m=mean(v);return v.map(x=>x-m)}),r=mean(p.map((x,i)=>x*q[i]))/Math.sqrt(mean(p.map(x=>x*x))*mean(q.map(x=>x*x)));assert.ok(r>.65,id+' '+pair+' '+r)}
  assert.deepEqual(another(id,5),another(id,5,.75,8));assert.ok(!same(another(id,5),another(id,5,.75,1)));}
});
test('A damaged note is no body',()=>{
 for(const bad of ['null','[]','7','{"held":["cupsize"],"shape":{}}','{"held":["waist"],"shape":{"waist":"9"}}','{"held":["__proto__"],"shape":{}}','{"held":["waist"],"shape":{"waist":1e9}}','{"held":["waist"],"shape":{"cupsize":4}}'])assert.equal(again(JSON.parse(bad)),null,bad);
 const n=move('c06',move('c06',start(own('c06')),'waist',50),'thigh',-8);assert.deepEqual(again(JSON.parse(JSON.stringify(n))),n);
});
test('The table is small and says where it comes from, also in the notices and in the finished page',()=>{
 const text=readFileSync(new URL('../src/body-links.js',import.meta.url)),notes=readFileSync(new URL('../THIRD_PARTY_NOTICES.md',import.meta.url),'utf8').split('\n').find(l=>l.includes('src/body-links.js'));
 assert.ok(gzipSync(text).length<7000);
 // Comments are left out of the built file, the notice in the data is not.
 for(const t of [String(text).split('export const')[0],LINKS.notice,notes]){assert.match(t,/GNM Body, Copyright 2026 Google LLC, Apache License 2\.0/);assert.match(t,/github\.com\/google\/GNM/);assert.match(t,/Changed/);assert.match(t,/GNM-LICENSE\.txt/)}
 assert.match(readFileSync(new URL('../web/GNM-LICENSE.txt',import.meta.url),'utf8'),/Apache License\s+Version 2\.0/);
 assert.match(readFileSync(new URL('../build.mjs',import.meta.url),'utf8'),/GNM-LICENSE\.txt/);
});
