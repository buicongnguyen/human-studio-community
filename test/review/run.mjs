/* Human Studio Community · Original code © 2026 Bui Cong Nguyen · SolluxLabs.com
 * SPDX-License-Identifier: MPL-2.0
 * This Source Code Form is subject to the terms of the Mozilla Public
 * License, v. 2.0. If a copy of the MPL was not distributed with this
 * file, You can obtain one at https://mozilla.org/MPL/2.0/. */
// Standalone local review. No inputs, models or review pages are added to site/.
import {build} from 'esbuild';
import {createServer} from 'node:http';
import {readFile} from 'node:fs/promises';

const bundle=await build({entryPoints:['test/review/start.js'],bundle:true,write:false,target:'es2022'});
const html=`<!doctype html><meta charset="utf-8"><title>Face Fit · Material review</title>
<style>body{max-width:1200px;margin:auto;padding:1rem;background:#161920;color:white;font:16px system-ui}
button,input{padding:10px;font:inherit}canvas{width:100%}pre{white-space:pre-wrap}a{color:#c7baff;margin-right:20px}</style>
<h1>Material review</h1><p>Choose 1–12 frontal portraits. This desktop check downloads detection models, not your pictures.
 Each run renders the same geometry twice and checks both exports. Reload to start over.</p>
<label><input type=checkbox> Gallery mode (Basic fit vs Face Fit)</label><br><input type=file accept="image/jpeg,image/png,image/webp" multiple><button>Run review</button>
<pre>Cheek RGB: input | original fit | regional transfer · Export bytes · Basic → fitted landmark error</pre>
<main></main><script src="/review.js"></script>`;
const files=new Set(['c06','s06'].flatMap(id=>['glb','body','moves'].map(ext=>id+'.'+ext)));
for(const variant of ['internal','nosimd_internal'])for(const ext of ['js','wasm'])files.add('vision_wasm_'+variant+'.'+ext);
files.add('fit-worker.js');
const server=createServer(async(req,res)=>{
 const name=req.url.split('?')[0].slice(1);
 if(req.method!=='GET'||req.headers.host!=='127.0.0.1:'+server.address().port)return res.writeHead(403).end();
 let type,body;
 if(!name){type='text/html';body=html}
 else if(name==='review.js'){type='text/javascript';body=bundle.outputFiles[0].contents}
 else if(files.has(name)){
  type=name.endsWith('.js')?'text/javascript':name.endsWith('.wasm')?'application/wasm':'application/octet-stream';
  try{body=await readFile('site/'+name)}catch{return res.writeHead(404).end('Run npm run build first')}
 }else return res.writeHead(404).end();
 res.writeHead(200,{'Content-Type':type,'Cache-Control':'no-store','Cross-Origin-Resource-Policy':'same-origin',
  'Content-Security-Policy':"default-src 'self'; style-src 'unsafe-inline'; script-src 'self' 'wasm-unsafe-eval'; img-src 'self' data: blob:; connect-src 'self' data: blob: https://storage.googleapis.com; frame-ancestors 'none'"});
 res.end(body);
});
server.listen(0,'127.0.0.1',()=>console.log('Open http://127.0.0.1:'+server.address().port+'/'));
