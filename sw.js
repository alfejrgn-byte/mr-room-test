// 자동 생성(scripts/gen-sw.mjs). 판 261210-1726, 내용 지문 61673895d2dd
// 같은 출처에 이 앱이 여러 하위 경로로 올라가도 서로의 저장본을 지우지 않게 범위를 이름에 넣는다
const PREFIX = 'bhmr-b0|' + self.registration.scope + '|';
const CACHE = PREFIX + '261210-1726.61673895d2dd';
const PRECACHE = [
 "./assets/alignment-C-D_wH3z.js",
 "./assets/boot-2B5vrlUB.css",
 "./assets/boot-C_1z1bYn.js",
 "./assets/data-BvFAXP-z.js",
 "./assets/handheld-CzC5E6M1.js",
 "./assets/headmount-CMMlahER.js",
 "./assets/index-WJ7vB6v0.js",
 "./assets/marker-DO6P3_f_.js",
 "./assets/marker-pose-RK3uLd4t.js",
 "./assets/metrics-YS1cNrfC.js",
 "./assets/phone-ar-DagsEd2o.js",
 "./assets/quest-BVzeqNkv.js",
 "./assets/store-CWirlUkc.js",
 "./assets/three.core-DLoFlmu7.js",
 "./assets/three.module-BSTaHhQl.js",
 "./assets/xr-common-BHfJ0uRP.js",
 "./data.html",
 "./favicon.svg",
 "./handheld.html",
 "./headmount.html",
 "./index.html",
 "./manifest.webmanifest",
 "./marker.html",
 "./quest.html",
 "./version.json"
];
self.addEventListener('install', (e) => {
  e.waitUntil(caches.open(CACHE).then((c) => c.addAll(PRECACHE.map((u) => new Request(u, { cache: 'reload' })))).then(() => self.skipWaiting()));
});
self.addEventListener('activate', (e) => {
  e.waitUntil(caches.keys().then((ks) => Promise.all(ks.filter((k) => k.startsWith(PREFIX) && k !== CACHE).map((k) => caches.delete(k)))).then(() => self.clients.claim()));
});
function networkFirst(req, key) {
  return fetch(req.url, { cache: 'no-cache', credentials: 'same-origin' })
    .then((res) => {
      if (res.ok) caches.open(CACHE).then((c) => c.put(key, res.clone()));
      return res;
    })
    .catch(() => caches.open(CACHE).then((c) => c.match(key, { ignoreSearch: true })).then((hit) => hit || new Response('오프라인 저장본 없음', { status: 504, headers: { 'content-type': 'text/plain; charset=utf-8' } })));
}
self.addEventListener('fetch', (e) => {
  if (e.request.method !== 'GET') return;
  const url = new URL(e.request.url);
  if (url.origin !== location.origin) return;
  // 화면 이동(HTML): 통신 먼저. 폴더 주소(…/저장소/)는 index.html 저장본과 같은 것으로 본다
  if (e.request.mode === 'navigate') {
    const key = url.pathname.endsWith('/') ? new URL('index.html', url).href : url.origin + url.pathname;
    e.respondWith(networkFirst(e.request, key));
    return;
  }
  // 판 번호·게시 배치: 통신 먼저
  if (url.pathname.endsWith('/version.json') || url.pathname.endsWith('/layout.json')) {
    e.respondWith(networkFirst(e.request, url.origin + url.pathname));
    return;
  }
  // 나머지: 저장본 먼저, 없으면 통신 후 저장
  e.respondWith(
    caches.open(CACHE).then((c) => c.match(e.request, { ignoreSearch: true }).then((hit) => hit || fetch(e.request).then((res) => {
      if (res.ok) c.put(e.request, res.clone());
      return res;
    }))),
  );
});
