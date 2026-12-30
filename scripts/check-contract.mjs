#!/usr/bin/env node
/**
 * Contract checks for the documentation site:
 * - required pages, compliance guide sections, templates and review dates
 * - built pages load no analytics or external scripts
 */
import { existsSync, readdirSync, readFileSync, statSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = fileURLToPath(new URL('..', import.meta.url));
const docsDir = join(root, 'apps', 'docs', 'src', 'content', 'docs');
const publicTemplates = join(root, 'apps', 'docs', 'public', 'templates');
const dist = join(root, 'apps', 'docs', 'dist');

const errors = [];

const requiredPages = [
  'index.mdx',
  'start/quickstart.md',
  'implementation/consent.md',
  'implementation/tracking.md',
  'implementation/events.md',
  'setup/ga4.md',
  'setup/gtm.md',
  'setup/deploy.md',
  'verify/browser.md',
  'verify/tag-assistant.md',
  'verify/troubleshooting.md',
  'compliance/personalize.md',
  'compliance/legal.md',
  'compliance/technical.md',
  'compliance/operations.md',
  'templates/privacy.md',
  'templates/cookies.md',
  'templates/evidence.md',
  'templates/rights.md',
  'operations/launch.md',
  'operations/review.md',
  'operations/rollback.md',
  'references.md',
];

for (const page of requiredPages) {
  const full = join(docsDir, page);
  if (!existsSync(full)) {
    errors.push(`missing required docs page: ${page}`);
    continue;
  }
  const text = readFileSync(full, 'utf8');
  if (!/^---\r?\ntitle:/.test(text) || !/^description:/m.test(text)) {
    errors.push(`${page}: missing title/description frontmatter`);
  }
  if (!/Last reviewed: \d{4}-\d{2}-\d{2}/.test(text)) {
    errors.push(`${page}: missing "Last reviewed: YYYY-MM-DD" line`);
  }
}

const complianceGroups = {
  'compliance/personalize.md': ['P01', 'P02', 'P03'],
  'compliance/legal.md': ['L01', 'L02', 'L03', 'L04', 'L05', 'L06', 'L07'],
  'compliance/technical.md': ['T01', 'T02', 'T03', 'T04'],
  'compliance/operations.md': ['O01', 'O02', 'O03', 'O04'],
};

for (const [page, ids] of Object.entries(complianceGroups)) {
  const full = join(docsDir, page);
  if (!existsSync(full)) continue;
  const text = readFileSync(full, 'utf8');
  for (const id of ids) {
    const heading = new RegExp(`^## ${id} .+$`, 'm');
    if (!heading.test(text)) {
      errors.push(`${page}: missing section heading "## ${id} ..."`);
      continue;
    }
    const start = text.search(new RegExp(`^## ${id} `, 'm'));
    const next = text.slice(start + 3).search(/^## /m);
    const block = next === -1 ? text.slice(start) : text.slice(start, start + 3 + next);
    for (const marker of [
      'Procedure',
      'Blank evidence',
      'Synthetic completed example',
      'Failure action',
      'Review trigger',
    ]) {
      if (!block.includes(marker)) {
        errors.push(`${page} ${id}: missing required element "${marker}"`);
      }
    }
    if (!/(Owner\*\*:|accountable role|Owner:)/.test(block)) {
      errors.push(`${page} ${id}: missing accountable owner`);
    }
  }
}

const requiredTemplates = [
  'README.md',
  'controller-worksheet.md',
  'data-flow-storage-inventory.md',
  'deployment-copy-validation.md',
  'legal-basis-necessity-matrix.md',
  'privacy-notice-outline.md',
  'cookie-notice-table.md',
  'consent-evidence-record.md',
  'vendor-roles-register.md',
  'transfer-decision-record.md',
  'accountability-risk-screen.md',
  'network-storage-test-log.md',
  'ga4-minimization-checklist.md',
  'retention-cleanup-record.md',
  'hosting-security-checklist.md',
  'rights-request-log.md',
  'gtm-change-record.md',
  'incident-drill-log.md',
  'launch-checklist.md',
  'recurring-review-calendar.md',
];

for (const name of requiredTemplates) {
  const src = join(publicTemplates, name);
  if (!existsSync(src)) errors.push(`missing blank template: apps/docs/public/templates/${name}`);
  const built = join(dist, 'templates', name);
  if (!existsSync(built)) errors.push(`blank template not copied to dist: templates/${name}`);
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

if (!existsSync(dist)) {
  errors.push('apps/docs/dist is missing. Run "pnpm build:docs" first.');
} else {
  const htmlFiles = walk(dist).filter((file) => file.endsWith('.html'));
  if (htmlFiles.length < requiredPages.length) {
    errors.push(`only ${htmlFiles.length} HTML pages built; expected at least ${requiredPages.length}`);
  }
  const forbiddenBuiltPatterns = [
    /googletagmanager\.com/i,
    /google-analytics\.com/i,
    /googletagservices\.com/i,
    /doubleclick\.net/i,
    /\bgtag\s*\(/i,
    /<iframe\b/i,
  ];
  for (const file of htmlFiles) {
    const html = readFileSync(file, 'utf8');
    // Guides mention hosts and APIs as text. Inspect executable and resource tags.
    const active = (html.match(/<script\b[^>]*>[\s\S]*?<\/script>|<(?:iframe|link|img|object|embed|source|video|audio)\b[^>]*>/gi) ?? []).join('\n');
    for (const pattern of forbiddenBuiltPatterns) {
      if (pattern.test(active)) {
        errors.push(`${file.replace(root, '.')}: built HTML matches forbidden pattern ${pattern}`);
      }
    }
    for (const match of html.matchAll(/<script\b[^>]*\bsrc="([^"]+)"/gi)) {
      const src = match[1];
      if (/^(https?:)?\/\//i.test(src)) {
        errors.push(`${file.replace(root, '.')}: external script source not allowed: ${src}`);
      }
    }
    for (const match of html.matchAll(/<link\b[^>]*\bhref="([^"]+)"[^>]*>/gi)) {
      const tag = match[0];
      if (/rel="(?:stylesheet|preconnect|dns-prefetch|preload)"/i.test(tag) && /^(https?:)?\/\//i.test(match[1])) {
        errors.push(`${file.replace(root, '.')}: external stylesheet/hint not allowed: ${match[1]}`);
      }
    }
  }

  const requiredBuiltRoutes = [
    'index.html',
    'start/quickstart/index.html',
    'implementation/consent/index.html',
    'setup/gtm/index.html',
    'verify/troubleshooting/index.html',
    'compliance/legal/index.html',
    'templates/evidence/index.html',
    'operations/rollback/index.html',
    'references/index.html',
  ];
  for (const route of requiredBuiltRoutes) {
    if (!existsSync(join(dist, route))) errors.push(`expected built route missing: ${route}`);
  }
}

if (errors.length > 0) {
  console.error(`check-contract: ${errors.length} problem(s) found:`);
  for (const error of errors) console.error(`  - ${error}`);
  process.exit(1);
}

console.log(
  `check-contract: OK — ${requiredPages.length} docs pages, 18 compliance guides, ${requiredTemplates.length} template files, built pages free of analytics/external scripts.`
);
