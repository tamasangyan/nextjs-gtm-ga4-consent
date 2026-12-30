#!/usr/bin/env node
/**
 * Scan tracked and untracked (non-ignored) repository files for private or
 * sensitive content that must never be published.
 */
import { execFileSync } from 'node:child_process';
import { existsSync, readFileSync, statSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = fileURLToPath(new URL('..', import.meta.url));

let files;
try {
  files = execFileSync('git', ['ls-files', '--cached', '--others', '--exclude-standard', '-z'], {
    cwd: root,
    encoding: 'utf8',
  })
    .split('\0')
    .filter(Boolean);
} catch (error) {
  console.error('check-public-content: unable to list repository files with git.');
  console.error(String(error));
  process.exit(1);
}

const forbiddenText = [
  { label: 'absolute local path', pattern: /(?:\b[A-Z]:[\\/](?:Users|Documents|Projects|Workspace)|\/(?:home|Users)\/[^/\s]+\/)/gi },
  { label: 'access token', pattern: /\b(?:gh[pousr]_|github_pat_)[a-zA-Z0-9_]{20,}/g },
  { label: 'private key', pattern: /-----BEGIN (?:RSA |EC |OPENSSH )?PRIVATE KEY-----/g },
  { label: 'credential in URL', pattern: /https?:\/\/[^/\s:@]+:[^/\s@]+@/g },
];

const binaryExtensions = new Set(['.png', '.jpg', '.jpeg', '.webp', '.gif', '.ico', '.woff', '.woff2', '.ttf', '.pdf', '.zip']);

let scanned = 0;
const findings = [];

for (const file of files) {
  const full = join(root, file);
  if (!existsSync(full) || !statSync(full).isFile()) continue;
  const extIndex = file.lastIndexOf('.');
  const ext = extIndex === -1 ? '' : file.slice(extIndex).toLowerCase();
  if (binaryExtensions.has(ext)) continue;

  const content = readFileSync(full, 'utf8');
  scanned += 1;

  for (const { label, pattern } of forbiddenText) {
    pattern.lastIndex = 0;
    let match;
    while ((match = pattern.exec(content)) !== null) {
      const line = content.slice(0, match.index).split('\n').length;
      findings.push(`${file}:${line}: forbidden content (${label})`);
    }
  }

  // Live-looking Google IDs must not appear; placeholders are fine.
  for (const match of content.matchAll(/\bGTM-([A-Z0-9]{5,})\b/g)) {
    if (!/^X+$/.test(match[1])) {
      findings.push(`${file}: possible live GTM container ID`);
    }
  }
  for (const match of content.matchAll(/\bG-([A-Z0-9]{6,})\b/g)) {
    if (!/^X+$/.test(match[1])) {
      findings.push(`${file}: possible live GA4 measurement ID`);
    }
  }
  for (const match of content.matchAll(/NEXT_PUBLIC_GTM_ID[ \t]*=[ \t]*([^\s#]+)/g)) {
    const value = match[1].replace(/["'`]/g, '');
    if (value && !/^(GTM-)?X+$/.test(value) && !/^<.*>$/.test(value)) {
      findings.push(`${file}: non-placeholder NEXT_PUBLIC_GTM_ID assignment`);
    }
  }
}

if (findings.length > 0) {
  console.error(`check-public-content: ${findings.length} problem(s) found:`);
  for (const finding of findings) console.error(`  - ${finding}`);
  process.exit(1);
}

console.log(`check-public-content: OK — ${scanned} text files scanned, no private or live identifier patterns found.`);
