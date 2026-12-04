import { useEffect, useRef } from 'react';
import createGlobe, { type Arc, type Marker } from 'cobe';

type RGB = [number, number, number];
type Point = [number, number];

const CREATOR: RGB[] = [
  [0.86, 0.9, 0.3],
  [0.004, 0.906, 1],
];
const BRAND: RGB[] = [
  [0.57, 0.48, 1],
  [1, 0.38, 0.11],
];
const ARC: RGB = [0.55, 0.62, 1];

/** Cities where creators and brands appear; weighted to Mexico and the US. */
const CITIES: Point[] = [
  [20.97, -89.62],
  [19.43, -99.13],
  [25.67, -100.31],
  [20.66, -103.35],
  [21.16, -86.85],
  [32.51, -117.04],
  [19.04, -98.2],
  [20.59, -100.39],
  [17.07, -96.72],
  [34.05, -118.24],
  [29.76, -95.37],
  [25.76, -80.19],
  [40.71, -74.0],
  [41.88, -87.63],
  [30.27, -97.74],
  [33.45, -112.07],
  [43.65, -79.38],
  [4.71, -74.07],
  [40.42, -3.7],
  [-23.55, -46.63],
];

const MAX_LINKS = 7;
const LINK_EVERY_MS = 1400;
const GROW_MS = 700;

type Node = { location: Point; color: RGB; born: number };
type Link = { from: Point; to: Point; id: string };

const pick = <T,>(list: T[]) => list[Math.floor(Math.random() * list.length)];

/**
 * Background globe for the Hiweb Network hero: creator dots (lime, cyan) and
 * brand dots (purple, orange) keep appearing and getting linked by arcs.
 */
export function NetworkGlobe() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const wrapRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const wrap = wrapRef.current;
    if (!canvas || !wrap) return;

    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const dpr = Math.min(1.5, window.devicePixelRatio || 1);
    let nodes: Node[] = [];
    let links: Link[] = [];
    /** Faces the Americas (lon ≈ -88°); the globe sways around it so arcs stay in view. */
    const basePhi = Math.PI - ((-88 * Math.PI) / 180 - Math.PI / 2);
    let phi = basePhi;
    let raf = 0;
    let visible = true;
    let lastLink = 0;
    let serial = 0;

    const addLink = (now: number) => {
      const creatorAt = pick(CITIES);
      let brandAt = pick(CITIES);
      while (brandAt === creatorAt) brandAt = pick(CITIES);
      nodes.push({ location: creatorAt, color: pick(CREATOR), born: now });
      nodes.push({ location: brandAt, color: pick(BRAND), born: now + GROW_MS / 2 });
      links.push({ from: creatorAt, to: brandAt, id: `l${serial++}` });
      if (links.length > MAX_LINKS) links = links.slice(-MAX_LINKS);
      if (nodes.length > MAX_LINKS * 2) nodes = nodes.slice(-MAX_LINKS * 2);
    };

    const markers = (now: number): Marker[] =>
      nodes.map((node) => {
        const grow = Math.min(1, Math.max(0, (now - node.born) / GROW_MS));
        return { location: node.location, size: 0.006 + grow * 0.016, color: node.color };
      });

    const arcs = (): Arc[] => links.map((link) => ({ ...link, color: ARC }));

    const start = performance.now();
    for (let i = 0; i < 4; i += 1) addLink(start - GROW_MS * 2);

    const globe = createGlobe(canvas, {
      devicePixelRatio: dpr,
      width: 1000,
      height: 1000,
      phi,
      theta: 0.28,
      dark: 1,
      diffuse: 1.2,
      mapSamples: 16000,
      mapBrightness: 4.2,
      mapBaseBrightness: 0.02,
      baseColor: [0.26, 0.3, 0.52],
      markerColor: CREATOR[1],
      glowColor: [0.16, 0.13, 0.36],
      markerElevation: 0.02,
      markers: markers(start),
      arcs: arcs(),
      arcColor: ARC,
      arcWidth: 0.35,
      arcHeight: 0.24,
    });

    const resize = () => {
      const side = wrap.clientWidth;
      globe.update({ width: side * dpr, height: side * dpr });
    };
    resize();
    const ro = new ResizeObserver(resize);
    ro.observe(wrap);

    const io = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      cancelAnimationFrame(raf);
      if (visible && !reduced) raf = requestAnimationFrame(tick);
    });
    io.observe(wrap);

    function tick(now: number) {
      if (!visible) return;
      phi = basePhi + Math.sin((now - start) / 9000) * 0.45;
      if (now - lastLink > LINK_EVERY_MS) {
        addLink(now);
        lastLink = now;
      }
      globe.update({ phi, markers: markers(now), arcs: arcs() });
      raf = requestAnimationFrame(tick);
    }

    requestAnimationFrame(() => wrap.classList.add('is-ready'));

    return () => {
      cancelAnimationFrame(raf);
      ro.disconnect();
      io.disconnect();
      globe.destroy();
    };
  }, []);

  return (
    <div ref={wrapRef} className="network-globe" aria-hidden="true">
      <canvas ref={canvasRef} className="network-globe__canvas" />
    </div>
  );
}
