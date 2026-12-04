import type { NetworkCopy } from '../../data/network';
import { isSanityConfigured } from '../../sanity/client';
import { urlForWidth } from '../../sanity/image';
import { loadQuery } from '../../sanity/lib/load-query';
import { networkPageQuery } from '../../sanity/queries';
import { mergeNetworkAudiences, type NetworkAudienceCard, type NetworkAudiences } from './network-audiences';

export type NetworkSeo = {
  metaTitle?: string;
  metaDescription?: string;
};

export type NetworkViewSection =
  | {
      _type: 'networkHero';
      _key: string;
      title: string;
      description: string;
      ctaLabel: string;
      ctaHref: string;
      secondaryLabel: string;
      secondaryHref: string;
    }
  | { _type: 'networkStory'; _key: string; copy: NetworkCopy['story'] }
  | { _type: 'networkAudiences'; _key: string; copy: NetworkAudiences }
  | { _type: 'networkRoster'; _key: string; eyebrow: string; title: string; description: string; cta: string }
  | { _type: 'networkSteps'; _key: string; eyebrow: string; title: string; items: { title: string; description: string }[] }
  | {
      _type: 'networkBenefits' | 'networkRequirements';
      _key: string;
      eyebrow: string;
      title: string;
      description: string;
      cards: { title: string; description: string }[];
    }
  | { _type: 'networkApply'; _key: string; title: string; description: string }
  | { _type: 'networkFaq'; _key: string; eyebrow: string; title: string; items: { question: string; answer: string }[] }
  | { _type: 'networkClose'; _key: string; badge: string; title: string; description: string; cta: string; href: string };

function text(value: unknown) {
  return typeof value === 'string' ? value.replace(/\u200b/g, '').trim() : '';
}

function pick(value: unknown, fallback: string) {
  return text(value) || fallback;
}

function strings(value: unknown, fallback: string[]) {
  if (!Array.isArray(value)) return fallback;
  const items = value.map((item) => text(item)).filter(Boolean);
  return items.length ? items : fallback;
}

function rows(value: unknown) {
  if (!Array.isArray(value)) return [];
  return value.filter((item): item is Record<string, unknown> => Boolean(item) && typeof item === 'object');
}

function cards(value: unknown, fallback: NetworkAudienceCard[]): NetworkAudienceCard[] {
  const next = rows(value).flatMap((row) => {
    const title = text(row.title);
    if (!title) return [];
    const image = urlForWidth(row.image as never, 960);
    const alt = row.image && typeof row.image === 'object' ? text((row.image as { alt?: unknown }).alt) : '';
    return [{ title, description: text(row.description), projects: text(row.projects), image, imageAlt: alt || title }];
  });
  return next.length ? next : fallback;
}

function pairs(value: unknown, fallback: { title: string; description: string }[]) {
  const next = rows(value).flatMap((row) => {
    const title = text(row.title);
    if (!title) return [];
    return [{ title, description: text(row.description) }];
  });
  return next.length ? next : fallback;
}

export async function loadNetworkDocument(locale: 'es' | 'en') {
  if (!isSanityConfigured()) return null;
  try {
    const { data } = await loadQuery<Record<string, unknown> | null>({
      query: networkPageQuery,
      params: { id: locale === 'en' ? 'networkPage-en' : 'networkPage' },
    });
    return data;
  } catch {
    return null;
  }
}

export function networkSeo(data: Record<string, unknown> | null): NetworkSeo {
  return {
    metaTitle: text(data?.metaTitle) || undefined,
    metaDescription: text(data?.metaDescription) || undefined,
  };
}

/** Visible builder sections. An empty list means the page keeps its built-in layout. */
export function networkSections(
  data: Record<string, unknown> | null,
  copy: NetworkCopy,
  audiences: NetworkAudiences,
): NetworkViewSection[] {
  const source = rows(data?.sections).filter((section) => section.hidden !== true);
  if (source.length === 0) return [];

  return source.flatMap((section): NetworkViewSection[] => {
    const key = text(section._key) || text(section._type);
    if (section._type === 'networkHero') {
      return [
        {
          _type: 'networkHero' as const,
          _key: key,
          title: pick(section.title, copy.hero.title),
          description: pick(section.description, copy.hero.description),
          ctaLabel: pick(section.ctaLabel, copy.hero.cta),
          ctaHref: pick(section.ctaHref, '#unete'),
          secondaryLabel: pick(section.secondaryLabel, copy.hero.cta2),
          secondaryHref: pick(section.secondaryHref, '#proceso'),
        },
      ];
    }
    if (section._type === 'networkStory') {
      const beats = rows(section.beats).flatMap((beat) => {
        const title = text(beat.title);
        if (!title) return [];
        return [{ kicker: text(beat.kicker), title, text: text(beat.text) }];
      });
      const stage = copy.story.stage;
      return [
        {
          _type: 'networkStory' as const,
          _key: key,
          copy: {
            eyebrow: pick(section.eyebrow, copy.story.eyebrow),
            title: pick(section.title, copy.story.title),
            description: pick(section.description, copy.story.description),
            beats: beats.length ? beats : copy.story.beats,
            stage: {
              creators: strings(section.creators, stage.creators),
              brands: strings(section.brands, stage.brands),
              brand: pick(section.brand, stage.brand),
              offer: pick(section.offer, stage.offer),
              pay: pick(section.pay, stage.pay),
              accept: pick(section.accept, stage.accept),
              accepted: pick(section.accepted, stage.accepted),
            },
          },
        },
      ];
    }
    if (section._type === 'networkAudiences') {
      return [
        {
          _type: 'networkAudiences' as const,
          _key: key,
          copy: {
            eyebrow: pick(section.eyebrow, audiences.eyebrow),
            title: pick(section.title, audiences.title),
            description: pick(section.description, audiences.description),
            projectsLabel: pick(section.projectsLabel, audiences.projectsLabel),
            photoPlaceholder: pick(section.photoPlaceholder, audiences.photoPlaceholder),
            cards: cards(section.cards, audiences.cards),
          },
        },
      ];
    }
    if (section._type === 'networkRoster') {
      return [
        {
          _type: 'networkRoster' as const,
          _key: key,
          eyebrow: pick(section.eyebrow, copy.portfolio.eyebrow),
          title: pick(section.title, copy.portfolio.title),
          description: pick(section.description, copy.portfolio.description),
          cta: pick(section.ctaLabel, copy.portfolio.cta),
        },
      ];
    }
    if (section._type === 'networkSteps') {
      return [
        {
          _type: 'networkSteps' as const,
          _key: key,
          eyebrow: pick(section.eyebrow, copy.steps.eyebrow),
          title: pick(section.title, copy.steps.title),
          items: pairs(section.items, copy.steps.items),
        },
      ];
    }
    if (section._type === 'networkBenefits' || section._type === 'networkRequirements') {
      const sourceCopy = section._type === 'networkBenefits' ? copy.benefits : copy.requirements;
      return [
        {
          _type: section._type,
          _key: key,
          eyebrow: pick(section.eyebrow, sourceCopy.eyebrow),
          title: pick(section.title, sourceCopy.title),
          description: pick(section.description, sourceCopy.description),
          cards: pairs(section.cards, sourceCopy.cards),
        },
      ];
    }
    if (section._type === 'networkApply') {
      return [
        {
          _type: 'networkApply' as const,
          _key: key,
          title: pick(section.title, copy.form.title),
          description: pick(section.description, copy.form.description),
        },
      ];
    }
    if (section._type === 'networkFaq') {
      const items = rows(section.items).flatMap((item) => {
        const question = text(item.question);
        if (!question) return [];
        return [{ question, answer: text(item.answer) }];
      });
      return [
        {
          _type: 'networkFaq' as const,
          _key: key,
          eyebrow: pick(section.eyebrow, copy.faq.eyebrow),
          title: pick(section.title, copy.faq.title),
          items: items.length ? items : copy.faq.items,
        },
      ];
    }
    if (section._type === 'networkClose') {
      return [
        {
          _type: 'networkClose' as const,
          _key: key,
          badge: pick(section.badge, copy.close.badge),
          title: pick(section.title, copy.close.title),
          description: pick(section.description, copy.close.description),
          cta: pick(section.ctaLabel, copy.close.cta),
          href: pick(section.ctaHref, '#unete'),
        },
      ];
    }
    return [];
  });
}

export function audiencesFromDocument(
  data: Record<string, unknown> | null,
  fallback: NetworkAudiences,
): NetworkAudiences {
  const section = rows(data?.sections).find((item) => item._type === 'networkAudiences' && item.hidden !== true);
  if (section) {
    return {
      eyebrow: pick(section.eyebrow, fallback.eyebrow),
      title: pick(section.title, fallback.title),
      description: pick(section.description, fallback.description),
      projectsLabel: pick(section.projectsLabel, fallback.projectsLabel),
      photoPlaceholder: pick(section.photoPlaceholder, fallback.photoPlaceholder),
      cards: cards(section.cards, fallback.cards),
    };
  }
  return mergeNetworkAudiences(data, fallback);
}
