/**
 * Node.js adapter — for local development, tests, or hosting on any Node server
 * (Fly.io, Render, Railway, a VPS…). Uses an in-memory store unless Upstash is
 * configured, and can serve zips from a local folder (ASSET_SOURCE=directory).
 *
 *   PORT=4920 node src/node-server.ts
 */
import { createServer, type IncomingMessage, type ServerResponse } from 'node:http';
import { createReadStream } from 'node:fs';
import { stat } from 'node:fs/promises';
import path from 'node:path';
import { Readable } from 'node:stream';
import { buildApp, type PlatformBindings } from './config.ts';
import type { AssetFile, AssetSource } from './assets.ts';

/** Serves files from a local directory (development and self-hosting). */
export class DirectorySource implements AssetSource {
  readonly name = 'directory';
  #dir: string;
  constructor(dir: string) {
    this.#dir = path.resolve(dir);
  }
  async open(fileName: string): Promise<AssetFile | null> {
    if (fileName.includes('/') || fileName.includes('\\') || fileName.startsWith('.')) return null;
    const full = path.join(this.#dir, fileName);
    try {
      const info = await stat(full);
      if (!info.isFile()) return null;
      return { body: Readable.toWeb(createReadStream(full)) as ReadableStream<Uint8Array>, size: info.size, contentType: 'application/zip' };
    } catch {
      return null;
    }
  }
}

async function toRequest(req: IncomingMessage, origin: string): Promise<Request> {
  const chunks: Buffer[] = [];
  for await (const chunk of req) chunks.push(chunk as Buffer);
  const body = chunks.length ? Buffer.concat(chunks) : undefined;
  const headers = new Headers();
  for (const [key, value] of Object.entries(req.headers)) {
    if (Array.isArray(value)) value.forEach((v) => headers.append(key, v));
    else if (value !== undefined) headers.set(key, value);
  }
  if (!headers.has('x-real-ip') && req.socket.remoteAddress) headers.set('x-real-ip', req.socket.remoteAddress);
  return new Request(new URL(req.url ?? '/', origin), {
    method: req.method,
    headers,
    body: req.method === 'GET' || req.method === 'HEAD' ? undefined : body,
  });
}

async function send(res: ServerResponse, response: Response): Promise<void> {
  res.statusCode = response.status;
  response.headers.forEach((value, key) => res.setHeader(key, value));
  if (!response.body) return void res.end();
  const reader = response.body.getReader();
  for (;;) {
    const { done, value } = await reader.read();
    if (done) break;
    res.write(value);
  }
  res.end();
}

export function startNodeServer(options: { port: number; host?: string; env?: Record<string, string | undefined>; platform?: PlatformBindings }) {
  const env = options.env ?? process.env;
  const platform: PlatformBindings = { ...options.platform };
  if (!platform.assets && env.ASSET_DIR) platform.assets = new DirectorySource(env.ASSET_DIR);
  const app = buildApp(env, platform);
  const host = options.host ?? '127.0.0.1';
  const origin = `http://${host}:${options.port}`;
  const server = createServer(async (req, res) => {
    try {
      await send(res, await app.fetch(await toRequest(req, origin)));
    } catch (err) {
      console.error(err);
      res.statusCode = 500;
      res.end();
    }
  });
  return new Promise<typeof server>((resolve, reject) => {
    server.once('error', reject);
    server.listen(options.port, host, () => resolve(server));
  });
}

if (import.meta.main) {
  const port = Number(process.env.PORT ?? 4920);
  await startNodeServer({ port, host: process.env.HOST ?? '127.0.0.1' });
  console.log(`formwork-checkout listening on http://${process.env.HOST ?? '127.0.0.1'}:${port}`);
}
