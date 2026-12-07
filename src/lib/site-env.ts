export function isStagingSite() {
  const value = String(import.meta.env.PUBLIC_SITE_ENV ?? '').trim().toLowerCase();
  return value === 'staging';
}

/** Hiweb Network is still a draft: local and staging only, never the live site. */
export function showNetworkPages() {
  return import.meta.env.DEV || isStagingSite();
}

export function isNetworkPage(path: string) {
  return (
    path === '/network' ||
    path === '/en/network' ||
    path === '/creadores' ||
    path.startsWith('/creadores/') ||
    path === '/en/creators' ||
    path.startsWith('/en/creators/')
  );
}

export const STAGING_ORIGIN = 'https://staging.hiweb.com.mx';
