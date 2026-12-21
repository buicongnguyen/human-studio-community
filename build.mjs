import {build} from 'esbuild';
import {mkdir,copyFile,writeFile} from 'node:fs/promises';
import {hello,listen} from './src/motion.js';
await mkdir('site',{recursive:true});
for(const name of ['index.html','style.css','support.html'])await copyFile('web/'+name,'site/'+name);
await build({entryPoints:['src/app.js'],outfile:'site/app.js',bundle:true,minify:true,legalComments:'inline',target:'es2022'});
await copyFile('node_modules/three/LICENSE','site/THREE-LICENSE.txt');
for(const [k,keys] of Object.entries({hello,listen})){
 await writeFile('site/'+k+'.json',JSON.stringify({format:'hs-motion/1',keys}));
}
await writeFile('site/.nojekyll','');
