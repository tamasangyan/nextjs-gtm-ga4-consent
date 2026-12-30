# nextjs-gtm-ga4-consent

A Next.js example for consent-gated GA4 through Google Tag Manager, with setup, verification and GDPR operations guides on GitHub Pages.

## Status and legal scope

- **Current state:** the documentation site in [`apps/docs`](apps/docs) is implemented as a static Astro Starlight build and deploys to GitHub Pages after checks pass. The runnable Next.js example, inspectable GTM consent template, automated test suites and release rehearsal are planned and tracked in the [delivery plan](PRODUCT.md#delivery-and-maintenance) and the [open issues](https://github.com/tamasangyan/nextjs-gtm-ga4-consent/issues). Commands for the example are documented once the corresponding code is in the tree.
- **Nothing here runs analytics.** The docs site loads no analytics, no third-party fonts and no third-party search. The planned example must make zero Google requests with a blank `NEXT_PUBLIC_GTM_ID`.
- **Not legal advice.** The guides use EU/EEA rules (GDPR and ePrivacy) as a baseline. National law, supervisory-authority guidance and vendor terms differ and change. Each controller must obtain local legal review and keep analytics off when it cannot establish a valid legal basis, safeguards and evidence.
- **No compliance guarantee.** Following the checklist makes a deployment auditable; it does not certify compliance.

## What it is for

Build and verify a Next.js analytics integration that waits for an informed choice. Use the accompanying guides to assess and operate your deployment.

The repository serves three roles with separate responsibilities:

- **Engineers** implement one client-side consent gate, a build-time GTM loader, allowlisted route events and a synthetic lead endpoint.
- **GTM publishers** reproduce an inspected consent template and three measurement tags without Custom HTML, prove the ordering in Preview and manage container versions.
- **Controllers** decide whether launch is justified, record private evidence and keep the legal basis, notices, vendor terms, transfers and retention under review.

## Working quickstart (documentation site)

Prerequisites: Node.js 24 LTS (see [`.nvmrc`](.nvmrc); use 24.21.0), pnpm `12.30.1` (pinned in `packageManager`), and Git. No accounts or credentials are needed.

```sh
git clone https://github.com/tamasangyan/nextjs-gtm-ga4-consent.git
cd nextjs-gtm-ga4-consent
pnpm install --frozen-lockfile
pnpm dev:docs
```

Open <http://localhost:4321/nextjs-gtm-ga4-consent/>. Expected result: the documentation home page loads with the task-oriented sidebar, and the quickstart link. Stop the dev server with `Ctrl+C`.

Build and verify the static site exactly as CI does:

```sh
pnpm check:docs
```

Expected result:

- `pnpm build:docs` writes `apps/docs/dist`.
- `pnpm check:links` reports no broken internal links or missing assets.
- `pnpm check:contract` reports the required pages, guide IDs and downloads present, and no analytics or external scripts in the built pages.
- `pnpm check:public-content` reports no private or sensitive strings in tracked files.

Type checking runs before the build. A final smoke test serves the output under the project path. Preview the production build to try local Pagefind search.

```sh
pnpm preview:docs
```

Open <http://localhost:4321/nextjs-gtm-ga4-consent/>. The site is built for a project Pages subpath by default; set `SITE_ORIGIN` and `BASE_PATH` to test a custom domain or root site (see [Build, deploy and disable](apps/docs/src/content/docs/setup/deploy.md)).

### Planned example app

The Next.js example and its test suites are specified but not yet in the tree. The issues `A01`–`A09` track the implementation, including the expected root commands `dev:example`, `build:example`, `test` and `test:e2e`. Do not expect those commands to work until the corresponding issues are closed.

## Default-off behavior and isolated testing

The implementation contract requires the following behavior once the example lands:

- A layout is server-rendered with one persistent client provider. Before a validated choice, during hydration, without JavaScript, when storage throws or when identifiers or routes are not approved, the site permits normal use without Google and no GTM script, vendor queue or analytics cookie exists.
- `NEXT_PUBLIC_GTM_ID` is read literally at build time, must match `^GTM-[A-Z0-9]+$`, and is blank by default. A build also requires an explicit matching `NEXT_PUBLIC_SITE_ORIGIN` and an approved route before loading anything.
- The example ships only synthetic fixtures and a synthetic `POST /api/demo-lead` endpoint. It stores no personal data, sends no email, calls no external service and logs no request body.
- Tests run against controlled responses and a disposable sandbox destination, never a live property. Automated unit, contract and intercepted browser tests are planned under `A08` and `A09`.

## Event and consent mapping

| Trigger (GTM) | App payload | Tag and expected result |
| --- | --- | --- |
| Initialization – All Pages | No app event | Google tag with boolean `send_page_view=false` on every document and reviewed privacy settings |
| Exact custom event `agency_page_view` | `event`, `page_location`, `page_title` | GA4 Event `page_view` with both Data Layer Variables |
| Exact custom event `agency_lead` | `event` only | GA4 Event `generate_lead` with no submission parameters |

The consent template sets four consent types to `denied` by default (`analytics_storage`, `ad_storage`, `ad_user_data`, `ad_personalization`) and grants only `analytics_storage`, only for a valid choice. All three measurement tags require `analytics_storage`; the consent template never has that check.

## Documentation and product

- [PRODUCT.md](PRODUCT.md) — product definition, user journeys, trust boundaries, contract summary, delivery milestones and non-goals.
- [Documentation source](apps/docs/src/content/docs/index.mdx) — start with the [quickstart](apps/docs/src/content/docs/start/quickstart.md), then follow the reader path through implementation, setup, verification, compliance, templates, operations and [references](apps/docs/src/content/docs/references.md).
- The rendered documentation site is live at <https://tamasangyan.github.io/nextjs-gtm-ga4-consent/> and is deployed from `main` by `.github/workflows/pages.yml` to GitHub Pages after checks pass.
- Work is tracked in the repository's [issue tracker](https://github.com/tamasangyan/nextjs-gtm-ga4-consent/issues) using stable IDs for the example, documentation, CI, rehearsal and compliance guides.
- [CONTRIBUTING.md](CONTRIBUTING.md) and [SECURITY.md](SECURITY.md) cover safe contributions and private vulnerability reporting.

## Agent skills

The root [`skills/`](skills) folder packages the repository's guidance as Agent Skills (`SKILL.md` with YAML frontmatter), one for implementation and one for follow-up compliance operations:

- [`nextjs-consent-ga4-integration`](skills/nextjs-consent-ga4-integration/SKILL.md) — implement, review or debug the Next.js consent gate, versioned choice cookie, Consent Mode v2 template, gated GTM loader, allowlisted `agency_page_view`/`agency_lead` events and verification matrix.
- [`ga4-consent-followup`](skills/ga4-consent-followup/SKILL.md) — run the controller, legal, technical and operational follow-up (`P01`–`P03`, `L01`–`L07`, `T01`–`T04`, `O01`–`O04`) with checklists, definitions of done, private evidence templates, rollback, launch sign-off and recurring review.

The skills are self-contained summaries; the linked documentation pages remain the normative source and nothing here is legal advice.

## Private launch checklist

Copy the blank forms from the documentation to private storage before filling them in. Never commit completed forms, real consent records, account screenshots, network captures or contracts to this repository or to public issues.

- [Launch sign-off](apps/docs/src/content/docs/operations/launch.md) — reviewer roles, release decision, change triggers and open risks (`O04`, `D05`).
- [Compliance guides](apps/docs/src/content/docs/compliance/legal.md) — `P01`–`P03`, `L01`–`L07`, `T01`–`T04` and `O01`–`O04`.
- [Blank templates](apps/docs/public/templates/README.md) — downloadable privacy, cookie, evidence, rights and operations records.
- No-go conditions: unresolved placeholders, unverified consent ordering, unexpected pre-consent or post-withdrawal traffic, missing legal basis or vendor/transfer review, or a broken withdrawal path.

## Rollback

- **GTM changes:** publish the previous named container version, or pause the affected tags, then repeat the verification in [Verification](apps/docs/src/content/docs/verify/tag-assistant.md). Container changes do not require an app release.
- **App changes:** clear `NEXT_PUBLIC_GTM_ID` and rebuild/redeploy, or deploy the previous known-good build. Purging stale assets and retesting a denied session is part of the rollback.
- **Docs changes:** revert to the last good commit on `main` or re-run the Pages workflow for a verified commit.
- **Emergency stop:** follow [Rollback and emergency stop](apps/docs/src/content/docs/operations/rollback.md). Withdrawal closes the app gate immediately. Check for residual vendor traffic; historical erasure is a separate process (`O01`).

## Contributing and license

Contributions are welcome under the terms in [CONTRIBUTING.md](CONTRIBUTING.md). Use synthetic data only, keep fixtures fake, run the checks and request review for tag or data changes. Report security or privacy issues privately as described in [SECURITY.md](SECURITY.md).

Original code and prose in this repository are licensed under the [MIT License](LICENSE), copyright 2026 Tamás Ángyán. Linked third-party documentation and vendor services remain subject to their own terms.
