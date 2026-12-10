/**
 * Seed / refresh city landings (ES + EN) with the local page-builder sections.
 *
 *   npx tsx scripts/sanity/seed-city-landings.ts
 *   npx tsx scripts/sanity/seed-city-landings.ts --write
 */
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { createClient } from '@sanity/client';
import { CITY_LANDING_FALLBACKS } from '../../src/data/city-landings';
import { CITY_LANDING_FALLBACKS_EN } from '../../src/data/city-landings/en';
import { cityLandingDocPayload } from '../../src/sanity/cityLandingToSanity';

const WRITE = process.argv.includes('--write');
const token =
  process.env.SANITY_API_WRITE_TOKEN ||
  (() => {
    const envPath = path.resolve(process.cwd(), '.env');
    if (fs.existsSync(envPath)) {
      for (const line of fs.readFileSync(envPath, 'utf8').split('\n')) {
        const match = line.match(/^SANITY_API_WRITE_TOKEN=(.*)$/);
        if (match) return match[1].trim().replace(/^["']|["']$/g, '');
      }
    }
    const file = path.join(os.homedir(), '.config', 'sanity', 'config.json');
    if (!fs.existsSync(file)) return '';
    const config = JSON.parse(fs.readFileSync(file, 'utf8')) as { authToken?: string };
    return config.authToken ?? '';
  })();

if (!token) throw new Error('No Sanity write token in env, .env, or CLI config');

const client = createClient({
  projectId: 'fxardjr1',
  dataset: 'web-2026',
  apiVersion: '2024-01-01',
  token,
  useCdn: false,
});

function cityDocId(city: string, locale: 'es' | 'en') {
  const cityKey = city
    .normalize('NFD')
    .replace(/\p{Diacritic}/gu, '')
    .toLowerCase();
  return locale === 'en' ? `cityLanding-${cityKey}-en` : `cityLanding-${cityKey}`;
}

const docs = [
  ...CITY_LANDING_FALLBACKS.map((page) =>
    cityLandingDocPayload(page, { id: cityDocId(page.city, 'es'), locale: 'es' }),
  ),
  ...CITY_LANDING_FALLBACKS_EN.map((page) =>
    cityLandingDocPayload(page, { id: cityDocId(page.city, 'en'), locale: 'en' }),
  ),
];

for (const doc of docs) {
  const sectionCount = Array.isArray(doc.sections) ? doc.sections.length : 0;
  console.log(
    `${WRITE ? 'WRITE' : 'DRY '} ${doc._id} · ${doc.locale} · ${sectionCount} sections · ${
      (doc.slug as { current?: string })?.current
    }`,
  );
  if (!WRITE) continue;
  await client.createOrReplace(doc);
  const draftId = `drafts.${doc._id}`;
  await client.delete(draftId).catch(() => undefined);
}

if (!WRITE) console.log('\nRe-run with --write to create/replace and clear empty drafts.');
else console.log(`Published ${docs.length} city landings.`);
