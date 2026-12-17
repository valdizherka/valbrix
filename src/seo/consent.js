// Cookie consent and the Meta Pixel. The Pixel loads only after the visitor
// clicks "Akzeptieren" in the cookie banner. Without consent nothing is sent
// to Meta.
//
// META_PIXEL_ID: the Pixel (dataset) ID from Meta Events Manager.
// Empty = no Pixel, no cookie banner, no "Cookie-Einstellungen" link.
export const META_PIXEL_ID = '1665451698662175'

const KEY = 'valbrix-consent'

// 'granted', 'denied' or null (not asked yet).
export function getConsent() {
  try {
    const v = localStorage.getItem(KEY)
    return v === 'granted' || v === 'denied' ? v : null
  } catch {
    return null
  }
}

export function setConsent(value) {
  try {
    localStorage.setItem(KEY, value)
  } catch {
    // Private mode: the choice lasts for this page view only.
  }
  if (value === 'granted') loadPixel()
  // Revoking takes full effect on the next page load (Meta's script stays in
  // memory until then), so reload to drop it now.
  if (value === 'denied' && typeof window !== 'undefined' && window.fbq) window.location.reload()
}

// Opens the banner again (footer link "Cookie-Einstellungen").
export function openConsentBanner() {
  window.dispatchEvent(new Event('valbrix-open-consent'))
}

let loaded = false

// Meta's standard base code, run only after consent.
export function loadPixel() {
  if (loaded || !META_PIXEL_ID || typeof window === 'undefined') return
  loaded = true
  /* eslint-disable */
  !function(f,b,e,v,n,t,s){if(f.fbq)return;n=f.fbq=function(){n.callMethod?
  n.callMethod.apply(n,arguments):n.queue.push(arguments)};if(!f._fbq)f._fbq=n;
  n.push=n;n.loaded=!0;n.version='2.0';n.queue=[];t=b.createElement(e);t.async=!0;
  t.src=v;s=b.getElementsByTagName(e)[0];s.parentNode.insertBefore(t,s)}(window,
  document,'script','https://connect.facebook.net/en_US/fbevents.js');
  /* eslint-enable */
  window.fbq('init', META_PIXEL_ID)
  window.fbq('track', 'PageView')
  // Loaded while already on the booking page (consent given there, or a
  // fresh visit): count the Lead now, since TerminPage's own call ran before.
  if (isTerminPath(window.location.pathname)) window.fbq('track', 'Lead')
}

export function isTerminPath(path) {
  return /^\/termin\/?$/.test(path)
}

// Sends an event only if the Pixel is loaded (so only with consent).
export function trackPixel(event) {
  if (loaded && window.fbq) window.fbq('track', event)
}

export function pixelLoaded() {
  return loaded
}
