import { AppError } from '../shared/errors';
import { attributionFields, type LeadAttribution } from '../shared/lead-source';

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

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
  };
}
