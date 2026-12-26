/* Human Studio Community · © 2026 Bui Cong Nguyen · SolluxLabs.com
 * SPDX-License-Identifier: MPL-2.0 */
// The movements of the visitor, kept in the browser on this device. The list and the data are apart, so that the page only
// reads the list when it opens. Without a place to keep them, in a private window for example, they last as long as the page.
const NAME='human-studio-movements',done=r=>new Promise((yes,no)=>{r.onsuccess=()=>yes(r.result);r.onerror=()=>no(r.error)});
const open=()=>new Promise((yes,no)=>{
 const r=indexedDB.open(NAME,1);
 r.onupgradeneeded=()=>{r.result.createObjectStore('list',{keyPath:'key'});r.result.createObjectStore('data')};
 r.onsuccess=()=>{r.result.onversionchange=()=>r.result.close();yes(r.result)};r.onerror=()=>no(r.error);r.onblocked=()=>no(Error('blocked'));
 // Some private windows never answer.
 setTimeout(no,4000,Error('no answer'));
});
export async function movementStore(changed=()=>{}){
 let db=null;const link=async()=>{db=await open();db.onclose=()=>{db=null}};try{await link()}catch{}
 const had=!!db;
 const session=new Map(); // What the device has no room for.
 let channel=null;try{channel=new BroadcastChannel(NAME);channel.onmessage=()=>changed()}catch{}
 // The browser can close or clear the place while the page is open. Then it is opened once more.
 const again=async act=>{try{return await act()}catch(e){if(!had||e?.name==='QuotaExceededError')throw e;db=null;await link();return act()}};
 const write=act=>again(()=>new Promise((yes,no)=>{const t=db.transaction(['list','data'],'readwrite');t.oncomplete=()=>{channel?.postMessage(1);yes()};t.onerror=t.onabort=e=>no(t.error||e.target.error||Error('store'));try{act(t.objectStore('list'),t.objectStore('data'))}catch(e){t.abort();no(e)}}));
 return {
  /** Whether the movements stay when the page is closed. */
  get keeps(){return !!db},
  only:key=>session.has(key),
  async list(){
   let rows=[];if(had)try{rows=await again(()=>done(db.transaction('list').objectStore('list').getAll()))}catch{db=null}
   return [...rows,...Array.from(session.values(),s=>s.row)].filter(r=>typeof r?.key==='string'&&typeof r.name==='string'&&r.frames>0).sort((a,b)=>b.added-a.added||a.index-b.index);
  },
  async data(key){return session.get(key)?.data??(had?await again(()=>done(db.transaction('data').objectStore('data').get(key))):undefined)},
  /** Says false when it could only be kept until the page is closed. */
  async put(row,data){if(had)try{await write((list,all)=>{list.put(row);all.put(data,row.key)});session.delete(row.key);return true}catch(e){console.warn(e)}session.set(row.key,{row,data});return false},
  async change(row){const s=session.get(row.key);if(s){s.row=row;return}if(had)await write(list=>list.put(row))},
  async remove(...keys){keys=keys.filter(k=>!session.delete(k));if(had&&keys.length)await write((list,all)=>{for(const k of keys){list.delete(k);all.delete(k)}})},
  /** Free room for this page in bytes, or null when the browser does not say. */
  async free(){try{const {quota,usage}=await navigator.storage.estimate();return db&&quota>=usage?quota-usage:null}catch{return null}}
 };
}
