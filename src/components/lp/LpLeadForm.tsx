import { useEffect, useId, useRef, useState, type FormEvent } from 'react';
import { LP_SERVICES } from '../../data/lp/catalog';
import { LP_FORM_DEFAULTS } from '../../data/lp/defaults';
import { normalizeInstagramHandle } from '../../lib/growth/contact/validators';
import { readAttribution } from '../../lib/attribution';
import { collectOpenAiSignals } from '../../lib/growth/openai-ads-client';
import { getTurnstileToken, HONEYPOT_FIELD, HONEYPOT_STYLE, preloadTurnstile } from '../../lib/growth/turnstile-client';
import { Button } from '../ui/Button';
import { Checkbox } from '../ui/Checkbox';
import { TextField } from '../ui/TextField';

/** Highest budget option whose amount fits the investment. Options without a number never match. */
function budgetFor(investment: number, budgets: string[]) {
  let match = '';
  let best = -1;
  for (const label of budgets) {
    const floor = Number(label.replace(/\D/g, ''));
    if (floor > 0 && floor <= investment && floor > best) {
      best = floor;
      match = label;
    }
  }
  return match;
}

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const SERVICE_NAME = new Map(LP_SERVICES.map((item) => [item.slug, item.name]));

function servicesSummary(selected: string[]) {
  if (selected.length === 0) return 'Elige uno o varios';
  if (selected.length === 1) return SERVICE_NAME.get(selected[0]!) ?? selected[0]!;
  if (selected.length === 2) {
    return selected.map((slug) => SERVICE_NAME.get(slug) ?? slug).join(', ');
  }
  return `${selected.length} seleccionados`;
}

type LpLeadFormProps = {
  landingName: string;
  interests?: string[];
  budgets?: string[];
};

export function LpLeadForm({
  landingName,
  interests = [],
  budgets = LP_FORM_DEFAULTS.formBudgets,
}: LpLeadFormProps) {
  const [error, setError] = useState('');
  const [sending, setSending] = useState(false);
  const [firstName, setFirstName] = useState('');
  const [lastName, setLastName] = useState('');
  const [company, setCompany] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [website, setWebsite] = useState('');
  const [instagram, setInstagram] = useState('');
  const [selected, setSelected] = useState<string[]>(interests);
  const [budget, setBudget] = useState('');
  const [scenario, setScenario] = useState('');
  const [trap, setTrap] = useState('');
  const [servicesOpen, setServicesOpen] = useState(false);
  const servicesRef = useRef<HTMLDivElement>(null);
  const servicesListId = useId();

  useEffect(() => {
    preloadTurnstile();
  }, []);

  useEffect(() => {
    const onSet = (event: Event) => {
      const detail = (event as CustomEvent<string[]>).detail;
      if (!Array.isArray(detail)) return;
      const known = new Set(LP_SERVICES.map((item) => item.slug));
      setSelected(detail.filter((slug) => known.has(slug)));
      setError('');
    };
    const onScenario = (event: Event) => {
      const detail = (event as CustomEvent<{ summary?: string; investment?: number }>).detail;
      if (!detail?.summary) return;
      setScenario(detail.summary);
      const match = budgetFor(Number(detail.investment) || 0, budgets);
      if (match) setBudget(match);
    };
    window.addEventListener('lp-set-interests', onSet);
    window.addEventListener('lp-roi-scenario', onScenario);
    return () => {
      window.removeEventListener('lp-set-interests', onSet);
      window.removeEventListener('lp-roi-scenario', onScenario);
    };
  }, [budgets]);

  useEffect(() => {
    if (!servicesOpen) return;
    const onPointer = (event: MouseEvent) => {
      if (!servicesRef.current?.contains(event.target as Node)) setServicesOpen(false);
    };
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setServicesOpen(false);
    };
    document.addEventListener('mousedown', onPointer);
    document.addEventListener('keydown', onKey);
    return () => {
      document.removeEventListener('mousedown', onPointer);
      document.removeEventListener('keydown', onKey);
    };
  }, [servicesOpen]);

  const validate = () => {
    if (firstName.trim().length < 2) return 'Escribe tu nombre.';
    if (lastName.trim().length < 2) return 'Escribe tu apellido.';
    if (company.trim().length < 2) return 'Escribe el nombre de la empresa.';
    if (!EMAIL_RE.test(email.trim())) return 'Escribe un email válido.';
    if (phone.replace(/\D/g, '').length < 7) return 'Escribe un celular válido.';
    if (website.trim() && !/^https?:\/\/.+\..+/i.test(website.trim()) && !/^[^\s]+\.[^\s]+$/.test(website.trim())) {
      return 'El sitio web no parece una dirección válida.';
    }
    if (instagram.trim() && !normalizeInstagramHandle(instagram)) {
      return 'El usuario de Instagram no parece válido.';
    }
    if (selected.length === 0) return 'Elige al menos un servicio.';
    if (!budget) return 'Elige un monto de inversión.';
    return '';
  };

  const toggle = (slug: string) => {
    setSelected((current) =>
      current.includes(slug) ? current.filter((item) => item !== slug) : [...current, slug],
    );
    setError('');
  };

  const submit = async (event: FormEvent) => {
    event.preventDefault();
    const message = validate();
    setError(message);
    if (message || sending) return;
    setSending(true);
    const utm = readAttribution();
    const openai = await collectOpenAiSignals(
      { email, phone, firstName, lastName },
      true,
    );
    const site = website.trim();
    const handle = normalizeInstagramHandle(instagram);
    try {
      const turnstileToken = await getTurnstileToken();
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          turnstileToken,
          [HONEYPOT_FIELD]: trap,
          locale: 'es',
          firstName: firstName.trim(),
          lastName: lastName.trim(),
          company: company.trim(),
          email: email.trim(),
          phone: phone.trim(),
          website: site ? (site.startsWith('http') ? site : `https://${site}`) : undefined,
          instagram: handle,
          services: selected,
          budget: budget || undefined,
          project: scenario || undefined,
          landing: landingName,
          utm,
          openai,
        }),
      });
      if (!response.ok) {
        const body = (await response.json().catch(() => null)) as { error?: string } | null;
        throw new Error(body?.error || 'No pudimos enviar tus datos.');
      }
      const dataLayer = ((window as Window & { dataLayer?: Record<string, string>[] }).dataLayer ??= []);
      dataLayer.push({
        event: 'lead_form_submitted',
        form_type: 'ads_landing',
        landing_name: landingName,
        utm_source: utm.utm_source ?? '',
        utm_campaign: utm.utm_campaign ?? '',
      });
      window.location.href = '/gracias?origen=formulario';
    } catch (cause) {
      setSending(false);
      setError(cause instanceof Error ? cause.message : 'No pudimos enviar tus datos.');
    }
  };

  return (
    <form onSubmit={submit} noValidate>
      <div aria-hidden="true" style={HONEYPOT_STYLE}>
        <label>
          Deja este campo vacío
          <input type="text" name={HONEYPOT_FIELD} tabIndex={-1} autoComplete="off" value={trap} onChange={(event) => setTrap(event.target.value)} />
        </label>
      </div>

      {scenario ? (
        <p className="mt-1 flex items-center justify-between gap-3 rounded-xl bg-surface px-3 py-2 font-sans text-xs text-ink-soft" role="status">
          <span>Adjuntamos tu escenario de la calculadora de ROI.</span>
          <button type="button" className="shrink-0 font-medium text-ink underline" onClick={() => setScenario('')}>
            Quitar
          </button>
        </p>
      ) : null}

      <div className="mt-4 grid gap-3">
        <div className="grid gap-3 sm:grid-cols-2">
          <TextField label="Nombre" name="firstName" autoComplete="given-name" placeholder="Tu nombre" value={firstName} onChange={(event) => setFirstName(event.target.value)} required />
          <TextField label="Apellido" name="lastName" autoComplete="family-name" placeholder="Tu apellido" value={lastName} onChange={(event) => setLastName(event.target.value)} required />
        </div>
        <div className="grid gap-3 sm:grid-cols-2">
          <TextField label="Email" name="email" type="email" autoComplete="email" placeholder="tu@empresa.com" value={email} onChange={(event) => setEmail(event.target.value)} required />
          <TextField label="Celular" name="phone" type="tel" autoComplete="tel" inputMode="tel" placeholder="+52 999 000 0000" value={phone} onChange={(event) => setPhone(event.target.value)} required />
        </div>
        <TextField label="Empresa" name="company" autoComplete="organization" placeholder="Tu empresa" value={company} onChange={(event) => setCompany(event.target.value)} required />
        <div className="grid gap-3 sm:grid-cols-2">
          <TextField label="Instagram (opcional)" name="instagram" autoComplete="off" placeholder="@tuempresa" value={instagram} onChange={(event) => setInstagram(event.target.value)} />
          <TextField label="Sitio web (opcional)" name="website" type="url" inputMode="url" autoComplete="url" placeholder="https://tuempresa.com" value={website} onChange={(event) => setWebsite(event.target.value)} />
        </div>

        <div ref={servicesRef} className="relative flex flex-col gap-2">
          <span className="font-display text-xs font-medium tracking-[0.14em] text-ink uppercase">Servicios</span>
          <button
            type="button"
            aria-haspopup="listbox"
            aria-expanded={servicesOpen}
            aria-controls={servicesListId}
            onClick={() => setServicesOpen((open) => !open)}
            className={[
              'flex w-full items-center justify-between gap-3 rounded-xl border border-border bg-canvas px-4 py-3 text-left font-sans text-sm',
              'transition-[border-color,box-shadow] duration-150',
              'hover:border-border-strong focus:border-border-strong focus:shadow-[0_0_0_3px_rgba(17,17,17,0.08)] focus:outline-none',
              selected.length ? 'text-ink' : 'text-muted',
            ].join(' ')}
          >
            <span className="min-w-0 truncate">{servicesSummary(selected)}</span>
            <svg className={["size-4 shrink-0 text-muted transition-transform", servicesOpen ? 'rotate-180' : ''].join(' ')} viewBox="0 0 24 24" fill="none" aria-hidden="true">
              <path d="m6 9 6 6 6-6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </button>
          {servicesOpen ? (
            <div
              id={servicesListId}
              role="listbox"
              aria-multiselectable="true"
              className="absolute inset-x-0 top-full z-20 mt-1 max-h-56 overflow-y-auto rounded-xl border border-border bg-canvas p-2 shadow-lg"
            >
              {LP_SERVICES.map((service) => {
                const on = selected.includes(service.slug);
                return (
                  <div
                    key={service.slug}
                    role="option"
                    aria-selected={on}
                    className="rounded-lg px-2 py-1.5 hover:bg-surface"
                  >
                    <Checkbox
                      label={service.name}
                      name={`service-${service.slug}`}
                      checked={on}
                      onChange={() => toggle(service.slug)}
                    />
                  </div>
                );
              })}
            </div>
          ) : null}
        </div>

        <label className="flex flex-col gap-2">
          <span className="font-display text-xs font-medium tracking-[0.14em] text-ink uppercase">Monto de inversión</span>
          <select
            name="budget"
            value={budget}
            required
            onChange={(event) => { setBudget(event.target.value); setError(''); }}
            className="w-full appearance-none rounded-xl border border-border bg-canvas px-4 py-3 font-sans text-sm text-ink bg-[length:1rem] bg-[right_1rem_center] bg-no-repeat focus:border-border-strong focus:shadow-[0_0_0_3px_rgba(17,17,17,0.08)] focus:outline-none hover:border-border-strong"
            style={{
              backgroundImage: `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='16' height='16' fill='none' viewBox='0 0 24 24'%3E%3Cpath stroke='%236b7280' stroke-linecap='round' stroke-linejoin='round' stroke-width='2' d='m6 9 6 6 6-6'/%3E%3C/svg%3E")`,
            }}
          >
            <option value="">Elige un monto</option>
            {budgets.map((item) => (
              <option key={item} value={item}>{item}</option>
            ))}
          </select>
        </label>
      </div>

      {error ? (
        <p className="mt-4 font-sans text-sm text-accent-orange" role="alert">
          {error}
        </p>
      ) : null}

      <div className="mt-4 flex justify-end">
        <Button type="submit" disabled={sending}>{sending ? 'Enviando…' : 'Enviar'}</Button>
      </div>
      <p className="mt-3 text-center font-sans text-xs text-muted">
        Al enviar aceptas nuestro <a href="/aviso-de-privacidad" className="underline">Aviso de privacidad</a>.
      </p>
    </form>
  );
}
