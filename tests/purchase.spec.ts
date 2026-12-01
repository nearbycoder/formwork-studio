/**
 * End-to-end purchase & delivery, in a real browser, against mocks:
 * store buy screen → Payment Element (Stripe.js test double) → /api/checkout (stripe-mock)
 * → redirect → signed payment_intent.succeeded webhook → receipt, licence ID and
 * signed download → zip contents → re-download page → refund revokes access.
 */
import { test, expect, type Page } from '@playwright/test';
import { readFileSync } from 'node:fs';
import path from 'node:path';
import { unzipSync } from 'fflate';
import { startStack, sendWebhook, succeededIntent, STORE, ROOT } from './e2e/stack';

const BUYER = 'e2e.buyer@example.com';
const mockStripe = readFileSync(path.join(ROOT, 'tests', 'e2e', 'mock-stripe.js'), 'utf8');
let stack: Awaited<ReturnType<typeof startStack>>;

test.describe.configure({ mode: 'serial' });

test.beforeAll(async () => {
  test.setTimeout(180_000);
  stack = await startStack();
});
test.afterAll(async () => {
  await stack?.stop();
});

async function routeStripe(page: Page) {
  await page.route('https://js.stripe.com/**', (route) =>
    route.fulfill({ status: 200, contentType: 'text/javascript', body: mockStripe }),
  );
}

async function buy(page: Page, item: string, license: 'single' | 'unlimited', card = '4242 4242 4242 4242') {
  await routeStripe(page);
  await page.goto(`${STORE}checkout/?item=${item}&license=${license}`);
  await expect(page.getByRole('note').filter({ hasText: 'Test mode' })).toBeVisible();
  await expect(page.getByTestId('mock-payment-element')).toBeVisible();
  await page.getByLabel('Email for your receipt and licence').fill(BUYER);
  await page.getByTestId('mock-card').fill(card);
  await page.getByRole('checkbox', { name: /I agree to the terms of sale/ }).check();
}

let licenseId = '';
let paymentIntent = '';

test('buy screen: test-mode banner, live prices, Stripe Elements wiring', async ({ page }) => {
  await buy(page, 'precedent', 'single');
  await expect(page.locator('[data-total]')).toHaveText('$79.00');
  await page.getByRole('radio', { name: /Unlimited/ }).check();
  await expect(page.locator('[data-total]')).toHaveText('$199.00');
  await expect(page.getByRole('button', { name: 'Pay $199.00' })).toBeEnabled();
  await page.getByRole('radio', { name: /Single-site/ }).check();
  await expect(page).toHaveURL(/item=precedent&license=single/);
  const calls = await page.evaluate(() => (window as unknown as { __stripeMock: { calls: unknown[][] } }).__stripeMock.calls);
  const elementsOptions = calls.find((c) => c[0] === 'elements')?.[1] as { mode: string; currency: string; amount: number };
  expect(elementsOptions).toMatchObject({ mode: 'payment', currency: 'usd', amount: 7900 });
  expect(calls.some((c) => c[0] === 'update' && (c[1] as { amount?: number }).amount === 19900)).toBe(true);
});

test('validation: email, terms and an incomplete card are caught before paying', async ({ page }) => {
  await routeStripe(page);
  await page.goto(`${STORE}checkout/?item=hearth&license=single`);
  await expect(page.getByTestId('mock-payment-element')).toBeVisible();
  await page.getByRole('button', { name: /^Pay / }).click();
  await expect(page.getByRole('alert')).toContainText('valid email');
  await page.getByLabel('Email for your receipt and licence').fill(BUYER);
  await page.getByRole('button', { name: /^Pay / }).click();
  await expect(page.getByRole('alert')).toContainText('accept the terms');
  await page.getByRole('checkbox', { name: /I agree/ }).check();
  await page.getByRole('button', { name: /^Pay / }).click();
  await expect(page.getByRole('alert')).toContainText('incomplete');
});

test('a declined card shows the error and stays on the buy screen', async ({ page }) => {
  await buy(page, 'datum', 'single', '4000 0000 0000 0002');
  await page.getByRole('button', { name: 'Pay $69.00' }).click();
  await expect(page.getByRole('alert')).toContainText('Your card was declined.');
  await expect(page).toHaveURL(/\/checkout\/\?/);
});

test('successful purchase → receipt, licence ID, signed download of the real zip', async ({ page }) => {
  test.skip(!stack.zips.includes('formwork-precedent-1.0.0.zip'), 'run scripts/package-templates.mjs first');
  await buy(page, 'precedent', 'single');
  await page.screenshot({ path: path.join(ROOT, 'test-results', 'e2e-buy-screen.png'), fullPage: true });
  await page.getByRole('button', { name: 'Pay $79.00' }).click();
  await page.waitForURL(/\/checkout\/complete\/\?payment_intent=pi_/);
  paymentIntent = new URL(page.url()).searchParams.get('payment_intent')!;
  // stripe-mock never marks intents as succeeded, so the page waits for the webhook.
  await expect(page.locator('[data-complete]')).toContainText('Confirming your payment');

  const res = await sendWebhook('payment_intent.succeeded', succeededIntent(paymentIntent, 'precedent', 'single', BUYER, 7900));
  expect(res.status).toBe(200);

  const receipt = page.locator('.order');
  await expect(receipt).toBeVisible({ timeout: 15_000 });
  await expect(receipt.getByRole('heading', { name: 'Precedent' })).toBeVisible();
  await expect(receipt).toContainText('Single-site licence');
  await expect(receipt).toContainText('$79.00');
  await expect(receipt).toContainText('Test mode — no real payment was taken.');
  licenseId = (await receipt.locator('[data-field="licenseId"]').textContent())!;
  await page.screenshot({ path: path.join(ROOT, 'test-results', 'e2e-receipt.png'), fullPage: true });
  expect(licenseId).toMatch(/^FWL-[0-9A-Z]{4}-[0-9A-Z]{4}-[0-9A-Z]{4}-[0-9A-Z]{4}$/);

  // Receipt email with the same licence.
  const email = stack.emails.find((e) => e.to === BUYER && e.text.includes(licenseId));
  expect(email, 'receipt email sent').toBeTruthy();
  expect(email!.subject).toMatch(/Your Precedent download/);

  // Download the zip through the signed link and inspect it.
  const [download] = await Promise.all([page.waitForEvent('download'), receipt.getByRole('link', { name: /Download Precedent 1\.0\.0/ }).click()]);
  expect(download.suggestedFilename()).toBe('formwork-precedent-1.0.0.zip');
  const saved = path.join(ROOT, 'test-results', 'e2e-precedent.zip');
  await download.saveAs(saved);
  const files = Object.keys(unzipSync(new Uint8Array(readFileSync(saved))));
  for (const f of ['package.json', 'package-lock.json', 'README.md', 'CUSTOMIZING.md', 'DEPLOY.md', 'LICENSE.md', 'LICENSE-TERMS.md', 'src/site.config.ts']) {
    expect(files, `zip contains ${f}`).toContain(`precedent/${f}`);
  }
  expect(files.some((f) => f.includes('node_modules/'))).toBe(false);
});

test('re-download page: licence ID + email gives fresh links; email-only sends them', async ({ page }) => {
  test.skip(!licenseId, 'depends on the purchase test');
  await page.goto(`${STORE}downloads/?license=${encodeURIComponent(licenseId)}`);
  await expect(page.getByLabel('Licence ID')).toHaveValue(licenseId);
  await page.getByLabel('Email used at checkout').first().fill(BUYER.toUpperCase());
  await page.getByRole('button', { name: 'Get download links' }).click();
  const result = page.locator('[data-result] .order');
  await expect(result).toBeVisible();
  await expect(result.locator('[data-field="licenseId"]')).toHaveText(licenseId);
  const [download] = await Promise.all([page.waitForEvent('download'), result.getByRole('link', { name: /Download Precedent/ }).click()]);
  expect(download.suggestedFilename()).toBe('formwork-precedent-1.0.0.zip');

  const before = stack.emails.length;
  await page.locator('#r-email-only').fill(BUYER);
  await page.getByRole('button', { name: 'Email my links' }).click();
  await expect(page.locator('[data-sent]')).toContainText('If that email address has purchases');
  await expect.poll(() => stack.emails.length).toBe(before + 1);
  expect(stack.emails.at(-1)!.text).toContain(licenseId);

  await page.locator('#r-email').fill('wrong@example.com');
  await page.getByRole('button', { name: 'Get download links' }).click();
  await expect(page.locator('form[data-recover="license"] [data-error]')).toContainText("couldn't find a purchase");
});

test('the Collection delivers every template', async ({ page }) => {
  const catalog = JSON.parse(readFileSync(path.join(ROOT, 'catalog', 'catalog.json'), 'utf8')) as {
    items: { id: string; kind: string; name: string; version: string; prices: { single: number; unlimited: number } }[];
  };
  const templates = catalog.items.filter((i) => i.kind === 'template');
  const amount = catalog.items.find((i) => i.kind === 'bundle')!.prices.unlimited;
  const needed = templates.map((t) => `formwork-${t.id}-${t.version}.zip`);
  test.skip(!needed.every((z) => stack.zips.includes(z)), `all ${templates.length} zips must be packaged`);
  await buy(page, 'collection', 'unlimited');
  await page.getByRole('button', { name: `Pay $${(amount / 100).toFixed(2)}` }).click();
  await page.waitForURL(/\/checkout\/complete\//);
  const pi = new URL(page.url()).searchParams.get('payment_intent')!;
  expect((await sendWebhook('payment_intent.succeeded', succeededIntent(pi, 'collection', 'unlimited', BUYER, amount))).status).toBe(200);
  const receipt = page.locator('.order');
  await expect(receipt).toBeVisible({ timeout: 15_000 });
  await expect(receipt).toContainText(`Unlimited licence — all ${templates.length} templates`);
  for (const t of templates) {
    await expect(receipt.getByRole('link', { name: `Download ${t.name} ${t.version}` })).toBeVisible();
  }
  const last = templates.at(-1)!;
  const [download] = await Promise.all([page.waitForEvent('download'), receipt.getByRole('link', { name: `Download ${last.name} ${last.version}` }).click()]);
  expect(download.suggestedFilename()).toBe(`formwork-${last.id}-${last.version}.zip`);
});

test('a refund revokes the licence everywhere', async ({ page, request }) => {
  test.skip(!paymentIntent, 'depends on the purchase test');
  const res = await sendWebhook('charge.refunded', { id: 'ch_e2e', object: 'charge', amount: 7900, amount_refunded: 7900, refunded: true, payment_intent: paymentIntent });
  expect(res.status).toBe(200);
  await page.goto(`${STORE}downloads/?license=${encodeURIComponent(licenseId)}`);
  await page.locator('#r-email').fill(BUYER);
  await page.getByRole('button', { name: 'Get download links' }).click();
  await expect(page.locator('form[data-recover="license"] [data-error]')).toContainText('no longer active');
  const api = await request.post('http://127.0.0.1:4920/api/recover', { data: { email: BUYER, licenseId } });
  expect(api.status()).toBe(403);
});
