# Next.js consent for GA4 through GTM

Build and verify a Next.js analytics integration that waits for an informed choice. Use the accompanying guides to assess and operate your deployment.

**Current maturity:** the static documentation site and blank templates are implemented under `apps/docs` and published at <https://tamasangyan.github.io/nextjs-gtm-ga4-consent/>. The runnable example, GTM consent template, automated tests and release rehearsal are planned and tracked by open issues listed under [Delivery and maintenance](#delivery-and-maintenance) and in the [issue tracker](https://github.com/tamasangyan/nextjs-gtm-ga4-consent/issues). Nothing here is legal advice or a compliance certification; the material uses EU/EEA rules as a baseline and requires local legal review for every deployment.

## Who this helps

- **Engineer implementing analytics.** Needs a clone that runs without accounts, a consent gate that cannot be bypassed by hydration timing, a build-time ID guard, allowlisted route events and deterministic tests. Success means zero Google traffic before a valid choice and proven cleanup on withdrawal.
- **GTM publisher.** Needs an inspectable consent template, exact triggers, three measurement tags, permission lists and a reproducible runbook. Success means Preview shows consent initialization before any event, one expected event per eligible action, and a published named version with a tested rollback.
- **Controller accountable for launch.** Needs a clear separation between demo behavior and legal decisions, with guides for audience, notices, legal basis, vendor roles, transfers, retention, rights, incidents and sign-off. Success means the private evidence pack is complete, reviewed and revisited on defined triggers; if a gate fails, analytics stays off.

## What ships

- **Runnable local example** (planned, `A01`–`A09`): a Next.js App Router demo with a consent banner and preferences dialog, versioned choice storage, a consent-gated GTM loader, route-based page views, a synthetic lead endpoint, original privacy and cookie sample pages, and a disabled-by-default build.
- **Reproducible web container instructions and consent template** (planned, `A04`, `D03`): an inspectable GTM template with restricted permissions, a manual reproduction procedure, data-layer variable definitions and exact triggers for three tags; no opaque production container export.
- **Static documentation** (implemented, `D01`; expanded by `D02`–`D05`): task-oriented guides built with Astro Starlight, local search, downloadable blank forms, last-reviewed dates and a reader path from quickstart through operations.
- **Automated tests** (planned, `A08`, `A09`, `C01`): unit tests with fake clocks and mocked bridge, contract checks against the event fixture, and intercepted browser tests on Chromium, Firefox and WebKit that block external traffic and assert network, cookie, focus and event outcomes.
- **Private-use checklists** (implemented as guides and blank templates, `P01`–`O04`, `D05`): controller worksheet, privacy and cookie notices, cookie inventory, consent evidence record, rights and incident logs, change records and launch sign-off. Completed forms belong in private storage, never in this repository.

## User journeys

| Journey | Expected behavior | Expected network outcome |
| --- | --- | --- |
| First visit and refusal | The banner identifies the operator and Google, offers **Reject optional** and **Allow analytics** with equal prominence, links to privacy and cookie information, and keeps the site usable. Preferences start with Analytics off. | No GTM script, no vendor queue, no Google collection request, and no analytics cookie before or after refusal. A refusal choice is stored for the fixed lifetime if storage is writable. |
| Grant on the current page | Saving is explicit; the choice is read back and validated before enabling. The loader initializes GTM once, waits for the consent template to acknowledge the update, then emits one page view for the current eligible route. | One GTM script load from `googletagmanager.com`, one consent initialization, and one `page_view` request for the approved route after the grant is acknowledged. |
| Navigate and submit | Each distinct committed eligible path emits one page view (`/`, `/about`, `/contact`). A successful synthetic lead submission emits one `generate_lead` event with no submission parameters. | One page view per transition; one lead event only after an accepted synthetic response; no event when the route or lead is excluded. |
| Revisit | A valid unexpired choice restores the choice after mount, revalidates, and emits one page view for the current route. No choice means the effective default remains denied. | A valid restored grant produces the same single load and single page view as a fresh grant; absence, expiry or invalidity produces zero Google requests. |
| Change mind or withdraw | Footer controls stay available, including on error pages. Withdrawal closes the gate synchronously, clears queues and path state, updates all four consent types to denied, notifies other tabs and deletes visible owned `_ga*` cookies. | After withdrawal, no new collection request is emitted, and a reload starts in a denied document. Already-sent requests cannot be recalled. |
| Expiry or notice change | A choice past `expiresAt`, a malformed or conflicting cookie, a changed `noticeVersion` or a blocked-storage failure keeps tracking off and asks for a new choice. | No GTM load or analytics cookie while invalid; a completed new choice follows the grant journey. |
| Disabled or broken vendor | A blank or malformed ID, mismatched origin, unapproved route, blocked script, timeout or tracker exception leaves navigation and the lead form working. | Zero Google requests when disabled or blocked; pending events are discarded on failure or withdrawal and never replayed after a later grant. |

## Architecture and trust boundaries

Two apps share one private pnpm workspace and one committed lockfile. The docs app is static and independent of the example; the example needs a running Next server only for the synthetic `POST /api/demo-lead` route. Only the static docs build is deployed to GitHub Pages.

```text
Browser (Next.js App Router)
  |
  |-- Server-rendered page + one client ConsentProvider
  |     |-- unknown / denied / invalid / failure --> no GTM, no vendor queue, no Google requests
  |     `-- valid grant --> loader (single instance, generation token)
  |                            |-- window.dataLayer (append-only)
  |                            |-- GTM script (validated ID + origin + approved route)
  |                            `-- bounded app queue of permitted events while loading
  |
  |-- Narrow window bridge: exampleConsentGet / exampleConsentRegister / exampleConsentAck
  |-- POST /api/demo-lead: synthetic fixed choices only, in-memory dedupe, no body logging
  |
  v
GTM web container (one intended container)
  |-- Consent Initialization - All Pages
  |     |-- setDefaultConsentState: analytics_storage, ad_storage, ad_user_data, ad_personalization = denied
  |     |-- synchronous bridge read + registered change listener
  |     `-- updateConsentState: analytics_storage granted only for a valid true choice
  |-- Google tag (send_page_view=false) on every document
  |-- GA4 Event page_view  <-- exact custom event agency_page_view (page_location, page_title)
  `-- GA4 Event generate_lead <-- exact custom event agency_lead (no submission parameters)
  |
  v
GA4 web stream (placeholder destination only in the container runbook)

Docs build (Astro Starlight, static) --> GitHub Pages (no analytics, no third-party scripts)
```

**Build-time boundary:** the example reads a literal `NEXT_PUBLIC_GTM_ID` once at build time, accepts only `^GTM-[A-Z0-9]+$`, defaults it to blank, and requires an explicit matching `NEXT_PUBLIC_SITE_ORIGIN` (HTTPS in production, loopback only in tests) plus an approved route and validated consent. There is no GA measurement ID, API secret, direct gtag.js install, iframe fallback, preconnect, DNS hint, server-side tracking or advanced cookieless ping in the app. Previews and docs builds stay blank.

**Vendor boundary:** GTM is the only script origin the example is allowed to load after a valid grant, and GA4 is reachable only through the container's reviewed tags. The container never uses Custom HTML for consent. The app cannot control Google's own runtime after load; inspection of the transition for residual requests is a release gate.

**Docs boundary:** the Starlight build contains only static content, local assets and local search. It has no live demo, no reader tracking and no third-party embed. GitHub Pages itself is a hosting service and processes request logs under its own terms; document that separately in the deployment inventory (`P02`).

## Consent and event contract

- **Storage:** URL-encoded JSON in a host-only `example_consent` cookie with `Path=/`, `SameSite=Lax`, and `Secure` on HTTPS (HTTPS is required outside localhost). Fields are `schema: 1`, `noticeVersion`, `decidedAt`, `expiresAt` (integer UTC epoch milliseconds), `necessary: true`, and `analytics: boolean`. Validation checks exact keys and types, schema and notice version, timestamps, maximum lifetime, malformed encodings and conflicting duplicate cookies. Both choices use the same illustrative 180-day maximum measured from the action, with no rolling refresh. A material change to purpose, provider or scope bumps `noticeVersion` and requires a new choice.
- **Defaults and grant:** all four Google consent types are denied by default, in the app before GTM exists and again in the container's consent template. The template grants only `analytics_storage`, and only for a valid true result from the synchronous bridge; the three ad keys remain denied in every update. Missing bridge or invalid values stay denied. After `updateConsentState`, a third narrowly permitted call acknowledges the update; events flush only after acknowledgement and script load, and all three measurement tags require `analytics_storage`.
- **Withdrawal:** closes the application gate synchronously even if storage fails, clears queues and path state, invalidates late callbacks, updates all four permissions to denied via the registered listener, informs same-origin tabs, and deletes visible owned `_ga` and `_ga_*` cookies at configured domains and paths. A stale grant that cannot be overwritten is expired and surfaced. Client code cannot recall requests already sent or reliably unload vendor runtime.
- **Allowed metadata:** fixed route map for `/`, `/about` and `/contact` to safe titles and canonical origin + pathname; no search, hash, dynamic identifiers, user-supplied titles or raw referrer. Excluded, error, unknown or query/hash-bearing landings never load GTM. A restrictive `Referrer-Policy` plus safe configuration of `page_location`, `page_title` and suppressed `page_referrer` are reviewed against automatic collection.
- **Event mapping:** two exact custom events: `agency_page_view` carries `event`, `page_location` and `page_title` and maps to GA4 `page_view` with both Data Layer Variables; `agency_lead` carries `event` only and maps to GA4 `generate_lead` with no submission parameters. The Google tag uses boolean `send_page_view=false`. Dedupe emits once on first grant or restore for the current eligible route, then once per distinct committed path, tolerating Strict Mode and allowing A → B → A.
- **Lead demo:** `POST /api/demo-lead` accepts a fixed synthetic choice with an idempotency token, validates server-side and exercises rejected, test and accepted outcomes without personal fields, email, external services, persistent storage or body logging. A lead event emits once only after `accepted` when consent is eligible from submission through success in the same generation; processed IDs stay marked even when suppressed and are never replayed after a later grant. Memory dedupe is per document, not production server idempotency.
- **Failure handling:** missing IDs, malformed origins, blocked storage, script errors, timeouts and exceptions keep the site usable and tracking off. Persistence failures show a nonblocking warning with reset instructions. Pending events are bounded and discarded on failure, timeout or revocation. Revalidation runs on a timer, before each dispatch, on visibility/focus and on `pageshow` (including back-forward cache), with `BroadcastChannel`, storage reread and a bounded polling fallback.

## Privacy responsibilities

Demo behavior is not a legal decision. Each adopting controller must make and record its own decisions before launch:

- **Who and where:** identify the controller, representative and contact, applicable countries, local ePrivacy and GDPR rules, authority and complaint channels, and exclude unsupported audiences or routes (`P01`).
- **What actually happens:** reconcile the implementation, docs host and all processors with the notices in a data-flow and storage inventory (`P02`), and replace every example value before release (`P03`).
- **Legal basis and notices:** distinguish strictly necessary terminal access from optional analytics, document the chosen basis and necessity assessment (`L01`), publish GDPR Arts 12–14 information (`L02`), and make the cookie notice and equal choices accurate (`L03`).
- **Evidence and renewal:** approve a proportionate consent proof and renewal method that minimizes new identifiers; an editable browser cookie alone is weak proof (`L04`).
- **Vendors and transfers:** verify Google contracting entities, processing terms, hosting subprocessors and roles (`L05`), then record the Chapter V transfer route and safeguards (`L06`).
- **Accountability and risk:** screen for Article 30, DPO/representative, DPIA and high-risk criteria (`L07`), and keep rights, deletion, incident and change control procedures tested (`O01`–`O04`).
- **Evidence requirements:** blank templates live in the docs under `templates/`; completed records, approvals, contracts, screenshots and captures stay in private storage. Never open public issues containing consent receipts, request logs, contracts, account screenshots or network captures.
- **No-go conditions:** no valid legal basis or local review, unresolved placeholders, unverified consent ordering, unexpected pre-consent or post-withdrawal traffic, an ineffective transfer route, or an unassigned reviewer or rollback owner. When any gate is unresolved, analytics stays off.

## Verification and release criteria

A release is justified only when all of the following are demonstrated and recorded privately:

- **Zero pre-grant Google traffic:** before a valid grant, and after a denied reload, clean profiles show no Google script loads, collection requests, hints or analytics cookies, including through proxies (`T01`).
- **Expected events only:** one page view per eligible transition and one lead event per accepted eligible submission, with expected payload keys and no sensitive data, verified in a sandbox container and then in a clean browser (`D03`, `D04`).
- **Withdrawal proven:** the transition to denied shows no unexpected residual requests; owned cookies are removed; a reload starts denied; cross-tab and expiry behavior work (`T01`).
- **Accessible controls:** equal prominence, keyboard and screen-reader use, focus trapping only in the modal, restored focus, zoom, mobile and reduced motion are checked; automated axe checks are supported by manual review (`A03`, `A09`).
- **Reproducible setup:** a fresh clone builds and passes checks from the committed lockfile without accounts; the container can be reproduced from the documented template and permission list (`A01`, `D03`).
- **Checked deployment:** the docs workflow deploys only from trusted `main` after checks, and deep links, assets, search and downloads work under the base path (`C02`).
- **Mocked versus external evidence:** deterministic tests and intercepted browser runs prove app behavior against controlled responses; they do not prove live GA4 or GTM settings. Only sanctioned sandbox evidence does, and that evidence stays private.

## Non-goals

- Legal certification, compliance guarantees or turnkey legal notices that fit every jurisdiction.
- A general-purpose CMP, consent receipt hosting service or public logging endpoint.
- Advertising tags, Meta or other marketing pixels, remarketing, user-provided data, User-ID, advanced cookieless pings or server-side GA4.
- A real CRM, email delivery, CAPTCHA, persistent database or production data processing in the example.
- Deploying the Next.js app to GitHub Pages; Pages hosts only the static docs build.
- Copying or exporting an opaque production GTM container; the template is original, inspectable and reproducible.

## Delivery and maintenance

Work is organized in open GitHub issues with stable IDs. Every issue body lists objective and user outcome, scope and files, dependencies, acceptance criteria, evidence or docs links and exclusions. Labels group work by area and include `launch-gate`, `privacy`, `docs`, `example`, `tracking`, `accessibility`, `testing`, `ci`, `operations`, `personalization`, `technical` and `legal`.

| Milestone | Outcome | Issue IDs |
| --- | --- | --- |
| Foundation | Reproducible two-app workspace with pinned runtimes, ignore rules and `PRODUCT.md` | [`A01`](https://github.com/tamasangyan/nextjs-gtm-ga4-consent/issues/19) |
| Example | Consent storage, accessible UI, gated loader, route events, synthetic leads, sample policy pages and automated tests | [`A02`](https://github.com/tamasangyan/nextjs-gtm-ga4-consent/issues/20)–[`A09`](https://github.com/tamasangyan/nextjs-gtm-ga4-consent/issues/27) |
| Setup guides | Starlight docs, implementation walkthrough, GA4/GTM runbook, verification and launch pack | [`D01`](https://github.com/tamasangyan/nextjs-gtm-ga4-consent/issues/28)–[`D05`](https://github.com/tamasangyan/nextjs-gtm-ga4-consent/issues/32) |
| Privacy pack | Personalization, legal, technical and operational guides with blank templates | [`P01`](https://github.com/tamasangyan/nextjs-gtm-ga4-consent/issues/1)–[`P03`](https://github.com/tamasangyan/nextjs-gtm-ga4-consent/issues/3), [`L01`](https://github.com/tamasangyan/nextjs-gtm-ga4-consent/issues/4)–[`L07`](https://github.com/tamasangyan/nextjs-gtm-ga4-consent/issues/10), [`T01`](https://github.com/tamasangyan/nextjs-gtm-ga4-consent/issues/11)–[`T04`](https://github.com/tamasangyan/nextjs-gtm-ga4-consent/issues/14), [`O01`](https://github.com/tamasangyan/nextjs-gtm-ga4-consent/issues/15)–[`O04`](https://github.com/tamasangyan/nextjs-gtm-ga4-consent/issues/18) |
| CI and Pages | Read-only checks, contract and link checks, static-only Pages deployment | [`C01`](https://github.com/tamasangyan/nextjs-gtm-ga4-consent/issues/33), [`C02`](https://github.com/tamasangyan/nextjs-gtm-ga4-consent/issues/34) |
| Rehearsal | Fresh-clone, live Pages, sandbox and disabled-ID rehearsal with sanitized limitations | [`R01`](https://github.com/tamasangyan/nextjs-gtm-ga4-consent/issues/35) |

**Review roles:** an engineering owner, a privacy lead and an analytics or GTM owner are named for each deployment, with deputies. Public documentation changes are reviewed like code; changes to tags, events, consent storage or data fields require privacy review before merge.

**Change triggers:** every release or material change; monthly network scans; quarterly permissions, vendor, transfer and deletion review; annual legal review and staff training. A new technology, legal change or vendor change reopens review immediately. Material changes to purpose, provider or scope bump the notice version and require a fresh choice.

**Rollback:** GTM containers roll back to a previous named version independently of app deployments; app rollback clears the GTM ID and rebuilds/redeploys or restores the previous build; the docs site rolls back to a good commit. Emergency steps and residual-traffic checks are in the docs.

**Success tracking:** progress is measured through issue acceptance, deterministic tests, reproductions of the runbook in a sandbox and sanitized rehearsal results. The public docs and repository do not track readers.
