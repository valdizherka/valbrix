import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { useLanguage } from '../context/LanguageContext'
import { META_PIXEL_ID, getConsent, setConsent, loadPixel } from '../seo/consent'

const copy = {
  de: {
    text: 'Wir möchten mit dem Meta Pixel messen, ob unsere Werbung auf Facebook und Instagram ankommt. Dafür setzt Meta Cookies. Das passiert nur, wenn Sie zustimmen. Sie können Ihre Wahl jederzeit unten auf der Seite unter „Cookie-Einstellungen“ ändern.',
    more: 'Mehr in der Datenschutzerklärung',
    decline: 'Ablehnen',
    accept: 'Akzeptieren',
  },
  en: {
    text: 'We would like to use the Meta Pixel to measure whether our ads on Facebook and Instagram work. Meta sets cookies for this. That only happens if you agree. You can change your choice at any time under "Cookie-Einstellungen" at the bottom of the page.',
    more: 'More in the privacy policy',
    decline: 'Decline',
    accept: 'Accept',
  },
}

export default function CookieBanner() {
  const { lang } = useLanguage()
  const c = copy[lang] || copy.de
  // Decided after hydration, so the prerendered HTML never contains the banner.
  const [open, setOpen] = useState(false)

  useEffect(() => {
    if (!META_PIXEL_ID) return
    const consent = getConsent()
    if (consent === 'granted') loadPixel()
    else if (consent === null) setOpen(true)

    const reopen = () => setOpen(true)
    window.addEventListener('valbrix-open-consent', reopen)
    return () => window.removeEventListener('valbrix-open-consent', reopen)
  }, [])

  if (!open) return null

  function choose(value) {
    setOpen(false)
    setConsent(value)
  }

  return (
    <div className="fixed inset-x-0 bottom-0 z-50 p-4">
      <div
        role="dialog"
        aria-label="Cookie-Einstellungen"
        className="max-w-2xl mx-auto rounded-2xl bg-white p-5 md:p-6"
        style={{ border: '1px solid #e2e8f0', boxShadow: '0 8px 30px rgba(0,0,0,0.12)' }}
      >
        <p className="text-sm text-gray-600 leading-relaxed mb-2">{c.text}</p>
        <Link to="/datenschutz" className="text-sm text-gray-500 underline hover:text-gray-900">{c.more}</Link>
        <div className="grid grid-cols-2 gap-3 mt-4">
          <button type="button" onClick={() => choose('denied')} className="btn-outline w-full">{c.decline}</button>
          <button type="button" onClick={() => choose('granted')} className="btn-outline w-full">{c.accept}</button>
        </div>
      </div>
    </div>
  )
}
