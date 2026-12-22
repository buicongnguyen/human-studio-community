/* Human Studio Community · Original code © 2026 Bui Cong Nguyen · SolluxLabs.com
 * SPDX-License-Identifier: MPL-2.0
 * This Source Code Form is subject to the terms of the Mozilla Public
 * License, v. 2.0. If a copy of the MPL was not distributed with this
 * file, You can obtain one at https://mozilla.org/MPL/2.0/. */
import {fit} from './auto-rig.js';
self.onmessage=({data})=>{
 try{
  const result=fit(data);
  self.postMessage(result,[result.indices.buffer,result.weights.buffer]);
 }catch(e){self.postMessage({error:e.message})}
};
