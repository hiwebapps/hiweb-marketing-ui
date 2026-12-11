import { useRef } from 'react';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { MOTION } from '../../lib/motion';
import { Badge, Button } from '../ui';
import { SectionBand } from './primitives/SectionBand';
import { HeadingText, headingProps } from './primitives/heading';
import './MetricsBand.css';

gsap.registerPlugin(useGSAP, ScrollTrigger);

export type MetricItem = {
  valor: number;
  label: string;
  prefix?: string;
  suffix?: string;
  decimals?: number;
  detail?: string;
  source?: string;
};

type MetricsBandProps = {
  metrics: MetricItem[];
  eyebrow?: string;
  title?: string;
  description?: string;
  primaryLabel?: string;
  primaryHref?: string;
  secondaryLabel?: string;
  secondaryHref?: string;
  headingWidth?: string;
  /** City landings: top metrics = region, bottom = Hiweb. */
  layout?: 'default' | 'split';
  regionLabel?: string;
  agencyLabel?: string;
};

const CITY_ACCENTS = ['orange', 'cyan'] as const;

function prefersReducedMotion() {
  return typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
}

function formatMetric(value: number, decimals: number, prefix: string, suffix: string) {
  return `${prefix}${value.toFixed(decimals)}${suffix}`;
}

function MetricValue({ metric }: { metric: MetricItem }) {
  const decimals = metric.decimals ?? 0;
  const prefix = metric.prefix ?? '';
  const suffix = metric.suffix ?? '';
  return (
    <p
      className="metrics-band__value"
      data-metric-value
      data-metric-target={metric.valor}
      data-metric-prefix={prefix}
      data-metric-suffix={suffix}
      data-metric-decimals={String(decimals)}
    >
      {formatMetric(metric.valor, decimals, prefix, suffix)}
    </p>
  );
}

/**
 * Canvas metrics band — design-system Badge/Button + GSAP counter-up on enter.
 * `layout="split"` groups the first two metrics as region stats and the rest as Hiweb.
 */
export function MetricsBand({
  metrics,
  eyebrow = 'Cifras',
  title = 'Antes y después',
  description = 'Métricas de negocio de cuentas consolidadas. Cada cifra tiene baseline.',
  primaryLabel = 'Agenda tu auditoría',
  primaryHref = '/contacto',
  secondaryLabel = 'Ver más casos',
  secondaryHref = '/portafolio',
  headingWidth,
  layout = 'default',
  regionLabel = 'Ciudad',
  agencyLabel = 'Hiweb',
}: MetricsBandProps) {
  const width = headingProps(headingWidth);
  const rootRef = useRef<HTMLDivElement>(null);
  const split = layout === 'split' && metrics.length > 0;
  const cityMetrics = split && metrics.length >= 4 ? metrics.slice(0, 2) : [];
  const agencyMetrics = split ? (metrics.length >= 4 ? metrics.slice(2) : metrics) : [];

  useGSAP(
    () => {
      const root = rootRef.current;
      if (!root) return;

      const values = gsap.utils.toArray<HTMLElement>('[data-metric-value]', root);
      if (!values.length) return;

      const reduced = prefersReducedMotion();

      values.forEach((el) => {
        const target = Number.parseFloat(el.dataset.metricTarget || '0');
        const prefix = el.dataset.metricPrefix ?? '';
        const suffix = el.dataset.metricSuffix ?? '';
        const decimals = Number.parseInt(el.dataset.metricDecimals || '0', 10);

        if (reduced) {
          el.textContent = formatMetric(target, decimals, prefix, suffix);
          return;
        }

        el.textContent = formatMetric(0, decimals, prefix, suffix);
        const state = { val: 0 };

        gsap.to(state, {
          val: target,
          duration: MOTION.durationSlow + 0.35,
          ease: MOTION.ease,
          overwrite: true,
          scrollTrigger: {
            trigger: el,
            start: 'top 88%',
            once: true,
          },
          onUpdate: () => {
            el.textContent = formatMetric(state.val, decimals, prefix, suffix);
          },
        });
      });

      const items = gsap.utils.toArray<HTMLElement>(
        split ? '.metrics-band__card' : '.metrics-band__item',
        root,
      );
      if (reduced) {
        gsap.set(items, { opacity: 1, y: 0 });
        return;
      }

      gsap.from(items, {
        opacity: 0,
        y: MOTION.revealY,
        duration: MOTION.duration,
        ease: MOTION.ease,
        stagger: MOTION.stagger,
        scrollTrigger: {
          trigger: root.querySelector(split ? '.metrics-band__groups' : '.metrics-band__grid'),
          start: 'top 85%',
          once: true,
        },
      });
    },
    { scope: rootRef, dependencies: [metrics, layout] },
  );

  return (
    <SectionBand id="cifras" tone={split ? 'ink' : 'canvas'} className={['metrics-band', split ? 'metrics-band--split' : ''].filter(Boolean).join(' ')}>
      <div ref={rootRef} className="metrics-band__inner">
        <div
          className={['metrics-band__intro', width.className].filter(Boolean).join(' ')}
          style={width.style}
          data-heading-width={width['data-heading-width']}
        >
          <Badge variant={split ? 'orange' : 'cyan'}>{eyebrow}</Badge>

          <h2 className="metrics-band__title">
            <HeadingText text={title} />
          </h2>

          {description ? <p className="metrics-band__lead">{description}</p> : null}

          {primaryLabel || secondaryLabel ? (
            <div className="metrics-band__actions">
              {primaryLabel ? (
                <Button href={primaryHref} variant="primary" size="md" className="no-underline">
                  {primaryLabel}
                </Button>
              ) : null}
              {secondaryLabel ? (
                <Button
                  href={secondaryHref}
                  variant={split ? 'secondary' : 'outline'}
                  size="md"
                  glow={false}
                  className="no-underline"
                >
                  {secondaryLabel}
                </Button>
              ) : null}
            </div>
          ) : null}
        </div>

        {split ? (
          <div className="metrics-band__groups">
            {cityMetrics.length ? (
              <section className="metrics-band__group" aria-label={regionLabel}>
                <p className="metrics-band__group-label">{regionLabel}</p>
                <ul className="metrics-band__cards">
                  {cityMetrics.map((metric, index) => (
                    <li
                      key={metric.label}
                      className="metrics-band__card metrics-band__card--city"
                      data-accent={CITY_ACCENTS[index % CITY_ACCENTS.length]}
                    >
                      <MetricValue metric={metric} />
                      <p className="metrics-band__card-copy">{metric.label}</p>
                      {metric.detail ? <p className="metrics-band__detail">{metric.detail}</p> : null}
                      {metric.source ? <p className="metrics-band__source">{metric.source}</p> : null}
                    </li>
                  ))}
                </ul>
              </section>
            ) : null}

            {agencyMetrics.length ? (
              <section className="metrics-band__group" aria-label={agencyLabel}>
                <p className="metrics-band__group-label">{agencyLabel}</p>
                <ul className="metrics-band__cards">
                  {agencyMetrics.map((metric) => (
                    <li key={metric.label} className="metrics-band__card metrics-band__card--agency">
                      <MetricValue metric={metric} />
                      <p className="metrics-band__card-copy">{metric.label}</p>
                      {metric.detail ? <p className="metrics-band__detail">{metric.detail}</p> : null}
                    </li>
                  ))}
                </ul>
              </section>
            ) : null}
          </div>
        ) : (
          <ul className="metrics-band__grid">
            {metrics.map((metric) => (
              <li key={metric.label} className="metrics-band__item">
                <p className="metrics-band__label">{metric.label}</p>
                <MetricValue metric={metric} />
                {metric.detail ? <p className="metrics-band__detail">{metric.detail}</p> : null}
              </li>
            ))}
          </ul>
        )}
      </div>
    </SectionBand>
  );
}
