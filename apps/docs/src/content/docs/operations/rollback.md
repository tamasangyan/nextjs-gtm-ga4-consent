---
title: Rollback and emergency stop
description: Stop collection quickly, choose between container rollback and app ID removal, verify the outcome, handle residual traffic and separate withdrawal from historical erasure.
---

Last reviewed: 2026-12-30.

Use this page when analytics must stop now — a failed gate, unexpected traffic, a bad container change, accidental pre-consent collection or a data leak. The first goal is to stop further collection, then contain and verify, then fix and retest. Keep evidence limited and private; never post live IDs, captures, cookies or personal data in public issues.

## Choose the stop method

| Situation | First action | Then |
| --- | --- | --- |
| Bad or unapproved GTM container change | Pause the affected measurement tags or publish the previous named version | Re-run Preview and clean-browser smoke tests; record version and reason (`O02`) |
| Suspected app-side issue (ID exposed, pre-consent load, bad route, header/CSP missing) | Clear `NEXT_PUBLIC_GTM_ID` and rebuild/redeploy, or restore the previous known-good build | Purge stale assets/CDN cache; retest a denied load in a clean profile |
| Suspected data leak in outbound payloads | Stop collection as above and preserve minimal evidence privately | Assess breach duties (`O03`), rotate secrets if exposed, fix and retest |
| Compromised account | Revoke sessions/keys, remove or restrict the account, enable/verify MFA | Pause container or disable ID; review changes and evidence |
| Docs site issue (broken links, leaked content) | Revert the bad commit on `main` or re-run Pages for a verified commit | Re-run `pnpm check:docs`; confirm smoke checks under base path |
| Visitor wants to stop tracking in their browser | Footer **Withdraw analytics** or clear site data | Confirm no new requests after withdrawal; reload starts denied |

When in doubt, do both: pause the container **and** clear the ID with a rebuild/redeploy. Container pause stops new container activity; blank ID stops loading GTM at all.

## Step-by-step emergency stop

1. **Declare and assign.** Name an incident lead and recorder. Start a UTC timeline. Do not debate in public channels; use the private incident channel.
2. **Stop collection.**
   - Pause measurement tags in GTM or publish the previous named version.
   - Or clear `NEXT_PUBLIC_GTM_ID` in the deployment environment, rebuild and redeploy; or restore the previous known-good build.
   - Purge stale CDN/browser assets where applicable so old HTML or scripts are not served.
   - If a credential or secret leaked, rotate it and revoke sessions.
3. **Contain.** Restrict affected routes or accounts, disable unapproved sharing, and check for other environments (previews, staging, docs) with the same issue.
4. **Preserve limited evidence.** Record UTC time, build SHA, container version, affected routes, sanitized request observations and who did what. Do not copy personal data, full cookies, live IDs or raw captures into tickets or public issues.
5. **Assess and escalate.** Escalate to processors without undue delay. Assess whether personal data was involved and the risk to individuals; document breach decisions and any notifications per `O03` (authority without undue delay and where feasible within 72 hours of awareness; affected people without undue delay for high risk unless an exception applies).
6. **Fix and retest.** Fix the root cause, rebuild/republish a named version, repeat the full [browser and network matrix](../../verify/browser/) and Preview ordering checks, and have the second reviewer confirm.
7. **Reopen sign-off.** The controller records the decision to resume or stay off, with updated risks and next review ([Launch sign-off](../launch/)). Close the incident record with remediation and lessons learned.

## Verify the stop

After any rollback, confirm in a clean profile:

- [ ] First load shows zero `googletagmanager.com`, `google-analytics.com`, `doubleclick.net` requests and no preconnect/DNS hints.
- [ ] No `_ga` or `_ga_*` cookies are set; any existing visible owned cookies are removed on withdrawal where applicable.
- [ ] Navigation, preferences dialog, policy links and the synthetic form still work.
- [ ] A granted browser that reloads is denied (or uses the rolled-back build with blank ID) and no collection occurs.
- [ ] Docs deployment (if affected) serves deep links, downloads and search under the base path with no analytics.
- [ ] Rollback versions and timings are recorded privately.

## Withdrawal versus historical erasure

These are different processes:

- **Withdrawal** (visitor action or emergency stop) prevents new collection from that browser/document going forward. It cannot recall requests already sent, cannot reliably unload Google's runtime and cannot clear cookies it cannot access. Inspect the withdrawal transition for residual pings (`T01`); if unexpected traffic persists, block rollout and escalate.
- **Historical erasure** responds to a data subject request (`O01`). Use the GA4 user deletion capability with a permitted existing identifier where available, notify recipients/processors as required, cover exports, proof records and backups per `T03`, and explain limits. Clearing cookies in a browser never erases historical analytics data.

A notice-version change or expiry revokes active tracking and restores the banner on the next validation; open old clients cannot be invalidated instantly by a new build. Document that stale-session window and test visibility/focus/pageshow revalidation.

## Rollback drills

Test rollback at least annually and before first launch (`O04`):

1. Container rollback: publish the previous named version or pause tags in sandbox, time the change, repeat smoke tests and record.
2. App/ID rollback: clear the ID, rebuild/redeploy to sandbox, purge cache, confirm zero Google requests and working form/navigation.
3. Docs rollback: revert to the previous commit, confirm Pages workflow passes and links resolve.

Record the tested rollback owner, timing and gaps; a rollback that has never been tested is an open risk.

## Synthetic completed example

Incident `INC-2026-09` (synthetic): a sandbox tag fired `page_view` before consent because the consent template was triggered on Page View instead of Consent Initialization. Detected in Preview at 09:40 UTC; container paused 09:43; root cause confirmed; template trigger and permissions fixed; named version `v10` published 10:15; Preview and clean-browser matrix passed; controller approved resumption 10:40; incident record closed with retest evidence private. No real data involved in the drill.

## Failure action

If collection cannot be stopped, if unexpected traffic persists after rollback, or if personal data exposure is suspected, escalate to the controller and security lead immediately and follow `O03`. Keep analytics off until the fix is verified and sign-off is repeated. Do not claim a green build proves tracking stopped — only clean-profile network evidence does.

**References:** GDPR Arts 5, 7, 32–34 (L1); GTM consent checks (G2); GA4 user deletion (G6); GitHub Pages workflow permissions (D2). Checked 2026-12-30.
