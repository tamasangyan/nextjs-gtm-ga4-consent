---
name: ga4-consent-followup
description: Complete the manual legal, privacy and operational follow-up that keeps a consent-gated GA4/GTM Next.js deployment accountable under GDPR and ePrivacy (EU/EEA baseline). Use after technical integration or before launch to run controller and audience worksheets, data-flow and storage inventories, legal basis, privacy and cookie notices, consent proof, vendor and transfer records, DPIA screening, technical verification, retention, hosting and security, rights and deletion, GTM publishing and rollback, incident drills, launch sign-off and recurring review.
---

# GA4 consent follow-up: legal, privacy and operations

Use this skill after the technical integration in `nextjs-consent-ga4-integration` (or before enabling production analytics) to complete and evidence the controller-side work behind a consent-gated GA4/GTM deployment. It condenses the repository's `P01`–`P03`, `L01`–`L07`, `T01`–`T04` and `O01`–`O04` guides into actionable checklists and definitions of done.

**Legal boundary.** This skill is not legal advice, certification or a compliance guarantee. It uses EU/EEA rules (GDPR and ePrivacy) as a baseline; national law, supervisory-authority guidance and vendor terms differ and change. Each controller must obtain local legal review, record its own decisions and evidence privately, and keep analytics off when it cannot establish a valid legal basis, safeguards and evidence.

## Ground rules

- **Public repository vs private evidence.** Blank templates live in `apps/docs/public/templates/`. Copy a template to private, access-controlled storage before filling it in. Never commit completed forms, real consent records, contracts, account screenshots, network captures, cookies, request logs or live identifiers to this repository, docs pages or public issues.
- **Synthetic data and placeholders only in public work.** Use `[CONTROLLER LEGAL NAME]`, `privacy@example.test`, `https://example.test`, `GTM-XXXXXXX` and `G-XXXXXXXXXX`. The repository's public-content check scans tracked files for live-looking IDs, absolute local paths, tokens and private keys.
- **Public closure is not deployment closure.** The public guide or blank template existing means the repository is complete; every adopting controller separately opens private deployment tasks, records reviewer, date, evidence reference and next review, justifies any "not applicable", and keeps unresolved gates off.
- **Named ownership and deputies.** Before review starts, name and record privately at least: an **engineering owner** (build, consent gate, headers, hosting, rollback, tests), a **privacy lead** (worksheet, notices, legal basis, vendors, transfers, risk, rights), an **analytics/GTM owner** (GA4 settings, container, tags, retention, Preview and clean-browser proof) and a **controller approver** (final release decision and risk acceptance), each with a deputy. If a required reviewer or deputy is unavailable, launch waits.
- **Stop rule.** If any consent, legal-basis, transfer, traffic or security gate fails or is unresolved, reject launch and keep analytics off: leave `NEXT_PUBLIC_GTM_ID` blank in production and/or pause the GTM measurement tags.

## Workflow

1. **Personalization (`P01`–`P03`)** — who is responsible, what actually happens, and whether visible copy matches it.
2. **Legal and policy (`L01`–`L07`)** — bases, notices, consent proof, vendors, transfers, accountability and risk.
3. **Technical controls (`T01`–`T04`)** — verification matrix, minimization, retention and hosting/security.
4. **Operations (`O01`–`O04`)** — rights/deletion, GTM change control, incident drills, launch sign-off and recurring review.
5. **Launch sign-off** — assemble the private evidence pack, check every gate and delivery criterion, record the release decision.
6. **Operate and review** — run the cadence, reopen review on change triggers and stop collection when a gate fails.

Each section below states the accountable role, the definition of done from the repository guides, the procedure as a checklist, the blank template and the failure action/review trigger.

## 1. Personalization (`P01`–`P03`)

### P01 — Controller and audience worksheet

**Owner:** privacy lead. **Template:** `apps/docs/public/templates/controller-worksheet.md`.

**Definition of done:** legal name, address, contact, representative and DPO (if applicable), countries, languages, authority and complaint channels are verified. Local cookie law, children's rules, sensitive contexts and vulnerable audiences are reviewed. Unsupported audiences or routes are excluded.

- [ ] Identify the controller for site and analytics: legal entity, registered address, privacy contact, EU/EEA representative under GDPR Art 27 if required, DPO under Art 37 if appointed.
- [ ] List every market (country/region), language and audience. For each, record the national ePrivacy/cookie statute, supervisory authority, complaint route and any stricter local rules.
- [ ] Review children's and vulnerable-audience rules per market (age thresholds for valid consent and information duties differ); confirm added safeguards or exclude that audience.
- [ ] Review sensitive contexts (health, finance, employment, education, crisis support) and decide whether analytics collection is appropriate; exclude unsupported routes/sections from the approved route map (`A05`).
- [ ] Obtain legal/privacy review confirmation and record who approved it and when.

**Failure action:** if controller identity, local law or audience rules are unresolved, do not launch in that market or to that audience; exclude affected routes and record the gap privately until resolved. **Review trigger:** new market, language, entity, audience, sensitive route, subdomain or funnel; annual legal review.

### P02 — Data-flow and storage inventory

**Owner:** engineering, reconciled by privacy lead. **Template:** `apps/docs/public/templates/data-flow-storage-inventory.md`.

**Definition of done:** browser -> host/logs -> GTM -> GA4 and any exports, processors, support access, forms, proof stores and backups are traced. Actual cookies, local/session storage, pixels, endpoints, purposes, fields, recipients, geography, domains, paths, lifetimes and renewal are inventoried before and after each choice. The docs host is inventoried separately.

- [ ] Draw the real data flow: browser, web host and request logs, CDN/security, docs host, GTM container, GA4 property and region, any BigQuery/export/other tool, proof/receipt store, email/form processor, support access and backups.
- [ ] On a clean profile, capture the inventory in four states: **before any choice**, **after refusal**, **after grant**, **after withdrawal**, using dev tools or an authorized proxy.
- [ ] For cookies record: name/pattern, host, path, `Secure`/`HttpOnly`/`SameSite`, setter, purpose, contents/fields, lifetime, renewal, whether deleted on withdrawal.
- [ ] For `localStorage`/`sessionStorage` record: keys, values, purpose, lifetime.
- [ ] For requests record: endpoint host/path, trigger, payload fields, headers including referrer, purpose, recipient, country/region, whether sent before consent.
- [ ] Record pixels, iframes, prefetches, DNS hints or preconnects.
- [ ] Inventory the docs host (GitHub Pages, which processes standard request logs under its own terms) and repository host logs separately; include processors, support access and backups (who can access what, where data resides, backup lifetime and deletion propagation).
- [ ] Reconcile every row with the privacy notice (`L02`), cookie notice (`L03`) and vendor register (`L05`); remove anything not needed and disclose anything that remains.
- [ ] Re-run before every release that adds a script, endpoint, cookie, host or vendor, and at least quarterly.

Expected baseline items include the necessary `example_consent` choice cookie, optional `_ga`/`_ga_*` cookies set only after grant, one `googletagmanager.com/gtm.js` script load only after grant, GA4 collection requests only after grant (`page_view`/`generate_lead`), the docs host request log, and (in the demo) no proof store.

**Failure action:** any undocumented request, cookie or recipient must be removed or documented and assessed before launch. Unexpected pre-consent or post-withdrawal traffic blocks launch until resolved (`T01`). **Review trigger:** any new script, tag, cookie, storage key, endpoint, vendor, host, export or Google account setting change; releases; quarterly; after an incident.

### P03 — Deployment and copy validation

**Owner:** release owner with privacy lead. **Template:** `apps/docs/public/templates/deployment-copy-validation.md`.

**Definition of done:** controller, origin, provider, purpose, retention, rights and safeguard fields are replaced in every locale. Visible notices match preference settings and the network/storage inventory. Public contact routes and plain-language comprehension are tested. Production readiness fails on unresolved tokens or material text changes without notice-version review.

- [ ] List every example value/token in shipped pages, notices, metadata and environment: controller legal name and address, contact, representative/DPO, origin, GTM/GA4 placeholders, provider details, purposes, retention periods, rights contacts, transfer safeguards and dates.
- [ ] Replace them for every locale and route. Bump `noticeVersion` whenever a material change alters purpose, provider, scope or choices; confirm old choices are no longer reused after release.
- [ ] Read the visible privacy notice, cookie notice and preference dialog side by side; verify every purpose and optional item matches the notices and the actual `P02` network inventory; no optional preselection; refusal as easy as acceptance.
- [ ] Walk the public contact route, complaint channel and rights contact with synthetic requests only; confirm they work and are monitored.
- [ ] Run a plain-language comprehension check with someone outside the project: can they tell who is responsible, what is optional, what happens on reject and how to withdraw?
- [ ] Run build/content checks (`pnpm check:docs` covers the docs site; example validation is tracked in `A07`); confirm production readiness fails while any placeholder remains.
- [ ] Record reviewer, date, build SHA, container version, notice version and next review privately.

**Failure action:** if any placeholder remains, visible copy disagrees with settings or actual network behavior, the contact route fails, or material text changed without version review, **fail production readiness** and keep analytics off until corrected and re-approved. **Review trigger:** every release, copy change, locale addition, provider/retention change, new contact channel, annual legal review.

## 2. Legal and policy (`L01`–`L07`)

### L01 — Legal-basis and necessity matrix

**Owner:** controller, supported by privacy lead. **Template:** `apps/docs/public/templates/legal-basis-necessity-matrix.md`.

**Definition of done:** the national ePrivacy implementation and a GDPR basis are documented for each operation. Any strictly necessary choice storage is justified. Analytics relies on freely given, specific, informed, affirmative consent under the example model. Enquiry handling, evidence and host security grounds are separated. Legitimate interest assessments are recorded where relied on. No bundled consent, forced access, silent assent or optional preselection exists.

- [ ] List every operation: storing/reading `example_consent`, loading the GTM script, setting `_ga*` cookies, sending GA4 events, recording a proof receipt if used, handling enquiries, keeping security logs, exports and backups.
- [ ] For each operation document data and recipients/geography (link `P02`), the ePrivacy Art 5(3) rule (consent or strict necessity for terminal access; justify the choice cookie as strictly necessary to remember and honour the choice, not as optional analytics), the GDPR basis (for optional analytics under this example: consent under Arts 4(11), 6(1)(a) and 7; separate bases for enquiry handling, evidence and host security), and necessity/proportionality (why this data and retention are needed, why a less intrusive option is not used).
- [ ] Complete a legitimate interest assessment (interest, necessity, balancing) for each operation relying on Art 6(1)(f), including host logs and security.
- [ ] Check consent quality: no bundling with terms, no forced access or consent wall, no silent assent from scrolling or closing, no preselected optional categories, separate choices per purpose, withdrawal as easy as granting.
- [ ] Confirm local law and authority guidance do not require a stricter basis or additional formalities; record reviewer and date.

**Failure action:** if any operation lacks a documented basis or necessity justification, or if consent would be bundled or forced, disable that operation and keep analytics off until the controller approves a compliant design. **Review trigger:** new purpose, tool, data field, market, legal change, annual review.

### L02 — Privacy notice template

**Owner:** privacy lead; approved by controller. **Template:** `apps/docs/public/templates/privacy-notice-outline.md`.

**Definition of done:** the notice covers GDPR Arts 12–14 as applicable — controller/contact, purposes and bases, legitimate interests, data and sources, recipients, international transfers and how to obtain safeguard copies, retention, required vs optional data and consequences, automated decisions, rights, complaint route and withdrawal without affecting prior lawfulness. It is linked before choice and at forms. Approved localized versions are archived.

- [ ] Fill every field from `P01`, `P02` and `L01`; remove any sentence not true for the deployment.
- [ ] Cover: controller identity/contact (and representative/DPO if applicable); purposes and bases; legitimate interests; categories of data and sources; recipients and processors; international transfers and how to request a copy of safeguards; retention per store; whether data is required and consequences of not providing it; automated decision-making (the example has none); rights (access, rectification, erasure, restriction, portability, objection, withdrawal of consent, complaint to a supervisory authority); right to withdraw at any time without affecting prior processing.
- [ ] Explain the analytics choice in plain language: optional measurement via Google Tag Manager/GA4; what is collected (page path/title and minimal event metadata); what is not collected (no form values, raw referrer or advertising); how to withdraw.
- [ ] Link the notice from the banner before any choice, the preferences dialog, the footer on every page including errors, and any form collecting personal data.
- [ ] Test readability and accessibility on mobile and desktop; keep localized versions under version control (privately for production copies) and archive an approved snapshot whenever the notice changes.
- [ ] Confirm the notice matches the `P02` inventory and `L03` cookie notice in substance word for word.

**Failure action:** if the notice is missing required Arts 12–14 information, mismatches actual processing, or is not linked before collection, do not launch; correct and re-approve before enabling analytics or collecting enquiries. **Review trigger:** material change to purpose, data, recipients, transfers, retention, rights contacts or law; each release; annual review.

### L03 — Cookie notice and preference review

**Owner:** product owner with privacy lead. **Template:** `apps/docs/public/templates/cookie-notice-table.md`.

**Definition of done:** an accurate necessary/optional table lists names or patterns, who sets/accesses them, purposes, third parties, lifespan and refresh, refusal effects and change/clearing instructions. Google disclosures and local rules are checked. Equal choice, easy withdrawal and no consent wall are verified on mobile and desktop.

- [ ] Fill the cookie notice table from `P02`: category (necessary/optional), name or pattern, setter/accessor, purpose, third parties, lifetime, renewal, data sent and what happens on refusal.
- [ ] Explain the necessary choice cookie (`example_consent`) as strictly necessary to remember and honour the choice; optional `_ga*` cookies and GA4 requests only after **Allow analytics**, not used for advertising.
- [ ] State clearly what refusal changes: the site works normally; optional analytics cookies and requests do not occur; the choice cookie stays to remember the refusal. Explain how to change the choice (footer **Cookie settings** / **Withdraw analytics**) and how to clear browser cookies.
- [ ] Check Google's own disclosures and local guidance for the specific tags and regions; add local-law wording where required and link the privacy notice.
- [ ] Review UI on mobile and desktop: **Reject optional** and **Allow analytics** equal prominence and equal clicks; optional categories start off; locked necessary storage explained; closing or ignoring the banner is not consent; no consent wall or repeated nagging; withdrawal is one action from the footer on every page.
- [ ] Verify rendered notice and preferences against live network behavior in a clean profile; record reviewer, date and devices tested.

**Failure action:** if the table is inaccurate, a tag or cookie is missing from the notice, refusal is harder than acceptance, or withdrawal is not one action on mobile, block release until fixed and rechecked. **Review trigger:** any new cookie/storage item, vendor, expiry or UI change; quarterly preference review; annual legal review.

### L04 — Consent proof and renewal protocol

**Owner:** controller with privacy lead and engineering. **Template:** `apps/docs/public/templates/consent-evidence-record.md`.

**Definition of done:** a proportionate evidence method and its lawful basis are approved. Versioned banner, options, locale, policy, build and GTM release snapshots are kept, with a demonstrable link to the action where needed. A private receipt uses a random reference, UTC time, version, choice, method and revocation history. Integrity, access and deletion are protected. Raw IP, fingerprints, full URLs, form data and GA joins are avoided. Reconstruction, failure, expiry and renewed consent after material change are tested. An editable browser cookie alone is treated as weak proof.

- [ ] Decide whether durable proof is necessary and proportionate; if yes, approve the evidence method, fields, retention, storage location, access, lawful basis and deletion schedule. Prefer a random reference and minimal metadata over identifiers.
- [ ] Keep immutable snapshots of each approved notice version: banner text, options, locales, privacy/cookie policy versions, app build SHA, container version and date.
- [ ] Receipt fields: random reference, UTC time, notice/choice version, choice, method and revocation history; never full URL, raw IP, fingerprint, form data or GA client ID.
- [ ] Define adapter behavior: if durable recording is required, do not activate until the grant is recorded; if recording fails, stay off with reset guidance. Withdrawal is recorded **after** stopping collection and never delayed for a failed receipt; apply retry and incident handling.
- [ ] Define renewal: fixed 180-day maximum from the action with no rolling refresh; material change bumps `noticeVersion`, requires a new choice and revokes the old choice; document stale-session limitations for already open old clients.
- [ ] Test and record: reconstruct a synthetic receipt from stored metadata; simulate storage failure on grant and withdrawal; test expiry; test a notice-version change requiring re-consent; test deletion of receipt records within the retention schedule.
- [ ] Document why any remaining reliance on the browser cookie is acceptable as supporting evidence, not sole proof.

**Failure action:** if you cannot demonstrate or reconstruct consent, if the proof store would require disproportionate identifiers, or if receipt failure could delay withdrawal, do not enable analytics with that method; revise the protocol or leave analytics off. **Review trigger:** notice version change, build or container release, expiry/renewal test failure, vendor or law change, quarterly review.

### L05 — Vendor roles and contract register

**Owner:** procurement or legal with privacy lead. **Template:** `apps/docs/public/templates/vendor-roles-register.md`.

**Definition of done:** the actual Google contracting entity, Analytics processing terms and GTM terms are verified separately; hosting and other subprocessors, sharing settings and independent/joint controller use are documented. Applicable Art 28 agreements (instructions, security, rights assistance, incident, deletion, audit, subprocessor terms) or Art 26 arrangements are recorded, with applicability or acceptance noted privately.

- [ ] List every vendor in the data flow (`P02`): Google Analytics (GA4), Google Tag Manager, web host, CDN/security, docs host (GitHub Pages), proof store, email/form provider and support tools.
- [ ] For Google, verify the actual contracting entity for the account and region; review the **Analytics** processing terms and the **GTM** terms separately (they are not the same document); record links, version/date reviewed and acceptance status privately.
- [ ] Classify roles for each service/feature: controller, processor, joint controller or independent controller; note sharing settings and role-changing features (Ads linking, Signals, sharing — baseline disabled).
- [ ] Confirm Art 28 terms cover scope/instructions, confidentiality, security, subprocessors and changes, rights assistance, breach notification, deletion/return and audit; record any Art 26 arrangement if joint controllership applies (not assumed here).
- [ ] Keep the register current; recheck after vendor notices, plan changes or new features, and at least annually.

**Failure action:** if processing terms are not accepted, the contracting entity or role is unclear, or a subprocessor cannot be identified, suspend analytics for that service until contracts and role classification are documented. **Review trigger:** new vendor, plan, account, contracting entity, feature or region; annual contract review; vendor terms change.

### L06 — International transfer decision record

**Owner:** privacy counsel or controller with privacy lead. **Template:** `apps/docs/public/templates/transfer-decision-record.md`.

**Definition of done:** importer, service, remote access and country are mapped. The current adequacy decision and active recipient certification and scope on the official Data Privacy Framework list are checked for covered US transfers. Otherwise an appropriate transfer tool (applicable SCC module), transfer impact assessment and effective supplementary measures are documented as required. Onward transfers and safeguard access are covered, dates are rechecked, and transfers are suspended if ineffective or no lawful route exists. EU collection servers alone do not settle this.

- [ ] Map each transfer: exporter, importer and contracting entity, service, data categories, collection region, storage/processing region, remote access locations and onward recipients including subprocessors and support.
- [ ] Check whether an adequacy decision covers the destination for this specific transfer. For US recipients relying on the EU–US Data Privacy Framework, verify the **active** certification and exact scope (covered services and data categories) on the official DPF list as of the check date; keep a dated record because certification can lapse.
- [ ] If no adequacy decision or active certification covers the transfer, select and document the applicable SCC module, a documented transfer impact assessment considering local law and access, and effective supplementary measures where needed.
- [ ] Cover onward transfers: verify the vendor's subprocessor list and transfer mechanism; confirm safeguard access (how to obtain a copy) matches the privacy notice (`L02`).
- [ ] Record the decision, rationale, reviewer, date and next recheck; recheck after any vendor, region, legal or certification change and at least quarterly; suspend the affected transfer immediately if effectiveness or lawful route fails.

**Failure action:** if no current adequacy decision or active certification covers the transfer and no effective SCC/TIA/supplementary-measure route exists, **suspend the transfer** — disable analytics or reconfigure to a lawful route — and record the decision; never rely on EU collection servers alone. **Review trigger:** vendor, region or account change; adequacy decision, DPF certification or SCC change; data export change; quarterly; annual review.

### L07 — Accountability and risk screening

**Owner:** controller with privacy lead and DPO if appointed. **Template:** `apps/docs/public/templates/accountability-risk-screen.md`.

**Definition of done:** Article 30 applicability and processing inventory, privacy by design, DPO and representative decisions, local DPIA criteria, tracking scale, profiling, children and sensitive contexts are recorded. A DPIA is completed before likely high-risk processing and the supervisory authority is consulted if high residual risk remains. Rationale and approvals are recorded.

- [ ] Record Article 30 applicability: main establishment, EU representative, whether the SME record-keeping exemption applies or records are kept voluntarily, link to the `P02` processing inventory; confirm Art 30 records are maintained where required.
- [ ] Record the DPO (Art 37) decision with rationale; record the Art 27 representative decision for non-EU controllers.
- [ ] Screen against the supervisory authority's DPIA list and EDPB criteria: scale and volume of tracking, systematic monitoring, profiling, vulnerable people (children, employees, patients), sensitive data or contexts, innovative technology, data matching or combinations, transfers, automated decisions; check local law for additional criteria.
- [ ] If screening indicates likely high risk, complete a DPIA **before** launch: describe processing, necessity and proportionality, risks to rights and freedoms, mitigations and residual risk; obtain DPO/controller approval. If high residual risk remains after mitigations, consult the supervisory authority under Art 36 before processing.
- [ ] Document privacy-by-design decisions: data minimization, default-off consent, 180-day choice lifetime, no PII in events, route allowlist, retention limits and access controls.
- [ ] Record the screening outcome, rationale, approvers and next review; if in doubt, treat risk as unresolved and keep analytics off.

**Failure action:** if screening is incomplete, a required DPIA is not approved before launch, or high residual risk remains without authority consultation, **do not launch**; keep analytics off until the controller approves or consults the authority. **Review trigger:** new processing, scale/audience change, profiling, children or sensitive context, new market, annual review.

## 3. Technical controls (`T01`–`T04`)

### T01 — Network and storage verification matrix

**Owner:** QA/engineering lead. **Template:** `apps/docs/public/templates/network-storage-test-log.md`.

**Definition of done:** on clean profiles, test unknown, refuse, consent, reload, navigate, late load, cross-tab withdrawal, expired choice, blocked storage and regrant. Before a valid grant and after a denied reload, verify zero Google loads, collection requests, hints or analytics cookies, including through proxies. Inspect transition pings separately. Resolve deviations and record sanitized results.

- [ ] Prepare clean profiles (do not reuse granted/refused states), the sandbox build/container, and dev tools or an authorized proxy that records hosts and requests; block or record Google hosts without hiding failures.
- [ ] Run the full matrix from the browser and network checks: unknown, refusal, reload after refusal, grant, reload after grant, navigation/dedupe, synthetic lead, withdrawal, cross-tab withdrawal, reload after withdrawal, expired/malformed/conflicting cookie, blocked storage, blocked script, slow/late load, regrant and JavaScript disabled. Repeat on Chromium, Firefox and WebKit when automated tests are available (`A09`).
- [ ] Verify in each state: zero `googletagmanager.com`, `google-analytics.com`, `doubleclick.net` loads, collection calls, preconnect/DNS hints or `_ga*` cookies before valid grant and after denied reload, including through the proxy.
- [ ] Verify withdrawal transition: no new collection request after the action; note any in-flight request or residual ping separately and block rollout if unexpected traffic persists.
- [ ] Verify cookie inventory: `example_consent` attributes/schema/expiry; no unrelated sibling cookies erased; owned `_ga`/`_ga_*` deletion where visible; remnant recheck at next denied startup.
- [ ] Verify bridge/consent keys: all four denied by default; only `analytics_storage` granted; ad keys always denied.
- [ ] Record pass/fail per row, browser/version, build SHA, container version, UTC time, tester and deviation remediation; sanitize (no live IDs, full URLs with query strings, cookies, captures or account details).
- [ ] Resolve every deviation and retest affected rows; re-run after any fix.

**Failure action:** any pre-consent or post-withdrawal Google request, missing owned-cookie cleanup, cross-tab failure or unexplained transition ping blocks launch; stop collection, investigate and retest. Suspected data leakage follows `O03`. **Review trigger:** every release or tag change, any new script or endpoint, browser/privacy setting change, after an incident, monthly spot checks.

### T02 — GA4 minimization and IP review

**Owner:** analytics owner with engineering. **Template:** `apps/docs/public/templates/ga4-minimization-checklist.md`.

**Definition of done:** IP transit and Google's regional handling are documented, and the team understands GA4 IP handling does not make users anonymous. Obsolete Universal Analytics IP flags are not used. Signals, Ads linking, remarketing, user-provided data, User-ID, optional sharing and unnecessary granular location/device collection are disabled. URL passthrough, cross-domain linking, automatic parameters, redaction and defaults are audited. Outbound payloads contain no PII, sensitive paths, form data, referrers or ad grants.

- [ ] Walk every GA4 data stream and property setting against the checklist: Enhanced Measurement all off (including history changes and forms), Signals off, Ads linking off, remarketing off, user-provided data off, User-ID off, optional sharing off, granular location/device off where available/unnecessary, BigQuery/exports off unless separately reviewed; decide and document data filters/internal traffic (filters are not a substitute for minimization); do not configure cross-domain linking or URL passthrough.
- [ ] Document IP handling: where collection occurs, Google's regional IP handling and whether IPs are logged or masked; state clearly that IP handling is not anonymization and still needs a lawful basis; do not cite Universal Analytics `anonymize_ip`.
- [ ] Audit GTM and GA4 for URL passthrough, cross-domain linking, automatic parameters, redaction settings and defaults; ensure `page_location` and `page_title` come from the allowlisted map and `page_referrer` is suppressed at tag/event level where needed, alongside a restrictive `Referrer-Policy` (`T04`).
- [ ] Inspect actual outbound collection requests and event parameters in a sandbox for each event (`page_view`, `generate_lead`) and automatic hits; search for canaries (fake email-like string, token, query parameter, sensitive path) and referrer values; confirm only allowlisted fields leave the browser.
- [ ] Record findings, fixes, reviewer and next review; retest after any setting change.

**Failure action:** if any unapproved automatic collection, PII, sensitive path, form value, referrer or ad feature appears, or IP handling cannot be justified, disable the setting/tag or keep analytics off until corrected and re-verified. **Review trigger:** any GA4/GTM setting change, new feature (Ads, Signals, exports, User-ID), release, regional/legal change, quarterly review.

### T03 — Retention configuration and cleanup

**Owner:** data owner with engineering and analytics. **Template:** `apps/docs/public/templates/retention-cleanup-record.md`.

**Definition of done:** actual GA4 event and user retention and reset-on-activity choice are recorded (for example two months and reset off if suitable), separately from aggregate reporting. GA cookie duration and renewal, choice expiry, receipts, logs, exports and backup schedules are configured and verified. Automated purge and restoration exclusions are tested. No universal 180-day legal rule is assumed.

- [ ] Decide retention per store with rationale from necessity and `L01`/`L02`: GA4 event and user retention (for example 2 months) and reset-on-activity (for example off if suitable); aggregate reporting limits separately; Google's maximum retention limits; `_ga*` cookie lifetime and renewal by the tag; `example_consent` fixed 180-day maximum with no rolling refresh; proof receipts; host logs; exports; support/backups.
- [ ] Configure GA4 Admin -> Data settings -> Data retention and confirm the actual values after saving. Verify GA cookie lifetime and renewal in a clean profile; record the observed `Max-Age`/expiry and whether activity refreshes it.
- [ ] Configure and document cleanup for non-GA stores: receipt deletion schedule, log rotation, export expiry, backup retention and restoration exclusions (ensure a backup restore does not resurrect data beyond approved retention or bypass consent state).
- [ ] Test automated purge and restoration behavior where the store supports it; record test, date and result. For GA4, verify the retention setting and user deletion capability (`O01`) and explain that GA4 does not provide a manual per-event purge in the UI.
- [ ] Record the retention register, reviewer and next review; revisit on any change.

**Failure action:** if retention cannot be configured as approved, if renewal exceeds the approved lifetime, or if purge/restore tests fail, disable the affected collection or keep analytics off until fixed and re-documented. **Review trigger:** retention setting change, new store/export/backup, vendor change, quarterly review, annual legal review.

### T04 — Hosting and security controls

**Owner:** engineering owner with security. **Template:** `apps/docs/public/templates/hosting-security-checklist.md`.

**Definition of done:** TLS, scoped cookies, minimal logs, a reviewed CSP for Next.js and GTM, a restrictive referrer policy, no unrelated scripts, access limits, MFA, patching and recovery are tested. Vendor failures cannot block the service. Secrets and private logs stay out of public bundles, builds, traces and tickets.

- [ ] Verify HTTPS everywhere outside localhost with valid certificates and HSTS as appropriate; redirect HTTP to HTTPS. Confirm `example_consent` is `Secure` on HTTPS, host-only, `Path=/`, `SameSite=Lax`, not `HttpOnly` (it is JS-readable by design and not a credential).
- [ ] Set and test headers: restrictive `Referrer-Policy` (for example `strict-origin-when-cross-origin` or stricter), reviewed Content-Security-Policy allowing the app, GTM and required Google collection endpoints only after consent where technically feasible, `X-Content-Type-Options: nosniff`, frame-ancestors restrictions, and no unnecessary third-party origins or preconnect hints. Test that a blocked tracker does not break navigation or form submission.
- [ ] Minimize logs: no request bodies, tokens or form data; short log retention; restricted access; no analytics cookies or PII in logs; sanitize error reports. Confirm secrets and private logs never enter public bundles, builds, source maps, traces, screenshots or issue tickets.
- [ ] Access controls: named accounts, least privilege, MFA on Google, GitHub, host and DNS; review access at least quarterly; documented patching and dependency update process; recovery plan (backups, restore test, documented contacts) and rollback drills (`O02`, `O03`).
- [ ] Confirm vendor-failure resilience: blocking `googletagmanager.com` leaves navigation, preferences and forms usable; the docs site has no analytics dependency; hosting outages have a documented response.
- [ ] Test and record results; retest after changes.

**Failure action:** any missing TLS, unscoped cookie, unreviewed CSP/header, unminimized log with personal data, missing MFA, leaked secret or vendor dependency that blocks service is a launch blocker; fix, rotate secrets if exposed and retest before enabling analytics. **Review trigger:** infrastructure, header, CSP, dependency, host or access change; release; incident; annual security review.

## 4. Operations (`O01`–`O04`)

### O01 — Rights and deletion runbook

**Owner:** privacy desk with engineering and analytics support. **Template:** `apps/docs/public/templates/rights-request-log.md`.

**Definition of done:** secure intake, proportionate identity verification and access/copy, correction, erasure, restriction, portability, objection and withdrawal are tested where applicable. Requests are answered without undue delay and normally within one month; if a necessary extension of up to two further months applies, the person is informed within that month with reasons. Refusals and remedies are documented. GA user deletion with a permitted existing identifier, recipient notifications, processors, exports and backups are tested. Article 11 limits are explained without collecting extra identifiers solely for linkage. It is clear that cookie clearing does not erase past data.

- [ ] Publish and test a secure intake channel (monitored privacy email or form) and a private request log. Do not collect extra identifiers solely to link analytics data; explain Art 11 limits where the controller cannot identify the person in analytics data.
- [ ] Verify identity proportionately to risk without over-collecting; acknowledge promptly and track the one-month deadline; if an extension of up to two further months is necessary, inform the person within one month of receipt with reasons.
- [ ] For each right (access/copy, rectification, erasure, restriction, portability, objection, withdrawal) determine applicable scope. Withdrawal stops future collection via the preference gate, not erase prior data; clearing browser cookies removes client-side identifiers only.
- [ ] For **GA4 erasure**, use the Admin API user deletion capability with an identifier the deployment legitimately already holds (for example a GA4 client ID or user ID when permitted and available); confirm current API availability and required permissions; record the request reference. Notify recipients/processors as required and cover exports, proof receipts, logs and backups per the retention register (`T03`). Explain what was deleted and any limits (for example aggregate reports or backups pending expiry).
- [ ] Document refusals with the legal reason and remedy (complaint to the supervisory authority and judicial remedy).
- [ ] Test the runbook at least annually and after process changes; record each request privately with minimal details, timestamps, actions, outcome, recipient notifications and review date.

**Failure action:** if a request cannot be completed within the statutory deadline, inform the requester of the extension or refusal and remedies, escalate to the controller and record the reason. If deletion cannot reach an export or processor, suspend reliance on that store until remediated. Never include real request details in public issues. **Review trigger:** every request (for procedure), legal change, new processor or export, annual test, annual legal review.

### O02 — GTM publishing and rollback procedure

**Owner:** tag admin/analytics owner with privacy reviewer. **Template:** `apps/docs/public/templates/gtm-change-record.md`.

**Definition of done:** named least-privilege accounts, MFA, access reviews, workspace diff, approved destinations/templates and permissions, second reviewer, sandbox proof, version notes, production smoke test and tested rollback are in place. Custom HTML, automatic changes and duplicate tags are restricted. Notices and consent are reassessed before purpose changes.

- [ ] Maintain a named list of GTM and Google account users with least privilege, MFA enforced, no shared logins, and quarterly access reviews recorded.
- [ ] Require a change record for every container change: purpose, tags/variables/triggers/templates affected, destinations, permissions, consent review, reviewer, sandbox evidence reference, version notes, rollback version and production smoke test.
- [ ] Restrict Custom HTML (not used for consent; any Custom HTML needs explicit security and privacy review), block automatic workspace changes where possible, and prevent duplicate Google tags or containers.
- [ ] Before publishing: review the workspace diff with a second person; confirm destinations/templates/permissions are approved (consent template limited to the four consent keys write and three bridge calls); reproduce the change in sandbox and verify ordering and counts in Preview and a clean browser. If purpose or provider changes, reassess notices (`L02`–`L03`), legal basis (`L01`) and notice version before publishing.
- [ ] Publish a **named version** with notes including reviewer, date, evidence reference and rollback version. Run a production smoke test after publishing.
- [ ] Test rollback periodically: publish or restore the previous named version (or pause tags), repeat the smoke test and record timing and result. Document both container rollback and app/ID rollback.

**Failure action:** if a change bypasses review, adds unapproved tags or permissions, uses Custom HTML for consent or cannot be rolled back, pause the affected tags, restore the previous version and investigate. Changes to purpose without updated notices and consent must be reverted. **Review trigger:** every container change; access review quarterly; vendor/terms change; incident; annual review.

### O03 — Incident response drill

**Owner:** security lead with controller and privacy lead. **Template:** `apps/docs/public/templates/incident-drill-log.md`.

**Definition of done:** the drill exercises disabling GTM, containing exposure, preserving limited evidence, processor escalation without undue delay and risk assessment. Every personal data breach is documented. The supervisory authority is notified unless the breach is unlikely to pose a risk, without undue delay and where feasible within 72 hours of awareness, with reasons for any delay. Affected people are notified without undue delay for high risk unless an exception applies. Remediation and retest are recorded.

- [ ] Define scenarios (for example a tag published before consent, a leaked form value in a GA event, a misconfigured container on a new environment, a compromised account); prepare a synthetic sandbox drill with a named incident lead and recorder.
- [ ] During the drill: disable collection first (pause container tags or clear the ID and rebuild/redeploy); contain exposure (revoke sessions/keys, scope affected routes); start a UTC timeline; preserve only limited, necessary evidence privately — avoid copying personal data or secrets into tickets.
- [ ] Escalate to processors as required without undue delay; assess risk to rights and freedoms (data type, sensitivity, volume, identifiers, likelihood of misuse, mitigations).
- [ ] Document every breach regardless of notification. If likely to pose a risk, prepare notification to the supervisory authority without undue delay and where feasible within 72 hours of awareness; document reasons if the 72-hour window cannot be met. If high risk to individuals, notify them without undue delay unless an exception applies.
- [ ] Remediate, retest the fix (`T01`), update the register, notice/version if needed and runbooks. Record lessons learned, owners and due dates.
- [ ] Record drill date, scenario, participants, time to disable collection, evidence handling, escalation path and follow-ups.

**Failure action:** any suspected or confirmed real breach starts the actual procedure immediately — disable collection, contain, preserve limited evidence, assess and notify as required. Do not wait for a scheduled drill; never hide or delay notification without documented legal assessment. **Review trigger:** at least annually, after any incident, after a major architecture or vendor change, before first launch.

### O04 — Launch sign-off and recurring review

**Owner:** controller; reviewers are engineering, privacy and analytics owners with named deputies. **Templates:** `apps/docs/public/templates/launch-checklist.md`, `apps/docs/public/templates/recurring-review-calendar.md`.

**Definition of done:** engineering, privacy and analytics reviewers and deputies are assigned. A signed private checklist records test date, build and container versions, open risks and next review. The review cadence is scheduled and followed. Review reopens immediately on new technologies, legal or vendor changes, and analytics is disabled on failed gates.

- [ ] Assign reviewers and deputies with contact routes; no single point of failure — if neither reviewer is available, launch waits.
- [ ] Complete the launch checklist privately before enabling production: all `P01`–`O03` gates reviewed; blockers closed or explicitly accepted by the controller with rationale; evidence references stored privately; environment and container versions recorded; rollback owner named and rollback tested; open risks and next review date set.
- [ ] Verify technical launch gates: zero pre-consent traffic (`T01`), container ordering and counts (`D03`), disabled-ID build, withdrawal, accessibility checks, docs deployment smoke, and production build matches the tested SHA.
- [ ] Record the release decision in the private launch checklist: **approve**, **approve with conditions** or **reject**. If any gate fails, the decision is reject and analytics stays off.
- [ ] Schedule recurring reviews; on material change bump `noticeVersion` where purpose, provider or scope changes and require a fresh choice; retest and update the evidence pack; retain prior approved notice snapshots per the retention register.

**Failure action:** on any failed gate, unresolved placeholder, missing reviewer, unexpected traffic or unverified rollback, **disable analytics or keep it off** and reject launch; reopen review immediately and record rejection and remediation privately. **Review trigger:** every release or material change; monthly scans; quarterly permissions/vendor/transfer/deletion review; annual legal review and training; immediately on new technology, legal or vendor changes.

## Launch sign-off and no-go conditions

Record the release decision in the private launch checklist using the [launch sign-off guide](../../apps/docs/src/content/docs/operations/launch.md).

**Gate checklist:**

- [ ] `P01`–`P03`: controller/audience worksheet, data-flow/storage inventory and deployment/copy validation complete and evidenced.
- [ ] `L01`–`L07`: legal basis/necessity, privacy notice, cookie notice and preferences, consent proof/renewal, vendor/contract register, transfer decision record and accountability/DPIA screening complete and approved.
- [ ] `T01`–`T04`: network/storage matrix passed, GA4 minimization/IP review complete, retention configured and tested, hosting/security controls tested.
- [ ] `O01`–`O04`: rights/deletion runbook tested, GTM publishing/rollback procedure tested, incident drill completed, launch sign-off and recurring review calendar set.
- [ ] Build passes deterministic checks (`pnpm check:docs` for docs; app tests `A08`/`A09` when implemented) and the tested build SHA is the one released.
- [ ] Sandbox container version is named, reviewed and recorded; Preview ordering and clean-browser counts match.
- [ ] Docs Pages deployment is verified under the base path with no analytics; PR artifacts cannot deploy.
- [ ] Disabled-ID build verified: blank `NEXT_PUBLIC_GTM_ID` produces no Google requests and still supports preferences and synthetic leads.
- [ ] Rollback owners, methods and timings are tested and recorded.
- [ ] All placeholders are gone; open risks are listed with owner, acceptance rationale and expiry; next review date is set.

**Release decisions:**

- **Approve** — all gates pass, open risks are accepted by the controller with rationale, evidence is filed privately, versions and next review are recorded.
- **Approve with conditions** — only non-blocking conditions with owner and deadline are allowed; any consent, legal-basis, transfer, traffic or security gate cannot be conditional.
- **Reject** — analytics stays off. Record failed gates, owner, remediation actions and the date review reopens.

**No-go conditions (any one requires rejection and keeping `NEXT_PUBLIC_GTM_ID` blank / container paused):**

- No documented legal basis or unresolved local review; required DPIA not approved; no effective transfer route.
- Any placeholder still visible in production or a material notice change without version review.
- Any pre-consent Google request, unexpected post-withdrawal traffic, missing owned-cookie cleanup or unexplained residual ping.
- Consent initialization not demonstrated before measurement tags, or firing checks missing.
- Missing reviewer/deputy, missing rollback test or missing privacy contact.

**Change triggers that reopen sign-off immediately:** new release or material change; new route, audience, market or locale; new script, tag, vendor, subprocessor, export or storage item; change in Google settings, terms or contracting entity; transfer or legal change; any incident or near miss; a failed periodic review.

**Docs deployment boundary:** the docs build stays static with no analytics, third-party fonts, scripts, embeds or reader tracking; GitHub Pages processes request logs under its own terms and is inventoried separately (`P02`, `L02`); Pages deploys only from trusted `main` after checks and PR artifacts are never deployed.

## Recurring review

| Frequency | Review | Owner | Record |
| --- | --- | --- | --- |
| Every release or material change | Consent gate, event contract, notices/version, container diff, accessibility, rollback, Pages smoke | Engineering + privacy + analytics | Launch checklist or change record |
| Monthly | Clean-profile network and cookie scan on production and docs host; Preview/order spot check; expired/removed items | Engineering | Scan result with date and sanitized summary |
| Quarterly | Access and permissions review (Google, GitHub, host, DNS); vendor register; transfer and adequacy/DPF check; deletion and retention spot test; template/guide review | Privacy + analytics + engineering | Register updates and access review record |
| Annual | Legal review of bases, notices, local law and authority guidance; staff training; full rights/deletion and incident drill; restore test | Controller + privacy lead | Approved review and training record |
| Event-driven | New technology, tag, vendor, subprocessor, market, locale, audience, legal change, vendor terms/entity change, incident, near miss, contact route change | Relevant owner | Reopen sign-off immediately |

**What each review checks:**

- [ ] **Every release/material change:** any script, tag, variable, trigger, cookie, storage key, endpoint, header or dependency change? Update `P02` and `T02`. Did purpose/provider/scope/choices change? If yes bump `noticeVersion`, update notices (`L02`–`L03`), require a fresh choice and archive the approved version. Does the new build still show no Google traffic before consent and after withdrawal (`T01`)? Does Preview still show initialization before any event? Are placeholders resolved and contact routes working (`P03`)? Do docs links/downloads resolve under the base path? Is rollback still tested and versions recorded?
- [ ] **Monthly:** on a clean profile against production and the docs host, record all requests and cookies before choice, after refusal, after grant and after withdrawal; compare with the approved inventory (any new host or item is a finding). Check no expired or old-version choice keeps tracking active and the banner appears when expected. Spot-check the published container version is the approved version with no automatic workspace change.
- [ ] **Quarterly:** remove leavers and stale accounts; confirm least privilege and MFA for Google, GitHub, hosting and DNS. Re-verify vendor contracting entities, terms and subprocessors (`L05`). Recheck adequacy decisions and DPF certifications/scopes or SCC/TIA assumptions (`L06`); record date and next check; suspend transfers if ineffective. Test one rights/deletion path with synthetic data and check retention/purge status; confirm backups expire as documented (`T03`, `O01`).
- [ ] **Annual:** re-read primary sources and local authority guidance; update guides and reference dates. Revisit ePrivacy implementation, national rules, children/vulnerable rules and DPIA criteria (`P01`, `L01`, `L07`). Run the incident drill (`O03`), test restore and rollback, and refresh staff training on consent, data minimization and issue confidentiality.

**When a review finds a problem:**

1. Classify: does current collection violate a gate or the approved notice? If yes, stop collection (pause tags or clear `NEXT_PUBLIC_GTM_ID` and rebuild/redeploy) per rollback.
2. Record the finding, evidence reference, owner and due date privately.
3. Remediate and retest the affected matrix rows; update inventory, notices and version where needed.
4. Reopen launch sign-off if the change is material; the controller records a new decision.
5. Update the review cadence or checklist if the existing process missed the issue.

**Failure action:** if a due review is missed by more than its cadence window, or a finding cannot be remediated, flag it to the controller and keep or switch collection off if a consent, legal-basis, transfer or traffic gate is affected. Never leave a known failed gate running because launch already happened.

## Rollback and emergency stop

Use when analytics must stop now: a failed gate, unexpected traffic, a bad container change, accidental pre-consent collection or a data leak. First stop collection, then contain, verify, fix and retest. Keep evidence limited and private.

| Situation | First action | Then |
| --- | --- | --- |
| Bad or unapproved GTM container change | Pause affected measurement tags (or publish a previous named version only after confirming it pauses or removes the offending tags) | Re-run Preview and clean-browser smoke tests; record version and reason (`O02`) |
| Suspected app-side issue (ID exposed, pre-consent load, bad route, header/CSP missing) | Clear `NEXT_PUBLIC_GTM_ID` and rebuild/redeploy (or restore a previous known-good build only after confirming it does not load the offending code) | Purge stale assets/CDN cache; retest a denied load in a clean profile |
| Suspected data leak in outbound payloads | Stop collection as above and preserve minimal evidence privately | Assess breach duties (`O03`), rotate secrets if exposed, fix and retest |
| Compromised account | Revoke sessions/keys, remove or restrict account, enable/verify MFA | Pause container or disable ID; review changes and evidence |
| Docs site issue (broken links, leaked content) | Revert bad commit on `main` or rerun Pages for verified commit | Run `pnpm check:docs`; confirm smoke checks under base path |
| Visitor wants to stop tracking in their browser | Footer **Withdraw analytics** or clear site data | Confirm no new requests after withdrawal; reload starts denied |

When in doubt, do both: pause the container **and** clear the ID with a rebuild/redeploy. Container pause stops new container activity; blank ID stops loading GTM at all.

**Step-by-step emergency stop:**

1. **Declare and assign.** Name an incident lead and recorder; start a UTC timeline; use a private incident channel.
2. **Stop collection.** Pause the affected measurement tags in GTM, or clear `NEXT_PUBLIC_GTM_ID` in the deployment environment and rebuild/redeploy. Publish a previous named version or restore a previous build only after confirming it pauses or removes the offending tags, or loads no GTM ID. Purge stale CDN/browser assets. Rotate leaked credentials and revoke sessions.
3. **Contain.** Restrict affected routes or accounts, disable unapproved sharing, and check other environments (previews, staging, docs) for the same issue.
4. **Preserve limited evidence.** Record UTC time, build SHA, container version, affected routes, sanitized request observations and who did what. Do not copy personal data, full cookies, live IDs or raw captures into tickets or public issues.
5. **Assess and escalate.** Escalate to processors without undue delay. Assess whether personal data was involved and the risk to individuals; document breach decisions and notifications per `O03` (authority without undue delay and where feasible within 72 hours of awareness; affected people without undue delay for high risk unless an exception applies).
6. **Fix and retest.** Fix the root cause, rebuild/republish a named version, repeat the full browser/network matrix and Preview ordering checks, and have the second reviewer confirm.
7. **Reopen sign-off.** The controller records the decision to resume or stay off, with updated risks and next review; close the incident record with remediation and lessons learned.

**Verify the stop** in a clean profile:

- [ ] First load shows zero `googletagmanager.com`, `google-analytics.com`, `doubleclick.net` requests and no preconnect/DNS hints.
- [ ] No `_ga` or `_ga_*` cookies are set; any existing visible owned cookies are removed on withdrawal where applicable.
- [ ] Navigation, preferences dialog, policy links and the synthetic form still work.
- [ ] A granted browser that reloads is denied (or uses the rolled-back build with blank ID) and no collection occurs.
- [ ] Docs deployment (if affected) serves deep links, downloads and search under the base path with no analytics.
- [ ] Rollback versions and timings are recorded privately.

**Withdrawal versus historical erasure:**

- **Withdrawal** (visitor action or emergency stop) prevents new collection from that browser/document going forward. It cannot recall requests already sent, reliably unload Google's runtime or clear cookies it cannot access. Inspect the withdrawal transition for residual pings (`T01`); if unexpected traffic persists, block rollout and escalate.
- **Historical erasure** responds to a data subject request (`O01`). Use GA4 user deletion with a permitted existing identifier where available, notify recipients/processors as required, cover exports, proof records, logs and backups per `T03`, and explain limits. Clearing browser cookies never erases historical analytics data.
- A notice-version change or expiry revokes active tracking and restores the banner on the next validation; open old clients cannot be invalidated instantly by a new build. Document the stale-session window and test `visibility`/`focus`/`pageshow` revalidation.

**Rollback drills (annually and before first launch):**

- [ ] Container rollback: publish the previous named version or pause tags in sandbox, time the change, repeat smoke tests and record.
- [ ] App/ID rollback: clear the ID, rebuild/redeploy to sandbox, purge cache, confirm zero Google requests and working form/navigation.
- [ ] Docs rollback: revert to the previous commit, confirm the Pages workflow passes and links resolve.
- [ ] Record the tested rollback owner, timing and gaps; a rollback that has never been tested is an open risk.

## Private evidence templates

Copy blank forms from `apps/docs/public/templates/` to private storage before filling them:

| Template | Purpose | Guide |
| --- | --- | --- |
| `controller-worksheet.md` | Controller identity, markets, audiences and exclusions | P01 |
| `data-flow-storage-inventory.md` | End-to-end flow, cookies, storage, requests, processors and host logs | P02, L03 |
| `deployment-copy-validation.md` | Placeholder scan, notice/settings/inventory consistency, contact and comprehension tests | P03 |
| `legal-basis-necessity-matrix.md` | ePrivacy/GDPR basis, necessity and consent quality per operation | L01 |
| `privacy-notice-outline.md` | Privacy notice outline for GDPR Arts 12–14 | L02 |
| `cookie-notice-table.md` | Necessary/optional cookie and request table plus UI review | L03 |
| `consent-evidence-record.md` | Evidence method, version snapshots, receipt fields, failure and renewal tests | L04 |
| `vendor-roles-register.md` | Vendors, contracting entities, roles, terms and subprocessors | L05 |
| `transfer-decision-record.md` | Transfer map, adequacy/DPF check, SCC/TIA and supplementary measures | L06 |
| `accountability-risk-screen.md` | Art 30, DPO/representative, DPIA criteria and approvals | L07 |
| `network-storage-test-log.md` | Clean-profile verification matrix | T01 |
| `ga4-minimization-checklist.md` | GA4/GTM minimization, IP handling and payload review | T02 |
| `retention-cleanup-record.md` | Retention per store, renewal, cleanup and restore tests | T03 |
| `hosting-security-checklist.md` | TLS, headers/CSP, logs, access, patching and recovery | T04 |
| `rights-request-log.md` | Rights intake, verification, deadlines, deletion and notifications | O01 |
| `gtm-change-record.md` | Container change review, version, smoke test and rollback | O02 |
| `incident-drill-log.md` | Incident drill timeline, containment, escalation and breach assessment | O03 |
| `launch-checklist.md` | Release gates, reviewers, versions, risks, decision and next review | O04 |
| `recurring-review-calendar.md` | Review cadence, owners and trigger list | O04 |

**Storage and evidence rules:**

- Store completed forms in private, access-controlled storage with MFA and a named owner; never commit them or attach them to public issues.
- Record only minimized metadata: avoid raw IPs, fingerprints, full URLs, form data, real visitor cookies or GA joins unless a specific approved basis requires otherwise. A synthetic receipt may use a random reference, UTC time, notice/choice version, choice, method, build/container version and revocation history.
- Set a deletion schedule per record type and apply the same retention discipline as the data they describe (`T03`).
- Keep version snapshots of notice text, options, locale, policy, build SHA and container version that a consent record refers to.
- Share records for audit or authority through an approved secure channel, not a public repository or issue.
- Always record **reviewer, date, evidence reference and next review**. If a gate cannot be evidenced, it stays open and analytics stays off. Never backfill records to look complete; never paste real details into public issues.

## Definition of done for launch (summary)

- [ ] All four reviewer roles and deputies are named privately; no required role is missing.
- [ ] `P01`–`P03`, `L01`–`L07`, `T01`–`T04` and `O01`–`O04` are reviewed with dated private evidence references; inapplicability is justified in writing.
- [ ] Every placeholder is replaced in every locale; visible notices match settings and network behavior; contact routes work; comprehension check recorded; notice version approved.
- [ ] Zero pre-grant Google traffic, expected events only, withdrawal proven, accessible controls, disabled-ID build verified, named container version reviewed and rollback tested.
- [ ] Private evidence pack, open risks (owner, rationale, expiry), release decision and next review date are recorded; recurring review calendar is scheduled.
- [ ] Any failed or unresolved consent, legal-basis, transfer, traffic or security gate means **reject** and analytics stays off.

## Repository sources

- [Personalization (P01–P03)](../../apps/docs/src/content/docs/compliance/personalize.md)
- [Legal and policy (L01–L07)](../../apps/docs/src/content/docs/compliance/legal.md)
- [Technical controls (T01–T04)](../../apps/docs/src/content/docs/compliance/technical.md)
- [Operations (O01–O04)](../../apps/docs/src/content/docs/compliance/operations.md)
- [Launch sign-off](../../apps/docs/src/content/docs/operations/launch.md)
- [Recurring review](../../apps/docs/src/content/docs/operations/review.md)
- [Rollback and emergency stop](../../apps/docs/src/content/docs/operations/rollback.md)
- [Browser and network checks](../../apps/docs/src/content/docs/verify/browser.md)
- [Tag Assistant and DebugView](../../apps/docs/src/content/docs/verify/tag-assistant.md)
- [Troubleshooting and recovery](../../apps/docs/src/content/docs/verify/troubleshooting.md)
- [GA4 property setup](../../apps/docs/src/content/docs/setup/ga4.md)
- [GTM container runbook](../../apps/docs/src/content/docs/setup/gtm.md)
- [Build, deploy and disable](../../apps/docs/src/content/docs/setup/deploy.md)
- [Authoritative references](../../apps/docs/src/content/docs/references.md)
- [Blank templates](../../apps/docs/public/templates/README.md) — privacy, cookie, evidence, rights, incident and change forms.
- [Product definition](../../PRODUCT.md) — roles, privacy responsibilities, verification criteria and change triggers.
