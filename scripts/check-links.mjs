#!/usr/bin/env node
/**
 * Offline link checker for built sites.
 *
 * For every HTML file in a dist folder it resolves internal href/src/srcset,
 * og:image/twitter:image and canonical URLs against the site's origin + base
 * path, and verifies that the target file exists — including #fragment ids.
 * External links are listed but not fetched (pass --external to HEAD them).
 *
 * Usage:
 *   node scripts/check-links.mjs                       # every site in scripts/sites.mjs (dist/ must exist)
 *   node scripts/check-links.mjs <dist> --site https://x.example --base /sub/
 */
import { readFile, readdir, stat } from 'node:fs/promises';
import path from 'node:path';
import { templates, storefront } from './sites.mjs';

const args = process.argv.slice(2);
const opt = (name, fallback) => {
  const i = args.indexOf(name);
  return i >= 0 ? args[i + 1] : fallback;
};
const checkExternal = args.includes('--external');

async function walk(dir) {
  const out = [];
  for (const entry of await readdir(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) out.push(...(await walk(full)));
    else out.push(full);
  }
  return out;
}
const exists = async (p) => {
  try {
    await stat(p);
    return true;
  } catch {
    return false;
  }
};

const ATTR = /\s(href|src|srcset|content|action|poster)\s*=\s*"([^"]*)"/gi;
const META_URL = /<meta[^>]+(?:property|name)="(?:og:image|og:url|twitter:image)"[^>]*>/gi;

function decode(s) {
  return s.replace(/&amp;/g, '&').replace(/&#x27;|&#39;/g, "'").replace(/&quot;/g, '"');
}

export async function checkSite({ dist, site, base = '/', label = dist, ignore = [] }) {
  const origin = new URL(site).origin;
  const basePath = base.endsWith('/') ? base : `${base}/`;
  const files = (await walk(dist)).filter((f) => f.endsWith('.html'));
  const idCache = new Map();
  const broken = [];
  const external = new Set();
  let checked = 0;

  async function idsOf(file) {
    if (!idCache.has(file)) {
      const html = await readFile(file, 'utf8');
      idCache.set(file, new Set([...html.matchAll(/\sid="([^"]+)"/g)].map((m) => m[1])));
    }
    return idCache.get(file);
  }

  async function resolveTarget(url) {
    // url is same-origin and inside base path
    let rel = decodeURIComponent(url.pathname.slice(basePath.length));
    let file = path.join(dist, rel);
    if (url.pathname.endsWith('/')) file = path.join(file, 'index.html');
    if (await exists(file)) {
      if ((await stat(file)).isDirectory()) {
        const index = path.join(file, 'index.html');
        return (await exists(index)) ? index : null;
      }
      return file;
    }
    return null;
  }

  for (const file of files) {
    const html = await readFile(file, 'utf8');
    const relPage = path.relative(dist, file).replace(/index\.html$/, '').replace(/\\/g, '/');
    const pageUrl = new URL(basePath + relPage, origin);
    const refs = [];
    for (const m of html.matchAll(ATTR)) {
      const [, attr, raw] = m;
      const value = decode(raw.trim());
      if (attr.toLowerCase() === 'content') continue; // handled by META_URL
      if (attr.toLowerCase() === 'srcset') {
        for (const part of value.split(',')) refs.push(part.trim().split(/\s+/)[0]);
      } else refs.push(value);
    }
    for (const m of html.matchAll(META_URL)) {
      const content = /content="([^"]*)"/.exec(m[0]);
      if (content) refs.push(decode(content[1]));
    }
    for (const ref of refs) {
      if (!ref || /^(mailto:|tel:|javascript:|data:|sms:)/i.test(ref)) continue;
      let url;
      try {
        url = new URL(ref, pageUrl);
      } catch {
        broken.push({ page: pageUrl.pathname, ref, reason: 'unparseable URL' });
        continue;
      }
      if (url.origin !== origin) {
        if (/^https?:$/.test(url.protocol)) external.add(url.href);
        continue;
      }
      if (ignore.some((prefix) => url.pathname.startsWith(basePath + prefix.replace(/^\//, '')))) continue;
      checked++;
      if (!url.pathname.startsWith(basePath)) {
        broken.push({ page: pageUrl.pathname, ref, reason: `outside base path ${basePath}` });
        continue;
      }
      const target = await resolveTarget(url);
      if (!target) {
        broken.push({ page: pageUrl.pathname, ref, reason: 'missing file' });
        continue;
      }
      if (url.hash && target.endsWith('.html')) {
        const id = decodeURIComponent(url.hash.slice(1));
        if (id && !(await idsOf(target)).has(id)) broken.push({ page: pageUrl.pathname, ref, reason: `missing #${id}` });
      }
    }
  }

  if (checkExternal) {
    for (const href of external) {
      try {
        const res = await fetch(href, { method: 'HEAD', redirect: 'follow', signal: AbortSignal.timeout(10000) });
        if (res.status >= 400 && res.status !== 405 && res.status !== 403 && res.status !== 429)
          broken.push({ page: '(external)', ref: href, reason: `HTTP ${res.status}` });
      } catch (err) {
        broken.push({ page: '(external)', ref: href, reason: String(err.cause?.code ?? err.message) });
      }
    }
  }

  const ok = broken.length === 0;
  console.log(`${ok ? '✓' : '✗'} ${label}: ${files.length} pages, ${checked} internal links checked, ${external.size} external${checkExternal ? ' checked' : ' skipped'}${ok ? '' : `, ${broken.length} broken`}`);
  for (const b of broken.slice(0, 50)) console.log(`    ${b.page} → ${b.ref} (${b.reason})`);
  return { ok, broken };
}

// CLI
const positional = args.filter((a, i) => !a.startsWith('--') && !(i > 0 && args[i - 1].startsWith('--') && !['--external'].includes(args[i - 1])));
let allOk = true;
if (positional[0]) {
  const r = await checkSite({ dist: positional[0], site: opt('--site', 'https://example.com'), base: opt('--base', '/') });
  allOk = r.ok;
} else {
  for (const s of [...templates, storefront]) {
    const dist = path.join(s.dir, 'dist');
    if (!(await exists(dist))) {
      console.log(`- ${s.slug}: no dist/ (skipped — build it first)`);
      continue;
    }
    // Built without SITE_URL/BASE_PATH: read the canonical origin from the home page.
    const home = await readFile(path.join(dist, 'index.html'), 'utf8');
    const canonical = /<link rel="canonical" href="([^"]+)"/.exec(home)?.[1] ?? 'https://example.com/';
    const u = new URL(canonical);
    const r = await checkSite({ dist, site: u.origin, base: u.pathname, label: s.slug, ignore: s.linkIgnore ?? [] });
    allOk &&= r.ok;
  }
}
process.exit(allOk ? 0 : 1);
