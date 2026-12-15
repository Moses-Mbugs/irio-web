/* Irio service worker: offline support for the static site.
 *
 * - Pages: network first, falling back to the cached copy (then the home page).
 * - Hashed build assets (/_next/static) and images: cache first.
 * - Never cached: the APK download, non-GET requests and other origins
 *   (the AI chef call to Supabase always goes to the network).
 *
 * Bump VERSION to drop every old cache on the next visit.
 */
const VERSION = "v1";
const PAGES = `irio-pages-${VERSION}`;
const ASSETS = `irio-assets-${VERSION}`;
const PRECACHE = [
  "/",
  "/privacy",
  "/manifest.webmanifest",
  "/images/Irio.png",
  "/images/Irio.svg",
  "/images/favicon_io/android-chrome-192x192.png",
  "/images/favicon_io/android-chrome-512x512.png",
];
const MAX_ASSETS = 120;

self.addEventListener("install", (event) => {
  event.waitUntil(
    caches
      .open(PAGES)
      .then((cache) => cache.addAll(PRECACHE))
      .then(() => self.skipWaiting()),
  );
});

self.addEventListener("activate", (event) => {
  event.waitUntil(
    caches
      .keys()
      .then((keys) => Promise.all(keys.filter((k) => k !== PAGES && k !== ASSETS).map((k) => caches.delete(k))))
      .then(() => self.clients.claim()),
  );
});

self.addEventListener("fetch", (event) => {
  const req = event.request;
  if (req.method !== "GET") return;
  const url = new URL(req.url);
  if (url.origin !== self.location.origin) return;
  if (url.pathname.endsWith(".apk") || url.pathname === "/sw.js") return;

  if (req.mode === "navigate") {
    event.respondWith(networkFirst(req));
    return;
  }
  if (url.pathname.startsWith("/_next/static/") || url.pathname.startsWith("/images/")) {
    event.respondWith(cacheFirst(req));
    return;
  }
  event.respondWith(staleWhileRevalidate(req));
});

async function networkFirst(req) {
  const cache = await caches.open(PAGES);
  try {
    const res = await fetch(req);
    if (res.ok) cache.put(stripQuery(req), res.clone());
    return res;
  } catch {
    return (
      (await cache.match(stripQuery(req))) ||
      (await cache.match(new URL(req.url).pathname.replace(/\.html$/, ""))) ||
      (await cache.match("/")) ||
      Response.error()
    );
  }
}

async function cacheFirst(req) {
  const cache = await caches.open(ASSETS);
  const hit = await cache.match(req);
  if (hit) return hit;
  const res = await fetch(req);
  if (res.ok) {
    await cache.put(req, res.clone());
    trim(cache);
  }
  return res;
}

async function staleWhileRevalidate(req) {
  const cache = await caches.open(ASSETS);
  const hit = await cache.match(req);
  const fresh = fetch(req)
    .then((res) => {
      if (res.ok) cache.put(req, res.clone());
      return res;
    })
    .catch(() => hit || Response.error());
  return hit || fresh;
}

// Page cache keys ignore the query string, so /?source=pwa works offline.
function stripQuery(req) {
  const url = new URL(req.url);
  url.search = "";
  return url.toString();
}

async function trim(cache) {
  const keys = await cache.keys();
  for (let i = 0; i < keys.length - MAX_ASSETS; i++) await cache.delete(keys[i]);
}
