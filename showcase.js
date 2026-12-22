const $ = id => document.getElementById(id);
const stage = $('screen'), video = $('reel'), spin = $('spin'), range = $('scrub');
const clips = ['Catwalk', 'Shopping Cart', 'Arms Hip Hop', 'Running Man', 'Samba', 'Belly Dance'];
const buttons = clips.map((name, i) => {
  const button = document.createElement('button');
  button.innerHTML = '<b>0' + (i + 1) + '</b>' + name;
  button.setAttribute('aria-pressed', 'false');
  button.onclick = () => play(i);
  $('clips').append(button);
  return button;
});
const sheets = new Map();
let angle = 0, watching = false, loop = -1, drag, request = 0;
const note = $('note').textContent;
function turn(n) {
  angle = ((n % 48) + 48) % 48;
  range.value = angle;
  range.setAttribute('aria-valuetext', angle * 7.5 + ' degrees');
  $('readout').textContent = angle * 7.5 + '°';
  const group = Math.floor(angle / 12);
  if (!sheets.has(group)) {
    if (sheets.size >= 2) sheets.delete(sheets.keys().next().value);
    const img = new Image();
    img.onload = () => { if (!watching && Math.floor(angle/12) === group) turn(angle); };
    img.onerror = () => {
      if (sheets.get(group) !== img) return;
      sheets.delete(group);
      if (!watching && Math.floor(angle/12) === group) $('note').textContent = 'Turn view unavailable. Try again or open the video.';
    };
    img.src = 'turn-' + group + '.webp';
    sheets.set(group, img);
  }
  const img = sheets.get(group);
  if (!img.naturalWidth || !img.complete) return;
  const ctx = spin.getContext('2d'), tile = angle % 12;
  ctx.clearRect(0, 0, 720, 900);
  ctx.drawImage(img, (tile%4)*720, Math.floor(tile/4)*900, 720, 900, 0, 0, 720, 900);
  spin.hidden = false;
  $('cover').hidden = true;
}
function viewMovie(on) {
  watching = on;
  drag = null;
  stage.classList.toggle('playback', on);
  $('orbit').hidden = $('pause').hidden = video.hidden = !on;
  spin.hidden = true;
  $('hint').hidden = on;
  $('cover').hidden = on;
  range.max = on ? 1200 : 47;
  range.setAttribute('aria-label', on ? 'Video timeline' : 'Viewing angle');
  $('back').setAttribute('aria-label', on ? 'Previous clip' : 'Previous angle');
  $('next').setAttribute('aria-label', on ? 'Next clip' : 'Next angle');
  buttons.forEach((button,i) => button.setAttribute('aria-pressed', String(on && i === loop)));
  $('note').textContent = on ? (loop < 0 ? 'Select a clip to loop it. Press 360° to turn A06.' : 'Looping ' + clips[loop] + '. Press 360° to turn A06.') : note;
}
function orbit() {
  ++request;
  video.pause();
  viewMovie(false);
  $('mode').textContent = '360° VIEW';
  turn(angle);
  transport();
}
function transport() {
  const active = watching && !video.paused;
  $('pause').textContent = active ? 'Ⅱ' : '▶';
  $('pause').setAttribute('aria-label', active ? 'Pause' : 'Play');
  $('playReel').innerHTML = active && loop < 0 ? 'Ⅱ &nbsp; Pause <span>0:12</span>' :
    watching && loop < 0 && !video.ended ? '▶ &nbsp; Resume <span>0:12</span>' : '▶ &nbsp; Play all <span>0:12</span>';
}
function clock() {
  if (!watching) return;
  const t = video.currentTime;
  range.value = Math.round(t * 100);
  range.setAttribute('aria-valuetext', t.toFixed(1) + ' seconds');
  $('mode').textContent = clips[Math.min(5, Math.floor(t / 2))].toUpperCase();
  $('readout').textContent = t.toFixed(1) + ' s';
}
function progress() {
  if (!watching || video.paused) return;
  if (loop >= 0 && video.currentTime >= 2 * (loop + 1)) video.currentTime = loop * 2;
  clock();
  raf = requestAnimationFrame(progress);
}
async function play(which, at = Math.max(0, 2*which)) {
  const id = ++request;
  loop = which;
  viewMovie(true);
  video.currentTime = at;
  clock();
  try { await video.play(); }
  catch {
    if (id !== request) return;
    orbit();
    $('note').textContent = 'Playback unavailable. Try the Open video link below.';
  }
}
let raf;
video.onplay = () => {
  transport();
  cancelAnimationFrame(raf);
  raf = requestAnimationFrame(progress);
};
video.onpause = transport;
video.onended = () => {
  if (watching && loop >= 0) play(loop);
  else { clock(); transport(); }
};
$('playReel').onclick = () => {
  if (!watching || loop >= 0 || video.ended) play(-1);
  else if (video.paused) play(-1,video.currentTime);
  else { ++request; video.pause(); }
};
$('orbit').onclick = orbit;
$('pause').onclick = () => {
  if (video.paused) play(loop, video.ended ? Math.max(0,loop*2) : video.currentTime);
  else { ++request; video.pause(); }
};
$('back').onclick = () => step(-1);
$('next').onclick = () => step(1);
function step(n) {
  if (watching) play((Math.min(5, Math.floor(video.currentTime/2))+n+6)%6);
  else turn(angle+n);
}
range.oninput = () => {
  if (!watching) return turn(Number(range.value));
  loop = -1;
  viewMovie(true);
  video.currentTime = range.value / 100;
  clock(); transport();
};
stage.onpointerdown = e => {
  if (watching || !e.isPrimary || e.button !== 0) return;
  drag = { x:e.clientX, angle, id:e.pointerId };
  stage.setPointerCapture(e.pointerId);
};
stage.onpointermove = e => {
  if (drag?.id === e.pointerId) turn(drag.angle + Math.round(48*(drag.x-e.clientX)/stage.clientWidth));
};
stage.ondragstart = () => false;
stage.onlostpointercapture = () => { drag = null; };
orbit();
