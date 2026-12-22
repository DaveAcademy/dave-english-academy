import fs from 'fs';
const p = 'dist/sw.js';
if (!fs.existsSync(p)) { console.error('no sw.js'); process.exit(1); }
let s = fs.readFileSync(p, 'utf8');
const marker = '/*FORCE_ACTIVATE_V9*/';
if (!s.includes(marker)) {
  const patch = `${marker}try{self.skipWaiting()}catch(e){}self.addEventListener('install',function(e){try{self.skipWaiting()}catch(err){}});self.addEventListener('activate',function(e){try{e.waitUntil(self.clients.claim())}catch(err){}});self.addEventListener('message',function(e){if(e&&e.data&&e.data.type==='SKIP_WAITING'){try{self.skipWaiting()}catch(err){}}});`;
  s = patch + s;
  fs.writeFileSync(p, s);
  console.log('patched sw.js');
} else {
  console.log('already patched');
}
