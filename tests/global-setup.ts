import path from 'node:path';
import type { FullConfig } from '@playwright/test';
// @ts-expect-error — plain ESM module
import { serveStatic } from '../scripts/serve-static.mjs';
import { builtSites } from './sites';

/** Serve every built site on its own port for the duration of the test run. */
export default async function globalSetup(_config: FullConfig) {
  const servers = await Promise.all(
    builtSites.map((site) => serveStatic({ dir: path.join(site.dir, 'dist'), port: site.port, base: site.base })),
  );
  return async () => {
    await Promise.all(servers.map((s: { close: (cb: () => void) => void }) => new Promise<void>((r) => s.close(() => r()))));
  };
}
