---
title: Personalization (P01–P03)
description: Controller and audience worksheet, data-flow and storage inventory, and deployment copy validation guides with blank evidence templates and synthetic examples.
---

Last reviewed: 2026-12-30.

These three guides establish **who is responsible, what actually happens, and whether what users see matches it**. Complete them before any public launch and revisit them whenever a market, route, vendor or notice changes. Blank templates are downloadable under [Templates](../../templates/evidence/); copy them to private storage before filling them in.

**Public closure means the guide exists. Each adopting controller separately opens private deployment tasks, records reviewer, date, evidence and next review, justifies inapplicability and keeps unresolved gates off.** Never put real controller details, receipts, contracts, screenshots or network captures in public issues.

## P01 Controller and audience worksheet

**Why and accountable role:** the privacy lead needs to identify who is responsible for the deployment and which rules apply to each audience and route. Without this, notices and legal bases cannot be correct.

**Definition of done for an adopter:** legal name, address, contact, representative and DPO if applicable, countries, languages, authority and complaint channels are verified. Local cookie law, children's rules, sensitive contexts and vulnerable audiences are reviewed. Unsupported audiences or routes are excluded.

### Procedure

1. Identify the controller for the site and analytics: legal entity, registered address, privacy contact, EU/EEA representative under GDPR Art 27 if required, and DPO under Art 37 if appointed. Confirm who actually determines purposes and means; a processor or agency does not become controller by building the site.
2. List every market (country/region), language and audience the deployment serves. For each, identify the national ePrivacy/cookie statute, the supervisory authority, the complaint route and any stricter local rules.
3. Review children's and vulnerable-audience rules for each market. Age thresholds for valid consent and information duties differ; if the site is directed at children or a vulnerable group, confirm the added safeguards or exclude that audience.
4. Review sensitive contexts (health, finance, employment, education, crisis support) and confirm whether analytics collection is appropriate at all. Exclude unsupported routes, sections or audiences from the approved route map (`A05`).
5. Have legal or privacy review confirm the worksheet and record who approved it and when.

**Blank evidence:** use the controller and audience worksheet ([download](../../templates/controller-worksheet.md)): controller fields, representative/DPO, markets table (country, law, authority, authority guidance, language), audience table (audience, age rules, vulnerability, supported route), exclusions, reviewer and date.

**Synthetic completed example:** Example GmbH (`example.test`) operates `example.test` for adults in one EU member state; privacy contact `privacy@example.test`; no EU representative or DPO required at its size; markets: one country with national cookie law and authority listed; audiences: general adult visitors; excluded: `/account/*` and support pages; reviewed by synthetic reviewer on 2026-11-15. All names are fake.

**Review trigger:** new market, language, entity, audience, sensitive route, or annual legal review; also when opening a new subdomain or funnel.

**Failure action:** if controller identity, local law or audience rules are unresolved, do not launch in that market or to that audience; exclude the affected routes and record the gap privately until resolved.

**References:** GDPR Arts 4, 12–14, 27, 37–39 and national ePrivacy statutes; Commission information obligations (L3); EDPB guidance (L2). Checked 2026-12-30 in [References](../../references/).

## P02 Data-flow and storage inventory

**Why and accountable role:** the engineer needs to reconcile the implementation with disclosures and vendor records. An inventory that only lists the app's own cookie will miss the docs host, Google tags, backups and support access.

**Definition of done for an adopter:** browser → host/logs → GTM → GA4 and any exports, processors, support access, forms, proof stores and backups are traced. Actual cookies, local/session storage, pixels, endpoints, purposes, fields, recipients, geography, domains, paths, lifetimes and renewal are inventoried before and after each choice. The docs host is inventoried separately.

### Procedure

1. Draw the data flow for your real deployment: browser, web host and request logs, CDN/security, docs host, GTM container, GA4 property and region, any BigQuery export or other tool, proof/receipt store (if used), email/form processor, support access and backups.
2. On a clean profile, capture the inventory in three states — **before any choice**, **after refusal**, **after grant**, and **after withdrawal** — with dev tools or an authorized proxy.
   - Cookies: name/pattern, host, path, `Secure`/`HttpOnly`/`SameSite`, setter, purpose, contents/fields, lifetime, renewal, deleted on withdrawal?
   - `localStorage` / `sessionStorage`: keys, values, purpose, lifetime.
   - Requests: endpoint host/path, trigger, payload fields, headers (including referrer), purpose, recipient, country/region, whether sent before consent.
   - Pixels, iframes, prefetches, DNS hints or preconnects.
3. Inventory the **docs host (GitHub Pages)** and repository host logs separately. The docs site loads no analytics, but the host processes standard request logs under its own terms.
4. Include processors, support access and backups: who can access what, where data resides, how long backups keep it and how deletion propagates.
5. Reconcile every item with the privacy notice (`L02`), cookie notice (`L03`) and vendor register (`L05`). Remove anything not needed; disclose anything that remains.
6. Re-run the inventory before every release that adds a script, endpoint, cookie, host or vendor, and at least quarterly.

**Blank evidence:** use the data-flow and storage inventory ([download](../../templates/data-flow-storage-inventory.md)): flow diagram, cookies table, storage table, requests/endpoints table, processors and regions, docs host entry, per-state matrix (unknown/refused/granted/withdrawn), owner and review date.

**Synthetic completed example:**

| Item | Type | State seen | Details (synthetic) |
| --- | --- | --- | --- |
| `example_consent` | Cookie | After choice | Host-only on `example.test`, `Path=/`, `SameSite=Lax`, `Secure`, 180-day fixed expiry, purpose: remember choice, not sent to server |
| `_ga` / `_ga_*` | Cookie | After grant only | Set by Google tag on `example.test`, lifetime per GA4 setting, deleted on withdrawal where visible |
| `https://www.googletagmanager.com/gtm.js?id=GTM-XXXXXXX` | Script request | After grant only | Loads container; no request when denied or disabled |
| `https://region1.google-analytics.com/g/collect` | Collection request | After grant only | `page_view` / `generate_lead`; region chosen in sandbox; no form values |
| GitHub Pages request log | Host log | Any docs visit | Standard host logging by GitHub; no docs analytics |
| Proof store | None in demo | — | Production proof adapter decision recorded under `L04` |

**Review trigger:** any new script, tag, cookie, storage key, endpoint, vendor, host, export or change in Google account settings; release changes; quarterly review; after an incident.

**Failure action:** any undocumented request, cookie or recipient must be removed or documented and assessed before launch. Unexpected pre-consent or post-withdrawal traffic blocks launch until resolved (`T01`).

**References:** GDPR Arts 5, 13, 28, 30; EDPB cookie banner task force report (L2); Google consent mode and tag documentation (G1–G4); GitHub Pages data collection (D3). Checked 2026-12-30.

## P03 Deployment and copy validation

**Why and accountable role:** the release owner must prevent example values, stale copy or inconsistent settings from reaching users. The app ships sample policy pages with obvious placeholders; production readiness fails while tokens remain.

**Definition of done for an adopter:** controller, origin, provider, purpose, retention, rights and safeguard fields are replaced in every locale. Visible notices match preference settings and the network/storage inventory. Public contact routes and plain-language comprehension are tested. Production readiness fails on unresolved tokens or material text changes without notice-version review.

### Procedure

1. List every example value and token in the shipped pages, notices, metadata and environment: controller legal name and address, contact, representative/DPO, origin, GTM/GA4 placeholders, provider details, purposes, retention periods, rights contacts, transfer safeguards and dates.
2. Replace them for each locale and route. Bump `noticeVersion` whenever a material change alters purpose, provider, scope or choices; confirm old choices are no longer reused after the release.
3. Read the visible privacy notice, cookie notice and preference dialog side by side. Check that every purpose and optional item shown in preferences matches the notices and the actual network inventory from `P02`; nothing optional is preselected; refusal is as easy as acceptance.
4. Walk the public contact route (email or form), complaint channel and rights contact using synthetic requests only; confirm they work and are monitored.
5. Test plain-language comprehension with someone outside the project (for example a colleague from another role): can they tell who is responsible, what is optional, what happens on reject, and how to withdraw?
6. Run the build/content checks (`pnpm check:docs` covers docs; example validation is tracked in `A07`). Confirm production readiness fails while any placeholder remains.
7. Record reviewer, date, build SHA, container version, notice version and next review privately.

**Blank evidence:** use the deployment and copy validation record ([download](../../templates/deployment-copy-validation.md)): placeholder checklist by locale, visible copy vs settings vs inventory comparison, contact route test, comprehension test note, notice version and approval.

**Synthetic completed example:** Notice version `2026-12-30`; controller "Example GmbH"; origin `https://example.test`; provider "Google Ireland Limited / Google LLC as listed"; retention "2 months events, 2 months users, reset off"; rights contact `privacy@example.test`; placeholder scan: 0 remaining; contact route test: delivered to synthetic inbox; comprehension check: 2/2 readers identified optional analytics and withdrawal; approved by privacy lead (synthetic) on 2026-12-01. All values fake.

**Review trigger:** every release, copy change, locale addition, provider or retention change, new contact channel, or annual legal review. Material notice changes require a fresh choice version.

**Failure action:** if any placeholder remains, visible copy disagrees with settings or actual network behavior, the contact route fails, or material text changed without version review, **fail production readiness** and keep analytics off until corrected and re-approved.

**References:** GDPR Arts 12–14 (L1); Commission obligations and rights (L3); EDPB consent guidelines (L2). Checked 2026-12-30.
