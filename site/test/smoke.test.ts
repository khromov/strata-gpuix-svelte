import { afterAll, beforeAll, describe, expect, test } from 'bun:test';
import { mkdtempSync, rmSync } from 'node:fs';
import path from 'node:path';
import type { Server } from 'bun';
import { Mochi } from 'mochi-framework';

const routes = {
  '/': Mochi.page('./src/StrataLanding.svelte'),
  '/health': Mochi.api(() => Response.json({ status: 'ok' })),
};

describe('strata landing page', () => {
  let server: Server<undefined> | undefined;
  let outDir: string;
  let base: string;

  beforeAll(async () => {
    outDir = mkdtempSync(path.join(import.meta.dir, '..', '.mochi-test-'));
    server = await Mochi.serve({
      port: 0,
      development: false,
      logger: { enabled: false },
      outDir,
      htmlShell: './src/shell.html',
      trailingSlash: 'always',
      routes,
    });
    base = `http://localhost:${server.port}`;
  }, 60_000);

  afterAll(() => {
    server?.stop(true);
    rmSync(outDir, { recursive: true, force: true });
  });

  test('GET / renders the landing page', async () => {
    const res = await fetch(`${base}/`);
    expect(res.status).toBe(200);
    const html = await res.text();
    expect(html).toContain('A second brain that lives');
    expect(html).toContain('Search three ways at once');
    expect(html).toContain('Ask anything');
    expect(html).toContain('strata-1.1.1-darwin-arm64.zip');
    expect(html).toContain('strata-1.1.1-win32-x64.zip');
    expect(html).toContain('strata-1.1.1-linux-x64.zip');
    expect(html).toContain('git clone https://github.com/khromov/strata-gpuix-svelte');
    expect(html).toContain('mochi-hydratable-island');
    expect(html).toContain('/fonts/fonts.css');
  });

  test('GET /health reports ok', async () => {
    const res = await fetch(`${base}/health/`);
    expect(res.status).toBe(200);
    expect(await res.json()).toEqual({ status: 'ok' });
  });

  test('static assets serve', async () => {
    for (const asset of ['/icon.svg', '/icon.png', '/images/screenshot.png', '/fonts/fonts.css', '/fonts/ibm-plex-sans-latin-400-normal.woff2']) {
      const res = await fetch(`${base}${asset}`);
      expect(res.status).toBe(200);
    }
  });
});
