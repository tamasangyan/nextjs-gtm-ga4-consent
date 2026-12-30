---
title: Quickstart
description: Run the documentation site locally without accounts, see what is implemented, and follow the reader path through implementation, setup, verification and operations.
---

Last reviewed: 2026-12-30.

## Prerequisites

- **Node.js 24 LTS** — pinned in `.nvmrc`. Local checks and CI use 24.21.0.
- **pnpm 12.30.1** — pinned in `packageManager`. Enable it with Corepack if your environment does not already provide pnpm.
- **Git** — any recent version.
- **No accounts or credentials.** Once cloned and installed, the docs build works offline. No Google account, GTM container, GA4 property or API key is needed.

## Run the docs locally

```sh
git clone https://github.com/tamasangyan/nextjs-gtm-ga4-consent.git
cd nextjs-gtm-ga4-consent
pnpm install --frozen-lockfile
pnpm dev:docs
```

Open <http://localhost:4321/nextjs-gtm-ga4-consent/>.

**Expected result:** the home page loads under the `/nextjs-gtm-ga4-consent/` base path with the sidebar grouped by task, and the quickstart visible in the **Start** group. The browser network panel shows only local assets — no requests to Google or other third-party origins.

Stop the dev server with `Ctrl+C`.

## Build and check like CI

```sh
pnpm check:docs
```

After Astro type checking, the command runs the following checks.

1. `pnpm build:docs` — builds the static site into `apps/docs/dist`.
2. `pnpm check:links` — resolves every internal link, asset and download in the built HTML under the configured base path.
3. `pnpm check:contract` — confirms the required pages, compliance IDs, blank templates and review dates exist, and that built pages load no analytics or external scripts.
4. `pnpm check:public-content` — scans tracked files for forbidden private content and real-looking identifiers.

**Expected result:** all checks exit 0, including a final served-site smoke test and print short summaries. If a link or required section is missing, the check names the built page or source file and exits non-zero.

To inspect the production build locally:

```sh
pnpm preview:docs
```

Then open <http://localhost:4321/nextjs-gtm-ga4-consent/>. Search for `withdrawal` here. Pagefind builds its local index only during the production build.

### Base path and custom domain

The Astro config derives `site` and `base` from environment variables, with tested local defaults for a project Pages site:

| Setting | Default | Override |
| --- | --- | --- |
| Origin | `https://<owner>.github.io` | `SITE_ORIGIN` |
| Base path | `/<repo>` | `BASE_PATH` (use `/` for a root site) |

CI reads the deployed Pages origin and base path from `actions/configure-pages`. If you move to a custom domain or a root site, rebuild with the new values and re-run `pnpm check:docs`; relative links are used throughout so pages resolve under either base.

## What is implemented today

| Part | Status | Tracked by |
| --- | --- | --- |
| Static documentation site, local search, sidebar, downloads | Implemented | `D01` |
| Compliance guides `P01`–`P03`, `L01`–`L07`, `T01`–`T04`, `O01`–`O04` and blank templates | Implemented | `D01`, `D05` |
| Read-only checks workflow and static Pages deployment | Implemented workflow | `C01`, `C02` |
| Next.js example app, consent UI, loader, lead endpoint | Planned — not in the tree | `A01`–`A07` |
| GTM consent template file (`gtm/consent.tpl`) and event fixture | Planned — reproduce from the runbook until shipped | `A04`, `D03` |
| Automated unit and browser test suites | Planned | `A08`, `A09` |
| Release rehearsal against a sandbox container | Planned; requires an authorized operator | `R01` |

Do not run commands such as `pnpm dev:example` yet; they are not defined until the example lands. The contract in [Implementation](../../implementation/consent/) describes exactly what will be built, and the open issues track progress.

## Next steps

Continue along the reader path:

1. [Consent contract](../../implementation/consent/) — know what the app must do before reading any setup guide.
2. [Tracking lifecycle](../../implementation/tracking/) — how GTM is gated and initialized.
3. [Routes, events and leads](../../implementation/events/) — the only allowed events and metadata.
4. [GA4 property setup](../../setup/ga4/) and [GTM container runbook](../../setup/gtm/) — when you are ready to reproduce the vendor side in a sandbox.

## Safety rules for every step

- Never put a live GTM or GA4 identifier, account screenshot, cookie value, request capture or completed evidence form in this repository, a public issue or a docs page. Use placeholders such as `GTM-XXXXXXX` and `G-XXXXXXXXXX`.
- Use synthetic data only. The example has no real form submissions, emails or personal data.
- If you cannot establish a valid legal basis, local review, vendor and transfer safeguards, or evidence before launch, leave analytics switched off. The [launch sign-off](../../operations/launch/) lists the gates and no-go conditions.
