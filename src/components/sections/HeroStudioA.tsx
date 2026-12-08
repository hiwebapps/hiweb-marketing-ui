import { useRef, useState } from 'react';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
import { MOTION } from '../../lib/motion';
import { Button } from '../ui/Button';
import { HeadingText, headingProps } from './primitives/heading';
import './HeroStudioA.css';

gsap.registerPlugin(useGSAP);

export type HeroStudioSlide = {
  image: string;
  title: string;
  href: string;
};

const AUTO_MS = 3500;
const DRAG_ARM = 14;
const SWIPE_THRESHOLD = 46;

type HeroStudioAProps = {
  title?: string;
  description?: string;
  primaryLabel?: string;
  primaryHref?: string;
  secondaryLabel?: string;
  secondaryHref?: string;
  slides?: HeroStudioSlide[];
  cardCta?: string;
  pauseLabel?: string;
  playLabel?: string;
  headingWidth?: string;
};

function wrap(index: number, length: number) {
  return ((index % length) + length) % length;
}

function shortest(delta: number, length: number) {
  let value = delta;
  if (value > length / 2) value -= length;
  if (value < -length / 2) value += length;
  return value;
}

function metrics() {
  const width = typeof window === 'undefined' ? 1200 : window.innerWidth;
  if (width < 700) {
    return { spacing: 168, scaleStep: 0.2, rotate: 9, visible: 1.65 };
  }
  if (width < 1024) {
    return { spacing: 228, scaleStep: 0.17, rotate: 10, visible: 2.15 };
  }
  return { spacing: 286, scaleStep: 0.15, rotate: 11, visible: 2.35 };
}

function prefersReducedMotion() {
  return typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
}

/**
 * Hero Studio A — coverflow 3D infinito: autoplay ~3.5s, click al portafolio.
 */
export function HeroStudioA({
  title = 'Experiencias digitales que sí mueven pipeline.',
  description = 'Estrategia, diseño y media como un solo sistema. Menos improvisación; más señal, oferta clara y web que cierra.',
  primaryLabel = 'Agenda tu auditoría gratuita',
  primaryHref = '/contacto',
  secondaryLabel = 'Ver Casos de Éxito',
  secondaryHref = '/portafolio',
  slides = [],
  cardCta = 'Ver proyecto',
  pauseLabel = 'Pausar carrusel',
  playLabel = 'Reanudar carrusel',
  headingWidth,
}: HeroStudioAProps) {
  const width = headingProps(headingWidth);
  const rootRef = useRef<HTMLElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const liveRef = useRef<HTMLParagraphElement>(null);
  const indexRef = useRef(0);
  const pausedRef = useRef(false);
  const userPausedRef = useRef(false);
  const hoverPausedRef = useRef(false);
  const [userPaused, setUserPaused] = useState(false);

  useGSAP(
    (context, contextSafe) => {
      const stage = stageRef.current;
      const cards = gsap.utils.toArray<HTMLElement>('.hero-studio-a__card');
      if (!stage || cards.length === 0) return;

      const announce = () => {
        const live = liveRef.current;
        if (!live) return;
        live.textContent = slides[indexRef.current]?.title ?? '';
      };

      const layout = (animate: boolean) => {
        const { spacing, scaleStep, rotate, visible } = metrics();
        const reduced = prefersReducedMotion();
        const duration = !animate || reduced ? 0 : 0.85;

        cards.forEach((card, i) => {
          const x = shortest(i - indexRef.current, cards.length);
          const abs = Math.abs(x);
          const current = Math.round(x) === 0;

          const vars = {
            x: x * spacing,
            y: abs * 8,
            z: 90 - abs * 38,
            scale: gsap.utils.clamp(0.64, 1, 1 - abs * scaleStep),
            rotateY: x * -rotate,
            autoAlpha: abs > visible ? 0 : 1,
            zIndex: Math.round(40 - abs * 8),
            duration,
            ease: 'power2.inOut',
            overwrite: 'auto',
            force3D: true,
          };

          if (duration === 0) gsap.set(card, vars);
          else gsap.to(card, vars);

          card.classList.toggle('is-current', current);
        });

        announce();
      };

      gsap.set(cards, { xPercent: -50, yPercent: -50, transformPerspective: 1400 });
      gsap.set('.hero-studio-a__card img', { clearProps: 'filter' });
      gsap.set('.hero-studio-a__card-label, .hero-studio-a__card-cta-wrap', {
        clearProps: 'opacity,visibility,transform',
      });
      layout(false);

      const root = rootRef.current;
      const copyBits = gsap.utils.toArray<HTMLElement>(
        '.hero-studio-a__title, .hero-studio-a__lead',
      );
      const actions = root?.querySelector('.hero-studio-a__actions');
      const carousel = root?.querySelector('.hero-studio-a__carousel');

      root?.classList.add('is-ready');

      const step = contextSafe((dir: number) => {
        indexRef.current = wrap(indexRef.current + dir, cards.length);
        layout(true);
      });

      const applyPause = () => {
        pausedRef.current = userPausedRef.current || hoverPausedRef.current;
      };

      if (prefersReducedMotion()) {
        userPausedRef.current = true;
        applyPause();
        setUserPaused(true);
      }

      let timer: number | undefined;
      const initialTimer = window.setTimeout(() => {
        timer = window.setInterval(() => {
          if (pausedRef.current) return;
          step(1);
        }, AUTO_MS);
      }, AUTO_MS);

      const pause = () => {
        hoverPausedRef.current = true;
        applyPause();
      };
      const resume = () => {
        hoverPausedRef.current = false;
        applyPause();
      };

      const onKey = contextSafe((event: KeyboardEvent) => {
        if (event.key === 'ArrowRight') {
          event.preventDefault();
          step(1);
        }
        if (event.key === 'ArrowLeft') {
          event.preventDefault();
          step(-1);
        }
      });

      const onResize = contextSafe(() => layout(false));
      const canHover = window.matchMedia('(hover: hover) and (pointer: fine)').matches;

      const drag = {
        pointerId: -1,
        startX: 0,
        delta: 0,
        dragging: false,
      };
      let suppressClick = false;
      let resumeTimer = 0;

      const hold = () => {
        hoverPausedRef.current = true;
        applyPause();
        window.clearTimeout(resumeTimer);
      };
      const release = () => {
        window.clearTimeout(resumeTimer);
        resumeTimer = window.setTimeout(() => {
          hoverPausedRef.current = false;
          applyPause();
        }, AUTO_MS);
      };

      const onPointerDown = (event: PointerEvent) => {
        if (event.button !== 0) return;
        hold();
        drag.pointerId = event.pointerId;
        drag.startX = event.clientX;
        drag.delta = 0;
        drag.dragging = false;
      };

      const onPointerMove = (event: PointerEvent) => {
        if (event.pointerId !== drag.pointerId) return;
        drag.delta = event.clientX - drag.startX;
        if (!drag.dragging && Math.abs(drag.delta) < DRAG_ARM) return;
        if (!drag.dragging) {
          drag.dragging = true;
          stage.classList.add('is-dragging');
          try {
            stage.setPointerCapture(event.pointerId);
          } catch {
            /* Safari can throw if the node is gone */
          }
        }
      };

      const onPointerUp = contextSafe((event: PointerEvent) => {
        if (event.pointerId !== drag.pointerId) return;
        if (stage.hasPointerCapture(event.pointerId)) {
          stage.releasePointerCapture(event.pointerId);
        }
        stage.classList.remove('is-dragging');
        const { delta, dragging } = drag;
        drag.pointerId = -1;
        drag.dragging = false;

        if (dragging) {
          suppressClick = true;
          if (delta <= -SWIPE_THRESHOLD) step(1);
          else if (delta >= SWIPE_THRESHOLD) step(-1);
          window.setTimeout(() => {
            suppressClick = false;
          }, 400);
        }
        release();
      });

      const onClickCapture = (event: Event) => {
        if (!suppressClick) return;
        event.preventDefault();
        event.stopPropagation();
        suppressClick = false;
      };

      const onCardClick = contextSafe((event: Event) => {
        if (suppressClick) return;
        const card = event.currentTarget as HTMLElement;
        const i = cards.indexOf(card);
        if (i < 0) return;
        if (Math.round(shortest(i - indexRef.current, cards.length)) === 0) return;
        event.preventDefault();
        event.stopPropagation();
        indexRef.current = i;
        layout(true);
        hold();
        release();
      });

      if (canHover) {
        stage.addEventListener('pointerenter', pause);
        stage.addEventListener('pointerleave', resume);
      }
      stage.addEventListener('pointerdown', onPointerDown);
      stage.addEventListener('pointermove', onPointerMove);
      stage.addEventListener('pointerup', onPointerUp);
      stage.addEventListener('pointercancel', onPointerUp);
      stage.addEventListener('click', onClickCapture, true);
      cards.forEach((card) => card.addEventListener('click', onCardClick));
      stage.addEventListener('keydown', onKey);
      window.addEventListener('resize', onResize);

      return () => {
        window.clearTimeout(initialTimer);
        if (timer) window.clearInterval(timer);
        window.clearTimeout(resumeTimer);
        if (canHover) {
          stage.removeEventListener('pointerenter', pause);
          stage.removeEventListener('pointerleave', resume);
        }
        stage.removeEventListener('pointerdown', onPointerDown);
        stage.removeEventListener('pointermove', onPointerMove);
        stage.removeEventListener('pointerup', onPointerUp);
        stage.removeEventListener('pointercancel', onPointerUp);
        stage.removeEventListener('click', onClickCapture, true);
        cards.forEach((card) => card.removeEventListener('click', onCardClick));
        stage.removeEventListener('keydown', onKey);
        window.removeEventListener('resize', onResize);
      };
    },
    { scope: rootRef, dependencies: [slides] },
  );

  return (
    <section
      ref={rootRef}
      id="inicio"
      data-scroll-section="inicio"
      className="hero-studio-a"
      aria-label="Hero Studio A"
    >
      <div className="hero-studio-a__wash" aria-hidden="true">
        <span className="hero-studio-a__blob hero-studio-a__blob--tl" />
        <span className="hero-studio-a__blob hero-studio-a__blob--tr" />
        <span className="hero-studio-a__blob hero-studio-a__blob--bl" />
        <span className="hero-studio-a__blob hero-studio-a__blob--br" />
        <span className="hero-studio-a__blob hero-studio-a__blob--bc" />
      </div>

      <div className="hero-studio-a__inner">
        <div
          className={['hero-studio-a__copy', width.className].filter(Boolean).join(' ')}
          style={width.style}
          data-heading-width={width['data-heading-width']}
        >
          <h1 className="hero-studio-a__title">
            <HeadingText text={title} />
          </h1>
          <p className="hero-studio-a__lead">{description}</p>
          <div className="hero-studio-a__actions">
            <Button href={primaryHref} variant="primary" size="md" className="no-underline">
              {primaryLabel}
            </Button>
            <Button href={secondaryHref} variant="secondary" size="md" className="no-underline">
              {secondaryLabel}
            </Button>
          </div>
        </div>
      </div>

      <div className="hero-studio-a__carousel">
        <div
          ref={stageRef}
          className="hero-studio-a__stage"
          role="region"
          aria-roledescription="carrusel"
          aria-label="Proyectos recientes"
          tabIndex={0}
        >
          <p ref={liveRef} className="sr-only" aria-live="polite" />
          <div className="hero-studio-a__track">
            {slides.map((slide, index) => {
              const isSanity = Boolean(slide.image && slide.image.includes('cdn.sanity.io'));
              const baseUrl = isSanity ? slide.image.split('?')[0] : slide.image;
              const src = isSanity ? `${baseUrl}?w=440&q=75&auto=format` : slide.image;
              const srcSet = isSanity
                ? `${baseUrl}?w=320&q=75&auto=format 320w, ${baseUrl}?w=440&q=75&auto=format 440w, ${baseUrl}?w=580&q=75&auto=format 580w`
                : undefined;
              const sizes = isSanity
                ? '(max-width: 640px) 280px, (max-width: 1024px) 340px, 400px'
                : undefined;

              return (
                <div key={`${slide.href}-${slide.title}-${index}`} className={`hero-studio-a__card${index === 0 ? ' is-current' : ''}`}>
                  <a href={slide.href} className="hero-studio-a__card-media" aria-label={slide.title}>
                    <img
                      src={src}
                      srcSet={srcSet}
                      sizes={sizes}
                      alt={slide.title || ''}
                      width={400}
                      height={250}
                      fetchPriority={index === 0 ? 'high' : 'low'}
                      loading={index === 0 ? 'eager' : 'lazy'}
                      decoding="async"
                      draggable={false}
                    />
                  </a>
                  <span className="hero-studio-a__card-label">{slide.title}</span>
                  <div className="hero-studio-a__card-cta-wrap">
                    <a href={slide.href} className="hero-studio-a__card-cta">
                      {cardCta}
                      <svg viewBox="0 0 16 16" fill="none" aria-hidden="true">
                        <path
                          d="M3 8h10M9 4l4 4-4 4"
                          stroke="currentColor"
                          strokeWidth="1.5"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        />
                      </svg>
                    </a>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
        <div className="hero-studio-a__transport">
          <button
            type="button"
            className="hero-studio-a__play"
            aria-pressed={userPaused}
            aria-label={userPaused ? playLabel : pauseLabel}
            onClick={() => {
              userPausedRef.current = !userPausedRef.current;
              hoverPausedRef.current = false;
              pausedRef.current = userPausedRef.current;
              setUserPaused(userPausedRef.current);
            }}
          >
            {userPaused ? (
              <svg viewBox="0 0 16 16" fill="currentColor" aria-hidden="true">
                <path d="M5.2 3.4c0-.5.5-.8.9-.5l6.2 4.1c.4.3.4.9 0 1.1L6.1 13.2c-.4.3-.9 0-.9-.5V3.4Z" />
              </svg>
            ) : (
              <svg viewBox="0 0 16 16" fill="currentColor" aria-hidden="true">
                <path d="M4.5 3.2h2.2v9.6H4.5V3.2Zm4.8 0h2.2v9.6H9.3V3.2Z" />
              </svg>
            )}
          </button>
        </div>
      </div>

    </section>
  );
}
