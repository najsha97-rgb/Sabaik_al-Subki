const CACHE_NAME = 'sabaik-al-subki-v6-drawer-r2-pbi-buku-infaq-v2';
const CORE_ASSETS = [
  './images/qr-infaq-duitnow.jpg',
  './',
  './index.html',
  './styles.css',
  './app.js',
  './data.js',
  './manifest.json',
  './icons/icon-192.png',
  './icons/icon-512.png',
  './icons/maskable-512.png',
  './images/Frontpage_Clean.jpg',
  './images/Frontpage_Masjid_Crop.jpg',
  './images/Portal_Clean.jpg',
  './images/MUIS_Logo_Clean.png',
  './images/kulit-ghilaf.jpg',
  './images/infografik-01.png',
  './images/infografik-02.png',
  './images/infografik-03.png',
  './images/infografik-04.png',
  './images/infografik-05.png',
  './images/infografik-06.png',
  './images/infografik-07.png',
  './images/infografik-08.png',
  './fonts/amiri-arabic-400.woff2',
  './fonts/amiri-arabic-700.woff2',
  './fonts/amiri-latin-400.woff2',
  './fonts/amiri-latin-700.woff2',
  './fonts/amiri-quran.ttf',
  './audio/damai-yang-hilang.mp3',
  './audio/hanya-tuhan-yang-tahu.mp3',
  './audio/puji-pujian.mp3',
  './audio/sepohon-kayu.mp3',
  './audio/teman-sejati.mp3',
  './audio/al-fatih-1453.mp3',
  './Gagasan_Ummah_Fadhilah_Kuasa_Nasional_dan_PBI.pdf',
];

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) => cache.addAll(CORE_ASSETS)).then(() => self.skipWaiting())
  );
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys().then((keys) => Promise.all(
      keys.filter((k) => k !== CACHE_NAME).map((k) => caches.delete(k))
    )).then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', (event) => {
  if (event.request.headers.has('range') || /\.mp3(\?|$)/i.test(event.request.url)) return;
  if (event.request.method !== 'GET') return;
  const url = new URL(event.request.url);
  if (url.origin !== self.location.origin) return;
  const isCoreTextAsset = url.origin === self.location.origin && (
    url.pathname.endsWith('/') ||
    /\.(html|js|css|json)$/i.test(url.pathname)
  );

  if (isCoreTextAsset) {
    event.respondWith(
      fetch(event.request).then((resp) => {
        if (resp && resp.status === 200 && resp.type === 'basic') {
          const clone = resp.clone();
          caches.open(CACHE_NAME).then((cache) => cache.put(event.request, clone));
        }
        return resp;
      }).catch(() => caches.match(event.request, { ignoreSearch: true }))
    );
    return;
  }

  event.respondWith(
    caches.match(event.request, { ignoreSearch: true }).then((cached) => {
      const networkFetch = fetch(event.request).then((resp) => {
        if (resp && resp.status === 200 && resp.type === 'basic') {
          const clone = resp.clone();
          caches.open(CACHE_NAME).then((cache) => cache.put(event.request, clone));
        }
        return resp;
      }).catch(() => cached);
      return cached || networkFetch;
    })
  );
});