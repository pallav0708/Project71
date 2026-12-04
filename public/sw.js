'use strict';
const CACHE='project71-full-v2.2.0';
const ROOT=new URL('./',self.registration.scope).href;
const FILES=['','full.css','full.js','manifest.webmanifest','icon-192.png','icon-512.png','manifest-v12.webmanifest','project71-mono-192-v12.png','project71-mono-512-v12.png','project71-apple-v12.png','apple-touch-icon.png'];
async function clean(r){if(!r.ok)throw Error('Unable to cache '+r.url);return new Response(await r.arrayBuffer(),{status:r.status,statusText:r.statusText,headers:r.headers});}
self.addEventListener('install',e=>e.waitUntil((async()=>{const c=await caches.open(CACHE);for(const path of FILES){const url=new URL(path,ROOT).href;await c.put(url,await clean(await fetch(url,{cache:'reload',redirect:'follow'})));}await self.skipWaiting();})()));
self.addEventListener('activate',e=>e.waitUntil((async()=>{for(const k of await caches.keys())if(k.startsWith('project71-')&&k!==CACHE)await caches.delete(k);await self.clients.claim();})()));
self.addEventListener('fetch',e=>{if(e.request.method!=='GET'||new URL(e.request.url).origin!==self.location.origin)return;if(e.request.mode==='navigate'){e.respondWith((async()=>{const c=await caches.open(CACHE);return (await c.match(ROOT))||clean(await fetch(ROOT));})());return;}e.respondWith((async()=>{const c=await caches.open(CACHE);return (await c.match(e.request))||fetch(e.request);})());});
