/**
 * Signed download tokens and deterministic licence identifiers.
 *
 * Download token:  base64url(JSON claims) "." base64url(HMAC-SHA256("download:" + payload))
 * Licence ID:      "FWL-" + 4×4 Crockford base32 chars of HMAC("license:" + PaymentIntent id)
 *
 * Licence IDs are derived from the PaymentIntent, so the webhook and the
 * order-status endpoint always agree on the same ID without coordination.
 */
import { base64url, base64urlDecode, crockford, hmacSha256, timingSafeEqual, utf8 } from './crypto.ts';

export interface DownloadClaims {
  /** token format version */
  v: 1;
  /** licence id */
  lid: string;
  /** template id of the file (e.g. "precedent") */
  f: string;
  /** expiry, unix seconds */
  exp: number;
}

export type TokenCheck =
  | { ok: true; claims: DownloadClaims }
  | { ok: false; reason: 'malformed' | 'signature' | 'expired' };

export async function signDownloadToken(secret: string, claims: DownloadClaims): Promise<string> {
  const payload = base64url(utf8(JSON.stringify(claims)));
  const signature = base64url(await hmacSha256(secret, `download:${payload}`));
  return `${payload}.${signature}`;
}

export async function verifyDownloadToken(secret: string, token: string, nowSeconds: number): Promise<TokenCheck> {
  const parts = token.split('.');
  if (parts.length !== 2 || !parts[0] || !parts[1]) return { ok: false, reason: 'malformed' };
  const [payload, signature] = parts as [string, string];
  const given = base64urlDecode(signature);
  if (!given) return { ok: false, reason: 'malformed' };
  const expected = await hmacSha256(secret, `download:${payload}`);
  if (!timingSafeEqual(given, expected)) return { ok: false, reason: 'signature' };
  const raw = base64urlDecode(payload);
  if (!raw) return { ok: false, reason: 'malformed' };
  let claims: DownloadClaims;
  try {
    claims = JSON.parse(new TextDecoder().decode(raw)) as DownloadClaims;
  } catch {
    return { ok: false, reason: 'malformed' };
  }
  if (claims.v !== 1 || typeof claims.lid !== 'string' || typeof claims.f !== 'string' || typeof claims.exp !== 'number') {
    return { ok: false, reason: 'malformed' };
  }
  if (claims.exp <= nowSeconds) return { ok: false, reason: 'expired' };
  return { ok: true, claims };
}

export async function deriveLicenseId(secret: string, paymentIntentId: string): Promise<string> {
  const code = crockford(await hmacSha256(secret, `license:${paymentIntentId}`), 16);
  return `FWL-${code.slice(0, 4)}-${code.slice(4, 8)}-${code.slice(8, 12)}-${code.slice(12, 16)}`;
}

export async function deriveOrderNumber(secret: string, paymentIntentId: string): Promise<string> {
  return `FW-${crockford(await hmacSha256(secret, `order:${paymentIntentId}`), 8)}`;
}

/** Normalise user-typed licence IDs: case, spaces, dashes and look-alike characters (O→0, I/L→1). */
export function normalizeLicenseId(input: string): string {
  const body = input
    .toUpperCase()
    .replace(/[\s_]/g, '')
    .replace(/^FWL-?/, '')
    .replace(/-/g, '')
    .replace(/O/g, '0')
    .replace(/[IL]/g, '1');
  if (!/^[0-9A-HJKMNP-TV-Z]{16}$/.test(body)) return input.trim().toUpperCase();
  return `FWL-${body.slice(0, 4)}-${body.slice(4, 8)}-${body.slice(8, 12)}-${body.slice(12, 16)}`;
}
