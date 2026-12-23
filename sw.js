/* Apex service worker — generated at build time */
const CACHE = "apex-0c6f34c39f";
const PRECACHE = ["/","/assets/CountUp-_zEDnclM.js","/assets/Disclosure-DYaVC8AZ.js","/assets/Segmented-CIagSiET.js","/assets/StatusBadge-BVqVOUDN.js","/assets/cairo-arabic-wght-normal-CJWMIGCx.woff2","/assets/cairo-latin-wght-normal-PfPtmrPZ.woff2","/assets/calculator-BaAEryy7.js","/assets/calculator-DnqG2wEv.js","/assets/download-wD1cY8U3.js","/assets/foods-Dg1ulFmd.js","/assets/index-CRkUS7kq.css","/assets/index-DygDAttb.js","/assets/plus-jakarta-sans-latin-wght-normal-eXO_dkmS.woff2","/assets/profile-CDhrp1Rg.js","/assets/program-DzZaqrB3.js","/assets/reports-DetCZ-yt.js","/assets/review-CnEoZPju.js","/assets/routes-BX53gOHa.js","/assets/salad-BzBwfUn6.js","/assets/scale-DP-mDnms.js","/assets/text-CDFaqr3d.js","/assets/useExportImage-D0dkX-0c.js","/favicon.svg","/icons/apple-touch-icon.png","/icons/icon-192.png","/icons/icon-512.png","/manifest.webmanifest"];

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
      ),
  );
});

// A new version waits until the app asks it to take over (the "Update" button).
self.addEventListener("message", (event) => {
  if (event.data?.type === "SKIP_WAITING") self.skipWaiting();
  if (event.data?.type === "HAS") event.ports[0]?.postMessage(event.data.urls.every((u) => PRECACHE.includes(u)));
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
      // "no-cache" asks the server each time: a page held by the browser's own cache could
      // point at files that the latest upload no longer has.
      fetch(req.url, { cache: "no-cache", credentials: "same-origin" }).catch(() =>
        caches.match("/", { ignoreVary: true }).then((r) => r || Response.error()),
      ),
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
