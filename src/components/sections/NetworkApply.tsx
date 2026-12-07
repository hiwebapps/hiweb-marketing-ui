import { useEffect, useMemo, useState } from 'react';
import type { NetworkCopy, NetworkLocale } from '../../data/network';
import { readAttribution } from '../../lib/attribution';
import { collectOpenAiSignals } from '../../lib/growth/openai-ads-client';
import { getTurnstileToken, HONEYPOT_FIELD, HONEYPOT_STYLE } from '../../lib/growth/turnstile-client';
import { Badge, Button, Checkbox, SelectField, TextArea, TextField } from '../ui';
import { SectionBand } from './primitives/SectionBand';
import './NetworkApply.css';

type Category = 'influencer' | 'blogger' | 'modelo';

type Draft = {
  categories: Category[];
  firstName: string;
  lastName: string;
  artistic: string;
  birth: string;
  country: string;
  city: string;
  phone: string;
  email: string;
  languages: string[];
  segments: string[];
  audience: string;
  about: string;
  links: string;
  brands: string;
  travel: string;
  service: string;
  handle: string;
  site: string;
  topics: string;
  modelTypes: string[];
  experience: string;
  evaluacion: boolean;
  portafolio: boolean;
  comunicaciones: boolean;
};

const EMPTY: Draft = {
  categories: [],
  firstName: '',
  lastName: '',
  artistic: '',
  birth: '',
  country: '',
  city: '',
  phone: '',
  email: '',
  languages: [],
  segments: [],
  audience: '',
  about: '',
  links: '',
  brands: '',
  travel: '',
  service: '',
  handle: '',
  site: '',
  topics: '',
  modelTypes: [],
  experience: '',
  evaluacion: false,
  portafolio: false,
  comunicaciones: false,
};

function toggle<T extends string>(list: T[], value: T, max?: number): T[] | null {
  if (list.includes(value)) return list.filter((item) => item !== value);
  if (max && list.length >= max) return null;
  return [...list, value];
}

function ageOk(iso: string): boolean {
  const born = new Date(`${iso}T12:00:00`);
  if (Number.isNaN(born.getTime())) return false;
  const today = new Date();
  let age = today.getFullYear() - born.getFullYear();
  const month = today.getMonth() - born.getMonth();
  if (month < 0 || (month === 0 && today.getDate() < born.getDate())) age -= 1;
  return age >= 18;
}

function ChoiceGrid({
  options,
  selected,
  onToggle,
}: {
  options: { id?: string; value?: string; title?: string; label?: string; description?: string }[];
  selected: string[];
  onToggle: (value: string) => void;
}) {
  return (
    <ul className="network-apply__choices">
      {options.map((option) => {
        const value = option.id ?? option.value ?? '';
        const on = selected.includes(value);
        return (
          <li key={value}>
            <button type="button" aria-pressed={on} className="network-apply__choice" onClick={() => onToggle(value)}>
              <span className="network-apply__box" aria-hidden="true">
                {on ? (
                  <svg viewBox="0 0 12 12" width="12" height="12" fill="none">
                    <path d="M2 6.2 4.6 9 10 3" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                ) : null}
              </span>
              <span>
                <strong>{option.title ?? option.label}</strong>
                {option.description ? <span>{option.description}</span> : null}
              </span>
            </button>
          </li>
        );
      })}
    </ul>
  );
}

type NetworkApplyProps = {
  copy: NetworkCopy;
  locale: NetworkLocale;
};

export function NetworkApply({ copy, locale }: NetworkApplyProps) {
  const form = copy.form;
  const [step, setStep] = useState(0);
  const [draft, setDraft] = useState<Draft>(EMPTY);
  const [error, setError] = useState('');
  const [sending, setSending] = useState(false);
  const [sent, setSent] = useState(false);
  const [ready, setReady] = useState(false);
  const storageKey = `hiweb-network-apply-${locale}`;

  const steps = useMemo(() => {
    return form.steps.filter((item) => {
      if (item.id === 'influencer') return draft.categories.includes('influencer');
      if (item.id === 'blogger') return draft.categories.includes('blogger');
      if (item.id === 'modelo') return draft.categories.includes('modelo');
      return true;
    });
  }, [draft.categories, form.steps]);

  const current = steps[Math.min(step, Math.max(steps.length - 1, 0))];
  const progress = Math.round(((Math.min(step, steps.length - 1) + 1) / steps.length) * 100);

  useEffect(() => {
    try {
      const raw = localStorage.getItem(storageKey);
      if (raw) {
        const saved = JSON.parse(raw) as { draft?: Partial<Draft>; step?: number };
        if (saved.draft) setDraft({ ...EMPTY, ...saved.draft });
        if (typeof saved.step === 'number') setStep(saved.step);
      }
    } catch {
      /* ignore a broken draft */
    }
    setReady(true);
  }, [storageKey]);

  useEffect(() => {
    if (!ready || sent) return;
    localStorage.setItem(storageKey, JSON.stringify({ draft, step }));
  }, [ready, sent, draft, step, storageKey]);

  useEffect(() => {
    if (step > steps.length - 1) setStep(Math.max(0, steps.length - 1));
  }, [step, steps.length]);

  function set<K extends keyof Draft>(key: K, value: Draft[K]) {
    setDraft((prev) => ({ ...prev, [key]: value }));
    setError('');
  }

  function validate(): string {
    const errors = form.errors;
    if (!current) return '';
    if (current.id === 'tipo' && draft.categories.length === 0) return errors.pick;
    if (current.id === 'datos') {
      if (draft.firstName.trim().length < 2 || !draft.lastName.trim() || !draft.artistic.trim()) return errors.required;
      if (!draft.birth || !ageOk(draft.birth)) return draft.birth ? errors.underage : errors.required;
      if (!draft.country || !draft.city.trim()) return errors.required;
      if (draft.phone.replace(/\D/g, '').length < 7) return errors.phone;
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(draft.email.trim())) return errors.email;
    }
    if (current.id === 'perfil') {
      if (draft.languages.length === 0 || draft.segments.length === 0) return errors.pick;
      if (!draft.audience.trim() || !draft.links.trim() || !draft.travel) return errors.required;
      const length = draft.about.trim().length;
      if (length < 300 || length > 500) return errors.about;
    }
    if (current.id === 'influencer' && (!draft.service || !draft.handle.trim())) return errors.required;
    if (current.id === 'blogger' && (!draft.site.trim() || !draft.topics.trim())) return errors.required;
    if (current.id === 'modelo' && (draft.modelTypes.length === 0 || !draft.experience)) return errors.pick;
    if (current.id === 'final' && !draft.evaluacion) return errors.consent;
    return '';
  }

  async function submit() {
    const problem = validate();
    if (problem) {
      setError(problem);
      return;
    }
    setSending(true);
    setError('');
    const categoryLabels = form.categories
      .filter((item) => draft.categories.includes(item.id))
      .map((item) => item.title);
    const project = [
      `Hiweb Network · ${categoryLabels.join(', ')}`,
      `Nombre artístico: ${draft.artistic}`,
      `Ciudad: ${draft.city}, ${draft.country}`,
      `Idiomas: ${draft.languages.join(', ')}`,
      `Segmentos: ${draft.segments.join(', ')}`,
      `Audiencia: ${draft.audience}`,
      `Sobre mí: ${draft.about}`,
      `Links:\n${draft.links}`,
      draft.brands ? `Marcas: ${draft.brands}` : '',
      `Viaja: ${draft.travel}`,
      draft.service ? `Contenido: ${draft.service}` : '',
      draft.handle ? `Red: ${draft.handle}` : '',
      draft.site ? `Sitio: ${draft.site}` : '',
      draft.topics ? `Temas: ${draft.topics}` : '',
      draft.modelTypes.length ? `Modelaje: ${draft.modelTypes.join(', ')} (${draft.experience})` : '',
      `Publicar perfil: ${draft.portafolio ? 'sí' : 'no'}`,
      `Propuestas: ${draft.comunicaciones ? 'sí' : 'no'}`,
    ]
      .filter(Boolean)
      .join('\n');

    try {
      const turnstileToken = await getTurnstileToken();
      const openai = await collectOpenAiSignals({
        email: draft.email,
        phone: draft.phone,
        firstName: draft.firstName,
        lastName: draft.lastName,
      });
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          turnstileToken,
          [HONEYPOT_FIELD]: '',
          locale,
          firstName: draft.firstName.trim(),
          lastName: draft.lastName.trim(),
          email: draft.email.trim(),
          phone: draft.phone.trim(),
          website: draft.site.trim() || draft.links.split('\n').map((line) => line.trim()).find(Boolean),
          company: draft.artistic.trim(),
          services: [],
          project: project.slice(0, 4000),
          country: draft.country,
          city: draft.city.trim(),
          landing: 'Hiweb Network',
          utm: readAttribution(),
          openai,
          creator: draft.portafolio
            ? {
                publish: true,
                name: draft.artistic.trim(),
                categories: draft.categories,
                segments: draft.segments,
                city: draft.city.trim(),
                country: draft.country,
                languages: draft.languages,
                bio: draft.about.trim(),
                audience: draft.audience.trim(),
                links: draft.links
                  .split('\n')
                  .map((line) => line.trim())
                  .filter((line) => /^https?:\/\//i.test(line)),
                site: draft.site.trim() || undefined,
                handle: draft.handle.trim() || undefined,
                modelTypes: draft.modelTypes,
              }
            : undefined,
        }),
      });
      if (!response.ok) throw new Error('send');
      localStorage.removeItem(storageKey);
      setSent(true);
    } catch {
      setError(form.errors.send);
    } finally {
      setSending(false);
    }
  }

  function next() {
    const problem = validate();
    if (problem) {
      setError(problem);
      return;
    }
    if (step >= steps.length - 1) {
      void submit();
      return;
    }
    setStep((value) => value + 1);
  }

  const stepLabel = locale === 'en'
    ? `Step ${Math.min(step, steps.length - 1) + 1} of ${steps.length}`
    : `Paso ${Math.min(step, steps.length - 1) + 1} de ${steps.length}`;

  return (
    <SectionBand id="unete" tone="ink" className="network-apply">
      <div className="network-apply__grid">
        <div className="network-apply__intro">
          <Badge variant="lime">{locale === 'en' ? 'Apply' : 'Registro'}</Badge>
          <h2 className="hw-section-title network-apply__title">{form.title}</h2>
          <p className="network-apply__lead">{form.description}</p>
        </div>

      {sent ? (
        <div className="network-apply__card">
          <h3 className="network-apply__step">{form.sentTitle}</h3>
          <p className="network-apply__note">{form.sentBody}</p>
          <div className="network-apply__footer">
            <Button href="#inicio" variant="secondary" glow={false}>
              {form.sentCta}
            </Button>
          </div>
        </div>
      ) : (
        <form
          className="network-apply__card"
          onSubmit={(event) => {
            event.preventDefault();
            next();
          }}
        >
          <div aria-hidden="true" style={HONEYPOT_STYLE}>
            <label>
              {locale === 'en' ? 'Leave this field empty' : 'Deja este campo vacío'}
              <input name={HONEYPOT_FIELD} tabIndex={-1} autoComplete="off" />
            </label>
          </div>

          <div className="network-apply__progress-row">
            <span>{stepLabel}</span>
            <span>{progress}%</span>
          </div>
          <div className="network-apply__track" aria-hidden="true">
            <span className="network-apply__fill" style={{ width: `${progress}%` }} />
          </div>
          <h3 className="network-apply__step">{current?.title}</h3>
          {current?.note ? <p className="network-apply__note">{current.note}</p> : null}
          {current?.id === 'datos' ? <p className="network-apply__note">{form.privateNote}</p> : null}

          <div className="network-apply__fields">
            {current?.id === 'tipo' ? (
              <ChoiceGrid
                options={form.categories}
                selected={draft.categories}
                onToggle={(value) => {
                  const nextCategories = toggle(draft.categories, value as Category);
                  if (nextCategories) set('categories', nextCategories);
                }}
              />
            ) : null}

            {current?.id === 'datos' ? (
              <>
                <div className="grid gap-4 sm:grid-cols-2">
                  <TextField label={form.fields.firstName.label} value={draft.firstName} onChange={(event) => set('firstName', event.target.value)} autoComplete="given-name" required />
                  <TextField label={form.fields.lastName.label} value={draft.lastName} onChange={(event) => set('lastName', event.target.value)} autoComplete="family-name" required />
                </div>
                <TextField label={form.fields.artistic.label} hint={form.fields.artistic.hint} value={draft.artistic} onChange={(event) => set('artistic', event.target.value)} required />
                <TextField label={form.fields.birth.label} hint={form.fields.birth.hint} type="date" value={draft.birth} onChange={(event) => set('birth', event.target.value)} required />
                <div className="grid gap-4 sm:grid-cols-2">
                  <SelectField label={form.fields.country.label} value={draft.country} options={[{ value: '', label: '—' }, ...form.options.countries]} onChange={(event) => set('country', event.target.value)} required />
                  <TextField label={form.fields.city.label} value={draft.city} onChange={(event) => set('city', event.target.value)} required />
                </div>
                <div className="grid gap-4 sm:grid-cols-2">
                  <TextField label={form.fields.phone.label} hint={form.fields.phone.hint} type="tel" value={draft.phone} onChange={(event) => set('phone', event.target.value)} autoComplete="tel" required />
                  <TextField label={form.fields.email.label} type="email" value={draft.email} onChange={(event) => set('email', event.target.value)} autoComplete="email" required />
                </div>
              </>
            ) : null}

            {current?.id === 'perfil' ? (
              <>
                <fieldset className="grid gap-3">
                  <legend className="font-display text-xs font-medium tracking-[0.14em] text-ink uppercase">{form.fields.languages.label}</legend>
                  {form.options.languages.map((option) => (
                    <Checkbox
                      key={option.value}
                      label={option.label}
                      checked={draft.languages.includes(option.value)}
                      onChange={() => {
                        const nextLanguages = toggle(draft.languages, option.value);
                        if (nextLanguages) set('languages', nextLanguages);
                      }}
                    />
                  ))}
                </fieldset>
                <fieldset className="grid gap-3">
                  <legend className="font-display text-xs font-medium tracking-[0.14em] text-ink uppercase">{form.fields.segments.label}</legend>
                  <p className="text-sm text-muted">{form.fields.segments.hint}</p>
                  {form.options.segments.map((option) => (
                    <Checkbox
                      key={option.value}
                      label={option.label}
                      checked={draft.segments.includes(option.value)}
                      onChange={() => {
                        const nextSegments = toggle(draft.segments, option.value, 3);
                        if (!nextSegments) {
                          setError(form.errors.maxSegments);
                          return;
                        }
                        set('segments', nextSegments);
                      }}
                    />
                  ))}
                </fieldset>
                <TextArea label={form.fields.audience.label} hint={form.fields.audience.hint} value={draft.audience} onChange={(event) => set('audience', event.target.value)} rows={3} />
                <TextArea label={form.fields.about.label} hint={`${form.fields.about.hint} ${draft.about.trim().length}/500`} value={draft.about} onChange={(event) => set('about', event.target.value.slice(0, 500))} rows={5} />
                <TextArea label={form.fields.links.label} hint={form.fields.links.hint} value={draft.links} onChange={(event) => set('links', event.target.value)} rows={4} />
                <TextField label={`${form.fields.brands.label} ${form.optional}`} hint={form.fields.brands.hint} value={draft.brands} onChange={(event) => set('brands', event.target.value)} />
                <SelectField label={form.fields.travel.label} value={draft.travel} options={[{ value: '', label: '—' }, ...form.options.travel]} onChange={(event) => set('travel', event.target.value)} />
              </>
            ) : null}

            {current?.id === 'influencer' ? (
              <>
                <SelectField label={form.fields.service.label} value={draft.service} options={[{ value: '', label: '—' }, ...form.options.service]} onChange={(event) => set('service', event.target.value)} />
                <TextField label={form.fields.handle.label} hint={form.fields.handle.hint} value={draft.handle} onChange={(event) => set('handle', event.target.value)} />
              </>
            ) : null}

            {current?.id === 'blogger' ? (
              <>
                <TextField label={form.fields.site.label} type="url" value={draft.site} onChange={(event) => set('site', event.target.value)} placeholder="https://" />
                <TextArea label={form.fields.topics.label} value={draft.topics} onChange={(event) => set('topics', event.target.value)} rows={3} />
              </>
            ) : null}

            {current?.id === 'modelo' ? (
              <>
                <ChoiceGrid
                  options={form.options.modelTypes.map((option) => ({ value: option.value, label: option.label }))}
                  selected={draft.modelTypes}
                  onToggle={(value) => {
                    const nextTypes = toggle(draft.modelTypes, value);
                    if (nextTypes) set('modelTypes', nextTypes);
                  }}
                />
                <SelectField label={form.fields.experience.label} value={draft.experience} options={[{ value: '', label: '—' }, ...form.options.experience]} onChange={(event) => set('experience', event.target.value)} />
              </>
            ) : null}

            {current?.id === 'final' ? (
              <div className="grid gap-4">
                {form.consent.map((item) => (
                  <div key={item.id} className="rounded-2xl border border-white/15 p-4">
                    <Checkbox
                      label={item.label}
                      checked={draft[item.id]}
                      onChange={(event) => set(item.id, event.target.checked)}
                    />
                    {item.hint ? <p className="mt-2 pl-7 text-sm text-muted">{item.hint}</p> : null}
                  </div>
                ))}
                <p className="text-sm text-muted">
                  {form.privacy}{' '}
                  <a href={form.privacyHref} className="underline">
                    {form.privacyLink}
                  </a>
                </p>
              </div>
            ) : null}
          </div>

          {error ? (
            <p className="network-apply__error" role="alert">
              {error}
            </p>
          ) : null}

          <div className="network-apply__footer">
            {step > 0 ? (
              <Button type="button" variant="secondary" glow={false} onClick={() => { setError(''); setStep((value) => value - 1); }}>
                {form.back}
              </Button>
            ) : null}
            <Button type="submit" variant="secondary" glow={false} disabled={sending}>
              {sending ? form.sending : step >= steps.length - 1 ? form.submit : form.next}
            </Button>
          </div>
          <p className="network-apply__saved">{form.saved}</p>
        </form>
      )}
      </div>
    </SectionBand>
  );
}
