---
title: Consent contract
description: Choice storage schema, validation, accessible controls, persistence failure handling, withdrawal and the replaceable proof adapter.
---

Last reviewed: 2026-12-30.

This page is the implementation contract for consent capture and lifecycle in the example app. It is normative for `A02` (storage), `A03` (interface and persistent withdrawal) and `A07` (policy pages). The example is planned; the file paths below are the agreed targets, not links to existing code.

## Core guarantees

1. The layout is server-rendered with **one persistent client provider**. Initial HTML, hydration, absent JavaScript, storage errors, missing IDs and unsupported pages all permit normal use without Google. The provider starts in the `unknown` state with **effective denial** and reads client storage only after mount. Scroll, navigation, inactivity or closing the page are never treated as agreement.
2. A **nonblocking banner** identifies the controller/operator and Google, explains optional visit measurement and accepted-demo measurement, links to privacy and cookie information, and offers **Reject optional**, **Allow analytics** and **Manage choices**. Refusal and acceptance have equal visual prominence and equal interaction cost.
3. Preferences show locked necessary storage and an **Analytics** switch that starts off, with purpose, provider, cookies, durations, transfers and withdrawal information. **Save** is explicit. Cancel or Escape discards the draft. Focus is trapped only in the modal, restored on close, and controls are labelled and usable with keyboard, screen reader, zoom, mobile and reduced motion.
4. The footer always shows **Cookie settings** and, while analytics is active, a one-click **Withdraw analytics** control — including on error pages.

## Storage format

A choice is stored as URL-encoded JSON in a **host-only** cookie named `example_consent`:

| Attribute | Value |
| --- | --- |
| Name | `example_consent` |
| Host-only | No `Domain` attribute |
| `Path` | `/` |
| `SameSite` | `Lax` |
| `Secure` | Required on HTTPS; HTTPS itself required outside `localhost` |
| `Max-Age` | Remaining seconds until `expiresAt` (no rolling refresh) |
| Readability | JavaScript-readable; this is a preference, **not** an authentication credential |

Fields (exact keys and types):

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
- `necessary` is always `true` (strictly necessary storage for the preference itself).
- `analytics` is a boolean.
- **Maximum lifetime is 180 days** (15,552,000,000 ms), measured from `decidedAt` for either choice. This is an illustrative engineering limit, not a universal legal rule. The same limit applies to refusal and grant; there is no rolling renewal.

Validation rejects anything that does not match the exact schema: extra or missing keys, wrong types, non-integer timestamps, unknown schema or notice version, `decidedAt` in the future beyond a small clock tolerance, `expiresAt <= decidedAt`, lifetime above the maximum, malformed URL encoding or JSON, and conflicting duplicate `example_consent` cookies. Invalid, expired or absent data is treated as **unknown with effective denial**.

### Notice versioning

`noticeVersion` is independent of the storage schema and is bumped whenever a material change occurs to purpose, provider, scope or the choices offered. A stored choice with an older version is not reused: the banner returns, tracking stays off until a new choice is stored, and the old value is overwritten or expired.

## Save, read-back and failure handling

Before enabling anything:

1. Serialize the next value and write the cookie.
2. Read it back and run full validation.
3. Compare the read-back value with the intended choice.
4. Only then enable analytics and start tracking.

If any step fails:

- Keep tracking off and show a **nonblocking persistence warning** with reset instructions (clear the site's cookie or use browser site-data controls).
- On **withdrawal**, close the application gate synchronously first, even if storage writes fail. Then attempt to overwrite the cookie with a refusal; if the overwrite fails, attempt to expire the stale grant with `Max-Age=0` at the same host-only path.
- If the old grant cannot be cleared, prevent reactivation by a reload (for example by keeping a refusal marker in memory for the session and surfacing the failure) and tell the user how to clear site data.
- Never delay stopping collection to write a receipt or report a failure. Persistence failures are surfaced, not silently swallowed.

## Revalidation and cross-tab behavior

The provider revalidates the stored choice:

- on a timer while the document is open,
- immediately before every event dispatch,
- on `visibilitychange` and `focus`,
- on `pageshow`, including back-forward cache restores.

Invalidation, expiry or removal revokes active tracking and restores the banner. Same-origin tabs are informed through `BroadcastChannel`, followed by a storage reread; a bounded polling fallback covers environments where neither is reliable. Withdrawal in one tab updates the others without a reload.

**Stale session risk:** a new build or a changed notice version cannot instantly invalidate an already open old client that still runs the previous code. Document this risk in the deployment review and ensure notice changes are accompanied by a release that revalidates aggressively on visibility and navigation.

## Withdrawal and cleanup

On withdrawal the app:

1. Closes the gate synchronously so no new event can pass.
2. Clears pending queues, path dedupe state and any scheduled callbacks.
3. Invalidates generation tokens so late script or callback completions are ignored.
4. Updates all four Google consent types to `denied` through the registered listener.
5. Notifies same-origin tabs and requires them to re-read storage.
6. Deletes visible cookies the site owns: `_ga` and `_ga_*` at configured domains and paths. It must not erase unrelated sibling cookies.
7. Verifies deletion and asks the user to reload into a denied document after saving a refusal; at the next denied startup, remnant owned cookies are rechecked on the isolated demo origin.

Be explicit in the privacy notice and operations guide: client code cannot recall requests already sent, cannot reliably unload vendor runtime and cannot clear cookies it cannot access. Inspect the withdrawal transition in a browser for residual pings (`T01`); block rollout if unexpected traffic persists. Withdrawal from a browser stops future collection in that browser; erasing historical data is a separate controller process (`O01`).

## Replaceable evidence adapter

The preference cookie controls the demo. A production controller must decide separately whether it needs a consent receipt (`L04`). The app therefore defines a **replaceable evidence adapter contract**:

- A default no-op adapter with **synthetic fixtures only**; there is **no public logging endpoint** and no receipt is collected by this repository.
- If a deployment requires a durable receipt, activation waits for successful recording of the grant before any event is sent; if recording fails, the behavior is the same as a persistence failure (stay off, surface a warning).
- Withdrawal is **never delayed** for a failed receipt. Stop collection first, then record the withdrawal with best-effort retry and incident handling.
- Adapter payloads minimize identifiers: no raw IP, no fingerprint, no full URL, no form data, no GA client ID joins unless a specific approved lawful basis and necessity assessment says otherwise. A typical private receipt uses a random reference, UTC time, notice and choice version, choice, method and revocation history.
- Retry and failure paths record only minimized metadata and must not block navigation or form success.

## UI acceptance checklist

- [ ] Initial HTML and hydration show no flash of tracking and no loaded GTM.
- [ ] Reject optional and Allow analytics are equally prominent; Manage choices opens preferences.
- [ ] Preferences: locked necessary storage, Analytics off initially, purpose/provider/cookies/durations/transfers explained, explicit Save, Cancel/Escape discards draft.
- [ ] Focus is trapped only while the modal is open and returns to the invoking control on close.
- [ ] Controls have accessible names, visible focus, zoom support, mobile layout and reduced-motion behavior.
- [ ] Footer **Cookie settings** is present on every page, including 404.
- [ ] When analytics is active, footer **Withdraw analytics** stops tracking in one action.
- [ ] Storage failure keeps tracking off and shows reset instructions.
- [ ] Version change, expiry and malformed/conflicting cookies show the banner and keep tracking off.

## Source map and issues

| Target file | Responsibility | Issue |
| --- | --- | --- |
| `apps/example/src/lib/consent.ts` | Schema, validation, cookie write/read/delete, expiry | `A02` |
| `apps/example/src/components/ConsentProvider.tsx` | State machine, revalidation, cross-tab sync, bridge exposure | `A02`, `A03` |
| `apps/example/src/components/ConsentBanner.tsx` | First-layer banner, equal prominence, policy links | `A03` |
| `apps/example/src/components/Preferences.tsx` | Draft dialog, focus trap, details, Save/Cancel | `A03` |
| `apps/example/src/components/Footer.tsx` | Persistent Cookie settings and Withdraw analytics | `A03` |
| `apps/example/src/content/{consent.en.ts,privacy.md,cookies.md}` | Extractable strings and clearly marked sample policies | `A07` |

These files are not in the tree yet; see the repository issues for `A02`, `A03` and `A07`.
