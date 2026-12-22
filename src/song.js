// An original vowel melody. The audio and the mouth envelope share a score.
const notes=[60,64,67,69,67,64,62,0,62,65,69,72,71,67,64,0,69,67,64,60,62,64,67,0,65,64,62,59,60,60,60,0];
export const length=notes.length*.4;
export function score(t){
 const i=Math.floor(t/.4),u=t/.4-i;
 const note=notes[i];
 const open=note?Math.min(1,u*9,(1-u)*5):0;
 return {note,open,round:i%3===1?open:0};
}
export function curve(track,t){
 const f=t*track.fps,i=Math.floor(f),a=f-i;
 const at=v=>((v?.[i]||0)*(1-a)+(v?.[i+1]||0)*a)/track.scale;
 return {open:at(track.open),round:at(track.pucker)};
}
export function validateTrack(x){
 const valid=v=>Array.isArray(v)&&v.length===x.open.length&&v.every(n=>Number.isFinite(n)&&n>=0&&n<=x.scale);
 if(!Number.isFinite(x?.fps)||x.fps<=0||x.fps>240||!Number.isFinite(x.scale)||x.scale<=0||
    !x.open?.length||!valid(x.open)||(x.pucker!=null&&!valid(x.pucker)))throw Error('Invalid mouth track');
 return x;
}
function melody(){
 const rate=22050,n=Math.round(rate*length),bytes=new ArrayBuffer(44+n*2),v=new DataView(bytes);
 const tag=(k,s)=>[...s].forEach((c,i)=>v.setUint8(k+i,c.charCodeAt(0)));
 tag(0,'RIFF');v.setUint32(4,36+n*2,true);tag(8,'WAVEfmt ');v.setUint32(16,16,true);
 v.setUint16(20,1,true);v.setUint16(22,1,true);v.setUint32(24,rate,true);
 v.setUint32(28,2*rate,true);v.setUint16(32,2,true);v.setUint16(34,16,true);
 tag(36,'data');v.setUint32(40,n*2,true);
 let phase=0;
 for(let i=0;i<n;i++){
  const t=i/rate,{note,open,round}=score(t);
  const hz=440*2**((note-69)/12);
  phase+=2*Math.PI*hz*(1+.005*Math.sin(32*t))/rate;
  let voice=0;
  for(let h=1;h<=11;h++){
   const f=hz*h,peak=(center,w)=>Math.exp(-(((f-center)/w)**2));
   const gain=.65/h+peak(round?410:800,155)*.51+peak(round?850:1280,205)*.27+peak(2700,260)*.09;
   voice+=gain*Math.sin(phase*h);
  }
  v.setInt16(44+i*2,Math.round(15000*open*Math.tanh(voice)),true);
 }
 return new Blob([bytes],{type:'audio/wav'});
}
export function singer($,draw,stop,message,restore){
 const audio=$('music');
 let ctx,meter,bins,track,demo=false,active=false,frame,url,level=0,serial=0;
 function sample(){
  const t=audio.currentTime;
  let mouth;
  if(demo)mouth=score(t);
  else if(track)mouth=curve(track,t);
  else{
   meter.getByteFrequencyData(bins);
   let power=0,count=0;
   for(let i=1;i<bins.length;i++){
    const hz=i*ctx.sampleRate/meter.fftSize;
    if(hz>3400)break;
    if(hz>260){power+=bins[i]**2;count++}
   }
   const next=Math.max(0,Math.min(1,(Math.sqrt(power/count)-43)/105));
   level+=(next-level)*(next>level ? .8 : .42);
   mouth={open:level,round:0};
  }
  return {t,...mouth};
 }
 function paint(){
  cancelAnimationFrame(frame);
  if(!active)return;
  draw();
  if(!audio.paused)frame=requestAnimationFrame(paint);
 }
 function close(){
  ++serial;
  active=false;audio.pause();cancelAnimationFrame(frame);
  $('songBar').hidden=true;$('play').parentElement.hidden=false;
  if(url){audio.removeAttribute('src');audio.load();URL.revokeObjectURL(url);url=null}
  restore();
 }
 function start(file,timing){
  stop();close();
  demo=!file;track=null;level=0;
  const id=serial;
  if(timing&&timing.size<3000000)timing.text().then(s=>{
   if(id!==serial)return;
   track=validateTrack(JSON.parse(s));message('Using vocal timing · '+file.name);
  }).catch(()=>{if(id===serial)message('Invalid timing · using sound level instead.')});
  try{
   if(!ctx){
    ctx=new AudioContext();
    meter=ctx.createAnalyser();meter.fftSize=1024;meter.smoothingTimeConstant=.38;
    bins=new Uint8Array(meter.frequencyBinCount);
    ctx.createMediaElementSource(audio).connect(meter).connect(ctx.destination);
   }
   ctx.resume().catch(()=>{if(id===serial)message('Tap play to enable sound.')});
   active=true;
   $('play').parentElement.hidden=true;$('songBar').hidden=false;
   url=URL.createObjectURL(file||melody());audio.src=url;
   message(demo?'Studio vocalise · synthesized vowels':'Sound-reactive · '+file.name);
   audio.play().catch(()=>{if(id===serial)message('Tap play or choose a supported audio file.')});
  }catch{close();message('Audio unavailable in this browser.')}
 }
 audio.onplay=()=>{ctx?.resume();paint()};
 audio.onpause=audio.onseeked=paint;
 audio.onerror=()=>{if(active){close();message('Could not play this audio. Try MP3 or WAV.')}};
 $('songEnd').onclick=close;
 $('songDemo').onclick=()=>start();
 $('songPick').onclick=()=>$('songFile').click();
 $('songFile').onchange=e=>{
  const files=[...e.target.files];e.target.value='';
  const file=files.find(f=>/\.(mp3|wav|m4a|ogg|aac|flac)$/i.test(f.name));
  if(!file)return message('Choose an audio file with optional matching .mouth.json.');
  const name=file.name.replace(/\.[^.]+$/,'.mouth.json');
  start(file,files.find(f=>f.name===name));
 };
 return {get active(){return active},sample,close,pause:()=>audio.pause(),
  toggle:()=>audio.paused?audio.play().catch(()=>message('Tap play to resume.')):audio.pause()};
}
