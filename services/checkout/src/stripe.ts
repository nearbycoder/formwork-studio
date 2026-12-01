/**
 * Minimal Stripe REST client over fetch() plus webhook signature handling.
 *
 * Using the REST API directly keeps the service dependency-free and portable
 * across Workers, Node, Deno and Bun. The API version is pinned so payloads
 * don't change underneath us; create the webhook endpoint with the same version.
 */
import { boundFetch, hmacSha256, toHex, fromHex, timingSafeEqual } from './crypto.ts';

export const STRIPE_API_VERSION = '2026-09-30.endive';

export interface StripeClientOptions {
  secretKey: string;
  apiBase?: string;
  apiVersion?: string;
  fetch?: typeof fetch;
}

export class StripeError extends Error {
  status: number;
  type: string | undefined;
  code: string | undefined;
  constructor(message: string, status: number, type?: string, code?: string) {
    super(message);
    this.name = 'StripeError';
    this.status = status;
    this.type = type;
    this.code = code;
  }
}

/** Encode nested params the way Stripe expects: metadata[item]=x, a[0]=y. */
export function formEncode(params: Record<string, unknown>, prefix = '', out = new URLSearchParams()): URLSearchParams {
  for (const [key, value] of Object.entries(params)) {
    if (value === undefined || value === null) continue;
    const name = prefix ? `${prefix}[${key}]` : key;
    if (Array.isArray(value)) {
      value.forEach((v, i) => {
        if (v !== null && typeof v === 'object') formEncode(v as Record<string, unknown>, `${name}[${i}]`, out);
        else out.append(`${name}[${i}]`, String(v));
      });
    } else if (typeof value === 'object') {
      formEncode(value as Record<string, unknown>, name, out);
    } else {
      out.append(name, String(value));
    }
  }
  return out;
}

export interface PaymentIntent {
  id: string;
  object: 'payment_intent';
  amount: number;
  amount_received: number;
  currency: string;
  status: 'requires_payment_method' | 'requires_confirmation' | 'requires_action' | 'processing' | 'requires_capture' | 'canceled' | 'succeeded';
  client_secret: string | null;
  livemode: boolean;
  metadata: Record<string, string>;
  receipt_email: string | null;
  latest_charge: string | { id: string } | null;
  created: number;
}

export interface Charge {
  id: string;
  object: 'charge';
  amount: number;
  amount_refunded: number;
  refunded: boolean;
  payment_intent: string | null;
}

export interface Dispute {
  id: string;
  object: 'dispute';
  charge: string;
  payment_intent: string | null;
  status: string;
}

export interface StripeEvent<T = unknown> {
  id: string;
  object: 'event';
  type: string;
  api_version: string | null;
  created: number;
  livemode: boolean;
  data: { object: T };
}

export class StripeClient {
  #secretKey: string;
  #apiBase: string;
  #apiVersion: string;
  #fetch: typeof fetch;

  constructor(options: StripeClientOptions) {
    this.#secretKey = options.secretKey;
    this.#apiBase = (options.apiBase ?? 'https://api.stripe.com').replace(/\/+$/, '');
    this.#apiVersion = options.apiVersion ?? STRIPE_API_VERSION;
    this.#fetch = boundFetch(options.fetch);
  }

  get livemode(): boolean {
    return this.#secretKey.startsWith('sk_live_') || this.#secretKey.startsWith('rk_live_');
  }

  async request<T>(method: 'GET' | 'POST', path: string, params?: Record<string, unknown>, idempotencyKey?: string): Promise<T> {
    const body = params && method === 'POST' ? formEncode(params).toString() : undefined;
    const query = params && method === 'GET' ? `?${formEncode(params).toString()}` : '';
    const headers: Record<string, string> = {
      Authorization: `Bearer ${this.#secretKey}`,
      'Stripe-Version': this.#apiVersion,
      'User-Agent': 'formwork-checkout/1.0',
    };
    if (body !== undefined) headers['Content-Type'] = 'application/x-www-form-urlencoded';
    if (idempotencyKey) headers['Idempotency-Key'] = idempotencyKey;

    let response: Response | undefined;
    let lastError: unknown;
    // Retry network errors and 5xx/429 a couple of times (safe: POSTs carry an idempotency key).
    for (let attempt = 0; attempt < 3; attempt++) {
      try {
        response = await this.#fetch(`${this.#apiBase}${path}${query}`, { method, headers, body });
        if (response.status < 500 && response.status !== 429) break;
      } catch (err) {
        lastError = err;
        response = undefined;
      }
      if (method === 'POST' && !idempotencyKey) break;
      await new Promise((r) => setTimeout(r, 200 * 2 ** attempt));
    }
    if (!response) throw new StripeError(`Stripe request failed: ${String(lastError)}`, 503, 'api_connection_error');
    const data = (await response.json().catch(() => ({}))) as { error?: { message?: string; type?: string; code?: string } };
    if (!response.ok) {
      throw new StripeError(data.error?.message ?? `Stripe error ${response.status}`, response.status, data.error?.type, data.error?.code);
    }
    return data as T;
  }

  createPaymentIntent(params: Record<string, unknown>, idempotencyKey: string): Promise<PaymentIntent> {
    return this.request<PaymentIntent>('POST', '/v1/payment_intents', params, idempotencyKey);
  }

  retrievePaymentIntent(id: string): Promise<PaymentIntent> {
    return this.request<PaymentIntent>('GET', `/v1/payment_intents/${encodeURIComponent(id)}`);
  }
}

export type SignatureCheck = { ok: true; timestamp: number } | { ok: false; reason: string };

/**
 * Verify a `Stripe-Signature` header (t=…,v1=…) against the raw request body.
 * https://docs.stripe.com/webhooks#verify-manually
 */
export async function verifyStripeSignature(
  payload: string,
  header: string | null,
  secret: string,
  toleranceSeconds = 300,
  nowSeconds = Math.floor(Date.now() / 1000),
): Promise<SignatureCheck> {
  if (!header) return { ok: false, reason: 'missing Stripe-Signature header' };
  let timestamp: number | undefined;
  const signatures: string[] = [];
  for (const part of header.split(',')) {
    const [k, v] = part.split('=', 2).map((s) => s?.trim());
    if (k === 't' && v) timestamp = Number(v);
    if (k === 'v1' && v) signatures.push(v);
  }
  if (!timestamp || !Number.isFinite(timestamp)) return { ok: false, reason: 'malformed header (no timestamp)' };
  if (signatures.length === 0) return { ok: false, reason: 'no v1 signature' };
  if (Math.abs(nowSeconds - timestamp) > toleranceSeconds) return { ok: false, reason: 'timestamp outside tolerance' };
  const expected = await hmacSha256(secret, `${timestamp}.${payload}`);
  const match = signatures.some((sig) => {
    const bytes = fromHex(sig);
    return bytes !== null && timingSafeEqual(bytes, expected);
  });
  return match ? { ok: true, timestamp } : { ok: false, reason: 'signature mismatch' };
}

/** Produce a valid Stripe-Signature header (used by tests and the local webhook sender). */
export async function signStripePayload(payload: string, secret: string, timestamp = Math.floor(Date.now() / 1000)): Promise<string> {
  const signature = toHex(await hmacSha256(secret, `${timestamp}.${payload}`));
  return `t=${timestamp},v1=${signature}`;
}
