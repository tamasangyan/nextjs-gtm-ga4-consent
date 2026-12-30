---
title: Routes, events and leads
description: Approved route map, page view dedupe, exact event payloads, automatic collection precautions and the synthetic demo lead endpoint.
---

Last reviewed: 2026-12-30.

This page is the implementation contract for route-based page views, event payloads and the synthetic lead endpoint. It is normative for `A05` (route events and metadata controls), `A06` (accepted leads) and `A08` (contract tests). The example app is planned and not yet in the tree.

## Approved route map

Only these routes may load GTM and emit a page view:

| Pathname | Page title | Canonical location |
| --- | --- | --- |
| `/` | `Home` | `https://<approved-origin>/` |
| `/about` | `About` | `https://<approved-origin>/about` |
| `/contact` | `Contact` | `https://<approved-origin>/contact` |

The map is a shared allowlist in code (`apps/example/src/lib/routes.ts`, issue `A05`) and is covered by tests. Anything not on the list — preview routes, error pages, API routes, unknown paths, admin or sensitive surfaces — is ineligible and must not initialize GTM.

### Route event rules

- Use `usePathname` after hydration together with the consent transition to emit **once** for the current eligible route on first grant or restore, then once per distinct committed path.
- Deduplicate consecutive identical paths and repeated effects, including React Strict Mode double effects. Allow `A → B → A` to emit again when the path actually changes.
- `page_location` is the canonical origin plus pathname. `page_title` is the fixed title from the map.
- Never include search or hash in `page_location`, dynamic identifiers, user-supplied titles or a raw referrer. No `document.referrer` passthrough.
- Reject query- or hash-bearing landings **before** loading GTM. For this small demo use full-document transitions to excluded surfaces and avoid arbitrary query-bearing single-page links.
- Review already-loaded tags on history changes; history navigation must not produce hidden automatic page views.
- Query or hash landing rejection is separate from GTM's defaults: sanitizing a custom `dataLayer` push alone cannot stop Google tags from reading the document. Configure safe `page_location`, `page_title` and suppressed `page_referrer` at the Google tag and event level where needed, set a restrictive `Referrer-Policy` on responses, and inspect actual automatic events and request headers (`T01`, `T02`).

## Event payloads and GA4 mapping

The data layer carries only these event objects after the loader is ready:

```json
{
  "event": "agency_page_view",
  "page_location": "https://example.test/about",
  "page_title": "About"
}
```

```json
{
  "event": "agency_lead"
}
```

| App event | Payload keys | GTM trigger | GA4 tag and result |
| --- | --- | --- | --- |
| *(none — container initialization)* | No app event | Initialization – All Pages | Google tag with boolean `send_page_view=false` on every document and reviewed privacy settings |
| `agency_page_view` | `event`, `page_location`, `page_title` | Exact custom event `agency_page_view` | GA4 Event `page_view` with both Data Layer Variables (`page_location`, `page_title`) |
| `agency_lead` | `event` only | Exact custom event `agency_lead` | GA4 Event `generate_lead` with no submission parameters |

Notes:

- Keep the source event names for runbook compatibility. If you choose neutral names for a fork, change app code, all triggers, docs and fixtures atomically. The contract check in `A08`/`C01` compares emitted payload keys against `gtm/events.json`.
- Distinguish the two custom events from GA4's own automatic events. Enhanced Measurement is disabled, including history changes and forms, so GA4's automatic page views must not add a second hit.
- The Google tag uses boolean `send_page_view=false`, not a string. Mark `generate_lead` as a key event in GA4 only after it appears in the sandbox stream, if desired.
- Never include form values, email addresses, names, tokens, referrers, search terms, timestamps or client identifiers in these payloads.

## Synthetic demo lead flow

`POST /api/demo-lead` accepts a fixed synthetic choice with an idempotency token from `apps/example/src/app/api/demo-lead/route.ts` (issue `A06`).

**Inputs:** one fixed synthetic option (for example `sample-project`) and a client-generated local token. **No personal fields.** The endpoint rejects extra or malformed fields.

**Server behavior:**

- Validate the method, content type, fixed choice value, token format and body size server-side.
- No mail, external service, persistent database, analytics SDK or body logging. Do not log request bodies or tokens.
- Exercise three outcomes in tests and documentation: `rejected` (invalid input), `test` (explicit test path for the demo) and `accepted`. Only `accepted` is a success for the form.
- Memory dedupe is per document/server process for the demo; it is **not** production server idempotency and is documented as such.

**Client behavior:**

- The form generates the local token once per submission intent and reuses it for retries of that same intent.
- Emit `agency_lead` **once** only after the response is `accepted`, and only if consent is eligible from submission through success in the **same consent generation**.
- Mark the token as processed even when the event is suppressed (denied, withdrawn mid-request, unapproved route) so a later grant never replays it.
- Never forward the token in the event, never replay on regrant, and never block form success on analytics errors or tracker exceptions.
- If consent is granted while the request is in flight, the lead does not emit; the visitor can submit again under the new generation.

## Automatic collection review

Even with allowlisted custom pushes, Google tags can read the document and send automatic fields. Before launch, review (`T02`):

- `page_location`, `page_title` and `page_referrer` settings at Google tag and event level.
- GA4 Enhanced Measurement settings (all off, including history changes and forms).
- GA4 data streams: enhanced measurement, granular location/device settings, Signals, Ads linking, remarketing, user-provided data, User-ID and optional sharing.
- URL passthrough, cross-domain linking, automatic parameters and redaction defaults.
- Actual outbound request payloads on synthetic routes; confirm no PII, sensitive paths, form data, referrers or ad grants are present.
- A restrictive `Referrer-Policy` response header and a CSP that only permits the intended GTM/GA4 origins after consent (`T04`).

## Test oracle

`A08` tests should assert, against fixtures:

- [ ] Consent flags and ordering: defaults denied before bridge; grant only `analytics_storage`; ad keys always denied; missing/hostile bridge values stay denied; acknowledgement required before flush.
- [ ] Loader queue: bounded count and timeout; stale callbacks ignored; queue discarded on failure and revocation; no replay after regrant.
- [ ] Payload keys exactly match `gtm/events.json` for `agency_page_view` and `agency_lead`.
- [ ] Route map rejects query/hash landings and unapproved paths; Strict Mode and repeated effects do not duplicate; `A → B → A` emits again.
- [ ] Accepted lead emits once in the same consent generation; suppressed and duplicate submissions never emit or replay; invalid input never emits.
- [ ] No personal data, token or referrer ever appears in a payload.
