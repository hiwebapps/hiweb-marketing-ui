import type { NetworkCopy } from '../../data/network';
import { isSanityConfigured } from '../../sanity/client';
import { urlForWidth } from '../../sanity/image';
import { loadQuery } from '../../sanity/lib/load-query';
import { networkPageQuery } from '../../sanity/queries';

export type NetworkAudienceCard = {
  title: string;
  description: string;
  projects: string;
  image?: string;
  imageAlt?: string;
};

export type NetworkAudiences = Omit<NetworkCopy['audiences'], 'cards'> & {
  cards: NetworkAudienceCard[];
};

function text(value: unknown) {
  return typeof value === 'string' ? value.replace(/\u200b/g, '').trim() : '';
}

function pick(value: unknown, fallback: string) {
  const next = text(value);
  return next || fallback;
}

function cardsFrom(value: unknown, fallback: NetworkAudienceCard[]): NetworkAudienceCard[] {
  if (!Array.isArray(value) || value.length === 0) return fallback;
  const cards = value.flatMap((item) => {
    if (!item || typeof item !== 'object') return [];
    const row = item as Record<string, unknown>;
    const title = text(row.title);
    if (!title) return [];
    const image = urlForWidth(row.image as never, 960);
    const alt = row.image && typeof row.image === 'object' ? text((row.image as { alt?: unknown }).alt) : '';
    return [
      {
        title,
        description: text(row.description),
        projects: text(row.projects),
        image,
        imageAlt: alt || title,
      },
    ];
  });
  return cards.length > 0 ? cards : fallback;
}

export function mergeNetworkAudiences(
  data: Record<string, unknown> | null,
  fallback: NetworkAudiences,
): NetworkAudiences {
  if (!data) return fallback;
  return {
    eyebrow: pick(data.audiencesEyebrow, fallback.eyebrow),
    title: pick(data.audiencesTitle, fallback.title),
    description: pick(data.audiencesDescription, fallback.description),
    projectsLabel: pick(data.projectsLabel, fallback.projectsLabel),
    photoPlaceholder: pick(data.photoPlaceholder, fallback.photoPlaceholder),
    cards: cardsFrom(data.cards, fallback.cards),
  };
}

export async function loadNetworkAudiences(
  locale: 'es' | 'en',
  fallback: NetworkAudiences,
): Promise<NetworkAudiences> {
  if (!isSanityConfigured()) return fallback;
  try {
    const { data } = await loadQuery<Record<string, unknown> | null>({
      query: networkPageQuery,
      params: { id: locale === 'en' ? 'networkPage-en' : 'networkPage' },
    });
    return mergeNetworkAudiences(data, fallback);
  } catch {
    return fallback;
  }
}
