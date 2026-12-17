import { useEffect, useState } from 'react'
import { trackPixel } from '../seo/consent'

// Booking page for the free check. Reaching this page is the Meta Pixel
// "Lead" event (only with cookie consent, see seo/consent.js).
//
// BOOKING_URL: the Calendly event "Kostenloser Sichtbarkeits-Check" (20 min,
// Google Meet), as an inline embed. Empty = the page shows phone and email.
const BOOKING_URL =
  'https://calendly.com/team-valbrixdigital/sichtbarkeits-check?embed_domain=valbrixdigital.com&embed_type=Inline&hide_gdpr_banner=1'

// The calendar loads only after a click, so Calendly gets no data before the
// visitor agrees to it.
export default function TerminPage() {
  const [showCalendar, setShowCalendar] = useState(false)

  // Coming from the quiz the page would open scrolled down.
  useEffect(() => {
    window.scrollTo(0, 0)
    // Meta Pixel "Lead": the visitor reached the booking page. Only sent if the
    // Pixel is already loaded (consent given); otherwise loadPixel sends it.
    trackPixel('Lead')
  }, [])

  return (
    <section className="relative py-20 md:py-28 overflow-hidden">
      <div className="max-w-3xl mx-auto px-6">
        <div className="section-label mb-5">Letzter Schritt</div>
        <h1 className="font-display font-black text-3xl md:text-5xl text-gray-900 tracking-tight leading-tight mb-5">
          Wählen Sie Ihren Termin für den Sichtbarkeits-Check
        </h1>
        <p className="text-gray-600 text-lg leading-relaxed mb-8">
          20 Minuten per Telefon oder Video, kostenlos. Vor dem Termin schaue ich mir Ihren Betrieb bei Google und in ChatGPT an. Im Gespräch zeige ich Ihnen, was ich gefunden habe, und Sie entscheiden, ob Sie daran etwas ändern möchten.
        </p>

        {BOOKING_URL ? (
          showCalendar ? (
            <iframe
              src={BOOKING_URL}
              title="Termin buchen"
              className="w-full rounded-2xl border border-gray-200"
              style={{ height: 720 }}
            />
          ) : (
            <div className="glass-card rounded-2xl p-7 md:p-9 text-center">
              <button type="button" onClick={() => setShowCalendar(true)} className="btn-primary text-base px-8 py-4">
                <span>Kalender öffnen und Termin wählen</span>
              </button>
              <p className="text-sm text-gray-500 mt-5 max-w-md mx-auto">
                Der Kalender kommt von Calendly (USA). Mit dem Klick wird er geladen und Calendly erhält dabei Daten wie Ihre IP-Adresse. Mehr in der <a href="/datenschutz" className="underline hover:text-gray-900">Datenschutzerklärung</a>.
              </p>
            </div>
          )
        ) : (
          <div className="glass-card rounded-2xl p-7 md:p-9">
            <p className="text-gray-900 font-semibold mb-4">Rufen Sie mich an oder schreiben Sie mir, dann finden wir einen Termin:</p>
            <div className="flex flex-col sm:flex-row gap-3">
              <a href="tel:+4917660154700" className="btn-primary"><span>0176 60154700</span></a>
              <a href="mailto:team@valbrixdigital.com" className="btn-outline">team@valbrixdigital.com</a>
            </div>
          </div>
        )}

        <p className="text-sm text-gray-500 mt-6">
          Valdi Zherka, Valbrix Digital, Merowingerstraße 2, 87600 Kaufbeuren
        </p>
      </div>
    </section>
  )
}
