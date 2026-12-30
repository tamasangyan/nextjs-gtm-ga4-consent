---
name: nextjs-consent-ga4-integration
description: Implement, review or debug consent-gated GA4 through Google Tag Manager in a Next.js App Router app with a cookie consent banner, versioned host-only choice cookie, Consent Mode v2 defaults denied, a consent-gated GTM loader, allowlisted agency_page_view and agency_lead events, and the matching GTM consent template and measurement tags. Use when building, auditing or verifying the Next.js consent and tracking integration.
---

# Next.js consent-gated GA4 integration

Use this skill to implement or audit the browser-side consent gate, the GTM container contract and the event pipeline that lets a Next.js App Router site load GA4 only after a valid analytics choice. It is self-contained; the repository's normative documents are listed under [Repository sources](#repository-sources).

**Status and boundary.** In this repository the documentation site, guides and blank templates are implemented, while the runnable Next.js example (`apps/example`), the canonical `gtm/consent.tpl` and the automated unit/e2e suites are planned (`A01`–`A09`, `D03`, `R01`). The contracts below are normative whether you are implementing them in this repository or in an adopting Next.js app. Nothing here is legal advice or a compliance guarantee; complete the legal and operational work in the `ga4-consent-followup` skill too.

## When to use this skill

- Adding a cookie banner, preferences dialog and withdrawal controls to a Next.js App Router app that uses GA4 via GTM.
- Gating Google Tag Manager behind a stored, validated consent choice without breaking the site.
- Writing or reviewing the GTM consent template, data layer variables, triggers and measurement tags.
- Implementing allowlisted route page views and synthetic lead events, or proving them in tests, Preview, DebugView and a clean browser.

**Expected outcome:** zero Google requests, scripts, hints or analytics cookies before a valid grant and after withdrawal; one GTM load and one page view for an eligible route after grant; one lead event only after an accepted submission; exact payloads; no PII; every failure keeps the site usable with tracking off.

## Hard constraints

- GTM (`https://www.googletagmanager.com/gtm.js`) is the only third-party script origin the app may load, and only after a valid grant. GA4 is reachable only through the reviewed container tags.
- No GA measurement ID, API secret, direct gtag.js install, iframe fallback, preconnect, DNS hint, server-side tracking or advanced cookieless ping in the app. The measurement ID lives only in the GTM container; use placeholders such as `G-XXXXXXXXXX` in public notes.
- Only `analytics_storage` may ever be granted. `ad_storage`, `ad_user_data` and `ad_personalization` stay `denied` in every state and update. No advertising, remarketing, User-ID, user-provided data, Signals or data sharing.
- Only the fixed route map (`/`, `/about`, `/contact`) may load GTM and emit a page view. Excluded, error, unknown, API, preview and query/hash-bearing routes stay inert.
- No personal data, form values, tokens, emails, names, referrers, search terms, timestamps or client identifiers in event payloads, URLs or logs; the choice cookie carries only the required schema, including `decidedAt`/`expiresAt`.
- `NEXT_PUBLIC_GTM_ID` is blank by default. Previews, docs builds, tests that expect disabled mode and any build without an explicit matching origin stay blank. Never commit a live ID, cookie, capture or account screenshot.
- Use synthetic data and placeholders only (`GTM-XXXXXXX`, `G-XXXXXXXXXX`, `https://example.test`). Completed evidence stays in private storage.

## Consent journey

```text
First visit / unknown / invalid / expired / old noticeVersion
  -> effective denial in the app: no GTM, no vendor queue, no cookies

Reject optional
  -> valid refusal stored (`analytics: false`) for a fixed lifetime
  -> no Google requests

Allow analytics
  -> write cookie -> read back -> validate -> compare -> gate opens
  -> loader starts once, window bridge exposed, dataLayer bootstrap pushed
  -> one GTM script loads; events wait in a bounded app queue
  -> Consent Initialization template sets all four keys denied, reads bridge,
     grants only analytics_storage if strict `true`, calls acknowledgement
  -> loader is ready: flush current eligible `agency_page_view`
  -> Google tag (send_page_view=false) and GA4 event tags fire only with the
     analytics_storage firing check satisfied

Accepted synthetic lead
  -> push `agency_lead` once after `accepted` in the same consent generation

Withdraw analytics / expiry / invalidation / version change
  -> close gate synchronously -> clear queues and path state -> invalidate
     callbacks -> update all four keys to denied -> notify tabs -> delete
     visible owned `_ga` and `_ga_*` cookies
```

## 1. Build-time configuration

Both variables are public build inputs, never secrets. Read them literally at build time so Next.js can inline them; do not assemble `NEXT_PUBLIC_GTM_ID` from fragments at runtime.

| Variable | Rule | Default / failure behavior |
| --- | --- | --- |
| `NEXT_PUBLIC_GTM_ID` | Trimmed value must match `^GTM-[A-Z0-9]+$`. Use a disposable sandbox container for intentional sandbox builds. | Blank by default. Blank, malformed or non-matching values enter `disabled`: no GTM, no Google requests. |
| `NEXT_PUBLIC_SITE_ORIGIN` | Explicit origin that exactly matches the page's runtime origin. HTTPS in production; loopback (`http://localhost:<port>` or `http://127.0.0.1:<port>`) only in tests. No path or credentials. | Blank or mismatched origin disables tracking. |

- A disabled build still exercises the preferences UI, sample policy pages and synthetic lead submissions.
- Build-time gating is not a substitute for the runtime consent gate: a valid sandbox ID must still load nothing before a valid choice.
- Do not deploy the Next.js example to GitHub Pages; Pages hosts only the static docs build.

## 2. Consent storage, versioning and validation

Store the choice as URL-encoded JSON in a host-only cookie named `example_consent`:

| Attribute | Value |
| --- | --- |
| Name | `example_consent` |
| Host-only | No `Domain` attribute |
| `Path` | `/` |
| `SameSite` | `Lax` |
| `Secure` | Required on HTTPS; HTTPS itself required outside `localhost` |
| `Max-Age` | Remaining seconds until `expiresAt` (no rolling refresh) |
| Readability | JavaScript-readable preference; **not** an authentication credential |

Exact schema (no extra or missing keys):

```json
{
  "schema": 1,
  "noticeVersion": "2026-12-30",
  "decidedAt": 1798588800000,
  "expiresAt": 1814140800000,
  "necessary": true,
  "analytics": false
}
```

- `schema` is the integer `1`.
- `noticeVersion` is a non-empty string identifying the approved notice and scope version.
- `decidedAt` and `expiresAt` are integer UTC epoch milliseconds.
- `necessary` is always `true` (strictly necessary storage to remember the choice).
- `analytics` is a boolean.
- Maximum lifetime is **180 days** (`15,552,000,000 ms`) measured from `decidedAt` for either grant or refusal. This is an illustrative engineering limit, not a universal legal rule. There is no rolling renewal.

**Validation must reject:** extra or missing keys, wrong types, non-integer timestamps, unknown `schema` or `noticeVersion`, `decidedAt` in the future beyond a small clock tolerance, `expiresAt <= decidedAt`, lifetime above the maximum, malformed URL encoding or JSON, and conflicting duplicate `example_consent` cookies. Absent, invalid or expired data is treated as **unknown with effective denial**.

**Save protocol (in order):**

1. Serialize the next value and write the cookie.
2. Read it back and run full validation.
3. Compare the read-back value with the intended choice.
4. Only then enable analytics and start tracking.

**Failure handling:**

- Any save/read-back/validation failure keeps tracking off and shows a **nonblocking persistence warning** with reset instructions (clear the site cookie or use browser site-data controls).
- On **withdrawal**, close the application gate synchronously first even if storage writes fail. Then try to overwrite the cookie with a refusal; if overwrite fails, try to expire the stale grant with `Max-Age=0` at the same host-only path. If the old grant still cannot be cleared, prevent reactivation on reload (for example a session-scoped refusal marker) and tell the user how to clear site data. Never delay stopping collection to write a receipt or show a warning.

**Notice versioning:** bump `noticeVersion` whenever a material change occurs to purpose, provider, scope or the choices offered. A stored choice with an older version is not reused: tracking stays off, the banner returns and the old value is overwritten or expired. A new build cannot instantly invalidate an already open old client still running previous code; document the stale-session window and accompany notice changes with a release that revalidates aggressively on visibility and navigation.

**Revalidation and cross-tab sync:** revalidate the stored choice on a timer while the document is open, immediately before every event dispatch, on `visibilitychange` and `focus`, and on `pageshow` including back-forward cache restores. Invalidation, expiry or removal revokes active tracking and restores the banner. Inform same-origin tabs through `BroadcastChannel`, then re-read storage; add a bounded polling fallback where neither is reliable.

## 3. Consent UI and withdrawal

- Render the layout server-side with **one persistent client provider**. Initial HTML, hydration, absent JavaScript, storage errors, missing IDs and unapproved routes all permit normal use without Google. Start in `unknown` with **effective denial**; read client storage only after mount. No flash of tracking.
- Never treat scroll, navigation, inactivity, closing the banner or page as agreement. No bundled consent, no forced access or consent wall, no preselected optional category.
- **Banner:** nonblocking; identifies the controller/operator and Google; explains optional visit measurement and accepted-demo measurement; links to privacy and cookie information before any choice; offers **Reject optional**, **Allow analytics** and **Manage choices**. Refusal and acceptance have equal visual prominence and equal interaction cost.
- **Preferences dialog:** locked necessary storage explained; **Analytics** switch starts off; shows purpose, provider, cookies, durations, transfers and withdrawal information; **Save** is explicit; Cancel or Escape discards the draft. Focus is trapped only while the modal is open and restored to the invoking control on close. Controls are labelled and usable with keyboard, screen reader, zoom, mobile and reduced motion.
- **Footer:** always shows **Cookie settings** on every page including error pages; while analytics is active, also shows a one-click **Withdraw analytics** control including on error pages.

**Withdrawal sequence:**

1. Close the app gate synchronously so no new event can pass.
2. Clear pending queues, path dedupe state and scheduled callbacks.
3. Invalidate generation tokens so late script or callback completions are ignored.
4. Update all four Google consent types to `denied` through the registered listener.
5. Notify same-origin tabs to re-read storage.
6. Delete only visible cookies the site owns: `_ga` and `_ga_*` at configured domains and paths; do not erase unrelated sibling cookies.
7. Verify deletion where possible; ask the user to reload into a denied document after saving a refusal. At the next denied startup on the isolated demo origin, recheck remnant owned cookies.

Be explicit in notices and operations: client code cannot recall requests already sent, reliably unload Google's runtime or clear cookies it cannot access. Inspect the withdrawal transition for residual pings (`T01`) and block rollout if unexpected traffic persists. Withdrawal stops future collection in that browser; historical erasure is a separate controller process.

**Replaceable evidence adapter:** the preference cookie controls the demo. Decide separately whether production needs a consent receipt (`L04`). Ship a default no-op adapter with synthetic fixtures only; there is no public logging endpoint and this repository collects no receipts. If durable recording is required, activation waits for successful recording of the grant before any event is sent; recording failure behaves like persistence failure (stay off, warn). Withdrawal is never delayed for a failed receipt: stop collection first, then record the withdrawal with best-effort retry and incident handling. Minimize receipt fields (random reference, UTC time, notice/choice version, choice, method, revocation history); never raw IP, fingerprint, full URL, form data or GA client ID joins without a specific approved basis.

**UI acceptance checklist:**

- [ ] Initial HTML and hydration show no flash of tracking and no loaded GTM.
- [ ] Reject optional and Allow analytics are equally prominent; Manage choices opens preferences.
- [ ] Preferences: locked necessary storage, Analytics off initially, purpose/provider/cookies/durations/transfers explained, explicit Save, Cancel/Escape discards draft.
- [ ] Focus is trapped only while the modal is open and returns to the invoking control on close.
- [ ] Controls have accessible names, visible focus, zoom support, mobile layout and reduced-motion behavior.
- [ ] Footer Cookie settings is present on every page, including 404.
- [ ] When analytics is active, footer Withdraw analytics stops tracking in one action.
- [ ] Storage failure keeps tracking off and shows reset instructions.
- [ ] Version change, expiry and malformed/conflicting cookies show the banner and keep tracking off.

## 4. Consent Mode v2, window bridge and GTM loader

All four Google consent types are denied by default in the app before GTM exists and again in the container's consent template:

- `analytics_storage`
- `ad_storage`
- `ad_user_data`
- `ad_personalization`

Only a valid analytics choice grants `analytics_storage`, and only for strict boolean `true` from the bridge. All three ad keys stay `denied` in every update.

### Window bridge contract

Expose three narrowly named synchronous functions on `window` only while a valid grant is active; the getter must stay safe to call at any time by returning `false` when there is no valid grant. Treat values from `window` as untrusted; return primitives, validate the listener is a function, never pass objects with storage internals, cookies or user data.

| Function | Signature | Contract |
| --- | --- | --- |
| `exampleConsentGet()` | `() => boolean` | Synchronous getter. Returns `true` only for the latest validated, unexpired grant matching the current `noticeVersion`; otherwise `false`. No arguments, no side effects. |
| `exampleConsentRegister(listener)` | `(value: boolean) => void` | Registers the single consent-change listener used by GTM. Calls `listener(value)` after every validated change, including withdrawal, expiry and invalidation (`false`). Additional registrations are ignored; listener exceptions are contained. |
| `exampleConsentAck()` | `() => void` | Called by the consent template immediately after applying `updateConsentState` from the current bridge value. The loader requires this acknowledgement and script load before flushing. Idempotent for the current generation. |

### Loader states

| State | Meaning | Network behavior |
| --- | --- | --- |
| `disabled` | ID or origin configuration is blank or invalid | Never loads GTM |
| `idle` | Configuration valid, no valid grant | No script, no `dataLayer` entries, no vendor queue |
| `loading` | Valid grant observed; script injected, waiting for load and acknowledgement | GTM script request only; permitted events buffered in the app queue |
| `ready` | Script loaded **and** consent template acknowledged the update | Permitted events flush in order |
| `revoked` | Withdrawal, expiry, invalidation or failure after activation | No new events; queues and path state cleared |
| `failed` | Script error, load timeout, acknowledgement timeout or unsafe state | Queues discarded; site keeps working |

### Grant sequence

1. Observe a valid restored or freshly saved grant (read back and validated on mount for restores, or after explicit Save).
2. Expose the narrow synchronous window bridge. Nothing is exposed before a valid grant.
3. Initialize `window.dataLayer` if absent **without overwriting existing entries**.
4. Push the bootstrap object exactly once: `{ "gtm.start": Date.now(), event: "gtm.js" }`.
5. Inject one async script from `https://www.googletagmanager.com/gtm.js?id=<validated ID>` using the validated ID. No duplicate loader or script, including under React Strict Mode or repeated effects.
6. Hold permitted events in an application-side queue while `loading`. Bound the queue by **count and timeout** and only ever queue allowed events.
7. Flush only after **both** script load and `exampleConsentAck`. Recheck the generation token, current consent and route eligibility before each push to `dataLayer`.
8. On script error, timeout, failed acknowledgement or revocation, discard the queue. Ignore late callbacks from older generations. A blocked tracker never breaks navigation or form submission, and pending events never replay after a later grant.

### Failure matrix

| Failure | Loader result | User impact |
| --- | --- | --- |
| Blank or malformed `NEXT_PUBLIC_GTM_ID` | `disabled` | None; preferences and synthetic form work |
| Missing or mismatched `NEXT_PUBLIC_SITE_ORIGIN` | `disabled` | None |
| Unapproved, error or query/hash-bearing route | No load for that document | None |
| Invalid, expired, conflicting or old-version cookie | Effective denial; banner shown | User chooses again |
| Script blocked or offline | `failed` after timeout; queue discarded | Site works; no events |
| Bridge missing or hostile value in GTM | Consent stays denied; template reports failure | No collection |
| Acknowledgement timeout | `failed`; queue discarded | No collection |
| Storage write failure on save | Tracking stays off; warning shown | Reset instructions shown |
| Consent revoked during load | Queue and callbacks discarded | Navigation and forms continue |

## 5. GTM container contract

Use **one** GTM web container for the sandbox origin. Do not install a second container or a duplicate Google tag through another plugin.

### Consent initialization template

Create an original tag template named **Consent Initialization – All Pages** (a GTM tag template, **not** Custom HTML) and use it in a tag with the same name triggered on the built-in **Consent Initialization – All Pages** trigger. Never add an `analytics_storage` firing check to this tag: it must run before the state can be granted.

The template must:

1. Call `setDefaultConsentState` globally (no region) with all four keys set to `denied`, **before any bridge call**.
2. Read the bridge synchronously with `callInWindow('exampleConsentGet')`. Only a strict boolean `true` may grant anything; a missing function, thrown error, truthy string or other invalid value means denied.
3. Call `updateConsentState` granting **only** `analytics_storage` for a valid `true` result; keep all three ad keys `denied` in every update.
4. Register the single change listener with `callInWindow('exampleConsentRegister', onConsentChange)`; `onConsentChange` applies the same four-key mapping whenever the bridge value changes.
5. Call `callInWindow('exampleConsentAck')` immediately after the initial `updateConsentState`.
6. Return success or failure explicitly: `data.gtmOnSuccess()` only when all required calls completed, `data.gtmOnFailure()` on error.
7. Never require, read or write cookies directly; the app owns storage. Never use Custom HTML, `gtag('consent', ...)`, an iframe or an external script for consent. Never log choice values.

Restrict template permissions to exactly these; if the editor asks for anything else, stop and review the code:

| Permission | Values |
| --- | --- |
| Accesses consent state | `analytics_storage` (write), `ad_storage` (write), `ad_user_data` (write), `ad_personalization` (write) |
| Calls window functions | `exampleConsentGet`, `exampleConsentRegister`, `exampleConsentAck` |

Illustrative sandbox body (validate in GTM's template editor and Preview before publishing; the canonical `gtm/consent.tpl` is planned):

```js
const setDefaultConsentState = require('setDefaultConsentState');
const updateConsentState = require('updateConsentState');
const callInWindow = require('callInWindow');

const DENIED = {
  analytics_storage: 'denied',
  ad_storage: 'denied',
  ad_user_data: 'denied',
  ad_personalization: 'denied'
};

setDefaultConsentState(DENIED);

const apply = (granted) => {
  updateConsentState({
    analytics_storage: granted === true ? 'granted' : 'denied',
    ad_storage: 'denied',
    ad_user_data: 'denied',
    ad_personalization: 'denied'
  });
};

const initial = callInWindow('exampleConsentGet');
if (typeof initial !== 'boolean') {
  apply(false);
  data.gtmOnFailure();
} else {
  apply(initial);
  callInWindow('exampleConsentAck');
  callInWindow('exampleConsentRegister', (granted) => {
    apply(granted === true);
  });
  data.gtmOnSuccess();
}
```

This body avoids `try`/`catch`, which GTM's template sandbox may reject. Defaults are already denied before any bridge call, so if a bridge call throws, the tag fails without granting anything; non-boolean bridge results explicitly call `data.gtmOnFailure()` with consent denied. Do not add Custom HTML or delays to compensate.

### Variables, tags and triggers

Create two Data Layer Variable variables (version 2, not legacy):

| Variable name | Data Layer Variable Name | Notes |
| --- | --- | --- |
| `DLV - page_location` | `page_location` | Version 2; canonical origin + pathname from the app |
| `DLV - page_title` | `page_title` | Version 2; fixed allowlisted title from the app |

Do not create variables for form fields, referrers, search terms or user identifiers.

Create exactly three measurement tags:

| # | Tag name | Tag type | Trigger | Configuration | Consent firing check |
| --- | --- | --- | --- | --- | --- |
| 1 | `Google tag - sandbox` | Google Tag | **Initialization – All Pages** | Destination `G-XXXXXXXXXX` (sandbox measurement ID inside the container only); boolean `send_page_view=false`; reviewed privacy settings (no user data, ads or Signals); configure safe `page_location`/`page_title` where the tag allows overrides | Require `analytics_storage` |
| 2 | `GA4 Event - page_view` | GA4 Event (via Google tag) | **Custom Event**: event name equals `agency_page_view` (exact, case-sensitive) | Event name `page_view`; `page_location` = `DLV - page_location`; `page_title` = `DLV - page_title`; no other parameters | Require `analytics_storage` |
| 3 | `GA4 Event - generate_lead` | GA4 Event (via Google tag) | **Custom Event**: event name equals `agency_lead` (exact, case-sensitive) | Event name `generate_lead`; no submission parameters, token or form values | Require `analytics_storage` |

Details that matter:

- Use `Some Custom Events` with exact equality, not regex or "contains".
- Require the `analytics_storage` consent check as an **additional firing check on all three measurement tags** (the "Require additional consent for tag to fire" setting where the current UI exposes it). Never add it to the consent template.
- The Google tag uses **boolean** `send_page_view=false`, not a string. Do not send an automatic initial page view; the app emits `agency_page_view` when a route is eligible after consent.
- No remarketing, Ads, user-provided data, User-ID, Custom HTML, iframes or additional tags.

### Ordering proof

Confirm in Preview that consent initialization sees the grant **before any event tag fires**: the template runs, defaults all four keys to denied, reads the bridge, calls `updateConsentState` (`analytics_storage: granted`, all three ad keys `denied`), calls the acknowledgement, and only then does `agency_page_view` trigger the GA4 `page_view` tag. If initialization does not demonstrably precede any event tag, **do not publish**. Do not compensate with Custom HTML or delays. Gate any alternative Google tag initialization on an explicit post-update ready event and verify the sequencing before releasing events.

## 6. Route allowlist, manual page views and events

Only these routes may load GTM and emit a page view:

| Pathname | Page title | Canonical location |
| --- | --- | --- |
| `/` | `Home` | `https://<approved-origin>/` |
| `/about` | `About` | `https://<approved-origin>/about` |
| `/contact` | `Contact` | `https://<approved-origin>/contact` |

The map is a shared allowlist in code. Anything else — preview, error, API, unknown, admin or sensitive surfaces — is ineligible and must not initialize GTM.

### Route event rules

- Use `usePathname` after hydration together with the consent transition to emit **once** for the current eligible route on first grant or restore, then once per distinct committed path.
- Deduplicate consecutive identical paths and repeated effects, including React Strict Mode double effects. Allow `A -> B -> A` to emit again when the path actually changes.
- `page_location` is canonical origin + pathname. `page_title` is the fixed allowlisted title. Never include search or hash in `page_location`, dynamic identifiers, user-supplied titles or a raw referrer. No `document.referrer` passthrough.
- Reject query- or hash-bearing landings **before** loading GTM. Use full-document transitions to excluded surfaces and avoid arbitrary query-bearing single-page links.
- Review already-loaded tags on history changes; history navigation must not produce hidden automatic page views.
- Sanitizing a dataLayer push alone cannot stop Google tags reading the document. Configure safe `page_location`, `page_title` and suppressed `page_referrer` at the Google tag and event level, set a restrictive `Referrer-Policy`, and inspect actual automatic events and request headers.

### Exact dataLayer payloads

After the loader is ready, push only these event objects:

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
| `agency_page_view` | `event`, `page_location`, `page_title` | Exact custom event `agency_page_view` | GA4 Event `page_view` with both Data Layer Variables |
| `agency_lead` | `event` only | Exact custom event `agency_lead` | GA4 Event `generate_lead` with no submission parameters |

Keep the source event names for runbook compatibility. If a fork chooses neutral names, change app code, all triggers, docs and fixtures atomically. Never include form values, email addresses, names, tokens, referrers, search terms, timestamps or client identifiers in payloads.

### Manual page_view setup (no automatic duplicates)

Enable manual page views on purpose; GA4's automatic collection must not duplicate or bypass the route allowlist:

- Turn **Enhanced Measurement off completely** in the GA4 web stream: page views, scrolls, outbound clicks, site search, video engagement, file downloads, **form interactions** and **page changes based on browser history events**. If it cannot be disabled for the stream, stop: do not launch.
- Set the Google tag's `send_page_view` to **boolean `false`** so the Google tag sends no automatic initial page view.
- Use the GA4 Event tag `GA4 Event - page_view` triggered only by the app's exact `agency_page_view` event, mapping `page_location` and `page_title` from the v2 Data Layer Variables.
- Mark `generate_lead` as a key event in GA4 only after it appears in the sandbox stream, if desired; marking does not change collection.

### Automatic collection review

Before launch, review and record (`T02`):

- `page_location`, `page_title` and `page_referrer` settings at Google tag and event level.
- GA4 data streams: Enhanced Measurement all off, granular location/device settings, Signals, Ads linking, remarketing, user-provided data, User-ID, optional sharing, BigQuery/exports, data filters, URL passthrough and cross-domain linking off or documented.
- IP transit and regional IP handling documented; remember regional handling does not anonymize users and IP processing still needs a lawful basis. Do not use obsolete Universal Analytics `anonymize_ip` flags.
- Actual outbound request payloads on synthetic routes; confirm no PII, sensitive paths, form data, referrers or ad grants.
- A restrictive `Referrer-Policy` response header and a reviewed CSP that permits intended GTM/GA4 origins only after consent where technically feasible.

## 7. Synthetic lead flow

`POST /api/demo-lead` accepts a fixed synthetic choice (for example `sample-project`) and a client-generated local token. No personal fields.

**Server:** validate method, content type, fixed choice value, token format and body size server-side. No mail, external service, persistent database, analytics SDK or body/token logging. Exercise `rejected` (invalid input), `test` (explicit test path) and `accepted` outcomes; only `accepted` is a success. In-memory dedupe is per document/server process for the demo, not production idempotency.

**Client:** generate the local token once per submission intent and reuse it for retries of that intent. Emit `agency_lead` **once** only after the response is `accepted`, and only if consent is eligible from submission through success in the **same consent generation**. Mark the token processed even when the event is suppressed (denied, withdrawn mid-request, unapproved route) so a later grant never replays it. Never forward the token in the event, never replay on regrant, never block form success on analytics errors. If consent is granted while the request is in flight, the lead does not emit; the visitor can submit again under the new generation.

## 8. Testing and verification

Use synthetic data only, a dedicated sandbox property/container and clean browser profiles. Never test against a live analytics property.

### Deterministic tests (unit and contract)

- [ ] Consent flags and ordering: defaults denied before bridge; grant only `analytics_storage`; ad keys always denied; missing/hostile bridge values stay denied; acknowledgement required before flush.
- [ ] Loader queue: bounded count and timeout; stale callbacks ignored; queue discarded on failure and revocation; no replay after regrant.
- [ ] Payload keys exactly match the event fixture for `agency_page_view` and `agency_lead`.
- [ ] Route map rejects query/hash landings and unapproved paths; Strict Mode and repeated effects do not duplicate; `A -> B -> A` emits again.
- [ ] Accepted lead emits once in the same consent generation; suppressed and duplicate submissions never emit or replay; invalid input never emits.
- [ ] No personal data, token or referrer ever appears in a payload.

### Browser and network matrix

Setup: fresh profile with no analytics/privacy extensions (unless deliberately testing a blocker), sandbox build with sandbox container and matching `NEXT_PUBLIC_SITE_ORIGIN` (or the disabled build), Network with Preserve log and cache disabled, Application -> Cookies and Storage, Console, optional local proxy capture kept private. Prepare synthetic canaries (fake email-like string and token) and stop if they appear in unexpected requests or cookies.

| Step | State | Expected Google requests | Expected events | Expected cookies / storage |
| --- | --- | --- | --- | --- |
| Fresh load of `/` | Unknown, effective denial | None; no preconnect/DNS hint | None | No `_ga*`, no GTM cookie, no `example_consent` |
| Refuse -> Save | Valid refusal | None | None | `example_consent` with `analytics: false`, lifetime <= 180 days; no `_ga*` |
| Reload after refusal | Valid refusal | None | None | Same expiry, no rolling refresh |
| Allow analytics -> Save | Valid grant | One `gtm.js` load; one consent initialization; one `page_view` for canonical `/` | `agency_page_view` once | `example_consent` with `analytics: true`; `_ga*` only after Google tag runs |
| Reload after grant | Valid grant restored after mount | One `gtm.js`, one initialization, one `page_view` | `agency_page_view` once | Same grant cookie and expiry |
| Navigate `/` -> `/about` -> `/contact` | Valid grant | One `page_view` per distinct route; no automatic duplicate | One `agency_page_view` per distinct path; `A -> B -> A` emits again | No unexpected cookies |
| Withdraw in tab 1 while tab 2 is granted | Revoked in both tabs | No further collection in either | None; tab 2 closes gate via `BroadcastChannel`/storage re-read | Owned `_ga`/`_ga_*` deleted where visible; `example_consent` refusal or expired |
| Reload after withdrawal | Refusal | None | None | No visible `_ga*` remnants on owned origin |
| Submit synthetic lead once while granted | Valid grant, same generation | One `generate_lead` after `accepted` | `agency_lead` once, no submission parameters | No token or form value in any request |
| Submit while refused or withdraw mid-request | Denied/revoked | No lead request | None; token marked processed, never replayed | None |
| Expired/malformed `example_consent` (tamper in dev tools) | Unknown, effective denial | None | None | Banner shown; invalid cookie overwritten/cleared after new choice |
| Storage blocked while accepting | Persistence failure | None | None | Warning with reset instructions; tracking off |
| Block `googletagmanager.com` or go offline, accept | Grant stored, script fails | `gtm.js` request fails or times out; no collection | None; queue discarded | Navigation and synthetic form still succeed |
| Throttle network, grant then withdraw before load | Grant then revoked/timeout | No collection after revocation/timeout | No stale or replayed event | Queue discarded |
| Disable JavaScript | Unknown | None in initial HTML | None | Content and policy links usable |

Record sanitized results privately: date/UTC time, tester, browser/version, build SHA, container version, route, expected vs observed, pass/fail, remediation. Never record live IDs, full URLs with query strings, cookies, captures or account screenshots in public places.

### GTM Preview, Tag Assistant, GA4 DebugView and clean browser

1. **No choice stored (denied startup):** no `gtm.js` request, no GTM tag fires, no GA4 request and no `_ga*` cookie; the app stays idle. Verify the template's default denial separately in an isolated template test (defaults all denied before reading the bridge; missing, invalid or hostile bridge values stay denied) and again in Preview once the container loads for a granted session or after withdrawal.
2. **Accept analytics:** bridge getter returns `true`; `updateConsentState` runs; updated state (`analytics_storage: granted`, ad keys `denied`) appears **before** the Google tag or any event tag fires; `exampleConsentAck` was called after `updateConsentState`; `agency_page_view` fires once after acknowledgement; Google tag fires on Initialization – All Pages with `send_page_view=false` and sends no automatic page view.
3. **Route events:** `/ -> /about -> /contact` yields one `agency_page_view` per distinct path and one mapped GA4 `page_view` with the expected `page_location`/`page_title`; no Enhanced Measurement duplicate.
4. **Lead:** one synthetic submission yields one `agency_lead` (only `event`) and one `generate_lead` with no submission parameters.
5. **Consent checks:** each of the three measurement tags shows the `analytics_storage` firing check, satisfied only when granted; the consent template has no such firing check.
6. **Withdrawal:** `updateConsentState` sets all four keys `denied`; no measurement tag fires afterwards; reload starts denied.

Expected Preview order: (1) Consent Initialization – All Pages -> (2) Google tag on Initialization – All Pages -> (3) app `agency_page_view` -> GA4 Event `page_view` -> (4) app `agency_lead` -> GA4 Event `generate_lead` -> (5) withdrawal update with all four denied and no subsequent measurement tag. If initialization does not demonstrably precede measurement tags, do not publish.

GA4 DebugView/Realtime: confirm events arrive only after acceptance, exact counts and parameters, no automatic page views/form/scroll events, no raw referrer or query-bearing URL. Then repeat the essential checks in a **clean browser with no Preview session and no debug extensions**; if counts differ, trust the clean-browser network observation and troubleshoot before launch. Preview/DebugView prove only this sandbox session's tags, ordering and counts; they do not prove production parity, legal bases, notices, contracts or Art 7 evidence.

### Troubleshooting quick reference

| Symptom | First checks | Action |
| --- | --- | --- |
| Google requests on first load | Built HTML for `googletagmanager`, Network initiator, env vars of deployed build, stale cached build, other plugins | Remove injection, clear ID, rebuild/redeploy, purge stale assets, retest denied load; treat pre-consent collection as an incident |
| No events after accepting | ID blank/invalid, origin mismatch, unapproved route, blocked script, ack timeout, template permission error, unsatisfied firing check, `exampleConsentGet()` value | Fix configuration; republish a new named container version; rebuild if env changed; reverify Preview and clean browser |
| `agency_page_view` fires twice | Strict Mode effects not deduped, GA4 automatic page view not disabled, tag on wrong trigger, dual emitters | Keep one emitter path; dedupe consecutive paths; disable Enhanced Measurement incl history changes; keep `send_page_view=false` |
| Missing page view on first grant | Emit waits only for route change, queue flushed before ack, path ineligible, restore dedupe suppresses first grant | Emit once for current eligible route on first grant/restore, then once per distinct committed path; fix acknowledgement ordering |
| Page view after withdrawal | Gate not closed synchronously, queued event flushed late, listener not updating all four keys, another tab active | Close gate first, clear queues and generation tokens, update all four denied, notify tabs; block rollout if collection persists |
| Lead fires twice or after refusal | Emitted before `accepted`, no same-generation check, token not marked when suppressed, replay on regrant | Emit once after `accepted` in same generation; mark processed even when suppressed; never replay |
| Lead form fails when tracker blocked | Submission awaits tracker or shares error path with analytics | Decouple analytics from form success; contain tracker failures |
| Banner reappears every reload | Storage write/read-back failure, blocked cookie, wrong attributes, clock skew, `noticeVersion` mismatch | Fix cookie attributes and validation; show reset instructions on failure |
| Tracking stays on after expiry/version change | Revalidation not wired to timer/visibility/focus/`pageshow`; stale client build | Revalidate on all triggers; bump version only with release note about stale sessions |
| Analytics cookies remain after withdrawal | Cookie names/domains/paths not matched, cookies on another domain, inaccessible HttpOnly cookie | Delete only visible owned cookies at configured domains/paths; document inaccessible cookies; recheck next denied startup |
| Preview shows tags before consent update | Template not on Consent Initialization trigger, tags initialized earlier, template failed/missing permissions | Fix trigger/template; never use Custom HTML; gate alternative Google tag init on explicit post-update ready event and verify |
| Preview and clean-browser counts differ | Debug instrumentation, extensions, cache or timing | Repeat in clean profile; trust clean-browser observation and resolve differences before launch |

**Stop and escalate** (pause container, clear `NEXT_PUBLIC_GTM_ID` and rebuild/redeploy, follow rollback and incident process) if you see any unexplained Google request before a valid choice or after withdrawal, form values/tokens/referrers/sensitive paths in outbound requests, duplicate tags or an unreviewed container change, or a breach or suspected personal data breach.

## 9. Publishing, rollback and disabling

- Review the GTM workspace diff with a second person; record change, approver, date, private sandbox evidence reference and rollback version. Publish a **named container version**; never publish an unreviewed draft or auto-approve. Never rewrite a published version silently.
- Rebuild/redeploy the intended environment with the reviewed build, purge stale assets where applicable and repeat verification. Confirm in GA4 DebugView/Realtime on synthetic data, then repeat once in a clean browser with no debug instrumentation.
- **Container rollback:** pause affected measurement tags or publish the previous named version, then repeat Preview and clean-browser checks. Container changes need no app release.
- **App/ID rollback:** clear `NEXT_PUBLIC_GTM_ID` and rebuild/redeploy, or restore the previous known-good build; purge stale CDN/browser assets; retest a denied load in a clean profile. Never leave an old build serving a stale ID.
- **Visitor withdrawal:** footer Withdraw analytics closes the gate immediately and removes visible owned cookies; it cannot recall requests already sent. Historical erasure is separate (`O01`).

## Definition of done

- [ ] `NEXT_PUBLIC_GTM_ID` is literal, validated, blank by default; `NEXT_PUBLIC_SITE_ORIGIN` exact and matching; disabled build makes zero Google requests and still works.
- [ ] `example_consent` uses the exact schema, attributes and <= 180-day fixed lifetime; validation rejects every malformed/expired/conflicting/old-version case; no rolling refresh.
- [ ] Banner and preferences are accessible, nonblocking and equal-choice; footer Cookie settings and Withdraw analytics exist on every page including errors; withdrawal closes the gate synchronously, clears queues, notifies tabs and deletes visible owned `_ga*` cookies.
- [ ] App and container both default all four consent keys to denied; only `analytics_storage` is granted for strict `true`; ad keys always denied.
- [ ] Loader loads one GTM script only after a valid grant, waits for script load and acknowledgement, bounds and discards queues on failure/timeout/revocation, never replays events and never breaks navigation or forms.
- [ ] One consent template on Consent Initialization – All Pages with restricted permissions, no Custom HTML, no `gtag('consent')`, no cookies; three measurement tags all require `analytics_storage`; two v2 Data Layer Variables; exact custom-event triggers; boolean `send_page_view=false`.
- [ ] Only approved routes load GTM; one `agency_page_view` on first grant/restore then one per distinct committed path; `A -> B -> A` works; payloads contain only allowed keys; no PII, tokens or raw referrer.
- [ ] Enhanced Measurement is fully off including history changes and forms; manual GA4 `page_view` and `generate_lead` are used; automatic collection reviewed with clean payload canaries.
- [ ] Synthetic lead emits `agency_lead` once only after `accepted` in the same consent generation; marked processed when suppressed; never blocks form success; never replays.
- [ ] Deterministic tests pass; Preview shows initialization before any measurement tag; clean-browser network matrix passes for unknown/refusal/grant/navigation/lead/withdrawal/cross-tab/expiry/blocked storage/blocked script/late load/no-JS.
- [ ] Named GTM version published with notes, second reviewer and rollback version recorded privately; rollback and disable paths tested; private evidence references recorded.

## Repository sources

The following files in this repository are the normative, more detailed sources for this skill:

- [Consent contract](../../apps/docs/src/content/docs/implementation/consent.md) — storage schema, validation, UI, withdrawal, evidence adapter.
- [Tracking lifecycle](../../apps/docs/src/content/docs/implementation/tracking.md) — build-time configuration, bridge, loader states, GTM consent template, failure matrix.
- [Routes, events and leads](../../apps/docs/src/content/docs/implementation/events.md) — route allowlist, dedupe, payloads, lead endpoint, automatic collection review, test oracle.
- [GA4 property setup](../../apps/docs/src/content/docs/setup/ga4.md) — dedicated sandbox property, Enhanced Measurement off, minimization and IP handling.
- [GTM container runbook](../../apps/docs/src/content/docs/setup/gtm.md) — variables, consent template, tags, ordering proof, publishing and rollback.
- [Build, deploy and disable](../../apps/docs/src/content/docs/setup/deploy.md) — environment variables, Pages boundary, disabling tracking.
- [Browser and network checks](../../apps/docs/src/content/docs/verify/browser.md) — full matrix, procedure, sanitized recording.
- [Tag Assistant and DebugView](../../apps/docs/src/content/docs/verify/tag-assistant.md) — Preview ordering, DebugView checks, clean-browser comparison.
- [Troubleshooting and recovery](../../apps/docs/src/content/docs/verify/troubleshooting.md) — diagnosis table, ordering failures, late loads, rollback methods.
- [Rollback and emergency stop](../../apps/docs/src/content/docs/operations/rollback.md) — stop methods, verification, withdrawal vs historical erasure.
- [Product definition](../../PRODUCT.md) — architecture, trust boundaries, contract summary, delivery milestones.
