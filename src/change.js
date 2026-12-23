/* Human Studio Community · Original code © 2026 Bui Cong Nguyen · SolluxLabs.com
 * SPDX-License-Identifier: MPL-2.0
 * This Source Code Form is subject to the terms of the Mozilla Public
 * License, v. 2.0. If a copy of the MPL was not distributed with this
 * file, You can obtain one at https://mozilla.org/MPL/2.0/. */
// The one change that is still loading: a character, a look or a body. Until it has arrived or
// failed, the previous character is on screen, so nothing may be saved from it by mistake.
// A newer change replaces an older one, and only the newest can end the wait.
export function changes(sync){
 let id=0,now=null;
 return {
  get id(){return id},
  get now(){return now},
  begin(what={}){now={...what,id:++id};sync();return id},
  latest:request=>request===id,
  end(request){if(now?.id!==request)return false;now=null;sync();return true}
 };
}
