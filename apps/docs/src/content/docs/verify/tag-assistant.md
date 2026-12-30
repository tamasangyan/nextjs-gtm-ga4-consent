---
title: Tag Assistant and DebugView
description: Prove consent initialization order and event counts in GTM Preview, Tag Assistant and GA4 DebugView, then repeat in a clean browser without instrumentation.
---

Last reviewed: 2026-12-30.

Preview, Tag Assistant and DebugView show what the container and GA4 receive, but they do not replace clean-browser network checks. Run both on synthetic data. Keep screenshots, IDs and session details private.

## Before you start

- [ ] Sandbox GA4 stream and GTM container prepared per [GA4 property setup](../../setup/ga4/) and [GTM container runbook](../../setup/gtm/).
- [ ] Sandbox build deployed with the matching `NEXT_PUBLIC_GTM_ID`, matching `NEXT_PUBLIC_SITE_ORIGIN` and approved routes only.
- [ ] Clean test profile; no other GTM containers, tag assistants or extensions.
- [ ] A private scratchpad for observations (no real IDs or cookies copied into public issues).

## 1. GTM Preview and Tag Assistant

1. Open the container in GTM and click **Preview**. Enter the sandbox origin and connect the tag assistant session.
2. **No choice stored (unknown/denied):**
   - Confirm **Consent Initialization – All Pages** returned success.
   - Inspect its consent state: `analytics_storage`, `ad_storage`, `ad_user_data` and `ad_personalization` are all `denied`.
   - Confirm the Google tag and both GA4 Event tags did **not** fire and no GA4 request was sent.
3. **Accept analytics in the app:**
   - Confirm the bridge getter returns `true` and `updateConsentState` is called.
   - Confirm in the tag timeline that the updated consent state (`analytics_storage: granted`, three ad keys `denied`) is visible **before** the Google tag or any event tag fires.
   - Confirm `exampleConsentAck` was called after `updateConsentState` and the `agency_page_view` event fired once after the acknowledgement.
   - Confirm the Google tag fires on **Initialization – All Pages** with `send_page_view=false`; no automatic page view is sent by it.
4. **Verify route events:**
   - Navigate `/ → /about → /contact`. Confirm `agency_page_view` fires once per distinct path and the GA4 Event tag sends `page_view` with the mapped `page_location` and `page_title` Data Layer Variables.
   - Confirm there is no duplicate automatic page view from Enhanced Measurement.
5. **Verify the lead event:**
   - Submit the synthetic lead once. Confirm `agency_lead` fires once with only `event`, and `generate_lead` sends once with no submission parameters.
6. **Verify consent checks:**
   - In the three measurement tags' details, confirm the `analytics_storage` firing check appears and is satisfied only when granted.
   - Confirm the consent template has no `analytics_storage` firing check (it must run to set the state).
7. **Withdraw analytics:**
   - Confirm `updateConsentState` changes all four keys to `denied`, no measurement tag fires afterwards, and a reload starts with all four denied and no measurement tags.

### Expected Preview sequence

| Order | Event / tag | Consent state before firing | Expected outcome |
| --- | --- | --- | --- |
| 1 | Consent Initialization – All Pages | denied / denied / denied / denied | Template runs, sets defaults, reads bridge, updates `analytics_storage` if granted, calls acknowledgement |
| 2 | Google tag (Initialization – All Pages) | `analytics_storage` granted only if valid choice | Fires once with `send_page_view=false`; sends no page view event by itself |
| 3 | App `agency_page_view` → GA4 Event `page_view` | `analytics_storage` granted | Fires once per eligible route transition; both DLVs present |
| 4 | App `agency_lead` → GA4 Event `generate_lead` | `analytics_storage` granted | Fires once per eligible accepted lead; no extra parameters |
| 5 | Withdrawal update | All four denied | No subsequent measurement tag fires |

If step 1 does not demonstrably precede step 2 and step 3, **do not publish**. The app's acknowledgement plus script load is necessary for flushing, but only this Preview check proves that tag initialization observed the granted state.

## 2. GA4 DebugView and Realtime

1. In GA4 Admin → DebugView (or Realtime), open the sandbox stream and connect the test device or use the Preview session.
2. Confirm events arrive only after acceptance:
   - one `page_view` per eligible route transition with the expected page location and title;
   - one `generate_lead` per accepted synthetic lead; no form values, tokens or referrers in event parameters;
   - no events while denied, after withdrawal, or from unapproved routes.
3. Check that no automatic page views, form events or scroll events arrive from Enhanced Measurement.
4. After the event appears, mark `generate_lead` as a key event if your sandbox review wants to test conversion reporting. Do not mark it before it appears or assume the marking affects collection.
5. Confirm `page_view` does not send a raw referrer or query-bearing URL. Inspect event parameters in DebugView detail rather than assuming defaults.

## 3. Clean-browser comparison (uninstrumented)

Debug tools can change timing and hide real requests. Repeat the essential checks in a **clean browser profile with no Preview session and no debug extensions**:

1. Denied load: Network panel shows zero Google requests; Application → Cookies shows no `_ga*`.
2. Grant: one `gtm.js`, one `page_view` request for the current route.
3. Navigate: one request per distinct route, no duplicate automatic view.
4. Lead: one `generate_lead` request after `accepted` with no submission parameters.
5. Withdraw: no further collection requests; owned `_ga*` cookies removed where visible; reload starts denied.
6. Compare counts with Preview/DebugView. If they differ, trust the clean-browser network observation and troubleshoot before launch.

## 4. What this evidence does and does not prove

- **Proves:** the sandbox container's tags and triggers loaded as configured in this session; the ordering of consent initialization relative to tags; the event counts and parameters seen by GTM and GA4 for the tested flows.
- **Does not prove:** that production is configured identically; that legal bases, notices, contracts or transfers are adequate; that the app passes its automated tests; that other tags or Google automatic collection settings are absent in a different container; or that consent evidence satisfies Article 7 (see `L04`).

Record the Preview test date, container version, build SHA, tester, browser and observed sequence in your private evidence pack. Use the blank [evidence template](../../templates/evidence/). Never publish screenshots or session links containing real IDs or account details.

## Failure action

- Consent initialization fires after any measurement tag, or events flush before acknowledgement → stop, unpublish/pause the container version, fix ordering and repeat Preview before any release.
- Events arrive while denied, duplicate, missing or carry extra parameters → use [Troubleshooting and recovery](../troubleshooting/) and keep analytics off until resolved.
- DebugView and clean-browser counts disagree → treat the clean-browser result as authoritative and investigate the instrumentation difference.
- Anything suggests pre-consent collection → treat as an incident per [Rollback and emergency stop](../../operations/rollback/).
