// Nitroil Rush — service worker (PWA)
// Cache do jogo + biblioteca Three.js para funcionar offline depois da 1ª visita.
// Ao publicar uma versão nova do jogo, aumente o número da versão abaixo.
const VERSION = 'nitroil-rush-v16';
const SHELL = [
  './',
  './index.html',
  './manifest.webmanifest',
  './icons/icon-192.png',
  './icons/icon-512.png',
  './icons/icon-maskable-512.png',
  './icons/apple-touch-icon.png'
];

self.addEventListener('install', event => {
  event.waitUntil(
    caches.open(VERSION)
      .then(cache => cache.addAll(SHELL))
      .then(() => self.skipWaiting())
  );
});

self.addEventListener('activate', event => {
  event.waitUntil(
    caches.keys()
      .then(keys => Promise.all(keys.filter(k => (k.startsWith('street-pursuit-') || k.startsWith('nitroil-rush-')) && k !== VERSION).map(k => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', event => {
  const req = event.request;
  if (req.method !== 'GET') return;
  // Vídeo em faixas (Safari): deixa ir à rede, cache responderia errado.
  if (req.headers.has('range')) return;
  const url = new URL(req.url);

  // Navegação: rede primeiro (pega versão nova), cache como reserva offline.
  if (req.mode === 'navigate') {
    event.respondWith(
      fetch(req, {cache: 'no-cache'})
        .then(res => {
          if (res.ok) {
            const copy = res.clone();
            caches.open(VERSION).then(cache => cache.put('./index.html', copy));
          }
          return res;
        })
        .catch(() => caches.match('./index.html')
          .then(hit => hit || new Response(
            '<meta charset="utf-8"><title>Nitroil Rush</title>' +
            '<p>Sem conexão e sem cache do jogo. Conecte-se e recarregue.</p>',
            {headers: {'Content-Type': 'text/html; charset=utf-8'}})))
    );
    return;
  }

  // Biblioteca Three.js (CDN): cache primeiro, para o jogo abrir offline.
  if (url.hostname === 'cdnjs.cloudflare.com' || url.hostname === 'unpkg.com') {
    event.respondWith(
      caches.match(req).then(hit => hit || fetch(req).then(res => {
        if (res.ok) {
          const copy = res.clone();
          caches.open(VERSION).then(cache => cache.put(req, copy));
        }
        return res;
      }))
    );
    return;
  }

  // Demais arquivos do próprio site: cache primeiro, atualiza em segundo plano.
  if (url.origin === self.location.origin) {
    event.respondWith(
      caches.match(req).then(hit => {
        const network = fetch(req).then(res => {
          if (res.ok) {
            const copy = res.clone();
            caches.open(VERSION).then(cache => cache.put(req, copy));
          }
          return res;
        }).catch(() => hit);
        return hit || network;
      })
    );
  }
});
