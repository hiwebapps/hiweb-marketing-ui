import { creatorsIndexPath, type CreatorLocale } from '../../data/creators';
import type { CreatorProfile } from '../../lib/content/creators';
import { Badge, Button } from '../ui';
import { CreatorCard } from './CreatorCard';
import { SectionBand } from './primitives/SectionBand';
import './NetworkRoster.css';

type NetworkRosterProps = {
  locale: CreatorLocale;
  eyebrow: string;
  title: string;
  description: string;
  cta: string;
  view: string;
  photo: string;
  empty: string;
  creators: CreatorProfile[];
};

export function NetworkRoster({
  locale,
  eyebrow,
  title,
  description,
  cta,
  view,
  photo,
  empty,
  creators,
}: NetworkRosterProps) {
  const preview = creators.slice(0, 4);

  return (
    <SectionBand id="portafolio" tone="canvas" className="network-roster">
      <div className="network-roster__head">
        <div>
          <Badge variant="lime">{eyebrow}</Badge>
          <h2 className="hw-section-title mt-3 max-w-[18rem] md:max-w-[34rem]">{title}</h2>
          <p className="mt-4 max-w-xl text-sm leading-relaxed text-muted md:text-base">{description}</p>
        </div>
        <Button href={creatorsIndexPath(locale)} variant="primary">
          {cta}
        </Button>
      </div>

      {preview.length > 0 ? (
        <ul className="network-roster__grid">
          {preview.map((creator) => (
            <li key={creator.slug}>
              <CreatorCard creator={creator} locale={locale} view={view} photo={photo} />
            </li>
          ))}
        </ul>
      ) : (
        <p className="mt-8 max-w-2xl text-sm text-muted">{empty}</p>
      )}
    </SectionBand>
  );
}
