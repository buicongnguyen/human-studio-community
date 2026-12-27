/* Human Studio Community · © 2026 Bui Cong Nguyen · SolluxLabs.com
 * SPDX-License-Identifier: MPL-2.0 */
// A small film: two to four people, grown-ups and children, talk in a room.
import * as T from 'three';
import {children,adults,child,adult} from './people.js';
import {costumes} from '../costumes.js';
import {freeView} from './view.js';
import {room} from './room.js';
import {FEEL,between,smooth,timeline,moment,soundsOf,mouthOf,glances,loudness,readStory,attention,PLACES,MOST,LEAST} from './script.js';
import {living,blinkAt,accentAt} from '../mouth.js';
import {onNatural,builtWith} from '../natural.js';
import {onDetail,judge} from '../detail.js';
import {Stopped} from '../change.js';
import {whenLeft,unload} from '../leave.js';
import {drawn,drawsWith,ready} from '../renderer.js';

const $=id=>document.getElementById(id),stage=$('stage'),canvas=$('view');
const STORY={people:[{id:'c06',dress:''},{id:'k04f',dress:''}],lines:[
 {who:1,text:'Mom, can we bake cookies today?',feel:'happy'},{who:0,text:'Of course! What shape would you like?',feel:'happy'},
 {who:1,text:'A really big star, for Grandma!',feel:'surprised'},{who:0,text:'She will love it. Let us start together.',feel:'calm'}]};
let story=structuredClone(STORY);
try{const kept=localStorage.getItem('hs-story');if(kept)story=readStory(JSON.parse(kept),STORY)}catch{}
const isChild=id=>children.some(c=>c.id===id),nameOf=id=>[...adults,...children].find(p=>p.id===id).label;
// The character list opens the story with one of the children.
{const id=new URLSearchParams(location.search).get('child');if(isChild(id))(story.people.find(p=>isChild(p.id))??story.people.at(-1)).id=id}
// From here on a line knows its person, not a number, so that people can come and go.
const people=story.people;for(const l of story.lines)l.who=people[l.who];
const keep=()=>{try{localStorage.setItem('hs-story',JSON.stringify({people:people.map(({id,dress})=>({id,dress})),lines:story.lines.map(({who,text,feel})=>({who:people.indexOf(who),text,feel}))}))}catch{}};
const say=text=>{$('status').textContent=text};

const renderer=drawsWith(new T.WebGLRenderer({canvas,antialias:true,powerPreference:'high-performance'}));
const STOPPED='The 3D view stopped. Reload the page.';
// Own voices are nowhere else, so the story stays in the page, and only the people go.
whenLeft(renderer,{free(){if(recorder)stop.cancel=true;stop();for(const p of people){p.wanted=null;leave(p)}unload(scene)},again(){for(const p of people)cast(p)},failed(){say(STOPPED)}});
renderer.shadowMap.enabled=true;renderer.shadowMap.type=T.PCFShadowMap;renderer.toneMapping=T.NoToneMapping;
const scene=new T.Scene(),cam=new T.PerspectiveCamera(30,16/9,.05,40);scene.background=new T.Color(0xe9dfd0);scene.add(room());
let plan=timeline(story.lines),t=0,playing=false,recorder=null,voice=null,last=0,hold=0;

// ---- People
const whole=()=>people.every(p=>p.actor);
// Everybody looks at the others, so new people need a second look.
whole.key=()=>people.map(p=>p.actor.root.id).join();
function arrange(){for(const [i,p] of people.entries()){const [x,z,turn]=PLACES[people.length][i];if(p.actor){p.actor.root.position.set(x,0,z);p.actor.root.rotation.y=turn}}}
async function cast(p){
 const mine=p.wanted=Symbol();stage.dataset.busy='';$('play').disabled=$('save').disabled=true;
 try{
  const next=await (isChild(p.id)?child:adult)(p.id,p.dress,{wanted:()=>p.wanted===mine});
  if(p.wanted===mine)await ready(next,scene);
  if(p.wanted!==mine||!people.includes(p)){next.dispose();return}
  leave(p);p.actor=next;p.eye??=new T.Vector3();scene.add(next.root);
  // Somebody else may be missing, and the page still has to say so.
  if(people.every(q=>q.actor||q.wanted))say('');
  next.complete?.().then(some=>{if(!some||p.actor!==next)return;if(!playing)draw();
   // How long one of them takes on this device. The room is drawn with everybody in it.
   judge(()=>{if(p.actor!==next||!whole()||recorder)return false;t+=1/30;draw();t-=1/30;drawn(renderer)},{after(){if(!playing)draw()}})});
 }catch(e){if(!(e instanceof Stopped))console.error(e);if(p.wanted===mine)say('This person could not load. Check the connection and choose again.')}
 finally{if(p.wanted===mine)p.wanted=null;settle()}
}
// The switches for natural movement and for detail are in the Studio. If that is open beside this page, the grown-ups follow.
const again=()=>{for(const p of people)if(p.actor?.studio&&p.actor.studio.builtWith!==builtWith())cast(p)};onNatural(again);onDetail(again);
// Who could not come without a connection.
addEventListener('online',()=>{for(const p of people)if(!p.actor&&!p.wanted)cast(p)});
function leave(p){if(!p.actor)return;p.actor.root.removeFromParent();p.actor.dispose();p.actor=null}
// Ready when everybody is there.
function settle(){
 arrange();
 if(!people.some(p=>p.wanted)){delete stage.dataset.busy;$('play').disabled=$('save').disabled=!whole()}
 draw();
}
// ---- One picture of the film
const goal={at:new T.Vector3(),to:new T.Vector3()},now={at:new T.Vector3(),to:new T.Vector3()};let shown='';
const aim=new T.Vector3(),page=document.documentElement.lang.slice(0,2);
function actors(time){
 const m=moment(plan,time),line=plan.rows[m.line];
 for(const [i,who] of people.entries()){
  const a=who.actor;let talk=0,at=0;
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
  const eyes=attention(plan.rows,people,who,time),point=aim.copy(eyes.before.eye).lerp(eyes.now.eye,eyes.part);point.y-=.045*life.nod;point.x+=.012*life.sway;
  const gesture=isChild(who.id)?'Talk':'Explain';
  a.pose({list:[['Listen',1-talk*.92,time*.8+i*1.7],[gesture,talk*.92,at+.4+i]],time,face,point,glance:glances(time,i),amount:.8});
  a.hair(time,playing);
 }
 for(const p of people)p.eye.copy(p.actor.eyes());
 return m;
}
function camera(shot,cut){
 if(shot==='own'){shown=shot;view.place();return}
 const wide=cam.aspect>1.2,high=people.map(p=>p.eye.y),mid=(Math.max(...high)+Math.min(...high))/2;
 if(shot.eye){
  const a=shot.eye,b=attention(plan.rows,people,shot,t).now.eye.clone(),side=b.x>a.x?1:-1,far=wide?1.55:1.85;
  b.x=a.x+side*Math.min(.85,Math.abs(b.x-a.x));
  // Near the line between the two, on the height of the speaker.
  goal.at.set(a.x+(b.x-a.x)*.62,a.y+(b.y-a.y)*.2+.02,a.z+far);goal.to.set(a.x+side*.03,a.y-.07,a.z);
 }else{
  // More people need more room from side to side.
  const half=PLACES[people.length].at(-1)[0]+(shot==='wide'?.75:.6),far=Math.max((shot==='wide'?3.9:2.9)*(wide?1:Math.min(2,1.25/cam.aspect)),people.length>2?half/(Math.tan(cam.fov*Math.PI/360)*cam.aspect)+.4:0);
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
 if(!whole())return;
 const m=actors(t);if(actors.known!==whole.key()){actors.known=whole.key();actors(t)}
 const chosen=$('shot').value;camera(chosen==='auto'?m.shot:people[chosen]??chosen,!playing);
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
const PITCH={k04f:1.75,k04m:1.65,k07f:1.55,k07m:1.45,k11f:1.35,k11m:1.2};
const languageOf=text=>/[가-힣]/.test(text)?'ko':/[ぁ-んァ-ン]/.test(text)?'ja':/[\u4e00-\u9fff]/.test(text)?'zh':/[ăâđêôơưạảấầẩẫậắằẳẵặẹẻẽếềểễệỉịọỏốồổỗộớờởỡợụủứừửữựỳỵỷỹ]/i.test(text)?'vi':'en';
const speech=globalThis.speechSynthesis;speech?.getVoices();
function speak(row,late){
 quiet();
 if(row.voice){const s=sound().createBufferSource();s.buffer=row.voice.buffer;s.connect(audio.destination);if(recorder?.sink)s.connect(recorder.sink);s.start(0,Math.max(0,late));voice={stop(){try{s.stop()}catch{}},busy:()=>false};return}
 // A voice of the browser cannot be heard by the recorder, and it cannot start in the middle.
 if(!speech||!$('voices').checked||late>.4||recorder)return;
 const u=new SpeechSynthesisUtterance(row.text),lang=languageOf(row.text),id=row.who.id,list=speech.getVoices().filter(v=>v.lang.toLowerCase().startsWith(lang)),male=!!adults.find(a=>a.id===id)?.man;
 u.lang=list[0]?.lang||lang;u.voice=list.find(v=>male?/david|mark|male|guy|daniel|nam/i.test(v.name)&&!/female/i.test(v.name):/zira|female|jenny|aria|samantha|an\b/i.test(v.name))||list[0]||null;
 u.pitch=PITCH[id]??(male?.72:1.08);u.rate=1;let busy=true;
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
const groups=[['Women',adults.filter(a=>!a.man)],['Men',adults.filter(a=>a.man)],['Girls',children.filter(c=>c.girl)],['Boys',children.filter(c=>!c.girl)]];
const title=p=>(people.indexOf(p)+1)+' · '+nameOf(p.id);
function pick(list,value,label,then){
 const el=document.createElement('select');el.setAttribute('aria-label',label);
 for(const [name,items] of list){const to=name?el.appendChild(Object.assign(document.createElement('optgroup'),{label:name})):el;for(const {id,label} of items)to.append(new Option(label,id))}
 el.value=value;el.onchange=()=>then(el.value);return el;
}
const clothes=[['',[{id:'',label:'Everyday clothes'},...Object.entries(costumes).map(([id,c])=>({id,label:c.label}))]]];
function showPeople(){
 $('cast').replaceChildren(...people.map((p,i)=>{
  const row=document.createElement('div'),n=document.createElement('b');row.className='person';n.textContent=i+1;
  row.append(n,pick(groups,p.id,'Person '+(i+1),v=>{stop();p.id=v;keep();names();cast(p)}),pick(clothes,p.dress,'Clothes of person '+(i+1),v=>{stop();p.dress=v;keep();cast(p)}));
  const out=document.createElement('button');out.textContent='×';out.setAttribute('aria-label','Remove person '+(i+1));out.disabled=people.length<=LEAST.people;out.onclick=()=>remove(p);row.append(out);return row;
 }));
 $('addPerson').hidden=people.length>=MOST.people;names();
}
// The camera menu and the lines call everybody by number and name.
function names(){
 const old=$('shot').value;
 $('shot').replaceChildren(new Option('Changes with the speaker','auto'),new Option('Whole room','wide'),new Option('Everybody','together'),...people.map((p,i)=>new Option(title(p),i)),new Option('My own view','own'));
 $('shot').value=old;if(!$('shot').value)$('shot').value='auto';
 document.querySelectorAll('.says').forEach((el,i)=>{el.replaceChildren(...people.map((p,k)=>new Option(title(p),k)));el.value=people.indexOf(story.lines[i].who)});
}
$('addPerson').onclick=()=>{
 stop();const used=people.map(p=>p.id),next=['m01','k07m','c08','k11f'].find(id=>!used.includes(id));
 const p={id:next,dress:''};people.push(p);
 // The new one says something, too.
 if(story.lines.length<MOST.lines)story.lines.push({who:p,text:people.length>3?'And I will bring the chocolate!':'Wait for me, I want to help!',feel:'happy'});
 showLines();showPeople();replan();keep();cast(p);
};
function remove(p){
 stop();const i=people.indexOf(p);people.splice(i,1);leave(p);p.wanted=null;
 // What this person said goes, too. A story keeps at least one line.
 const left=story.lines.filter(l=>l.who!==p);if(!left.length){left.push(story.lines[0]);left[0].who=people[0]}
 story.lines=left;showLines();showPeople();replan();keep();settle();
}
function replan(){plan=timeline(story.lines);t=Math.min(t,plan.seconds)}
const FEELINGS={calm:'Calm',happy:'Happy',surprised:'Surprised',worried:'Worried'};
function changed(){replan();keep();draw()}
let mic;
async function useSound(line,data,mark){
 const buffer=await sound().decodeAudioData(data);
 if(buffer.duration>30)throw Error('Use a voice of up to 30 seconds.');
 if(buffer.duration<.2)throw Error('This recording is too short.');
 line.voice={buffer,seconds:buffer.duration,curve:loudness(buffer.getChannelData(0),buffer.sampleRate)};changed();mark();
}
function showLines(){
 mic?.stop();$('lines').replaceChildren(...story.lines.map(lineRow));$('addLine').hidden=story.lines.length>=MOST.lines;names();
}
$('addLine').onclick=()=>{
 stop();const last=story.lines.at(-1).who,next=people[(people.indexOf(last)+1)%people.length];
 story.lines.push({who:next,text:'',feel:'calm'});showLines();changed();$('lines').lastElementChild.querySelector('input').focus();
};
function lineRow(line,i){
 const el=$('lineOf').content.firstElementChild.cloneNode(true),q=s=>el.querySelector(s);
 const says=q('.says'),text=q('input[type=text]'),feel=q('.feel'),file=q('input[type=file]'),talk=q('.record'),load=q('.file'),drop=q('.drop'),note=q('small');
 text.value=line.text;text.setAttribute('aria-label','Line '+(i+1));says.setAttribute('aria-label','Who says line '+(i+1));says.onchange=()=>{line.who=people[says.value];changed()};
 const cut=q('.cut');cut.setAttribute('aria-label','Remove line '+(i+1));cut.disabled=story.lines.length<=LEAST.lines;cut.onclick=()=>{stop();story.lines.splice(story.lines.indexOf(line),1);showLines();changed()};
 feel.setAttribute('aria-label','Feeling of line '+(i+1));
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
 mark();return el;
}
$('reset').onclick=()=>{stop();try{localStorage.removeItem('hs-story')}catch{}location.reload()};
$('voices').parentElement.hidden=!speech;
canvas.addEventListener('webglcontextlost',e=>{e.preventDefault();stop();say(STOPPED)});
canvas.addEventListener('webglcontextrestored',()=>{say('');draw()});
// For checks: put the film at one moment.
window.story={at(time){stop();t=time;now.to.copy(goal.to);draw();draw()},plan:()=>plan,people};
showPeople();showLines();await Promise.all(people.map(cast));size();draw();window.story.ready=true;
