// 翎頁 PDF 離線快取 v1.4.0
const CACHE = 'quillfold-1.4.0';
const FILES = ['./', './index.html', './qf-ocr.js', './manifest.webmanifest', './icons/icon-192.png', './icons/icon-512.png', './icons/maskable-512.png', './icons/apple-touch-icon.png'];
self.addEventListener('install', e => { e.waitUntil(caches.open(CACHE).then(c => Promise.all(FILES.map(f => c.add(f).catch(() => null))))); self.skipWaiting(); });
self.addEventListener('activate', e => { e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== CACHE).map(k => caches.delete(k))))); self.clients.claim(); });
self.addEventListener('fetch', e => {
  const u = new URL(e.request.url); if (u.origin !== location.origin) return;
  // Android「分享」到翎頁 PDF：暫存檔案後導向主程式
  if (e.request.method === 'POST' && u.pathname.endsWith('/share-target')) {
    e.respondWith((async () => { const fd = await e.request.formData(); const files = fd.getAll('files').filter(f => f && f.size); const c = await caches.open('qf-share'); await Promise.all((await c.keys()).map(k => c.delete(k))); const meta = []; for (let i = 0; i < files.length; i++) { const key = new URL('qf-share/' + i, self.registration.scope).href; await c.put(key, new Response(files[i], { headers: { 'Content-Type': files[i].type || 'application/octet-stream' } })); meta.push({ key, name: files[i].name, type: files[i].type }); } await c.put(new URL('qf-share/meta', self.registration.scope).href, new Response(JSON.stringify(meta))); return Response.redirect(new URL('./index.html?share=1', self.registration.scope).href, 303); })());
    return;
  }
  if (e.request.method !== 'GET') return;
  // 主程式頁面：網路優先（確保拿到新版），離線時才用快取
  if (e.request.mode === 'navigate' || u.pathname.endsWith('/index.html') || u.pathname.endsWith('/')) { e.respondWith(fetch(u.origin + u.pathname, { cache: 'no-cache' }).then(res => { if (res.ok) { const cp = res.clone(); caches.open(CACHE).then(c => c.put(u.origin + u.pathname, cp)); } return res; }).catch(() => caches.match(e.request, { ignoreSearch: true }).then(r => r || caches.match('./index.html')))); return; }
  e.respondWith(caches.match(e.request).then(r => r || fetch(e.request).then(res => { const cp = res.clone(); caches.open(CACHE).then(c => c.put(e.request, cp)); return res; })));
});
