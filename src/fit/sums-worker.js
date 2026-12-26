/* Human Studio Community · Original code © 2026 Bui Cong Nguyen · SolluxLabs.com
 * SPDX-License-Identifier: MPL-2.0
 * This Source Code Form is subject to the terms of the Mozilla Public
 * License, v. 2.0. If a copy of the MPL was not distributed with this
 * file, You can obtain one at https://mozilla.org/MPL/2.0/. */
import {lean,typical,advance,steadySides} from './sums.js';
const jobs={lean,typical,advance,steadySides};
self.onmessage=({data:[id,job,args]})=>{try{postMessage([id,null,jobs[job](...args)])}catch(e){postMessage([id,e.message])}};
