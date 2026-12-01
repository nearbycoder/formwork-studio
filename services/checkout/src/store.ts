/**
 * Key–value persistence for checkouts, orders and licence lookups.
 *
 * Adapters:
 *  - MemoryStore   tests and local development
 *  - KVStore       Cloudflare Workers KV (binding)
 *  - UpstashStore  Upstash Redis REST API — works from Vercel, Netlify, Deno Deploy, etc.
 *
 * The service only needs get/put/delete with TTLs, so any key–value store works.
 */
import { boundFetch } from './crypto.ts';

export interface PutOptions {
  ttlSeconds?: number;
}

export interface Store {
  readonly name: string;
  get<T>(key: string): Promise<T | null>;
  put(key: string, value: unknown, options?: PutOptions): Promise<void>;
  delete(key: string): Promise<void>;
}

export class MemoryStore implements Store {
  readonly name = 'memory';
  #data = new Map<string, { value: string; expires: number | null }>();
  #now: () => number;

  constructor(now: () => number = Date.now) {
    this.#now = now;
  }

  async get<T>(key: string): Promise<T | null> {
    const entry = this.#data.get(key);
    if (!entry) return null;
    if (entry.expires !== null && entry.expires <= this.#now()) {
      this.#data.delete(key);
      return null;
    }
    return JSON.parse(entry.value) as T;
  }

  async put(key: string, value: unknown, options?: PutOptions): Promise<void> {
    const expires = options?.ttlSeconds ? this.#now() + options.ttlSeconds * 1000 : null;
    this.#data.set(key, { value: JSON.stringify(value), expires });
  }

  async delete(key: string): Promise<void> {
    this.#data.delete(key);
  }

  /** Test helper. */
  keys(): string[] {
    return [...this.#data.keys()];
  }
}

/** The subset of the Workers KV binding API we use. */
export interface KVNamespaceLike {
  get(key: string, type: 'json'): Promise<unknown>;
  put(key: string, value: string, options?: { expirationTtl?: number }): Promise<void>;
  delete(key: string): Promise<void>;
}

export class KVStore implements Store {
  readonly name = 'cloudflare-kv';
  #kv: KVNamespaceLike;

  constructor(kv: KVNamespaceLike) {
    this.#kv = kv;
  }

  async get<T>(key: string): Promise<T | null> {
    return ((await this.#kv.get(key, 'json')) as T | null) ?? null;
  }

  async put(key: string, value: unknown, options?: PutOptions): Promise<void> {
    // Workers KV requires a TTL of at least 60 seconds.
    const expirationTtl = options?.ttlSeconds ? Math.max(60, Math.ceil(options.ttlSeconds)) : undefined;
    await this.#kv.put(key, JSON.stringify(value), expirationTtl ? { expirationTtl } : undefined);
  }

  async delete(key: string): Promise<void> {
    await this.#kv.delete(key);
  }
}

export class UpstashStore implements Store {
  readonly name = 'upstash-redis';
  #url: string;
  #token: string;
  #fetch: typeof fetch;

  constructor(options: { url: string; token: string; fetch?: typeof fetch }) {
    this.#url = options.url.replace(/\/+$/, '');
    this.#token = options.token;
    this.#fetch = boundFetch(options.fetch);
  }

  async #command<T>(command: (string | number)[]): Promise<T> {
    const response = await this.#fetch(this.#url, {
      method: 'POST',
      headers: { Authorization: `Bearer ${this.#token}`, 'Content-Type': 'application/json' },
      body: JSON.stringify(command),
    });
    const data = (await response.json()) as { result?: T; error?: string };
    if (!response.ok || data.error) throw new Error(`Upstash error: ${data.error ?? response.status}`);
    return data.result as T;
  }

  async get<T>(key: string): Promise<T | null> {
    const raw = await this.#command<string | null>(['GET', key]);
    return raw === null ? null : (JSON.parse(raw) as T);
  }

  async put(key: string, value: unknown, options?: PutOptions): Promise<void> {
    const command: (string | number)[] = ['SET', key, JSON.stringify(value)];
    if (options?.ttlSeconds) command.push('EX', Math.ceil(options.ttlSeconds));
    await this.#command(command);
  }

  async delete(key: string): Promise<void> {
    await this.#command(['DEL', key]);
  }
}
