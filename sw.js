// 자동 생성(scripts/gen-sw.mjs). 판 ad8fbe20536b
// 같은 출처에 이 앱이 여러 하위 경로로 올라가도 서로의 저장본을 지우지 않게 범위를 이름에 넣는다
const PREFIX = 'bhmr-b0|' + self.registration.scope + '|';
const CACHE = PREFIX + 'ad8fbe20536b';
const PRECACHE = [
 "./assets/alignment-CfUQNEWd.js",
 "./assets/boot-3qzzOqJc.js",
 "./assets/boot-CiWBhNcj.css",
 "./assets/data-LQUCgTu_.js",
 "./assets/handheld-Dgxx8s_L.js",
 "./assets/headmount-ZaWQ066W.js",
 "./assets/index-6trN7UZp.js",
 "./assets/marker-ItF_UMmw.js",
 "./assets/marker-pose-RK3uLd4t.js",
 "./assets/metrics-wk-USJdP.js",
 "./assets/phone-ar-D_WqVdYq.js",
 "./assets/quest-D4QS8nXb.js",
 "./assets/store-CWirlUkc.js",
 "./assets/three.core-DLoFlmu7.js",
 "./assets/three.module-BSTaHhQl.js",
 "./assets/xr-common-DG7raT3Z.js",
 "./data.html",
 "./favicon.svg",
 "./handheld.html",
 "./headmount.html",
 "./index.html",
 "./manifest.webmanifest",
 "./marker.html",
 "./quest.html"
];
self.addEventListener('install', (e) => {
  e.waitUntil(caches.open(CACHE).then((c) => c.addAll(PRECACHE)).then(() => self.skipWaiting()));
});
self.addEventListener('activate', (e) => {
  e.waitUntil(caches.keys().then((ks) => Promise.all(ks.filter((k) => k.startsWith(PREFIX) && k !== CACHE).map((k) => caches.delete(k)))).then(() => self.clients.claim()));
});
// 저장본 우선, 없으면 통신. 주소 뒤 ?emu 등 검색어는 무시하고 찾는다.
self.addEventListener('fetch', (e) => {
  if (e.request.method !== 'GET') return;
  const url = new URL(e.request.url);
  // 게시된 배치 파일은 새 판이 바로 보이도록 통신 먼저, 안 되면 저장본
  if (url.origin === location.origin && url.pathname.endsWith('/layout.json')) {
    e.respondWith(fetch(e.request, { cache: 'no-store' }).then((res) => {
      if (res.ok) caches.open(CACHE).then((c) => c.put(e.request, res.clone()));
      return res;
    }).catch(() => caches.match(e.request, { ignoreSearch: true }).then((hit) => hit || new Response('', { status: 404 }))));
    return;
  }
  // 폴더 주소(…/저장소/)로 열면 index.html 저장본을 준다
  const key = e.request.mode === 'navigate' && url.pathname.endsWith('/') ? new URL('index.html', url).href : e.request;
  e.respondWith(
    caches.open(CACHE).then((c) => c.match(key, { ignoreSearch: true }).then((hit) => hit || fetch(e.request).then((res) => {
      if (res.ok && new URL(e.request.url).origin === location.origin) c.put(e.request, res.clone());
      return res;
    }))),
  );
});
