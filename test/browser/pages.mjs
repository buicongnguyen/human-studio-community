/* Human Studio Community · © 2026 Bui Cong Nguyen · SolluxLabs.com
 * SPDX-License-Identifier: MPL-2.0 */
// From one page to the next and back with the browser's own Back button. A page that is left keeps what was typed or not saved, and
// gives its people and its graphics back.
// npm run build, npm start, then: node test/browser/pages.mjs [http://127.0.0.1:4173/] [studio|clothes|story|park|rig|face]
// PLAYWRIGHT names a folder that has playwright-core. The computer needs graphics of its own.
import {createRequire} from 'node:module';import {writeFileSync} from 'node:fs';import {join} from 'node:path';
const {chromium}=createRequire((process.env.PLAYWRIGHT||process.cwd())+'/package.json')('playwright-core'),URL0=process.argv[2]||'http://127.0.0.1:4173/',only=process.argv[3];
// Playwright turns the memory of the Back button off, and does not know pages that come out of it. So the page is asked directly.
const browser=await chromium.launch({channel:'chromium',headless:true,args:['--use-angle='+(process.platform==='win32'?'d3d11':'default'),'--ignore-gpu-blocklist'],ignoreDefaultArgs:['--disable-back-forward-cache']});
let failed=0;const check=(name,ok,info='')=>{if(!ok)failed++;console.log((ok?'ok   ':'FAIL ')+name+(info===''?'':'  '+JSON.stringify(info)))},sleep=ms=>new Promise(f=>setTimeout(f,ms));
const watch=`(()=>{window.seen={hide:[],show:[],left:[],lost:0,back:0,errors:[]};
 // What the page still holds of its graphics and pictures when it comes out of the memory of the Back button, before it asks for them again.
 const own=new WeakSet(),live={Texture:0,Buffer:0,pictures:0},add=(k,v)=>{if(v){own.add(v);live[k]++}return v},end=(k,v)=>{if(v&&own.delete(v))live[k]--},G=WebGL2RenderingContext.prototype,make=createImageBitmap,close=ImageBitmap.prototype.close;
 for(const k of ['Texture','Buffer']){const a=G['create'+k],b=G['delete'+k];G['create'+k]=function(){return add(k,a.call(this))};G['delete'+k]=function(v){end(k,v);b.call(this,v)}}
 window.createImageBitmap=async(...a)=>add('pictures',await make(...a));ImageBitmap.prototype.close=function(){end('pictures',this);close.call(this)};
 addEventListener('pageshow',e=>{if(e.persisted)seen.left.push({...live});live.Texture=live.Buffer=live.pictures=0});
 addEventListener('pagehide',e=>seen.hide.push(e.persisted));addEventListener('pageshow',e=>seen.show.push(e.persisted));addEventListener('error',e=>seen.errors.push(e.message));addEventListener('unhandledrejection',e=>seen.errors.push(String(e.reason)));
 document.addEventListener('webglcontextlost',()=>seen.lost++,true);document.addEventListener('webglcontextrestored',()=>seen.back++,true)})()`;
async function open(path){
 const context=await browser.newContext({viewport:{width:1366,height:768},locale:'en-US',serviceWorkers:'block'}),p=await context.newPage(),cdp=await context.newCDPSession(p);await p.addInitScript(watch);await p.goto(URL0+path);
 const ask=async code=>{let late;const r=await Promise.race([cdp.send('Runtime.evaluate',{expression:`(async()=>{${/\breturn\b/.test(code)?code:'return '+code}})()`,awaitPromise:true,returnByValue:true}),new Promise((_,no)=>{late=setTimeout(()=>no(Error('The page stands still')),20000)})]).finally(()=>clearTimeout(late));if(r.exceptionDetails)throw Error(r.exceptionDetails.exception?.description||r.exceptionDetails.text);return r.result.value};
 const until=async(code,ms=30000)=>{for(const end=Date.now()+ms;Date.now()<end;await sleep(150))try{if(await ask(code))return true}catch{}throw Error('Waited in vain for '+code)};
 const shot=async name=>{const {data}=await cdp.send('Page.captureScreenshot',{format:'png'});if(process.env.SHOTS)writeFileSync(join(process.env.SHOTS,name+'.png'),Buffer.from(data,'base64'));return data};
 return {ask,until,shot,end:()=>context.close(),
  /** To another page of the Studio, and back again. A browser may refuse to keep a page that still downloads, and then loads it
   *  anew: `either` allows that. Says whether the page was kept. */
  async away(either=false){await this.leave();return this.back(either)},
  offline:off=>context.setOffline(off),mouse:(x,y)=>p.mouse.click(x,y),size:(width,height)=>p.setViewportSize({width,height}),
  async leave(){await ask(`window.mine='still here';location.href='motion-credits.txt?'+Date.now();return 1`).catch(()=>{});await sleep(1500)},
  async back(either=false){await ask('history.back()').catch(()=>{});await until(`window.mine==='still here'${either?`||!location.pathname.endsWith('.txt')&&document.readyState==='complete'`:''}`);return ask(`window.mine==='still here'`)}};
}
const kept=async(name,p,most=1)=>{const s=await p.ask('seen');check(name+': the page was kept, and its graphics came back',s.hide.at(-1)===true&&s.show.at(-1)===true&&s.lost===s.back&&s.back>0,s);const left=s.left.at(-1);check(name+': its people and its graphics were given back',left?.Texture<=8&&left.Buffer<=12&&left.pictures<=most,left);check(name+': no errors',!s.errors.length,s.errors)};
// How different two pictures are, in parts of a thousand. `from` and `to` name a strip that is left out. `dark` tells how much of
// that strip is nearly black in each picture.
const compare=async(p,a,b,from=0,to=0)=>p.ask(`const l=await Promise.all(${JSON.stringify([a,b])}.map(async d=>{const i=new Image();i.src='data:image/png;base64,'+d;await i.decode();const c=document.createElement('canvas');c.width=i.width;c.height=i.height;const g=c.getContext('2d');g.drawImage(i,0,0);return g.getImageData(0,0,c.width,c.height).data}));let n=0;for(let i=0;i<l[0].length;i+=4)if((i/4%innerWidth<${from}||i/4%innerWidth>=${to})&&Math.abs(l[0][i]-l[1][i])+Math.abs(l[0][i+1]-l[1][i+1])+Math.abs(l[0][i+2]-l[1][i+2])>24)n++;return n/(l[0].length/4)*1000`),
 dark=async(p,a,from,to)=>p.ask(`const i=new Image();i.src='data:image/png;base64,${a}';await i.decode();const c=document.createElement('canvas');c.width=${to-from};c.height=600;const g=c.getContext('2d');g.drawImage(i,-${from},0);const d=g.getImageData(0,0,c.width,600).data;let n=0;for(let k=0;k<d.length;k+=4)if(d[k]+d[k+1]+d[k+2]<150)n++;return n/(d.length/4)*1000`);
const ready=`!document.getElementById('play').disabled&&!document.getElementById('shot').classList.contains('waiting')&&!document.querySelector('[aria-busy=true]')&&!document.getElementById('status').textContent.endsWith('…')`;
const parts={
 async studio(){
  const p=await open('#m01');await p.until(ready);await sleep(3500);
  // Work that is saved nowhere: a face that is only a preview, a time, a pose and a camera turned by hand.
  await p.ask(`document.querySelector('[data-panel=Motion]').click();document.querySelectorAll('#fights button')[1].click();return 1`);await sleep(900);
  await p.ask(`if(document.getElementById('play').classList.contains('on'))document.getElementById('play').click();const t=document.getElementById('time');t.value=155;t.dispatchEvent(new Event('input',{bubbles:true}));const s=document.getElementById('smile');s.value=88;s.dispatchEvent(new Event('input',{bubbles:true}));return 1`);
  await sleep(1200);await p.ask(`document.getElementById('status').classList.remove('show')`);await sleep(400);const what=`[document.getElementById('time').value,document.getElementById('smile').value,document.getElementById('take').textContent,document.querySelector('#fights [aria-pressed=true]')?.textContent,document.querySelector('[data-panel][aria-pressed=true],[data-panel][aria-current]')?.dataset.panel]`;
  const before=await p.ask(what),a=await p.shot('studio-before');await p.away();await p.until(ready);await sleep(3500);
  check('studio: the preview, the time and the move are still there',JSON.stringify(await p.ask(what))===JSON.stringify(before),before);
  await p.ask(`document.getElementById('status').classList.remove('show')`);await sleep(400);const b=await p.shot('studio-after'),n=await compare(p,a,b);check('studio: the picture is the same',n<4,+n.toFixed(2)+' of 1000 points');
  await kept('studio',p);await p.away();await p.until(ready);check('studio: also a second time',await p.ask(`document.getElementById('smile').value`)==='88');await kept('studio again',p);
  // Two people.
  await p.ask(`document.querySelector('[data-panel=Character]').click();document.getElementById('compare').click();return 1`);await sleep(300);await p.until(ready);const two=await p.ask(`document.getElementById('take').textContent`);
  await p.away();await p.until(ready);check('studio: two people come back',await p.ask(`document.getElementById('take').textContent`)===two&&two.includes('/'),two);await kept('studio with two',p);
  // Somebody leaves while the next person still loads.
  await p.ask(`document.getElementById('compare').click();return 1`);await sleep(200);await p.until(ready);await p.ask(`document.querySelectorAll('#cast button')[1].click();return 1`);const same=await p.away(true);await p.until(ready);await sleep(500);
  check(same?'studio: who was still loading is there on return':'studio: the browser did not keep the page, and it opens anew',!same||/A08/.test(await p.ask(`document.getElementById('take').textContent`)),await p.ask(`document.getElementById('take').textContent`));if(same)await kept('studio while loading',p);else check('studio while loading: no errors',!(await p.ask('seen')).errors.length);await p.end();
 },
 // Clothes that are on their way, a window that gets another size, and no connection on return.
 async clothes(){
  const p=await open('#m01');await p.until(ready);await sleep(1500);const worn=`document.querySelector('#costume [aria-pressed=true]')?.textContent`;
  await p.ask(`document.querySelectorAll('#costume button:not([hidden])')[2].click();return 1`);const name=await p.ask(`document.querySelectorAll('#costume button:not([hidden])')[2].textContent`),same=await p.away(true);await p.until(ready);if(!same)await p.ask(`document.querySelectorAll('#costume button:not([hidden])')[2].click();return 1`);await p.until(worn+'==='+JSON.stringify(name));check(same?'clothes: a costume that was still loading comes on return':'clothes: the browser did not keep the page, and it opens anew',true,{name,same});
  await p.away();await p.until(ready);check('clothes: the costume stays on',await p.ask(worn)===name);await kept('clothes',p);
  await p.leave();await p.size(900,700);await p.back();await p.until(ready);await sleep(1500);const at=await p.ask(`const c=document.querySelector('#shot canvas');return [c.width/c.clientWidth,c.height/c.clientHeight]`);check('clothes: the picture fits a window of another size',Math.abs(at[0]-at[1])<.01&&at[0]>=1,at);
  await p.leave();await p.offline(true);await p.back();await p.until(`/^Could not load/.test(document.getElementById('status').textContent)`);check('clothes: without a connection the page says so',await p.ask(`document.getElementById('play').disabled`));
  // Nobody can be changed while nobody is there, but a press anywhere asks for the person again. These are presses of a real mouse.
  const press=async()=>{const at=await p.ask(`const b=document.querySelectorAll('#costume button:not([hidden])')[4];b.scrollIntoView({block:'center'});const r=b.getBoundingClientRect();return [r.left+r.width/2,r.top+r.height/2]`);await p.mouse(...at)};
  await press();await sleep(700);check('clothes: a press changes nothing while nobody is there',await p.ask(worn)===name&&await p.ask(`/^Could not load/.test(document.getElementById('status').textContent)`));
  await p.offline(false);await press();await p.until(ready);await sleep(500);check('clothes: with the connection it brings the person back, in the same costume',await p.ask(worn)===name);await kept('clothes later',p);await press();await p.until(worn+'!=='+JSON.stringify(name));check('clothes: then the same press changes the costume',true,await p.ask(worn));await p.end();
 },
 async story(){
  const p=await open('story.html');await p.until(`!document.getElementById('play').disabled`);await sleep(2500);
  // An own voice is kept in the page only.
  await p.ask(`const n=16000,b=new DataView(new ArrayBuffer(44+2*n)),w=(o,s)=>[...s].forEach((c,i)=>b.setUint8(o+i,c.charCodeAt(0)));w(0,'RIFF');b.setUint32(4,36+2*n,true);w(8,'WAVEfmt ');b.setUint32(16,16,true);b.setUint16(20,1,true);b.setUint16(22,1,true);b.setUint32(24,16000,true);b.setUint32(28,32000,true);b.setUint16(32,2,true);b.setUint16(34,16,true);w(36,'data');b.setUint32(40,2*n,true);for(let i=0;i<n;i++)b.setInt16(44+2*i,8000*Math.sin(i/9),true);
   const t=new DataTransfer();t.items.add(new File([b.buffer],'voice.wav',{type:'audio/wav'}));const f=document.querySelector('#lines input[type=file]');f.files=t.files;f.dispatchEvent(new Event('change'));return 1`);
  await p.until(`/Own voice/.test(document.querySelector('#lines small').textContent)`);const a=await p.shot('story-before');await p.away();await p.until(`!document.getElementById('play').disabled`);await sleep(2500);
  check('story: the own voice is still there',/Own voice/.test(await p.ask(`document.querySelector('#lines small').textContent`)));const n=await compare(p,a,await p.shot('story-after'));check('story: the picture is the same',n<4,+n.toFixed(2)+' of 1000 points');
  await p.ask(`document.getElementById('play').click();return 1`);await sleep(1200);check('story: the film plays',await p.ask(`document.getElementById('play').textContent==='Pause'&&+document.getElementById('time').value>0`));await kept('story',p,12);await p.end();
 },
 async park(){
  const p=await open('explore.html#c06');await p.until(`document.getElementById('tip').textContent.startsWith('WASD')`);await p.ask(`dispatchEvent(new KeyboardEvent('keydown',{code:'KeyW',key:'w',bubbles:true}));return 1`).catch(()=>{});await sleep(1500);await p.ask(`dispatchEvent(new KeyboardEvent('keyup',{code:'KeyW',key:'w'}));return 1`);await sleep(1200);
  const a=await p.shot('park-before');await p.away();await p.until(`document.getElementById('tip').textContent.startsWith('WASD')`);await sleep(7000);const b=await p.shot('park-after'),n=await compare(p,a,b,530,840),hair=[await dark(p,a,530,840),await dark(p,b,530,840)];
  // The camera follows the walker, who shifts from foot to foot all the time.
  check('park: the walk goes on from the same place',n<4,+n.toFixed(2)+' of 1000 points');check('park: the walker is there',hair[0]>40&&Math.abs(hair[1]/hair[0]-1)<.25,hair.map(v=>+v.toFixed(1)));await kept('park',p);await p.end();
 },
 async rig(){
  const p=await open('rig.html');await p.ask(`document.getElementById('play').checked&&document.getElementById('play').click();document.getElementById('demo').click();return 1`);await p.until(`/vertices/.test(document.getElementById('note').textContent)`);await sleep(600);const a=await p.shot('rig-before');await p.away();await sleep(1500);
  const n=await compare(p,a,await p.shot('rig-after'));check('rig: the model is still there',n<4&&await p.ask(`/vertices/.test(document.getElementById('note').textContent)&&!document.getElementById('save').disabled`),+n.toFixed(2)+' of 1000 points');await kept('rig',p,13);await p.end();
 },
 async face(){
  const p=await open('fit.html');await p.until(`!document.getElementById('choose').disabled`);await sleep(1500);const a=await p.shot('face-before');await p.away();await sleep(2000);const n=await compare(p,a,await p.shot('face-after'));check('face: both heads are still there',n<4,+n.toFixed(2)+' of 1000 points');await kept('face',p);await p.end();
 }
};
for(const [name,run] of Object.entries(parts))if(!only||only===name)try{await run()}catch(e){check(name+' ends',false,e.message.split('\n')[0])}
await Promise.race([browser.close(),sleep(10000)]);console.log(failed?failed+' FAILED':'all passed');process.exit(failed?1:0);
