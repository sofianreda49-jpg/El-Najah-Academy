// بيمسك حدث التثبيت (beforeinstallprompt) من أول تحميل للتطبيق.
// السبب: الحدث بيتبعت مرة واحدة بدري، وممكن يفوت المكوّن لو لسه ما اتعرضش.

let deferred = null
const subscribers = new Set()
const notify = () => subscribers.forEach((fn) => fn())

export function getInstallPrompt() {
  return deferred
}

export function subscribeInstallPrompt(fn) {
  subscribers.add(fn)
  return () => subscribers.delete(fn)
}

export function clearInstallPrompt() {
  deferred = null
  notify()
}

if (typeof window !== 'undefined') {
  window.addEventListener('beforeinstallprompt', (event) => {
    event.preventDefault() // نخفي شريط كروم التلقائي ونعرض زرارنا بدله
    deferred = event
    notify()
  })
  window.addEventListener('appinstalled', clearInstallPrompt)
}
