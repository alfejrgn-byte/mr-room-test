// 자동 생성(scripts/gen-sw.mjs). 판 261211-0058, 내용 지문 6e34475481b2
// 같은 출처에 이 앱이 여러 하위 경로로 올라가도 서로의 저장본을 지우지 않게 범위를 이름에 넣는다
const PREFIX = 'bhmr-b0|' + self.registration.scope + '|';
const CACHE = PREFIX + '261211-0058.6e34475481b2';
const PRECACHE = [
 "./assets/alignment-Ca1oj6zq.js",
 "./assets/data-DXQOaNp9.js",
 "./assets/handheld-B4Ug2tmS.js",
 "./assets/headmount-BkYH-BV-.js",
 "./assets/index-BdbS2DJu.js",
 "./assets/layout-C2ydIxhl.js",
 "./assets/layout-CeN810K0.css",
 "./assets/marker-BGLxHmTW.js",
 "./assets/metrics-BjPWBgQH.js",
 "./assets/phone-ar-C74HCbRl.js",
 "./assets/quest-Bnj2tP8f.js",
 "./assets/store-De2z3ybn.js",
 "./assets/three.module-VAasaFi0.js",
 "./assets/xr-common-BTlYPrHh.js",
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
// 통신 먼저 + 시간 제한(N-01): 제한 시간 안에 응답이 없으면 저장본을 주고, 통신 응답은 뒤에서 저장본만 갱신한다.
// 저장본이 없으면 통신을 끝까지 기다린다. 통신 실패·오류 응답도 저장본이 있으면 저장본.
function networkFirst(e, key, timeoutMs) {
  const net = fetch(e.request.url, { cache: 'no-cache', credentials: 'same-origin' }).then((res) => {
    if (res.ok) {
      const copy = res.clone();
      caches.open(CACHE).then((c) => c.put(key, copy));
    }
    return res;
  });
  e.waitUntil(net.catch(() => {}));
  const cached = () => caches.open(CACHE).then((c) => c.match(key, { ignoreSearch: true }));
  const offline = () => new Response('오프라인 저장본 없음', { status: 504, headers: { 'content-type': 'text/plain; charset=utf-8' } });
  const timer = new Promise((r) => setTimeout(r, timeoutMs, 'timeout'));
  return Promise.race([net.catch(() => 'error'), timer]).then(async (r) => {
    if (r !== 'timeout' && r !== 'error' && r.ok) return r;
    const hit = await cached();
    if (hit) return hit;
    if (r === 'timeout') return net.catch(offline);
    return r === 'error' ? offline() : r;
  });
}
self.addEventListener('fetch', (e) => {
  if (e.request.method !== 'GET') return;
  const url = new URL(e.request.url);
  if (url.origin !== location.origin) return;
  // 화면 이동(HTML): 통신 먼저. 폴더 주소(…/저장소/)는 index.html 저장본과 같은 것으로 본다
  if (e.request.mode === 'navigate') {
    const key = url.pathname.endsWith('/') ? new URL('index.html', url).href : url.origin + url.pathname;
    e.respondWith(networkFirst(e, key, 2500));
    return;
  }
  // 판 번호·게시 배치: 통신 먼저
  if (url.pathname.endsWith('/version.json') || url.pathname.endsWith('/layout.json')) {
    e.respondWith(networkFirst(e, url.origin + url.pathname, 2000));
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
