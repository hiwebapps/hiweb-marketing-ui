import type { OpenAiSignals } from './openai-signals';

const CLIENT_KEY = 'hw_vid';
const EVENT_KEY = 'hw_oai_event_id';
const USER_KEY = 'oai_user';

type UserFields = {
  email?: string;
  phone?: string;
  firstName?: string;
  lastName?: string;
};

function randomId(): string {
  if (typeof crypto !== 'undefined' && typeof crypto.randomUUID === 'function') return crypto.randomUUID();
  return `hw-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 10)}`;
}

function cookie(name: string): string | undefined {
  const match = document.cookie.match(new RegExp(`(?:^|; )${name.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}=([^;]*)`));
  if (!match?.[1]) return undefined;
  try {
    return decodeURIComponent(match[1]);
  } catch {
    return match[1];
  }
}

function clientId(): string | undefined {
  try {
    const existing = localStorage.getItem(CLIENT_KEY);
    if (existing && existing.length >= 8 && existing.length <= 80) return existing;
    const created = randomId();
    localStorage.setItem(CLIENT_KEY, created);
    return created;
  } catch {
    return undefined;
  }
}

/** Same rules as the pixel listener in GTM, so the browser hash and the n8n hash match. */
export function normalizeOpenAiEmail(value: string | undefined): string {
  return String(value || '').trim().toLowerCase();
}

export function normalizeOpenAiPhone(value: string | undefined): string {
  let digits = String(value || '').replace(/\D/g, '').replace(/^0+/, '');
  if (digits.length === 10) digits = `52${digits}`;
  if (digits.length < 8 || digits.length > 15) return '';
  return digits;
}

export function normalizeOpenAiName(value: string | undefined): string {
  return String(value || '')
    .toLowerCase()
    .replace(/[\s!"#$%&'()*+,\-./:;<=>?@[\\\]^_`{|}~]/g, '');
}

async function sha256Hex(value: string): Promise<string | undefined> {
  if (!value || !crypto?.subtle || typeof TextEncoder === 'undefined') return undefined;
  const digest = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(value));
  return [...new Uint8Array(digest)].map((byte) => byte.toString(16).padStart(2, '0')).join('');
}

async function rememberUser(fields: UserFields, stableId: string | undefined) {
  const user: Record<string, string> = {};
  try {
    const stored = JSON.parse(sessionStorage.getItem(USER_KEY) || '{}') as Record<string, string>;
    if (stored && typeof stored === 'object') Object.assign(user, stored);
  } catch {
    /* a broken session value is replaced below */
  }

  const email = normalizeOpenAiEmail(fields.email);
  const phone = normalizeOpenAiPhone(fields.phone);
  const firstName = normalizeOpenAiName(fields.firstName);
  const lastName = normalizeOpenAiName(fields.lastName);
  const externalId = stableId?.trim() ?? '';
  const [emailHash, phoneHash, firstHash, lastHash, externalHash] = await Promise.all([
    sha256Hex(email),
    sha256Hex(phone),
    sha256Hex(firstName),
    sha256Hex(lastName),
    sha256Hex(externalId),
  ]);
  if (emailHash) user.email_sha256 = emailHash;
  if (phoneHash) user.phone_number_sha256 = phoneHash;
  if (firstHash) user.first_name_sha256 = firstHash;
  if (lastHash) user.last_name_sha256 = lastHash;
  if (externalHash) user.external_id_sha256 = externalHash;

  try {
    sessionStorage.setItem(USER_KEY, JSON.stringify(user));
  } catch {
    /* the pixel still gets init below when the SDK is already on the page */
  }

  const oaiq = (window as Window & { oaiq?: (...args: unknown[]) => void }).oaiq;
  if (typeof oaiq === 'function' && Object.keys(user).length) oaiq('init', { user });
}

/**
 * Match keys for one submission.
 * `shareEventId` stores the id so the pixel on /gracias reuses it. The calendar
 * already shares `lead-{bookingId}` and must not overwrite that slot.
 */
export async function collectOpenAiSignals(fields: UserFields, shareEventId = false): Promise<OpenAiSignals> {
  try {
    return await collectOpenAiSignalsUnsafe(fields, shareEventId);
  } catch {
    return {};
  }
}

async function collectOpenAiSignalsUnsafe(fields: UserFields, shareEventId: boolean): Promise<OpenAiSignals> {
  const stableId = clientId();
  await rememberUser(fields, stableId);

  const signals: OpenAiSignals = {};
  if (stableId) signals.clientId = stableId;
  const obref = cookie('__obref');
  const fromCookie = cookie('__oppref');
  const fromUrl = new URLSearchParams(location.search).get('oppref') || undefined;
  if (obref) signals.obref = obref;
  if (fromCookie || fromUrl) signals.oppref = fromCookie || fromUrl;

  if (shareEventId) {
    const eventId = randomId();
    signals.eventId = eventId;
    try {
      sessionStorage.setItem(EVENT_KEY, eventId);
    } catch {
      /* n8n still receives eventId in the request body */
    }
  }

  return signals;
}
