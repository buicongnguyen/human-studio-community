/* Human Studio Community · Original code © 2026 Bui Cong Nguyen · SolluxLabs.com
 * SPDX-License-Identifier: MPL-2.0
 * This Source Code Form is subject to the terms of the Mozilla Public
 * License, v. 2.0. If a copy of the MPL was not distributed with this
 * file, You can obtain one at https://mozilla.org/MPL/2.0/. */
import {assets,storyFiles} from './src/catalog.js';
import {createServer} from 'node:http';
import {readFile} from 'node:fs/promises';
import {pathToFileURL} from 'node:url';
const routes={'/index.html':'text/html','/app.js':'text/javascript','/hair-worker.js':'text/javascript','/style.css':'text/css','/support.html':'text/html','/THREE-LICENSE.txt':'text/plain','/hello.json':'application/json','/listen.json':'application/json'};
Object.assign(routes,{'/shell.js':'text/javascript','/takes.webp':'image/webp','/cast.webp':'image/webp','/kids.webp':'image/webp','/playground.html':'text/html','/showcase.css':'text/css','/showcase.js':'text/javascript',
 '/motion.mp4':'video/mp4','/cover.webp':'image/webp','/a06-card.jpg':'image/jpeg','/GNM-LICENSE.txt':'text/plain','/GAIT-LICENSE.txt':'text/plain','/HANDCRAFT-LICENSE.txt':'text/plain'});
for(let n=0;n<4;n++)routes['/turn-'+n+'.webp']='image/webp';
routes['/reel.html']='text/html';routes['/skin-worker.js']='text/javascript';
routes['/explore.html']='text/html';routes['/explore.js']='text/javascript';
for(const file of assets)routes['/'+file]=file.endsWith('.glb')?'model/gltf-binary':'application/octet-stream';
routes['/motion-credits.txt']='text/plain';
routes['/editor.css']='text/css';
routes['/good-morning-little-village.m4a']='audio/mp4';
routes['/good-morning-little-village.mouth.json']='application/json';
routes['/good-morning-little-village.lyrics.json']='application/json';
for(const doc of ["LICENSE","ASSET_LICENSE.md","MUSIC_LICENSE.md","EXPORT_LICENSE.md","THIRD_PARTY_NOTICES.md","OUTFIT_CREDITS.md"])routes['/'+doc]='text/plain';
routes['/motion-worker.js']=routes['/motion-fbx.js']='text/javascript';
routes['/rig.html']='text/html';routes['/rig.js']=routes['/rig-worker.js']='text/javascript';
routes['/rig-sample.glb']='model/gltf-binary';
routes['/fit-examples.html']='text/html';
routes['/fit-examples.css']='text/css';
for(let i=1;i<=12;i++)for(const kind of ['pair','sheet']){
 routes['/'+kind+'-'+String(i).padStart(2,'0')+'.webp']='image/webp';
}
Object.assign(routes,{'/fit.html':'text/html','/fit.js':'text/javascript','/fit-worker.js':'text/javascript','/fit-sums.js':'text/javascript',
 '/fit.css':'text/css','/mediapipe-license.txt':'text/plain'});
for(const variant of ['internal','nosimd_internal']){
 routes['/vision_wasm_'+variant+'.js']='text/javascript';
 routes['/vision_wasm_'+variant+'.wasm']='application/wasm';
}
Object.assign(routes,{'/story.html':'text/html','/story.css':'text/css','/story.js':'text/javascript','/story.moves':'application/octet-stream'});
for(const file of storyFiles)routes['/'+file]='model/gltf-binary';
// The outfit library is a site of its own. LIBRARY=<its folder> shows it here for a test.
const library=process.env.LIBRARY&&pathToFileURL(process.env.LIBRARY+'/'),shelf=/^\/library\/([a-z0-9-]+\.(?:outfit|webp|json))$/;
const port=Number(process.env.PORT||4173);
createServer(async(req,res)=>{
 const url=req.url.split('?')[0],path=url==='/'?'/index.html':url;
 const more=library&&shelf.exec(path);
 if(more)try{const file=await readFile(new URL(more[1],library));res.writeHead(200,{'Content-Type':path.endsWith('json')?'application/json':path.endsWith('webp')?'image/webp':'application/octet-stream','Content-Length':file.length});return res.end(file)}catch{res.writeHead(404);return res.end()}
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
