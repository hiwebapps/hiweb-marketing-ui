import { Badge, Button } from '../ui';
import { HeadingText, headingProps } from './primitives/heading';
import './FinalCta.css';

type FinalCtaProps = {
  badge?: string;
  title?: string;
  description?: string;
  primaryLabel?: string;
  primaryHref?: string;
  /** Opens the landing calendar instead of following primaryHref. */
  primaryOpensCalendar?: boolean;
  /** Renders a button that opens the creator inquiry dialog. */
  primaryOpensInquiry?: boolean;
  secondaryLabel?: string;
  secondaryHref?: string;
  /** Defaults to contacto so existing pages keep their anchor. */
  anchorId?: string;
  headingWidth?: string;
  /** Language of the fallback copy when a field comes empty. */
  locale?: 'es' | 'en';
  /** Shared marquee photos. Empty keeps the current set. */
  images?: string[];
  /** Dark centered close, without the photo marquee. */
  plain?: boolean;
};

const DEFAULTS = {
  es: {
    badge: 'Siguiente paso',
    title: 'Listos cuando tú lo estés.',
    description: 'Cuéntanos industria, objetivo e ICP. Te devolvemos un diagnóstico claro y el siguiente paso.',
    primaryLabel: 'Agenda tu auditoría',
    primaryHref: '/contacto',
  },
  en: {
    badge: 'Next step',
    title: 'Ready when you are.',
    description: 'Tell us your industry, goal and ideal customer. We send back a clear diagnostic with the next step.',
    primaryLabel: 'Book your audit',
    primaryHref: '/en/calendar',
  },
};

type MarqueeCard = {
  src: string;
  size: 's' | 'm' | 'l' | 'xl';
};

const ROWS: MarqueeCard[][] = [
  [
    { src: '/images/services/branding.jpg', size: 'l' },
    { src: '/images/services/desarrollo-web.jpg', size: 'xl' },
    { src: '/images/services/seo.jpg', size: 'm' },
    { src: '/images/services/google-ads.jpg', size: 'l' },
    { src: '/images/services/meta-ads.jpg', size: 's' },
    { src: '/images/services/crm-automatizacion.jpg', size: 'xl' },
  ],
  [
    { src: '/images/services/community-manager.jpg', size: 'xl' },
    { src: '/images/services/google-ads.jpg', size: 'm' },
    { src: '/images/services/redes-sociales.jpg', size: 'l' },
    { src: '/images/services/seo.jpg', size: 's' },
    { src: '/images/services/ia-marketing.jpg', size: 'xl' },
    { src: '/images/services/branding.jpg', size: 'm' },
  ],
  [
    { src: '/images/services/desarrollo-web.jpg', size: 'l' },
    { src: '/images/services/meta-ads.jpg', size: 'm' },
    { src: '/images/services/crm-automatizacion.jpg', size: 'xl' },
    { src: '/images/services/seo.jpg', size: 's' },
    { src: '/images/services/community-manager.jpg', size: 'l' },
    { src: '/images/services/google-ads.jpg', size: 'm' },
  ],
  [
    { src: '/images/services/redes-sociales.jpg', size: 'm' },
    { src: '/images/services/branding.jpg', size: 'xl' },
    { src: '/images/services/community-manager.jpg', size: 's' },
    { src: '/images/services/seo.jpg', size: 'l' },
    { src: '/images/services/ia-marketing.jpg', size: 'xl' },
    { src: '/images/services/meta-ads.jpg', size: 'm' },
  ],
];

const CARD_SIZES: MarqueeCard['size'][] = ['m', 'l', 's', 'xl'];

function marqueeRows(images?: string[]): MarqueeCard[][] {
  const urls = (images ?? []).map((src) => src.trim()).filter(Boolean);
  if (urls.length === 0) return ROWS;
  const rows = ROWS.map((row) => row.map((card) => ({ ...card })));
  const slots = rows.flat();
  slots.forEach((slot, index) => {
    slot.src = urls[index % urls.length];
  });
  urls.slice(slots.length).forEach((src, index) => {
    const at = slots.length + index;
    rows[at % rows.length].push({ src, size: CARD_SIZES[at % CARD_SIZES.length] });
  });
  return rows;
}

function MarqueeRow({ cards, reverse }: { cards: MarqueeCard[]; reverse: boolean }) {
  const loop = [...cards, ...cards];

  return (
    <div className={`final-cta__row${reverse ? ' final-cta__row--reverse' : ''}`}>
      <div className="final-cta__track">
        {loop.map((card, index) => (
          <article
            key={`${card.src}-${index}`}
            className={`final-cta__card final-cta__card--${card.size}`}
          >
            <img src={card.src} alt="" draggable={false} decoding="async" loading="lazy" />
          </article>
        ))}
      </div>
    </div>
  );
}

/**
 * Final CTA — panel ink con marquee infinito y una sola decisión.
 */
export function FinalCta({
  locale = 'es',
  badge = DEFAULTS[locale].badge,
  title = DEFAULTS[locale].title,
  description = DEFAULTS[locale].description,
  primaryLabel = DEFAULTS[locale].primaryLabel,
  primaryHref = DEFAULTS[locale].primaryHref,
  primaryOpensCalendar = false,
  primaryOpensInquiry = false,
  secondaryLabel,
  secondaryHref,
  anchorId = 'contacto',
  headingWidth,
  images,
  plain = false,
}: FinalCtaProps) {
  const width = headingProps(headingWidth);
  const rows = marqueeRows(images);
  return (
    <section id={anchorId} className={plain ? 'final-cta final-cta--plain' : 'final-cta'} data-scroll-section={anchorId}>
      <div className="final-cta__panel">
        {plain ? null : (
          <div className="final-cta__marquee" aria-hidden="true">
            {rows.map((cards, index) => (
              <MarqueeRow key={index} cards={cards} reverse={index % 2 === 0} />
            ))}
          </div>
        )}

        {plain ? null : <div className="final-cta__veil" />}

        <div
          className={['final-cta__content', width.className].filter(Boolean).join(' ')}
          style={width.style}
          data-heading-width={width['data-heading-width']}
        >
          {plain || !badge ? null : (
            <Badge variant="lime" tone="on-ink">
              {badge}
            </Badge>
          )}
          <h2 data-split className="final-cta__title">
            <HeadingText text={title} />
          </h2>
          <p className="final-cta__lead">{description}</p>
          <div className="final-cta__actions">
            {primaryOpensCalendar ? (
              <Button type="button" variant="primary" size="md" className="no-underline" data-cal="">
                {primaryLabel}
              </Button>
            ) : primaryOpensInquiry ? (
              <Button type="button" variant="primary" size="md" className="no-underline" data-creator-inquiry="">
                {primaryLabel}
              </Button>
            ) : (
              <Button href={primaryHref} variant="primary" size="md" className="no-underline">
                {primaryLabel}
              </Button>
            )}
            {secondaryLabel && secondaryHref ? (
              <Button href={secondaryHref} variant="secondary" size="md" className="no-underline" target="_blank" rel="noopener">
                {secondaryLabel}
              </Button>
            ) : null}
          </div>
        </div>
      </div>
    </section>
  );
}
