import type { CityLandingPage, CityLandingSection } from '../../lib/content/types';
import { CITY_HERO_CASES } from './hero-cases';

type IndustryTabSeed = {
  id: string;
  label: string;
  accent: string;
  title: string;
  description: string;
  points: string[];
  startWith: string;
  weMeasure: string;
  href: string;
};

type CitySeed = {
  slug: string;
  city: string;
  title: string;
  metaTitle: string;
  metaDescription: string;
  heroLead: string;
  pillarDescription: string;
  pillars: { title: string; description: string; icon: string; accent: string; href: string }[];
  servicesDescription: string;
  industryTabs: IndustryTabSeed[];
  metricsTitle: string;
  metricsDescription: string;
  metrics: { valor: number; label: string; prefix?: string; suffix?: string; decimals?: number }[];
  faqs: { question: string; answer: string }[];
};

const SHARED_PROCESS: CityLandingSection = {
  _type: 'processPhases',
  eyebrow: 'How we work',
  title: 'How we work',
  description: 'Four phases. One point of contact.',
  tone: 'canvas',
  phases: [
    { index: '01', title: 'Diagnosis', description: 'Your channels, your competitors, and your visibility in AI.' },
    { index: '02', title: 'Strategy built for you', description: 'Sales goals and only the channels that apply.' },
    { index: '03', title: 'Implementation', description: 'Campaigns, site, and automations at an international standard.' },
    { index: '04', title: 'ROI-based optimization', description: 'We measure every month and scale what works.' },
  ],
};

function baseTabs(city: string, overrides: Partial<Record<string, Partial<IndustryTabSeed>>> = {}): IndustryTabSeed[] {
  const tabs: IndustryTabSeed[] = [
    {
      id: 'automotive',
      label: 'Automotive',
      accent: 'lime',
      title: 'Automotive',
      description: `Dealerships and distributors in ${city}.`,
      points: [
        'Inventory that shows and sells on Google and Meta',
        'Follow-up for every prospect in your CRM',
        'Service appointments that also drive sales',
      ],
      startWith: 'Google Ads, Meta Ads, and inventory connected to CRM',
      weMeasure: 'Test drives and prospects',
      href: '/en/industries/automotive-marketing-agency',
    },
    {
      id: 'manufacturing',
      label: 'Manufacturing',
      accent: 'lime',
      title: 'Manufacturing',
      description: `Manufacturers and B2B suppliers in ${city}.`,
      points: [
        'Industrial ads for buyers already looking for a supplier',
        'Technical sheets Google can find',
        'B2B marketing for the person who approves the purchase',
      ],
      startWith: 'SEO for technical sheets and Google Ads',
      weMeasure: 'Qualified quote requests',
      href: '/en/industries/manufacturing-marketing-agency',
    },
    {
      id: 'healthcare',
      label: 'Healthcare',
      accent: 'cyan',
      title: 'Healthcare',
      description: 'Hospitals, clinics, and specialists.',
      points: [
        'Local SEO by specialty',
        'Ads for clinics within regulations',
        'Appointments booked via WhatsApp',
      ],
      startWith: 'Local SEO by specialty and Google Ads',
      weMeasure: 'Booked appointments',
      href: '/en/industries/healthcare-marketing-agency',
    },
    {
      id: 'real-estate',
      label: 'Real estate',
      accent: 'orange',
      title: 'Real estate',
      description: 'Developers with local and international buyers.',
      points: [
        'One campaign per development',
        'Forms that ask for budget',
        'Follow-up through the visit',
      ],
      startWith: 'Meta Ads by development, bilingual landing, and CRM',
      weMeasure: 'Scheduled visits and cost per prospect',
      href: '/en/industries/real-estate-marketing-agency',
    },
    {
      id: 'tourism',
      label: 'Tourism / Hospitality',
      accent: 'green',
      title: 'Tourism / Hospitality',
      description: 'Hotels, haciendas, and tours.',
      points: [
        'Digital marketing for hotels and tours',
        'Ads in Spanish and English',
        'A clear path into your booking engine',
      ],
      startWith: 'Google Ads, booking-enabled site, and bilingual Meta Ads',
      weMeasure: 'Direct bookings',
      href: '/en/industries/hospitality-marketing-agency',
    },
    {
      id: 'restaurants',
      label: 'Restaurants',
      accent: 'red',
      title: 'Restaurants',
      description: 'Restaurants and food brands.',
      points: [
        'Local ads that fill tables',
        'Content that makes people hungry',
        'Reviews and Maps visibility',
      ],
      startWith: 'Meta Ads by zone and Google Maps',
      weMeasure: 'Reservations and visits',
      href: '/en/industries/restaurant-marketing',
    },
    {
      id: 'saas',
      label: 'Software (SaaS)',
      accent: 'purple',
      title: 'Software (SaaS)',
      description: 'B2B software for Mexico and abroad.',
      points: [
        'Qualified B2B lead generation',
        'Content marketing by use case',
        'A CRM that spots who is ready',
      ],
      startWith: 'SEO by use case, Google Ads, and CRM',
      weMeasure: 'Booked demos and converted trials',
      href: '/en/industries/saas-marketing-agency',
    },
    {
      id: 'professional',
      label: 'Professional services',
      accent: 'blue',
      title: 'Professional services',
      description: 'Accounting, legal, and consulting firms.',
      points: [
        'Content that proves what you know',
        'Google Ads by service line',
        'Follow-up for every inquiry',
      ],
      startWith: 'Google Ads by service line and SEO',
      weMeasure: 'Qualified inquiries',
      href: '/en/industries/professional-services-marketing',
    },
  ];

  return tabs.map((tab) => ({ ...tab, ...overrides[tab.id] }));
}

function buildCityLanding(seed: CitySeed): CityLandingPage {
  const sections: CityLandingSection[] = [
    {
      _type: 'homeHero',
      title: `Digital marketing agency in ${seed.city}`,
      lead: seed.heroLead,
      primaryCta: { label: 'Book your free diagnosis', href: '/en/calendar' },
      secondaryCta: { label: 'See success stories', href: '/en/success-stories' },
      cases: CITY_HERO_CASES.map((item) => ({ ...item })),
    },
    {
      _type: 'pillarGrid',
      eyebrow: 'Our approach',
      title: `Your marketing agency in ${seed.city}`,
      description: seed.pillarDescription,
      tone: 'canvas',
      pillars: seed.pillars,
      ctaLabel: 'Learn more',
    },
    {
      _type: 'serviceGrid',
      variant: 'catalog',
      source: 'all',
      eyebrow: 'Services',
      title: `Digital marketing services in ${seed.city}`,
      description: seed.servicesDescription,
      tone: 'canvas',
      services: [],
    },
    {
      _type: 'industryTabs',
      eyebrow: 'Industries',
      title: `Marketing for your industry in ${seed.city}`,
      description: 'Eight industries. Each with its own metric.',
      tone: 'surface',
      tabs: seed.industryTabs.map((tab) => ({
        id: tab.id,
        label: tab.label,
        accent: tab.accent,
        title: tab.title,
        description: tab.description,
        points: tab.points,
        startWith: tab.startWith,
        weMeasure: tab.weMeasure,
        cta: { label: 'See the sector', href: tab.href },
      })),
    },
    SHARED_PROCESS,
    {
      _type: 'metricsBand',
      eyebrow: 'Numbers',
      title: seed.metricsTitle,
      description: seed.metricsDescription,
      metrics: seed.metrics,
      primaryCta: { label: 'Book your free diagnosis', href: '/en/calendar' },
      secondaryCta: { label: 'See success stories', href: '/en/success-stories' },
    },
    {
      _type: 'caseStories',
      source: 'refs',
      eyebrow: 'Testimonials',
      title: 'What our clients say',
      description: `Companies in ${seed.city}, in their words.`,
      cases: [],
      hidden: true,
    },
    {
      _type: 'teamGrid',
      source: 'all',
      eyebrow: 'Team',
      title: 'Who works your account',
      description: 'The people who run your diagnosis operate your account.',
      limit: 4,
      cta: { label: 'Meet the full team', href: '/en/about-us' },
      people: [],
    },
    {
      _type: 'faqSection',
      eyebrow: 'FAQ',
      title: `Questions about marketing agencies in ${seed.city}`,
      tone: 'canvas',
      items: seed.faqs,
    },
    {
      _type: 'finalCta',
      badge: 'Next step',
      title: "Let's talk about your company",
      description: 'Tell us industry, goal, and ICP. We reply with a concrete diagnosis.',
      primaryCta: { label: 'Book your free diagnosis', href: '/en/calendar' },
      secondaryCta: { label: 'See success stories', href: '/en/success-stories' },
    },
  ];

  return {
    id: seed.slug,
    title: seed.title,
    city: seed.city,
    slug: seed.slug,
    sections,
    seo: {
      metaTitle: seed.metaTitle,
      metaDescription: seed.metaDescription,
      canonicalPath: `/en/states/${seed.slug}`,
    },
  };
}

const MERIDA_EN = buildCityLanding({
  slug: 'digital-marketing-agency-merida',
  city: 'Mérida',
  title: 'Digital marketing agency in Mérida',
  metaTitle: 'Digital Marketing Agency in Mérida for Companies | Hiweb',
  metaDescription:
    'Hiweb Marketing is a digital marketing agency founded in Mérida in 2020. SEO, GEO, Google Ads, web, and CRM for Yucatán companies. Free diagnosis.',
  heroLead:
    'Your all-in-one marketing agency. Strategy, SEO, ads, web, social, and CRM with one team.',
  pillarDescription: 'One team for every channel.',
  pillars: [
    {
      title: 'Born in Mérida',
      description: 'We have known the Yucatán market since 2020.',
      icon: 'globe',
      accent: 'orange',
      href: '/en/about-us',
    },
    {
      title: 'One team',
      description: 'SEO, ads, web, and CRM aimed at one goal.',
      icon: 'users',
      accent: 'cyan',
      href: '/en/services/seo-and-aeo-agency-rank-on-google-and-ai-search',
    },
    {
      title: 'Google and AI',
      description: 'We optimize for Google and for ChatGPT.',
      icon: 'target',
      accent: 'purple',
      href: '/en/services/seo-and-aeo-agency-rank-on-google-and-ai-search',
    },
    {
      title: 'Bilingual',
      description: 'Spanish and English. Remote, with one point of contact.',
      icon: 'layers',
      accent: 'green',
      href: '/en/about-us',
    },
  ],
  servicesDescription: 'Everything works together.',
  industryTabs: baseTabs('Mérida', {
    automotive: { description: 'Dealerships and distributors across the southeast.' },
    manufacturing: { description: 'Manufacturers and B2B suppliers in Yucatán.' },
  }),
  metricsTitle: 'Mérida is growing. So is your competition.',
  metricsDescription: 'Your customer compares on Google and in AI before calling. Make sure they choose you.',
  metrics: [
    { valor: 4.3, label: 'Yucatán growth in Q2 2026', suffix: '%', decimals: 1 },
    { valor: 40, label: 'Of Yucatán companies are in Mérida', suffix: '%' },
    { valor: 6, label: 'Years of experience', prefix: '+' },
    { valor: 20, label: 'Brands in Mexico and abroad', prefix: '+' },
  ],
  faqs: [
    {
      question: 'What is the best digital marketing agency in Mérida?',
      answer:
        'The one that proves results in your industry. Hiweb Marketing is a digital marketing agency born in Mérida that works with established companies on SEO, ads, web, and CRM.',
    },
    {
      question: 'Is Hiweb Marketing a Mérida agency?',
      answer: 'Yes. It was founded in Mérida in 2020 and now serves companies remotely in Mexico, the United States, and Canada.',
    },
    {
      question: 'What services does Hiweb offer in Mérida?',
      answer: 'SEO, AEO and GEO, Google Ads, Meta Ads, ChatGPT Ads, web development, CRM, social media, and branding.',
    },
    {
      question: 'How much does a digital marketing agency in Mérida charge?',
      answer:
        'It depends on scope. At Hiweb we quote after a free diagnosis, and each service publishes its entry price including VAT.',
    },
    {
      question: 'How do I choose a marketing agency in Mérida?',
      answer:
        'With evidence. Ask for cases in your niche, who operates your account, and confirm that accounts stay under your name.',
    },
    {
      question: 'Agency or freelancer for a company in Mérida?',
      answer:
        'If you use several channels, an agency. A freelancer solves tasks; an agency coordinates everything toward one goal.',
    },
    {
      question: 'Which industries does Hiweb work with in Mérida?',
      answer:
        'Eight: automotive, manufacturing, healthcare, real estate, tourism and hospitality, restaurants, software (SaaS), and professional services.',
    },
    {
      question: 'Can you get my company into ChatGPT or Google AI Overviews?',
      answer:
        'We work toward that, though nobody can guarantee it. With GEO and AEO we prepare your site and presence so AI understands and cites you.',
    },
    {
      question: 'Which areas does Hiweb cover from Mérida?',
      answer: 'Mérida, Progreso, Umán, Kanasín, and all of Yucatán. Also Monterrey and Cancún.',
    },
    {
      question: 'How soon will we see results?',
      answer: 'Google Ads and Meta Ads show data in weeks. SEO and GEO take months.',
    },
  ],
});

const MONTERREY_EN = buildCityLanding({
  slug: 'digital-marketing-agency-monterrey',
  city: 'Monterrey',
  title: 'Digital marketing agency in Monterrey',
  metaTitle: 'Digital Marketing Agency in Monterrey | Hiweb Mkt',
  metaDescription:
    'Hiweb Marketing is a digital marketing agency for Monterrey companies. SEO, GEO, Google Ads, Meta Ads, web, and CRM. Book your free diagnosis.',
  heroLead:
    'Your all-in-one marketing agency. Strategy, SEO, ads, web, social, and CRM with one team.',
  pillarDescription: 'One team for every channel. Measured in sales.',
  pillars: [
    {
      title: 'We measure sales',
      description: 'Prospects, quotes, and appointments. Not just clicks.',
      icon: 'target',
      accent: 'orange',
      href: '/en/services/seo-and-aeo-agency-rank-on-google-and-ai-search',
    },
    {
      title: 'Remote, no distance',
      description: 'Video calls and one point of contact.',
      icon: 'globe',
      accent: 'cyan',
      href: '/en/about-us',
    },
    {
      title: 'Google and AI',
      description: 'Your company on Google and in ChatGPT.',
      icon: 'layers',
      accent: 'purple',
      href: '/en/services/seo-and-aeo-agency-rank-on-google-and-ai-search',
    },
    {
      title: 'Bilingual',
      description: 'Spanish and English for local and international markets.',
      icon: 'users',
      accent: 'green',
      href: '/en/about-us',
    },
  ],
  servicesDescription: 'Everything works together.',
  industryTabs: baseTabs('Monterrey', {
    automotive: { weMeasure: 'Test drives and fleet quotes' },
    manufacturing: {
      description: 'Manufacturers and B2B suppliers in Nuevo León.',
      startWith: 'Technical SEO, Google Ads, and LinkedIn',
    },
    'real-estate': {
      startWith: 'Meta Ads, Google Ads, and CRM',
      weMeasure: 'Scheduled visits',
    },
    tourism: {
      startWith: 'Google Ads and a booking-enabled site',
      weMeasure: 'Direct bookings and event quotes',
    },
    restaurants: { startWith: 'Meta Ads by zone and Google Maps' },
    saas: { weMeasure: 'Booked demos' },
    professional: { startWith: 'Google Ads, SEO, and LinkedIn' },
  }),
  metricsTitle: 'Nuevo León competes with the world.',
  metricsDescription: 'Your customer compares on Google and in AI before calling. Make sure they choose you.',
  metrics: [
    { valor: 6, label: 'Years of experience', prefix: '+' },
    { valor: 20, label: 'Brands in Mexico and abroad', prefix: '+' },
  ],
  faqs: [
    {
      question: 'What is the best digital marketing agency in Monterrey?',
      answer:
        'The one that proves results in your industry and measures them in sales. Hiweb Marketing works with Monterrey companies on SEO, ads, web, and CRM.',
    },
    {
      question: 'Does Hiweb have an office in Monterrey?',
      answer:
        'No. Hiweb works remotely with companies in Monterrey and Nuevo León, with video calls, one contact, and monthly reports. Founded in Mérida in 2020.',
    },
    {
      question: 'Does Hiweb do B2B and industrial marketing in Monterrey?',
      answer:
        'Yes, along with seven other industries. For manufacturing, distributors, and B2B software we combine SEO, Google Ads, LinkedIn, and CRM.',
    },
    {
      question: 'Is Hiweb an SEO agency in Monterrey?',
      answer: 'Yes. We run technical, local, and content SEO, plus AEO and GEO so AI cites your company.',
    },
    {
      question: 'What services does Hiweb offer in Monterrey?',
      answer: 'SEO, AEO and GEO, Google Ads, Meta Ads, ChatGPT Ads, web development, CRM, social media, and branding.',
    },
    {
      question: 'How much does a marketing agency in Monterrey charge?',
      answer:
        'It depends on channels and scope. We quote after a free diagnosis; each service publishes its entry price including VAT.',
    },
    {
      question: 'Local or remote agency for a Monterrey company?',
      answer:
        'What matters is how results are measured. A remote agency works if you have one contact, clear reports, and accounts under your name.',
    },
    {
      question: 'How do I choose a marketing agency in Monterrey?',
      answer:
        'Ask for cases in your niche, who operates your account, and require that Google Ads, Meta, and CRM stay under your name.',
    },
    {
      question: 'Can you get my company into ChatGPT?',
      answer:
        'We work toward that, with no guarantees. With GEO and AEO we prepare your site so ChatGPT, Gemini, and Google understand and cite you.',
    },
    {
      question: 'Which areas of Nuevo León does Hiweb cover?',
      answer:
        'Monterrey, San Pedro Garza García, Apodaca, Santa Catarina, Guadalupe, Escobedo, and the rest of Nuevo León. Also Mérida and Cancún.',
    },
  ],
});

const CANCUN_EN = buildCityLanding({
  slug: 'digital-marketing-agency-cancun',
  city: 'Cancún',
  title: 'Digital marketing agency in Cancún',
  metaTitle: 'Digital Marketing Agency in Cancún and Riviera Maya | Hiweb',
  metaDescription:
    'Hiweb Marketing is your all-in-one digital marketing agency in Cancún. SEO, GEO, Google Ads, web, and CRM in Spanish and English. Free diagnosis.',
  heroLead:
    'Your all-in-one marketing agency. Strategy, SEO, ads, web, social, and CRM with one team.',
  pillarDescription: 'All your marketing with one team, in two languages.',
  pillars: [
    {
      title: 'All in one',
      description: 'Strategy, ads, web, social, and CRM.',
      icon: 'layers',
      accent: 'orange',
      href: '/en/services/seo-and-aeo-agency-rank-on-google-and-ai-search',
    },
    {
      title: 'Bilingual',
      description: 'Campaigns and sites in Spanish and English.',
      icon: 'globe',
      accent: 'cyan',
      href: '/en/about-us',
    },
    {
      title: 'Google and AI',
      description: 'So you get recommended when someone asks.',
      icon: 'target',
      accent: 'purple',
      href: '/en/services/seo-and-aeo-agency-rank-on-google-and-ai-search',
    },
    {
      title: 'The whole Riviera',
      description: 'Cancún, Playa del Carmen, and Tulum — remote.',
      icon: 'users',
      accent: 'green',
      href: '/en/about-us',
    },
  ],
  servicesDescription: 'For local and international markets.',
  industryTabs: baseTabs('Cancún', {
    manufacturing: {
      startWith: 'Catalog SEO and Google Ads',
      weMeasure: 'Quote requests',
    },
    healthcare: { startWith: 'Bilingual SEO and Google Ads' },
    'real-estate': {
      startWith: 'Meta Ads, Google Ads, and bilingual CRM',
      weMeasure: 'Visits and video calls booked',
    },
    tourism: {
      description: 'Hotels, resorts, and tours in Cancún and the Riviera Maya.',
      startWith: 'Google Ads, booking-enabled site, and Meta Ads',
    },
    restaurants: {
      startWith: 'Google Maps, Meta Ads, and local SEO',
      weMeasure: 'Reservations and visits',
    },
    saas: { weMeasure: 'Booked demos' },
    professional: { startWith: 'Bilingual SEO and Google Ads' },
  }),
  metricsTitle: 'The world comes to Cancún. And they search first.',
  metricsDescription: 'Your customer compares on Google and in AI before booking. Make sure they choose you.',
  metrics: [
    { valor: 6, label: 'Years of experience', prefix: '+' },
    { valor: 20, label: 'Brands in Mexico and abroad', prefix: '+' },
  ],
  faqs: [
    {
      question: 'What is the best digital marketing agency in Cancún?',
      answer:
        'The one that proves results in your industry and works in Spanish and English. Hiweb Marketing is an all-in-one agency serving Cancún and the Riviera Maya.',
    },
    {
      question: 'Does Hiweb have an office in Cancún?',
      answer:
        'No. Hiweb works remotely with companies in Cancún and the Riviera Maya, with video calls and one contact. Founded in Mérida in 2020.',
    },
    {
      question: 'Does Hiweb only work with tourism?',
      answer:
        'No. We work with eight industries: automotive, manufacturing, healthcare, real estate, tourism and hospitality, restaurants, software (SaaS), and professional services.',
    },
    {
      question: 'Does Hiweb do hotel marketing in Cancún?',
      answer:
        'Yes. We combine Google Ads, Meta Ads, booking-enabled sites, and bilingual content for direct bookings.',
    },
    {
      question: 'Does Hiweb work in English?',
      answer:
        'Yes. We run campaigns, sites, and content in Spanish and English for clients in Mexico, the United States, and Canada.',
    },
    {
      question: 'What services does Hiweb offer in Cancún?',
      answer: 'SEO, AEO and GEO, Google Ads, Meta Ads, ChatGPT Ads, web development, CRM, social media, and branding.',
    },
    {
      question: 'How much does a marketing agency in Cancún charge?',
      answer:
        'It depends on channels and scope. We quote after a free diagnosis, and each service publishes its entry price including VAT.',
    },
    {
      question: 'How do I choose a marketing agency in Cancún?',
      answer:
        'Ask for cases in your niche, confirm they work in English, and require that your ad accounts stay under your name.',
    },
    {
      question: 'Can travelers find my business in ChatGPT?',
      answer:
        'We work toward that, with no guarantees. With GEO and AEO we prepare your site so ChatGPT, Gemini, and Google understand and recommend you.',
    },
    {
      question: 'Which areas of Quintana Roo does Hiweb cover?',
      answer: 'Cancún, Playa del Carmen, Tulum, and the whole Riviera Maya. Also Mérida and Monterrey.',
    },
  ],
});

export const CITY_LANDING_FALLBACKS_EN: CityLandingPage[] = [MERIDA_EN, MONTERREY_EN, CANCUN_EN];

export const CITY_LANDING_SLUG_PAIRS: Record<string, string> = {
  'agencia-de-marketing-digital-en-merida': 'digital-marketing-agency-merida',
  'agencia-de-marketing-digital-en-monterrey': 'digital-marketing-agency-monterrey',
  'agencia-de-marketing-digital-en-cancun': 'digital-marketing-agency-cancun',
  'digital-marketing-agency-merida': 'agencia-de-marketing-digital-en-merida',
  'digital-marketing-agency-monterrey': 'agencia-de-marketing-digital-en-monterrey',
  'digital-marketing-agency-cancun': 'agencia-de-marketing-digital-en-cancun',
};

export function cityLandingFallbackEn(slug: string): CityLandingPage | undefined {
  return CITY_LANDING_FALLBACKS_EN.find((page) => page.slug === slug || page.id === slug);
}
