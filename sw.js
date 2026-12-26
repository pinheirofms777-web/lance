const C='lance-v6';
const E='lance-engine-17.1';
const SHELL=['./','./index.html','./manifest.webmanifest','./icon-180.png','./icon-192.png','./icon-512.png'];
const ENGF=['./engine/sf.js','./engine/sf.wasm','./engine/three.min.js','./engine/pecas3d.json'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(C).then(c=>c.addAll(SHELL.map(u=>new Request(u,{cache:'reload'})))).then(()=>caches.open(E)).then(c=>Promise.all(ENGF.map(u=>c.match(u).then(h=>h||c.add(u))))).catch(()=>{}).then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==C&&x!==E&&x.startsWith('lance-')).map(x=>caches.delete(x)))).then(()=>self.clients.claim()))});
self.addEventListener('fetch',e=>{const u=new URL(e.request.url);if(e.request.method!=='GET')return;
  const eng=/\/engine\/(sf\.(js|wasm)|three\.min\.js|pecas3d\.json)$/.test(u.pathname)||u.hostname==='cdn.jsdelivr.net';
  if(eng){e.respondWith(caches.open(E).then(c=>c.match(e.request,{ignoreSearch:true}).then(hit=>hit||fetch(e.request).then(r=>{if(r&&r.ok)c.put(e.request,r.clone());return r}))));return}
  if(u.origin!==location.origin)return;
  e.respondWith(caches.match(e.request).then(hit=>{const net=fetch(e.request,{cache:'no-cache'}).then(r=>{if(r&&r.ok){const cp=r.clone();caches.open(C).then(c=>c.put(e.request,cp))}return r}).catch(()=>hit);return hit||net}))});
