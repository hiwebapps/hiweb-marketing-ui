import { SectionBand } from './primitives/SectionBand';
import { SectionHeader } from './primitives/SectionHeader';
import type { NetworkAudiences as NetworkAudiencesCopy } from '../../lib/content/network-audiences';
import './NetworkAudiences.css';

type NetworkAudiencesProps = {
  id?: string;
  copy: NetworkAudiencesCopy;
};

export function NetworkAudiences({ id = 'para-quien', copy }: NetworkAudiencesProps) {
  return (
    <SectionBand id={id} tone="canvas" className="network-audiences">
      <SectionHeader
        eyebrow={copy.eyebrow}
        title={copy.title}
        description={copy.description}
        badgeVariant="cyan"
        align="left"
      />

      <ul className="network-audiences__grid">
        {copy.cards.map((card) => (
          <li key={card.title}>
            <article className="network-audiences__card">
              <div className="network-audiences__media">
                {card.image ? (
                  <img src={card.image} alt={card.imageAlt || card.title} />
                ) : (
                  <span className="network-audiences__placeholder">[{copy.photoPlaceholder}]</span>
                )}
              </div>
              <div className="network-audiences__body">
                <h3>{card.title}</h3>
                {card.description ? <p>{card.description}</p> : null}
                {card.projects ? (
                  <p className="network-audiences__projects">
                    <strong>{copy.projectsLabel}:</strong> {card.projects}
                  </p>
                ) : null}
              </div>
            </article>
          </li>
        ))}
      </ul>
    </SectionBand>
  );
}
