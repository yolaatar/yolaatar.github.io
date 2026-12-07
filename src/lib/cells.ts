// Generates doodled nerve fibres (an axon inside its myelin ring) at build time.
// Same seed, same drawing.

export interface Cell { outer: string; inner: string; on: boolean }
interface Circle { x: number; y: number; r: number }

export function random(seed: number) {
  let s = seed >>> 0;
  return () => {
    s = (s + 0x6d2b79f5) | 0;
    let t = Math.imul(s ^ (s >>> 15), 1 | s);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

export function hash(text: string) {
  let h = 2166136261;
  for (const c of text) h = Math.imul(h ^ c.charCodeAt(0), 16777619);
  return h >>> 0;
}

/** A wobbly closed curve, smooth because it runs through the midpoints of its control points. */
export function blob(x: number, y: number, r: number, rand: () => number, wobble = 0.14, points = 9) {
  const start = rand() * Math.PI * 2;
  const pts = Array.from({ length: points }, (_, i) => {
    const a = start + (i / points) * Math.PI * 2;
    const d = r * (1.04 + (rand() - 0.5) * 2 * wobble);
    return [x + Math.cos(a) * d, y + Math.sin(a) * d];
  });
  const n = (v: number) => Math.round(v * 10) / 10;
  const mid = (i: number) => {
    const [p, q] = [pts[i % points], pts[(i + 1) % points]];
    return `${n((p[0] + q[0]) / 2)} ${n((p[1] + q[1]) / 2)}`;
  };
  let d = `M${mid(0)}`;
  for (let i = 1; i <= points; i++) d += `Q${n(pts[i % points][0])} ${n(pts[i % points][1])} ${mid(i)}`;
  return d + 'Z';
}

interface Options {
  seed: number; width: number; height: number;
  radii: number[]; gap?: number; tries?: number; coloured?: number;
  /** Keeps fibres inside this circle (the nerve itself). */
  within?: Circle;
  /** Space left empty for the portrait. */
  avoid?: Circle;
}

export function cells({ seed, width, height, radii, gap = 3, tries = 260, coloured = 0.2, within, avoid }: Options): Cell[] {
  const rand = random(seed);
  const placed: Circle[] = [];
  for (const size of radii) {
    for (let i = 0; i < tries; i++) {
      const c = { x: rand() * width, y: rand() * height, r: size * (0.85 + rand() * 0.3) };
      const dist = (o: Circle) => Math.hypot(c.x - o.x, c.y - o.y);
      if (within && dist(within) > within.r - c.r) continue;
      if (avoid && dist(avoid) < avoid.r + c.r) continue;
      if (placed.some((o) => dist(o) < o.r + c.r + gap)) continue;
      placed.push(c);
    }
  }
  return placed.map((c) => ({
    outer: blob(c.x, c.y, c.r, rand, 0.11),
    inner: blob(c.x + (rand() - 0.5) * c.r * 0.1, c.y + (rand() - 0.5) * c.r * 0.1, c.r * (0.54 + rand() * 0.14), rand, 0.15, 7),
    on: rand() < coloured,
  }));
}
