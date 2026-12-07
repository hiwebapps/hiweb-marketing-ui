import { useMemo, useRef, useState } from 'react';
import { LP_WHATSAPP } from '../../data/lp/catalog';
import { Badge } from '../ui/Badge';
import { Button } from '../ui/Button';
import { TextField } from '../ui/TextField';
import './GoogleAdsCostCalculator.css';

type Lang = 'es' | 'en';

export type GoogleAdsCostCalculatorProps = {
  lang?: Lang;
  eyebrow?: string | null;
  hint?: string | null;
  className?: string;
};

const COPY = {
  es: {
    loc: 'es-MX',
    cur: 'MXN',
    suffix: ' MXN',
    form: '/contacto',
    eyebrow: 'Calculadora de costo · 1 minuto',
    hint: 'Escribe tu presupuesto, tu costo por clic y el porcentaje de clics que deja un contacto. Los resultados se actualizan al instante.',
    budget: 'Presupuesto diario (MXN)',
    budgetHelp: 'Promedio por día',
    cpc: 'Costo por clic, CPC (MXN)',
    cpcHelp: 'Lo que pagas por cada clic',
    conv: 'Conversión (%)',
    convHelp: 'De cada 100 clics, cuántos dejan un contacto',
    goal: 'Leads que quieres al mes (opcional)',
    goalHelp: 'Para calcular cuánto invertir',
    spendCap: 'Inversión máxima al mes',
    clicksCap: 'Clics estimados',
    leadsCap: 'Leads estimados',
    cplCap: 'Costo por lead',
    formCta: 'Agenda tu auditoría',
    waCta: 'Habla con un especialista por WhatsApp',
    invalid:
      'Escribe un presupuesto, un CPC y una conversión mayores a cero (la conversión, hasta 100).',
    title: (m: string) => `Cada lead te costaría unos ${m}`,
    low: 'Con este presupuesto saldría menos de un lead al mes. Sube la inversión o revisa tu CPC y tu conversión.',
    note: 'Es una estimación simple, sin garantía de resultados. Compara este costo por lead con lo que te deja un cliente.',
    goalNote: (g: string, m: string, d: string) =>
      `Para lograr ${g} leads al mes con estos números necesitarías invertir unos ${m} al mes, es decir, unos ${d} al día.`,
    msg: (b: string, c: string, v: string, l: string, p: string) =>
      `Hola, usé la calculadora de costo de Google Ads de Hiweb. Presupuesto diario: ${b}, CPC: ${c}, conversión: ${v}%. Me salen ${l} leads al mes a ${p} cada uno. Me gustaría revisar mi caso.`,
    msg0: 'Hola, usé la calculadora de costo de Google Ads de Hiweb y me gustaría revisar mi caso.',
  },
  en: {
    loc: 'en-US',
    cur: 'USD',
    suffix: '',
    form: '/en/contact',
    eyebrow: 'Cost calculator · 1 minute',
    hint: 'Enter your budget, cost per click, and the share of clicks that become a lead. Results update instantly.',
    budget: 'Daily budget (USD)',
    budgetHelp: 'Average per day',
    cpc: 'Cost per click, CPC (USD)',
    cpcHelp: 'What you pay for each click',
    conv: 'Conversion (%)',
    convHelp: 'Out of every 100 clicks, how many leave a contact',
    goal: 'Leads you want per month (optional)',
    goalHelp: 'To estimate how much to invest',
    spendCap: 'Max monthly spend',
    clicksCap: 'Estimated clicks',
    leadsCap: 'Estimated leads',
    cplCap: 'Cost per lead',
    formCta: 'Book your audit',
    waCta: 'Talk to a specialist on WhatsApp',
    invalid: 'Enter a budget, a CPC, and a conversion rate above zero (conversion up to 100).',
    title: (m: string) => `Each lead would cost about ${m}`,
    low: 'At this budget you would get fewer than one lead a month. Raise the spend or review your CPC and conversion rate.',
    note: 'This is a simple estimate with no guarantee of results. Compare this cost per lead with what a customer is worth to you.',
    goalNote: (g: string, m: string, d: string) =>
      `To reach ${g} leads a month at these numbers you would need to spend about ${m} a month, or about ${d} a day.`,
    msg: (b: string, c: string, v: string, l: string, p: string) =>
      `Hi, I used the Hiweb Google Ads cost estimator. Daily budget: ${b}, CPC: ${c}, conversion rate: ${v}%. I get ${l} leads a month at ${p} each. I would like to review my case.`,
    msg0: 'Hi, I used the Hiweb Google Ads cost estimator and would like to review my case.',
  },
} as const;

function money(n: number, loc: string, cur: string, suffix: string) {
  const digits = n >= 100 ? 0 : 2;
  return (
    new Intl.NumberFormat(loc, {
      style: 'currency',
      currency: cur,
      minimumFractionDigits: digits,
      maximumFractionDigits: digits,
    }).format(n) + suffix
  );
}

function count(n: number, loc: string) {
  const digits = n < 10 ? 1 : 0;
  return new Intl.NumberFormat(loc, {
    minimumFractionDigits: digits,
    maximumFractionDigits: digits,
  })
    .format(n)
    .replace(/\.0$/, '');
}

function pushEvent(name: string, extra: Record<string, string>) {
  const w = window as Window & { dataLayer?: Record<string, unknown>[] };
  w.dataLayer = w.dataLayer || [];
  w.dataLayer.push({ event: name, ...extra });
}

export function GoogleAdsCostCalculator({
  lang = 'es',
  eyebrow,
  hint,
  className = '',
}: GoogleAdsCostCalculatorProps) {
  const copy = COPY[lang] ?? COPY.es;
  const [budget, setBudget] = useState('100');
  const [cpc, setCpc] = useState('10');
  const [conv, setConv] = useState('5');
  const [goal, setGoal] = useState('');
  const started = useRef(false);

  const result = useMemo(() => {
    const b = parseFloat(budget);
    const c = parseFloat(cpc);
    const v = parseFloat(conv);
    const g = parseFloat(goal);
    const fmt = (n: number) => money(n, copy.loc, copy.cur, copy.suffix);

    if (!(b > 0 && c > 0 && v > 0 && v <= 100)) {
      return {
        valid: false as const,
        title: '',
        note: copy.invalid,
        waHref: `${LP_WHATSAPP}?text=${encodeURIComponent(copy.msg0)}`,
        goalText: '',
      };
    }

    const spend = b * 30.4;
    const clicks = spend / c;
    const leads = (clicks * v) / 100;
    const cpl = spend / leads;
    const vtxt = String(Math.round(v * 100) / 100);
    const leadsTxt = count(leads, copy.loc);
    const cplTxt = fmt(cpl);

    return {
      valid: true as const,
      title: copy.title(cplTxt),
      spend: fmt(spend),
      clicks: count(clicks, copy.loc),
      leads: leadsTxt,
      cpl: cplTxt,
      note: leads < 1 ? copy.low : copy.note,
      goalText:
        g > 0
          ? copy.goalNote(count(g, copy.loc), fmt(g * cpl), fmt((g * cpl) / 30.4))
          : '',
      waHref: `${LP_WHATSAPP}?text=${encodeURIComponent(
        copy.msg(fmt(b), fmt(c), vtxt, leadsTxt, cplTxt),
      )}`,
    };
  }, [budget, cpc, conv, goal, copy]);

  const onInput = (setter: (value: string) => void) => (value: string) => {
    if (!started.current) {
      started.current = true;
      pushEvent('calc_start', { calc: 'google_ads_cost', lang });
    }
    setter(value);
  };

  const trackCta = (channel: 'form' | 'whatsapp') => {
    pushEvent('calc_cta', { calc: 'google_ads_cost', channel, lang });
  };

  return (
    <section
      className={['gads-calc', className].filter(Boolean).join(' ')}
      data-hiweb-calc=""
      data-lang={lang}
      aria-label={eyebrow?.trim() || copy.eyebrow}
    >
      <div className="gads-calc__intro">
        <Badge variant="lime">{eyebrow?.trim() || copy.eyebrow}</Badge>
        <p className="gads-calc__hint">{hint?.trim() || copy.hint}</p>
      </div>

      <div className="gads-calc__grid">
        <TextField
          label={copy.budget}
          hint={copy.budgetHelp}
          type="number"
          inputMode="decimal"
          min={0}
          step="any"
          value={budget}
          onChange={(event) => onInput(setBudget)(event.target.value)}
        />
        <TextField
          label={copy.cpc}
          hint={copy.cpcHelp}
          type="number"
          inputMode="decimal"
          min={0}
          step="any"
          value={cpc}
          onChange={(event) => onInput(setCpc)(event.target.value)}
        />
        <TextField
          label={copy.conv}
          hint={copy.convHelp}
          type="number"
          inputMode="decimal"
          min={0}
          step="any"
          value={conv}
          onChange={(event) => onInput(setConv)(event.target.value)}
        />
        <TextField
          label={copy.goal}
          hint={copy.goalHelp}
          type="number"
          inputMode="decimal"
          min={0}
          step="any"
          value={goal}
          onChange={(event) => onInput(setGoal)(event.target.value)}
        />
      </div>

      <div className="gads-calc__result" aria-live="polite">
        {result.valid ? (
          <>
            <h3 className="gads-calc__title">{result.title}</h3>
            <div className="gads-calc__stats">
              <div className="gads-calc__stat">
                <span className="gads-calc__num">{result.spend}</span>
                <span className="gads-calc__cap">{copy.spendCap}</span>
              </div>
              <div className="gads-calc__stat">
                <span className="gads-calc__num">{result.clicks}</span>
                <span className="gads-calc__cap">{copy.clicksCap}</span>
              </div>
              <div className="gads-calc__stat">
                <span className="gads-calc__num">{result.leads}</span>
                <span className="gads-calc__cap">{copy.leadsCap}</span>
              </div>
              <div className="gads-calc__stat gads-calc__stat--accent">
                <span className="gads-calc__num">{result.cpl}</span>
                <span className="gads-calc__cap">{copy.cplCap}</span>
              </div>
            </div>
            <p className="gads-calc__note">{result.note}</p>
            {result.goalText ? <p className="gads-calc__goal">{result.goalText}</p> : null}
          </>
        ) : (
          <p className="gads-calc__note">{result.note}</p>
        )}

        <div className="gads-calc__actions">
          <Button href={copy.form} variant="primary" size="sm" onClick={() => trackCta('form')}>
            {copy.formCta}
          </Button>
          <Button
            href={result.waHref}
            variant="secondary"
            size="sm"
            target="_blank"
            rel="noopener"
            onClick={() => trackCta('whatsapp')}
          >
            {copy.waCta}
          </Button>
        </div>
      </div>
    </section>
  );
}
