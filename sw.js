/* Garde l'application dans le téléphone pour l'ouvrir sans internet.
   La copie gardée s'affiche tout de suite ; la nouvelle version, s'il y en a une, sert à l'ouverture suivante. */
const PRE = 'arc-mobile-', CACHE = PRE + 'v3';
const FICHIERS = ['./', 'app.webmanifest', 'icone-192.png', 'icone-512.png', 'barlow-latin-400-normal.woff2', 'barlow-latin-600-normal.woff2', 'barlow-latin-700-normal.woff2', 'barlow-semi-condensed-latin-700-normal.woff2',
  'photos/01-posture.webp', 'photos/02-pieds.webp', 'photos/03-bassin.webp', 'photos/04-tete.webp', 'photos/05-mainarc.webp', 'photos/06-coude.webp', 'photos/07-epaules.webp', 'photos/08-omoplates.webp', 'photos/09-prise.webp', 'photos/10-alignement.webp', 'photos/11-ancrage.webp', 'photos/12-orientation.webp', 'photos/13-traction.webp', 'photos/14-lacher.webp', 'photos/15-fin.webp', 'photos/ex-bandeh.webp', 'photos/ex-bandev.webp', 'photos/ex-clic.webp', 'photos/ex-dist3.webp', 'photos/ex-evide.webp', 'photos/ex-jambe.webp', 'photos/ex-paille.webp', 'photos/ex-pensee.webp', 'photos/ex-quatre.webp', 'photos/ex-ratt.webp', 'photos/ex-tc.webp', 'photos/ex-vol.webp', 'photos/ex-yeux.webp'];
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
