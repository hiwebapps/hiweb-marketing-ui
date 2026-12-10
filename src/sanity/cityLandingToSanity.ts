import { randomKey } from './landingTemplate';
import type { CityLandingPage, CityLandingSection } from '../lib/content/types';

function cta(label?: string, href?: string) {
  if (!label || !href) return undefined;
  return { _type: 'cta' as const, label, href };
}

/** Studio FAQ answers are Portable Text arrays, not plain strings. */
function answerToBlocks(answer: unknown) {
  if (Array.isArray(answer)) return answer;
  const text = typeof answer === 'string' ? answer : '';
  return [
    {
      _type: 'block',
      _key: randomKey(),
      style: 'normal',
      markDefs: [],
      children: [{ _type: 'span', _key: randomKey(), text, marks: [] }],
    },
  ];
}

function sectionToSanity(section: CityLandingSection): Record<string, unknown> | null {
  const key = randomKey();
  switch (section._type) {
    case 'homeHero':
      return {
        _type: 'homeHero',
        _key: key,
        title: section.title,
        lead: section.lead,
        primaryCta: cta(section.primaryCta?.label, section.primaryCta?.href),
        secondaryCta: cta(section.secondaryCta?.label, section.secondaryCta?.href),
        // Vacío: el front hidrata Diazar, ANDCO, Zapatería, VW y Grupo Enfirme.
        cases: [],
      };
    case 'pillarGrid':
      return {
        _type: 'pillarGrid',
        _key: key,
        eyebrow: section.eyebrow,
        title: section.title,
        description: section.description,
        tone: section.tone ?? 'canvas',
        ctaLabel: section.ctaLabel,
        // pillarGrid.cards uses an anonymous object (not titledBlock).
        pillars: section.pillars.map((pillar) => ({
          _key: randomKey(),
          title: pillar.title,
          description: pillar.description,
          icon: pillar.icon,
          accent: pillar.accent,
          href: pillar.href,
        })),
      };
    case 'serviceGrid':
      return {
        _type: 'serviceGrid',
        _key: key,
        variant: section.variant ?? 'catalog',
        source: section.source ?? 'all',
        eyebrow: section.eyebrow,
        title: section.title,
        description: section.description,
        tone: section.tone ?? 'canvas',
        services: [],
      };
    case 'industryTabs':
      return {
        _type: 'industryTabs',
        _key: key,
        eyebrow: section.eyebrow,
        title: section.title,
        description: section.description,
        tone: section.tone ?? 'surface',
        tabs: section.tabs.map((tab) => ({
          _type: 'industryTab',
          _key: randomKey(),
          label: tab.label,
          accent: tab.accent,
          title: tab.title,
          description: tab.description,
          points: tab.points,
          startWith: tab.startWith,
          weMeasure: tab.weMeasure,
          cta: cta(tab.cta?.label, tab.cta?.href),
        })),
      };
    case 'processPhases':
      return {
        _type: 'processPhases',
        _key: key,
        eyebrow: section.eyebrow,
        title: section.title,
        description: section.description,
        tone: section.tone ?? 'canvas',
        phases: section.phases.map((phase) => ({
          _type: 'processStep',
          _key: randomKey(),
          index: phase.index,
          title: phase.title,
          description: phase.description,
        })),
      };
    case 'metricsBand':
      return {
        _type: 'metricsBand',
        _key: key,
        eyebrow: section.eyebrow,
        title: section.title,
        description: section.description,
        metrics: section.metrics.map((metric) => ({
          _type: 'metric',
          _key: randomKey(),
          valor: metric.valor,
          label: metric.label,
          prefix: metric.prefix ?? '',
          suffix: metric.suffix ?? '',
          decimals: metric.decimals,
        })),
        primaryCta: cta(section.primaryCta?.label, section.primaryCta?.href),
        secondaryCta: cta(section.secondaryCta?.label, section.secondaryCta?.href),
      };
    case 'caseStories':
      return {
        _type: 'caseStories',
        _key: key,
        source: section.source ?? 'refs',
        eyebrow: section.eyebrow,
        title: section.title,
        description: section.description,
        cases: [],
        hidden: section.hidden ?? true,
      };
    case 'teamGrid':
      return {
        _type: 'teamGrid',
        _key: key,
        source: section.source ?? 'all',
        eyebrow: section.eyebrow,
        title: section.title,
        description: section.description,
        limit: section.limit ?? 4,
        cta: cta(section.cta?.label, section.cta?.href),
        people: [],
      };
    case 'faqSection':
      return {
        _type: 'faqSection',
        _key: key,
        eyebrow: section.eyebrow,
        title: section.title,
        tone: section.tone ?? 'canvas',
        items: section.items.map((item) => ({
          _type: 'faqItem',
          _key: randomKey(),
          question: item.question,
          answer: answerToBlocks(item.answer),
        })),
      };
    case 'finalCta':
      return {
        _type: 'finalCta',
        _key: key,
        badge: section.badge,
        title: section.title,
        description: section.description,
        primaryCta: cta(section.primaryCta?.label, section.primaryCta?.href),
        secondaryCta: cta(section.secondaryCta?.label, section.secondaryCta?.href),
      };
    default:
      return null;
  }
}

export function cityLandingSectionsToSanity(page: CityLandingPage): Record<string, unknown>[] {
  return page.sections
    .map((section) => sectionToSanity(section))
    .filter((section): section is Record<string, unknown> => Boolean(section));
}

export function cityLandingDocPayload(
  page: CityLandingPage,
  opts: { id: string; locale: 'es' | 'en' },
): Record<string, unknown> {
  return {
    _id: opts.id,
    _type: 'cityLanding',
    locale: opts.locale,
    title: page.title,
    city: page.city,
    slug: { _type: 'slug', current: page.slug },
    sections: cityLandingSectionsToSanity(page),
    metaTitle: page.seo?.metaTitle,
    metaDescription: page.seo?.metaDescription,
    canonicalPath: page.seo?.canonicalPath,
    noindex: page.seo?.noindex ?? false,
  };
}
