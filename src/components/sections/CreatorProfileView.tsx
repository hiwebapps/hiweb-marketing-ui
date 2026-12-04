import {
  countryLabel,
  creatorLabel,
  creatorsIndexPath,
  languageLabel,
  type CreatorLocale,
} from '../../data/creators';
import { getCreatorsCopy } from '../../data/creators';
import type { CreatorProfile } from '../../lib/content/creators';
import { Button } from '../ui';
import './CreatorProfileView.css';

type CreatorProfileViewProps = {
  locale: CreatorLocale;
  creator: CreatorProfile;
};

export function CreatorProfileView({ locale, creator }: CreatorProfileViewProps) {
  const copy = getCreatorsCopy(locale);
  const categories = creator.categories.map((item) => creatorLabel(locale, 'categories', item)).join(' · ');
  const place = [creator.city, countryLabel(locale, creator.country)].filter(Boolean).join(', ');

  return (
    <div className="creator-profile">
      <p className="creator-profile__back">
        <a href={creatorsIndexPath(locale)}>← {copy.back}</a>
      </p>
      <div className="creator-profile__grid">
        <div className="creator-profile__media">
          {creator.image ? (
            <img src={creator.image} alt={creator.imageAlt || creator.name} />
          ) : (
            <span>[{copy.photo}]</span>
          )}
        </div>
        <div className="creator-profile__info">
          {categories ? <p className="creator-profile__category">{categories}</p> : null}
          <h1 className="hw-section-title">{creator.name}</h1>
          {place ? <p className="creator-profile__place">{place}</p> : null}
          <dl className="creator-profile__facts">
            {creator.segments.length > 0 ? (
              <div>
                <dt>{copy.segments}</dt>
                <dd>
                  <ul className="creator-profile__pills">
                    {creator.segments.map((item) => (
                      <li key={item}>{creatorLabel(locale, 'segments', item)}</li>
                    ))}
                  </ul>
                </dd>
              </div>
            ) : null}
            {creator.languages.length > 0 ? (
              <div>
                <dt>{copy.languages}</dt>
                <dd>{creator.languages.map((item) => languageLabel(locale, item)).join(', ')}</dd>
              </div>
            ) : null}
            {creator.modelTypes.length > 0 ? (
              <div>
                <dt>{copy.modelTypes}</dt>
                <dd>{creator.modelTypes.join(', ')}</dd>
              </div>
            ) : null}
          </dl>
          {creator.bio ? (
            <section>
              <h2>{copy.about}</h2>
              <p>{creator.bio}</p>
            </section>
          ) : null}
          {creator.audience ? (
            <section>
              <h2>{copy.audience}</h2>
              <p>{creator.audience}</p>
            </section>
          ) : null}
          {creator.socials.length > 0 || creator.site ? (
            <section>
              <h2>{copy.socials}</h2>
              <ul className="creator-profile__pills">
                {creator.socials.map((item) => (
                  <li key={item.url}>
                    <a href={item.url} target="_blank" rel="nofollow noopener noreferrer">
                      {creatorLabel(locale, 'networks', item.network)} <span aria-hidden="true">↗</span>
                    </a>
                  </li>
                ))}
                {creator.site ? (
                  <li>
                    <a href={creator.site} target="_blank" rel="nofollow noopener noreferrer">
                      Web <span aria-hidden="true">↗</span>
                    </a>
                  </li>
                ) : null}
              </ul>
            </section>
          ) : null}
          <div className="creator-profile__cta">
            <Button type="button" variant="primary" data-creator-inquiry="">
              {copy.interestCta}
            </Button>
          </div>
        </div>
      </div>
      {creator.samples.length > 0 ? (
        <section className="creator-profile__samples">
          <h2 className="hw-section-title">{copy.samples}</h2>
          <p>{copy.samplesNote}</p>
          <ul>
            {creator.samples.map((sample) => {
              const card = (
                <>
                  <div className="creator-profile__sample-media">
                    <span>[{copy.photo}]</span>
                  </div>
                  <p className="creator-profile__sample-title">{sample.title}</p>
                </>
              );
              return (
                <li key={sample.title}>
                  {sample.url ? (
                    <a href={sample.url} target="_blank" rel="nofollow noopener noreferrer">
                      {card}
                    </a>
                  ) : (
                    card
                  )}
                </li>
              );
            })}
          </ul>
        </section>
      ) : null}
    </div>
  );
}
