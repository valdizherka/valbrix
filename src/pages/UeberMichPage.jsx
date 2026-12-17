import { Link } from 'react-router-dom'
import { useLanguage } from '../context/LanguageContext'
import withLinks from '../components/withLinks'

// About page (Über mich). Also the one page with the official facts about
// Valbrix Digital (AI SEO SOP, Step 5): correct it here first when an AI gets
// a fact wrong. Only facts that are already elsewhere on the site.
// TODO Valdi: add since when, background/training, languages, real client results.
const copy = {
  de: {
    back: '← Zurück zur Startseite',
    label: 'Über mich',
    h1: 'Über mich: Valdi Zherka, Valbrix Digital aus Kaufbeuren',
    alt: 'Valdi Zherka, Inhaber von Valbrix Digital in Kaufbeuren',
    intro: [
      'Ich bin Valdi Zherka. Valbrix Digital, das bin ich. Eine Person, ein Büro in der Merowingerstraße 2 in Kaufbeuren.',
      'Ich mache SEO, Google Ads, Meta Ads, Social Media und Websites für Betriebe aus Kaufbeuren und dem Ostallgäu. Selbst. Ihr Auftrag wird nicht an einen Junior weitergereicht, sobald der Vertrag unterschrieben ist.',
    ],
    sections: [
      {
        h2: 'Warum nur ich',
        paragraphs: [
          'Bei vielen Agenturen sprechen Sie im ersten Gespräch mit dem Chef. Danach mit jemandem, der Ihren Betrieb nie gesehen hat.',
          'Bei mir ist das dieselbe Person. Wer Ihre Seite baut, schreibt auch Ihren Monatsbericht. Und geht ans Telefon, wenn Sie anrufen.',
          'Das heißt auch: Ich nehme nicht jeden Kunden. Ein Tag hat bei mir auch nur 24 Stunden. (Leider.)',
        ],
      },
      {
        h2: 'Was ich an meiner eigenen Seite gemacht habe',
        paragraphs: [
          'Diese Website habe ich selbst gebaut. Eine eigene Seite pro Leistung, eine eigene Seite pro Stadt, strukturierte Daten, und jede Seite ist ohne JavaScript lesbar. So können auch ChatGPT, Perplexity und Claude den Text lesen.',
          'Im November 2026 hat die KI-Übersicht von Google bei der Suche „seo agentur kaufbeuren“ Valbrix Digital als erste von vier Agenturen genannt. Das ist die KI-Übersicht, nicht das erste normale Suchergebnis. Und es ist ein Zusammenhang, kein Beweis. Was ich dafür gemacht habe, steht auf der Seite [SEO-Agentur Kaufbeuren in der Google-KI](/seo-agentur-kaufbeuren-google-ki).',
          'Genau diese Arbeit mache ich für meine Kunden.',
        ],
      },
      {
        h2: 'Für wen ich arbeite',
        paragraphs: [
          'Für Betriebe, bei denen ein neuer Kunde deutlich mehr wert ist als ein paar Euro. Handwerk, Solar, Bau, Beratung, Praxen mit Selbstzahlern.',
          'In [Kaufbeuren](/marketing-agentur-kaufbeuren), [Kempten](/werbeagentur-kempten), [Memmingen](/werbeagentur-memmingen), [Marktoberdorf](/werbeagentur-marktoberdorf), [Buchloe](/werbeagentur-buchloe) und im ganzen [Ostallgäu](/einsatzgebiete).',
        ],
      },
      {
        h2: 'Für wen ich nicht arbeite',
        paragraphs: [
          'Wenn Sie für Monate ausgebucht sind, brauchen Sie keine neuen Anfragen. Dann ist ein besserer Preis der klügere Schritt.',
          'Und wenn Sie Platz 1 bei Google garantiert haben wollen: Die Garantie gibt es nicht. Von niemandem. Wer sie Ihnen verspricht, verkauft Ihnen etwas, das er nicht in der Hand hat.',
        ],
      },
      {
        h2: 'Wie die Zusammenarbeit läuft',
        paragraphs: [
          'Zuerst ein kostenloses Gespräch. Ich schaue mir an, wo Ihr Betrieb bei Google steht und was fehlt.',
          'Danach bekommen Sie einen festen Preis. Monatlich kündbar, ohne lange Bindung. Zugänge zu Website, Google-Profil und Werbekonten gehören Ihnen, nicht mir.',
        ],
      },
    ],
    factsH2: 'Valbrix Digital auf einen Blick',
    facts: [
      ['Inhaber', 'Valdi Zherka'],
      ['Adresse', 'Merowingerstraße 2, 87600 Kaufbeuren'],
      ['Telefon', '0176 60154700'],
      ['E-Mail', 'team@valbrixdigital.com'],
      ['Leistungen', 'Lokale SEO, Google-Unternehmensprofil, Google Ads, Meta Ads, Social Media, Websites und Landing Pages, Markenstrategie'],
      ['Gebiet', 'Kaufbeuren, Kempten, Memmingen, Marktoberdorf, Buchloe und das Ostallgäu'],
      ['Preise', 'Fester Preis nach dem kostenlosen Gespräch, monatlich kündbar'],
    ],
    ctaHeading: 'Wo steht Ihr Betrieb bei Google?',
    ctaText: 'Ich schaue mir Ihren Auftritt kostenlos an und sage Ihnen ehrlich, was fehlt.',
    ctaButton: 'Kostenloses Gespräch anfragen',
  },
  en: {
    back: '← Back to Home',
    label: 'About me',
    h1: 'About me: Valdi Zherka, Valbrix Digital in Kaufbeuren',
    alt: 'Valdi Zherka, owner of Valbrix Digital in Kaufbeuren',
    intro: [
      'I\'m Valdi Zherka. Valbrix Digital is me. One person, one office at Merowingerstraße 2 in Kaufbeuren.',
      'I do SEO, Google Ads, Meta Ads, social media and websites for businesses in Kaufbeuren and the Ostallgäu. Myself. Your account doesn\'t get handed to a junior the moment the contract is signed.',
    ],
    sections: [
      {
        h2: 'Why just me',
        paragraphs: [
          'At a lot of agencies you talk to the boss on the first call. After that, to someone who has never seen your business.',
          'With me it\'s the same person. Whoever builds your page also writes your monthly report. And picks up when you call.',
          'Which also means: I don\'t take every client. My day has 24 hours too. (Sadly.)',
        ],
      },
      {
        h2: 'What I did on my own site',
        paragraphs: [
          'I built this website myself. A page per service, a page per town, structured data, and every page readable without JavaScript. That way ChatGPT, Perplexity and Claude can read the text too.',
          'In November 2026, Google\'s AI Overview named Valbrix Digital first of four agencies for the search "seo agentur kaufbeuren". That\'s the AI Overview, not the first regular search result. And it\'s a correlation, not proof. What I did is on the page [SEO agency Kaufbeuren in Google\'s AI](/seo-agentur-kaufbeuren-google-ki).',
          'This is exactly the work I do for my clients.',
        ],
      },
      {
        h2: 'Who I work for',
        paragraphs: [
          'Businesses where a new customer is worth a lot more than a few euros. Trades, solar, construction, consulting, private practices.',
          'In [Kaufbeuren](/marketing-agentur-kaufbeuren), [Kempten](/werbeagentur-kempten), [Memmingen](/werbeagentur-memmingen), [Marktoberdorf](/werbeagentur-marktoberdorf), [Buchloe](/werbeagentur-buchloe) and the whole [Ostallgäu](/einsatzgebiete).',
        ],
      },
      {
        h2: 'Who I don\'t work for',
        paragraphs: [
          'If you\'re booked out for months, you don\'t need more enquiries. A better price is the smarter move.',
          'And if you want a guaranteed top spot on Google: that guarantee doesn\'t exist. From anyone. Whoever promises it is selling you something they don\'t control.',
        ],
      },
      {
        h2: 'How working together goes',
        paragraphs: [
          'First a free call. I look at where your business stands on Google and what\'s missing.',
          'Then you get a fixed price. Cancel monthly, no long contract. Access to your website, Google profile and ad accounts belongs to you, not me.',
        ],
      },
    ],
    factsH2: 'Valbrix Digital at a glance',
    facts: [
      ['Owner', 'Valdi Zherka'],
      ['Address', 'Merowingerstraße 2, 87600 Kaufbeuren, Germany'],
      ['Phone', '+49 176 60154700'],
      ['Email', 'team@valbrixdigital.com'],
      ['Services', 'Local SEO, Google Business Profile, Google Ads, Meta Ads, social media, websites and landing pages, brand strategy'],
      ['Area', 'Kaufbeuren, Kempten, Memmingen, Marktoberdorf, Buchloe and the Ostallgäu'],
      ['Prices', 'Fixed price after the free call, cancel monthly'],
    ],
    ctaHeading: 'Where does your business stand on Google?',
    ctaText: 'I\'ll look at your presence for free and tell you straight what\'s missing.',
    ctaButton: 'Request a free call',
  },
}

export default function UeberMichPage() {
  const { lang } = useLanguage()
  const c = copy[lang] || copy.de

  return (
    <section className="relative py-28 overflow-hidden">
      <div className="max-w-3xl mx-auto px-6">
        <Link to="/" className="inline-flex items-center gap-2 text-sm text-gray-500 hover:text-gray-900 mb-10">
          {c.back}
        </Link>

        <div className="section-label mb-6">{c.label}</div>
        <h1 className="font-display font-black text-4xl md:text-5xl text-gray-900 tracking-tight leading-tight mb-8">
          {c.h1}
        </h1>

        <div className="space-y-5 text-gray-600 text-lg leading-relaxed">
          {c.intro.map((p, i) => <p key={i}>{p}</p>)}
        </div>

        <img
          src="/hardest-working-seo-expert-kaufbeuren.jpg"
          alt={c.alt}
          width="1600"
          height="1200"
          className="w-full h-auto rounded-2xl my-10"
        />

        <div className="space-y-5 text-gray-600 text-lg leading-relaxed">
          {c.sections.map((s, i) => (
            <div key={i} className="space-y-5">
              <h2 className="font-display font-bold text-gray-900 text-2xl pt-4">{s.h2}</h2>
              {s.paragraphs.map((p, j) => <p key={j}>{withLinks(p)}</p>)}
            </div>
          ))}
        </div>

        <div className="rounded-2xl p-8 mt-14" style={{ background: '#f8fafc', border: '1px solid #e2e8f0' }}>
          <h2 className="font-display font-bold text-gray-900 text-xl mb-5">{c.factsH2}</h2>
          <dl className="grid sm:grid-cols-[9rem_1fr] gap-x-6 gap-y-3 text-gray-600">
            {c.facts.map(([k, v]) => (
              <div key={k} className="contents">
                <dt className="font-semibold text-gray-900">{k}</dt>
                <dd>{v}</dd>
              </div>
            ))}
          </dl>
        </div>

        <div className="rounded-2xl p-8 text-center mt-8" style={{ background: '#f8fafc', border: '1px solid #e2e8f0' }}>
          <h2 className="font-display font-bold text-gray-900 text-xl mb-5">{c.ctaHeading}</h2>
          <p className="text-gray-600 mb-6 max-w-md mx-auto">{c.ctaText}</p>
          <Link to="/#contact" className="btn-primary inline-flex px-7 py-4 text-base">
            <span>{c.ctaButton}</span>
          </Link>
        </div>
      </div>
    </section>
  )
}
