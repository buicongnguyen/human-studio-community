const el=id=>document.getElementById(id);
try{document.body.classList.toggle('light',localStorage.theme==='light')}catch{}
el('theme').onclick=()=>{
 const light=document.body.classList.toggle('light');
 try{localStorage.theme=light?'light':'dark'}catch{}
};
el('focus').onclick=()=>{
 const focus=document.body.classList.toggle('focus');
 el('focus').textContent=focus?'Exit':'Focus';
};
el('share').onclick=async()=>{
 const url=new URL(location.pathname,location.href);
 url.hash=window.publicView?.()||'';
 try{await navigator.clipboard.writeText(url.href);el('share').textContent='Copied';
 setTimeout(()=>el('share').textContent='Share',1600)}
 catch{prompt('Copy public view (no edits)',url.href)}
};
document.addEventListener('keydown',e=>{
 if(e.key==='Escape'&&document.body.classList.contains('focus'))el('focus').click();
 if(e.code==='Space'&&e.target===document.body){
   e.preventDefault();
   (el('play')||(!el('pause').hidden?el('pause'):el('playReel'))).click();
 }
});
