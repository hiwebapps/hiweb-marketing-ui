import { countryLabel, creatorLabel, creatorPath, type CreatorLocale } from '../../data/creators';
import type { CreatorProfile } from '../../lib/content/creators';
import './CreatorCard.css';

type CreatorCardProps = {
  creator: CreatorProfile;
  locale: CreatorLocale;
  view: string;
  photo: string;
  featured?: string;
  /** Segment and social chips. The network preview stays to the short card. */
  detailed?: boolean;
};

export function CreatorCard({ creator, locale, view, photo, featured, detailed = false }: CreatorCardProps) {
  const place = [creator.city, countryLabel(locale, creator.country)].filter(Boolean).join(', ');
  const categories = creator.categories.map((item) => creatorLabel(locale, 'categories', item)).join(' · ');
  const networks = [
    ...creator.socials.map((item) => creatorLabel(locale, 'networks', item.network)),
    ...(creator.site ? ['Web'] : []),
  ];

  return (
    <a className="creator-card" href={creatorPath(locale, creator.slug)}>
      <div className="creator-card__media">
        {creator.image ? (
          <img src={creator.image} alt={creator.imageAlt || creator.name} />
        ) : (
          <span className="creator-card__placeholder">[{photo}]</span>
        )}
        {creator.featured && featured ? <span className="creator-card__featured">{featured}</span> : null}
      </div>
      <div className="creator-card__body">
        {categories ? <p className="creator-card__category">{categories}</p> : null}
        <h3>{creator.name}</h3>
        {place ? <p className="creator-card__place">{place}</p> : null}
        {detailed && creator.segments.length > 0 ? (
          <ul className="creator-card__pills" aria-label={locale === 'en' ? 'Niches' : 'Segmentos'}>
            {creator.segments.map((item) => (
              <li key={item}>{creatorLabel(locale, 'segments', item)}</li>
            ))}
          </ul>
        ) : null}
        {detailed && networks.length > 0 ? (
          <ul className="creator-card__pills creator-card__pills--social" aria-label={locale === 'en' ? 'Social' : 'Redes'}>
            {networks.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        ) : null}
        <span className="creator-card__view">
          {view} <span aria-hidden="true">→</span>
        </span>
      </div>
    </a>
  );
}
