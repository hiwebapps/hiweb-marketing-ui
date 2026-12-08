import { randomKey } from './landingTemplate';

function titled(title = '', description = '', opts?: { icon?: string; accent?: string; href?: string }) {
  return {
    _type: 'titledBlock',
    _key: randomKey(),
    title,
    description,
    ...(opts?.icon ? { icon: opts.icon } : {}),
    ...(opts?.accent ? { accent: opts.accent } : {}),
    ...(opts?.href ? { href: opts.href } : {}),
  };
}

function phase(index: string, title = '', description = '') {
  return { _type: 'processStep', _key: randomKey(), index, title, description };
}

function metric(valor = 0, label = '', opts?: { prefix?: string; suffix?: string; decimals?: number }) {
  return {
    _type: 'metric',
    _key: randomKey(),
    valor,
    label,
    prefix: opts?.prefix ?? '',
    suffix: opts?.suffix ?? '',
    decimals: opts?.decimals,
  };
}

function industryTab(input: {
  label: string;
  accent: string;
  title: string;
  description: string;
  points: string[];
  startWith: string;
  weMeasure: string;
  href: string;
}) {
  return {
    _type: 'industryTab',
    _key: randomKey(),
    label: input.label,
    accent: input.accent,
    title: input.title,
    description: input.description,
    points: input.points,
    startWith: input.startWith,
    weMeasure: input.weMeasure,
    cta: { _type: 'cta', label: 'Ver el sector', href: input.href },
  };
}

const CITY_SECTION_TYPES = [
  'homeHero',
  'pillarGrid',
  'serviceGrid',
  'industryTabs',
  'processPhases',
  'metricsBand',
  'caseStories',
  'teamGrid',
  'faqSection',
  'finalCta',
] as const;

export function cityLandingTemplateSections(cityLabel: string): Array<Record<string, unknown>> {
  return CITY_SECTION_TYPES.map((type) => {
    const base = { _type: type, _key: randomKey() };
    switch (type) {
      case 'homeHero':
        return {
          ...base,
          title: `Agencia de marketing digital en ${cityLabel}`,
          lead: 'Somos tu agencia de marketing todo en uno. Estrategia, SEO, publicidad, web, redes y CRM con un solo equipo.',
          primaryCta: { _type: 'cta', label: 'Agenda tu diagnóstico gratis', href: '/calendario' },
          secondaryCta: { _type: 'cta', label: 'Ver casos de éxito', href: '/portafolio' },
          // Vacío en Studio: el sitio cae a Diazar, ANDCO, Zapatería, VW y Grupo Enfirme.
          cases: [],
        };
      case 'pillarGrid':
        return {
          ...base,
          eyebrow: 'Nuestro enfoque',
          title: `Tu agencia de marketing en ${cityLabel}`,
          description: 'Un solo equipo para todos tus canales.',
          tone: 'canvas',
          pillars: [
            titled(`Presencia en ${cityLabel}`, `Conocemos el mercado local y operamos con un contacto claro.`, {
              icon: 'globe',
              accent: 'orange',
              href: '/nosotros',
            }),
            titled('Un solo equipo', 'SEO, Ads, web y CRM con una sola meta.', {
              icon: 'users',
              accent: 'cyan',
              href: '/servicios',
            }),
            titled('Google y la IA', 'Optimizamos para Google y para ChatGPT.', {
              icon: 'target',
              accent: 'purple',
              href: '/servicios/agencia-seo',
            }),
            titled('Bilingües', 'Español e inglés. En remoto, con un solo contacto.', {
              icon: 'layers',
              accent: 'green',
              href: '/nosotros',
            }),
          ],
          ctaLabel: 'Ver más',
        };
      case 'serviceGrid':
        return {
          ...base,
          variant: 'catalog',
          source: 'all',
          eyebrow: 'Servicios',
          title: `Servicios de marketing digital en ${cityLabel}`,
          description: 'Todos trabajan juntos.',
          tone: 'canvas',
        };
      case 'industryTabs':
        return {
          ...base,
          eyebrow: 'Industrias',
          title: `Marketing para tu industria en ${cityLabel}`,
          description: 'Ocho industrias. Cada una con su métrica.',
          tone: 'surface',
          tabs: [
            industryTab({
              label: 'Automotriz',
              accent: 'lime',
              title: 'Automotriz',
              description: 'Agencias y distribuidoras.',
              points: [
                'Inventario que se ve y se vende en Google y Meta',
                'Seguimiento a cada prospecto en tu CRM',
                'Citas de servicio que también generan ventas',
              ],
              startWith: 'Google Ads, Meta Ads e inventario conectado al CRM',
              weMeasure: 'Pruebas de manejo y prospectos',
              href: '/industrias/agencia-de-marketing-automotriz',
            }),
            industryTab({
              label: 'Manufactura',
              accent: 'lime',
              title: 'Manufactura',
              description: 'Fabricantes y proveedores B2B.',
              points: [
                'Publicidad industrial para quien ya busca proveedor',
                'Fichas técnicas que Google encuentra',
                'Marketing B2B para quien aprueba la compra',
              ],
              startWith: 'SEO de fichas técnicas y Google Ads',
              weMeasure: 'Solicitudes de cotización calificadas',
              href: '/industrias/agencia-de-marketing-industrial',
            }),
            industryTab({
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
            }),
            industryTab({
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
            }),
            industryTab({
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
            }),
            industryTab({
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
            }),
            industryTab({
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
            }),
            industryTab({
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
            }),
          ],
        };
      case 'processPhases':
        return {
          ...base,
          eyebrow: 'Cómo trabajamos',
          title: 'Cómo trabajamos',
          description: 'Cuatro fases. Un solo contacto.',
          tone: 'canvas',
          phases: [
            phase('01', 'Diagnóstico', 'Tus canales, tu competencia y tu visibilidad en la IA.'),
            phase('02', 'Estrategia a tu medida', 'Metas en ventas y solo los canales que aplican.'),
            phase('03', 'Implementación', 'Campañas, sitio y automatizaciones de nivel internacional.'),
            phase('04', 'Optimización basada en ROI', 'Medimos cada mes y escalamos lo que funciona.'),
          ],
        };
      case 'metricsBand':
        return {
          ...base,
          eyebrow: 'Cifras',
          title: `${cityLabel} crece. Tu competencia también.`,
          description: 'Tu cliente compara en Google y en la IA antes de llamar. Que te elija a ti.',
          metrics: [
            metric(6, 'Años de experiencia', { prefix: '+' }),
            metric(20, 'Marcas en México y el extranjero', { prefix: '+' }),
          ],
          primaryCta: { _type: 'cta', label: 'Agenda tu diagnóstico gratis', href: '/calendario' },
          secondaryCta: { _type: 'cta', label: 'Ver casos de éxito', href: '/portafolio' },
        };
      case 'caseStories':
        return {
          ...base,
          hidden: true,
          source: 'refs',
          eyebrow: 'Testimonios',
          title: 'Lo que dicen nuestros clientes',
          description: `Empresas de ${cityLabel}, en sus palabras.`,
          tone: 'surface',
          cases: [],
        };
      case 'teamGrid':
        return {
          ...base,
          source: 'all',
          eyebrow: 'Equipo',
          title: 'Quién trabaja tu cuenta',
          description: 'Quien hace tu diagnóstico opera tu cuenta.',
          limit: 4,
          cta: { _type: 'cta', label: 'Conoce a todo el equipo', href: '/nosotros' },
        };
      case 'faqSection':
        return {
          ...base,
          eyebrow: 'FAQ',
          title: `Preguntas sobre agencias de marketing en ${cityLabel}`,
          tone: 'canvas',
          items: [],
        };
      case 'finalCta':
        return {
          ...base,
          badge: 'Siguiente paso',
          title: 'Hablemos de tu empresa',
          description: 'Cuéntanos industria, objetivo e ICP. Te respondemos con un diagnóstico concreto.',
          primaryCta: { _type: 'cta', label: 'Agenda tu diagnóstico gratis', href: '/calendario' },
          secondaryCta: { _type: 'cta', label: 'Ver casos de éxito', href: '/portafolio' },
        };
      default:
        return base;
    }
  });
}
