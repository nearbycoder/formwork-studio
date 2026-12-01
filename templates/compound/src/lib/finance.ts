/**
 * The arithmetic behind the charts, the fee schedule and the calculator.
 * Pure functions with no Astro imports — the calculator's browser script uses
 * them too, so the server-rendered table and the live results always agree.
 */

export interface GrowthInputs {
  /** Starting balance, whole dollars. */
  initial: number;
  /** Added at the end of every month, whole dollars. */
  monthly: number;
  years: number;
  /** Assumed annual return before fees, in percent. */
  rate: number;
  /** Annual fees (advisory + fund expenses), in percent of the balance. */
  fee: number;
  /** Assumed annual inflation, in percent — used for "today's dollars". */
  inflation: number;
}

export interface GrowthRow {
  year: number;
  /** Everything paid in so far (starting balance + contributions). */
  contributions: number;
  /** Balance after fees. */
  balance: number;
  /** Balance after fees minus contributions. */
  growth: number;
  /** Fees deducted so far. */
  fees: number;
  /** The same plan with no fees at all. */
  balanceWithoutFees: number;
  /** Balance after fees in today's dollars. */
  real: number;
}

/**
 * Project a balance month by month: growth accrues monthly at the equivalent
 * monthly rate, fees are deducted monthly (annual fee ÷ 12) and the monthly
 * contribution is added at the end of each month. Returns one row per year,
 * starting with year 0.
 */
export function projectGrowth(input: GrowthInputs): GrowthRow[] {
  const years = Math.max(0, Math.round(input.years));
  const monthlyRate = Math.pow(1 + input.rate / 100, 1 / 12) - 1;
  const monthlyFee = input.fee / 100 / 12;
  const rows: GrowthRow[] = [];
  let balance = input.initial;
  let gross = input.initial;
  let fees = 0;
  let paidIn = input.initial;
  rows.push({ year: 0, contributions: paidIn, balance, growth: 0, fees: 0, balanceWithoutFees: gross, real: balance });
  for (let year = 1; year <= years; year++) {
    for (let m = 0; m < 12; m++) {
      balance *= 1 + monthlyRate;
      const fee = balance * monthlyFee;
      balance -= fee;
      fees += fee;
      gross *= 1 + monthlyRate;
      balance += input.monthly;
      gross += input.monthly;
      paidIn += input.monthly;
    }
    rows.push({
      year,
      contributions: paidIn,
      balance,
      growth: balance - paidIn,
      fees,
      balanceWithoutFees: gross,
      real: balance / Math.pow(1 + input.inflation / 100, year),
    });
  }
  return rows;
}

/** Simple compound growth of a lump sum: value after each year, years 0…n. */
export function compound(initial: number, ratePct: number, years: number, monthly = 0): number[] {
  return projectGrowth({ initial, monthly, years, rate: ratePct, fee: 0, inflation: 0 }).map((r) => r.balance);
}

/**
 * Savings from a starting age to a target age, with nothing before the start.
 * Returns one value per age from `fromAge` to `toAge`.
 */
export function savingsByAge(opts: { startAge: number; fromAge: number; toAge: number; monthly: number; rate: number }): number[] {
  const values: number[] = [];
  let balance = 0;
  const monthlyRate = Math.pow(1 + opts.rate / 100, 1 / 12) - 1;
  for (let age = opts.fromAge; age <= opts.toAge; age++) {
    values.push(balance);
    if (age >= opts.startAge) {
      for (let m = 0; m < 12; m++) balance = balance * (1 + monthlyRate) + opts.monthly;
    }
  }
  return values;
}

export interface FeeTier {
  upTo: number | null;
  rate: number;
}

export interface FeeBand {
  from: number;
  to: number | null;
  rate: number;
  /** Assets that fall in this band. */
  amount: number;
  /** Annual fee on those assets. */
  fee: number;
}

/** Tiered ("breakpoint") fee: each band of assets is charged its own rate. */
export function tieredFee(assets: number, tiers: readonly FeeTier[]): { annual: number; effective: number; bands: FeeBand[] } {
  let from = 0;
  let annual = 0;
  const bands: FeeBand[] = [];
  for (const tier of tiers) {
    const top = tier.upTo ?? Infinity;
    // Bands above the portfolio's value get a zero amount, so tables stay complete.
    const amount = Math.max(0, Math.min(assets, top) - from);
    const fee = (amount * tier.rate) / 100;
    bands.push({ from, to: tier.upTo, rate: tier.rate, amount, fee });
    annual += fee;
    from = top;
  }
  return { annual, effective: assets > 0 ? (annual / assets) * 100 : 0, bands };
}

/** Ending value of a portfolio after `years` at a gross rate less an annual fee. */
export function afterFees(initial: number, grossPct: number, feePct: number, years: number): number {
  const rows = projectGrowth({ initial, monthly: 0, years, rate: grossPct, fee: feePct, inflation: 0 });
  return rows[rows.length - 1].balance;
}
