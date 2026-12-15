const VERSION = 'fusion-lab-v4-v33-share';
const PREFIX = 'fusion-lab-';
const BASE = new URL('./', self.location.href);
const assets = ['./index.html','./manifest.webmanifest','./icon-180.png','./icon-192.png','./icon-512.png','./icon-maskable.png'];
self.addEventListener('install', event => {
 event.waitUntil((async()=>{const cache=await caches.open(VERSION); await cache.addAll(assets.map(a=>new Request(new URL(a,BASE),{cache:'reload'}))); await self.skipWaiting();})());
});
self.addEventListener('activate', event => {
 event.waitUntil((async()=>{for(const key of await caches.keys())if(key.startsWith(PREFIX)&&key!==VERSION)await caches.delete(key); await self.clients.claim();})());
});
self.addEventListener('fetch', event => {
 const req=event.request, url=new URL(req.url);
 if(req.method!=='GET'||url.origin!==BASE.origin||!url.pathname.startsWith(BASE.pathname))return;
 if(req.mode==='navigate'){
  event.respondWith((async()=>{const cache=await caches.open(VERSION);return (await cache.match(new URL('index.html',BASE)))||fetch(req);})());
 }else if(assets.some(a=>new URL(a,BASE).href===url.href)){
  event.respondWith((async()=>{const cache=await caches.open(VERSION);return (await cache.match(req))||fetch(req);})());
 }
});
