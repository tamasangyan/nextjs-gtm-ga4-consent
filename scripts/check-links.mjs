#!/usr/bin/env node
/**
 * Check every internal link, asset and download in the built docs HTML.
 * Understands the configured GitHub Pages base path.
 */
import { existsSync, readdirSync, readFileSync, statSync } from 'node:fs';
import { join, relative, sep } from 'node:path';
import { fileURLToPath } from 'node:url';
import { resolveSiteConfig } from './site-config.mjs';

const root = fileURLToPath(new URL('..', import.meta.url));
const dist = join(root, 'apps', 'docs', 'dist');
const { origin, base } = resolveSiteConfig();

if (!existsSync(dist)) {
  console.error('check-links: apps/docs/dist is missing. Run "pnpm build:docs" first.');
  process.exit(1);
}

function walk(dir) {
  const out = [];
  for (const entry of readdirSync(dir)) {
    const full = join(dir, entry);
    if (statSync(full).isDirectory()) out.push(...walk(full));
    else out.push(full);
  }
  return out;
}

const files = walk(dist);
const htmlFiles = files.filter((file) => file.endsWith('.html'));
const siteOrigin = new URL(origin).origin;

function pageUrlFor(file) {
  const rel = relative(dist, file).split(sep).join('/');
  const dir = rel === 'index.html' ? '' : rel.replace(/index\.html$/, '');
  const prefix = base === '/' ? '/' : `${base}/`;
  return `${prefix}${dir}`;
}

function resolveTarget(pathname) {
  let decoded;
  try {
    decoded = decodeURIComponent(pathname);
  } catch {
    return null;
  }
  let rel;
  if (base === '/') {
    rel = decoded.replace(/^\/+/, '');
  } else if (decoded === base) {
    rel = '';
  } else if (decoded.startsWith(`${base}/`)) {
    rel = decoded.slice(base.length + 1);
  } else {
    return null;
  }
  const candidates = [];
  if (rel === '' || rel.endsWith('/')) {
    candidates.push(join(dist, rel, 'index.html'));
  } else {
    candidates.push(join(dist, rel));
    candidates.push(join(dist, rel, 'index.html'));
  }
  return candidates.find((candidate) => existsSync(candidate) && statSync(candidate).isFile()) ?? null;
}

const errors = [];
let checked = 0;

for (const file of htmlFiles) {
  const html = readFileSync(file, 'utf8');
  const pageUrl = pageUrlFor(file);
  const pagePath = new URL(pageUrl, siteOrigin).pathname;
  // Drop canonical link tags: they name the page's own URL and are not navigable links.
  const linkableHtml = html.replace(/<link\b[^>]*\brel="canonical"[^>]*>/gi, '');
  const attrPattern = /\b(?:href|src)="([^"]*)"/g;
  for (const match of linkableHtml.matchAll(attrPattern)) {
    const raw = match[1].trim().replace(/&amp;/g, '&');
    if (
      !raw ||
      raw.startsWith('mailto:') ||
      raw.startsWith('tel:') ||
      raw.startsWith('javascript:') ||
      raw.startsWith('data:')
    ) {
      continue;
    }

    let url;
    try {
      url = new URL(raw, `${siteOrigin}${pagePath}`);
    } catch {
      errors.push(`${pageUrl}: invalid URL "${raw}"`);
      continue;
    }

    if (url.origin !== siteOrigin) continue;
    checked += 1;

    if (base !== '/' && url.pathname !== base && !url.pathname.startsWith(`${base}/`)) {
      errors.push(`${pageUrl}: internal link drops the base path: "${raw}"`);
      continue;
    }

    const target = resolveTarget(url.pathname);
    if (!target) {
      errors.push(`${pageUrl}: broken internal link: "${raw}" -> ${url.pathname}`);
    } else if (url.hash && target.endsWith('.html')) {
      const id = decodeURIComponent(url.hash.slice(1));
      if (!readFileSync(target, 'utf8').includes(`id="${id}"`)) {
        errors.push(`${pageUrl}: missing anchor in "${raw}"`);
      }
    }
  }
}

if (errors.length > 0) {
  console.error(`check-links: ${errors.length} problem(s) found:`);
  for (const error of errors) console.error(`  - ${error}`);
  process.exit(1);
}

console.log(
  `check-links: OK — ${htmlFiles.length} HTML pages, ${checked} internal links/assets verified under base "${base}".`
);
