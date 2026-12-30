---
title: Build, deploy and disable
description: Environment variables, production gating, the docs Pages deployment boundary, custom domains, and how to switch tracking off.
---

Last reviewed: 2026-12-30.

This page covers build-time configuration, the static docs deployment to GitHub Pages, and the two ways to turn collection off. The example app is planned (`A01`–`A07`); the docs deployment workflow exists now.

## Example configuration (planned)

The example reads these variables at build time. They are public build inputs, never secrets. Do not put a GA4 measurement ID or API secret in app environment variables.

| Variable | Required | Accepted value | Behavior when blank or invalid |
| --- | --- | --- | --- |
| `NEXT_PUBLIC_GTM_ID` | Only for a build that should load GTM | `^GTM-[A-Z0-9]+$` | Blank by default. Disabled: no GTM, no Google requests; preferences and synthetic form still work. |
| `NEXT_PUBLIC_SITE_ORIGIN` | Whenever `NEXT_PUBLIC_GTM_ID` is set | Exact runtime origin: `https://…` in production; `http://localhost:<port>` or `http://127.0.0.1:<port>` in tests | Missing, malformed or mismatched origin rejects loading. |

Rules that apply to every build:

- Read `NEXT_PUBLIC_GTM_ID` **literally** at build time so Next.js can inline it; do not assemble it from fragments at runtime. An empty string must stay empty.
- Use a **disposable sandbox container** for intentional sandbox builds. Production, previews, local docs and test builds that do not need GTM stay blank.
- A disabled build still exercises the preferences UI, sample policy pages and synthetic submissions.
- No GA ID, API secret, direct gtag.js install, iframe fallback, preconnect, DNS hint, server-side tracking or advanced cookieless pings.
- Build-time gating is not a substitute for the runtime consent gate: even a sandbox build with a valid ID must load nothing before a valid choice.

### Planned example scripts

Tracked by `A01`–`A09`; not defined in the repository yet:

```text
pnpm dev:example        # local example on http://localhost:3000
pnpm build:example      # production build
pnpm test               # unit and contract tests
pnpm test:e2e           # intercepted Playwright tests against a production build
```

Do not claim a live example URL until a deployment exists and has been verified.

## Documentation site on GitHub Pages

The docs app is a static Astro Starlight build. Only `apps/docs/dist` is uploaded as a Pages artifact; the Next.js example is never deployed to Pages.

### Workflows

| Workflow | Trigger | What it does |
| --- | --- | --- |
| `.github/workflows/checks.yml` | Pull requests, manual dispatch, called by the Pages workflow | Frozen install with pnpm, `pnpm check:docs` (build, link check, contract check, public-content scan) and a served subpath smoke test. Read-only (`contents: read`). |
| `.github/workflows/pages.yml` | Push to `main`, manual dispatch on `main` | Calls `checks.yml`, builds `apps/docs/dist` with the Pages origin/base path, verifies the built links and contract, uploads the Pages artifact, then deploys through the `github-pages` environment. |

Deployment safeguards:

- Pages deploys only from trusted pushes to `main` or manual dispatch on `main`, and only after checks pass. Pull request artifacts are never deployed.
- `pages: write` and `id-token: write` are limited to the deploy job; the build job only reads the Pages configuration and uploads the artifact.
- Deployments are serialized with a `pages` concurrency group and exposed as the `github-pages` environment URL.
- Actions are pinned to reviewed commit SHAs.
- A deliberately broken fixture is not deployed; `C01` tracks adding failure demonstrations for the contract checks.

### First-time Pages setup

Repository administrators enable Pages once with GitHub Actions as the source:

```sh
gh api --method POST "repos/tamasangyan/nextjs-gtm-ga4-consent/pages" -f build_type=workflow
```

If a Pages site already exists with a different source, inspect it first and update it to `build_type=workflow` rather than creating a duplicate. The expected public URL for a project site is `https://tamasangyan.github.io/nextjs-gtm-ga4-consent/`.

### Base path, custom domain and 404s

- `astro.config.mjs` resolves `site` and `base` from `GITHUB_REPOSITORY`/`GITHUB_REPOSITORY_OWNER` with local defaults, or from `SITE_ORIGIN` and `BASE_PATH`. CI passes the outputs of `actions/configure-pages`.
- Internal links in content are relative so they keep working under a subpath, a root site or a custom domain. Do not add root-absolute links starting with `/`; the link checker fails if they drop the base path.
- Static assets, downloads under `templates/` and local search assets are all served under the base path. The smoke test requests a nested deep link, a download and a search asset under the subpath.
- A custom domain changes the origin and base path: set the domain in GitHub Pages settings, rebuild with `BASE_PATH=/` (or the configured-pages output) and rerun the link checks. Retest after any change.
- Pages returns its own 404 response for unknown paths; the docs site does not need custom 404 routing to pass checks, but links must point at real routes.

### Hosting logging

GitHub Pages processes standard request logs as a hosting provider under GitHub's terms. The docs site itself adds no analytics, cookies, external fonts or reader tracking. Document Pages hosting separately in your data-flow and storage inventory (`P02`) and privacy notice (`L02`); do not assume "no analytics in the app" means "no logs at the host".

### Rollback the docs deployment

Revert the bad change on `main` (or restore the last good commit) and let the Pages workflow deploy again, or run the workflow manually for the verified commit. Confirm the deep link, download and search smoke checks pass. The docs contain no user data, so rollback does not require a data migration.

## How to disable tracking

| Scope | Action | Verification |
| --- | --- | --- |
| App build | Clear `NEXT_PUBLIC_GTM_ID` (and keep the origin explicit if required by your build), rebuild and redeploy. Or deploy the previous known-good build. | Clean profile: no `googletagmanager.com` requests, no `_ga*` cookies, form and navigation work. |
| GTM container | Pause the three measurement tags or publish the previous named container version. | Preview and clean browser show no measurement requests; consent template still defaults denied. |
| Visitor browser | **Withdraw analytics** in the footer (or clear site data). | No new requests after withdrawal; reload starts denied. Already-sent requests are not recalled. |
| Docs site | Revert to the last good commit on `main` or re-run the Pages workflow. | Served smoke checks pass. |

Purging stale CDN or browser assets is part of app rollback when the previous build cached HTML or scripts. Retest a denied reload after rollback — a green deployment only means the files were published, not that tracking is gone.

## Failure action

If a build exposes a live ID, loads GTM before a valid choice, or a Pages deploy runs without passing checks, treat it as an incident: switch tracking off by clearing the ID or pausing the container, preserve minimal evidence privately, and follow [Rollback and emergency stop](../../operations/rollback/). Do not open a public issue with the live ID or captures.
