/* Human Studio Community · Original code © 2026 Bui Cong Nguyen · SolluxLabs.com
 * SPDX-License-Identifier: MPL-2.0
 * This Source Code Form is subject to the terms of the Mozilla Public
 * License, v. 2.0. If a copy of the MPL was not distributed with this
 * file, You can obtain one at https://mozilla.org/MPL/2.0/. */
// Pictures that arrive by paste, by drag and drop, or as a link.

export const messages={
 empty:'Nothing to paste. Copy a picture or a picture link first.',
 link:'This is not a picture link. It should look like https://…/photo.jpg.',
 blocked:'This link did not open as a picture. The website may not allow it, or it is the address of a page. Copy the picture itself and paste it, or save it and choose Photo.',
 slow:'This website takes too long. Copy the picture itself and paste it, or save it and choose Photo.',
 denied:'The browser did not allow pasting. On a computer, press Ctrl+V. On a phone, save the picture and choose Photo.'
};

// The address of a picture, or null when the text is something else.
export function pictureLink(text){
 text=String(text??'').trim();
 if(/^data:image\/(png|jpeg|webp)[;,]/i.test(text))return text;
 if(!text||/\s/.test(text))return null;
 // Links are often copied without the first part.
 if(text.startsWith('//'))text='https:'+text;
 else if(/^[a-z\d-]+(\.[a-z\d-]+)+\/./i.test(text))text='https://'+text;
 let url;try{url=new URL(text)}catch{return null}
 if(!/^https?:$/.test(url.protocol)||url.username||url.password)return null;
 // Google Images links to its own page, with the address of the picture inside.
 if(/(^|\.)google\.[a-z.]+$/.test(url.hostname)&&url.pathname==='/imgres'){
  const inner=url.searchParams.get('imgurl');
  return inner&&!/\/imgres\?/.test(inner)?pictureLink(inner):null;
 }
 // This page is secure, so the browser reads only secure pictures.
 url.protocol='https:';
 return url.href;
}

/** All picture files of a paste or a drop. */
export const pictures=data=>[...data?.files||[]].filter(f=>/^image\//.test(f.type));
// What a paste or a drop holds. The picture itself comes first: a link may be blocked.
export function incoming(data){
 const files=[...data?.files||[]],file=files.find(f=>/^image\//.test(f.type))||files.find(f=>/^video\//.test(f.type));
 if(file)return {file};
 if(files.length)return {file:files[0]};
 const get=type=>{try{return data?.getData(type)||''}catch{return ''}};
 // A dragged picture is often wrapped in a link to a page. Its own address is in the HTML.
 const src=/<img\b[^>]*?\ssrc\s*=\s*(?:"([^"]+)"|'([^']+)')/i.exec(get('text/html'));
 const texts=[(src?.[1]||src?.[2]||'').replace(/&amp;/g,'&'),...get('text/uri-list').split(/\r?\n/).filter(s=>s&&s[0]!=='#'),get('text/plain')];
 for(const text of texts){const link=pictureLink(text);if(link)return {link}}
 return null;
}

// The Paste button. Phones have no Ctrl+V.
export async function fromClipboard(clipboard=navigator.clipboard){
 if(!clipboard?.read)throw Error(messages.denied);
 let items;try{items=await clipboard.read()}catch{throw Error(messages.denied)}
 const blobs=async type=>{
  for(const item of items){const name=item.types.find(t=>type.test(t));if(name)return item.getType(name).catch(()=>null)}
 };
 const file=await blobs(/^image\/(png|jpeg|webp)$/);
 if(file)return {file};
 const texts={};
 for(const type of ['text/html','text/uri-list','text/plain'])texts[type]=await (await blobs(RegExp('^'+type+'$')))?.text();
 const found=incoming({getData:type=>texts[type]});
 if(!found)throw Error(messages.empty);
 return found;
}

// An <img> can only read. The page still has no permission to send data to other websites.
export function openLink(link,wait=20000){
 return new Promise((done,fail)=>{
  const img=new Image(),end=(fn,value)=>{clearTimeout(timer);img.onload=img.onerror=null;fn(value)};
  const timer=setTimeout(()=>{end(fail,Error(messages.slow));img.src=''},wait);
  img.crossOrigin='anonymous';img.referrerPolicy='no-referrer';
  img.onload=()=>end(done,img);img.onerror=()=>end(fail,Error(messages.blocked));
  img.src=link;
 });
}
