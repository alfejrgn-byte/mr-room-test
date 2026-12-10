// 자동 생성(scripts/gen-sw.mjs). 판 261210-1749, 내용 지문 f88edfa86f8f
// 같은 출처에 이 앱이 여러 하위 경로로 올라가도 서로의 저장본을 지우지 않게 범위를 이름에 넣는다
const PREFIX = 'bhmr-b0|' + self.registration.scope + '|';
const CACHE = PREFIX + '261210-1749.f88edfa86f8f';
const PRECACHE = [
 "./assets/alignment-Bj1iSMhK.js",
 "./assets/boot-4rnuNqNV.js",
 "./assets/boot-CeN810K0.css",
 "./assets/data-CwcsgSWR.js",
 "./assets/handheld-AuiiyQPc.js",
 "./assets/headmount-C6XjfEwz.js",
 "./assets/index-Cy8EFrVR.js",
 "./assets/marker-DCAXRv62.js",
 "./assets/marker-pose-BbsilMFN.js",
 "./assets/metrics-LV6CFy8a.js",
 "./assets/phone-ar-CqzTPQgF.js",
 "./assets/quest-CQBfIm8E.js",
 "./assets/store-CWirlUkc.js",
 "./assets/three.core-DLoFlmu7.js",
 "./assets/three.module-BSTaHhQl.js",
 "./assets/xr-common-CKYXeqft.js",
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
