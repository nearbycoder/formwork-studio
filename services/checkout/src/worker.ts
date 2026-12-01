/**
 * Cloudflare Workers entry point (also runs on any runtime that supports the
 * `export default { fetch }` module format, e.g. Deno, Bun).
 *
 * Bindings: ORDERS (KV namespace, required on Workers), TEMPLATES_BUCKET (R2, optional).
 * Secrets/vars: see PAYMENTS.md.
 */
import { buildApp, ConfigError, type EnvVars } from './config.ts';
import type { KVNamespaceLike } from './store.ts';
import type { R2BucketLike } from './assets.ts';

interface Env extends EnvVars {
  ORDERS?: KVNamespaceLike & never;
  TEMPLATES_BUCKET?: R2BucketLike & never;
}

let cached: { env: unknown; app: ReturnType<typeof buildApp> } | undefined;

function getApp(env: Env) {
  if (!cached || cached.env !== env) {
    const { ORDERS, TEMPLATES_BUCKET, ...vars } = env as Record<string, unknown>;
    const strings = Object.fromEntries(Object.entries(vars).filter(([, v]) => typeof v === 'string')) as EnvVars;
    cached = {
      env,
      app: buildApp(strings, { kv: ORDERS as KVNamespaceLike | undefined, r2: TEMPLATES_BUCKET as R2BucketLike | undefined }),
    };
  }
  return cached.app;
}

export default {
  async fetch(request: Request, env: Env): Promise<Response> {
    try {
      return await getApp(env).fetch(request);
    } catch (err) {
      if (err instanceof ConfigError) {
        console.error(err.message);
        return new Response(JSON.stringify({ error: { code: 'misconfigured', message: 'Checkout is not configured.' } }), {
          status: 503,
          headers: { 'Content-Type': 'application/json', 'Cache-Control': 'no-store' },
        });
      }
      throw err;
    }
  },
};
