# Payments & delivery

How Formwork takes payment and delivers template zips — and exactly what to set up
to go live. The store itself is static (GitHub Pages); everything that needs secrets
runs in a small, host-agnostic serverless function in [`services/checkout/`](services/checkout/).

> **Status:** built and tested end-to-end against `stripe-mock`, a mock private
> GitHub release host and fabricated, correctly signed Stripe webhooks — in Node and
> inside Cloudflare's `workerd` runtime. **Nothing is deployed, no Stripe or hosting
> account has been created, and no tokens exist.** The live store runs in *preview*
> mode (buying disabled) until you complete the [go-live checklist](#go-live-checklist).

---

## 1. Architecture

```
 Buyer's browser                     Checkout service (Worker)                Third parties
 ───────────────                     ─────────────────────────                ─────────────
 Store (GitHub Pages, static)
  /checkout/  Payment Element ──(1)─▶ POST /api/checkout ──────────(2)──────▶ Stripe: create PaymentIntent
     │  stripe.confirmPayment ─────────────────────────────────────(3)──────▶ Stripe (card, 3DS, wallets)
     ▼  redirect
  /checkout/complete/ ──────────(5)─▶ GET /api/orders/:pi ◀─────────(4)────── Stripe webhook: payment_intent.succeeded
     │  receipt + licence ID          ├─ verify signature, fulfil once        (signed, retried by Stripe)
     │  signed download link          ├─ store order in KV
     ▼                                └─ send receipt email ──────(6)──────▶ Email provider (pluggable)
  click download ───────────────(7)─▶ GET /api/download?token=…
                                       └─ verify token + licence ─(8)──────▶ PRIVATE GitHub release asset
                                          stream zip back ◀──────────────── (scoped read-only token)
  /downloads/ (re-download) ────(9)─▶ POST /api/recover
```

1. The buy screen collects the email and payment details with Stripe's **Payment
   Element** (deferred-intent flow, our own design via the Appearance API). Card
   data goes straight to Stripe.
2. The service creates the PaymentIntent **at the catalog price** — the browser never
   sends an amount. Prices live in [`catalog/catalog.json`](catalog/catalog.json), the
   same file the store displays from.
3. `stripe.confirmPayment()` completes payment (incl. 3-D Secure) and Stripe redirects
   to `/checkout/complete/`.
4. Stripe calls the webhook. The service verifies the `Stripe-Signature`, ignores
   replays, and **fulfils exactly once**: it derives the order number and licence ID,
   saves the order and sends the receipt email.
5. The complete page polls `/api/orders/:pi` (authorised by the PaymentIntent's client
   secret). If the webhook is slow, this endpoint confirms with Stripe and fulfils
   itself — fulfilment is idempotent, so whichever arrives first wins.
6. The receipt email contains the licence ID, links valid for 72 h and a link to the
   re-download page.
7. Download links are **signed, expiring tokens** (HMAC-SHA256, 24 h on the receipt
   page). Every download re-checks the licence, so refunds and disputes revoke links
   that were already issued.
8. Zips are **never public**: the service fetches them from a release on a private
   GitHub repository with a fine-grained token that can only read that repository,
   follows GitHub's redirect to short-lived storage **without** forwarding the token,
   and streams the file to the buyer.
9. Buyers recover purchases with *email + licence ID* (instant fresh links) or *email
   only* (links are emailed; the response never reveals whether an address has
   purchases).

### Endpoints

| Method | Path | Purpose |
| --- | --- | --- |
| `GET` | `/api/health` | Liveness; reports mode and adapters |
| `GET` | `/api/catalog` | Public catalog (ids, names, prices) |
| `POST` | `/api/checkout` | `{item, license, email}` → `{clientSecret, paymentIntentId, amount…}` |
| `GET` | `/api/orders/:pi?client_secret=…` | Order status → receipt, licence, signed links |
| `POST` | `/api/webhooks/stripe` | Stripe webhooks |
| `GET` | `/api/download?token=…` | Stream a purchased zip |
| `POST` | `/api/recover` | `{email, licenseId?}` → links, or emailed links |

### Webhook events

Enable these on the endpoint `https://<your-checkout-host>/api/webhooks/stripe`:

| Event | Effect |
| --- | --- |
| `payment_intent.succeeded` | Create order + licence, send receipt email |
| `payment_intent.payment_failed` | Logged only |
| `charge.refunded` | Full refund → licence revoked (downloads stop) |
| `charge.dispute.created` | Downloads paused |
| `charge.dispute.closed` | Won → reinstated; lost → revoked |

Create the endpoint with API version **`2026-09-30.endive`** — the version the service
pins in `Stripe-Version` and that the store's Stripe.js (`js.stripe.com/endive`) matches.

### Security model

- **Prices are server-side.** Item and licence are validated against the catalog; the
  amount comes from the catalog. A fulfilled PaymentIntent whose amount or currency
  doesn't match is held as `review` and nothing is delivered.
- **Webhooks** are verified with HMAC-SHA256 over the raw body, a 5-minute timestamp
  tolerance and constant-time comparison; event IDs are de-duplicated for 30 days.
  If sending the receipt email fails, the service returns 500 so Stripe retries.
- **Order status** requires the PaymentIntent's client secret (stored only as a SHA-256
  hash).
- **Download tokens** are HMAC-signed `{licence, file, expiry}` claims; licence status is
  checked on every download; a per-licence daily cap (default 25) limits link sharing.
- **Licence IDs** (`FWL-XXXX-XXXX-XXXX-XXXX`, Crockford base32) are derived from the
  PaymentIntent with `SIGNING_SECRET`, so both fulfilment paths agree without locking.
- **CORS** allows only the store's origin. Responses are `no-store`, `nosniff`,
  `no-referrer`. Request bodies are size-limited. Rate limits (best effort, in KV):
  checkout 30/h per IP, recovery 10/h per IP and 5/h per email.
- **No card data** ever reaches the service; secrets live only in the host's secret store.

---

## 2. Environment variables

Secrets are marked 🔒 — set them with your host's secret mechanism
(`wrangler secret`, Vercel/Netlify env encryption…), never in `wrangler.jsonc` or git.

| Variable | Required | Example / default | Purpose |
| --- | --- | --- | --- |
| `STRIPE_SECRET_KEY` 🔒 | ✓ | `rk_live_…` / `sk_test_…` | API key. A **restricted key** with *PaymentIntents: Write* is all the service needs |
| `STRIPE_WEBHOOK_SECRET` 🔒 | ✓ | `whsec_…` | Signing secret of the webhook endpoint |
| `SIGNING_SECRET` 🔒 | ✓ | 48+ random chars (`openssl rand -base64 48`) | Signs download tokens, derives licence IDs |
| `PUBLIC_STORE_URL` | ✓ | `https://nearbycoder.github.io/formwork/` | Store URL (links in emails; default CORS origin) |
| `ALLOWED_ORIGINS` | | origin of `PUBLIC_STORE_URL` | Comma-separated browser origins allowed to call the API |
| `PUBLIC_API_URL` | | request origin | Public URL of this service, if behind a proxy |
| `ASSET_SOURCE` | | `github` | `github`, `r2`, or `directory` (Node only) |
| `GITHUB_RELEASES_REPO` | for `github` | `nearbycoder/formwork-studio` | Private repo holding the release |
| `GITHUB_RELEASE_TAG` | | `latest` | Release tag to serve |
| `GITHUB_TOKEN` 🔒 | for `github` | `github_pat_…` | Fine-grained token: **only that repo, Contents: read-only** |
| `GITHUB_API_BASE` | | `https://api.github.com` | Override for tests |
| `R2_PREFIX` | | `` | Key prefix when `ASSET_SOURCE=r2` (binding `TEMPLATES_BUCKET`) |
| `ASSET_DIR` | for `directory` | `../../release` | Local folder of zips (Node adapter) |
| `EMAIL_PROVIDER` | | `console` | `console`, `none`, `webhook`, `resend`, `postmark` |
| `EMAIL_FROM` | | `Formwork <orders@yourdomain.com>` | Sender (must be verified with your provider) |
| `EMAIL_REPLY_TO` | | `SUPPORT_EMAIL` | Reply-to address |
| `EMAIL_API_KEY` 🔒 | for resend/postmark | | Provider API key / server token |
| `EMAIL_WEBHOOK_URL` | for `webhook` | | Any HTTPS endpoint (Zapier, Make, n8n, your mailer) |
| `EMAIL_WEBHOOK_SECRET` 🔒 | | | Sent as `Authorization: Bearer …` to the webhook |
| `SUPPORT_EMAIL` | | | Shown in receipts |
| `DOWNLOAD_TTL_SECONDS` | | `86400` | Link lifetime on the receipt / re-download pages |
| `EMAIL_LINK_TTL_SECONDS` | | `259200` | Link lifetime inside emails |
| `MAX_DOWNLOADS_PER_DAY` | | `25` | Per-licence download cap |
| `STRIPE_API_BASE` | | `https://api.stripe.com` | Point at `stripe-mock` for tests |
| `STRIPE_API_VERSION` | | `2026-09-30.endive` | Only change together with the webhook endpoint version |
| `UPSTASH_REDIS_REST_URL` / `…_TOKEN` 🔒 | non-Cloudflare hosts | | Persistent store when there is no KV binding |

**Bindings (Cloudflare):** `ORDERS` — KV namespace (required); `TEMPLATES_BUCKET` — R2 bucket (optional).

**Store build variables** (set when building the storefront, e.g. in `scripts/build-pages.mjs`):

| Variable | Example | Effect |
| --- | --- | --- |
| `PUBLIC_CHECKOUT_API` | `https://formwork-checkout.<you>.workers.dev` | Empty → *preview* mode (buying disabled) |
| `PUBLIC_STRIPE_PUBLISHABLE_KEY` | `pk_test_…` → test-mode banner · `pk_live_…` → live | |

---

## 3. Stripe setup

1. **Create the Stripe account** and stay in **test mode** until the end.
2. **Payment methods:** Settings → Payment methods. The Payment Element uses
   *automatic payment methods*, so whatever you enable (cards, Apple Pay, Google Pay,
   Link…) appears automatically. Register the store domain for Apple Pay if you enable it.
3. **Products & prices (optional, for reporting and tax codes):** the service charges
   from the catalog, but mirroring it in Stripe keeps reports readable:

   ```bash
   cd services/checkout
   STRIPE_SECRET_KEY=sk_test_… npm run stripe:setup
   ```

   This creates one product + price per catalog item and licence tier, addressed by
   lookup keys (`precedent_single`, `collection_unlimited`, …). Safe to re-run.
4. **Webhook endpoint:** after deploying the service (§5),

   ```bash
   STRIPE_SECRET_KEY=sk_test_… npm run stripe:setup -- --webhook-url https://<checkout-host>/api/webhooks/stripe
   ```

   prints the endpoint's signing secret → `STRIPE_WEBHOOK_SECRET`. (Or create it in the
   Dashboard with the five events above and API version `2026-09-30.endive`.)
5. **Restricted key:** Developers → API keys → *Create restricted key* with
   **PaymentIntents: Write** (everything else *None*) → `STRIPE_SECRET_KEY`.
6. **Branding & receipts:** set the statement descriptor (e.g. `FORMWORK`), brand colours,
   and optionally enable Stripe's own email receipts (Settings → Emails).
7. **Tax:** decide how you'll handle sales tax / VAT on digital goods **before going live**
   (see the checklist). The service does not calculate tax today.

## 4. Template files (private delivery)

Zips are built by `node scripts/package-templates.mjs --verify` (each archive is unpacked
into a clean folder and must `npm ci && npm run build` before it is accepted) and
attached to a GitHub **release on the private source repository**:

```bash
node scripts/package-templates.mjs --verify
gh release create templates-v1.0.0 release/*.zip release/SHA256SUMS.txt \
  --repo nearbycoder/formwork-studio --title "Templates 1.0.0" --notes "Buyer downloads"
```

Then create the delivery token: GitHub → Settings → Developer settings → **Fine-grained
personal access token** → *Only select repositories*: `formwork-studio` → Repository
permissions: **Contents: Read-only** (nothing else) → set an expiry and a calendar
reminder → store as `GITHUB_TOKEN`. For an even narrower blast radius, put releases in
a separate private repository that contains nothing but zips.

**Alternative:** a private Cloudflare R2 bucket bound as `TEMPLATES_BUCKET`
(`ASSET_SOURCE=r2`); upload the zips with `npx wrangler r2 object put`.

## 5. Deploy the service (one command)

**Cloudflare Workers** (the reference target; the code only uses Web APIs):

```bash
cd services/checkout
npm install
npx wrangler login                    # once
cp .env.example .env.production       # fill in real values
npm run deploy                        # = node scripts/deploy-cloudflare.mjs
```

`npm run deploy` validates `.env.production`, creates the `ORDERS` KV namespace if
needed, writes `wrangler.deploy.jsonc`, uploads the secrets with `wrangler secret bulk`
and runs `wrangler deploy`. `npm run deploy -- --dry-run` does everything except touch
Cloudflare (it bundles the Worker locally) — already verified.

**Other hosts.** `src/app.ts` is a plain `(Request) → Response` handler:

| Host | How |
| --- | --- |
| Any Node host (Fly.io, Render, Railway, VPS) | `node src/node-server.ts` with env vars; set `UPSTASH_REDIS_REST_*` for persistence |
| Deno Deploy / Bun | `export default` from `src/worker.ts` works as-is; use Upstash for storage |
| Vercel / Netlify functions | Wrap `buildApp(process.env).fetch` in a route handler; use Upstash for storage |

## 6. Connect the store

Rebuild and publish the store with the checkout URL and publishable key:

```bash
PUBLIC_CHECKOUT_API=https://formwork-checkout.<you>.workers.dev \
PUBLIC_STRIPE_PUBLISHABLE_KEY=pk_test_… \
node scripts/build-pages.mjs && node scripts/publish-pages.mjs
```

With a `pk_test_` key the store shows a striped **TEST MODE** banner on every page
(card `4242 4242 4242 4242`). With no key it stays in **preview** mode.

## 7. Testing (no accounts needed)

```bash
cd services/checkout && npm test     # 32 tests: unit + integration (stripe-mock) + full flow in workerd
cd ../.. && SITES=none npx playwright test --project=purchase   # browser E2E against the whole stack
```

- **Unit:** tokens, licence IDs, Stripe signature verification (valid / wrong secret /
  stale / tampered / rolled secrets), catalog, config validation, email providers, stores.
- **Integration:** real HTTP to `stripe-mock`; a mock GitHub API that returns a 302 to
  storage which **rejects** requests carrying `Authorization`; a mail catcher; and
  fabricated signed events for success, replay, refund, dispute, underpayment.
- **Workers:** the same flow inside `wrangler dev` (workerd + simulated KV).
- **Browser E2E:** the real buy screen with a Stripe.js test double → redirect →
  signed webhook → receipt, licence and download of the **real packaged zip** →
  re-download page → refund revocation.

Manual poking: run `stripe-mock`, `npm run dev` (Node, port 4920) and send events with
`npm run webhook:send -- payment_intent.succeeded --pi pi_123 --item precedent --email you@example.com --secret whsec_…`.

## 8. Operations

- **Refunds:** issue them in the Stripe Dashboard; the `charge.refunded` webhook
  revokes the licence automatically (partial refunds keep it active).
- **Re-send a receipt:** ask the buyer to use the re-download page (email-only path).
- **Rotate `SIGNING_SECRET`:** outstanding download links stop working; licences and
  orders are unaffected (IDs are stored). Buyers can get new links immediately.
- **Rotate the GitHub token** before it expires (`wrangler secret put GITHUB_TOKEN`).
- **Logs:** structured JSON (`Order fulfilled`, `Download`, `Rejected webhook`,
  `Amount/currency mismatch`…) — visible in Workers Observability.
- **Data held per order:** email, product, licence tier, amount, status, dates. See the
  privacy policy draft.

## Go-live checklist

- [ ] Stripe account, business details, bank account, statement descriptor.
- [ ] **Tax decision** (Stripe Tax, your own registration, or a merchant-of-record) — EU/UK VAT and some US states tax digital goods.
- [ ] Choose the service host (Cloudflare Workers recommended) and deploy with test keys.
- [ ] Private release created; fine-grained read-only `GITHUB_TOKEN` set.
- [ ] Email provider chosen; sending domain verified (SPF/DKIM); `EMAIL_*` set.
- [ ] Webhook endpoint created (version `2026-09-30.endive`, five events).
- [ ] Store rebuilt with `PUBLIC_CHECKOUT_API` + `pk_test_…`; buy a template with `4242…`; refund it; confirm the licence is revoked.
- [ ] Policies reviewed and placeholders replaced (`[SELLER LEGAL NAME]`, `[SUPPORT EMAIL]`, jurisdiction, tax wording).
- [ ] Switch to live keys (`rk_live_…`, live `whsec_…`, `pk_live_…`), redeploy, rebuild the store — the test banner disappears.
- [ ] Make one real low-value purchase, refund it.
