import { isSanityConfigured } from '../../sanity/client';
import { urlForWidth } from '../../sanity/image';
import { loadQuery } from '../../sanity/lib/load-query';
import { creatorProfilesQuery } from '../../sanity/queries';

export type CreatorProfile = {
  slug: string;
  name: string;
  categories: string[];
  segments: string[];
  city: string;
  country: string;
  languages: string[];
  featured: boolean;
  bio: string;
  audience: string;
  site?: string;
  socials: { network: string; url: string }[];
  samples: { title: string; url?: string }[];
  modelTypes: string[];
  image?: string;
  imageAlt?: string;
};

function text(value: unknown) {
  return typeof value === 'string' ? value.replace(/\u200b/g, '').trim() : '';
}

function strings(value: unknown) {
  if (!Array.isArray(value)) return [];
  return value.map((item) => text(item)).filter(Boolean);
}

function pairs(value: unknown, titleKey: string) {
  if (!Array.isArray(value)) return [];
  return value.flatMap((item) => {
    if (!item || typeof item !== 'object') return [];
    const row = item as Record<string, unknown>;
    const title = text(row[titleKey] ?? row.network);
    const url = text(row.url);
    if (!title && !url) return [];
    return [{ network: text(row.network), title: title || url, url }];
  });
}

function mapCreator(value: unknown): CreatorProfile | null {
  if (!value || typeof value !== 'object') return null;
  const row = value as Record<string, unknown>;
  const slug = text(row.slug);
  const name = text(row.name);
  if (!slug || !name) return null;
  const photo = row.photo;
  const image = urlForWidth(photo as never, 1200);
  const alt = photo && typeof photo === 'object' ? text((photo as { alt?: unknown }).alt) : '';
  const socials = pairs(row.socials, 'network').flatMap((item) =>
    item.url ? [{ network: item.network || 'web', url: item.url }] : [],
  );
  const samples = pairs(row.samples, 'title').map((item) => ({
    title: item.title,
    url: item.url || undefined,
  }));
  return {
    slug,
    name,
    categories: strings(row.categories),
    segments: strings(row.segments),
    city: text(row.city),
    country: text(row.country),
    languages: strings(row.languages),
    featured: row.featured === true,
    bio: text(row.bio),
    audience: text(row.audience),
    site: text(row.site) || undefined,
    socials,
    samples,
    modelTypes: strings(row.modelTypes),
    image,
    imageAlt: alt || name,
  };
}

/** Local stand-in so the directory and profile can be reviewed before a real profile is published. */
const PREVIEW_CREATOR: CreatorProfile = {
  slug: 'ejemplo',
  name: 'Nombre artístico 01',
  categories: ['influencer', 'modelo'],
  segments: ['belleza', 'estilo'],
  city: 'Monterrey',
  country: 'México',
  languages: ['Español', 'Inglés'],
  featured: true,
  bio: 'Creadora de contenido de belleza y estilo de vida. Graba UGC para marcas de cuidado personal, con entregables en video corto y fotos para redes.',
  audience: 'Mujeres de 20 a 35 años en México, interesadas en skincare, maquillaje y rutinas diarias.',
  site: 'https://example.com',
  socials: [
    { network: 'instagram', url: 'https://instagram.com' },
    { network: 'tiktok', url: 'https://www.tiktok.com' },
  ],
  samples: [
    { title: 'Rutina de skincare en 30 segundos', url: 'https://example.com' },
    { title: 'Unboxing de cuidado personal' },
  ],
  modelTypes: ['Lifestyle', 'Producto'],
};

export async function loadCreators(): Promise<CreatorProfile[]> {
  const published = await loadPublishedCreators();
  if (import.meta.env.DEV && published.length === 0) return [PREVIEW_CREATOR];
  return published;
}

async function loadPublishedCreators(): Promise<CreatorProfile[]> {
  if (!isSanityConfigured()) return [];
  try {
    const { data } = await loadQuery<unknown>({ query: creatorProfilesQuery, stega: false });
    if (!Array.isArray(data)) return [];
    return data.flatMap((item) => {
      const creator = mapCreator(item);
      return creator ? [creator] : [];
    });
  } catch {
    return [];
  }
}
