/* Human Studio Community · Original code © 2026 Bui Cong Nguyen · SolluxLabs.com
 * SPDX-License-Identifier: MPL-2.0
 * This Source Code Form is subject to the terms of the Mozilla Public
 * License, v. 2.0. If a copy of the MPL was not distributed with this
 * file, You can obtain one at https://mozilla.org/MPL/2.0/. */
import {createServer} from 'node:http';
import {readFile} from 'node:fs/promises';
const routes={'/index.html':'text/html','/app.js':'text/javascript','/style.css':'text/css','/support.html':'text/html','/THREE-LICENSE.txt':'text/plain','/hello.json':'application/json','/listen.json':'application/json'};
Object.assign(routes,{'/shell.js':'text/javascript','/takes.webp':'image/webp','/playground.html':'text/html','/showcase.css':'text/css','/showcase.js':'text/javascript',
 '/motion.mp4':'video/mp4','/cover.webp':'image/webp','/a06-card.jpg':'image/jpeg','/GNM-LICENSE.txt':'text/plain'});
for(let n=0;n<4;n++)routes['/turn-'+n+'.webp']='image/webp';
routes['/reel.html']='text/html';
routes['/explore.html']='text/html';routes['/explore.js']='text/javascript';
for(const n of ['s06','s08','s06-lite','s08-lite','c06','c08','c06-lite','c08-lite'])routes['/'+n+'.glb']='model/gltf-binary';
for(const name of ["s06.body","s06-lite.body","s06.moves","s08.body","s08-lite.body","s08.moves","c06.body","c06-lite.body","c06.moves","c08.body","c08-lite.body","c08.moves","motion-credits.txt"])routes['/'+name]=name.endsWith('.txt')?'text/plain':'application/octet-stream';
routes['/editor.css']='text/css';
routes['/good-morning-little-village.m4a']='audio/mp4';
routes['/good-morning-little-village.mouth.json']='application/json';
routes['/good-morning-little-village.lyrics.json']='application/json';
for(const doc of ["LICENSE","ASSET_LICENSE.md","MUSIC_LICENSE.md","EXPORT_LICENSE.md","THIRD_PARTY_NOTICES.md"])routes['/'+doc]='text/plain';
const port=Number(process.env.PORT||4173);
createServer(async(req,res)=>{
 const url=req.url.split('?')[0],path=url==='/'?'/index.html':url;
 if(!Object.hasOwn(routes,path)){res.writeHead(404);return res.end()}
 try{
  const content=await readFile(new URL('./site'+path,import.meta.url));
  const headers={'Content-Type':routes[path]+(routes[path].startsWith('text/')?'; charset=utf-8':''),
    'X-Content-Type-Options':'nosniff','Content-Length':content.length};
  if(path==='/motion.mp4'||path.endsWith('.m4a')){
    headers['Accept-Ranges']='bytes';
    const part=/^bytes=(\d+)-(\d*)$/.exec(req.headers.range||'');
    if(part){
      const start=Number(part[1]),end=Math.min(Number(part[2]||content.length),content.length-1);
      if(start>end){res.writeHead(416,{'Content-Range':'bytes */'+content.length});return res.end()}
      res.writeHead(206,{...headers,'Content-Range':'bytes '+start+'-'+end+'/'+content.length,'Content-Length':end-start+1});
      return res.end(content.subarray(start,end+1));
    }
  }
  res.writeHead(200,headers);res.end(content);
 }catch{res.writeHead(500);res.end('Run npm run build first.')}
}).listen(port,'127.0.0.1',()=>console.log('http://127.0.0.1:'+port));
