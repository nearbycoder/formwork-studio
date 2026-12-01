/**
 * The growth calculator's model: chart geometry, the plain-language summary and
 * the results table. Used twice — at build time (so the page, chart and table
 * are complete without JavaScript) and in the browser as the sliders move.
 */
import type { GrowthInputs, GrowthRow } from './finance';
import { BOX, niceScale, toPoints, smoothPath, linePath, areaPath, tickIndices, pctX, pctY } from './charts';
import { money, moneyCompact, moneyWords, percent } from './format';

export type CalculatorKey = keyof GrowthInputs;

/** How each input is written for people (labels, outputs, aria-valuetext). */
export function formatInput(key: CalculatorKey, value: number): string {
  switch (key) {
    case 'initial':
    case 'monthly':
      return money(value);
    case 'years':
      return `${value} ${value === 1 ? 'year' : 'years'}`;
    default:
      return `${percent(value)} a year`;
  }
}

/** The range under each slider, e.g. "$0–$3m", "1–45 years", "0–10%". */
export function formatRange(key: CalculatorKey, min: number, max: number): string {
  switch (key) {
    case 'initial':
    case 'monthly':
      return `${moneyCompact(min)}–${moneyCompact(max)}`;
    case 'years':
      return `${min}–${max} years`;
    default:
      return `${min}–${max}%`;
  }
}

export interface ChartModel {
  paths: { contribArea: string; growthArea: string; contrib: string; balance: string; noFee: string };
  yTicks: { top: string; label: string; zero: boolean }[];
  xTicks: { left: string; label: string; first: boolean; last: boolean; minor: boolean }[];
}

export function chartModel(rows: GrowthRow[]): ChartModel {
  const count = rows.length;
  const max = Math.max(1, ...rows.map((r) => Math.max(r.balance, r.balanceWithoutFees, r.contributions)));
  const scale = niceScale(max, 4);
  const pts = (values: number[]) => toPoints(values, scale.max, { count });
  const contrib = pts(rows.map((r) => r.contributions));
  const balance = pts(rows.map((r) => r.balance));
  const noFee = pts(rows.map((r) => r.balanceWithoutFees));
  // The growth band can't dip below contributions in the drawing, even when fees exceed returns.
  const top = balance.map(([x, y], i) => [x, Math.min(y, contrib[i][1])] as [number, number]);
  return {
    paths: {
      contribArea: areaPath(contrib, undefined, false),
      growthArea: areaPath(top, contrib, true),
      contrib: linePath(contrib),
      balance: smoothPath(balance),
      noFee: smoothPath(noFee),
    },
    yTicks: scale.ticks.map((t) => ({ top: pctY(BOX - (t / scale.max) * BOX), label: moneyCompact(t), zero: t === 0 })),
    xTicks: tickIndices(count, 7, true).map((i, n, all) => ({
      left: pctX((BOX * i) / Math.max(1, count - 1)),
      label: i === 0 ? 'Year 0' : String(i),
      first: i === 0,
      last: i === count - 1,
      // Every other label is dropped on phones (never the first or last).
      minor: n % 2 === 1 && n !== all.length - 1,
    })),
  };
}

/** Grid lines for the chart's SVG (one per y tick). */
export function gridMarkup(model: ChartModel): string {
  return model.yTicks
    .map((t) => {
      const y = (parseFloat(t.top) / 100) * BOX;
      return `<line${t.zero ? ' class="baseline"' : ''} x1="0" x2="${BOX}" y1="${y.toFixed(1)}" y2="${y.toFixed(1)}"></line>`;
    })
    .join('');
}

/** Axis labels (HTML) for the chart. */
export function ticksMarkup(model: ChartModel): string {
  const ys = model.yTicks
    .map((t) => `<span class="tick-y${t.zero ? ' is-zero' : ''}" style="top: ${t.top}">${t.label}</span>`)
    .join('');
  const xs = model.xTicks
    .map((t) => `<span class="tick-x${t.first ? ' is-first' : ''}${t.last ? ' is-last' : ''}${t.minor ? ' is-minor' : ''}" style="left: ${t.left}">${t.label}</span>`)
    .join('');
  return ys + xs;
}

export interface Totals {
  balance: number;
  paidIn: number;
  growth: number;
  fees: number;
  real: number;
  withoutFees: number;
  income: number;
}

export function totals(rows: GrowthRow[], withdrawalRate: number): Totals {
  const last = rows[rows.length - 1];
  return {
    balance: last.balance,
    paidIn: last.contributions,
    growth: last.growth,
    fees: last.fees,
    real: last.real,
    withoutFees: last.balanceWithoutFees,
    income: (last.real * withdrawalRate) / 100,
  };
}

/** The sentence announced to screen readers (and shown on screen) after each change. */
export function summaryText(input: GrowthInputs, t: Totals): string {
  const growthPhrase =
    t.growth >= 0 ? `growth after fees adds ${moneyWords(t.growth)}` : `the balance ends ${moneyWords(-t.growth)} below what you paid in`;
  return (
    `Starting with ${money(input.initial)} and adding ${money(input.monthly)} a month for ${formatInput('years', input.years)}, ` +
    `at an assumed ${percent(input.rate)} return less ${percent(input.fee)} in fees, the hypothetical balance is about ${moneyWords(t.balance)} ` +
    `(${moneyWords(t.real)} in today’s dollars). You would pay in ${moneyWords(t.paidIn)}; ${growthPhrase}; fees total about ${moneyWords(t.fees)}. ` +
    `Without fees the balance would be about ${moneyWords(t.withoutFees)}.`
  );
}

/** Rows for the results table: every five years, plus the first year and the final year. */
export function milestoneRows(rows: GrowthRow[]): GrowthRow[] {
  const last = rows.length - 1;
  return rows.filter((r) => r.year > 0 && (r.year === 1 || r.year % 5 === 0 || r.year === last));
}

/** Table body markup (also rendered by the browser after each change). */
export function tableMarkup(rows: GrowthRow[]): string {
  return milestoneRows(rows)
    .map(
      (r) =>
        `<tr><th scope="row">Year ${r.year}</th><td class="num">${money(r.contributions)}</td><td class="num hide-small">${money(r.growth)}</td><td class="num hide-small">${money(r.fees)}</td><td class="num strong">${money(r.balance)}</td><td class="num">${money(r.real)}</td></tr>`,
    )
    .join('');
}

/** Ledger values keyed by `data-out` attribute. */
export function ledgerValues(input: GrowthInputs, t: Totals): Record<string, string> {
  return {
    balance: money(t.balance),
    years: String(input.years),
    paidIn: money(t.paidIn),
    growth: money(t.growth),
    fees: money(t.fees),
    real: money(t.real),
    income: money(t.income),
    withoutFees: money(t.withoutFees),
  };
}
