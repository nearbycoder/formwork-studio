#!/usr/bin/env node
/**
 * Publish dist-pages/ (built output only) to the public GitHub Pages repository.
 *
 *   node scripts/build-pages.mjs && node scripts/publish-pages.mjs
 *
 * Env: PAGES_REPO (default nearbycoder/formwork). Enables Pages (main branch, root)
 * on first run.
 */
import { execFileSync } from 'node:child_process';
import { existsSync } from 'node:fs';
import { cp, readdir, rm, writeFile } from 'node:fs/promises';
import path from 'node:path';

const REPO = process.env.PAGES_REPO ?? 'nearbycoder/formwork';
const SRC = path.resolve('dist-pages');
const WORK = path.resolve('.cache', 'pages-repo');
const git = (...args) => execFileSync('git', ['-C', WORK, ...args], { encoding: 'utf8', stdio: ['ignore', 'pipe', 'pipe'] }).trim();
const gh = (...args) => execFileSync('gh', args, { encoding: 'utf8', stdio: ['ignore', 'pipe', 'pipe'] }).trim();

if (!existsSync(path.join(SRC, 'index.html')) || !existsSync(path.join(SRC, '.nojekyll'))) {
  console.error('dist-pages/ is missing or incomplete — run node scripts/build-pages.mjs first.');
  process.exit(1);
}
const sourceSha = execFileSync('git', ['rev-parse', '--short', 'HEAD'], { encoding: 'utf8' }).trim();

if (!existsSync(path.join(WORK, '.git'))) {
  await rm(WORK, { recursive: true, force: true });
  execFileSync('gh', ['repo', 'clone', REPO, WORK], { stdio: 'inherit' });
}
git('config', '--local', 'user.name', 'nearbycoder');
git('config', '--local', 'user.email', '10525357+nearbycoder@users.noreply.github.com');
git('fetch', 'origin');
let hasMain = true;
try {
  git('rev-parse', '--verify', 'origin/main');
} catch {
  hasMain = false;
}
if (hasMain) {
  git('checkout', '-B', 'main', 'origin/main');
  git('reset', '--hard', 'origin/main');
} else git('checkout', '-B', 'main');

for (const entry of await readdir(WORK)) if (entry !== '.git') await rm(path.join(WORK, entry), { recursive: true, force: true });
await cp(SRC, WORK, { recursive: true });
await cp(path.resolve('LICENSE'), path.join(WORK, 'LICENSE'));
await writeFile(
  path.join(WORK, 'README.md'),
  `# Formwork — gallery & live demos\n\nThis repository holds the built static output of the Formwork gallery and all twelve live template demos, served by GitHub Pages at https://nearbycoder.github.io/formwork/.\n\nAll twelve templates and the gallery are free and open source under the MIT License in [\`nearbycoder/formwork-studio\`](https://github.com/nearbycoder/formwork-studio).\n\n_Built from source commit \`${sourceSha}\`._\n`,
);

git('add', '-A');
let changed = true;
try {
  git('diff', '--cached', '--quiet');
  changed = false;
} catch {
  changed = true;
}
if (changed) {
  git('commit', '-m', `Publish gallery and demos (source ${sourceSha})`);
  execFileSync('git', ['-C', WORK, 'push', '-u', 'origin', 'main'], { stdio: 'inherit' });
  console.log('✓ pushed built output');
} else console.log('• no changes to publish');

try {
  gh('api', `repos/${REPO}/pages`);
} catch {
  gh('api', '-X', 'POST', `repos/${REPO}/pages`, '-f', 'source[branch]=main', '-f', 'source[path]=/');
  console.log('✓ GitHub Pages enabled (main /)');
}
const pages = JSON.parse(gh('api', `repos/${REPO}/pages`));
console.log(`Pages: ${pages.html_url} (status: ${pages.status ?? 'queued'})`);
