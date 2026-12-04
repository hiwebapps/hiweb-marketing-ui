import { useMemo, useState } from 'react';
import {
  countryLabel,
  creatorLabel,
  languageLabel,
  type CreatorLocale,
} from '../../data/creators';
import { getCreatorsCopy } from '../../data/creators';
import type { CreatorProfile } from '../../lib/content/creators';
import { Button } from '../ui';
import { CreatorCard } from './CreatorCard';
import './CreatorDirectory.css';

type CreatorDirectoryProps = {
  locale: CreatorLocale;
  creators: CreatorProfile[];
};

function fold(value: string) {
  return value.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase();
}

export function CreatorDirectory({ locale, creators }: CreatorDirectoryProps) {
  const copy = getCreatorsCopy(locale);
  const [query, setQuery] = useState('');
  const [category, setCategory] = useState('');
  const [segment, setSegment] = useState('');
  const [place, setPlace] = useState('');
  const [language, setLanguage] = useState('');

  const segments = useMemo(() => {
    const values = new Set<string>();
    creators.forEach((creator) => creator.segments.forEach((item) => values.add(item)));
    return [...values].sort((a, b) => creatorLabel(locale, 'segments', a).localeCompare(creatorLabel(locale, 'segments', b)));
  }, [creators, locale]);

  const places = useMemo(() => {
    const values = new Map<string, string>();
    creators.forEach((creator) => {
      if (creator.country) values.set(`pais:${creator.country}`, countryLabel(locale, creator.country));
      if (creator.city) values.set(`ciudad:${creator.city}`, creator.city);
    });
    return [...values.entries()].sort((a, b) => a[1].localeCompare(b[1]));
  }, [creators, locale]);

  const languages = useMemo(() => {
    const values = new Set<string>();
    creators.forEach((creator) => creator.languages.forEach((item) => values.add(item)));
    return [...values].sort((a, b) => languageLabel(locale, a).localeCompare(languageLabel(locale, b)));
  }, [creators, locale]);

  const visible = creators.filter((creator) => {
    if (category && !creator.categories.includes(category)) return false;
    if (segment && !creator.segments.includes(segment)) return false;
    if (language && !creator.languages.includes(language)) return false;
    if (place.startsWith('pais:') && creator.country !== place.slice(5)) return false;
    if (place.startsWith('ciudad:') && creator.city !== place.slice(7)) return false;
    const needle = fold(query.trim());
    if (!needle) return true;
    const haystack = fold(
      [
        creator.name,
        creator.city,
        countryLabel(locale, creator.country),
        ...creator.segments.map((item) => creatorLabel(locale, 'segments', item)),
      ].join(' '),
    );
    return haystack.includes(needle);
  });

  function reset() {
    setQuery('');
    setCategory('');
    setSegment('');
    setPlace('');
    setLanguage('');
  }

  return (
    <div className="creator-directory">
      <form className="creator-directory__filters" role="search" onSubmit={(event) => event.preventDefault()}>
        <label className="creator-directory__search">
          <span className="sr-only">{copy.search}</span>
          <input
            type="search"
            value={query}
            placeholder={copy.search}
            onChange={(event) => setQuery(event.target.value)}
          />
        </label>
        <div className="creator-directory__chips" role="group" aria-label={copy.category}>
          {['', 'influencer', 'blogger', 'modelo'].map((value) => (
            <label key={value || 'all'} className={category === value ? 'is-on' : ''}>
              <input
                type="radio"
                name="categoria"
                checked={category === value}
                onChange={() => setCategory(value)}
              />
              <span>{value ? creatorLabel(locale, 'categories', value) : copy.all}</span>
            </label>
          ))}
        </div>
        <label>
          {copy.segment}
          <select value={segment} onChange={(event) => setSegment(event.target.value)}>
            <option value="">{copy.any}</option>
            {segments.map((value) => (
              <option key={value} value={value}>
                {creatorLabel(locale, 'segments', value)}
              </option>
            ))}
          </select>
        </label>
        <label>
          {copy.place}
          <select value={place} onChange={(event) => setPlace(event.target.value)}>
            <option value="">{copy.all}</option>
            {places.map(([value, label]) => (
              <option key={value} value={value}>
                {label}
              </option>
            ))}
          </select>
        </label>
        <label>
          {copy.language}
          <select value={language} onChange={(event) => setLanguage(event.target.value)}>
            <option value="">{copy.any}</option>
            {languages.map((value) => (
              <option key={value} value={value}>
                {languageLabel(locale, value)}
              </option>
            ))}
          </select>
        </label>
      </form>

      <div className="creator-directory__bar">
        <p aria-live="polite">{copy.count(visible.length)}</p>
        <button type="button" onClick={reset}>
          {copy.clear}
        </button>
      </div>

      {creators.length === 0 ? (
        <p className="creator-directory__empty">{copy.none}</p>
      ) : visible.length > 0 ? (
        <ul className="creator-directory__grid">
          {visible.map((creator) => (
            <li key={creator.slug}>
              <CreatorCard
                creator={creator}
                locale={locale}
                view={copy.view}
                photo={copy.photo}
                featured={copy.featured}
                detailed
              />
            </li>
          ))}
        </ul>
      ) : (
        <div className="creator-directory__empty">
          <p>{copy.empty}</p>
          <Button href={locale === 'en' ? '/en/contact' : '/contacto'} variant="secondary">
            {copy.emptyCta}
          </Button>
        </div>
      )}
    </div>
  );
}
