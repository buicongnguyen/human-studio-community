/* Human Studio Community · © 2026 Bui Cong Nguyen · SolluxLabs.com
 * SPDX-License-Identifier: MPL-2.0 */
// A small film: a parent and a child talk in a room.
import * as T from 'three';
import {children,parents,child,parent} from './people.js';
import {costumes} from '../costumes.js';
import {freeView} from './view.js';
import {room} from './room.js';
import {FEEL,between,smooth,timeline,moment,soundsOf,mouthOf,glances,loudness,readStory} from './script.js';
import {living,blinkAt,accentAt} from '../mouth.js';

const $=id=>document.getElementById(id),stage=$('stage'),canvas=$('view');
const STORY={parent:'c06',child:'k04f',dress:['',''],lines:[
 {who:'child',text:'Mom, can we bake cookies today?',feel:'happy'},{who:'parent',text:'Of course! What shape would you like?',feel:'happy'},
 {who:'child',text:'A really big star, for Grandma!',feel:'surprised'},{who:'parent',text:'She will love it. Let us start together.',feel:'calm'}]};
let story=structuredClone(STORY);
try{const kept=localStorage.getItem('hs-story');if(kept)story=readStory(JSON.parse(kept),STORY)}catch{}
// The character list opens the story with one of the children.
{const child=new URLSearchParams(location.search).get('child');if(children.some(c=>c.id===child))story.child=child}
const keep=()=>{try{localStorage.setItem('hs-story',JSON.stringify({...story,lines:story.lines.map(({who,text,feel})=>({who,text,feel}))}))}catch{}};
const say=text=>{$('status').textContent=text};

const renderer=new T.WebGLRenderer({canvas,antialias:true,powerPreference:'high-performance'});
renderer.shadowMap.enabled=true;renderer.shadowMap.type=T.PCFShadowMap;renderer.toneMapping=T.NoToneMapping;
const scene=new T.Scene(),cam=new T.PerspectiveCamera(30,16/9,.05,40);scene.background=new T.Color(0xe9dfd0);scene.add(room());
const people={};let plan=timeline(story.lines),t=0,playing=false,recorder=null,voice=null,last=0,hold=0,ticket=0;

// ---- People
const spot={parent:[-.42,.02,.2],child:[.38,.2,-.16]};
async function cast(who){
 const mine=++ticket,i=who==='parent'?0:1,id=story[who],dress=story.dress[i];stage.dataset.busy='';$('play').disabled=$('save').disabled=true;
 (cast.latest??={})[who]=mine;
 try{
  const next=await (who==='parent'?parent:child)(id,dress);
  if(cast.latest[who]!==mine){next.dispose();return}
  if(people[who]){people[who].root.removeFromParent();people[who].dispose()}
  const [x,z,turn]=spot[who];next.root.position.set(x,0,z);next.root.rotation.y=turn;people[who]=next;scene.add(next.root);say('');
 }catch(e){console.error(e);if(cast.latest[who]===mine)say('This person could not load. Check the connection and choose again.')}
 finally{if(cast.latest[who]===mine)delete cast.latest[who];if(!Object.keys(cast.latest).length&&people.parent&&people.child){delete stage.dataset.busy;$('play').disabled=$('save').disabled=false}draw()}
}
// ---- One picture of the film
const eye={parent:new T.Vector3(),child:new T.Vector3()},goal={at:new T.Vector3(),to:new T.Vector3()},now={at:new T.Vector3(),to:new T.Vector3()};let shown='';
const aim=new T.Vector3(),page=document.documentElement.lang.slice(0,2);
function actors(time){
 const m=moment(plan,time),line=plan.rows[m.line];
 for(const [i,who] of ['parent','child'].entries()){
  const a=people[who];if(!a)continue;
  const other=who==='parent'?'child':'parent';let talk=0,at=0;
  for(const r of plan.rows)if(r.who===who){const w=smooth((time-r.start+.25)/.5)*smooth((r.start+r.seconds+.35-time)/.6);if(w>talk){talk=w;at=time-r.start}}
  const speaking=line?.who===who,since=line?time-line.start:0;
  // The voice of the browser tells its place in the words. Without that, a line that takes longer starts again.
  const said=speaking&&(heardWord&&voice?since+(hold?hold-line.seconds:0)+heardWord.shift:hold?hold%line.seconds:since);
  const mouth=speaking?mouthOf(line,said,page):{},life=accentAt(speaking?soundsOf(line,page).words??[]:[],said||0);
  // The face keeps the feeling of the last line of this person, and answers the other one a little.
  const mine=plan.rows.filter(r=>r.who===who&&time>=r.start-.25),own=mine.at(-1),ease=(r,feel)=>between(FEEL.calm,FEEL[feel],smooth((time-r.start+.25)/.5));
  const mood=own?between(FEEL[mine.at(-2)?.feel||'calm'],FEEL[own.feel],smooth((time-own.start+.25)/.5)):FEEL.calm;
  const reply=line&&!speaking?ease(line,line.feel):FEEL.calm,part=(k,x,y)=>Math.min(1,mood[k]*x+reply[k]*y);
  const face=living({mouth,smile:part('smile',.8,.22),brow:part('brow',.85,.2)+.3*life.brow,wide:part('wide',.9,.2),worry:part('worry',.85,.25),blink:blinkAt(time,i)});
  // The head nods a little on some words. The eyes never rest quite on one place.
  const point=people[other]&&aim.copy(eye[other]);if(point){point.y-=.045*life.nod;point.x+=.012*life.sway}
  const gesture=who==='parent'?'Explain':'Talk';
  a.pose({list:[['Listen',1-talk*.92,time*.8+i*1.7],[gesture,talk*.92,at+.4+i]],time,face,point,glance:glances(time,i),amount:.8});
  a.hair(time,playing);
 }
 for(const who in people)eye[who].copy(people[who].eyes());
 return m;
}
function camera(shot,cut){
 if(shot==='own'){shown=shot;view.place();return}
 const p=eye.parent,c=eye.child,wide=cam.aspect>1.2,mid=(p.y+c.y)/2;
 if(shot==='parent'||shot==='child'){
  const a=eye[shot],b=eye[shot==='parent'?'child':'parent'],side=shot==='parent'?1:-1,far=wide?1.55:1.85;
  // Near the line between the two, on the height of the speaker.
  goal.at.set(a.x+(b.x-a.x)*.62,a.y+(b.y-a.y)*.2+.02,a.z+far);goal.to.set(a.x+side*.03,a.y-.07,a.z);
 }else{
  const far=(shot==='wide'?3.9:2.9)*(wide?1:Math.min(2,1.25/cam.aspect));
  goal.at.set(shot==='wide'?.35:-.05,mid+(shot==='wide'?.25:.1),far);goal.to.set(0,shot==='wide'?mid-.38:mid-.22,0);
 }
 if(cut||shot!==shown){now.at.copy(goal.at);now.to.copy(goal.to);shown=shot}
 // A slow push towards the people keeps a still shot alive.
 const push=1-.035*smooth((t%6)/6)*Number(playing);
 cam.position.copy(now.to).add(goal.at.clone().sub(goal.to).multiplyScalar(push));now.to.lerp(goal.to,.08);cam.lookAt(now.to);view.from(now.to);
}
// The first drag takes the camera from where it is. Another choice in the menu gives it back to the film.
const view=freeView(cam,canvas,()=>{$('shot').value='own'},()=>{if(!playing)draw()});
function draw(){
 if(!people.parent||!people.child)return;
 const m=actors(t);actors.first??=(actors(t),1);camera($('shot').value==='auto'?m.shot:$('shot').value,!playing);
 renderer.render(scene,cam);
 const line=plan.rows[m.line];caption(line&&$('captions').checked?line:null);
 $('time').value=Math.round(t/plan.seconds*1000);$('clock').textContent=t.toFixed(1)+' / '+plan.seconds.toFixed(1)+' s';
 document.querySelectorAll('.line').forEach((el,i)=>el.classList.toggle('now',i===m.line&&playing));
 if(recorder)film(line);
}
let captionText;
function caption(line){const text=line?.text||'';if(text===captionText)return;captionText=text;$('caption').hidden=!text;$('caption').textContent=text}
function size(){
 const w=stage.clientWidth,h=stage.clientHeight;if(!w||recorder)return;
 renderer.setPixelRatio(Math.min(devicePixelRatio,matchMedia('(pointer:coarse)').matches?1.75:2));renderer.setSize(w,h,false);cam.aspect=w/h;cam.updateProjectionMatrix();draw();
}
new ResizeObserver(size).observe(stage);

// ---- Voices
let audio,heardWord=null;const sound=()=>{audio??=new AudioContext();audio.resume();return audio};
const PITCH={c06:1.08,m01:.72,k04f:1.75,k04m:1.65,k07f:1.55,k07m:1.45,k11f:1.35,k11m:1.2};
const languageOf=text=>/[가-힣]/.test(text)?'ko':/[ぁ-んァ-ン]/.test(text)?'ja':/[\u4e00-\u9fff]/.test(text)?'zh':/[ăâđêôơưạảấầẩẫậắằẳẵặẹẻẽếềểễệỉịọỏốồổỗộớờởỡợụủứừửữựỳỵỷỹ]/i.test(text)?'vi':'en';
const speech=globalThis.speechSynthesis;speech?.getVoices();
function speak(row,late){
 quiet();
 if(row.voice){const s=sound().createBufferSource();s.buffer=row.voice.buffer;s.connect(audio.destination);if(recorder?.sink)s.connect(recorder.sink);s.start(0,Math.max(0,late));voice={stop(){try{s.stop()}catch{}},busy:()=>false};return}
 // A voice of the browser cannot be heard by the recorder, and it cannot start in the middle.
 if(!speech||!$('voices').checked||late>.4||recorder)return;
 const u=new SpeechSynthesisUtterance(row.text),lang=languageOf(row.text),id=story[row.who],list=speech.getVoices().filter(v=>v.lang.toLowerCase().startsWith(lang)),male=id==='m01';
 u.lang=list[0]?.lang||lang;u.voice=list.find(v=>male?/david|mark|male|guy|daniel|nam/i.test(v.name)&&!/female/i.test(v.name):/zira|female|jenny|aria|samantha|an\b/i.test(v.name))||list[0]||null;
 u.pitch=PITCH[id];u.rate=1;let busy=true;
 u.onboundary=e=>{
  if(!busy||voice?.said!==u||e.name==='sentence')return;
  const word=soundsOf(row,page).words?.findLast(w=>w.c<=e.charIndex);if(word)heardWord={shift:word.t-(t-row.start+(hold?hold-row.seconds:0))};
 };u.onend=u.onerror=()=>{busy=false};
 speech.speak(u);voice={said:u,stop(){busy=false;speech.cancel()},busy:()=>busy&&speech.speaking};
}
function quiet(){voice?.stop();voice=null;heardWord=null}
let started=-1;
function tick(stamp){
 if(!playing)return;
 const dt=Math.min(.1,(stamp-last)/1000);last=stamp;
 const before=plan.rows.findIndex(r=>t>=r.start&&t<r.start+r.seconds);
 // Wait for a spoken line that takes longer than expected, but not for ever.
 if(before>=0&&voice?.busy()&&t+dt>=plan.rows[before].start+plan.rows[before].seconds&&hold<7){hold=(hold||plan.rows[before].seconds)+dt}
 else{t+=dt;hold=0}
 const row=plan.rows.findIndex(r=>t>=r.start&&t<r.start+r.seconds);
 if(row>=0&&row!==started){started=row;speak(plan.rows[row],t-plan.rows[row].start)}
 if(t>=plan.seconds){t=plan.seconds;draw();stop();t=0;if(!stop.saving)draw();return}
 draw();requestAnimationFrame(tick);
}
function play(){if(playing||$('play').disabled)return;if(t>=plan.seconds-.05)t=0;playing=true;started=-1;hold=0;$('play').textContent='Pause';last=performance.now();requestAnimationFrame(tick)}
function stop(){playing=false;quiet();hold=0;$('play').textContent='Play';recorder?.finish()}
$('play').onclick=()=>playing?stop():play();
$('time').oninput=()=>{if(recorder)return;if(playing)stop();t=$('time').value/1000*plan.seconds;draw()};
$('shot').onchange=draw;$('captions').onchange=()=>{captionText=null;draw()};$('voices').onchange=()=>{if(!$('voices').checked&&speech)speech.cancel()};

// ---- Save the film. The caption is drawn into every picture.
function film(line){
 const {pen,flat}=recorder,{width:w,height:h}=flat;pen.drawImage(canvas,0,0,w,h);
 if(!line||!$('captions').checked)return;
 let px=Math.round(h*.042);pen.font=`600 ${px}px system-ui`;pen.textAlign='center';pen.textBaseline='middle';
 const rows=[''];for(const word of line.text.split(/\s+/)){const next=(rows.at(-1)+' '+word).trim();if(pen.measureText(next).width>w*.84&&rows.at(-1))rows.push(word);else rows[rows.length-1]=next}
 const wide=Math.max(...rows.map(r=>pen.measureText(r).width))+px*1.4,high=rows.length*px*1.35+px*.6,y=h-px*1.2-high;
 pen.fillStyle='#101318cc';pen.beginPath();pen.roundRect((w-wide)/2,y,wide,high,px*.5);pen.fill();pen.fillStyle='#fff';rows.forEach((r,i)=>pen.fillText(r,w/2,y+px*.98+i*px*1.35));
}
const canFilm=!!window.MediaRecorder&&!!canvas.captureStream;$('save').hidden=!canFilm;
$('save').onclick=()=>{
 if(recorder){stop.cancel=true;stop();return}
 stop();quiet();
 const flat=document.createElement('canvas');flat.width=1280;flat.height=720;
 const pen=flat.getContext('2d'),stream=flat.captureStream(30),hasVoice=story.lines.some(l=>l.voice);let sink;
 if(hasVoice){sink=sound().createMediaStreamDestination();stream.addTrack(sink.stream.getAudioTracks()[0])}
 const type=(hasVoice?['video/mp4;codecs=avc1.42E01F,mp4a.40.2','video/webm;codecs=vp8,opus']:['video/mp4;codecs=avc1.42E01F','video/webm;codecs=vp8']).concat('video/webm').find(m=>MediaRecorder.isTypeSupported(m)),chunks=[];
 const machine=new MediaRecorder(stream,{...type&&{mimeType:type},videoBitsPerSecond:6e6});
 const fixed=[cam.aspect];renderer.setPixelRatio(1);renderer.setSize(1280,720,false);cam.aspect=16/9;cam.updateProjectionMatrix();
 machine.ondataavailable=e=>{if(e.data.size)chunks.push(e.data)};
 machine.onstop=()=>{
  stream.getTracks().forEach(s=>s.stop());const cancelled=stop.cancel;stop.cancel=false;
  if(cancelled||!chunks.length)return say('Video stopped. Nothing was saved.');
  const ext=machine.mimeType.includes('mp4')?'mp4':'webm',a=document.createElement('a');a.href=URL.createObjectURL(new Blob(chunks,{type:machine.mimeType}));a.download='family-story.'+ext;a.click();setTimeout(()=>URL.revokeObjectURL(a.href),6e4);
  say('Video saved · '+ext.toUpperCase()+(hasVoice?'':' · without sound. Add your own voices to hear them in the video.'));
 };
 recorder={pen,flat,sink,finish(){recorder=null;stop.saving=false;$('save').textContent='Save video';document.body.classList.remove('filming');if(machine.state!=='inactive')setTimeout(()=>machine.stop(),120);cam.aspect=fixed[0];size()}};
 $('save').textContent='Stop';document.body.classList.add('filming');say('Recording. Keep this tab open.');t=0;machine.start(1000);play();
};
document.addEventListener('visibilitychange',()=>{if(document.hidden&&playing){if(recorder)stop.cancel=true;stop()}});

// ---- Controls
for(const [id,list] of [['parent',parents],['child',children]]){for(const p of list)$(id).add(new Option(p.label,p.id));$(id).value=story[id];$(id).onchange=()=>{stop();story[id]=$(id).value;keep();cast(id)}}
for(const [i,id] of ['dressParent','dressChild'].entries()){$(id).add(new Option('Everyday clothes',''));for(const [k,c] of Object.entries(costumes))$(id).add(new Option(c.label,k));$(id).value=story.dress[i];$(id).onchange=()=>{stop();story.dress[i]=$(id).value;keep();cast(i?'child':'parent')}}
const FEELINGS={calm:'Calm',happy:'Happy',surprised:'Surprised',worried:'Worried'};
function changed(){plan=timeline(story.lines);t=Math.min(t,plan.seconds);keep();draw()}
let mic;
async function useSound(line,data,mark){
 const buffer=await sound().decodeAudioData(data);
 if(buffer.duration>30)throw Error('Use a voice of up to 30 seconds.');
 if(buffer.duration<.2)throw Error('This recording is too short.');
 line.voice={buffer,seconds:buffer.duration,curve:loudness(buffer.getChannelData(0),buffer.sampleRate)};changed();mark();
}
story.lines.forEach((line,i)=>{
 const el=$('lineOf').content.firstElementChild.cloneNode(true),q=s=>el.querySelector(s),name=line.who==='parent'?'Parent':'Child';
 q('b').textContent=(i+1)+' · '+name;const text=q('input[type=text]'),feel=q('select'),file=q('input[type=file]'),talk=q('.record'),load=q('.file'),drop=q('.drop'),note=q('small');
 text.value=line.text;text.setAttribute('aria-label',name+' says');feel.setAttribute('aria-label','Feeling of line '+(i+1));
 for(const [k,v] of Object.entries(FEELINGS))feel.add(new Option(v,k));feel.value=line.feel;
 const mark=()=>{drop.hidden=!line.voice;note.textContent=line.voice?'Own voice · '+line.voice.seconds.toFixed(1)+' s':''};
 text.oninput=()=>{line.text=text.value;changed()};feel.onchange=()=>{line.feel=feel.value;changed()};
 text.onfocus=()=>{if(!playing&&!recorder){t=plan.rows[i].start+plan.rows[i].seconds*.4;draw()}};
 load.onclick=()=>file.click();
 file.onchange=async()=>{const f=file.files[0];file.value='';if(!f)return;stop();try{if(f.size>2e7)throw Error('Use a file of up to 20 MB.');await useSound(line,await f.arrayBuffer(),mark);say('')}catch(e){say(e.name==='EncodingError'?'This file has no sound the browser can read.':e.message)}};
 drop.onclick=()=>{stop();delete line.voice;changed();mark()};
 talk.hidden=!navigator.mediaDevices?.getUserMedia||!window.MediaRecorder;
 talk.onclick=async()=>{
  if(mic){mic.stop();return}
  stop();talk.disabled=true;
  try{
   const stream=await navigator.mediaDevices.getUserMedia({audio:true}),m=new MediaRecorder(stream),parts=[];
   m.ondataavailable=e=>parts.push(e.data);const limit=setTimeout(()=>mic?.stop(),3e4);
   m.onstop=async()=>{clearTimeout(limit);mic=null;stream.getTracks().forEach(s=>s.stop());talk.textContent='Record';talk.classList.remove('on');try{await useSound(line,await new Blob(parts).arrayBuffer(),mark);say('')}catch(e){say(e.message)}};
   mic={stop(){if(m.state!=='inactive')m.stop()}};m.start();talk.textContent='Stop';talk.classList.add('on');say('Say the line, then press Stop.');
  }catch{say('The microphone is not available. Choose a sound file instead.')}
  talk.disabled=false;
 };
 mark();$('lines').append(el);
});
$('reset').onclick=()=>{stop();try{localStorage.removeItem('hs-story')}catch{}location.reload()};
$('voices').parentElement.hidden=!speech;
canvas.addEventListener('webglcontextlost',e=>{e.preventDefault();stop();say('The 3D view stopped. Reload the page.')});
// For checks: put the film at one moment.
window.story={at(time){stop();t=time;now.to.copy(goal.to);draw();draw()},plan:()=>plan,people};
await Promise.all([cast('parent'),cast('child')]);size();draw();window.story.ready=true;
