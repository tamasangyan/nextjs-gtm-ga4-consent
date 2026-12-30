---
title: GTM container runbook
description: Reproduce one inspected GTM web container with a consent initialization template, two Data Layer Variables and three measurement tags, then prove ordering and publish a named version.
---

Last reviewed: 2026-12-30.

This runbook reproduces the container side of the contract in [Tracking lifecycle](../../implementation/tracking/) and [Routes, events and leads](../../implementation/events/). It uses one intended GTM web container, one original sandbox template, two Data Layer Variables and three tags. Use placeholders in any public note (`GTM-XXXXXXX`, `G-XXXXXXXXXX`); keep real container and measurement IDs private.

Until `A04` and `D03` ship the canonical `gtm/consent.tpl` and `gtm/README.md`, reproduce the template from the steps below and validate it in GTM's template editor and Preview. Never import or publish an opaque production container export.

## Preconditions

- [ ] Dedicated sandbox GA4 web stream prepared per [GA4 property setup](../ga4/); Enhanced Measurement fully off.
- [ ] Named least-privilege GTM accounts with MFA; a second reviewer available for publish approval (`O02`).
- [ ] Confirmed consent defaults in the app build: blank ID unless intentionally built for the sandbox, matching `NEXT_PUBLIC_SITE_ORIGIN`, approved route.
- [ ] No production tags, Custom HTML or unrelated variables in the container.
- [ ] Container and environment details recorded privately with owner and review date.

## 1. Create the container and variables

1. Create **one** GTM web container for the sandbox origin. Do not install a second container or a duplicate Google tag through another plugin.
2. Under **Variables → User-Defined Variables**, create two **Data Layer Variable** variables (version 2, not legacy):

   | Variable name | Data Layer Variable Name | Notes |
   | --- | --- | --- |
   | `DLV - page_location` | `page_location` | Version 2; no default value needed; the app sends canonical origin + pathname |
   | `DLV - page_title` | `page_title` | Version 2; fixed allowlisted title |

3. Do not create variables for form fields, referrers, search terms or user identifiers.

## 2. Create the consent template and tag

1. In **Templates → Tag Templates**, create a new template named **Consent Initialization – All Pages**.
2. Use the sandbox body from [Tracking lifecycle](../../implementation/tracking/#gtm-consent-template). Summary of required behavior:
   - `setDefaultConsentState` sets `analytics_storage`, `ad_storage`, `ad_user_data` and `ad_personalization` to `denied` globally, with no region.
   - `callInWindow('exampleConsentGet')` reads the synchronous bridge. Only a strict `true` grants anything.
   - `updateConsentState` grants **only** `analytics_storage`; the three ad keys stay `denied` in every update.
   - `callInWindow('exampleConsentRegister', onConsentChange)` registers the single change listener; `onConsentChange` applies the same four-key mapping whenever the bridge value changes.
   - `callInWindow('exampleConsentAck')` runs immediately after the initial `updateConsentState`.
   - Success or failure is returned explicitly; default denial is applied before any bridge call.
   - No cookies are read or written in GTM; no Custom HTML; no `gtag('consent', ...)`.
3. In the template's **Permissions** tab, allow only:
   - **Accesses consent state:** `analytics_storage` (write), `ad_storage` (write), `ad_user_data` (write), `ad_personalization` (write).
   - **Calls window functions:** `exampleConsentGet`, `exampleConsentRegister`, `exampleConsentAck`.
   If the editor demands any other permission, stop and review the template code.
4. Create a tag named **Consent Initialization – All Pages** using this template, triggered on **Consent Initialization – All Pages** (the built-in initialization trigger, not a page view trigger). Do **not** add an `analytics_storage` firing check to this tag: it must run before the state can be granted.

## 3. Create the three measurement tags

Use one placeholder destination `G-…` (your sandbox stream measurement ID) inside the container only.

| # | Tag name | Tag type | Trigger | Configuration | Consent firing check |
| --- | --- | --- | --- | --- | --- |
| 1 | `Google tag - sandbox` | Google Tag | **Initialization – All Pages** | Destination `G-…`; boolean `send_page_view=false`; reviewed privacy settings (no user data, no ads, no signals); configure safe `page_location`/`page_title` where the tag allows overrides | Require `analytics_storage` |
| 2 | `GA4 Event - page_view` | GA4 Event (via Google tag) | **Custom Event**: event name equals `agency_page_view` (exact match, case-sensitive) | Event name `page_view`; `page_location` = `DLV - page_location`; `page_title` = `DLV - page_title`; no other parameters | Require `analytics_storage` |
| 3 | `GA4 Event - generate_lead` | GA4 Event (via Google tag) | **Custom Event**: event name equals `agency_lead` (exact match, case-sensitive) | Event name `generate_lead`; no submission parameters, no token, no form values | Require `analytics_storage` |

Details that matter:

- The Google tag uses **boolean** `send_page_view=false`. Do not send an automatic initial page view from this tag; the app emits `agency_page_view` when a route is eligible after consent.
- Distinguish the two custom events from GA4's automatic events and from each other. Triggers use `Some Custom Events` with exact equality, not regex or "contains".
- Add the `analytics_storage` consent firing check to **all three** measurement tags (in the tag's advanced consent settings where the current GTM UI exposes "Require additional consent for tag to fire"). Never add it to the consent template.
- No remarketing, Ads, user-provided data, User-ID, custom HTML, iframes, or additional tags in this container.

## 4. Prove ordering in Preview

1. Enable **Preview** and load the sandbox build on an approved route. Use a clean browser profile.
2. With no choice stored, confirm **Consent Initialization – All Pages** fires and sets all four defaults to `denied`; no measurement tag fires; no page view tag fires; no GA4 request is sent.
3. Accept analytics in the app. Confirm the sequence in Preview:
   - Consent Initialization sees the updated state (`analytics_storage: granted`, all three ad keys `denied`) **before** any event tag fires.
   - The acknowledgement call happens after `updateConsentState`.
   - `agency_page_view` fires once and the GA4 `page_view` tag sends once with canonical `page_location` and the fixed `page_title`.
4. Submit the synthetic demo lead once. Confirm exactly one `agency_lead` and one `generate_lead` fire with no submission parameters.
5. Navigate `/ → /about → /contact`. Confirm one page view per distinct route and no duplicate from Enhanced Measurement.
6. Withdraw analytics. Confirm `updateConsentState` sets all four keys to `denied`, no further measurement tag fires, and a reload starts denied.
7. If **initialization does not demonstrably see the grant before any event**, do not publish. Do not try to compensate with Custom HTML or delays. Gate any alternative Google tag initialization on an explicit post-update ready event and verify the sequencing before releasing events.

The full verification matrix, including clean-session comparison and Tag Assistant/DebugView, is in [Browser and network checks](../../verify/browser/) and [Tag Assistant and DebugView](../../verify/tag-assistant/).

## 5. Publish and verify

1. Review the workspace diff with a second person. Update version notes with the change, approver, date, sandbox evidence reference (private) and rollback version.
2. Publish a **named container version**. Never publish an unnamed draft or auto-approve changes you have not reviewed.
3. Rebuild/redeploy the intended environment with the reviewed sandbox build, purge stale assets where applicable and repeat the verification.
4. In GA4 DebugView and Realtime on synthetic data, confirm one page view per transition and one lead event. If desired, mark `generate_lead` as a key event only after it appears in the sandbox stream.
5. Repeat once in a clean browser with no debug extensions or Preview instrumentation to confirm real network behavior.

A green build never proves GTM or GA4 settings are correct. Only sandbox execution evidence does, and that evidence stays private.

## 6. Rollback

- **Preferred for container-only issues:** pause the affected tags or publish the previous named version, then repeat the smoke test.
- **For app-side or ID issues:** clear `NEXT_PUBLIC_GTM_ID` and rebuild/redeploy (or restore the previous build), purge stale assets and retest a denied page load.
- Never rewrite a published version silently; publish a new named version with notes and record the rollback.

See [Rollback and emergency stop](../../operations/rollback/) and `O02`.

## Definition of done

- [ ] One sandbox container, two v2 Data Layer Variables, one consent template, three measurement tags, no Custom HTML.
- [ ] Template permissions limited to the four consent keys and three bridge calls.
- [ ] All three measurement tags require `analytics_storage`; the consent template does not.
- [ ] Preview shows initialization seeing the grant before any event; one page view per transition; one lead event per accepted submission.
- [ ] Named version published with notes, second reviewer and rollback version recorded privately.
- [ ] Clean-browser recheck completed on synthetic data.

## Failure action

If consent ordering cannot be demonstrated, if any pre-consent request appears, if duplicate or missing events cannot be explained, or if the container needs Custom HTML or extra permissions, pause the container and do not launch. Leave `NEXT_PUBLIC_GTM_ID` blank in production until the cause is fixed and re-verified (`R01`, `O02`).

## References

See [Authoritative references](../../references/) for G1 (consent mode and template APIs), G2 (consent checks and manual page views), G3 (configuration fields and PII) and G5 (Analytics terms). Checked 2026-12-30.
