#!/usr/bin/env node
/**
 * Serve the built docs under the configured base path like a GitHub Pages
 * project site and verify deep links, downloads, search assets and 404s.
 */
import { createServer } from 'node:http';
import { existsSync, readdirSync, readFileSync, statSync } from 'node:fs';
import { extname, join, normalize, sep } from 'node:path';
import { fileURLToPath } from 'node:url';
import { resolveSiteConfig } from './site-config.mjs';

const root = fileURLToPath(new URL('..', import.meta.url));
const dist = join(root, 'apps', 'docs', 'dist');
const { base } = resolveSiteConfig();
const prefix = base === '/' ? '/' : `${base}/`;

if (!existsSync(dist)) {
  console.error('smoke-subpath: apps/docs/dist is missing. Run "pnpm build:docs" first.');
  process.exit(1);
}

const types = {
  '.html': 'text/html; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.js': 'text/javascript; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.md': 'text/markdown; charset=utf-8',
  '.svg': 'image/svg+xml',
  '.png': 'image/png',
  '.webp': 'image/webp',
  '.woff2': 'font/woff2',
  '.wasm': 'application/wasm',
};

function serveFile(res, file) {
  res.writeHead(200, { 'content-type': types[extname(file)] ?? 'application/octet-stream' });
  res.end(readFileSync(file));
}

const server = createServer((req, res) => {
  const url = new URL(req.url ?? '/', 'http://127.0.0.1');
  let pathname;
  try {
    pathname = decodeURIComponent(url.pathname);
  } catch {
    res.writeHead(400).end('Bad request');
    return;
  }
  if (base === '/') {
    // root site: serve everything from dist
  } else if (pathname === base) {
    res.writeHead(301, { location: prefix }).end();
    return;
  } else if (!pathname.startsWith(prefix)) {
    res.writeHead(404).end('Not found');
    return;
  }
  const rel = (pathname.slice(prefix.length) || '').replace(/^\/+/, '');
  const safe = normalize(rel).replace(/^(\.\.[/\\])+/, '');
  if (safe.split(/[/\\]/).includes('..')) {
    res.writeHead(400).end('Bad request');
    return;
  }
  let target = join(dist, safe);
  if (existsSync(target) && statSync(target).isDirectory()) target = join(target, 'index.html');
  if (existsSync(target) && target.endsWith(sep) === false && statSync(target).isFile()) {
    serveFile(res, target);
    return;
  }
  const indexTarget = join(dist, safe, 'index.html');
  if (existsSync(indexTarget) && statSync(indexTarget).isFile()) {
    serveFile(res, indexTarget);
    return;
  }
  res.writeHead(404, { 'content-type': 'text/plain; charset=utf-8' }).end('Not found');
});

await new Promise((resolve) => server.listen(0, '127.0.0.1', resolve));
const address = server.address();
const origin = `http://127.0.0.1:${address.port}`;

function findPagefindFile() {
  const dir = join(dist, 'pagefind');
  if (!existsSync(dir)) return null;
  const stack = [dir];
  while (stack.length > 0) {
    const current = stack.pop();
    for (const entry of readdirSync(current)) {
      const full = join(current, entry);
      if (statSync(full).isDirectory()) stack.push(full);
      else if (entry.endsWith('.js')) return full.slice(dist.length + 1).split(sep).join('/');
    }
  }
  return null;
}

const failures = [];
async function expectOk(path, check) {
  const response = await fetch(`${origin}${path}`);
  const body = await response.text();
  if (response.status !== 200) {
    failures.push(`${path}: expected 200, got ${response.status}`);
    return;
  }
  if (check && !check(body)) failures.push(`${path}: response content check failed`);
}

try {
  await expectOk(prefix, (body) => body.includes('Next.js consent for GA4 through GTM'));
  await expectOk(`${prefix}start/quickstart/`, (body) => body.includes('Quickstart'));
  await expectOk(`${prefix}compliance/legal/`, (body) => body.includes('L06 International transfer decision record'));
  await expectOk(`${prefix}operations/rollback/`, (body) => body.includes('Rollback and emergency stop'));
  await expectOk(`${prefix}templates/launch-checklist.md`, (body) => body.includes('O04 Launch checklist'));
  await expectOk(`${prefix}templates/privacy-notice-outline.md`, (body) => body.includes('L02 Privacy notice outline'));

  const pagefind = findPagefindFile();
  if (!pagefind) {
    failures.push('search asset not found under dist/pagefind');
  } else {
    await expectOk(`${prefix}${pagefind}`);
  }

  const missing = await fetch(`${origin}${prefix}does-not-exist/`);
  if (missing.status !== 404) failures.push(`unknown path: expected 404, got ${missing.status}`);

  if (failures.length > 0) {
    console.error(`smoke-subpath: ${failures.length} failure(s):`);
    for (const failure of failures) console.error(`  - ${failure}`);
    process.exitCode = 1;
  } else {
    console.log(`smoke-subpath: OK — served ${prefix} deep links, download, search asset (${pagefind}) and 404 behavior.`);
  }
} finally {
  server.close();
}
