import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwind from '@tailwindcss/vite'
import { readdirSync, readFileSync, writeFileSync } from 'node:fs'
import { resolve, relative } from 'node:path'
import { createHash } from 'node:crypto'

function files(dir:string):string[] {return readdirSync(dir,{withFileTypes:true}).flatMap(f=>f.isDirectory()?files(resolve(dir,f.name)):[resolve(dir,f.name)])}
export default defineConfig({
  base:'./',
  plugins:[react(),tailwind(),{
    name:'atelier-offline-shell',apply:'build',
    closeBundle(){
      const root=resolve('dist')
      const list=files(root).filter(f=>!f.endsWith('/sw.js')&&!f.endsWith('.map'))
      const hash=createHash('sha256'); for(const f of list.sort()) {hash.update(relative(root,f));hash.update(readFileSync(f))}
      const scopeFiles=list.map(f=>'./'+relative(root,f).replaceAll('\\','/'))
      const cache='atelier-v1-'+hash.digest('hex').slice(0,12)
      writeFileSync(resolve(root,'sw.js'),`const CACHE=${JSON.stringify(cache)}; const ASSETS=${JSON.stringify(scopeFiles)}; const BASE=new URL('./',self.location.href);
self.addEventListener('install',e=>e.waitUntil(caches.open(CACHE).then(c=>c.addAll(ASSETS)).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(keys=>Promise.all(keys.filter(k=>k.startsWith('atelier-v1-')&&k!==CACHE).map(k=>caches.delete(k)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{const u=new URL(e.request.url);if(e.request.method!=='GET'||u.origin!==BASE.origin||!u.pathname.startsWith(BASE.pathname))return;
if(e.request.mode==='navigate'){e.respondWith(fetch(e.request).then(r=>r.ok?r:caches.open(CACHE).then(c=>c.match(new URL('index.html',BASE).href,{ignoreVary:true})).then(x=>x||r)).catch(()=>caches.open(CACHE).then(c=>c.match(new URL('index.html',BASE).href,{ignoreVary:true}))));return;}
e.respondWith(caches.open(CACHE).then(c=>c.match(e.request.url,{ignoreVary:true})).then(c=>c||fetch(e.request).then(r=>{if(r.ok){const copy=r.clone();caches.open(CACHE).then(cache=>cache.put(e.request,copy));}return r;})));
});`)
    }
  }]
})
