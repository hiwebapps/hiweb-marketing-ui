import { useState, type FormEvent } from 'react';
import type { CreatorLocale } from '../../data/creators';
import { getCreatorsCopy } from '../../data/creators';
import { readAttribution } from '../../lib/attribution';
import { collectOpenAiSignals } from '../../lib/growth/openai-ads-client';
import { HONEYPOT_FIELD, getTurnstileToken } from '../../lib/growth/turnstile-client';
import { Button, Checkbox, TextArea, TextField } from '../ui';

type CreatorInquiryProps = {
  locale: CreatorLocale;
  creatorName?: string;
  onClose?: () => void;
};

export function CreatorInquiry({ locale, creatorName, onClose }: CreatorInquiryProps) {
  const copy = getCreatorsCopy(locale);
  const [name, setName] = useState('');
  const [company, setCompany] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [needs, setNeeds] = useState<string[]>([]);
  const [message, setMessage] = useState('');
  const [consent, setConsent] = useState(false);
  const [error, setError] = useState('');
  const [sending, setSending] = useState(false);
  const [sent, setSent] = useState(false);

  async function submit(event: FormEvent) {
    event.preventDefault();
    if (name.trim().length < 2 || !company.trim() || !message.trim()) {
      setError(copy.errors.required);
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      setError(copy.errors.email);
      return;
    }
    if (!consent) {
      setError(copy.errors.consent);
      return;
    }
    setSending(true);
    setError('');
    const selectedNeeds = copy.fields.needOptions
      .filter((item) => needs.includes(item.id))
      .map((item) => item.label);
    const project = [
      creatorName ? `Creador: ${creatorName}` : 'Quiero trabajar con un creador de Hiweb Network',
      selectedNeeds.length > 0 ? `${copy.fields.needs} ${selectedNeeds.join(', ')}` : '',
      message.trim(),
    ]
      .filter(Boolean)
      .join('\n\n');
    try {
      const turnstileToken = await getTurnstileToken();
      const [firstName, ...rest] = name.trim().split(/\s+/);
      const openai = await collectOpenAiSignals({
        email,
        phone,
        firstName,
        lastName: rest.join(' '),
      });
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          turnstileToken,
          [HONEYPOT_FIELD]: '',
          locale,
          firstName,
          lastName: rest.join(' '),
          email: email.trim(),
          phone: phone.trim(),
          company: company.trim(),
          project: project.slice(0, 4000),
          landing: 'Hiweb Network — marca',
          utm: readAttribution(),
          openai,
        }),
      });
      if (!response.ok) throw new Error('send');
      setSent(true);
    } catch {
      setError(copy.errors.send);
    } finally {
      setSending(false);
    }
  }

  if (sent) {
    return (
      <div>
        <div className="creator-inquiry__head">
          <h2 className="hw-section-title" id="creator-inquiry-title">{copy.sentTitle}</h2>
          {onClose ? (
            <button type="button" className="creator-inquiry__close" aria-label={copy.fields.close} onClick={onClose}>
              ×
            </button>
          ) : null}
        </div>
        <p className="mt-3 max-w-xl text-sm md:text-base">{copy.sentBody}</p>
      </div>
    );
  }

  return (
    <form className="creator-inquiry__form" onSubmit={submit} noValidate>
      <div className="creator-inquiry__head">
        <h2 className="hw-section-title" id="creator-inquiry-title">
          {creatorName ? copy.inquiryNamed(creatorName) : copy.inquiryTitle}
        </h2>
        {onClose ? (
          <button type="button" className="creator-inquiry__close" aria-label={copy.fields.close} onClick={onClose}>
            ×
          </button>
        ) : null}
      </div>
      <p className="creator-inquiry__lead">{copy.inquiryText}</p>
      <div className="grid gap-4 sm:grid-cols-2">
        <TextField label={copy.fields.name} value={name} onChange={(event) => setName(event.target.value)} autoComplete="name" required />
        <TextField label={copy.fields.company} value={company} onChange={(event) => setCompany(event.target.value)} autoComplete="organization" required />
        <TextField label={copy.fields.email} type="email" value={email} onChange={(event) => setEmail(event.target.value)} autoComplete="email" required />
        <TextField label={`${copy.fields.phone} (${copy.fields.optional})`} value={phone} onChange={(event) => setPhone(event.target.value)} autoComplete="tel" />
      </div>
      <fieldset className="creator-inquiry__needs">
        <legend>
          {copy.fields.needs} <span>({copy.fields.optional})</span>
        </legend>
        <div>
          {copy.fields.needOptions.map((item) => {
            const on = needs.includes(item.id);
            return (
              <button
                key={item.id}
                type="button"
                className={on ? 'is-on' : undefined}
                aria-pressed={on}
                onClick={() =>
                  setNeeds((current) =>
                    current.includes(item.id) ? current.filter((id) => id !== item.id) : [...current, item.id],
                  )
                }
              >
                {item.label}
              </button>
            );
          })}
        </div>
      </fieldset>
      <TextArea
        label={copy.fields.message}
        hint={copy.fields.hint}
        value={message}
        onChange={(event) => setMessage(event.target.value)}
        rows={4}
        required
      />
      <Checkbox checked={consent} onChange={(event) => setConsent(event.target.checked)} label={copy.fields.consent} />
      <a className="-mt-2 text-sm underline" href={copy.privacyHref}>
        {copy.fields.privacy}
      </a>
      {error ? <p className="text-sm text-[#b42318]">{error}</p> : null}
      <div>
        <Button type="submit" variant="primary" disabled={sending}>
          {sending ? copy.fields.sending : copy.fields.send}
        </Button>
      </div>
    </form>
  );
}
