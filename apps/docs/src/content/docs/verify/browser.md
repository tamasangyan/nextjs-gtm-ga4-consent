---
title: Browser and network checks
description: Clean-profile verification matrix, expected request and event table, cookie inventory checks and how to record sanitized results.
---

Last reviewed: 2026-12-30.

Use this procedure to prove the consent boundary in a real browser. It supports `T01` and `A09`. Run it on synthetic data only; never point a verification browser at real user information or a production analytics property.

## Test setup

- Use a fresh browser profile (or a dedicated test profile) with no extensions that inject analytics or privacy blockers, unless you are deliberately testing a blocker.
- Use the sandbox build with the sandbox `GTM-…` container and a matching `NEXT_PUBLIC_SITE_ORIGIN`, or the disabled build for no-ID checks.
- Keep a second clean profile with no instrumentation for the uninstrumented comparison in [Tag Assistant and DebugView](../tag-assistant/).
- Enable browser dev tools: Network (Preserve log, disable cache), Application → Cookies and Storage, and Console.
- Optional: route traffic through a local proxy or remote-debugging capture to inspect request hosts and headers. Store any captures privately and sanitize before sharing; never paste them in public issues.
- Prepare synthetic canaries: a fake email-like string and a fake token entered nowhere in the app except the synthetic form's fixed choice. If any canary or token value appears in a request payload or cookie you did not expect, stop and treat it as a leak.

## Expected request and event table

| Step | Consent state in browser | Expected Google requests | Expected app events | Expected cookies / storage |
| --- | --- | --- | --- | --- |
| Clean profile, first load of `/` | No choice (unknown, effective denial) | None — no `googletagmanager.com`, `google-analytics.com`, `doubleclick.net`, preconnect or DNS hint | None | No `_ga*`, no GTM cookie; `example_consent` absent |
| Refuse optional → Save | Valid refusal (`analytics: false`) | None | None | `example_consent` present, `analytics: false`, `expiresAt - decidedAt ≤ 180 days`; no `_ga*` |
| Reload after refusal | Valid refusal | None | None | Same refusal cookie, same expiry (no rolling refresh) |
| Allow analytics → Save | Valid grant (`analytics: true`) | One `gtm.js` load from `googletagmanager.com`; one consent initialization; one GA4 `page_view` collection request for canonical `/` | `agency_page_view` once | `example_consent` with `analytics: true`; `_ga` / `_ga_*` may appear only after the Google tag runs |
| Reload after grant | Valid grant restored after mount | One `gtm.js`, one consent initialization, one `page_view` for `/` | `agency_page_view` once | Same grant cookie; same expiry |
| Navigate `/` → `/about` → `/contact` | Valid grant | One `page_view` per distinct route; no automatic duplicate page view | One `agency_page_view` per distinct path; `A → B → A` emits again | No new cookies beyond expected `_ga*` |
| Open the same granted site in a second tab, withdraw in tab 1 | Consent revoked in both tabs | No further collection in either tab | No events; second tab closes gate via `BroadcastChannel`/storage re-read | Owned `_ga` and `_ga_*` cookies deleted where visible; `example_consent` overwritten with refusal or expired |
| Reload after withdrawal | Refusal | None | None | No visible `_ga*` remnants on the owned origin; if a remnant appears, the next denied startup rechecks it |
| Submit the synthetic demo lead once while granted | Valid grant, same generation | One `generate_lead` request after `accepted` | `agency_lead` once, no submission parameters | No token or form value in any request |
| Submit while refused or withdraw mid-request | Denied / revoked | No lead collection request | None; token marked processed and never replayed after a later grant | None |
| Expired or malformed `example_consent` (tamper in dev tools), reload | Unknown, effective denial | None | None | Banner shown; invalid cookie overwritten or cleared after a new choice |
| Storage blocked (browser setting or dev tools override) while accepting | Persistence failure | None | None | Warning shown with reset instructions; tracking stays off |
| Block `googletagmanager.com` via dev tools (or offline) and accept | Grant stored, script fails | `gtm.js` request fails or times out; no collection request | None; pending queue discarded | Page navigation and synthetic form still succeed |
| Late load: throttle network during grant, navigate before load completes | Grant then revoked or timeout | No collection after revocation/timeout | No stale or replayed event | Queue discarded |

## Procedure

### 1. Unknown and refusal

1. Open a fresh profile and load `/`. Confirm normal use, visible banner with equal **Reject optional** and **Allow analytics**, working **Manage choices**, and policy links.
2. In the Network panel filter for `google`, `gtag`, `analytics`, `doubleclick` and confirm zero requests. Check Application → Cookies for `_ga*` and for `example_consent`.
3. Open **Manage choices**, confirm Analytics starts off and necessary storage is locked. Save **Reject optional** (or reject from the banner if offered). Confirm no requests appear after saving.
4. Inspect `example_consent`: URL-decoded JSON matches the schema, `necessary: true`, `analytics: false`, timestamps are integers, `expiresAt - decidedAt` is at most 180 days, and the cookie is host-only with `Path=/`, `SameSite=Lax`, and `Secure` on HTTPS.
5. Reload. Confirm the banner does not block use, no requests occur, and the expiry did not move (no rolling refresh).

### 2. Grant on the current page

1. Open **Manage choices**, turn **Analytics** on and click Save. Confirm focus returns sensibly and the banner closes without blocking the page.
2. Watch the Network panel: one `gtm.js` request with the validated container ID; consent initialization runs; one GA4 page view request appears for the canonical route. Confirm no duplicate `gtm.js` and no direct gtag.js request.
3. Inspect the `agency_page_view` data-layer push and the collection request: `page_location` is origin + pathname with no query or hash, `page_title` is the fixed map value, and no referrer or form data is present. Confirm headers and payloads contain nothing from search, hash, dynamic IDs or canaries.
4. Check cookies: `example_consent` has `analytics: true` with the same fixed lifetime rule; `_ga` / `_ga_*` appear only now.

### 3. Navigation and dedupe

1. Navigate `/ → /about → /contact`. Confirm one page view per distinct committed path and no duplicate from history or Enhanced Measurement.
2. Navigate back to `/about`, then to `/` to confirm `A → B → A` emits on real path changes.
3. Reload an approved route while granted; confirm one restore page view, not two (watch for Strict Mode double effects in development).

### 4. Synthetic lead

1. Submit the fixed synthetic choice once. Confirm the form succeeds and exactly one `generate_lead` request appears with no submission parameters, after the `accepted` response.
2. Retry the same submission token: the form handles duplicates without a second event.
3. Submit while refused, then grant: no replay.
4. Submit while granted, withdraw before the response completes: no event; the processed token stays suppressed.
5. Trigger a tracker exception in dev tools (for example override the bridge or block the script) and submit: the form still shows success.

### 5. Withdrawal, cross-tab and expiry

1. With analytics active, click **Withdraw analytics** in the footer. Confirm the control exists on error pages too (visit an unknown route while granted if the app permits the page shell).
2. Confirm no collection request occurs after the withdrawal action, all four consent types become `denied` in GTM, owned `_ga` and `_ga_*` cookies are deleted where the site can access them, and unrelated sibling cookies remain.
3. In a second granted tab, confirm withdrawal propagates without reload (or on next focus/visibility) and no collection occurs there.
4. Reload. Confirm a denied document with zero Google requests and banner available.
5. If remnants exist, check the next denied startup; record the remnant and resolve before launch.
6. Simulate expiry by setting `expiresAt` in the past in dev tools (on the isolated test origin), reload, and confirm the banner returns and tracking stays off. Repeat with malformed JSON, extra keys, a wrong `noticeVersion` and conflicting duplicate cookies.

### 6. Failure and late-load cases

1. Block the GTM script host in dev tools or go offline, accept analytics, and confirm no pending event is delivered after connectivity returns unless a fresh eligible action occurs. Navigation and the form still work.
2. Throttle to slow 3G, accept, and withdraw before the script loads. Confirm no collection request and no replay.
3. Disable JavaScript: confirm content and policy links remain usable and no Google script is in the initial HTML.

## Recording sanitized results

Copy the matrix into your private evidence pack (see the blank evidence template in [Templates](../../templates/evidence/)). Record: date and UTC time, tester, browser and version, build SHA, container version, route tested, expected result, observed result, pass/fail and remediation issue. Do not record real IDs, full URLs with query strings, cookies, request captures, screenshots of accounts or personal data in public places.

## Failure action

- Any Google request before a valid grant, or after withdrawal → stop, leave analytics off and treat as an incident ([Rollback and emergency stop](../../operations/rollback/)).
- Missing owned-cookie cleanup or cross-tab failure → block launch until fixed and retested; document residual limitations.
- Duplicate or missing page views / leads → use [Troubleshooting and recovery](../troubleshooting/).
- A leak of form data, tokens, referrers or sensitive paths → stop, contain, preserve limited evidence privately and assess notification duties (`O03`).

## References

See [Authoritative references](../../references/), especially G1–G4 and D2. Checked 2026-12-30.
