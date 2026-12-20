// Service worker بسيط: وظيفته إن المتصفح يعتبر الموقع "تطبيق" قابل للتثبيت.
// مقصود إنه ما بيخزّن (cache) أي صفحات أو طلبات API، عشان ما يظهرش محتوى قديم بعد أي تحديث.
self.addEventListener('install', () => self.skipWaiting())
self.addEventListener('activate', (event) => event.waitUntil(self.clients.claim()))
self.addEventListener('fetch', () => {
  // من غير respondWith: كل الطلبات بتروح للشبكة زي ما هي
})
