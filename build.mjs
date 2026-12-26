/* Human Studio Community · Original code © 2026 Bui Cong Nguyen · SolluxLabs.com
 * SPDX-License-Identifier: MPL-2.0
 * This Source Code Form is subject to the terms of the Mozilla Public
 * License, v. 2.0. If a copy of the MPL was not distributed with this
 * file, You can obtain one at https://mozilla.org/MPL/2.0/. */
import {assets,storyFiles} from './src/catalog.js';
import {build} from 'esbuild';
import {mkdir,copyFile,writeFile} from 'node:fs/promises';
import {hello,listen} from './src/motion.js';
const banner={js:'/*! Human Studio Community · Original code © 2026 Bui Cong Nguyen · SolluxLabs.com · MPL-2.0 · Source: https://github.com/buicongnguyen/human-studio-community */'};
await mkdir('site/outfits',{recursive:true});await mkdir('site/hair',{recursive:true});
for(const doc of ["LICENSE","ASSET_LICENSE.md","MUSIC_LICENSE.md","EXPORT_LICENSE.md","THIRD_PARTY_NOTICES.md","OUTFIT_CREDITS.md"])await copyFile(doc,'site/'+doc);
for(const name of ["good-morning-little-village.m4a","good-morning-little-village.mouth.json","good-morning-little-village.lyrics.json",...assets,"motion-credits.txt","rig.html","explore.html",'reel.html','index.html','playground.html','style.css','support.html',
 'takes.webp','cast.webp','kids.webp','shell.js','showcase.css','editor.css','showcase.js','cover.webp','a06-card.jpg','motion.mp4','GNM-LICENSE.txt','GAIT-LICENSE.txt','HANDCRAFT-LICENSE.txt',
 'turn-0.webp','turn-1.webp','turn-2.webp','turn-3.webp'])await copyFile('web/'+name,'site/'+name);
await build({banner,entryPoints:['src/app.js'],outfile:'site/app.js',bundle:true,minify:true,legalComments:'inline',target:'es2022'});
await copyFile('node_modules/three/LICENSE','site/THREE-LICENSE.txt');
for(const [k,keys] of Object.entries({hello,listen})){
 await writeFile('site/'+k+'.json',JSON.stringify({format:'hs-motion/1',keys}));
}
// Grows the fine hair beside the page.
await build({banner,entryPoints:['src/hair-worker.js'],outfile:'site/hair-worker.js',bundle:true,minify:true,legalComments:'inline',target:'es2022'});
// Works out the fine skin beside the page.
await build({banner,entryPoints:['src/skin-worker.js'],outfile:'site/skin-worker.js',bundle:true,minify:true,legalComments:'inline',target:'es2022'});
await writeFile('site/.nojekyll','');
// Files with movements are read beside the page. The part for FBX is large and only comes when somebody needs it.
await build({banner,entryPoints:{'motion-worker':'src/own/worker.js','motion-fbx':'src/own/fbx-worker.js'},outdir:'site',bundle:true,minify:true,legalComments:'inline',target:'es2022'});
await build({banner,entryPoints:['src/explore.js'],outfile:'site/explore.js',bundle:true,minify:true,legalComments:'inline',target:'es2022'});
await build({banner,entryPoints:{rig:'src/auto-ui.js','rig-worker':'src/rig-worker.js'},outdir:'site',bundle:true,minify:true,legalComments:'inline',target:'es2022'});
// The story page and its people.
await mkdir('site/kids',{recursive:true});
for(const file of ['story.html','story.css','story.moves',...storyFiles])await copyFile('web/'+file,'site/'+file);
await build({banner,entryPoints:{story:'src/story/app.js'},outdir:'site',bundle:true,minify:true,format:'esm',legalComments:'inline',target:'es2022'});
import {buildSample} from './build-sample.mjs';
await buildSample();
for(const file of ['fit.html','fit.css','fit-examples.html','fit-examples.css','mediapipe-license.txt'])await copyFile('web/'+file,'site/'+file);
// Publish only the reviewed gallery renders, never the source portraits.
for(let i=1;i<=12;i++)for(const kind of ['pair','sheet']){
 const file=kind+'-'+String(i).padStart(2,'0')+'.webp';
 await copyFile('docs/face-fit/'+file,'site/'+file);
}
await build({banner,entryPoints:{fit:'src/fit/app.js','fit-worker':'src/fit/worker.js','fit-sums':'src/fit/sums-worker.js'},
 outdir:'site',bundle:true,minify:true,legalComments:'inline',target:'es2022'});
for(const variant of ['internal','nosimd_internal'])for(const ext of ['js','wasm']){
 const name='vision_wasm_'+variant+'.'+ext;
 await copyFile('node_modules/@mediapipe/tasks-vision/wasm/'+name,'site/'+name);
}
