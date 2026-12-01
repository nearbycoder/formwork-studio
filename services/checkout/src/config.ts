/**
 * Environment → application wiring, shared by every runtime adapter.
 * See PAYMENTS.md for the full list of variables.
 */
import { createApp, type AppConfig, type Logger } from './app.ts';
import { GitHubReleaseSource, R2Source, type AssetSource, type R2BucketLike } from './assets.ts';
import { boundFetch } from './crypto.ts';
import { createMailer } from './mailer.ts';
import { KVStore, MemoryStore, UpstashStore, type KVNamespaceLike, type Store } from './store.ts';
import { StripeClient } from './stripe.ts';

export type EnvVars = Record<string, string | undefined>;

export interface PlatformBindings {
  /** Cloudflare KV namespace for orders (binding name ORDERS). */
  kv?: KVNamespaceLike;
  /** Cloudflare R2 bucket holding the zips (binding name TEMPLATES_BUCKET). */
  r2?: R2BucketLike;
  /** Fallbacks supplied by the runtime adapter (e.g. a local directory source in Node). */
  store?: Store;
  assets?: AssetSource;
  fetch?: typeof fetch;
  now?: () => number;
  log?: Logger;
}

export class ConfigError extends Error {}

function required(env: EnvVars, name: string, problems: string[]): string {
  const value = env[name]?.trim();
  if (!value) problems.push(`${name} is required`);
  return value ?? '';
}

function int(env: EnvVars, name: string, fallback: number): number {
  const raw = env[name];
  if (!raw) return fallback;
  const value = Number.parseInt(raw, 10);
  if (!Number.isFinite(value) || value <= 0) throw new ConfigError(`${name} must be a positive integer`);
  return value;
}

export function loadConfig(env: EnvVars): AppConfig & { stripeSecretKey: string } {
  const problems: string[] = [];
  const stripeSecretKey = required(env, 'STRIPE_SECRET_KEY', problems);
  const webhookSecret = required(env, 'STRIPE_WEBHOOK_SECRET', problems);
  const signingSecret = required(env, 'SIGNING_SECRET', problems);
  const storeUrlRaw = required(env, 'PUBLIC_STORE_URL', problems);
  if (signingSecret && signingSecret.length < 32) problems.push('SIGNING_SECRET must be at least 32 characters');
  if (stripeSecretKey && !/^(sk|rk)_(test|live)_/.test(stripeSecretKey)) problems.push('STRIPE_SECRET_KEY must start with sk_test_, sk_live_, rk_test_ or rk_live_');
  if (problems.length) throw new ConfigError(`Invalid configuration:\n - ${problems.join('\n - ')}`);

  const storeUrl = storeUrlRaw.endsWith('/') ? storeUrlRaw : `${storeUrlRaw}/`;
  const allowedOrigins = (env.ALLOWED_ORIGINS ?? new URL(storeUrl).origin)
    .split(',')
    .map((o) => o.trim().replace(/\/+$/, ''))
    .filter(Boolean);

  return {
    stripeSecretKey,
    webhookSecret,
    signingSecret,
    storeUrl,
    allowedOrigins,
    publicApiUrl: env.PUBLIC_API_URL?.trim() || undefined,
    downloadTtlSeconds: int(env, 'DOWNLOAD_TTL_SECONDS', 24 * 3600),
    emailLinkTtlSeconds: int(env, 'EMAIL_LINK_TTL_SECONDS', 72 * 3600),
    maxDownloadsPerDay: int(env, 'MAX_DOWNLOADS_PER_DAY', 25),
    supportEmail: env.SUPPORT_EMAIL?.trim() || undefined,
    testMode: !/_live_/.test(stripeSecretKey),
  };
}

export function buildApp(env: EnvVars, platform: PlatformBindings = {}) {
  const config = loadConfig(env);
  const fetchImpl = boundFetch(platform.fetch);

  const stripe = new StripeClient({
    secretKey: config.stripeSecretKey,
    apiBase: env.STRIPE_API_BASE || undefined,
    apiVersion: env.STRIPE_API_VERSION || undefined,
    fetch: fetchImpl,
  });

  let store: Store;
  if (platform.kv) store = new KVStore(platform.kv);
  else if (env.UPSTASH_REDIS_REST_URL && env.UPSTASH_REDIS_REST_TOKEN)
    store = new UpstashStore({ url: env.UPSTASH_REDIS_REST_URL, token: env.UPSTASH_REDIS_REST_TOKEN, fetch: fetchImpl });
  else if (platform.store) store = platform.store;
  else store = new MemoryStore(platform.now);

  const mailer = createMailer(
    {
      provider: (env.EMAIL_PROVIDER ?? 'console').trim(),
      from: env.EMAIL_FROM?.trim() || 'Formwork <orders@formwork.example>',
      replyTo: env.EMAIL_REPLY_TO?.trim() || config.supportEmail,
      apiKey: env.EMAIL_API_KEY?.trim(),
      webhookUrl: env.EMAIL_WEBHOOK_URL?.trim(),
      webhookSecret: env.EMAIL_WEBHOOK_SECRET?.trim(),
    },
    fetchImpl,
  );

  let assets: AssetSource;
  const source = (env.ASSET_SOURCE ?? (platform.r2 ? 'r2' : 'github')).trim();
  if (source === 'r2') {
    if (!platform.r2) throw new ConfigError('ASSET_SOURCE=r2 needs an R2 bucket binding named TEMPLATES_BUCKET');
    assets = new R2Source(platform.r2, env.R2_PREFIX ?? '');
  } else if (source === 'github') {
    const problems: string[] = [];
    const token = required(env, 'GITHUB_TOKEN', problems);
    const repo = required(env, 'GITHUB_RELEASES_REPO', problems);
    if (problems.length) throw new ConfigError(`ASSET_SOURCE=github:\n - ${problems.join('\n - ')}`);
    assets = new GitHubReleaseSource({
      repo,
      token,
      tag: env.GITHUB_RELEASE_TAG?.trim() || 'latest',
      apiBase: env.GITHUB_API_BASE || undefined,
      fetch: fetchImpl,
    });
  } else if (platform.assets && source === platform.assets.name) {
    assets = platform.assets;
  } else {
    throw new ConfigError(`Unknown ASSET_SOURCE "${source}" (use github, r2${platform.assets ? ` or ${platform.assets.name}` : ''})`);
  }

  return createApp({ config, stripe, store, mailer, assets, now: platform.now, log: platform.log });
}
