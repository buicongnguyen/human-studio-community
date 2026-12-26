/* Human Studio Community · Original code © 2026 Bui Cong Nguyen · SolluxLabs.com
 * SPDX-License-Identifier: MPL-2.0
 * This Source Code Form is subject to the terms of the Mozilla Public
 * License, v. 2.0. If a copy of the MPL was not distributed with this
 * file, You can obtain one at https://mozilla.org/MPL/2.0/. */
// The fit from three photos: cameras, sums, the freer shape, what the page says about photos, and where they go.
import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync,readdirSync} from 'node:fs';
import {Ray,Vector3} from 'three';
import {dressed} from './actor.mjs';
import {setNatural} from '../src/natural.js';
import {rotation,angles,nudge,project,slopes,turn,back} from '../src/fit/camera.js';
import {SIZE,LIMIT,lattice,settle,packLattice,readLattice,weights,EYE} from '../src/fit/lattice.js';
import {over} from '../src/fit/cover.js';
import {people} from '../src/fit/people.js';
import {shiftFace} from '../src/fit/wear.js';
import {cholesky,leaning,steadySides,pack,unpack} from '../src/fit/sums.js';
import {bounds,sort,judge,doubt,arrange,check,helps} from '../src/fit/checks.js';
import {field} from '../src/fit/solve.js';
import {packFit,readFit,openFit,withFit} from '../src/fit/saved.js';
import {make,after,verify} from '../src/fit/engine.js';
import {readStyle} from '../src/project.js';
import {follow,pinned} from '../src/fit/overlay.js';
import {moments,between,guide} from '../src/fit/turn.js';
// The fitting page works on the plain head. Natural teeth stand a little lower.
setNatural(false);
const sample=()=>JSON.parse(readFileSync(new URL('data/fitted-f01-render.json',import.meta.url),'utf8')).fit;
const close=(a,b,e=1e-6)=>assert.ok(Math.abs(a-b)<e,a+' '+b);
// A smooth uneven shape: the nose forward, one cheek out, the chin to one side.
const uneven=()=>{const v=Array(SIZE).fill(0);for(let j=0;j<19;j++)for(let i=0;i<17;i++){const n=3*(j*17+i),b=(p,q,w)=>Math.exp(-((i-p)**2+(j-q)**2)/w);v[n]=2*b(8,15,5);v[n+1]=.5*b(5,9,6);v[n+2]=4*b(8,11,4)-2*b(11,11,5)}return settle(v)};

test('angles of a head turn survive the way there and back',()=>{
 for(const [y,p,r] of [[0,0,0],[45,8,-6],[-58,-10,9]]){const a=angles(rotation(y,p,r));close(a.yaw,y);close(a.pitch,p);close(a.roll,r)}
 const nose=turn(rotation(45,10,0),[0,0,1]);assert.ok(nose[0]>.6&&nose[1]>.1);
 const R=rotation(30,5,3);back(R,turn(R,[1,2,3])).forEach((v,i)=>close(v,i+1));
});
test('the slopes of the camera are the measured ones',()=>{
 const R=rotation(38,-7,5),v=[25,-40,55],far=420,s=slopes(R,far,v),h=1e-4,at=project(R,far,v);
 for(let k=0;k<3;k++){
  const moved=project(R,far,v.map((x,i)=>x+(i===k?h:0))),spun=project(nudge(R,[0,1,2].map(i=>i===k?h:0)),far,v);
  for(const c of [0,1]){close((moved[c]-at[c])/h,s.move[k][c],1e-4);close((spun[c]-at[c])/h,s.spin[k][c],2e-2)}
 }
 const away=project(R,far*Math.exp(h),v);for(const c of [0,1])close((away[c]-at[c])/h,s.far[c],1e-2);
});
test('the solver of the sums is right, and the leaning is even',()=>{
 const n=9,A=new Float64Array(n*n),x=Array.from({length:n},(_,i)=>Math.sin(i+1)),M=Array.from({length:n*n},(_,i)=>Math.sin(i*i+i));
 for(let i=0;i<n;i++)for(let j=0;j<n;j++){let s=i===j?1:0;for(let k=0;k<n;k++)s+=M[i*n+k]*M[j*n+k];A[i*n+j]=s}
 const b=Float64Array.from({length:n},(_,i)=>x.reduce((s,v,j)=>s+v*A[i*n+j],0));cholesky(A,b,n).forEach((v,i)=>close(v,x[i],1e-8));
 const P=leaning(2,{waves:[[4,45]],even:.6,depth:1.2,nose:2}),m=SIZE/3,flip=i=>Math.floor(i/17)*17+16-i%17;
 for(const [i,j] of [[3,40],[170,171],[100,300]])close(P[i*m+j],P[flip(i)*m+flip(j)],1e-4*Math.abs(P[i*m+i]));
});
test('chance differences between left and right go, clear ones stay',()=>{
 const flip=i=>Math.floor(i/17)*17+16-i%17,odd=v=>Math.hypot(...v.map((x,n)=>{const i=Math.floor(n/3),k=n%3;return (x-(k?1:-1)*v[3*flip(i)+k])/2})),make=size=>settle(Array.from({length:SIZE},(_,n)=>{const i=Math.floor(n/3),x=i%17-8,y=Math.floor(i/17)-9;return n%3===2?3*Math.exp(-(x*x+y*y)/20)+size*Math.sin(x*.9)*Math.cos(y*.7):0}));
 const little=steadySides(make(.5),1.1),clear=steadySides(make(4),1.1);
 assert.ok(little.keep<.2&&odd(little.values)<.3*odd(make(.5)),'little '+little.keep);assert.ok(clear.keep>.9&&odd(clear.values)>.85*odd(make(4)),'clear '+clear.keep);
 assert.ok(Math.abs(little.values[3*(9*17+8)+2]-3)<.11,'the even part stays');assert.deepEqual(steadySides(settle(Array(SIZE).fill(0)),1.1).values,settle(Array(SIZE).fill(0)));
});
test('the free shape is saved small and read strictly',()=>{
 const v=uneven(),text=packLattice(v);assert.equal(text.length,1292);readLattice(text).forEach((x,i)=>close(x,v[i],1e-9));
 assert.ok(Math.max(...settle([99,-99]).map(Math.abs))<=LIMIT);
 const far=new Uint8Array(SIZE);far[7]=127;const min=new Uint8Array(SIZE);min[7]=128;
 for(const bad of [null,5,{},'',text.slice(4),text+'AAAA','*'+text.slice(1),text.slice(0,-4)+'A===',btoa(String.fromCharCode(...far)),btoa(String.fromCharCode(...min)),'A'.repeat(1e6)])assert.throws(()=>readLattice(bad),/Invalid face fit/);
});
test('the free shape leaves the neck, the back of the head and the eyeballs alone',()=>{
 for(const p of [[0,116,60],[30,120,40],[60,0,-50],[0,-104,60]])assert.equal(weights(...p).length,0,p.join());
 const f=lattice(Array(SIZE).fill(LIMIT));
 for(const s of [-1,1])for(const n of [[0,0,1],[.6,.3,.74],[-.5,-.6,.62]]){const p=[s*EYE[0]+12*n[0],EYE[1]+12*n[1],EYE[2]+12*n[2]],d=f(...p);assert.ok(Math.abs(d[0]*n[0]+d[1]*n[1]+d[2]*n[2])<.1,'off the eyeball')}
 assert.ok(f(0,20,140).every(v=>Math.abs(v-LIMIT)<1e-6));
});
test('without the free shape a saved face is as before',()=>{
 const fit=readFit(sample()),row=openFit(sample());assert.ok(!('views' in fit)&&!('views' in row.c));assert.deepEqual(packFit(row,sample().strength),fit);
 // All zeros are no change either.
 const c=row.c,free=field({...c,views:Array(SIZE).fill(0)}),plain=field(c);
 for(const p of [[0,20,140],[25,-10,120],[-60,60,60],[0,100,100]])for(const name of ['mesh_head','mesh_teeth','mesh_brows-x'])assert.deepEqual(free(...p,name),plain(...p,name));
});
test('the free shape goes through a file, and a version that does not know it reads the rest',()=>{
 const row=openFit(sample());row.c.views=uneven();const fit=packFit(row,.8),again=JSON.parse(JSON.stringify(fit));
 assert.deepEqual(readFit(again),fit);openFit(fit).c.views.forEach((v,i)=>close(v,row.c.views[i],1e-9));
 // Everything else stands where it always stood, so an older page takes the file and leaves this one field away.
 const {views,...rest}=fit;assert.deepEqual(readFit(rest),rest);assert.deepEqual(rest,{...readFit(sample()),strength:.8});
 assert.deepEqual(readFit({...again,views:{...views,more:1}}).views,views);
 assert.deepEqual(readStyle({fit:again},'c06').fit,fit,'a project keeps it');
 // Whether the depth is a usual one from people.js or from three photos goes along: only the first needs that credit in GLB and VRM.
 assert.ok(!('usual' in openFit(fit))&&!('usual' in views));const deep=packFit({...row,usual:true},.8);assert.equal(deep.views.usual,true);assert.equal(openFit(readFit(deep)).usual,true);
 assert.deepEqual(packFit(openFit(deep),.8),deep);assert.throws(()=>readFit({...deep,views:{...deep.views,usual:'yes'}}),/Invalid face fit/);
 for(const bad of [undefined,null,1,{},{v:2,shape:views.shape},{v:1},{v:1,shape:views.shape.slice(4)}])assert.throws(()=>readFit({...again,views:bad}),/Invalid face fit/);
});
test('the editor wears the head of the fitting page, on the neck and without folds',async()=>{
 const row=openFit(sample()),place=(a,id)=>a.model.children.find(o=>o.name.startsWith('mesh_'+id)).geometry.attributes.position.array,page=await make(false);
 const gap=(a,b)=>{assert.equal(a.length,b.length);let d=0;for(let i=0;i<a.length;i++)d=Math.max(d,Math.abs(a[i]-b[i])*1000);return d};
 after(page,row,1,false);const simple=place(page,'head').slice();
 row.c.views=uneven();const fit=packFit(row,1);after(page,openFit(fit),1,false);
 const g=verify(page);assert.ok(g.valid&&!g.flips&&!g.seam,JSON.stringify(g));assert.ok(gap(simple,place(page,'head'))>2);
 const worn=await dressed('c06.glb',withFit({},fit));worn.fit({});
 for(const id of ['head','brows-','lashes-','tongue','teeth'])assert.ok(gap(place(page,id),place(worn,id))<.002,id);
 worn.dispose();page.dispose();
});
test('hair goes along with a forehead that comes forward, on the page and in the editor',async()=>{
 const hair=a=>a.model.children.find(o=>o.name.startsWith('mesh_hair-')).geometry.attributes.position.array.slice(),views=uneven().fill(0),row=openFit(sample());
 for(let r=2;r<7;r++)for(let c=0;c<17;c++)views[3*(r*17+c)+2]=5;
 const show=async views=>{row.c.views=views;const fit=packFit(row,1),page=await make(false),worn=await dressed('c06.glb',withFit({},fit));after(page,openFit(fit),1);worn.fit({});const got=[hair(page),hair(worn),page.eye];worn.dispose();page.dispose();return got};
 const [plain,plainWorn,eye]=await show(undefined),[moved,movedWorn]=await show(views);let front=0;
 for(let i=0;i<plain.length;i+=3){
  assert.ok(Math.abs(moved[i+2]-movedWorn[i+2])<2e-5&&Math.abs(plain[i+2]-plainWorn[i+2])<2e-5);
  if(plain[i+2]>.1&&plain[i+1]-eye>.045&&plain[i+1]-eye<.065){front++;assert.ok(moved[i+2]-plain[i+2]>.003,'left behind at '+plain.slice(i,i+3))}
 }
 assert.ok(front>20,'points '+front);
});
// Which points of the skin lie under the hair, and which ones have come through it: the hair that lay over them now lies closely under them.
const under=a=>{const [skin,hair]=['mesh_head','mesh_hair-'].map(n=>a.model.children.find(o=>o.name.startsWith(n)).geometry),copy=k=>Float32Array.from(skin.attributes[k].array);return {skin:copy('position'),normal:copy('normal'),hair:Float32Array.from(hair.attributes.position.array),index:hair.index.array}};
const came=(before,now,eye)=>{
 const ids=(s,normal)=>new Set(over(s.hair,s.index,s.skin.slice(),normal,eye).points.map(p=>p[0])),was=ids(before,before.normal),still=ids(now,before.normal),out=[];
 for(const i of was)if(!still.has(i)&&!(before.skin[i+2]>.095&&Math.abs(before.skin[i])<.052)){
  // From a little outside back to the skin.
  const n=[0,1,2].map(k=>before.normal[i+k]),from=[0,1,2].map(k=>now.skin[i+k]);let near=1;
  for(let t=0;t<now.index.length;t+=3){const [a,b,c]=[0,1,2].map(q=>[0,1,2].map(k=>now.hair[3*now.index[t+q]+k])),e=b.map((v,k)=>v-a[k]),f=c.map((v,k)=>v-a[k]),h=[n[1]*f[2]-n[2]*f[1],n[2]*f[0]-n[0]*f[2],n[0]*f[1]-n[1]*f[0]],d=e[0]*h[0]+e[1]*h[1]+e[2]*h[2];if(Math.abs(d)<1e-14)continue;
   const s=from.map((v,k)=>v-a[k]),u=(s[0]*h[0]+s[1]*h[1]+s[2]*h[2])/d,q=[s[1]*e[2]-s[2]*e[1],s[2]*e[0]-s[0]*e[2],s[0]*e[1]-s[1]*e[0]],v=(n[0]*q[0]+n[1]*q[1]+n[2]*q[2])/d;if(u<0||v<0||u+v>1)continue;const r=(f[0]*q[0]+f[1]*q[1]+f[2]*q[2])/d;if(r<0)near=Math.min(near,-r)}
  if(near<.012)out.push(from.map((v,k)=>Math.round(1000*(v-(k===1?eye:0)))).join('/'));
 }
 return {hidden:was.size,out};
};
test('no skin comes through the hair: behind the ears with a ponytail and short hair, at the ears and temples with long hair',async()=>{
 const wide=Array(SIZE).fill(0);for(let j=0;j<19;j++)for(let i=0;i<17;i++)wide[3*(j*17+i)]=Math.sign(i-8)*5*Math.min(1,Math.abs(i-8)/4);
 const usual=settle(people().mean),simple=openFit(sample());simple.hair.length=.5;
 for(const [pulled,views,arc,least] of [[true,usual,0,300],[true,wide,3,300],[false,usual,0,600],[false,wide,4,600]]){
  const row=structuredClone({c:simple.c,hair:{...simple.hair,pulled,valid:true},appearance:simple.appearance,ref:simple.ref});row.c.arc=row.c.arc.map(v=>Math.min(6,v+arc));
  const page=await make(pulled),plain=under(page);row.c.views=views;after(page,row,1);assert.ok(verify(page).valid);
  const got=came(plain,under(page),page.eye);assert.ok(got.hidden>least,'points under the hair '+got.hidden);assert.deepEqual(got.out,[],pulled?'ponytail':'long hair');
  // The editor shows the same hair, and with other haircuts nothing comes out that the face without the free shape keeps under them.
  const fit=packFit(row,1),worn=await dressed('c06.glb',withFit({},fit));worn.fit({});const a=under(page).hair,b=under(worn).hair;let gap=0;assert.equal(a.length,b.length);for(let i=0;i<a.length;i++)gap=Math.max(gap,Math.abs(a[i]-b[i]));assert.ok(gap<1e-4,'gap '+gap);worn.dispose();
  if(!pulled&&!arc)for(const haircut of ['short02','bob01','curls-short']){const {views:_,...first}=fit,bare=await dressed('c06.glb',{...withFit({},first),haircut});bare.fit({});const other=await dressed('c06.glb',{...withFit({},fit),haircut});other.fit({});const got=came(under(bare),under(other),page.eye);assert.deepEqual(got.out,[],haircut);bare.dispose();other.dispose()}
  page.dispose();
 }
});
test('light heads, as on phones: the scalp above the forehead stays under the coarse long hair of a fitted face',async()=>{
 const a=await dressed('c06-lite.glb',{haircut:'long01'});a.fit({});const plain=under(a),eyes=a.model.getObjectByName('mesh_eyes').geometry.boundingBox,eye=(eyes.min.y+eyes.max.y)/2;a.dispose();
 // How far the nearest sheet of hair lies over a point of the skin, in millimetres. Others farther out do not count: they have gaps between their strands.
 const sheet=(s,i)=>{let best=99;const from=new Vector3().fromArray(s.skin,i),n=new Vector3().fromArray(plain.normal,i),ray=new Ray(),hit=new Vector3(),at=k=>new Vector3().fromArray(s.hair,3*s.index[k]);
  for(let t=0;t<s.index.length;t+=3)for(const way of [1,-1])if(ray.set(from,n.clone().multiplyScalar(way)).intersectTriangle(at(t),at(t+1),at(t+2),false,hit)){const d=1000*way*hit.distanceTo(from);if(Math.abs(d)<Math.abs(best))best=d}
  return best};
 const high=over(plain.hair,plain.index,plain.skin.slice(),plain.normal,eye).points.map(p=>p[0]).filter(i=>plain.skin[i+1]>eye+.052&&plain.skin[i+2]>.06&&sheet(plain,i)>0);assert.ok(high.length>25,'points '+high.length);
 const forward=settle(Array.from({length:SIZE},(_,n)=>n%3===2&&n>=3*34&&n<3*136?6:0));
 for(const valid of [true,false])for(const [name,views] of [['without the free shape',null],['one photo',settle(people().mean)],['a forehead that comes forward',forward]]){
  const row=openFit(sample());row.hair.valid=valid;if(views)row.c.views=views;const fit=packFit(row,1);fit.look.enabled=false;
  const b=await dressed('c06-lite.glb',{...withFit({},fit),haircut:'long01'});b.fit({});const now=under(b),out=high.map(i=>[i/3,sheet(now,i)]).filter(([,d])=>d<0&&d>-12);
  assert.deepEqual(out,[],name+(valid?'':', hair not seen in the photo'));b.dispose();
 }
});
test('the free shape comes on top of a jaw that was kept from the simple fit',()=>{
 // One point at the edge of the jaw. `retain` pulls it to the simple fit; the free shape must not be lost there, and without it the face is the published one.
 const at=[.055,1.52,.06],c={...sample().shape,retain:1,retainCore:0},basic=[3,1,0],views=Array(SIZE).fill(2),move=c=>{const p=at.slice();shiftFace('mesh_head',p,at,1.6,c,1,basic);return p.map((v,i)=>(v-at[i])*1000)};
 const plain=move(c),both=move({...c,views}),d=lattice(views)(55,80,60);
 close(both[0]-plain[0],d[0],1e-6);close(both[1]-plain[1],-d[1],1e-6);close(both[2]-plain[2],d[2],1e-6);assert.ok(Math.abs(d[0])>1);
});
test('the photos are put in order and wrong ones are named',()=>{
 const good={faces:1,yaw:0,pitch:0,roll:0,size:600,inside:.3,light:130,clipped:0,sharp:.6,mouth:0,smile:0,eyes:.1},p=(yaw,more)=>({...good,yaw,...more});
 assert.deepEqual(sort([p(-38),p(3),p(35)]),{order:[1,2,0],stop:[],warn:[]});assert.deepEqual(sort([p(3)]).order,[0]);
 assert.match(sort([p(0),{faces:0},{faces:2}]).stop.join(),/Photo 2: no face.*Photo 3: there is more/);
 assert.match(sort([p(0),p(30),p(42)]).stop[0],/same side/);assert.match(sort([p(0),p(30)]).stop[0],/or three/);
 assert.deepEqual(judge([p(2),p(35),p(-38)]),{stop:[],warn:[]});
 const says=(change,what,kind='stop')=>assert.match(judge([p(2),p(35),p(-38,change)])[kind].join(),what);
 says({yaw:-8},/not turned enough: about 8/);says({yaw:-80},/turned too far/);says({sharp:.05},/blurred/);says({light:9},/too dark/);says({light:16},/rather dark/,'warn');assert.deepEqual(judge([p(2,{light:24,clipped:.4}),p(35,{light:30}),p(-38,{light:28})]),{stop:[],warn:[]},'very dark skin in ordinary light');says({light:250},/too bright/);says({mouth:.9},/open mouth/);says({size:90},/too small/);says({inside:-.2},/cuts off/);
 says({eyes:.9},/closed or narrow eyes/,'warn');says({smile:.8},/another expression/,'warn');
 const v=(yaw,miss=.8,far=900)=>({yaw,miss,far});assert.deepEqual(doubt([v(0),v(45),v(-45)]),{stop:[],warn:[]});
 assert.match(doubt([v(0),v(45),{...v(-45),mouth:2.5}]).warn.join(),/turned to the right shows another expression/);
 assert.match(doubt([v(0),v(45,bounds.miss+1),v(-45)]).stop[0],/do not fit one face/);assert.match(doubt([v(0,1,300),v(20),v(-45)]).warn.join(),/only 20 degrees.*30 cm/);
});
const at=(yaw,more={})=>({faces:1,yaw,size:300,inside:.1,sharp:.5,light:120,clipped:0,mouth:.02,smile:0,eyes:.1,pitch:0,...more});
test('each photo comes to its place by its angle, whatever place it was given to',()=>{
 assert.deepEqual(arrange([at(-41),at(2),at(37)]),[1,2,0]);
 assert.deepEqual([...arrange([at(-41)],'left')],[undefined,undefined,0]);
 assert.equal(arrange([at(-41)],'left',[false,false,true])[1],0,'a full place is not overwritten by surprise');
 assert.equal(arrange([at(11)],'left')[1],0,'turned too little is still meant as the side');
 assert.equal(arrange([{faces:0}],'right')[2],0);assert.equal(arrange([{faces:0}],undefined,[true])[1],0);
 assert.deepEqual(arrange([at(3),at(60),at(36),at(-20),at(-44)]),[0,2,4]);
 // A mirrored selfie: both turned photos show one side. The second one stays in sight in the empty place, but never takes a full one.
 assert.deepEqual(arrange([at(2),at(37),at(30)]),[0,1,2]);assert.deepEqual(arrange([at(-36),at(-22),at(1)]),[2,1,0]);
 assert.deepEqual([...arrange([at(2),at(37),at(30)],undefined,[true,false,true])],[0,1]);assert.deepEqual([...arrange([at(2),at(37),at(9)])],[0,1]);
});
test('a slow turn gives the calm view nearest to each angle',()=>{
 const all=Array.from({length:41},(_,i)=>at(-60+3*i,{time:i}));all[20].eyes=.9;const found=moments(all),got=found.map(p=>p.yaw);
 assert.ok(Math.abs(got[0])<=3&&got[0]!==0);assert.ok(Math.abs(got[1]-38)<3&&Math.abs(got[2]+38)<3);
 assert.equal(moments(all.filter(p=>p.yaw>-10))[2],undefined);
 assert.deepEqual(between(all,found).map(p=>Math.round(Math.abs(p.yaw)/3)),[7,7]);assert.ok(helps(at(21),at(0))&&helps(at(-21),at(0))&&!helps(at(21,{sharp:.1}),at(0)));
});
test('the camera leads through the turn, one step after the other',()=>{
 const says=(now,...yaws)=>guide(now,[0,1,2].map(i=>yaws[i]===undefined?undefined:at(yaws[i])));
 assert.match(says({faces:0}).text,/Show one face/);assert.match(says(at(20)).text,/straight/);assert.match(says(at(0),2).text,/one side/);
 assert.match(says(at(30),2,36).text,/other side/);const all=says(at(-37),2,36,-37);assert.match(all.text,/hold still/);assert.equal(all.share,1);
 assert.ok(says(at(-20),2,36,-20).share<1,'not turned far enough yet');assert.match(says(at(0,{light:5})).text,/More light/);assert.match(says(at(0,{size:60})).text,/closer/);
});
test('a dragged point takes only its near neighbours along',()=>{
 const v={marks:[[0,0],[6,0],[40,0],[2,2]],skin:[[1,0],[6,0],[40,0],[2,2]],front:[true,true,true,false],places:['a','b','c','d'],on:{s:2,x:10,y:20}},to=follow(v,new Map([[0,[4,0]]]));
 assert.deepEqual(to.get(0),[4,0,1]);assert.ok(to.get(1)[0]>6&&to.get(1)[0]<10);assert.ok(!to.has(2)&&!to.has(3));
 assert.deepEqual(pinned(v,0,4,0,1),[20,20,1,'a']);assert.equal(follow(v,new Map()).size,0);
});
test('settings go into the sums and come out again, inside their limits',()=>{
 const c={...sample().shape,views:uneven()},v=pack(c),d=unpack(v);assert.equal(v.length,25+SIZE);for(const k of ['chin','nose','lid'])close(d[k],c[k]);c.arc.forEach((x,i)=>close(d.arc[i],x));d.views.forEach((x,i)=>close(x,c.views[i]));
 v.fill(1e3);const most=unpack(v);assert.ok(most.nose<10&&most.views.every(x=>x===LIMIT));
});
test('photos stay in the page: no code of it sends or keeps them',()=>{
 const code=Object.fromEntries(readdirSync(new URL('../src/fit/',import.meta.url)).map(f=>[f,readFileSync(new URL('../src/fit/'+f,import.meta.url),'utf8').replace(/\/\/ .*$/gm,'')]));
 const uses=what=>Object.keys(code).filter(f=>what.test(code[f]));
 assert.deepEqual(uses(/\bfetch\(/),['worker.js'],'only the two models');assert.equal(code['worker.js'].match(/\bfetch\(/g).length,1);assert.match(code['worker.js'],/fetch\('https:\/\/storage\.googleapis\.com\/mediapipe-models\/'\+path,\{\s*integrity:/);
 assert.deepEqual(uses(/XMLHttpRequest|sendBeacon|WebSocket|EventSource|RTCPeer|indexedDB|caches\.|showSaveFilePicker|MediaRecorder|sessionStorage|document\.cookie/),[]);
 // The device keeps the settings of the face and the language, never a picture.
 assert.deepEqual(uses(/localStorage/),['app.js','words.js']);assert.equal(code['app.js'].match(/localStorage/g).length,1);assert.match(code['app.js'],/localStorage\.setItem\('look-c06',JSON\.stringify\(style\)\)/);
 const page=readFileSync(new URL('../web/fit.html',import.meta.url),'utf8');assert.match(page,/connect-src 'self' blob: data: https:\/\/storage\.googleapis\.com;/);assert.match(page,/never leave this device and are never saved/);
 const row=openFit(sample());row.c.views=uneven();row.photos=[{photo:0,pose:{},marks:[[1,2]]}];row.ref.canvas={secret:1};
 assert.deepEqual(Object.keys(packFit(row,1)).sort(),['basic','colors','hair','look','shape','strength','v','views']);
});
