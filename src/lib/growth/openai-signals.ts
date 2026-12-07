/** Browser signals forwarded to n8n so the Conversions API can match the pixel event. */

export type OpenAiSignals = {
  /** Same value the pixel sends as event_id and the API sends as id. */
  eventId?: string;
  /** Stable first-party id (localStorage hw_vid). Hashed by n8n as external_ids_sha256. */
  clientId?: string;
  /** Pixel cookie __obref, forwarded unhashed. */
  obref?: string;
  /** Click id from __oppref or the oppref query param, forwarded unhashed. */
  oppref?: string;
  ip?: string;
  userAgent?: string;
};

const TOKEN = /^[A-Za-z0-9._:-]{8,80}$/;

function clip(value: unknown, max: number): string | undefined {
  if (typeof value !== 'string') return undefined;
  const trimmed = value.trim();
  if (!trimmed || trimmed.length > max || /[\u0000-\u001f\u007f]/.test(trimmed)) return undefined;
  return trimmed;
}

export function parseOpenAiSignals(value: unknown): OpenAiSignals | undefined {
  if (!value || typeof value !== 'object') return undefined;
  const row = value as Record<string, unknown>;
  const eventId = clip(row.eventId, 80);
  const clientId = clip(row.clientId, 80);
  const obref = clip(row.obref, 200);
  const oppref = clip(row.oppref, 200);
  const signals: OpenAiSignals = {};
  if (eventId && TOKEN.test(eventId)) signals.eventId = eventId;
  if (clientId && TOKEN.test(clientId)) signals.clientId = clientId;
  if (obref) signals.obref = obref;
  if (oppref) signals.oppref = oppref;
  return Object.keys(signals).length ? signals : undefined;
}

export function requestMatchContext(request: Request): Pick<OpenAiSignals, 'ip' | 'userAgent'> {
  const raw = request.headers.get('cf-connecting-ip') || request.headers.get('x-forwarded-for')?.split(',')[0] || '';
  const ip = raw.trim();
  const userAgent = request.headers.get('user-agent')?.trim().slice(0, 400);
  return {
    ip: ip && ip.length <= 64 && !/\s/.test(ip) ? ip : undefined,
    userAgent: userAgent || undefined,
  };
}

export function mergeOpenAiSignals(
  signals: OpenAiSignals | undefined,
  context: Pick<OpenAiSignals, 'ip' | 'userAgent'>,
): OpenAiSignals | undefined {
  const merged: OpenAiSignals = { ...signals };
  if (context.ip) merged.ip = context.ip;
  if (context.userAgent) merged.userAgent = context.userAgent;
  return Object.keys(merged).length ? merged : undefined;
}
