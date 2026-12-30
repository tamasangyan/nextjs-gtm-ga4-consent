---
title: Tracking lifecycle
description: Build-time guards, loader states, the window bridge, the GTM consent initialization template, ordering proof and cleanup on withdrawal.
---

Last reviewed: 2026-12-30.

This page is the implementation contract for loading Google Tag Manager and for the consent template inside the container. It is normative for `A04` (loader and template), `A05` (route events) and `A06` (synthetic leads). The example and the template file `gtm/consent.tpl` are planned and not yet in the tree.

## Build-time configuration

| Variable | Rule | Default |
| --- | --- | --- |
| `NEXT_PUBLIC_GTM_ID` | Literal build-time read. Trimmed value must match `^GTM-[A-Z0-9]+$`. | Blank. Previews, tests that expect disabled mode, and docs stay blank. |
| `NEXT_PUBLIC_SITE_ORIGIN` | Explicit origin that matches the page's runtime origin. HTTPS in production; loopback (`http://localhost:<port>` or `http://127.0.0.1:<port>`) allowed only in tests. Must match exactly, with no path or credentials. | Blank. Missing origin disables tracking. |

The loader reads `process.env.NEXT_PUBLIC_GTM_ID` once at build time. It rejects a malformed ID, a foreign script source or an origin mismatch instead of loading anything. Use a disposable container only for an intentional sandbox build. There is no GA measurement ID, API secret, direct Google Analytics component, direct gtag.js install, iframe fallback, preconnect, DNS hint, server-side tracking or advanced cookieless ping in the app. A disabled build still exercises the preferences UI and synthetic lead submissions.

## Loader states

One loader exists per document and moves through these states:

| State | Meaning | Network behavior |
| --- | --- | --- |
| `disabled` | ID or origin configuration is blank or invalid | Never loads GTM |
| `idle` | Configuration valid, no valid grant | No script, no `dataLayer` entries, no vendor queue |
| `loading` | Valid grant observed; script injected and waiting for load and acknowledgement | GTM script request only; permitted events buffered in the app queue |
| `ready` | Script loaded **and** the consent template acknowledged the update | Permitted events flush in order |
| `revoked` | Withdrawal, expiry, invalidation or failure after activation | No new events; queues and path state cleared |
| `failed` | Script error, load timeout, acknowledgement timeout or unsafe state | Queues discarded; site keeps working |

### Grant sequence

1. A valid restored or freshly saved grant is observed (read back and validated on mount for restores, or after explicit Save).
2. Expose the narrow synchronous window bridge described below. Nothing is exposed before a valid grant.
3. Initialize `window.dataLayer` if absent **without overwriting existing entries**.
4. Push the bootstrap object exactly once: `{ "gtm.start": Date.now(), event: "gtm.js" }`.
5. Inject one async script from `https://www.googletagmanager.com/gtm.js?id=<validated ID>` using the validated ID. No duplicate loader or script may be created, including under React Strict Mode or repeated effects.
6. Hold permitted events in an application-side queue while the state is `loading`. The queue is bounded by **count and timeout** and only ever receives allowed events.
7. Flush only after **both** the script has loaded **and** the template has called the acknowledgement function (`exampleConsentAck`). Each callback rechecks the generation token, current consent and route eligibility before pushing to `dataLayer`.
8. On script error, timeout, failed acknowledgement or revocation, discard the queue. Late callbacks from an older generation are ignored. A blocked tracker never breaks navigation or form submission.

The acknowledgement confirms only that the consent template code executed after calling `updateConsentState`. Script load alone cannot prove tag setup. That is why the container also needs the firing check in step 6 of the container section below.

## Window bridge contract

The app exposes three narrowly named synchronous functions on `window` only while a valid grant is active (and keeps the getter safe to call at any time by returning `false` when there is no valid grant):

| Function | Signature | Contract |
| --- | --- | --- |
| `exampleConsentGet()` | `() => boolean` | Synchronous getter. Returns `true` **only** for the latest validated, unexpired grant that matches the current `noticeVersion`; otherwise `false`. No arguments, no side effects. |
| `exampleConsentRegister(listener)` | `(value: boolean) => void` | Registers the single consent-change listener used by GTM. The bridge calls `listener(value)` after every validated change, including withdrawal, expiry and invalidation (`false`). Additional registrations are ignored. Exceptions thrown by the listener are contained. |
| `exampleConsentAck()` | `() => void` | Called by the consent template immediately after it has applied `updateConsentState` from the current bridge value. The loader requires this acknowledgement and script load before flushing. Idempotent for the current generation. |

Treat values coming from `window` as untrusted. Return primitives; validate the listener is a function; never pass objects containing storage internals, cookies or user data. The bridge names above are the public contract; the tested template (`A04`) and implementation must use the same names, and the docs must be updated if they change.

## GTM consent template

Create an original sandbox template named **Consent Initialization – All Pages** (tag template in GTM, not Custom HTML). The template must:

1. Call `setDefaultConsentState` globally (no region) with `analytics_storage`, `ad_storage`, `ad_user_data` and `ad_personalization` all set to `denied`.
2. Read the bridge synchronously with `callInWindow('exampleConsentGet')`. Only a strict boolean `true` may grant anything; a missing function, thrown error, truthy string or other invalid value means denied.
3. Call `updateConsentState` granting **only** `analytics_storage` for a valid `true` result. All three ad keys stay `denied` in every update, including updates driven by the change listener.
4. Register the single change listener with `callInWindow('exampleConsentRegister', onConsentChange)`. `onConsentChange` receives the latest boolean and calls `updateConsentState` with the same four-key mapping.
5. Immediately after the initial `updateConsentState` call, invoke `callInWindow('exampleConsentAck')`.
6. Return success or failure explicitly (`data.gtmOnSuccess()` only when all required calls completed; `data.gtmOnFailure()` on an error). Default denied state must already be applied before any bridge call, so a bridge failure can never leave consent granted.
7. Never require, read or write cookies directly; the app owns storage. Never use Custom HTML, `gtag('consent', ...)`, an iframe or an external script for consent.

### Template permissions

Restrict permissions to exactly the following; if the editor asks for anything else, stop and review the code.

| Permission | Values |
| --- | --- |
| Accesses consent state | `analytics_storage` (write), `ad_storage` (write), `ad_user_data` (write), `ad_personalization` (write) |
| Calls window functions | `exampleConsentGet`, `exampleConsentRegister`, `exampleConsentAck` |

No cookie reads, no custom HTML, no additional window calls, no logging of choice values. A short illustrative sandbox body:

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

let initialised = false;
try {
  apply(callInWindow('exampleConsentGet'));
  callInWindow('exampleConsentAck');
  callInWindow('exampleConsentRegister', (granted) => {
    apply(granted === true);
  });
  initialised = true;
} catch (error) {
  apply(false);
}

if (initialised) {
  data.gtmOnSuccess();
} else {
  data.gtmOnFailure();
}
```

This snippet is illustrative and must be validated in GTM's template editor and Preview before publishing. When `A04` ships, the canonical template lives in `gtm/consent.tpl` with any manual reproduction steps in `gtm/README.md`.

### Ordering requirement

Confirm in Preview that consent initialization sees the grant **before any event tag fires**. Gate any alternative Google tag initialization on an explicit post-update ready event and verify the sequencing before releasing events. If the order cannot be demonstrated, do not publish the container.

## Firing checks on measurement tags

Require the `analytics_storage` consent check as an **additional firing check on all three measurement tags** (Google tag, GA4 `page_view`, GA4 `generate_lead`) — never on the consent template itself, which must fire before consent is granted so it can set the state. Without this check, events queued during loading or a stale document could reach tags in an unexpected state.

## Withdrawal and residual traffic

On withdrawal, expiry, invalidation or version change the loader:

1. Moves to `revoked` synchronously **before** any storage or network work.
2. Clears pending queues, path dedupe state and generation tokens so late script or callback completions are ignored.
3. Updates all four consent types to `denied` through the registered listener, so GTM receives `updateConsentState`.
4. Informs same-origin tabs to re-read storage.
5. Deletes visible owned `_ga` and `_ga_*` cookies at the configured domains and paths, without touching unrelated sibling cookies.
6. Verifies deletion where possible and requires a reload into a denied document after a saved refusal. At the next denied startup on the isolated demo origin, remnant owned cookies are checked again.

Client code cannot recall requests already sent, cannot reliably unload Google's runtime or clear cookies it cannot access. Inspect the transition in browser dev tools for residual pings (`T01`) and block rollout if unexpected traffic persists. Withdrawal stops future collection in that browser; erasing historical data is a separate controller process (`O01`).

## Failure matrix

| Failure | Loader result | User impact |
| --- | --- | --- |
| Blank or malformed `NEXT_PUBLIC_GTM_ID` | `disabled` | None; preferences and synthetic form still work |
| Missing or mismatched `NEXT_PUBLIC_SITE_ORIGIN` | `disabled` | None |
| Unapproved, error or query/hash-bearing route | No load (`idle`/`disabled` for that document) | None |
| Invalid, expired, conflicting or old-version cookie | Effective denial; banner shown | User chooses again |
| Script blocked or offline | `failed` after timeout; queue discarded | Site works; no events |
| Bridge missing or hostile value in GTM | Consent stays denied; template reports failure | No collection |
| Acknowledgement timeout | `failed`; queue discarded | No collection |
| Storage write failure on save | Tracking stays off; warning shown | Reset instructions shown |
| Consent revoked during load | Queue and callbacks discarded | Navigation and forms continue |

## Planned source files

| Target file | Responsibility | Issue |
| --- | --- | --- |
| `apps/example/src/lib/tracking.ts` | Loader state machine, guards, bridge, queue, cleanup | `A04` |
| `apps/example/src/lib/consent-bridge.ts` | Narrow window bridge and generation handling | `A04` |
| `gtm/consent.tpl` | Inspected sandbox consent template | `A04` |
| `gtm/events.json` | Event and payload contract fixture used by tests | `A08` |
