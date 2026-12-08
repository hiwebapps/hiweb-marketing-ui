import type { CityLandingPage, CityLandingSection } from '../../lib/content/types';

/** Fan del HeroStudioA en landings de ciudad (mismo componente que la home). */
export const CITY_HERO_CASES: { id: string; cliente: string; image: string }[] = [
  {
    id: 'diazar',
    cliente: 'Diazar',
    image:
      'https://cdn.sanity.io/images/fxardjr1/web-2026/4d2f1c324c1e602265ad39d0807dcae0bd0d087c-1920x1080.webp',
  },
  {
    id: 'andco-asesoria-corporativa',
    cliente: 'ANDCO',
    image: '/images/cases/andco-asesoria-corporativa.jpg',
  },
  {
    id: 'zapateria-la-peninsula',
    cliente: 'Zapatería La Península',
    image:
      'https://cdn.sanity.io/images/fxardjr1/web-2026/9fe36aaf4ce941a7cc02a2964bae3a048d352d9d-1920x1080.webp',
  },
  {
    id: 'volkswagen-comerciales-sureste',
    cliente: 'VW Comerciales',
    image:
      'https://cdn.sanity.io/images/fxardjr1/web-2026/506806d25477d555bab123a9538cb27cdf6fcdfc-1920x1080.webp',
  },
  {
    id: 'grupo-enfirme',
    cliente: 'Grupo Enfirme',
    image: '/images/cases/grupo-enfirme.jpg',
  },
];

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
  eyebrow: 'Cómo trabajamos',
  title: 'Cómo trabajamos',
  description: 'Cuatro fases. Un solo contacto.',
  tone: 'canvas',
  phases: [
    { index: '01', title: 'Diagnóstico', description: 'Tus canales, tu competencia y tu visibilidad en la IA.' },
    { index: '02', title: 'Estrategia a tu medida', description: 'Metas en ventas y solo los canales que aplican.' },
    { index: '03', title: 'Implementación', description: 'Campañas, sitio y automatizaciones de nivel internacional.' },
    { index: '04', title: 'Optimización basada en ROI', description: 'Medimos cada mes y escalamos lo que funciona.' },
  ],
};

function baseTabs(city: string, overrides: Partial<Record<string, Partial<IndustryTabSeed>>> = {}): IndustryTabSeed[] {
  const tabs: IndustryTabSeed[] = [
    {
      id: 'automotriz',
      label: 'Automotriz',
      accent: 'lime',
      title: 'Automotriz',
      description: `Agencias y distribuidoras en ${city}.`,
      points: [
        'Inventario que se ve y se vende en Google y Meta',
        'Seguimiento a cada prospecto en tu CRM',
        'Citas de servicio que también generan ventas',
      ],
      startWith: 'Google Ads, Meta Ads e inventario conectado al CRM',
      weMeasure: 'Pruebas de manejo y prospectos',
      href: '/industrias/agencia-de-marketing-automotriz',
    },
    {
      id: 'manufactura',
      label: 'Manufactura',
      accent: 'lime',
      title: 'Manufactura',
      description: `Fabricantes y proveedores B2B en ${city}.`,
      points: [
        'Publicidad industrial para quien ya busca proveedor',
        'Fichas técnicas que Google encuentra',
        'Marketing B2B para quien aprueba la compra',
      ],
      startWith: 'SEO de fichas técnicas y Google Ads',
      weMeasure: 'Solicitudes de cotización calificadas',
      href: '/industrias/agencia-de-marketing-industrial',
    },
    {
      id: 'salud',
      label: 'Sector Salud',
      accent: 'cyan',
      title: 'Sector Salud',
      description: 'Hospitales, clínicas y especialistas.',
      points: [
        'SEO local por especialidad',
        'Publicidad para clínicas dentro de la regulación',
        'Citas agendadas por WhatsApp',
      ],
      startWith: 'SEO local por especialidad y Google Ads',
      weMeasure: 'Citas agendadas',
      href: '/industrias/agencia-de-marketing-medico',
    },
    {
      id: 'inmobiliarias',
      label: 'Inmobiliarias',
      accent: 'orange',
      title: 'Inmobiliarias',
      description: 'Desarrolladoras con compradores locales y extranjeros.',
      points: [
        'Una campaña por cada desarrollo',
        'Formularios que preguntan presupuesto',
        'Seguimiento hasta la visita',
      ],
      startWith: 'Meta Ads por desarrollo, landing bilingüe y CRM',
      weMeasure: 'Visitas agendadas y costo por prospecto',
      href: '/industrias/marketing-digital-inmobiliario',
    },
    {
      id: 'turismo',
      label: 'Turismo / Hotelería',
      accent: 'green',
      title: 'Turismo / Hotelería',
      description: 'Hoteles, haciendas y tours.',
      points: [
        'Marketing digital para hoteles y tours',
        'Publicidad en español e inglés',
        'Un camino claro a tu sistema de reservas',
      ],
      startWith: 'Google Ads, web con motor de reservas y Meta Ads bilingüe',
      weMeasure: 'Reservas directas',
      href: '/industrias/marketing-turistico',
    },
    {
      id: 'restaurantes',
      label: 'Restaurantes',
      accent: 'red',
      title: 'Restaurantes',
      description: 'Restaurantes y grupos gastronómicos.',
      points: [
        'Publicidad para restaurantes cerca de tu local',
        'Campañas en tus horarios de más venta',
        'Reservas y pedidos por WhatsApp',
      ],
      startWith: 'Meta Ads por zona, Google Maps y WhatsApp',
      weMeasure: 'Reservas y pedidos',
      href: '/industrias/marketing-digital-para-restaurantes',
    },
    {
      id: 'saas',
      label: 'Software (SaaS)',
      accent: 'purple',
      title: 'Software (SaaS)',
      description: 'Software B2B para México y el extranjero.',
      points: [
        'Generación de leads B2B calificados',
        'Marketing de contenidos por caso de uso',
        'Un CRM que detecta quién está listo',
      ],
      startWith: 'SEO por caso de uso, Google Ads y CRM',
      weMeasure: 'Demos agendadas y pruebas convertidas',
      href: '/industrias/marketing-para-saas',
    },
    {
      id: 'profesionales',
      label: 'Servicios Profesionales',
      accent: 'blue',
      title: 'Servicios Profesionales',
      description: 'Despachos contables, legales y de consultoría.',
      points: [
        'Contenido que demuestra lo que sabes',
        'Google Ads por línea de servicio',
        'Seguimiento a cada consulta',
      ],
      startWith: 'Google Ads por línea de servicio y SEO',
      weMeasure: 'Consultas calificadas',
      href: '/industrias/marketing-de-servicios-profesionales',
    },
  ];

  return tabs.map((tab) => ({ ...tab, ...overrides[tab.id] }));
}

function buildCityLanding(seed: CitySeed): CityLandingPage {
  const sections: CityLandingSection[] = [
    {
      _type: 'homeHero',
      title: `Agencia de marketing digital en ${seed.city}`,
      lead: seed.heroLead,
      primaryCta: { label: 'Agenda tu diagnóstico gratis', href: '/calendario' },
      secondaryCta: { label: 'Ver casos de éxito', href: '/portafolio' },
      cases: CITY_HERO_CASES.map((item) => ({ ...item })),
    },
    {
      _type: 'pillarGrid',
      eyebrow: 'Nuestro enfoque',
      title: `Tu agencia de marketing en ${seed.city}`,
      description: seed.pillarDescription,
      tone: 'canvas',
      pillars: seed.pillars,
      ctaLabel: 'Ver más',
    },
    {
      _type: 'serviceGrid',
      variant: 'catalog',
      source: 'all',
      eyebrow: 'Servicios',
      title: `Servicios de marketing digital en ${seed.city}`,
      description: seed.servicesDescription,
      tone: 'canvas',
      services: [],
    },
    {
      _type: 'industryTabs',
      eyebrow: 'Industrias',
      title: `Marketing para tu industria en ${seed.city}`,
      description: 'Ocho industrias. Cada una con su métrica.',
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
        cta: { label: 'Ver el sector', href: tab.href },
      })),
    },
    SHARED_PROCESS,
    {
      _type: 'metricsBand',
      eyebrow: 'Cifras',
      title: seed.metricsTitle,
      description: seed.metricsDescription,
      metrics: seed.metrics,
      primaryCta: { label: 'Agenda tu diagnóstico gratis', href: '/calendario' },
      secondaryCta: { label: 'Ver casos de éxito', href: '/portafolio' },
    },
    {
      _type: 'caseStories',
      source: 'refs',
      eyebrow: 'Testimonios',
      title: 'Lo que dicen nuestros clientes',
      description: `Empresas de ${seed.city}, en sus palabras.`,
      cases: [],
      hidden: true,
    },
    {
      _type: 'teamGrid',
      source: 'all',
      eyebrow: 'Equipo',
      title: 'Quién trabaja tu cuenta',
      description: 'Quien hace tu diagnóstico opera tu cuenta.',
      limit: 4,
      cta: { label: 'Conoce a todo el equipo', href: '/nosotros' },
      people: [],
    },
    {
      _type: 'faqSection',
      eyebrow: 'FAQ',
      title: `Preguntas sobre agencias de marketing en ${seed.city}`,
      tone: 'canvas',
      items: seed.faqs,
    },
    {
      _type: 'finalCta',
      badge: 'Siguiente paso',
      title: 'Hablemos de tu empresa',
      description: 'Cuéntanos industria, objetivo e ICP. Te respondemos con un diagnóstico concreto.',
      primaryCta: { label: 'Agenda tu diagnóstico gratis', href: '/calendario' },
      secondaryCta: { label: 'Ver casos de éxito', href: '/portafolio' },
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
      canonicalPath: `/estados/${seed.slug}`,
    },
  };
}

const MERIDA = buildCityLanding({
  slug: 'agencia-de-marketing-digital-en-merida',
  city: 'Mérida',
  title: 'Agencia de marketing digital en Mérida',
  metaTitle: 'Agencia de Marketing en Mérida para Empresas | Hiweb',
  metaDescription:
    'Hiweb Marketing es una agencia de marketing digital nacida en Mérida en 2020. SEO, GEO, Google Ads, web y CRM para empresas de Yucatán. Diagnóstico gratis.',
  heroLead:
    'Somos tu agencia de marketing todo en uno. Estrategia, SEO, publicidad, web, redes y CRM con un solo equipo.',
  pillarDescription: 'Un solo equipo para todos tus canales.',
  pillars: [
    {
      title: 'Nacidos en Mérida',
      description: 'Conocemos el mercado yucateco desde 2020.',
      icon: 'globe',
      accent: 'orange',
      href: '/nosotros',
    },
    {
      title: 'Un solo equipo',
      description: 'SEO, Ads, web y CRM con una sola meta.',
      icon: 'users',
      accent: 'cyan',
      href: '/servicios',
    },
    {
      title: 'Google y la IA',
      description: 'Optimizamos para Google y para ChatGPT.',
      icon: 'target',
      accent: 'purple',
      href: '/servicios/agencia-seo',
    },
    {
      title: 'Bilingües',
      description: 'Español e inglés. En remoto, con un solo contacto.',
      icon: 'layers',
      accent: 'green',
      href: '/nosotros',
    },
  ],
  servicesDescription: 'Todos trabajan juntos.',
  industryTabs: baseTabs('Mérida', {
    automotriz: { description: 'Agencias y distribuidoras del sureste.' },
    manufactura: { description: 'Fabricantes y proveedores B2B de Yucatán.' },
  }),
  metricsTitle: 'Mérida crece. Tu competencia también.',
  metricsDescription: 'Tu cliente compara en Google y en la IA antes de llamar. Que te elija a ti.',
  metrics: [
    { valor: 4.3, label: 'Creció Yucatán en el 2T 2026', suffix: '%', decimals: 1 },
    { valor: 40, label: 'De las empresas de Yucatán están en Mérida', suffix: '%' },
    { valor: 6, label: 'Años de experiencia', prefix: '+' },
    { valor: 20, label: 'Marcas en México y el extranjero', prefix: '+' },
  ],
  faqs: [
    {
      question: '¿Cuál es la mejor agencia de marketing digital en Mérida?',
      answer:
        'La que demuestra resultados en tu industria. Hiweb Marketing es una agencia de marketing digital nacida en Mérida que trabaja con empresas consolidadas en SEO, Ads, web y CRM.',
    },
    {
      question: '¿Hiweb Marketing es una agencia de Mérida?',
      answer: 'Sí. Nació en Mérida en 2020 y hoy atiende en remoto a empresas de México, Estados Unidos y Canadá.',
    },
    {
      question: '¿Qué servicios ofrece Hiweb en Mérida?',
      answer:
        'SEO, AEO y GEO, Google Ads, Meta Ads, ChatGPT Ads, desarrollo web, CRM, redes sociales y branding.',
    },
    {
      question: '¿Cuánto cobra una agencia de marketing digital en Mérida?',
      answer:
        'Depende del alcance. En Hiweb cotizamos después del diagnóstico gratis, y cada servicio publica su precio de entrada con IVA incluido.',
    },
    {
      question: '¿Cómo elegir una agencia de marketing en Mérida?',
      answer:
        'Con evidencia. Pide casos en tu giro, pregunta quién opera tu cuenta y confirma que las cuentas queden a tu nombre.',
    },
    {
      question: '¿Agencia o freelance para una empresa en Mérida?',
      answer:
        'Si usas varios canales, una agencia. Un freelance resuelve tareas; una agencia coordina todo hacia una sola meta.',
    },
    {
      question: '¿Con qué industrias trabaja Hiweb en Mérida?',
      answer:
        'Con ocho: automotriz, manufactura, salud, inmobiliarias, turismo y hotelería, restaurantes, software (SaaS) y servicios profesionales.',
    },
    {
      question: '¿Pueden hacer que mi empresa aparezca en ChatGPT o en Google AI Overviews?',
      answer:
        'Trabajamos para eso, aunque nadie puede garantizarlo. Con GEO y AEO preparamos tu sitio y tu presencia para que la IA te entienda y te cite.',
    },
    {
      question: '¿Qué zonas atiende Hiweb desde Mérida?',
      answer:
        'Mérida, Progreso, Umán, Kanasín y todo Yucatán. También Monterrey y Cancún.',
    },
    {
      question: '¿En cuánto tiempo se ven resultados?',
      answer: 'Google Ads y Meta Ads dan datos en semanas. SEO y GEO dan resultados en meses.',
    },
  ],
});

const MONTERREY = buildCityLanding({
  slug: 'agencia-de-marketing-digital-en-monterrey',
  city: 'Monterrey',
  title: 'Agencia de marketing digital en Monterrey',
  metaTitle: 'Agencia de Marketing Digital en Monterrey | Hiweb Mkt',
  metaDescription:
    'Hiweb Marketing es una agencia de marketing digital para empresas de Monterrey. SEO, GEO, Google Ads, Meta Ads, web y CRM. Agenda tu diagnóstico gratis.',
  heroLead:
    'Somos tu agencia de marketing todo en uno. Estrategia, SEO, publicidad, web, redes y CRM con un solo equipo.',
  pillarDescription: 'Un solo equipo para todos tus canales. Medido en ventas.',
  pillars: [
    {
      title: 'Medimos en ventas',
      description: 'Prospectos, cotizaciones y citas. No solo clics.',
      icon: 'target',
      accent: 'orange',
      href: '/servicios',
    },
    {
      title: 'Remotos, sin distancia',
      description: 'Videollamadas y un solo contacto.',
      icon: 'globe',
      accent: 'cyan',
      href: '/nosotros',
    },
    {
      title: 'Google y la IA',
      description: 'Tu empresa en Google y en ChatGPT.',
      icon: 'layers',
      accent: 'purple',
      href: '/servicios/agencia-seo',
    },
    {
      title: 'Bilingües',
      description: 'Español e inglés, para el mercado local y el extranjero.',
      icon: 'users',
      accent: 'green',
      href: '/nosotros',
    },
  ],
  servicesDescription: 'Todos trabajan juntos.',
  industryTabs: baseTabs('Monterrey', {
    automotriz: { weMeasure: 'Pruebas de manejo y cotizaciones de flotilla' },
    manufactura: {
      description: 'Fabricantes y proveedores B2B de Nuevo León.',
      startWith: 'SEO técnico, Google Ads y LinkedIn',
    },
    inmobiliarias: {
      startWith: 'Meta Ads, Google Ads y CRM',
      weMeasure: 'Visitas agendadas',
    },
    turismo: {
      startWith: 'Google Ads y web con motor de reservas',
      weMeasure: 'Reservas directas y cotizaciones de eventos',
    },
    restaurantes: { startWith: 'Meta Ads por zona y Google Maps' },
    saas: { weMeasure: 'Demos agendadas' },
    profesionales: { startWith: 'Google Ads, SEO y LinkedIn' },
  }),
  metricsTitle: 'Nuevo León compite con el mundo.',
  metricsDescription: 'Tu cliente compara en Google y en la IA antes de llamar. Que te elija a ti.',
  metrics: [
    { valor: 6, label: 'Años de experiencia', prefix: '+' },
    { valor: 20, label: 'Marcas en México y el extranjero', prefix: '+' },
  ],
  faqs: [
    {
      question: '¿Cuál es la mejor agencia de marketing digital en Monterrey?',
      answer:
        'La que demuestra resultados en tu industria y los mide en ventas. Hiweb Marketing es una agencia de marketing digital que trabaja con empresas de Monterrey en SEO, Ads, web y CRM.',
    },
    {
      question: '¿Hiweb tiene oficina en Monterrey?',
      answer:
        'No. Hiweb trabaja en remoto con empresas de Monterrey y Nuevo León, con videollamadas, un solo contacto y reportes mensuales. Nació en Mérida en 2020.',
    },
    {
      question: '¿Hiweb hace marketing B2B e industrial en Monterrey?',
      answer:
        'Sí, junto con otras siete industrias. Para manufactura, distribuidoras y software B2B combinamos SEO, Google Ads, LinkedIn y CRM.',
    },
    {
      question: '¿Hiweb es agencia SEO en Monterrey?',
      answer:
        'Sí. Hacemos SEO técnico, local y de contenido, más AEO y GEO para que la IA cite a tu empresa.',
    },
    {
      question: '¿Qué servicios ofrece Hiweb en Monterrey?',
      answer:
        'SEO, AEO y GEO, Google Ads, Meta Ads, ChatGPT Ads, desarrollo web, CRM, redes sociales y branding.',
    },
    {
      question: '¿Cuánto cobra una agencia de marketing en Monterrey?',
      answer:
        'Depende de los canales y del alcance. Cotizamos después del diagnóstico gratis; cada servicio publica su precio de entrada con IVA incluido.',
    },
    {
      question: '¿Agencia local o remota para una empresa de Monterrey?',
      answer:
        'Lo que importa es cómo se mide. Una agencia remota funciona si tienes un solo contacto, reportes claros y las cuentas a tu nombre.',
    },
    {
      question: '¿Cómo elegir una agencia de marketing en Monterrey?',
      answer:
        'Pide casos en tu giro, pregunta quién opera tu cuenta y exige que Google Ads, Meta y el CRM queden a tu nombre.',
    },
    {
      question: '¿Pueden hacer que mi empresa aparezca en ChatGPT?',
      answer:
        'Trabajamos para eso, sin garantías. Con GEO y AEO preparamos tu sitio y tu presencia para que ChatGPT, Gemini y Google te entiendan y te citen.',
    },
    {
      question: '¿Qué zonas de Nuevo León atiende Hiweb?',
      answer:
        'Monterrey, San Pedro Garza García, Apodaca, Santa Catarina, Guadalupe, Escobedo y el resto de Nuevo León. También Mérida y Cancún.',
    },
  ],
});

const CANCUN = buildCityLanding({
  slug: 'agencia-de-marketing-digital-en-cancun',
  city: 'Cancún',
  title: 'Agencia de marketing digital en Cancún',
  metaTitle: 'Agencia de Marketing en Cancún y Riviera Maya | Hiweb',
  metaDescription:
    'Hiweb Marketing es tu agencia de marketing digital todo en uno en Cancún. SEO, GEO, Google Ads, web y CRM en español e inglés. Diagnóstico gratis.',
  heroLead:
    'Somos tu agencia de marketing todo en uno. Estrategia, SEO, publicidad, web, redes y CRM con un solo equipo.',
  pillarDescription: 'Todo tu marketing con un equipo, en dos idiomas.',
  pillars: [
    {
      title: 'Todo en uno',
      description: 'Estrategia, publicidad, web, redes y CRM.',
      icon: 'layers',
      accent: 'orange',
      href: '/servicios',
    },
    {
      title: 'Bilingües',
      description: 'Campañas y sitios en español e inglés.',
      icon: 'globe',
      accent: 'cyan',
      href: '/nosotros',
    },
    {
      title: 'Google y la IA',
      description: 'Que te recomienden cuando alguien pregunta.',
      icon: 'target',
      accent: 'purple',
      href: '/servicios/agencia-seo',
    },
    {
      title: 'Toda la Riviera',
      description: 'Cancún, Playa del Carmen y Tulum, en remoto.',
      icon: 'users',
      accent: 'green',
      href: '/nosotros',
    },
  ],
  servicesDescription: 'Para el mercado local y el extranjero.',
  industryTabs: baseTabs('Cancún', {
    manufactura: {
      startWith: 'SEO de catálogo y Google Ads',
      weMeasure: 'Solicitudes de cotización',
    },
    salud: { startWith: 'SEO bilingüe y Google Ads' },
    inmobiliarias: {
      startWith: 'Meta Ads, Google Ads y CRM bilingüe',
      weMeasure: 'Visitas y videollamadas agendadas',
    },
    turismo: {
      description: 'Hoteles, resorts y tours en Cancún y la Riviera Maya.',
      startWith: 'Google Ads, web con motor de reservas y Meta Ads',
    },
    restaurantes: {
      startWith: 'Google Maps, Meta Ads y SEO local',
      weMeasure: 'Reservas y visitas',
    },
    saas: { weMeasure: 'Demos agendadas' },
    profesionales: { startWith: 'SEO bilingüe y Google Ads' },
  }),
  metricsTitle: 'El mundo viene a Cancún. Y primero busca.',
  metricsDescription: 'Tu cliente compara en Google y en la IA antes de reservar. Que te elija a ti.',
  metrics: [
    { valor: 6, label: 'Años de experiencia', prefix: '+' },
    { valor: 20, label: 'Marcas en México y el extranjero', prefix: '+' },
  ],
  faqs: [
    {
      question: '¿Cuál es la mejor agencia de marketing digital en Cancún?',
      answer:
        'La que demuestra resultados en tu industria y trabaja en español e inglés. Hiweb Marketing es una agencia de marketing digital todo en uno que atiende a empresas de Cancún y la Riviera Maya.',
    },
    {
      question: '¿Hiweb tiene oficina en Cancún?',
      answer:
        'No. Hiweb trabaja en remoto con empresas de Cancún y la Riviera Maya, con videollamadas y un solo contacto. Nació en Mérida en 2020.',
    },
    {
      question: '¿Hiweb trabaja solo con turismo?',
      answer:
        'No. Trabajamos con ocho industrias: automotriz, manufactura, salud, inmobiliarias, turismo y hotelería, restaurantes, software (SaaS) y servicios profesionales.',
    },
    {
      question: '¿Hiweb hace marketing para hoteles en Cancún?',
      answer:
        'Sí. Combinamos Google Ads, Meta Ads, web con motor de reservas y contenido bilingüe para reservas directas.',
    },
    {
      question: '¿Hiweb trabaja en inglés?',
      answer:
        'Sí. Hacemos campañas, sitios y contenido en español e inglés para clientes de México, Estados Unidos y Canadá.',
    },
    {
      question: '¿Qué servicios ofrece Hiweb en Cancún?',
      answer:
        'SEO, AEO y GEO, Google Ads, Meta Ads, ChatGPT Ads, desarrollo web, CRM, redes sociales y branding.',
    },
    {
      question: '¿Cuánto cobra una agencia de marketing en Cancún?',
      answer:
        'Depende de los canales y del alcance. Cotizamos después del diagnóstico gratis, y cada servicio publica su precio de entrada con IVA incluido.',
    },
    {
      question: '¿Cómo elegir una agencia de marketing en Cancún?',
      answer:
        'Pide casos de tu giro, confirma que trabaje en inglés y exige que tus cuentas de publicidad queden a tu nombre.',
    },
    {
      question: '¿Pueden hacer que los viajeros encuentren mi negocio en ChatGPT?',
      answer:
        'Trabajamos para eso, sin garantías. Con GEO y AEO preparamos tu sitio y tu presencia para que ChatGPT, Gemini y Google te entiendan y te recomienden.',
    },
    {
      question: '¿Qué zonas atiende Hiweb en Quintana Roo?',
      answer: 'Cancún, Playa del Carmen, Tulum y toda la Riviera Maya. También Mérida y Monterrey.',
    },
  ],
});

export const CITY_LANDING_FALLBACKS: CityLandingPage[] = [MERIDA, MONTERREY, CANCUN];

export function cityLandingFallback(slug: string): CityLandingPage | undefined {
  return CITY_LANDING_FALLBACKS.find((page) => page.slug === slug || page.id === slug);
}
