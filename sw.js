/* Apex service worker — generated at build time */
const CACHE = "apex-4a46d260ee";
const PRECACHE = ["/","/assets/CountUp-Bu_GdeWH.js","/assets/Disclosure-7M-CYJNG.js","/assets/Segmented-e7uKvbG9.js","/assets/StatusBadge-DLxy1FQ8.js","/assets/cairo-arabic-wght-normal-CJWMIGCx.woff2","/assets/cairo-latin-wght-normal-PfPtmrPZ.woff2","/assets/calculator-B4hNqjKm.js","/assets/calculator-Btz-DEX0.js","/assets/download-BY4cvbts.js","/assets/es-LnLg2KSx.js","/assets/foods-BiKgZCam.js","/assets/index-C2wEJvaA.js","/assets/index-VCWL3Gdp.css","/assets/nutrition-TQer981Z.js","/assets/plus-jakarta-sans-latin-wght-normal-eXO_dkmS.woff2","/assets/profile-D4MNRhYC.js","/assets/program-CFheYjCu.js","/assets/reports-Dk7aLdQz.js","/assets/review-DQ-NN7kq.js","/assets/routes-C5VtJ7Fr.js","/assets/salad-C5i4VXO2.js","/assets/scale-44Ee1Gj_.js","/assets/text-B9WgEDOx.js","/assets/useData-DphmNUHr.js","/favicon.svg","/icons/apple-touch-icon.png","/icons/icon-192.png","/icons/icon-512.png","/manifest.webmanifest"];

self.addEventListener("install", (event) => {
  event.waitUntil(
    caches
      .open(CACHE)
      .then((cache) =>
        Promise.all(
          PRECACHE.map((url) =>
            fetch(new Request(url, { cache: "reload" })).then((res) => {
              if (res.ok) return cache.put(url, res);
            }),
          ),
        ),
      )
      .then(() => self.skipWaiting()),
  );
});

self.addEventListener("activate", (event) => {
  event.waitUntil(
    caches
      .keys()
      .then((keys) => Promise.all(keys.filter((k) => k.startsWith("apex-") && k !== CACHE).map((k) => caches.delete(k))))
      .then(() => self.clients.claim()),
  );
});

self.addEventListener("fetch", (event) => {
  const req = event.request;
  if (req.method !== "GET") return;
  const url = new URL(req.url);
  if (url.origin !== self.location.origin) return;

  // App navigations: network first, fall back to the cached shell when offline.
  if (req.mode === "navigate") {
    event.respondWith(
      fetch(req).catch(() => caches.match("/", { ignoreVary: true }).then((r) => r || Response.error())),
    );
    return;
  }

  // Never cache the service worker itself.
  if (url.pathname === "/sw.js") return;

  // Static assets: cache first, then network (and remember it).
  event.respondWith(
    caches.match(req, { ignoreVary: true }).then(
      (hit) =>
        hit ||
        fetch(req).then((res) => {
          if (res.ok && (url.pathname.startsWith("/assets/") || url.pathname.startsWith("/icons/"))) {
            const copy = res.clone();
            caches.open(CACHE).then((c) => c.put(req, copy));
          }
          return res;
        }),
    ),
  );
});
