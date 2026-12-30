---
title: Technical controls (T01–T04)
description: Network and storage verification matrix, GA4 minimization and IP review, retention configuration and cleanup, and hosting and security controls with blank templates.
---

Last reviewed: 2026-12-30.

These four guides turn the implementation contract into verifiable technical controls. They assume the app and container are already configured per [Implementation](../../implementation/consent/) and [Setup](../../setup/gtm/). Blank templates are downloadable under [Templates](../../templates/evidence/); copy them to private storage before filling them in. Never publish real captures, IDs, cookies or account screenshots.

**Public closure means the guide exists. Each adopting controller separately opens private deployment tasks, records reviewer, date, evidence and next review, justifies inapplicability and keeps unresolved gates off.**

## T01 Network and storage verification matrix

**Why and accountable role:** QA needs evidence of the actual consent boundary in real browsers, not just unit tests. The engineering or QA lead owns the matrix and keeps the sanitized results.

**Owner:** QA/engineering lead. **Review trigger:** every release or tag change, any new script or endpoint, browser/privacy setting change, after an incident, and monthly spot checks.

**Definition of done for an adopter:** on clean profiles, test unknown, refuse, consent, reload, navigate, late load, cross-tab withdrawal, expired choice, blocked storage and regrant. Before a valid grant and after a denied reload, verify zero Google loads, collection requests, hints or analytics cookies, including through proxies. Inspect transition pings separately. Resolve deviations and record sanitized results.

### Procedure

1. Prepare clean profiles (granted/refused states not reused), the sandbox build with the sandbox container, and dev tools or an authorized proxy that records hosts and requests. Block or record Google hosts without hiding failures.
2. Run the full matrix in [Browser and network checks](../../verify/browser/): unknown, refusal, reload after refusal, grant, reload after grant, navigation and dedupe, synthetic lead, withdrawal, cross-tab withdrawal, reload after withdrawal, expired/malformed/conflicting cookie, blocked storage, blocked script, slow/late load, regrant, JavaScript disabled. Repeat on at least Chromium, Firefox and WebKit when automated tests are available (`A09`).
3. Verify in each state:
   - Zero `googletagmanager.com`, `google-analytics.com`, `doubleclick.net` loads, collection calls, preconnect/DNS hints or `_ga*` cookies before valid grant and after denied reload — including through the proxy.
   - Transition during withdrawal: no new collection request after the action; note any in-flight request or residual ping separately and block rollout if unexpected traffic persists.
   - Cookie inventory: `example_consent` attributes/schema/expiry; no unrelated sibling cookies erased; owned `_ga`/`_ga_*` deletion where visible; remnant recheck at next denied startup.
   - Bridge/consent keys: all four denied by default; only `analytics_storage` granted; ad keys always denied.
4. Record pass/fail per row, browser/version, build SHA, container version, UTC time, tester and deviation remediation. Sanitize: no live IDs, full URLs with query strings, cookies, captures or account details.
5. Resolve every deviation and retest the affected rows; re-run after any fix.

**Blank evidence:** network and storage test log ([download](../../templates/network-storage-test-log.md)) with the row matrix, expected vs observed, sanitized notes, tester, date and sign-off.

**Synthetic completed example:**

| Row | Profile/browser | Expected | Observed (synthetic) | Result |
| --- | --- | --- | --- | --- |
| Unknown first load `/` | Clean / Chromium 000 | 0 Google requests, no `_ga*` | 0 requests, only local assets | Pass |
| Refuse → reload | Clean / Firefox 000 | 0 Google requests, `analytics:false`, expiry unchanged | Same cookie expiry, 0 requests | Pass |
| Grant → reload | Clean / WebKit 000 | 1 `gtm.js`, 1 `page_view`, `analytics:true` | 1 load, 1 view | Pass |
| Withdraw → reload | Same profile | No post-withdraw request; owned `_ga*` removed; reload denied | No request; `_ga` gone; reload denied | Pass |
| Blocked storage | Clean / Chromium | Warning shown; 0 Google requests | Warning shown, tracking off | Pass |
| Slow load then withdraw | Throttled | Queue discarded, 0 collection after withdrawal | 0 collection; reload denied | Pass |

**Failure action:** any pre-consent or post-withdrawal Google request, missing owned-cookie cleanup, cross-tab failure or unexplained transition ping blocks launch; stop collection, investigate and retest. Suspected data leakage follows `O03`.

**References:** GDPR Arts 5, 7, 25, 32 (L1); Google consent mode and consent checks (G1, G2); GA cookies (G4); Pages host logging (D3). Checked 2026-12-30.

## T02 GA4 minimization and IP review

**Why and accountable role:** the analytics owner must minimize hidden and automatic collection because GA4 sends more than the custom event payload by default. IP handling and automatic fields need explicit review.

**Owner:** analytics owner with engineering. **Review trigger:** any GA4/GTM setting change, new feature (Ads, Signals, exports, User-ID), release, regional/legal change, quarterly review.

**Definition of done for an adopter:** IP transit and Google's regional handling are documented, and the team understands that GA4 IP handling does not make users anonymous. Obsolete Universal Analytics IP flags are not used. Signals, Ads linking, remarketing, user-provided data, User-ID, optional sharing and unnecessary granular location/device collection are disabled. URL passthrough, cross-domain linking, automatic parameters, redaction and defaults are audited. Outbound payloads contain no PII, sensitive paths, form data, referrers or ad grants.

### Procedure

1. In GA4 Admin, walk every data stream and property setting against the checklist ([download](../../templates/ga4-minimization-checklist.md)): Enhanced Measurement all off (including history changes and forms), Signals off, Ads linking off, remarketing off, user-provided data off, User-ID off, optional sharing off, granular location/device off where available/unnecessary, exports off unless separately approved.
2. Document IP handling: where collection occurs, Google's regional IP handling and whether IPs are logged or masked. State clearly that IP handling is not anonymization and that IP processing still needs a lawful basis. Do not cite Universal Analytics `anonymize_ip` flags.
3. Audit GTM and GA4 for URL passthrough, cross-domain linking, automatic parameters, redaction settings and defaults. Disable ads-oriented features; ensure `page_location` and `page_title` come from the allowlisted map and `page_referrer` is suppressed at tag/event level where needed, alongside a restrictive `Referrer-Policy` (`T04`).
4. Inspect actual outbound collection requests and event parameters in a sandbox for each event (`page_view`, `generate_lead`) and automatic hits. Search for canaries (fake email-like string, token, query parameter, sensitive path) and referrer values. Confirm only allowlisted fields leave the browser.
5. Record findings, fixes, reviewer and next review; retest after any setting change.

**Blank evidence:** GA4 minimization checklist ([download](../../templates/ga4-minimization-checklist.md)): each setting with configured value, reason, IP handling note, payload canary test result, reviewer and date.

**Synthetic completed example:** Sandbox stream `example.test`; Enhanced Measurement: all off; Signals: off; Ads linking: off; remarketing: off; user-provided data: off; User-ID: off; sharing: off; granular location/device: off; collection region EU; IP handling note: "regional handling documented; not anonymization; legitimate-interest/consent analysis in `L01`"; payload check: `page_view` carried canonical location/title, no referrer, no query; `generate_lead` carried no parameters; canaries absent; reviewed 2026-12-02. Synthetic only.

**Failure action:** if any unapproved automatic collection, PII, sensitive path, form value, referrer or ad feature appears, or IP handling cannot be justified, disable the setting/tag or keep analytics off until corrected and re-verified.

**References:** GA4 configuration fields, PII precautions and regional IP processing (G3); manual page views and consent checks (G2); GA4 cookies and retention (G4). Checked 2026-12-30.

## T03 Retention configuration and cleanup

**Why and accountable role:** the data owner must limit each store independently. GA4 retention, browser cookies, choice expiry, receipts, logs, exports and backups have different lifetimes and cleanup paths.

**Owner:** data owner with engineering and analytics. **Review trigger:** retention setting change, new store/export/backup, vendor change, quarterly review, annual legal review.

**Definition of done for an adopter:** actual GA4 event and user retention and the reset-on-activity choice are recorded (for example two months and reset off if suitable), separately from aggregate reporting. GA cookie duration and renewal, choice expiry, receipts, logs, exports and backup schedules are configured and verified. Automated purge and restoration exclusions are tested. No universal 180-day legal rule is assumed.

### Procedure

1. Decide retention per store with rationale from necessity and `L01`/`L02`: GA4 event retention and user retention (for example 2 months) and reset-on-activity (for example off if suitable); note aggregate reporting limits separately; Google's maximum retention limits; `_ga*` cookie lifetime and renewal by the tag; `example_consent` fixed 180-day maximum with no rolling refresh; proof receipts; host logs; exports; support/backups.
2. Configure GA4 Admin → Data settings → Data retention and confirm the actual values after saving. Verify GA cookie lifetime and renewal in a clean profile and record the observed `Max-Age`/expiry and whether activity refreshes it.
3. Configure and document cleanup for non-GA stores: receipt deletion schedule, log rotation, export expiry, backup retention and restoration exclusions (ensure a backup restore does not resurrect data beyond the approved retention or bypass consent state).
4. Test automated purge and restoration behavior where the store supports it; record the test, date and result. For GA4, verify the retention setting and user deletion capability (`O01`), and explain that GA4 does not provide a manual per-event purge in the UI.
5. Record the retention register, reviewer and next review; revisit on any change.

**Blank evidence:** retention and cleanup record ([download](../../templates/retention-cleanup-record.md)): store, purpose, configured lifetime, renewal, cleanup mechanism, test result, owner, next review.

**Synthetic completed example:**

| Store | Configured retention / renewal | Cleanup / test |
| --- | --- | --- |
| GA4 event & user data | 2 months, reset-on-activity off | Verified in Admin; documented separately from aggregate reports; no universal rule claimed |
| `_ga*` cookies | GA4 default lifetime, renewed by tag only while granted | Removed on withdrawal where visible; verified in clean profile |
| `example_consent` | 180 days fixed from action | No rolling refresh verified on reload; overwritten on new choice |
| Proof receipts | 12 months (production design only) | Deletion job tested on synthetic record; demo collects none |
| Host logs | Provider default/shortest practical | Documented; no app logging of bodies or tokens |
| Backups | 30 days, encrypted | Restore test confirmed expired receipts not restored |

**Failure action:** if retention cannot be configured as approved, if renewal exceeds the approved lifetime, or if purge/restore tests fail, disable the affected collection or keep analytics off until fixed and re-documented.

**References:** GA4 retention limits and GA cookies (G4); GDPR Arts 5(1)(e) and 13(2)(a) (L1); Google processing terms (G5). Checked 2026-12-30.

## T04 Hosting and security controls

**Why and accountable role:** the engineering owner must protect processing and evidence and keep the site usable if a vendor fails. Hosting, headers, access and recovery are part of the consent boundary.

**Owner:** engineering owner with security. **Review trigger:** infrastructure, header, CSP, dependency, host or access change; release; incident; annual security review.

**Definition of done for an adopter:** TLS, scoped cookies, minimal logs, a reviewed CSP for Next and GTM, a restrictive referrer policy, no unrelated scripts, access limits, MFA, patching and recovery are tested. Vendor failures cannot block the service. Secrets and private logs stay out of public bundles, builds, traces and tickets.

### Procedure

1. Verify HTTPS everywhere outside localhost with valid certificates and HSTS as appropriate; redirect HTTP to HTTPS. Confirm `example_consent` is `Secure` on HTTPS, host-only, `Path=/`, `SameSite=Lax`, and not `HttpOnly` (it is JS-readable by design and is not a credential).
2. Set and test headers: a restrictive `Referrer-Policy` (for example `strict-origin-when-cross-origin` or stricter), a reviewed Content-Security-Policy that allows the app, GTM and required Google collection endpoints only after consent where technically feasible, `X-Content-Type-Options: nosniff`, frame-ancestors restrictions, and no unnecessary third-party origins or preconnect hints. Test that a blocked tracker does not break navigation or form submission.
3. Minimize logs: no request bodies, tokens or form data; short log retention; access limited; no analytics cookies or PII in logs; sanitize error reports. Confirm secrets and private logs never enter public bundles, builds, source maps, traces, screenshots or issue tickets.
4. Access controls: named accounts, least privilege, MFA on Google, GitHub, host and DNS; review access at least quarterly; documented patching and dependency update process; recovery plan (backups, restore test, documented contacts) and rollback drills (`O02`, `O03`).
5. Confirm vendor-failure resilience: blocking `googletagmanager.com` leaves navigation, preferences and forms usable; the docs site has no analytics dependency; hosting outages have a documented response.
6. Test and record results; retest after changes.

**Blank evidence:** hosting and security checklist ([download](../../templates/hosting-security-checklist.md)): control, configured value, test method/date, result, owner, exceptions and remediation.

**Synthetic completed example:** `https://example.test` TLS A grade; HSTS on; `Referrer-Policy: strict-origin-when-cross-origin`; CSP tested in report-only then enforced with GTM/GA origins; cookie flags verified; logs kept 7 days without bodies; MFA on all 4 named accounts; access review 2026-11-30; restore test passed; tracker-blocked test passed; secrets scan clean; next review 2027-02-28. Synthetic only.

**Failure action:** any missing TLS, unscoped cookie, unreviewed CSP/header, unminimized log with personal data, missing MFA, leaked secret or vendor dependency that blocks service is a launch blocker; fix, rotate secrets if exposed and retest before enabling analytics.

**References:** GDPR Arts 25, 32–34 (L1); GTM security and consent documentation (G1, G2); GitHub Pages workflow security (D2). Checked 2026-12-30.
