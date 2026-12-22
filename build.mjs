/* Human Studio Community · Original code © 2026 Bui Cong Nguyen · SolluxLabs.com
 * SPDX-License-Identifier: MPL-2.0
 * This Source Code Form is subject to the terms of the Mozilla Public
 * License, v. 2.0. If a copy of the MPL was not distributed with this
 * file, You can obtain one at https://mozilla.org/MPL/2.0/. */
import {build} from 'esbuild';
import {mkdir,copyFile,writeFile} from 'node:fs/promises';
import {hello,listen} from './src/motion.js';
const banner={js:'/*! Human Studio Community · Original code © 2026 Bui Cong Nguyen · SolluxLabs.com · MPL-2.0 · Source: https://github.com/buicongnguyen/human-studio-community */'};
await mkdir('site',{recursive:true});
for(const doc of ["LICENSE","ASSET_LICENSE.md","MUSIC_LICENSE.md","EXPORT_LICENSE.md","THIRD_PARTY_NOTICES.md"])await copyFile(doc,'site/'+doc);
for(const name of ["good-morning-little-village.m4a","good-morning-little-village.mouth.json","good-morning-little-village.lyrics.json","s06.body","s06-lite.body","s06.moves","s08.body","s08-lite.body","s08.moves","c06.body","c06-lite.body","c06.moves","c08.body","c08-lite.body","c08.moves","motion-credits.txt","s06.glb","s08.glb","s06-lite.glb","s08-lite.glb","explore.html",'reel.html','c06.glb','c08.glb','c06-lite.glb','c08-lite.glb','index.html','playground.html','style.css','support.html',
 'takes.webp','shell.js','showcase.css','editor.css','showcase.js','cover.webp','a06-card.jpg','motion.mp4','GNM-LICENSE.txt',
 'turn-0.webp','turn-1.webp','turn-2.webp','turn-3.webp'])await copyFile('web/'+name,'site/'+name);
await build({banner,entryPoints:['src/app.js'],outfile:'site/app.js',bundle:true,minify:true,legalComments:'inline',target:'es2022'});
await copyFile('node_modules/three/LICENSE','site/THREE-LICENSE.txt');
for(const [k,keys] of Object.entries({hello,listen})){
 await writeFile('site/'+k+'.json',JSON.stringify({format:'hs-motion/1',keys}));
}
await writeFile('site/.nojekyll','');
await build({banner,entryPoints:['src/explore.js'],outfile:'site/explore.js',bundle:true,minify:true,legalComments:'inline',target:'es2022'});
