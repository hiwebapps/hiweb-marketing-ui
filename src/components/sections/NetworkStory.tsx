import { useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { MotionPathPlugin } from 'gsap/MotionPathPlugin';
import { useGSAP } from '@gsap/react';
import { MOTION } from '../../lib/motion';
import type { NetworkCopy } from '../../data/network';
import { SectionBand } from './primitives/SectionBand';
import { SectionHeader } from './primitives/SectionHeader';
import './NetworkStory.css';

gsap.registerPlugin(useGSAP, ScrollTrigger, MotionPathPlugin);

type NetworkStoryProps = {
  copy: NetworkCopy['story'];
};

/** Row centers in the 1000×440 stage; cards and SVG paths share these coordinates. */
const ROWS = [90, 220, 350];
const ACCENTS = ['lime', 'cyan', 'purple'] as const;
const BRAND_ACCENTS = ['orange', 'cyan', 'purple'] as const;

const creatorPath = (y: number) => `M270,${y} C380,${y} 380,220 440,220`;
const brandPath = (y: number) => `M560,220 C620,220 620,${y} 730,${y}`;

export function NetworkStory({ copy }: NetworkStoryProps) {
  const rootRef = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const root = rootRef.current;
      if (!root) return;
      const q = gsap.utils.selector(root);
      const creators = q('.ns-creator') as HTMLElement[];
      const brands = q('.ns-brand') as HTMLElement[];
      const toHub = Array.from(root.querySelectorAll<SVGPathElement>('.ns-path--creator'));
      const toBrand = Array.from(root.querySelectorAll<SVGPathElement>('.ns-path--brand'));
      const dotIn = root.querySelector<SVGCircleElement>('.ns-dot--in');
      const dotOut = root.querySelector<SVGCircleElement>('.ns-dot--out');
      if (!dotIn || !dotOut) return;
      const hub = q('.ns-hub')[0];
      const offer = q('.ns-offer')[0];
      const acceptFill = q('.ns-offer__accept-fill')[0];
      const acceptIdle = q('.ns-offer__accept-idle')[0];
      const acceptDone = q('.ns-offer__accept-done')[0];
      const steps = q('.ns-step') as HTMLElement[];
      const bars = q('.ns-step__bar') as HTMLElement[];

      const lengths = [...toHub, ...toBrand].map((path) => path.getTotalLength());
      [...toHub, ...toBrand].forEach((path, index) => {
        gsap.set(path, { strokeDasharray: lengths[index], strokeDashoffset: lengths[index] });
      });

      const mm = gsap.matchMedia();

      mm.add('(prefers-reduced-motion: reduce)', () => {
        gsap.set([toHub[0], toBrand[0]], { strokeDashoffset: 0 });
        gsap.set([creators[0], brands[0]], { borderColor: '#111' });
        gsap.set(offer, { autoAlpha: 1, y: 0 });
        gsap.set(acceptFill, { scaleX: 1 });
        gsap.set(acceptIdle, { autoAlpha: 0 });
        gsap.set(acceptDone, { autoAlpha: 1 });
        gsap.set(bars, { scaleX: 1 });
        gsap.set(steps, { opacity: 1 });
      });

      mm.add('(prefers-reduced-motion: no-preference)', () => {
        gsap.set(offer, { autoAlpha: 0, y: 14 });
        gsap.set(acceptFill, { scaleX: 0, transformOrigin: 'left center' });
        gsap.set(acceptDone, { autoAlpha: 0 });
        gsap.set([dotIn, dotOut], { autoAlpha: 0 });
        gsap.set(bars, { scaleX: 0, transformOrigin: 'left center' });
        gsap.set(steps, { opacity: 0.45 });

        const tl = gsap.timeline({ paused: true, repeat: -1, defaults: { ease: MOTION.ease } });

        ROWS.forEach((_, k) => {
          const c = creators[k];
          const b = brands[k];
          const inPath = toHub[k];
          const outPath = toBrand[k];
          const cycle = gsap.timeline({ defaults: { ease: MOTION.ease } });

          cycle
            .to(steps[0], { opacity: 1, duration: 0.25 }, 0)
            .to(bars[0], { scaleX: 1, duration: 1.1, ease: 'none' }, 0)
            .to(c, { scale: 1.04, borderColor: '#111', boxShadow: '0 14px 32px rgba(17,17,17,0.12)', duration: 0.35 }, 0)
            .to(inPath, { strokeDashoffset: 0, duration: 0.75, ease: 'power2.inOut' }, 0.2)
            .set(dotIn, { autoAlpha: 1 }, 0.2)
            .to(dotIn, { motionPath: { path: inPath, align: inPath, alignOrigin: [0.5, 0.5] }, duration: 0.75, ease: 'power2.inOut' }, 0.2)
            .to(dotIn, { autoAlpha: 0, duration: 0.15 }, 0.95)
            .to(hub, { scale: 1.08, duration: 0.2, yoyo: true, repeat: 1, ease: 'power2.out' }, 0.95)

            .to(steps[1], { opacity: 1, duration: 0.25 }, 1.1)
            .to(bars[1], { scaleX: 1, duration: 1.1, ease: 'none' }, 1.1)
            .to(outPath, { strokeDashoffset: 0, duration: 0.75, ease: 'power2.inOut' }, 1.25)
            .set(dotOut, { autoAlpha: 1 }, 1.25)
            .to(dotOut, { motionPath: { path: outPath, align: outPath, alignOrigin: [0.5, 0.5] }, duration: 0.75, ease: 'power2.inOut' }, 1.25)
            .to(dotOut, { autoAlpha: 0, duration: 0.15 }, 2)
            .to(b, { scale: 1.04, borderColor: '#111', boxShadow: '0 14px 32px rgba(17,17,17,0.12)', duration: 0.35 }, 1.9)

            .to(steps[2], { opacity: 1, duration: 0.25 }, 2.2)
            .to(bars[2], { scaleX: 1, duration: 1.6, ease: 'none' }, 2.2)
            .to(offer, { autoAlpha: 1, y: 0, duration: 0.5, ease: 'back.out(1.6)' }, 2.25)
            .to(acceptFill, { scaleX: 1, duration: 0.45, ease: 'power2.inOut' }, 3)
            .to(acceptIdle, { autoAlpha: 0, duration: 0.15 }, 3.2)
            .to(acceptDone, { autoAlpha: 1, duration: 0.2 }, 3.25)

            .to([c, b], { scale: 1, borderColor: 'rgba(17,17,17,0.1)', boxShadow: '0 0 0 rgba(17,17,17,0)', duration: 0.4 }, 4.4)
            .to([inPath, outPath], { strokeDashoffset: (i) => (i === 0 ? lengths[k] : lengths[k + 3]), duration: 0.4 }, 4.4)
            .to(offer, { autoAlpha: 0, y: 14, duration: 0.35 }, 4.4)
            .to(bars, { scaleX: 0, duration: 0.3 }, 4.5)
            .to(steps, { opacity: 0.45, duration: 0.3 }, 4.5)
            .set(acceptFill, { scaleX: 0 }, 4.8)
            .set(acceptIdle, { autoAlpha: 1 }, 4.8)
            .set(acceptDone, { autoAlpha: 0 }, 4.8);

          tl.add(cycle);
        });

        const trigger = ScrollTrigger.create({
          trigger: root,
          start: 'top 80%',
          end: 'bottom 15%',
          onToggle: (self) => (self.isActive ? tl.play() : tl.pause()),
        });

        return () => {
          trigger.kill();
          tl.kill();
        };
      });

      return () => mm.revert();
    },
    { scope: rootRef },
  );

  const { stage } = copy;

  return (
    <SectionBand id="que-es" tone="canvas">
      <div ref={rootRef} className="ns">
        <SectionHeader
          eyebrow={copy.eyebrow}
          title={copy.title}
          description={copy.description}
          badgeVariant="cyan"
          align="center"
          split={false}
        />

        <div className="ns-stage" aria-hidden="true">
          <svg className="ns-lines" viewBox="0 0 1000 440" preserveAspectRatio="xMidYMid meet">
            {ROWS.map((y) => (
              <path key={`base-c-${y}`} className="ns-track" d={creatorPath(y)} />
            ))}
            {ROWS.map((y) => (
              <path key={`base-b-${y}`} className="ns-track" d={brandPath(y)} />
            ))}
            {ROWS.map((y) => (
              <path key={`c-${y}`} className="ns-path ns-path--creator" d={creatorPath(y)} />
            ))}
            {ROWS.map((y) => (
              <path key={`b-${y}`} className="ns-path ns-path--brand" d={brandPath(y)} />
            ))}
            <circle className="ns-dot ns-dot--in" r="7" cx="0" cy="0" />
            <circle className="ns-dot ns-dot--out" r="7" cx="0" cy="0" />
          </svg>

          {stage.creators.map((label, index) => (
            <div key={label} className="ns-node ns-creator" style={{ top: `${((ROWS[index] - 44) / 440) * 100}%` }}>
              <span className="ns-avatar" />
              <span className="ns-node__text">
                <span className={`ns-chip ns-chip--${ACCENTS[index]}`}>{label}</span>
                <span className="ns-bar" />
              </span>
            </div>
          ))}

          <div className="ns-hub">
            <span className="ns-hub__ring" />
            <span className="ns-hub__ring ns-hub__ring--late" />
            <img src="/images/isotipo-hiweb.png" alt="" width="40" height="40" />
          </div>

          {stage.brands.map((label, index) => (
            <div key={label} className="ns-node ns-brand" style={{ top: `${((ROWS[index] - 44) / 440) * 100}%` }}>
              <span className={`ns-logo ns-logo--${BRAND_ACCENTS[index]}`} />
              <span className="ns-node__text">
                <span className="ns-kicker">{stage.brand}</span>
                <strong>{label}</strong>
              </span>
            </div>
          ))}

          <div className="ns-offer">
            <span className="ns-kicker">{stage.offer}</span>
            <span className="ns-offer__pay">
              <span className="ns-offer__coin">$</span>
              {stage.pay}
            </span>
            <span className="ns-offer__accept">
              <span className="ns-offer__accept-fill" />
              <span className="ns-offer__accept-idle">{stage.accept}</span>
              <span className="ns-offer__accept-done">✓ {stage.accepted}</span>
            </span>
          </div>
        </div>

        <ol className="ns-steps">
          {copy.beats.map((beat, index) => (
            <li key={beat.title} className="ns-step">
              <span className="ns-step__track">
                <span className="ns-step__bar" />
              </span>
              <span className="ns-step__index">{String(index + 1).padStart(2, '0')} · {beat.kicker}</span>
              <h3>{beat.title}</h3>
              <p>{beat.text}</p>
            </li>
          ))}
        </ol>
      </div>
    </SectionBand>
  );
}
