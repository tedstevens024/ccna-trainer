/* Offline support: cache every app file on install, serve from cache first.
 * Bump VERSION whenever you change any app file so phones pick up the update (website and Android app).
 * APP_ID must equal `id` in js/data/skill.js (tools/new_skill.py sets both). Every cache name starts with it, so
 * several subject apps on one website address never delete each other's caches. */
const APP_ID = 'ccna-trainer';
const VERSION = APP_ID + '-v1.0.61';
// The help chat's on-device AI files (about 37 MB, in app/ai/) are fetched the first time the chat opens and kept
// in their own cache, which survives app updates. Change AI_CACHE only if those files change.
const AI_CACHE = APP_ID + '-ai-v1';
const isAI = (url) => /\/ai\//.test(new URL(url).pathname);
const FILES = [
  './', './index.html', './manifest.webmanifest', './css/styles.css',
  './icons/icon-192.png', './icons/icon-512.png',
  './js/data/skill.js', './js/core/time.js', './js/core/planner.js', './js/core/store.js',
  './js/data/curriculum.js', './js/data/questions.js', './js/data/skills.js', './js/data/requirements.js', './js/data/sources.js', './js/data/exam.js', './js/data/abbreviations.js',
  './js/app.js', './js/views/home.js', './js/views/calendar.js', './js/views/learn.js', './js/views/tests.js', './js/views/more.js', './js/tour.js',
  './js/data/helpbot-kb.js', './js/data/nl-index.js', './js/helpbot-engine.js', './js/helpbot-online.js', './js/data/reference.js', './js/data/library.js', './js/helpbot.js', './js/ai-worker.js', './js/updater.js',
];

self.addEventListener('install', (e) => {
  // cache: 'reload' bypasses the browser's HTTP cache so an update never stores stale copies.
  e.waitUntil(caches.open(VERSION).then((c) => c.addAll(FILES.map((f) => new Request(f, { cache: 'reload' })))).then(() => self.skipWaiting()));
});

self.addEventListener('activate', (e) => {
  // Remove only THIS app's old versions (other subject apps on the same site keep theirs).
  const mine = (k) => k.indexOf(APP_ID + '-v') === 0;
  e.waitUntil(caches.keys().then((keys) => Promise.all(keys.filter((k) => mine(k) && k !== VERSION).map((k) => caches.delete(k))))
    .then(() => self.clients.claim()));
});

self.addEventListener('fetch', (e) => {
  if (e.request.method !== 'GET' || new URL(e.request.url).origin !== location.origin) return;
  e.respondWith(
    caches.match(e.request, { ignoreSearch: true }).then((hit) => hit || fetch(e.request).then((res) => {
      const copy = res.clone();
      if (res.ok) caches.open(isAI(e.request.url) ? AI_CACHE : VERSION).then((c) => c.put(e.request, copy));
      return res;
    }).catch(() => caches.match('./index.html')))
  );
});
