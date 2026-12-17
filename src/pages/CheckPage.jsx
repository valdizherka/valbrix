import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { trackEnquiry } from '../seo/track'

// Meta Ads landing page: four questions. Fitting answers go on to /termin
// (the booking page, the event Meta will optimise for). A wrong answer on
// area or budget ends the quiz politely, so it never becomes a lead.
const questions = [
  {
    id: 'business',
    q: 'Was für einen Betrieb haben Sie?',
    options: [
      { label: 'Handwerk oder Bau' },
      { label: 'Praxis, Gesundheit oder Beauty' },
      { label: 'Gastronomie oder Hotel' },
      { label: 'Laden oder Einzelhandel' },
      { label: 'Andere Dienstleistung' },
    ],
  },
  {
    id: 'area',
    q: 'Wo ist Ihr Betrieb?',
    options: [
      { label: 'Kaufbeuren' },
      { label: 'Ostallgäu oder sonst im Allgäu' },
      { label: 'Außerhalb des Allgäus', stop: 'area' },
    ],
  },
  {
    id: 'profile',
    q: 'Haben Sie ein Google-Unternehmensprofil (der Eintrag bei Google Maps)?',
    options: [
      { label: 'Ja' },
      { label: 'Nein' },
      { label: 'Weiß ich nicht' },
    ],
  },
  {
    id: 'budget',
    q: 'Unsere Betreuung für Google Maps und KI-Suche kostet 1.000 € im Monat. Passt das, wenn es sich für Ihren Betrieb rechnet?',
    options: [
      { label: 'Ja, das passt' },
      { label: 'Das ist mir im Moment zu viel', stop: 'budget' },
    ],
  },
]

const stopCopy = {
  area: {
    h: 'Danke für Ihre Antworten.',
    p: 'Wir arbeiten nur mit Betrieben im Allgäu, weil wir die Orte und den Markt hier kennen. Für Ihren Standort sind wir deshalb nicht die richtige Wahl.',
  },
  budget: {
    h: 'Danke für Ihre ehrliche Antwort.',
    p: 'Dann ist eine monatliche Betreuung gerade nicht das Richtige. In unserem Ratgeber finden Sie Dinge, die Sie selbst und ohne Kosten für Ihre Sichtbarkeit tun können.',
  },
}

export default function CheckPage() {
  const navigate = useNavigate()
  const [step, setStep] = useState(0)
  const [stopped, setStopped] = useState(null)

  function choose(option) {
    if (option.stop) {
      trackEnquiry(`check-stop-${option.stop}`)
      setStopped(option.stop)
      return
    }
    if (step + 1 < questions.length) {
      setStep(step + 1)
      return
    }
    trackEnquiry('check-qualified')
    navigate('/termin')
  }

  const current = questions[step]

  return (
    <section className="relative py-20 md:py-28 overflow-hidden">
      <div className="max-w-2xl mx-auto px-6">
        <div className="section-label mb-5">Kostenloser Sichtbarkeits-Check</div>
        <h1 className="font-display font-black text-3xl md:text-5xl text-gray-900 tracking-tight leading-tight mb-5">
          Finden Ihre Kunden Sie bei Google Maps und in ChatGPT?
        </h1>
        <p className="text-gray-600 text-lg leading-relaxed mb-10">
          In 20 Minuten zeige ich Ihnen, wo Ihr Betrieb heute steht und was Sie davon abhält, öfter gefunden zu werden. Vorher vier kurze Fragen, damit der Termin sich für Sie lohnt.
        </p>

        {stopped ? (
          <div className="glass-card rounded-2xl p-7 md:p-9">
            <h2 className="font-display font-bold text-gray-900 text-2xl mb-4">{stopCopy[stopped].h}</h2>
            <p className="text-gray-600 leading-relaxed mb-7">{stopCopy[stopped].p}</p>
            <Link to="/ratgeber" className="btn-outline">Zum Ratgeber</Link>
          </div>
        ) : (
          <div className="glass-card rounded-2xl p-7 md:p-9">
            <div className="flex items-center justify-between mb-5">
              <span className="text-sm font-semibold text-gray-500">
                Frage {step + 1} von {questions.length}
              </span>
              {step > 0 && (
                <button
                  type="button"
                  onClick={() => setStep(step - 1)}
                  className="text-sm text-gray-500 hover:text-gray-900"
                >
                  ← Zurück
                </button>
              )}
            </div>
            <div className="h-1.5 rounded-full bg-gray-200 mb-7 overflow-hidden">
              <div
                className="h-full rounded-full transition-all duration-300"
                style={{ width: `${(step / questions.length) * 100}%`, background: '#b8860a' }}
              />
            </div>
            <h2 className="font-display font-bold text-gray-900 text-xl md:text-2xl leading-snug mb-6">
              {current.q}
            </h2>
            <div className="grid gap-3">
              {current.options.map((option) => (
                <button
                  key={option.label}
                  type="button"
                  onClick={() => choose(option)}
                  className="w-full text-left px-5 py-4 rounded-xl bg-white border border-gray-200 text-gray-900 font-medium hover:border-gray-400 hover:bg-gray-50 transition-colors duration-150"
                >
                  {option.label}
                </button>
              ))}
            </div>
          </div>
        )}

        <p className="text-sm text-gray-500 mt-6">
          Kostenlos und unverbindlich. Mit Valdi Zherka, Valbrix Digital aus Kaufbeuren.
        </p>
      </div>
    </section>
  )
}
