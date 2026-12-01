/**
 * Satin's SVG painter.
 *
 * Builds the markup for the generated artwork used by <Art> and <Study>:
 * satin folds (a reflected band gradient warped by low-frequency turbulence),
 * soft washes, glass droplets, pearls and petals. Colours are CSS custom
 * properties (--art-*), so the same markup re-colours itself for every preset
 * and for after-dark mode. Everything is deterministic for a given seed.
 */
import { r1, random } from './art';

export type Painter = ReturnType<typeof createPainter>;

export function createPainter(seed: string, id: string) {
  const rand = random(seed);
  const between = (min: number, max: number) => min + rand() * (max - min);

  const stop = (offset: number, color: string, opacity = 1) =>
    `<stop offset="${offset}" style="stop-color:var(--art-${color})"${opacity < 1 ? ` stop-opacity="${opacity}"` : ''}/>`;

  /**
   * Satin folds. `intensity` 0–1 controls fold depth (0 = barely-there silk,
   * 1 = deep, glossy folds); `tone` picks a pale or rich colour range.
   */
  function satin(opts: { tone?: 'pale' | 'rich' | 'soft'; intensity?: number; suffix?: string; params?: SatinParams } = {}) {
    const sfx = opts.suffix ?? '';
    const p = opts.params ?? satinParams();
    const intensity = opts.intensity ?? 1;
    const tone = opts.tone ?? 'pale';
    const stops =
      tone === 'soft'
        ? [stop(0, 'mid'), stop(0.3, 'light'), stop(0.52, 'sheen'), stop(0.7, 'light'), stop(1, 'mid')]
        : tone === 'rich'
          ? [stop(0, 'shade'), stop(0.22, 'mid'), stop(0.47, 'light'), stop(0.56, 'sheen'), stop(0.68, 'light'), stop(0.86, 'mid'), stop(1, 'shade')]
          : [stop(0, 'mid'), stop(0.25, 'light'), stop(0.5, 'sheen'), stop(0.62, 'sheen', 0.9), stop(0.78, 'light'), stop(1, 'mid')];
    const scale = Math.round(p.scale * (0.25 + 0.75 * intensity));
    const blur = r1(p.blur + (1 - intensity) * 8);
    const rectId = `${id}r${sfx}`;
    return {
      rectId,
      defs: `<linearGradient id="${id}b${sfx}" gradientUnits="userSpaceOnUse" x1="0" y1="0" x2="${p.x2}" y2="${p.y2}" spreadMethod="reflect">${stops.join('')}</linearGradient>
<filter id="${id}f${sfx}" x="-10%" y="-10%" width="120%" height="120%" color-interpolation-filters="sRGB"><feTurbulence type="fractalNoise" baseFrequency="${p.fx} ${p.fy}" numOctaves="1" seed="${p.seed}" result="n"/><feDisplacementMap in="SourceGraphic" in2="n" scale="${scale}" xChannelSelector="R" yChannelSelector="G"/><feGaussianBlur stdDeviation="${blur}"/></filter>`,
      body: `<rect id="${rectId}" x="-260" y="-260" width="1120" height="1120" fill="url(#${id}b${sfx})" filter="url(#${id}f${sfx})"/>`,
    };
  }

  interface SatinParams {
    x2: number;
    y2: number;
    fx: string;
    fy: string;
    seed: number;
    scale: number;
    blur: number;
  }
  /** Random fold geometry — call once and pass to satin() to draw matching before/after pairs. */
  function satinParams(): SatinParams {
    const angle = between(-0.55, 0.55) + (rand() > 0.5 ? 0.35 : -0.2);
    const period = between(150, 240);
    return {
      x2: r1(Math.cos(angle) * period),
      y2: r1(Math.sin(angle) * period),
      fx: between(0.0013, 0.0024).toFixed(4),
      fy: between(0.0017, 0.0032).toFixed(4),
      seed: Math.floor(between(1, 400)),
      scale: Math.round(between(280, 380)),
      blur: r1(between(3.5, 6)),
    };
  }

  /** A pale satin ground with one broad, blurred fold. */
  function wash() {
    const cx = r1(between(0.15, 0.45));
    const cy = r1(between(0.1, 0.3));
    const y0 = r1(between(330, 420));
    return {
      defs: `<radialGradient id="${id}w" cx="${cx}" cy="${cy}" r="1.1">${stop(0, 'sheen')}${stop(0.35, 'light')}${stop(0.75, 'mid')}${stop(1, 'shade', 0.9)}</radialGradient>
<linearGradient id="${id}wv" x1="0" y1="0" x2="0" y2="1">${stop(0, 'sheen', 0)}${stop(0.45, 'sheen', 0.5)}${stop(1, 'sheen', 0)}</linearGradient>
<linearGradient id="${id}wd" x1="0" y1="0" x2="0" y2="1">${stop(0, 'shade', 0)}${stop(0.5, 'shade', 0.22)}${stop(1, 'shade', 0)}</linearGradient>
<filter id="${id}wf" x="-20%" y="-50%" width="140%" height="200%"><feGaussianBlur stdDeviation="22"/></filter>`,
      body: `<rect width="600" height="600" fill="url(#${id}w)"/><g filter="url(#${id}wf)"><path d="M-60 ${y0 + 40} C 140 ${r1(y0 - 120)}, 380 ${r1(y0 + 110)}, 660 ${r1(y0 - 60)} L 660 ${r1(y0 + 10)} C 380 ${r1(y0 + 190)}, 140 ${r1(y0 - 40)}, -60 ${y0 + 120}Z" fill="url(#${id}wd)"/><path d="M-60 ${y0} C 140 ${r1(y0 - 140)}, 380 ${r1(y0 + 90)}, 660 ${r1(y0 - 90)} L 660 ${r1(y0 - 30)} C 380 ${r1(y0 + 150)}, 140 ${r1(y0 - 80)}, -60 ${y0 + 60}Z" fill="url(#${id}wv)"/></g>`,
    };
  }

  const defs = {
    droplet: `<radialGradient id="${id}db" cx=".42" cy=".38" r=".62">${stop(0, 'sheen', 0.06)}${stop(0.7, 'sheen', 0.14)}${stop(0.92, 'ink', 0.2)}${stop(1, 'ink', 0.42)}</radialGradient>
<radialGradient id="${id}dc" cx=".56" cy=".8" r=".5">${stop(0, 'sheen', 0.92)}${stop(1, 'sheen', 0)}</radialGradient>
<radialGradient id="${id}dt" cx=".5" cy=".1" r=".55">${stop(0, 'ink', 0.18)}${stop(1, 'ink', 0)}</radialGradient>
<radialGradient id="${id}ds" cx=".5" cy=".5" r=".5">${stop(0, 'ink', 0.3)}${stop(1, 'ink', 0)}</radialGradient>`,
    pearl: `<radialGradient id="${id}pb" cx=".36" cy=".32" r=".75">${stop(0, 'pearl-hi')}${stop(0.28, 'pearl')}${stop(0.62, 'pearl')}${stop(0.92, 'pearl-lo')}${stop(1, 'pearl-lo')}</radialGradient>
<linearGradient id="${id}pi" x1="0" y1="0" x2="1" y2="1">${stop(0, 'iri-1', 0)}${stop(0.42, 'iri-2', 0.38)}${stop(0.7, 'iri-3', 0.32)}${stop(1, 'iri-1', 0)}</linearGradient>
<radialGradient id="${id}ps" cx=".5" cy=".5" r=".5">${stop(0, 'ink', 0.32)}${stop(1, 'ink', 0)}</radialGradient>`,
    petal: `<radialGradient id="${id}tb" cx=".5" cy=".98" r="1">${stop(0, 'petal-deep')}${stop(0.45, 'petal')}${stop(0.85, 'petal-hi')}${stop(1, 'petal-hi')}</radialGradient>
<linearGradient id="${id}tl" x1="0" y1="0" x2="1" y2="0">${stop(0, 'sheen', 0)}${stop(0.5, 'sheen', 0.6)}${stop(1, 'sheen', 0)}</linearGradient>
<filter id="${id}tf" x="-30%" y="-30%" width="160%" height="160%"><feGaussianBlur stdDeviation="7"/></filter>`,
  };

  function droplet(cx: number, cy: number, r: number, i: number): string {
    const a = r1(between(-45, -25));
    return `<g class="float f${i % 3}"><g transform="translate(${r1(cx)} ${r1(cy)})">
<ellipse cx="${r1(r * 0.2)}" cy="${r1(r * 0.32)}" rx="${r1(r * 1.06)}" ry="${r1(r * 0.98)}" fill="url(#${id}ds)"/>
<circle r="${r1(r)}" fill="url(#${id}db)"/>
<circle r="${r1(r)}" fill="url(#${id}dt)"/>
<circle r="${r1(r)}" fill="url(#${id}dc)"/>
<ellipse cx="${r1(-r * 0.36)}" cy="${r1(-r * 0.42)}" rx="${r1(r * 0.28)}" ry="${r1(r * 0.15)}" transform="rotate(${a} ${r1(-r * 0.36)} ${r1(-r * 0.42)})" style="fill:var(--art-sheen)" opacity=".95"/>
<ellipse cx="${r1(r * 0.46)}" cy="${r1(r * 0.52)}" rx="${r1(r * 0.12)}" ry="${r1(r * 0.05)}" transform="rotate(${a} ${r1(r * 0.46)} ${r1(r * 0.52)})" style="fill:var(--art-sheen)" opacity=".75"/>
</g></g>`;
  }

  function pearl(cx: number, cy: number, r: number, i: number, float = true): string {
    return `<g${float ? ` class="float f${i % 3}"` : ''}><g transform="translate(${r1(cx)} ${r1(cy)})">
<ellipse cx="${r1(r * 0.14)}" cy="${r1(r * 0.62)}" rx="${r1(r * 1.02)}" ry="${r1(r * 0.5)}" fill="url(#${id}ps)"/>
<circle r="${r1(r)}" fill="url(#${id}pb)"/>
<circle r="${r1(r)}" fill="url(#${id}pi)"/>
<ellipse cx="0" cy="${r1(r * 0.62)}" rx="${r1(r * 0.5)}" ry="${r1(r * 0.2)}" style="fill:var(--art-sheen)" opacity=".28"/>
<ellipse cx="${r1(-r * 0.36)}" cy="${r1(-r * 0.4)}" rx="${r1(r * 0.2)}" ry="${r1(r * 0.11)}" transform="rotate(-35 ${r1(-r * 0.36)} ${r1(-r * 0.4)})" style="fill:var(--art-pearl-hi)" opacity=".9"/>
</g></g>`;
  }

  const PETAL = 'M0 82C-66 44-64-52 0-92C64-52 66 44 0 82Z';
  function petal(cx: number, cy: number, scale: number, rot: number, i: number): string {
    return `<g class="float f${i % 3}"><g transform="translate(${r1(cx)} ${r1(cy)}) rotate(${r1(rot)}) scale(${scale.toFixed(2)})">
<path d="${PETAL}" style="fill:var(--art-ink)" opacity=".16" filter="url(#${id}tf)" transform="translate(9 16)"/>
<path d="${PETAL}" fill="url(#${id}tb)"/>
<path d="M0 78C-5 22-4-38 0-86" fill="none" style="stroke:var(--art-sheen)" stroke-opacity=".55" stroke-width="1.1"/>
<path d="M-34 4C-24-40 6-62 18-74C-2-42-12-12-34 4Z" fill="url(#${id}tl)"/>
</g></g>`;
  }

  return { rand, between, stop, satin, satinParams, wash, defs, droplet, pearl, petal };
}
