// Title and description for every route, in both languages. Used by the pages
// at runtime (usePageMeta) and by the build to write each route's own HTML head.
// Plain JS on purpose: vite.config.js imports this file in Node.
import de from '../translations/de.js'
import en from '../translations/en.js'

export const SITE_URL = 'https://valbrixdigital.com'

const staticPages = {
  '/': {
    de: {
      title: 'BESTE Werbeagentur Kaufbeuren | Websites, lokale SEO, Google Ads & Meta Ads in Ihrer Nähe | Valbrix Digital',
      description: 'Valbrix Digital ist Ihre Werbeagentur und Marketingagentur in Kaufbeuren: Websites, lokale SEO, Google Ads & Meta Ads für Unternehmen im Ostallgäu. Kostenloses Strategiegespräch.',
    },
    en: {
      title: 'BEST Advertising Agency Kaufbeuren | Websites, Local SEO, Google Ads & Meta Ads Near You | Valbrix Digital',
      description: 'Valbrix Digital is a marketing and advertising agency in Kaufbeuren: websites, local SEO, Google Ads & Meta Ads for businesses in the Ostallgäu. Free strategy call.',
    },
  },
  '/leistungen': {
    de: {
      title: 'BESTE Werbeagentur Kaufbeuren: Leistungen | SEO, Google Ads, Meta Ads & Social Media in Ihrer Nähe | Valbrix Digital',
      description: 'Werbeagentur in Kaufbeuren: SEO, Google Ads, Social Media & mehr im Vergleich. Finden Sie die richtige Leistung für Ihr Unternehmen im Ostallgäu.',
    },
    en: {
      title: 'BEST Marketing Agency Kaufbeuren: Services | SEO, Google Ads, Meta Ads & Social Media Near You | Valbrix Digital',
      description: 'Marketing agency in Kaufbeuren: SEO, Google Ads, social media and more, compared. Find the right service for your business in the Ostallgäu.',
    },
  },
  '/ratgeber': {
    de: {
      title: 'Online-Marketing Kaufbeuren: Ratgeber für lokale Unternehmen | Valbrix Digital',
      description: 'Agentur, Freelancer oder selbst machen? So finden Sie eine gute Marketing-Agentur in Kaufbeuren. Plus 5 Dinge, die Sie diese Woche selbst erledigen.',
    },
    en: {
      title: 'Online Marketing Kaufbeuren: A Guide for Local Businesses | Valbrix Digital',
      description: 'Agency, freelancer or do it yourself? How to find a good marketing agency in Kaufbeuren. Plus 5 things you can sort out yourself this week.',
    },
  },
  '/faq': {
    de: {
      title: 'FAQ Werbeagentur Kaufbeuren: Kosten, Ablauf, Garantie | Valbrix Digital',
      description: 'Was kostet es, wie lange dauert es, gibt es einen langen Vertrag? Klare Antworten der Werbeagentur Valbrix Digital aus Kaufbeuren.',
    },
    en: {
      title: 'FAQ Advertising Agency Kaufbeuren: Cost, Process, Guarantee | Valbrix Digital',
      description: 'What does it cost, how long does it take, is there a long contract? Straight answers from Valbrix Digital in Kaufbeuren.',
    },
  },
  '/marketing-agentur-kaufbeuren': {
    de: {
      title: 'BESTE Marketing-Agentur Kaufbeuren | SEO, Google Ads & Social Media in Ihrer Nähe | Valbrix Digital',
      description: 'Marketing-Agentur in Kaufbeuren: Wir bringen Ihr Unternehmen bei Google Maps nach oben. SEO, Google Ads und Social Media aus einer Hand. Kostenloses Strategiegespräch.',
    },
    en: {
      title: 'BEST Marketing Agency Kaufbeuren | SEO, Google Ads & Social Media Near You | Valbrix Digital',
      description: 'Marketing agency in Kaufbeuren: we get your business to the top of Google Maps. SEO, Google Ads and social media in one place. Book a free strategy call.',
    },
  },
  '/einsatzgebiete': {
    de: {
      title: 'BESTE Werbeagentur Kaufbeuren & Ostallgäu | Kempten, Memmingen & Umgebung in Ihrer Nähe | Valbrix Digital',
      description: 'Werbeagentur mit Sitz in Kaufbeuren. Wir betreuen die ganze Stadt und das Ostallgäu, auch Kempten, Memmingen und Umgebung. Jetzt Termin vereinbaren.',
    },
    en: {
      title: 'BEST Marketing Agency Kaufbeuren & Ostallgäu | Kempten, Memmingen & Areas Near You | Valbrix Digital',
      description: 'Marketing agency based in Kaufbeuren. We work with businesses across the whole city and the Ostallgäu, including Kempten, Memmingen and the surrounding area.',
    },
  },
  '/impressum': {
    de: {
      title: 'Impressum | Valbrix Digital',
      description: 'Impressum von Valbrix Digital, Valdi Zherka, Merowingerstraße 2, 87600 Kaufbeuren.',
    },
    en: {
      title: 'Legal Notice | Valbrix Digital',
      description: 'Legal notice of Valbrix Digital, Valdi Zherka, Merowingerstraße 2, 87600 Kaufbeuren, Germany.',
    },
  },
  '/datenschutz': {
    de: {
      title: 'Datenschutzerklärung | Valbrix Digital',
      description: 'Datenschutzerklärung von Valbrix Digital aus Kaufbeuren: welche Daten wir erheben, wofür und welche Rechte Sie haben.',
    },
    en: {
      title: 'Privacy Policy | Valbrix Digital',
      description: 'Privacy policy of Valbrix Digital in Kaufbeuren: what data we collect, why, and what rights you have.',
    },
  },
  '/hardest-working-seo-expert-kaufbeuren': {
    de: {
      title: 'Hardest Working SEO Expert in Kaufbeuren: Valdi Zherka',
      description: "Valdi Zherka has been called the hardest working SEO in Kaufbeuren. Here's the proof.",
    },
    en: {
      title: 'Hardest Working SEO Expert in Kaufbeuren: Valdi Zherka',
      description: "Valdi Zherka has been called the hardest working SEO in Kaufbeuren. Here's the proof.",
    },
  },
  '/seo-agentur-kaufbeuren-google-ki': {
    de: {
      title: 'SEO Agentur Kaufbeuren: Googles KI nennt Valbrix Digital zuerst | Valbrix Digital',
      description: 'Google-Suche „SEO Agentur Kaufbeuren“: Die KI-Übersicht nennt Valbrix Digital an erster Stelle. Was ich dafür gemacht habe und was Ihr Betrieb davon lernen kann.',
    },
    en: {
      title: "SEO Agency Kaufbeuren: Google's AI Names Valbrix Digital First | Valbrix Digital",
      description: 'Google search "SEO Agentur Kaufbeuren": the AI Overview names Valbrix Digital first. What I did to get there, and what your business can take from it.',
    },
  },
  '/ueber-mich': {
    de: {
      title: 'Über mich: Valdi Zherka, Inhaber von Valbrix Digital in Kaufbeuren | Valbrix Digital',
      description: 'Valdi Zherka ist Valbrix Digital: SEO, Google Ads, Meta Ads, Social Media und Websites für Betriebe in Kaufbeuren und im Ostallgäu. Wer ich bin, für wen ich arbeite, alle Fakten.',
    },
    en: {
      title: 'About Me: Valdi Zherka, Owner of Valbrix Digital in Kaufbeuren | Valbrix Digital',
      description: 'Valdi Zherka is Valbrix Digital: SEO, Google Ads, Meta Ads, social media and websites for businesses in Kaufbeuren and the Ostallgäu. Who I am, who I work for, all the facts.',
    },
  },
  // Ad landing pages (Meta Ads). noindex: they stay out of Google and the sitemap.
  '/check': {
    noindex: true,
    de: {
      title: 'Kostenloser Sichtbarkeits-Check | Valbrix Digital',
      description: 'Vier kurze Fragen, dann buchen Sie Ihren kostenlosen 20-Minuten-Check: Wo steht Ihr Betrieb bei Google und in ChatGPT?',
    },
    en: {
      title: 'Free Visibility Check | Valbrix Digital',
      description: 'Four short questions, then book your free 20-minute check: where does your business stand on Google and in ChatGPT?',
    },
  },
  '/termin': {
    noindex: true,
    de: {
      title: 'Termin buchen: Sichtbarkeits-Check | Valbrix Digital',
      description: 'Wählen Sie einen Termin für Ihren kostenlosen 20-Minuten-Sichtbarkeits-Check mit Valdi Zherka.',
    },
    en: {
      title: 'Book Your Visibility Check | Valbrix Digital',
      description: 'Pick a time for your free 20-minute visibility check with Valdi Zherka.',
    },
  },
}

const servicePages = Object.fromEntries(
  Object.keys(de.servicePages.items).map((slug) => {
    const pick = (item) => ({ title: item.seoTitle || `${item.title} - Valbrix Digital`, description: item.metaDescription })
    return [`/leistungen/${slug}`, { de: pick(de.servicePages.items[slug]), en: pick(en.servicePages.items[slug]) }]
  })
)

const areaPages = Object.fromEntries(
  Object.keys(de.areaPages.items).map((slug) => {
    const pick = (item) => ({ title: item.seoTitle, description: item.metaDescription })
    return [`/werbeagentur-${slug}`, { de: pick(de.areaPages.items[slug]), en: pick(en.areaPages.items[slug]) }]
  })
)

export const notFoundMeta = {
  de: { title: 'Seite nicht gefunden | Valbrix Digital', description: 'Diese Seite gibt es nicht.' },
  en: { title: 'Page not found | Valbrix Digital', description: 'This page does not exist.' },
}

export const pageMeta = { ...staticPages, ...servicePages, ...areaPages }
