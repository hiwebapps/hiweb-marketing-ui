// @ts-check
import { fileURLToPath } from 'node:url';
import { defineConfig } from 'astro/config';
import { loadEnv } from 'vite';
import sanity from '@sanity/astro';
import react from '@astrojs/react';
import cloudflare from '@astrojs/cloudflare';
import tailwindcss from '@tailwindcss/vite';
import { sanityRedirects } from './integrations/sanity-redirects.mjs';

const { PUBLIC_SANITY_PROJECT_ID, PUBLIC_SANITY_DATASET, PUBLIC_SITE_URL } = loadEnv(
  process.env.NODE_ENV ?? 'development',
  process.cwd(),
  '',
);

// The prerender reads the Sanity token from process.env (src/lib/runtime-env.ts).
// CI sets it directly; local builds take it from .env.
const fileEnv = loadEnv(process.env.NODE_ENV ?? 'development', process.cwd(), '');
process.env.SANITY_API_READ_TOKEN ??= fileEnv.SANITY_API_READ_TOKEN;

const projectId = PUBLIC_SANITY_PROJECT_ID || 'fxardjr1';
const dataset = PUBLIC_SANITY_DATASET || 'web-2026';
const isStaging = process.env.PUBLIC_SITE_ENV === 'staging';
const gsapSsrStub = fileURLToPath(new URL('./src/lib/gsap-ssr-stub.ts', import.meta.url));

/** GSAP's import starts a timer. Workers only allow that inside a request. */
function gsapSsrStubPlugin() {
  return {
    name: 'gsap-ssr-stub',
    enforce: 'pre',
    resolveId(source, _importer, options) {
      if (!options?.ssr) return null;
      if (source === 'gsap' || source.startsWith('gsap/')) return gsapSsrStub;
      return null;
    },
  };
}

/**
 * @param {{ route: { prerender: boolean, redirectRoute?: { prerender: boolean } } }} context
 */
function disablePrerender({ route }) {
  if (!isStaging) return;
  route.prerender = false;
  // A redirect to this page copies prerender from the source file after the
  // page itself was already forced onto SSR. Clear the copy too.
  if (route.redirectRoute) route.redirectRoute.prerender = false;
}

/** Staging is SSR so unpublished Sanity drafts show up without a rebuild. */
function stagingSsr() {
  return {
    name: 'staging-ssr',
    hooks: {
      'astro:route:setup': disablePrerender,
    },
  };
}

/** Hosted Studio (not embedded). Do not deploy to hiweb-marketing. */
const SANITY_STUDIO_URL = 'https://hiweb-web.sanity.studio';

export default defineConfig({
  site: isStaging
    ? 'https://staging.hiweb.com.mx'
    : PUBLIC_SITE_URL || 'https://www.hiwebmarketing.com',
  output: 'server',
  session: false,
  build: {
    inlineStylesheets: 'always',
  },
  integrations: [
    sanity({
      projectId,
      dataset,
      useCdn: !isStaging,
      apiVersion: '2026-09-18',
      stega: {
        enabled: false,
        studioUrl: SANITY_STUDIO_URL,
      },
    }),
    react({
      experimentalDisableStreaming: true,
    }),
    stagingSsr(),
    sanityRedirects(),
  ],
  adapter: cloudflare({
    imageService: 'compile',
    imagesBindingName: false,
    prerenderEnvironment: 'node',
  }),
  redirects: {
    '/work': '/portafolio',
    '/contact': '/contacto',
    '/industrias': '/',
    '/servicios': '/',
    '/en/portfolio': '/en/success-stories',
  },
  vite: {
    plugins: [gsapSsrStubPlugin(), tailwindcss()],
    resolve: {
      // Dev hydrates many React islands; without a single React instance,
      // @gsap/react triggers "Invalid hook call" and the island renders empty.
      dedupe: ['react', 'react-dom', 'react/jsx-runtime', 'react/jsx-dev-runtime'],
    },
    ssr: {
      noExternal: ['gsap', '@gsap/react'],
    },
    // Rolldown's dep optimizer cannot read styled-components / Sanity CJS
    // named exports, so `astro dev` dies before it listens. Production builds
    // do not use this prebundle step.
    optimizeDeps: {
      include: [
        'react',
        'react-dom',
        'react-dom/client',
        'react/jsx-runtime',
        'react/jsx-dev-runtime',
        '@gsap/react',
        'gsap',
        'gsap/ScrollTrigger',
      ],
      exclude: ['styled-components', '@sanity/ui', 'sanity', '@sanity/visual-editing'],
    },
  },
});
