export type NetworkLocale = 'es' | 'en';

export type NetworkCopy = {
  metaTitle: string;
  metaDescription: string;
  hero: {
    badges: { label: string; variant: 'lime' | 'cyan' | 'purple' | 'orange' }[];
    title: string;
    description: string;
    cta: string;
    cta2: string;
  };
  story: {
    eyebrow: string;
    title: string;
    description: string;
    beats: { kicker: string; title: string; text: string }[];
    stage: {
      creators: string[];
      brands: string[];
      brand: string;
      offer: string;
      pay: string;
      accept: string;
      accepted: string;
    };
  };
  audiences: {
    eyebrow: string;
    title: string;
    description: string;
    projectsLabel: string;
    photoPlaceholder: string;
    cards: { title: string; description: string; projects: string }[];
  };
  portfolio: {
    eyebrow: string;
    title: string;
    description: string;
    cta: string;
    empty: string;
    view: string;
    photo: string;
  };
  steps: { eyebrow: string; title: string; items: { title: string; description: string }[] };
  benefits: {
    eyebrow: string;
    title: string;
    description: string;
    cards: { title: string; description: string }[];
  };
  requirements: {
    eyebrow: string;
    title: string;
    description: string;
    cards: { title: string; description: string }[];
  };
  faq: { eyebrow: string; title: string; items: { question: string; answer: string }[] };
  close: { badge: string; title: string; description: string; cta: string };
  form: {
    title: string;
    description: string;
    back: string;
    next: string;
    submit: string;
    sending: string;
    sentTitle: string;
    sentBody: string;
    sentCta: string;
    optional: string;
    saved: string;
    privateNote: string;
    privacy: string;
    privacyHref: string;
    privacyLink: string;
    steps: { id: string; title: string; note?: string }[];
    categories: { id: 'influencer' | 'blogger' | 'modelo'; title: string; description: string }[];
    fields: Record<string, { label: string; hint?: string }>;
    options: {
      countries: { value: string; label: string }[];
      languages: { value: string; label: string }[];
      segments: { value: string; label: string }[];
      travel: { value: string; label: string }[];
      service: { value: string; label: string }[];
      yesNo: { value: string; label: string }[];
      modelTypes: { value: string; label: string }[];
      experience: { value: string; label: string }[];
    };
    consent: { id: 'evaluacion' | 'portafolio' | 'comunicaciones'; label: string; hint?: string; required?: boolean }[];
    errors: {
      required: string;
      pick: string;
      email: string;
      phone: string;
      underage: string;
      maxSegments: string;
      about: string;
      consent: string;
      send: string;
    };
  };
};

const SEGMENTS_ES = [
  ['moda', 'Moda y accesorios'],
  ['belleza', 'Belleza y cuidado personal'],
  ['salud', 'Salud y bienestar'],
  ['fitness', 'Fitness y deporte'],
  ['gastronomia', 'Gastronomía y bebidas'],
  ['viajes', 'Viajes y turismo'],
  ['hogar', 'Hogar, decoración y arquitectura'],
  ['tecnologia', 'Tecnología y gadgets'],
  ['negocios', 'Negocios y finanzas'],
  ['estilo', 'Estilo de vida'],
  ['otro', 'Otro'],
] as const;

const SEGMENTS_EN = [
  ['moda', 'Fashion and accessories'],
  ['belleza', 'Beauty and personal care'],
  ['salud', 'Health and wellness'],
  ['fitness', 'Fitness and sports'],
  ['gastronomia', 'Food and drinks'],
  ['viajes', 'Travel and tourism'],
  ['hogar', 'Home and decor'],
  ['tecnologia', 'Tech and gadgets'],
  ['negocios', 'Business and finance'],
  ['estilo', 'Lifestyle'],
  ['otro', 'Other'],
] as const;

function pairs(rows: readonly (readonly [string, string])[]) {
  return rows.map(([value, label]) => ({ value, label }));
}

const es: NetworkCopy = {
  metaTitle: 'Red de creadores de contenido en México | Hiweb Network',
  metaDescription:
    'Únete gratis a la red de creadores de Hiweb: UGC, bloggers y modelos. Nosotros buscamos las marcas y tú ves el pago antes de aceptar. Sin comisión.',
  hero: {
    badges: [
      { label: 'Creadores UGC', variant: 'lime' },
      { label: 'Bloggers', variant: 'cyan' },
      { label: 'Modelos', variant: 'purple' },
    ],
    title: 'Tú creas. Nosotros buscamos las marcas.',
    description:
      'Hiweb Network es la red de creadores de contenido UGC, bloggers y modelos que conectamos con las marcas que trabajan con Hiweb en México y EE. UU. Unirte es gratis, no cobramos comisión y siempre sabes cuánto te pagamos antes de decir que sí.',
    cta: 'Quiero unirme',
    cta2: 'Ver cómo funciona',
  },
  story: {
    eyebrow: 'Hiweb Network',
    title: 'Conseguir marcas también es trabajo. Nosotros nos encargamos.',
    description:
      'Buscar marcas, presentar tu perfil y negociar toma tiempo. En Hiweb Network ese trabajo lo hacemos nosotros. Cuando una marca que trabaja con Hiweb necesita contenido, fotografía o artículos, buscamos en la red el perfil adecuado y te enviamos una propuesta con el pago definido.',
    beats: [
      { kicker: 'Creador', title: 'Te registras', text: 'Tu perfil entra a la red. Sin tarifas ni datos bancarios.' },
      { kicker: 'Hiweb', title: 'Buscamos la marca', text: 'Cuando una marca necesita contenido, elegimos el perfil que encaja.' },
      { kicker: 'Propuesta', title: 'Tú decides', text: 'Te enviamos el proyecto y el pago. Aceptas solo si te conviene.' },
    ],
    stage: {
      creators: ['Creador UGC', 'Blogger', 'Modelo'],
      brands: ['Consumo', 'Turismo', 'Tecnología'],
      brand: 'Marca',
      offer: 'Propuesta',
      pay: 'Pago definido',
      accept: 'Aceptar',
      accepted: 'Aceptada',
    },
  },
  audiences: {
    eyebrow: 'Para quién es',
    title: 'Tres formas de entrar a la red',
    description: 'Puedes registrarte en más de una categoría.',
    projectsLabel: 'Proyectos posibles',
    photoPlaceholder: 'Foto por confirmar',
    cards: [
      {
        title: 'Influencers y creadores UGC',
        description:
          'Creas contenido auténtico para redes: grabas, editas y sabes qué funciona en cada plataforma.',
        projects: 'videos UGC para anuncios, reels y TikToks, reseñas, unboxings y publicaciones en tu perfil.',
      },
      {
        title: 'Bloggers y redactores',
        description: 'Tienes un sitio o blog con audiencia real, o redactas contenido para otros sitios.',
        projects: 'artículos patrocinados, reseñas y colaboraciones de contenido con marcas de tu temática.',
      },
      {
        title: 'Modelos',
        description: 'Tienes experiencia frente a la cámara, en foto o en video.',
        projects: 'fotografía comercial, de producto, moda, lifestyle, eventos y video para spots.',
      },
    ],
  },
  portfolio: {
    eyebrow: 'Portafolio',
    title: '¿Quieres conocer a quienes ya están en nuestra red?',
    description: 'Explora los perfiles de creadores, bloggers y modelos que ya forman parte de Hiweb Network.',
    cta: 'Ver portafolio',
    view: 'Ver perfil',
    photo: 'Foto por confirmar',
    empty: 'Los perfiles aprobados aparecen aquí. Si el tuyo encaja, lo publicamos contigo después de revisarlo.',
  },
  steps: {
    eyebrow: 'Cómo funciona',
    title: 'Así funciona, de principio a fin',
    items: [
      { title: 'Te registras gratis', description: 'Completas un formulario. No te pedimos tarifas ni datos bancarios.' },
      { title: 'Revisamos tu perfil', description: 'Vemos tu contenido, tu audiencia y tu estilo.' },
      { title: 'Agendamos una reunión', description: 'Si tu perfil encaja con la red, te contactamos para conocerte.' },
      { title: 'Entras al portafolio', description: 'Con tu autorización, publicamos tu perfil en nuestro sitio con tu nombre artístico y la foto que elegimos.' },
      { title: 'Te llega una propuesta', description: 'Cuando una marca encaja contigo, te enviamos el proyecto y lo que te pagamos.' },
      { title: 'Acordamos y tú decides', description: 'Definimos contigo los detalles del proyecto en privado. Tú decides si lo aceptas.' },
    ],
  },
  benefits: {
    eyebrow: 'Beneficios',
    title: 'Lo que puedes esperar de nosotros',
    description: 'No prometemos ingresos ni un número de proyectos. Esto sí lo cumplimos:',
    cards: [
      { title: 'Gratis y sin comisión', description: 'Unirte no cuesta y no descontamos nada de lo que te pagamos.' },
      { title: 'Nosotros buscamos a las marcas', description: 'Prospectamos, presentamos y negociamos. Tú te enfocas en crear.' },
      { title: 'El pago, por delante', description: 'Sabes cuánto te pagamos antes de aceptar cualquier proyecto.' },
      { title: 'Cada proyecto se acuerda contigo', description: 'Fechas, entregas y forma de pago se platican contigo, proyecto por proyecto.' },
      { title: 'Marcas de distintas industrias', description: 'Hiweb trabaja con marcas en México y EE. UU., de consumo a industria.' },
      { title: 'Tu perfil en nuestro sitio', description: 'Apareces en el portafolio de Hiweb, con enlace a tus redes o tu blog.' },
    ],
  },
  requirements: {
    eyebrow: 'Requisitos',
    title: 'Lo que buscamos en un perfil',
    description: 'No evaluamos solo el número de seguidores. Buscamos calidad, constancia y profesionalismo.',
    cards: [
      { title: 'Mayor de edad', description: 'Aceptamos personas de 18 años o más.' },
      { title: 'Contenido propio', description: 'Lo que nos muestras lo hiciste tú.' },
      { title: 'Un perfil o sitio activo', description: 'Con publicaciones recientes y constantes.' },
      { title: 'Profesionalismo', description: 'Respondes a tiempo, cumples lo acordado y cuidas la imagen de cada marca.' },
    ],
  },
  faq: {
    eyebrow: 'FAQ',
    title: 'Preguntas frecuentes',
    items: [
      { question: '¿Tiene costo unirme o cobran comisión?', answer: 'No. Unirte a Hiweb Network es gratis y no descontamos comisión: cuando hay un proyecto para ti, te decimos cuánto te pagamos y tú decides si lo aceptas.' },
      { question: '¿Cómo y cuándo me pagan?', answer: 'Depende de cada proyecto. Los plazos, el método de pago y las condiciones los acordamos contigo en privado antes de que aceptes.' },
      { question: '¿Qué pasa después de registrarme?', answer: 'Revisamos tu perfil y, si encaja con la red, te contactamos para platicar. Si por ahora no hay un encaje claro, tu solicitud puede quedar en espera para futuros proyectos.' },
      { question: '¿Me garantizan proyectos?', answer: 'No. Entrar a la red te pone en nuestro radar, pero cada propuesta depende de que una marca necesite un perfil como el tuyo.' },
      { question: '¿Qué datos míos se publican?', answer: 'Solo tu perfil público y solo con tu autorización: nombre artístico, foto, ciudad y país, segmentos, sobre mí, redes o sitio y ejemplos de tu trabajo. Nunca publicamos tu nombre legal, email, teléfono ni lo que te pagamos.' },
      { question: '¿Puedo rechazar un proyecto?', answer: 'Sí. Cada propuesta es una invitación, no una obligación. Rechazar una propuesta no afecta tu permanencia en la red.' },
      { question: '¿Necesito muchos seguidores?', answer: 'No. En UGC importa más cómo creas que cuántos te siguen. Para publicaciones en tu perfil, sí revisamos tu audiencia.' },
      { question: '¿Trabajo directamente con la marca?', answer: 'Hiweb coordina cada proyecto: la marca trabaja con nosotros y nosotros contigo.' },
      { question: '¿Puedo ser creador UGC y modelo al mismo tiempo?', answer: 'Sí. En el formulario puedes elegir todas las categorías que te describan.' },
      { question: '¿Puedo darme de baja?', answer: 'Sí, en cualquier momento. Escríbenos a info@hiwebmarketing.com y retiramos tu perfil del portafolio.' },
    ],
  },
  close: {
    badge: 'Siguiente paso',
    title: 'Tú creas. Nosotros conectamos tu trabajo con las marcas.',
    description: 'El registro es gratuito y no implica ningún compromiso.',
    cta: 'Quiero unirme',
  },
  form: {
    title: 'Únete a la red de creadores de Hiweb',
    description:
      'Cuéntanos quién eres y qué haces. No te pedimos tarifas ni datos bancarios: esos datos solo se solicitan cuando aceptas un proyecto. Tu avance se guarda y puedes terminar después.',
    back: 'Atrás',
    next: 'Siguiente',
    submit: 'Enviar mi solicitud',
    sending: 'Enviando…',
    sentTitle: 'Recibimos tu solicitud.',
    sentBody: 'Revisaremos tu perfil y te contactaremos. Gracias por tu interés en Hiweb Network.',
    sentCta: 'Volver arriba',
    optional: '(opcional)',
    saved: 'Tu avance se guarda en este dispositivo.',
    privateNote: 'Estos datos son privados. Los usamos para contactarte y validar tu registro; no aparecen en el portafolio.',
    privacy:
      'Hiweb Marketing usará tus datos para evaluar tu registro en Hiweb Network y contactarte. Si lo autorizas, también para publicar tu perfil y enviarte propuestas. En este registro no pedimos datos de pago.',
    privacyHref: '/aviso-de-privacidad',
    privacyLink: 'Aviso de privacidad',
    steps: [
      { id: 'tipo', title: '¿Qué eres?', note: 'Puedes elegir más de una opción. Solo te preguntaremos lo que aplica a tu perfil.' },
      { id: 'datos', title: 'Sobre ti' },
      { id: 'perfil', title: 'Tu perfil', note: 'Lo que se publique en el portafolio lo revisamos contigo.' },
      { id: 'influencer', title: 'Influencer / Creador UGC' },
      { id: 'blogger', title: 'Blogger / Redactor' },
      { id: 'modelo', title: 'Modelo' },
      { id: 'final', title: 'Último paso', note: 'Solo la primera autorización es necesaria para revisar tu solicitud.' },
    ],
    categories: [
      { id: 'influencer', title: 'Influencer / Creador UGC', description: 'Creas contenido para redes o para marcas.' },
      { id: 'blogger', title: 'Blogger / Redactor', description: 'Tienes un sitio o blog, o escribes para otros.' },
      { id: 'modelo', title: 'Modelo', description: 'Foto y video frente a la cámara.' },
    ],
    fields: {
      firstName: { label: 'Nombre(s)' },
      lastName: { label: 'Apellido(s)' },
      artistic: { label: 'Nombre artístico o de marca personal', hint: 'Así aparecerías en el portafolio.' },
      birth: { label: 'Fecha de nacimiento', hint: 'Solo para confirmar que eres mayor de edad. No se publica.' },
      country: { label: 'País' },
      city: { label: 'Ciudad' },
      phone: { label: 'Teléfono / WhatsApp', hint: 'Con lada. Solo lo usamos para contactarte.' },
      email: { label: 'Email' },
      languages: { label: '¿En qué idiomas creas contenido?' },
      segments: { label: 'Tus segmentos principales', hint: 'Elige hasta 3.' },
      audience: { label: '¿Quién te sigue o te lee?', hint: 'Edad, intereses y qué buscan de ti.' },
      about: { label: 'Sobre mí', hint: 'Entre 300 y 500 caracteres. Puede ir en tu perfil.' },
      links: { label: 'Links a tus trabajos', hint: 'Publicaciones, videos, artículos o tu media kit. Un link por línea.' },
      brands: { label: 'Marcas con las que has trabajado', hint: 'Opcional.' },
      travel: { label: '¿Puedes viajar por un proyecto?' },
      service: { label: '¿Qué tipo de contenido haces?' },
      handle: { label: 'Instagram o red principal', hint: '@usuario o link.' },
      site: { label: 'URL de tu sitio o blog' },
      topics: { label: '¿De qué escribes?' },
      modelWork: { label: '¿Qué tipo de trabajo haces?' },
      experience: { label: 'Experiencia como modelo' },
    },
    options: {
      countries: [
        { value: 'México', label: 'México' },
        { value: 'Estados Unidos', label: 'Estados Unidos' },
        { value: 'Otro', label: 'Otro' },
      ],
      languages: [
        { value: 'Español', label: 'Español' },
        { value: 'Inglés', label: 'Inglés' },
        { value: 'Francés', label: 'Francés' },
      ],
      segments: pairs(SEGMENTS_ES),
      travel: [
        { value: 'Sí', label: 'Sí' },
        { value: 'No', label: 'No' },
        { value: 'Según el proyecto', label: 'Según el proyecto' },
      ],
      service: [
        { value: 'UGC para la marca', label: 'UGC: contenido para la marca, sin publicarlo en mi perfil' },
        { value: 'Publicaciones en mi perfil', label: 'Publicaciones en mi perfil' },
        { value: 'Ambos', label: 'Ambos' },
      ],
      yesNo: [
        { value: 'Sí', label: 'Sí' },
        { value: 'No', label: 'No' },
      ],
      modelTypes: [
        { value: 'Comercial', label: 'Fotografía comercial' },
        { value: 'Moda', label: 'Moda' },
        { value: 'Producto', label: 'Producto' },
        { value: 'Lifestyle', label: 'Lifestyle' },
        { value: 'Video', label: 'Video / spots' },
      ],
      experience: [
        { value: 'Estoy empezando', label: 'Estoy empezando' },
        { value: 'Menos de 1 año', label: 'Menos de 1 año' },
        { value: 'De 1 a 3 años', label: 'De 1 a 3 años' },
        { value: 'Más de 3 años', label: 'Más de 3 años' },
      ],
    },
    consent: [
      { id: 'evaluacion', label: 'Acepto que Hiweb trate mis datos para evaluar mi registro, conforme al aviso de privacidad.', hint: 'Obligatorio para revisar tu solicitud.', required: true },
      { id: 'portafolio', label: 'Si me aprueban, autorizo que Hiweb publique en su portafolio mi foto, nombre artístico y los datos públicos de mi perfil.', hint: 'Sin esta autorización podemos evaluarte, pero no publicarte.' },
      { id: 'comunicaciones', label: 'Quiero recibir de Hiweb comunicaciones y propuestas de proyectos por email o WhatsApp.', hint: 'Sin esto no podemos mandarte propuestas.' },
    ],
    errors: {
      required: 'Este campo es obligatorio.',
      pick: 'Elige al menos una opción.',
      email: 'Revisa el formato de tu email.',
      phone: 'Escribe un teléfono válido, con lada.',
      underage: 'Por ahora solo aceptamos personas de 18 años o más.',
      maxSegments: 'Puedes elegir hasta 3.',
      about: 'El texto debe tener entre 300 y 500 caracteres.',
      consent: 'Necesitamos tu autorización para revisar tu solicitud.',
      send: 'No pudimos enviar tu solicitud. Revisa tu conexión e inténtalo otra vez.',
    },
  },
};

const en: NetworkCopy = {
  metaTitle: 'Creator Network for UGC, Bloggers & Models | Hiweb Network',
  metaDescription:
    "Join Hiweb's creator network for free: UGC creators, bloggers and models. We find the brands, you see the pay before you say yes. No commission.",
  hero: {
    badges: [
      { label: 'UGC creators', variant: 'lime' },
      { label: 'Bloggers', variant: 'cyan' },
      { label: 'Models', variant: 'purple' },
    ],
    title: 'You create. We find the brands.',
    description:
      "Hiweb Network connects UGC creators, bloggers and models with the brands Hiweb works with across Mexico and the U.S. It's free to join, we don't take a cut, and you always know what you'll get paid before you say yes.",
    cta: 'Apply to join',
    cta2: 'See how it works',
  },
  story: {
    eyebrow: 'Hiweb Network',
    title: 'Finding brands is work too. We handle it.',
    description:
      'Finding brands, pitching your profile and negotiating take time. At Hiweb Network, we take care of that. When a brand working with Hiweb needs content, photography or articles, we find the right creator and send you an offer with the pay already defined.',
    beats: [
      { kicker: 'Creator', title: 'You join', text: 'Your profile enters the network. No rates and no bank details.' },
      { kicker: 'Hiweb', title: 'We find the brand', text: 'When a brand needs content, we pick the profile that fits.' },
      { kicker: 'Offer', title: 'You decide', text: 'We send the project and the pay. You accept only if it works for you.' },
    ],
    stage: {
      creators: ['UGC creator', 'Blogger', 'Model'],
      brands: ['Consumer', 'Travel', 'Tech'],
      brand: 'Brand',
      offer: 'Offer',
      pay: 'Pay defined',
      accept: 'Accept',
      accepted: 'Accepted',
    },
  },
  audiences: {
    eyebrow: "Who it's for",
    title: 'Three ways in',
    description: 'You can apply in more than one category.',
    projectsLabel: 'Possible projects',
    photoPlaceholder: 'Photo to confirm',
    cards: [
      {
        title: 'Influencers and UGC creators',
        description: 'You create authentic social content: you film, edit, and know what works on each platform.',
        projects: 'UGC videos for ads, Reels and TikToks, reviews, unboxings, and posts on your profile.',
      },
      {
        title: 'Bloggers and writers',
        description: 'You have a site or blog with a real audience, or you write for other sites.',
        projects: 'sponsored articles, reviews, and content collaborations with brands in your niche.',
      },
      {
        title: 'Models',
        description: 'You have experience in front of the camera, in photo or video.',
        projects: 'commercial, product, fashion, lifestyle, and event photography, plus video for spots.',
      },
    ],
  },
  portfolio: {
    eyebrow: 'Portfolio',
    title: 'Want to meet the creators already in our network?',
    description: 'Explore the creators, bloggers and models already in Hiweb Network.',
    cta: 'View portfolio',
    view: 'View profile',
    photo: 'Photo to confirm',
    empty: 'Approved profiles show up here. If yours is a fit, we publish it with you after review.',
  },
  steps: {
    eyebrow: 'How it works',
    title: 'How it works, start to finish',
    items: [
      { title: 'Apply for free', description: "Fill out the form. We won't ask for your rates or bank details." },
      { title: 'We review your profile', description: 'We look at your content, your audience and your style.' },
      { title: 'We schedule a meeting', description: 'If your profile is a fit, we reach out to get to know you.' },
      { title: 'You join the portfolio', description: 'With your OK, your profile goes live with your creator name and the photo we pick.' },
      { title: 'You get an offer', description: "When a brand is a good match, we send you the project and what we'll pay you." },
      { title: 'We agree, you decide', description: 'We define the details with you privately. You decide whether to accept.' },
    ],
  },
  benefits: {
    eyebrow: 'Benefits',
    title: 'What you can expect from us',
    description: "We don't promise income or a number of projects. Here's what we do commit to:",
    cards: [
      { title: 'Free, no commission', description: 'Joining costs nothing, and we never take a cut of what we pay you.' },
      { title: 'We find the brands', description: 'We prospect, pitch and negotiate. You focus on creating.' },
      { title: 'Pay up front', description: "You know what we'll pay you before you accept any project." },
      { title: 'Every project is agreed with you', description: 'Timelines, deliverables and payment are worked out with you, project by project.' },
      { title: 'Brands across industries', description: 'Hiweb works with brands in Mexico and the U.S., from consumer to industrial.' },
      { title: 'Your profile on our site', description: "You're featured in Hiweb's portfolio, with a link to your socials or your blog." },
    ],
  },
  requirements: {
    eyebrow: 'Requirements',
    title: 'What we look for in a profile',
    description: "Follower count isn't the only thing we look at. We look for quality, consistency and professionalism.",
    cards: [
      { title: '18 or older', description: 'We only accept applicants 18 and up.' },
      { title: 'Your own work', description: 'Everything you show us, you made.' },
      { title: 'An active profile or site', description: 'With recent, consistent activity.' },
      { title: 'Professionalism', description: "You respond on time, deliver what you agree to and protect each brand's image." },
    ],
  },
  faq: {
    eyebrow: 'FAQ',
    title: 'FAQ',
    items: [
      { question: 'Does it cost anything to join? Do you take a commission?', answer: "No. Joining is free and we don't take a commission. When there's a project for you, we tell you the pay and you decide." },
      { question: 'How and when do I get paid?', answer: 'It depends on the project. Timelines and payment method are agreed with you privately before you accept.' },
      { question: 'What happens after I apply?', answer: "We review your profile and, if it's a fit, we reach out. If there isn't a clear fit right now, your application may stay on hold." },
      { question: 'Are projects guaranteed?', answer: 'No. Joining puts you on our radar. Every offer depends on a brand needing someone like you.' },
      { question: 'What information of mine is made public?', answer: 'Only your public profile, and only with your permission. We never publish your legal name, email, phone or what we pay you.' },
      { question: 'Can I turn down a project?', answer: "Yes. Every offer is an invitation. Declining doesn't affect your place in the network." },
      { question: 'Do I need a big following?', answer: 'No. With UGC, how you create matters more than follower count. For posts on your profile, we do look at your audience.' },
      { question: 'Do I work directly with the brand?', answer: 'Hiweb runs every project. The brand works with us, and we work with you.' },
      { question: 'Can I be a UGC creator and a model?', answer: 'Yes. Pick every category that fits you.' },
      { question: 'Can I leave the network?', answer: "Yes, anytime. Email info@hiwebmarketing.com and we'll take your profile down." },
    ],
  },
  close: {
    badge: 'Next step',
    title: 'You create. We connect your work with brands.',
    description: 'Applying is free and comes with no commitment.',
    cta: 'Apply to join',
  },
  form: {
    title: "Join Hiweb's creator network",
    description: "Tell us who you are and what you create. We don't ask for rates or bank details until you accept a project. Your progress is saved so you can finish later.",
    back: 'Back',
    next: 'Next',
    submit: 'Send my application',
    sending: 'Sending…',
    sentTitle: 'We got your application.',
    sentBody: "We'll review your profile and reach out. Thank you for your interest in Hiweb Network.",
    sentCta: 'Back to top',
    optional: '(optional)',
    saved: 'Your progress is saved on this device.',
    privateNote: 'This stays private. We use it to contact you and review your application. It never shows up in the portfolio.',
    privacy:
      "Hiweb Marketing will use your information to review your application and contact you. If you consent, we'll also use it to publish your profile and send project offers. We don't ask for payment details here.",
    privacyHref: '/en/privacy-policy',
    privacyLink: 'Privacy notice',
    steps: [
      { id: 'tipo', title: 'What do you do?', note: "You can pick more than one. We'll only ask what applies to your profile." },
      { id: 'datos', title: 'About you' },
      { id: 'perfil', title: 'Your profile', note: 'Anything that goes in the portfolio, we review with you.' },
      { id: 'influencer', title: 'Influencer / UGC creator' },
      { id: 'blogger', title: 'Blogger / Writer' },
      { id: 'modelo', title: 'Model' },
      { id: 'final', title: 'Last step', note: 'Only the first consent is required to review your application.' },
    ],
    categories: [
      { id: 'influencer', title: 'Influencer / UGC creator', description: 'You create content for social media or for brands.' },
      { id: 'blogger', title: 'Blogger / Writer', description: 'You run a site or blog, or you write for others.' },
      { id: 'modelo', title: 'Model', description: 'Photo and video in front of the camera.' },
    ],
    fields: {
      firstName: { label: 'First name(s)' },
      lastName: { label: 'Last name(s)' },
      artistic: { label: 'Creator or brand name', hint: "This is how you'd show up in the portfolio." },
      birth: { label: 'Date of birth', hint: "Only to confirm you're 18 or older. Never published." },
      country: { label: 'Country' },
      city: { label: 'City' },
      phone: { label: 'Phone / WhatsApp', hint: 'Include your country code.' },
      email: { label: 'Email' },
      languages: { label: 'What languages do you create in?' },
      segments: { label: 'Your main niches', hint: 'Pick up to 3.' },
      audience: { label: 'Who follows or reads you?' },
      about: { label: 'Bio', hint: '300 to 500 characters. This may go on your profile.' },
      links: { label: 'Links to your work', hint: 'One link per line.' },
      brands: { label: "Brands you've worked with", hint: 'Optional.' },
      travel: { label: 'Can you travel for a project?' },
      service: { label: 'What kind of content do you make?' },
      handle: { label: 'Instagram or main platform', hint: '@handle or link.' },
      site: { label: 'Your site or blog URL' },
      topics: { label: 'What do you write about?' },
      modelWork: { label: 'What kind of work do you do?' },
      experience: { label: 'Modeling experience' },
    },
    options: {
      countries: [
        { value: 'Mexico', label: 'Mexico' },
        { value: 'United States', label: 'United States' },
        { value: 'Other', label: 'Other' },
      ],
      languages: [
        { value: 'Spanish', label: 'Spanish' },
        { value: 'English', label: 'English' },
        { value: 'French', label: 'French' },
      ],
      segments: pairs(SEGMENTS_EN),
      travel: [
        { value: 'Yes', label: 'Yes' },
        { value: 'No', label: 'No' },
        { value: 'Depends on the project', label: 'Depends on the project' },
      ],
      service: [
        { value: 'UGC for the brand', label: 'UGC: content for the brand, not posted on my profile' },
        { value: 'Posts on my profile', label: 'Posts on my profile' },
        { value: 'Both', label: 'Both' },
      ],
      yesNo: [
        { value: 'Yes', label: 'Yes' },
        { value: 'No', label: 'No' },
      ],
      modelTypes: [
        { value: 'Commercial', label: 'Commercial' },
        { value: 'Fashion', label: 'Fashion' },
        { value: 'Product', label: 'Product' },
        { value: 'Lifestyle', label: 'Lifestyle' },
        { value: 'Video', label: 'Video / spots' },
      ],
      experience: [
        { value: 'Just starting', label: 'Just starting out' },
        { value: 'Less than 1 year', label: 'Less than 1 year' },
        { value: '1 to 3 years', label: '1 to 3 years' },
        { value: 'More than 3 years', label: 'More than 3 years' },
      ],
    },
    consent: [
      { id: 'evaluacion', label: 'I agree that Hiweb may process my information to review my application, as described in the privacy notice.', hint: 'Required to review your application.', required: true },
      { id: 'portafolio', label: 'If I am approved, I authorize Hiweb to publish my photo, creator name and public profile in its portfolio.' },
      { id: 'comunicaciones', label: 'I want to receive updates and project offers from Hiweb by email or WhatsApp.' },
    ],
    errors: {
      required: 'This field is required.',
      pick: 'Pick at least one option.',
      email: 'Please check your email format.',
      phone: 'Enter a valid phone number, with country code.',
      underage: 'For now, we only accept applicants 18 and older.',
      maxSegments: 'You can pick up to 3.',
      about: 'Use between 300 and 500 characters.',
      consent: 'We need your consent to review your application.',
      send: "We couldn't send your application. Check your connection and try again.",
    },
  },
};

export function getNetworkCopy(locale: NetworkLocale): NetworkCopy {
  return locale === 'en' ? en : es;
}
