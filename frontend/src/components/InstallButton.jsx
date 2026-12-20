import { useState, useSyncExternalStore } from 'react'

import { tr } from '../i18n/index.jsx'
import { clearInstallPrompt, getInstallPrompt, subscribeInstallPrompt } from '../pwa/installPrompt.js'
import Icon from './Icon.jsx'

// زر "تثبيت التطبيق":
//  - كروم/إيدج (أندرويد وسطح المكتب): بيفتح نافذة التثبيت مباشرة.
//  - iPhone / iPad (سفاري): مفيش تثبيت تلقائي، فبيعرض خطوات "إضافة إلى الشاشة الرئيسية".
//  - لو التطبيق متثبّت أصلاً أو المتصفح مش بيدعم التثبيت: الزر مش بيظهر.
// variant: 'card' (صفحة الدخول) | 'menu' (قايمة المستخدم) | 'nav' (عنصر قايمة جانبية)

function isStandalone() {
  if (typeof window === 'undefined') return false
  return (window.matchMedia && window.matchMedia('(display-mode: standalone)').matches) || window.navigator.standalone === true
}

function isIos() {
  if (typeof navigator === 'undefined') return false
  const ua = navigator.userAgent || ''
  const iPadOs = navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1
  return /iphone|ipad|ipod/i.test(ua) || iPadOs
}

function DownloadIcon({ size = 18 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"
         strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M12 3v12M7 10l5 5 5-5M5 21h14" />
    </svg>
  )
}

export default function InstallButton({ variant = 'nav' }) {
  const promptEvent = useSyncExternalStore(subscribeInstallPrompt, getInstallPrompt, () => null)
  const [showIosHelp, setShowIosHelp] = useState(false)

  if (isStandalone()) return null
  const ios = !promptEvent && isIos()
  if (!promptEvent && !ios) return null

  async function install() {
    if (!promptEvent) {
      setShowIosHelp((v) => !v)
      return
    }
    promptEvent.prompt()
    await promptEvent.userChoice.catch(() => {})
    clearInstallPrompt() // الحدث بيتستخدم مرة واحدة بس
  }

  const label = variant === 'card' ? tr("تثبيت التطبيق على جهازك") : tr("تثبيت التطبيق")
  const iosHelp = showIosHelp && (
    <p className="install-hint" role="note">
      {tr("في سفاري: اضغط زر المشاركة ثم «إضافة إلى الشاشة الرئيسية».")}
    </p>
  )

  if (variant === 'menu') {
    return (
      <>
        <button className="menu-item" role="menuitem" type="button" onClick={install}>
          <DownloadIcon /> {label}
        </button>
        {iosHelp}
      </>
    )
  }
  if (variant === 'card') {
    return (
      <div className="install-wrap">
        <button className="install-btn" type="button" onClick={install}>
          <DownloadIcon /> {label}
        </button>
        {iosHelp}
      </div>
    )
  }
  return (
    <>
      <button className="nav-link" type="button" onClick={install}>
        <Icon name="plus" />
        <span>{label}</span>
      </button>
      {iosHelp}
    </>
  )
}
