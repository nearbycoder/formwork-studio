#!/usr/bin/env node
/**
 * Tiny static file server that behaves like GitHub Pages:
 *  - serves `dir` under an optional base path (e.g. /formwork/demos/precedent/)
 *  - /path → /path/ redirects when /path/index.html exists
 *  - falls back to the nearest 404.html with status 404
 *  - gzips text responses (HTML, CSS, JS, SVG, JSON, XML) like GitHub Pages, Netlify,
 *    Vercel and Cloudflare do, so Lighthouse measures realistic transfer sizes
 *
 * Usage: node scripts/serve-static.mjs <dir> [--port 4940] [--base /]
 * Also importable: `const server = await serveStatic({ dir, port, base })`.
 */
import { createServer } from 'node:http';
import { createReadStream } from 'node:fs';
import { readFile, stat } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { gzipSync } from 'node:zlib';

const MIME = {
  '.html': 'text/html; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.js': 'text/javascript; charset=utf-8',
  '.mjs': 'text/javascript; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.xml': 'application/xml; charset=utf-8',
  '.txt': 'text/plain; charset=utf-8',
  '.svg': 'image/svg+xml',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.webp': 'image/webp',
  '.avif': 'image/avif',
  '.gif': 'image/gif',
  '.ico': 'image/x-icon',
  '.woff': 'font/woff',
  '.woff2': 'font/woff2',
  '.vcf': 'text/vcard; charset=utf-8',
  '.webmanifest': 'application/manifest+json',
  '.zip': 'application/zip',
};

const COMPRESSIBLE = new Set(['.html', '.css', '.js', '.mjs', '.json', '.xml', '.txt', '.svg', '.vcf', '.webmanifest']);
const gzipCache = new Map(); // absolute path → { mtimeMs, body }

async function gzipped(file) {
  const { mtimeMs } = await stat(file);
  const hit = gzipCache.get(file);
  if (hit && hit.mtimeMs === mtimeMs) return hit.body;
  const body = gzipSync(await readFile(file));
  gzipCache.set(file, { mtimeMs, body });
  return body;
}

async function isFile(p) {
  try {
    return (await stat(p)).isFile();
  } catch {
    return false;
  }
}

export async function serveStatic({ dir, port = 4940, base = '/', host = '127.0.0.1', quiet = true } = {}) {
  const root = path.resolve(dir);
  const basePath = base.endsWith('/') ? base : `${base}/`;

  const server = createServer(async (req, res) => {
    try {
      const url = new URL(req.url ?? '/', 'http://localhost');
      let pathname = decodeURIComponent(url.pathname);
      if (!pathname.startsWith(basePath) && `${pathname}/` !== basePath) {
        res.writeHead(404, { 'Content-Type': 'text/plain' });
        return res.end('Not found (outside base path)');
      }
      if (`${pathname}/` === basePath) {
        res.writeHead(301, { Location: basePath + url.search });
        return res.end();
      }
      const rel = pathname.slice(basePath.length);
      const target = path.join(root, rel);
      if (!target.startsWith(root)) {
        res.writeHead(403);
        return res.end();
      }
      let file = target;
      if (pathname.endsWith('/')) {
        file = path.join(target, 'index.html');
      } else if (!(await isFile(target)) && (await isFile(path.join(target, 'index.html')))) {
        res.writeHead(301, { Location: `${pathname}/${url.search}` });
        return res.end();
      }
      let status = 200;
      if (!(await isFile(file))) {
        status = 404;
        // nearest 404.html walking up towards the root
        let probe = path.dirname(file);
        file = null;
        while (probe.startsWith(root)) {
          if (await isFile(path.join(probe, '404.html'))) {
            file = path.join(probe, '404.html');
            break;
          }
          if (probe === root) break;
          probe = path.dirname(probe);
        }
        if (!file) {
          res.writeHead(404, { 'Content-Type': 'text/plain' });
          return res.end('Not found');
        }
      }
      const ext = path.extname(file).toLowerCase();
      const headers = {
        'Content-Type': MIME[ext] ?? 'application/octet-stream',
        'Cache-Control': ext === '.html' ? 'no-cache' : 'public, max-age=600',
      };
      if (!quiet) console.log(status, pathname);
      if (COMPRESSIBLE.has(ext)) {
        headers.Vary = 'Accept-Encoding';
        if (/\bgzip\b/.test(req.headers['accept-encoding'] ?? '')) {
          const body = await gzipped(file);
          res.writeHead(status, { ...headers, 'Content-Encoding': 'gzip', 'Content-Length': body.length });
          return res.end(body);
        }
      }
      res.writeHead(status, headers);
      createReadStream(file).pipe(res);
    } catch (err) {
      res.writeHead(500);
      res.end(String(err));
    }
  });

  await new Promise((resolve, reject) => {
    server.once('error', reject);
    server.listen(port, host, resolve);
  });
  return server;
}

// CLI
if (process.argv[1] && fileURLToPath(import.meta.url) === path.resolve(process.argv[1])) {
  const args = process.argv.slice(2);
  const dir = args.find((a) => !a.startsWith('--')) ?? 'dist';
  const get = (flag, fallback) => {
    const i = args.indexOf(flag);
    return i >= 0 ? args[i + 1] : fallback;
  };
  const port = Number(get('--port', 4940));
  const base = get('--base', '/');
  await serveStatic({ dir, port, base, quiet: false });
  console.log(`Serving ${dir} at http://127.0.0.1:${port}${base}`);
}
