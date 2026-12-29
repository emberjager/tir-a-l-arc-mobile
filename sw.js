/* Garde l'application dans le téléphone pour l'ouvrir sans internet.
   La copie gardée s'affiche tout de suite ; la nouvelle version, s'il y en a une, sert à l'ouverture suivante. */
const PRE = 'arc-mobile-', CACHE = PRE + 'v1';
const FICHIERS = ['./', 'app.webmanifest', 'icone-192.png', 'icone-512.png', 'barlow-latin-400-normal.woff2', 'barlow-latin-600-normal.woff2', 'barlow-latin-700-normal.woff2', 'barlow-semi-condensed-latin-700-normal.woff2'];
self.addEventListener('install', (e) => e.waitUntil(caches.open(CACHE).then((c) => c.addAll(FICHIERS.map((f) => new Request(f, { cache: 'reload' })))).then(() => self.skipWaiting())));
self.addEventListener('activate', (e) => e.waitUntil(caches.keys().then((l) => Promise.all(l.filter((k) => k.startsWith(PRE) && k !== CACHE).map((k) => caches.delete(k)))).then(() => self.clients.claim())));
self.addEventListener('fetch', (e) => {
  const r = e.request, u = new URL(r.url);
  if (r.method !== 'GET' || u.origin !== location.origin) return;
  const cle = r.mode === 'navigate' ? './' : r;
  e.respondWith(caches.open(CACHE).then(async (c) => {
    const garde = await c.match(cle);
    const neuf = fetch(u.href, { cache: 'no-cache' }).then(async (x) => { if (x.ok) await c.put(cle, x.clone()); return x; });
    if (!garde) return neuf;
    e.waitUntil(neuf.catch(() => {}));
    return garde;
  }));
});
