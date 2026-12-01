/**
 * Guilloché — the engraved, interlaced line patterns printed on banknotes,
 * share certificates and cheques. Each adviser without a photo gets a unique
 * rosette, seeded from their name, so the same person always gets the same
 * plate and no two plates on a page look alike.
 *
 * A ring is a circle whose radius is modulated by a sine wave. Drawing a ring
 * once and repeating it with small rotations (<use>) produces the woven
 * pattern while keeping the markup small.
 */
import { hash, seeded } from './format';

export interface Ring {
  /** Path data for one modulated ring. */
  d: string;
  /** Rotation in degrees for each repeated copy (the first copy is 0). */
  rotations: number[];
  className: string;
}

/** One closed ring: r(θ) = R + A·sin(kθ + φ), sampled `perLobe` times per wave. */
export function ringPath(cx: number, cy: number, R: number, A: number, k: number, phase = 0, perLobe = 8): string {
  const n = k * perLobe;
  let d = '';
  for (let i = 0; i < n; i++) {
    const t = (i / n) * Math.PI * 2;
    const r = R + A * Math.sin(k * t + phase);
    d += `${i ? 'L' : 'M'}${(cx + r * Math.cos(t)).toFixed(1)} ${(cy + r * Math.sin(t)).toFixed(1)}`;
  }
  return `${d}Z`;
}

/** The rosette for a portrait plate centred on (cx, cy). */
export function rosette(seedText: string, cx: number, cy: number, scale = 1): Ring[] {
  const rand = seeded(hash(seedText));
  const pick = <T>(list: readonly T[]) => list[Math.floor(rand() * list.length)];
  const outerK = pick([18, 20, 22, 24, 26]);
  const innerK = pick([10, 12, 14, 16]);
  const outerCopies = pick([7, 8, 9]);
  const innerCopies = pick([5, 6, 7]);
  const phase = rand() * Math.PI;
  const spread = (k: number, copies: number) =>
    Array.from({ length: copies }, (_, i) => Number(((360 / k / copies) * i).toFixed(3)));
  return [
    {
      d: ringPath(cx, cy, 128 * scale, (10 + rand() * 6) * scale, outerK, phase),
      rotations: spread(outerK, outerCopies),
      className: 'g-outer',
    },
    {
      d: ringPath(cx, cy, 86 * scale, (7 + rand() * 4) * scale, innerK, phase / 2, 9),
      rotations: spread(innerK, innerCopies),
      className: 'g-inner',
    },
  ];
}
