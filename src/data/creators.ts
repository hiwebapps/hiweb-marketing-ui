export type CreatorLocale = 'es' | 'en';

const SEGMENTS = {
  es: {
    moda: 'Moda y accesorios',
    belleza: 'Belleza y cuidado personal',
    salud: 'Salud y bienestar',
    fitness: 'Fitness y deporte',
    gastronomia: 'Gastronomía y bebidas',
    viajes: 'Viajes y turismo',
    hogar: 'Hogar, decoración y arquitectura',
    tecnologia: 'Tecnología y gadgets',
    negocios: 'Negocios y finanzas',
    estilo: 'Estilo de vida',
    otro: 'Otro',
  },
  en: {
    moda: 'Fashion and accessories',
    belleza: 'Beauty and personal care',
    salud: 'Health and wellness',
    fitness: 'Fitness and sports',
    gastronomia: 'Food and drinks',
    viajes: 'Travel and tourism',
    hogar: 'Home and decor',
    tecnologia: 'Tech and gadgets',
    negocios: 'Business and finance',
    estilo: 'Lifestyle',
    otro: 'Other',
  },
} as const;

const CATEGORIES = {
  es: {
    influencer: 'Influencer / Creador UGC',
    blogger: 'Blogger / Redactor',
    modelo: 'Modelo',
  },
  en: {
    influencer: 'Influencer / UGC creator',
    blogger: 'Blogger / Writer',
    modelo: 'Model',
  },
} as const;

const NETWORKS = {
  es: { instagram: 'Instagram', tiktok: 'TikTok', youtube: 'YouTube', linkedin: 'LinkedIn', web: 'Web' },
  en: { instagram: 'Instagram', tiktok: 'TikTok', youtube: 'YouTube', linkedin: 'LinkedIn', web: 'Web' },
} as const;

export function creatorLabel(
  locale: CreatorLocale,
  group: 'categories' | 'segments' | 'networks',
  value: string,
) {
  const table = group === 'categories' ? CATEGORIES[locale] : group === 'segments' ? SEGMENTS[locale] : NETWORKS[locale];
  return (table as Record<string, string>)[value] || value;
}

export function countryLabel(locale: CreatorLocale, value: string) {
  if (locale === 'es') return value;
  if (value === 'México') return 'Mexico';
  if (value === 'Estados Unidos') return 'United States';
  if (value === 'Otro') return 'Other';
  return value;
}

export function languageLabel(locale: CreatorLocale, value: string) {
  if (locale === 'es') return value;
  if (value === 'Español') return 'Spanish';
  if (value === 'Inglés') return 'English';
  if (value === 'Francés') return 'French';
  return value;
}

export function creatorsIndexPath(locale: CreatorLocale) {
  return locale === 'en' ? '/en/creators' : '/creadores';
}

export function creatorPath(locale: CreatorLocale, slug: string) {
  return `${creatorsIndexPath(locale)}/${slug}`;
}

export function getCreatorsCopy(locale: CreatorLocale) {
  if (locale === 'en') {
    return {
      metaTitle: 'UGC creators, bloggers and models | Hiweb Network',
      metaDescription:
        "Meet Hiweb's creator network: UGC creators, bloggers and models in Mexico and the U.S. Pick a profile and Hiweb runs the project.",
      eyebrow: 'Portfolio',
      title: 'Creators for your brand, with one team behind them.',
      description:
        "Meet Hiweb's UGC creators, bloggers and models in Mexico and the U.S. Pick the profiles you like and we'll run the project from start to finish.",
      cta: 'Work with a creator',
      join: 'Are you a creator? Join the network',
      search: 'Search by name, niche or city',
      category: 'Category',
      all: 'All',
      segment: 'Niche',
      place: 'City or country',
      language: 'Language',
      any: 'All',
      clear: 'Clear filters',
      count: (n: number) => (n === 1 ? '1 creator' : `${n} creators`),
      none: 'Approved profiles will show up here.',
      empty: "No creators match those filters. Try different ones, or tell us what you need.",
      emptyCta: 'Tell us what you need',
      view: 'View profile',
      featured: 'Featured',
      photo: 'Photo to confirm',
      back: 'Back to portfolio',
      about: 'About',
      audience: 'Audience',
      segments: 'Niches',
      languages: 'Languages',
      socials: 'Social and website',
      samples: 'Work samples',
      samplesNote: 'Selected by Hiweb.',
      modelTypes: 'Type of work',
      missing: "We couldn't find this profile.",
      howEyebrow: 'How we work',
      howTitle: 'You pick the creator. Hiweb handles the rest.',
      steps: [
        { title: 'Pick one or more profiles', description: 'Browse the portfolio and shortlist the creators who fit your brand.' },
        { title: 'Tell us about your project', description: 'Goal, deliverables and the dates you have in mind.' },
        { title: "Get Hiweb's proposal", description: 'We send a quote and coordinate the details with the creator.' },
        { title: 'One point of contact', description: 'Hiweb follows the project through to delivery.' },
      ],
      inquiryTitle: 'Work with a creator',
      inquiryNamed: (name: string) => `Work with ${name}`,
      inquiryText: "Leave your details and a short description. We'll reach out to prepare the proposal.",
      interestTitle: 'Interested in this creator?',
      interestText: 'Tell us about your project. Hiweb prepares the proposal, coordinates with the creator and follows through to delivery.',
      interestCta: 'Work with this creator',
      fields: {
        name: 'Name',
        company: 'Company or brand',
        email: 'Work email',
        phone: 'Phone',
        message: 'Tell us about the project',
        hint: 'Goal, deliverables and approximate dates.',
        needs: 'What do you need?',
        needOptions: [
          { id: 'ugc', label: 'UGC content' },
          { id: 'publicacion', label: 'Influencer posts' },
          { id: 'articulo', label: 'Sponsored articles' },
          { id: 'sesion', label: 'Photo or video shoot with models' },
          { id: 'otro', label: 'Other' },
        ],
        close: 'Close',
        consent: "I accept Hiweb Marketing's privacy notice.",
        privacy: 'View privacy notice',
        send: 'Send request',
        sending: 'Sending…',
        optional: 'optional',
      },
      sentTitle: 'We got your request.',
      sentBody: 'Someone from the Hiweb team will reach out to prepare your proposal.',
      errors: {
        required: 'This field is required.',
        email: 'Please check your email format.',
        consent: 'We need your consent to reply.',
        send: "We couldn't send your request. Check your connection and try again.",
      },
      privacyHref: '/en/privacy-policy',
      joinTitle: 'Do you create content, write or model?',
      joinText: "Join Hiweb Network. Applying is free and we don't take a commission.",
      joinCta: 'Learn about Hiweb Network',
    };
  }

  return {
    metaTitle: 'Creadores UGC, bloggers y modelos en México | Hiweb Network',
    metaDescription:
      'Conoce la red de creadores de Hiweb: UGC, bloggers y modelos en México y EE. UU. Elige un perfil y Hiweb coordina tu proyecto.',
    eyebrow: 'Portafolio',
    title: 'Creadores para tu marca, con un solo equipo detrás.',
    description:
      'Conoce la red de creadores UGC, bloggers y modelos de Hiweb en México y EE. UU. Elige los perfiles que te interesan y nosotros coordinamos el proyecto de principio a fin.',
    cta: 'Quiero trabajar con un creador',
    join: '¿Eres creador? Únete a la red',
    search: 'Buscar por nombre, segmento o ciudad',
    category: 'Categoría',
    all: 'Todas',
    segment: 'Segmento',
    place: 'Ciudad o país',
    language: 'Idioma',
    any: 'Todos',
    clear: 'Limpiar filtros',
    count: (n: number) => (n === 1 ? '1 creador' : `${n} creadores`),
    none: 'Todavía no hay perfiles publicados. Cuando aprobemos uno, aparece aquí.',
    empty: 'No encontramos creadores con esos filtros. Prueba con otros o cuéntanos qué buscas.',
    emptyCta: 'Cuéntanos qué buscas',
    view: 'Ver perfil',
    featured: 'Destacado',
    photo: 'Foto por confirmar',
    back: 'Volver al portafolio',
    about: 'Sobre mí',
    audience: 'Audiencia',
    segments: 'Segmentos',
    languages: 'Idiomas',
    socials: 'Redes y sitio web',
    samples: 'Ejemplos de trabajo',
    samplesNote: 'Seleccionados por Hiweb.',
    modelTypes: 'Tipo de trabajo',
    missing: 'No encontramos este perfil.',
    howEyebrow: 'Cómo trabajamos',
    howTitle: 'Tú eliges el perfil. Hiweb se encarga del resto.',
    steps: [
      { title: 'Elige uno o varios perfiles', description: 'Explora el portafolio y guarda los creadores que encajan con tu marca.' },
      { title: 'Cuéntanos tu proyecto', description: 'Objetivo, entregables y fechas que tienes en mente.' },
      { title: 'Recibe la propuesta de Hiweb', description: 'Te enviamos la cotización y coordinamos los detalles con el creador.' },
      { title: 'Un solo punto de contacto', description: 'Hiweb da seguimiento al proyecto hasta la entrega.' },
    ],
    inquiryTitle: 'Quiero trabajar con un creador',
    inquiryNamed: (name: string) => `Quiero trabajar con ${name}`,
    inquiryText: 'Déjanos tus datos y una breve descripción del proyecto. Te contactaremos para preparar la propuesta.',
    interestTitle: '¿Te interesa este perfil?',
    interestText: 'Cuéntanos sobre tu proyecto. Hiweb prepara la propuesta, coordina con el creador y da seguimiento a la entrega.',
    interestCta: 'Quiero trabajar con este creador',
    fields: {
      name: 'Nombre',
      company: 'Empresa o marca',
      email: 'Email de trabajo',
      phone: 'Teléfono',
      message: 'Cuéntanos del proyecto',
      hint: 'Objetivo, entregables y fechas aproximadas.',
      needs: '¿Qué necesitas?',
      needOptions: [
        { id: 'ugc', label: 'Contenido UGC' },
        { id: 'publicacion', label: 'Publicaciones de influencer' },
        { id: 'articulo', label: 'Artículos patrocinados' },
        { id: 'sesion', label: 'Sesión de fotos o video con modelos' },
        { id: 'otro', label: 'Otro' },
      ],
      close: 'Cerrar',
      consent: 'Acepto el aviso de privacidad de Hiweb Marketing.',
      privacy: 'Ver aviso de privacidad',
      send: 'Enviar solicitud',
      sending: 'Enviando…',
      optional: 'opcional',
    },
    sentTitle: 'Recibimos tu solicitud.',
    sentBody: 'Un integrante del equipo de Hiweb te contactará para preparar la propuesta.',
    errors: {
      required: 'Este campo es obligatorio.',
      email: 'Revisa el formato de tu email.',
      consent: 'Necesitamos tu aceptación para responderte.',
      send: 'No pudimos enviar tu solicitud. Revisa tu conexión e inténtalo otra vez.',
    },
    privacyHref: '/aviso-de-privacidad',
    joinTitle: '¿Creas contenido, escribes o modelas?',
    joinText: 'Únete a Hiweb Network. El registro es gratuito y no cobramos comisión.',
    joinCta: 'Conocer Hiweb Network',
  };
}
