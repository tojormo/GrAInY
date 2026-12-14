// 稲作作業記録：画面と地図タイルを端末に保存し、表示を速くして圏外でも開けるようにする。
// GAS との通信は保存しない（記録の一時保存は index.html 側の IndexedDB が行う）。
const CACHE = 'task-v12';            // 画面（HTML・Leaflet・ロゴなど）。中身を変えたら番号を上げる
const TILES = 'task-tiles-v1';      // 地図タイル。画面を更新しても消さない
const TILE_MAX = 2500;              // 保存するタイルの上限（航空写真で約50MB）
const SHELL = [
  './', 'index.html', 'manifest.webmanifest', 'GrAInY_logo.png',
  'favicon.svg', 'favicon.ico', 'icon-180.png', 'icon-192.png', 'icon-512.png', 'icon-maskable-192.png', 'icon-maskable-512.png',
  'https://unpkg.com/leaflet@1.9.4/dist/leaflet.css',
  'https://unpkg.com/leaflet@1.9.4/dist/leaflet.js'
];

self.addEventListener('install', e => {
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(SHELL)).then(() => self.skipWaiting()));
});

self.addEventListener('activate', e => {
  e.waitUntil(caches.keys()
    .then(keys => Promise.all(keys.filter(k => k !== CACHE && k !== TILES).map(k => caches.delete(k))))
    .then(() => self.clients.claim()));
});

// 地図タイル：一度表示したものは端末から出す。なければ取りに行って保存する。
let puts = 0;
async function tile(req) {
  const cache = await caches.open(TILES);
  const hit = await cache.match(req);
  if (hit) return hit;
  const res = await fetch(req);
  if (res.ok) {
    cache.put(req, res.clone());
    if (++puts % 50 === 0) trim(cache);
  }
  return res;
}
// 上限を超えたら、古く保存したものから消す
async function trim(cache) {
  const keys = await cache.keys();
  if (keys.length > TILE_MAX) await Promise.all(keys.slice(0, keys.length - TILE_MAX + 200).map(k => cache.delete(k)));
}

self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET') return;
  const url = new URL(e.request.url);
  if (url.hostname === 'server.arcgisonline.com' || url.hostname.endsWith('.tile.openstreetmap.org')) {
    e.respondWith(tile(e.request));
    return;
  }
  const isShell = url.origin === location.origin || url.hostname === 'unpkg.com' || url.hostname.endsWith('gstatic.com') || url.hostname === 'fonts.googleapis.com';
  if (!isShell) return;
  // 画面は、つながるときは新しいものを取り、保存も更新する。つながらないときは保存済みを返す。
  e.respondWith(
    fetch(e.request).then(r => {
      const copy = r.clone();
      caches.open(CACHE).then(c => c.put(e.request, copy));
      return r;
    }).catch(() => caches.match(e.request, { ignoreSearch: true }))
  );
});
