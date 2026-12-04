import { Badge, Button } from '../ui';
import { HeadingText } from './primitives/heading';
import './BlogHero.css';
import './CreatorsHero.css';

type CreatorsHeroProps = {
  eyebrow: string;
  title: string;
  description: string;
  cta: string;
  ctaHref: string;
  join: string;
  joinHref: string;
};

export function CreatorsHero({
  eyebrow,
  title,
  description,
  cta,
  ctaHref,
  join,
  joinHref,
}: CreatorsHeroProps) {
  return (
    <section className="blog-hero blog-hero--copy-only creators-hero" aria-label={eyebrow}>
      <div className="blog-hero__wash" aria-hidden="true">
        <span className="blog-hero__blob blog-hero__blob--tl" />
        <span className="blog-hero__blob blog-hero__blob--tr" />
        <span className="blog-hero__blob blog-hero__blob--bl" />
        <span className="blog-hero__blob blog-hero__blob--br" />
      </div>
      <div className="blog-hero__inner">
        <div className="creators-hero__copy">
          <Badge variant="cyan">{eyebrow}</Badge>
          <h1 data-split className="blog-hero__title">
            <HeadingText text={title} />
          </h1>
          <p data-reveal className="blog-hero__lead">
            {description}
          </p>
          <div className="creators-hero__actions">
            <Button href={ctaHref} variant="primary" size="md" className="no-underline">
              {cta}
            </Button>
            <Button href={joinHref} variant="secondary" size="md" className="no-underline">
              {join}
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}
