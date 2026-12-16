/* عامل خدمة صفحة الإدارة فقط (نطاقه admin.html) ولا يمس عامل خدمة النظام الرئيسي */
const C = 'admin-shell-v1';
self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', e => e.waitUntil(
  caches.keys().then(k => Promise.all(k.filter(x => x !== C).map(x => caches.delete(x)))).then(() => self.clients.claim())
));
// الشبكة أولاً دائماً ليصلك آخر إصدار، والنسخة المحفوظة فقط عند انقطاع الإنترنت
self.addEventListener('fetch', e => {
  const r = e.request;
  if (r.method !== 'GET' || r.mode !== 'navigate') return;
  e.respondWith(fetch(r).then(res => {
    const copy = res.clone(); caches.open(C).then(c => c.put(r, copy)); return res;
  }).catch(() => caches.match(r)));
});
