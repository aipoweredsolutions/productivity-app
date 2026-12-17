/* Productivity Planner offline support (service worker).
   - The app page is network first: when online you always get the latest version. When offline, on a very
     slow connection, or if the server has a problem, you get the copy saved on your last visit.
   - Icons and the manifest are cache first.
   - Nothing else is touched.
   Change VERSION when you change the icons or the manifest, so everyone gets the new files. */
const VERSION = 'v1.4.0';
const CACHE = 'productivity-planner-' + VERSION;
const APP_PAGE = './';
const STATIC_FILES = [
  './manifest.webmanifest',
  './icons/icon-192.png',
  './icons/icon-512.png',
  './icons/icon-maskable-512.png',
  './icons/apple-touch-icon.png'
];
const STATIC_URLS = STATIC_FILES.map(path => new URL(path, self.location.href).href);
const NETWORK_TIMEOUT = 4000;

/* Saves a good same-site response. A response that arrived through a redirect can't be replayed for a
   page load, so a clean copy is stored instead. Pass a clone if the response is also being returned. */
async function store(cache, key, response) {
  if (!response || !response.ok || response.type !== 'basic') return;
  if (response.redirected) {
    response = new Response(await response.blob(), { status: response.status, statusText: response.statusText, headers: response.headers });
  }
  await cache.put(key, response);
}

self.addEventListener('install', event => {
  event.waitUntil((async () => {
    const cache = await caches.open(CACHE);
    const page = await fetch(APP_PAGE, { cache: 'no-cache' });
    if (!page.ok) throw new Error('The app page could not be saved for offline use.');
    await store(cache, APP_PAGE, page);
    /* Icons and the manifest are saved if available. A missing one is fetched again when it is needed. */
    await Promise.all(STATIC_FILES.map(url => fetch(url, { cache: 'no-cache' }).then(response => store(cache, url, response)).catch(() => {})));
    await self.skipWaiting();
  })());
});

self.addEventListener('activate', event => {
  event.waitUntil((async () => {
    const keys = await caches.keys();
    await Promise.all(keys.filter(key => key.startsWith('productivity-planner-') && key !== CACHE).map(key => caches.delete(key)));
    await self.clients.claim();
  })());
});

function isAppPage(url) {
  const scope = new URL(self.registration.scope);
  return url.origin === scope.origin && (url.pathname === scope.pathname || url.pathname === scope.pathname + 'index.html');
}

async function savedAppPage() {
  const cache = await caches.open(CACHE);
  return cache.match(APP_PAGE, { ignoreVary: true });
}

function offlinePage() {
  return new Response('<!doctype html><html lang="en"><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><title>Productivity Planner</title>' +
    '<body style="font-family:system-ui,sans-serif;max-width:32rem;margin:15vh auto;padding:0 1.5rem;line-height:1.5"><h1>You’re offline</h1>' +
    '<p>Open Productivity Planner once while you’re online. After that it works offline too.</p></body></html>',
    { status: 503, headers: { 'Content-Type': 'text/html; charset=utf-8' } });
}

async function openAppPage(network) {
  try {
    const response = await Promise.race([network, new Promise((_, reject) => setTimeout(() => reject(new Error('Slow network')), NETWORK_TIMEOUT))]);
    if (response.ok || response.type === 'opaqueredirect') return response;
    /* A server problem should never lock anyone out of their planner: use the saved copy if there is one. */
    return (await savedAppPage()) || response;
  } catch (error) {
    return (await savedAppPage()) || network.catch(offlinePage);
  }
}

async function cacheFirst(request, key) {
  const cache = await caches.open(CACHE);
  const saved = await cache.match(key, { ignoreVary: true });
  if (saved) return saved;
  const response = await fetch(request);
  await store(cache, key, response.clone());
  return response;
}

self.addEventListener('fetch', event => {
  const request = event.request;
  if (request.method !== 'GET') return;
  const url = new URL(request.url);
  if (request.mode === 'navigate' && isAppPage(url)) {
    const network = fetch(request);
    /* Save a fresh copy for next time, even if the saved copy is shown because the network is slow.
       The copy is taken as soon as the response arrives, before the page starts reading it. */
    event.waitUntil(network.then(response => {
      const copy = response.clone();
      return caches.open(CACHE).then(cache => store(cache, APP_PAGE, copy));
    }).catch(() => {}));
    event.respondWith(openAppPage(network));
    return;
  }
  const key = url.origin + url.pathname;
  if (STATIC_URLS.includes(key)) event.respondWith(cacheFirst(request, key));
});
