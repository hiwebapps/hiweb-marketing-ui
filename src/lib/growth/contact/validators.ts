import { AppError } from '../shared/errors';
import { parseOpenAiSignals, type OpenAiSignals } from '../openai-signals';
import { attributionFields, type LeadAttribution } from '../shared/lead-source';

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const CREATOR_CATEGORIES = new Set(['influencer', 'blogger', 'modelo']);

export type PublicCreator = {
  publish: true;
  name: string;
  categories: string[];
  segments: string[];
  city: string;
  country: string;
  languages: string[];
  bio: string;
  audience: string;
  links: string[];
  site?: string;
  handle?: string;
  modelTypes: string[];
};

export type ContactLeadInput = {
  locale?: string;
  firstName?: string;
  lastName?: string;
  email?: string;
  phone?: string;
  website?: string;
  instagram?: string;
  company?: string;
  services?: unknown;
  budget?: string;
  project?: string;
  country?: string;
  city?: string;
  companySize?: string;
  landing?: string;
  utm?: unknown;
  creator?: unknown;
  openai?: unknown;
};

export type ContactLead = {
  locale: 'es' | 'en';
  firstName: string;
  lastName?: string;
  email: string;
  phone?: string;
  website?: string;
  instagram?: string;
  company?: string;
  services: string[];
  budget?: string;
  project?: string;
  country?: string;
  city?: string;
  companySize?: string;
  landing?: string;
  utm?: LeadAttribution;
  creator?: PublicCreator;
  openai?: OpenAiSignals;
};

function text(value: unknown, max: number): string | undefined {
  if (typeof value !== 'string') return undefined;
  const trimmed = value.trim();
  return trimmed ? trimmed.slice(0, max) : undefined;
}

const INSTAGRAM_HANDLE = /^(?!.*\.\.)(?!\.)(?!.*\.$)[A-Za-z0-9._]{1,30}$/;

/** Profile handle, or undefined when the value is empty or not a username. Accepts @handle and instagram.com URLs. */
export function normalizeInstagramHandle(value: unknown): string | undefined {
  if (typeof value !== 'string') return undefined;
  let raw = value.trim();
  if (!raw) return undefined;

  if (/instagram\.com/i.test(raw)) {
    try {
      const url = new URL(/^https?:\/\//i.test(raw) ? raw : `https://${raw}`);
      raw = url.pathname.split('/').filter(Boolean)[0] ?? '';
      if (/^(p|reel|reels|stories|explore|accounts|direct|tv)$/i.test(raw)) return undefined;
    } catch {
      return undefined;
    }
  }

  raw = raw.replace(/^@+/, '').replace(/\/+$/, '');
  return INSTAGRAM_HANDLE.test(raw) ? raw : undefined;
}

function list(value: unknown, max: number, itemMax: number) {
  if (!Array.isArray(value)) return [];
  return value
    .map((item) => text(item, itemMax))
    .filter((item): item is string => Boolean(item))
    .slice(0, max);
}

/** Public portfolio fields only. Email, phone and legal name are ignored on purpose. */
export function parsePublicCreator(value: unknown): PublicCreator | undefined {
  if (!value || typeof value !== 'object') return undefined;
  const row = value as Record<string, unknown>;
  if (row.publish !== true) return undefined;
  const name = text(row.name, 120);
  const categories = list(row.categories, 3, 20).filter((item) => CREATOR_CATEGORIES.has(item));
  if (!name || categories.length === 0) return undefined;
  return {
    publish: true,
    name,
    categories,
    segments: list(row.segments, 3, 40),
    city: text(row.city, 80) ?? '',
    country: text(row.country, 80) ?? '',
    languages: list(row.languages, 6, 40),
    bio: text(row.bio, 800) ?? '',
    audience: text(row.audience, 500) ?? '',
    links: list(row.links, 5, 300).filter((item) => /^https?:\/\//i.test(item)),
    site: text(row.site, 300),
    handle: text(row.handle, 200),
    modelTypes: list(row.modelTypes, 8, 40),
  };
}

export function validateContactLead(input: ContactLeadInput): ContactLead {
  const firstName = text(input.firstName, 80);
  const email = text(input.email, 200)?.toLowerCase();

  if (!firstName || firstName.length < 2) {
    throw new AppError('El nombre es obligatorio.', { statusCode: 400, code: 'INVALID_NAME' });
  }

  if (!email || !EMAIL_RE.test(email)) {
    throw new AppError('Introduce un email válido.', { statusCode: 400, code: 'INVALID_EMAIL' });
  }

  const phone = text(input.phone, 40);
  if (phone && phone.replace(/\D/g, '').length < 7) {
    throw new AppError('El teléfono no parece válido.', { statusCode: 400, code: 'INVALID_PHONE' });
  }

  const instagramInput = text(input.instagram, 200);
  const instagram = normalizeInstagramHandle(input.instagram);
  if (instagramInput && !instagram) {
    throw new AppError('El usuario de Instagram no parece válido.', { statusCode: 400, code: 'INVALID_INSTAGRAM' });
  }

  const services = Array.isArray(input.services)
    ? input.services
        .map((item) => text(item, 80))
        .filter((item): item is string => Boolean(item))
        .slice(0, 20)
    : [];

  return {
    locale: input.locale === 'en' ? 'en' : 'es',
    firstName,
    lastName: text(input.lastName, 80),
    email,
    phone,
    website: text(input.website, 300),
    instagram,
    company: text(input.company, 120),
    services,
    budget: text(input.budget, 80),
    project: text(input.project, 4000),
    country: text(input.country, 80),
    city: text(input.city, 80),
    companySize: text(input.companySize, 80),
    landing: text(input.landing, 120),
    utm: attributionFields(input.utm),
    creator: parsePublicCreator(input.creator),
    openai: parseOpenAiSignals(input.openai),
  };
}
