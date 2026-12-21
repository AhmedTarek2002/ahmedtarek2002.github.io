/* Apex service worker — generated at build time */
const CACHE = "apex-178a3f43b5";
const PRECACHE = ["/","/assets/CountUp-FOw6k3pr.js","/assets/Disclosure-9nKWNOaE.js","/assets/Segmented-OwXShPqL.js","/assets/StatusBadge-DoT42oeu.js","/assets/cairo-arabic-wght-normal-CJWMIGCx.woff2","/assets/cairo-latin-wght-normal-PfPtmrPZ.woff2","/assets/calculator-CmHiunvB.js","/assets/calculator-Y__HJFGo.js","/assets/download-D3Fe9eCr.js","/assets/foods-B1cxP2Sr.js","/assets/index-CIuTKWbF.css","/assets/index-DCoILkqp.js","/assets/nutrition-B1dUYPGH.js","/assets/plus-jakarta-sans-latin-wght-normal-eXO_dkmS.woff2","/assets/profile-D0Ef5yvf.js","/assets/program-DKYGh243.js","/assets/reports-DqNVbkZv.js","/assets/review-D3Xb5gz7.js","/assets/routes-XHWui638.js","/assets/salad-DeLfzhs5.js","/assets/scale-BWlqMPbk.js","/assets/text-CSgY3xdG.js","/assets/useData-E7pwao20.js","/assets/useExportImage-DKp6P1vl.js","/favicon.svg","/icons/apple-touch-icon.png","/icons/icon-192.png","/icons/icon-512.png","/manifest.webmanifest"];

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
