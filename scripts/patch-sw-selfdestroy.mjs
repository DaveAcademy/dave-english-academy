import fs from 'fs';
const p='dist/sw.js';
if(!fs.existsSync(p)) process.exit(0);
let s=fs.readFileSync(p,'utf8');
const marker='/*ACADEMY_OWNED_CACHE_CLEANUP*/';
if(s.includes(marker)) { console.log('already'); process.exit(0); }
const patched = "self.addEventListener('install', function(e){ self.skipWaiting(); });\n"
+ "self.addEventListener('activate', function(e){\n"
+ "  e.waitUntil((async function(){\n"
+ "    try { await self.registration.unregister(); } catch(e) {}\n"
+ "    try {\n"
+ "      const clients = await self.clients.matchAll({type:'window', includeUncontrolled:true});\n"
+ "      for (const client of clients) { try { if('navigate' in client) await client.navigate(client.url); } catch(e) {} }\n"
+ "    } catch(e) {}\n"
+ "    try {\n"
+ "      const keys = await self.caches.keys();\n"
+ "      // Restrict to academy-owned SW caches only; do not touch unrelated caches/storage.\n"
+ "      const owned = keys.filter(function(k){ return /^(workbox|vite-pwa|workbox-precache|pwa-)/i.test(k) || /precache/i.test(k); });\n"
+ "      await Promise.all(owned.map(function(k){ return self.caches.delete(k); }));\n"
+ "    } catch(e) {}\n"
+ "  })());\n"
+ "});\n";
fs.writeFileSync(p, patched + marker);
console.log('patched self-destroy sw');
