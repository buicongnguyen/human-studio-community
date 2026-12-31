/* Human Studio Community · © 2026 Bui Cong Nguyen · SolluxLabs.com
 * SPDX-License-Identifier: MPL-2.0 */
// Offline only. Writes library.json and CREDITS.md of the outfit library from its files, and OUTFIT_CREDITS.md for the
// costumes and the MakeHuman hairstyles that come with the editor.
//   node tools/costume/library.mjs <library folder>
// First run tools/shoes/plain.py for this folder and for web, so that no shoe carries the marks of a real maker,
// and tools/costume/pockets.py for the jeans.
import {readFileSync,writeFileSync,existsSync,readdirSync} from 'node:fs';
import {createHash} from 'node:crypto';
import {gunzipSync} from 'node:zlib';
import {readOutfit} from '../../src/garments.js';
import {readList} from '../../src/library.js';
const root=process.argv[2]+'/',{outfits}=JSON.parse(readFileSync(new URL('outfits.json',import.meta.url))),rows=[],shelves={library:new Map(),app:new Map()};
const collect=(map,meta)=>{for(const c of meta.credits)(map.get(c.name)??map.set(c.name,{...c,in:[]}).get(c.name)).in.push(meta.label)};
for(const [id,o] of Object.entries(outfits))if(o.shelf==='app')collect(shelves.app,readOutfit(gunzipSync(readFileSync(new URL('../../web/outfits/'+id+'.outfit',import.meta.url))),id).meta);
// Our own curls need no line here: ASSET_LICENSE.md names them.
const hair=new URL('../../web/hair/',import.meta.url);
for(const f of readdirSync(hair).filter(f=>f.endsWith('.hair'))){const {meta}=readOutfit(gunzipSync(readFileSync(new URL(f,hair))),f.slice(0,-5),new Set(['hair']));if(meta.credits.some(c=>c.pack!=='own'))collect(shelves.app,{credits:meta.credits,label:'Hairstyle'})}
for(const [id,o] of Object.entries(outfits))if(o.shelf==='library'){
 const file=readFileSync(root+id+'.outfit'),{meta}=readOutfit(gunzipSync(file),id);
 if(!existsSync(root+id+'.webp'))console.log('No picture yet:',id);
 rows.push({id,label:o.label,family:o.family,bytes:file.length,hash:createHash('sha256').update(file).digest('hex').slice(0,16),credits:meta.credits});
 collect(shelves.library,meta);
}
const list={format:'hs-outfits/1',outfits:rows};
if(readList(list).length!==rows.length)throw Error('The editor would not show all of them');
writeFileSync(root+'library.json',JSON.stringify(list,null,1)+'\n');
const link={CC0:'https://creativecommons.org/publicdomain/zero/1.0/','CC-BY':'https://creativecommons.org/licenses/by/4.0/'};
const page=c=>c.pack==='makehuman_system_assets'?'https://static.makehumancommunity.org/assets/assetpacks/makehuman_system_assets.html':`https://static.makehumancommunity.org/assets/assetpacks/${c.pack}.html`;
const text=credits=>`# Who made these garments\n\nEvery garment was made by members of the MakeHuman community and shared under the license named here.\n\n**Changes:** each one was joined with others into an outfit, bound to the Human Studio skeleton, reduced where it was very detailed, and parts that another layer covers were left out. Pictures were resized, and some were recolored. The marks of real makers were taken off the sneakers. The packs name CC-BY without a version; the link shows version 4.0.\n\n| Garment | Author | License | Source | Used in |\n|---|---|---|---|---|\n${[...credits.values()].sort((a,b)=>a.author.localeCompare(b.author)||a.name.localeCompare(b.name)).map(c=>`| ${c.name} | ${c.author} | [${c.license}](${link[c.license]}) | [${c.pack}](${page(c)}) | ${[...new Set(c.in)].join(', ')} |`).join('\n')}\n`;
writeFileSync(root+'CREDITS.md',text(shelves.library));writeFileSync(new URL('../../OUTFIT_CREDITS.md',import.meta.url),text(shelves.app));
console.log(rows.length,'outfits',Math.round(rows.reduce((s,r)=>s+r.bytes,0)/1e5)/10,'MB',shelves.library.size,'garments, and',shelves.app.size,'in the editor');
