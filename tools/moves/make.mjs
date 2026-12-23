/* Human Studio Community · Original code © 2026 Bui Cong Nguyen · SolluxLabs.com
 * SPDX-License-Identifier: MPL-2.0
 * This Source Code Form is subject to the terms of the Mozilla Public
 * License, v. 2.0. If a copy of the MPL was not distributed with this
 * file, You can obtain one at https://mozilla.org/MPL/2.0/. */
//   node tools/moves/make.mjs tools/moves/recipe.json web/actions.moves <folder with the recordings>
// The recipe names each take and the edits made to it.
import {readFileSync,writeFileSync} from 'node:fs';
import {read,encode} from './pack.mjs';
import {build,buildPairs} from './edit.mjs';
const [recipe,out,folder]=process.argv.slice(2);
const plan=JSON.parse(readFileSync(recipe)),open=(file,fps)=>read(folder,file,fps),clips={...build(plan,open),...buildPairs(plan,open)},packed=encode(clips);
writeFileSync(out,packed);
for(const [id,c] of Object.entries(clips))console.log(id.padEnd(16),((c.lift.length-1)/30).toFixed(4)+' s','from',c.range.join('-'));
console.log(Object.keys(clips).length,'moves',(packed.length/1024).toFixed(0)+' KB');
