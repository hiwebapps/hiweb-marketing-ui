/** Slugs that belong to file-based Astro routes. Landing pages cannot reuse them. */
export const RESERVED_SLUGS = [
  'servicios',
  'industrias',
  'portafolio',
  'blog',
  'nosotros',
  'contacto',
  'diagnostico-marketing-digital',
  'calendario',
  'portal',
  'design-system',
  'sections',
  'terminos',
  'aviso-de-privacidad',
  'work',
  'contact',
  'api',
  'studio',
  'ads',
  'lp',
  'gracias',
  'network',
  'creadores',
  'creators',
  'sitemap.xml',
  'robots.txt',
] as const;

export function isReservedSlug(slug: string | undefined): boolean {
  if (!slug) return false;
  return (RESERVED_SLUGS as readonly string[]).includes(slug);
}
