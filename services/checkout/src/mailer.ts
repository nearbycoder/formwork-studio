/**
 * Pluggable email delivery. Pick a provider with EMAIL_PROVIDER:
 *
 *   console   log messages (default in development)
 *   none      send nothing
 *   webhook   POST JSON {from,to,subject,text,html} to EMAIL_WEBHOOK_URL
 *             (Zapier, Make, n8n, your own mail service…)
 *   resend    Resend API            (EMAIL_API_KEY)
 *   postmark  Postmark API          (EMAIL_API_KEY = server token)
 *
 * Adding another provider is one small class implementing `Mailer`.
 */
import { boundFetch } from './crypto.ts';

export interface EmailMessage {
  to: string;
  subject: string;
  text: string;
  html: string;
}

export interface Mailer {
  readonly name: string;
  send(message: EmailMessage): Promise<void>;
}

export interface MailerConfig {
  provider: string;
  from: string;
  replyTo?: string;
  apiKey?: string;
  webhookUrl?: string;
  webhookSecret?: string;
}

export class ConsoleMailer implements Mailer {
  readonly name = 'console';
  readonly sent: EmailMessage[] = [];
  async send(message: EmailMessage): Promise<void> {
    this.sent.push(message);
    console.log(`[email] to=${message.to} subject=${JSON.stringify(message.subject)}\n${message.text}\n`);
  }
}

export class NoopMailer implements Mailer {
  readonly name = 'none';
  async send(): Promise<void> {}
}

async function ensureOk(response: Response, provider: string): Promise<void> {
  if (!response.ok) {
    const detail = await response.text().catch(() => '');
    throw new Error(`${provider} email failed (${response.status}): ${detail.slice(0, 200)}`);
  }
}

export class WebhookMailer implements Mailer {
  readonly name = 'webhook';
  #config: MailerConfig;
  #fetch: typeof fetch;
  constructor(config: MailerConfig, fetchImpl: typeof fetch = fetch) {
    if (!config.webhookUrl) throw new Error('EMAIL_WEBHOOK_URL is required for EMAIL_PROVIDER=webhook');
    this.#config = config;
    this.#fetch = boundFetch(fetchImpl);
  }
  async send(message: EmailMessage): Promise<void> {
    const headers: Record<string, string> = { 'Content-Type': 'application/json' };
    if (this.#config.webhookSecret) headers.Authorization = `Bearer ${this.#config.webhookSecret}`;
    const response = await this.#fetch(this.#config.webhookUrl!, {
      method: 'POST',
      headers,
      body: JSON.stringify({ from: this.#config.from, replyTo: this.#config.replyTo, ...message }),
    });
    await ensureOk(response, 'webhook');
  }
}

export class ResendMailer implements Mailer {
  readonly name = 'resend';
  #config: MailerConfig;
  #fetch: typeof fetch;
  constructor(config: MailerConfig, fetchImpl: typeof fetch = fetch) {
    if (!config.apiKey) throw new Error('EMAIL_API_KEY is required for EMAIL_PROVIDER=resend');
    this.#config = config;
    this.#fetch = boundFetch(fetchImpl);
  }
  async send(message: EmailMessage): Promise<void> {
    const response = await this.#fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: { Authorization: `Bearer ${this.#config.apiKey}`, 'Content-Type': 'application/json' },
      body: JSON.stringify({
        from: this.#config.from,
        to: [message.to],
        subject: message.subject,
        text: message.text,
        html: message.html,
        ...(this.#config.replyTo ? { reply_to: this.#config.replyTo } : {}),
      }),
    });
    await ensureOk(response, 'resend');
  }
}

export class PostmarkMailer implements Mailer {
  readonly name = 'postmark';
  #config: MailerConfig;
  #fetch: typeof fetch;
  constructor(config: MailerConfig, fetchImpl: typeof fetch = fetch) {
    if (!config.apiKey) throw new Error('EMAIL_API_KEY is required for EMAIL_PROVIDER=postmark');
    this.#config = config;
    this.#fetch = boundFetch(fetchImpl);
  }
  async send(message: EmailMessage): Promise<void> {
    const response = await this.#fetch('https://api.postmarkapp.com/email', {
      method: 'POST',
      headers: {
        'X-Postmark-Server-Token': this.#config.apiKey!,
        'Content-Type': 'application/json',
        Accept: 'application/json',
      },
      body: JSON.stringify({
        From: this.#config.from,
        To: message.to,
        Subject: message.subject,
        TextBody: message.text,
        HtmlBody: message.html,
        MessageStream: 'outbound',
        ...(this.#config.replyTo ? { ReplyTo: this.#config.replyTo } : {}),
      }),
    });
    await ensureOk(response, 'postmark');
  }
}

export function createMailer(config: MailerConfig, fetchImpl: typeof fetch = fetch): Mailer {
  switch (config.provider) {
    case 'none':
      return new NoopMailer();
    case 'webhook':
      return new WebhookMailer(config, fetchImpl);
    case 'resend':
      return new ResendMailer(config, fetchImpl);
    case 'postmark':
      return new PostmarkMailer(config, fetchImpl);
    case 'console':
    case '':
      return new ConsoleMailer();
    default:
      throw new Error(`Unknown EMAIL_PROVIDER "${config.provider}" (use console, none, webhook, resend or postmark)`);
  }
}
