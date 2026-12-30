---
title: Troubleshooting and recovery
description: Diagnose duplicate or missing events, consent ordering failures, late loads, stale cookies and tracker failures, with both rollback methods.
---

Last reviewed: 2026-12-30.

Use clean profiles, synthetic data and the sandbox container while diagnosing. Never paste live IDs, request captures, cookies or account screenshots into a public issue.

## Quick diagnosis table

| Symptom | Likely causes | First checks | Action |
| --- | --- | --- | --- |
| Google requests on first load | GTM injected by another plugin or layout; ID committed into the build; browser extension; stale old build cached | Search the built HTML for `googletagmanager`; inspect Network initiator; check env vars in the deployed build | Remove the injection, clear the ID and rebuild/redeploy; purge stale assets; retest denied load. Treat pre-consent collection as an incident |
| No events after accepting | ID blank or invalid; origin mismatch; route not allowlisted; script blocked; acknowledgement timeout; template permission error; firing check unsatisfied | Console and Network for script load; Preview timeline for template success/failure; check `exampleConsentGet()` in console; check bridge names and permissions | Fix configuration, republish a new named container version, rebuild if env changed, reverify in Preview and clean browser |
| `agency_page_view` fires twice | React Strict Mode effects not deduped; GA4 automatic page view not disabled; tag fires on Initialization and on custom event; navigation listener plus restore both emit | Preview event timeline; GA4 DebugView; network request count | Keep one emitter path, dedupe consecutive identical paths, disable Enhanced Measurement including history changes, keep Google tag `send_page_view=false` |
| Missing page view on first grant | Emit waits only for route change; queue flushed before acknowledgement; path considered ineligible; restore dedupe suppresses the first grant | Preview sequence; check allowlist and canonical path; inspect acknowledgement flag | Emit once for the current eligible route on first grant or restore, then once per distinct committed path; fix acknowledgement ordering |
| Page view after withdrawal | Gate not closed synchronously; queued event flushed by late script load; consent listener not updating all four keys; another tab still active | Preview/Network after withdrawal; inspect `updateConsentState`; check tabs | Close gate first, clear queues and generation tokens, update all four denied, notify tabs. Block rollout if any collection persists |
| Lead fires twice or after refusal | Event emitted before `accepted`, no same-generation check, token not marked when suppressed, replay on regrant | Network request order; Preview `agency_lead` count; inspect dedupe state | Emit once only after `accepted` in the same consent generation; mark processed IDs even when suppressed; never replay |
| Lead form fails when tracker is blocked | Submission code awaits tracker or shares error path with analytics | Block `googletagmanager.com`, submit; inspect error handling | Decouple analytics from form success; tracker failures must be contained |
| Banner reappears after every reload | Storage write fails or read-back validation rejects; cookie blocked or wrong attributes; clock skew; `noticeVersion` mismatch | Application → Cookies; console warnings; validation rules | Fix cookie attributes (host-only, `Path=/`, `SameSite=Lax`, `Secure` on HTTPS), fix validation, show reset instructions on failure |
| Tracking stays on after expiry or version change | Revalidation not wired to timer, visibility, focus or `pageshow`; stale client build | Change `expiresAt` / `noticeVersion` in dev tools on isolated origin; reload and navigate | Revalidate on timer, before dispatch, visibility, focus and `pageshow`; bump version only with a release note about stale sessions |
| Analytics cookies remain after withdrawal | Owned cookie names/domains/paths not matched; cookies set on another domain; inaccessible HttpOnly cookie | Application → Cookies for `_ga`, `_ga_*`; check configured domains and paths | Delete only visible owned cookies at configured domains/paths; document inaccessible cookies; verify next denied startup recheck |
| Preview shows tag firing before consent state updates | Consent template not on Consent Initialization trigger; tags initialized earlier; template failed or missing permissions | Preview timeline; template status; permissions list | Fix trigger and template, never use Custom HTML; if an alternative Google tag initialization is used, gate it on an explicit post-update ready event and verify before releasing events |
| Events count differs between Preview and clean browser | Debug instrumentation, extensions, cache or timing differences; Preview session attached to wrong container | Repeat in a clean profile with cache disabled | Trust the clean-browser network observation; resolve differences before launch |
| Docs site links or downloads 404 after deploy | Root-absolute link dropped the base path; custom domain changed base; missing template file | Run `pnpm check:links` and `node scripts/check-contract.mjs`; inspect deployed URL under the base path | Use relative links, keep public templates in `apps/docs/public/templates`, rebuild with correct `SITE_ORIGIN`/`BASE_PATH` |

## Consent ordering failures

The most common launch blocker is a tag firing before the consent template has applied the updated state. Verify:

1. **Consent Initialization – All Pages** uses the built-in Consent Initialization trigger and fires first.
2. The template calls `setDefaultConsentState` with all four keys denied **before** reading the bridge.
3. `exampleConsentGet` returns strict boolean `true` only for a valid grant; missing function or non-boolean means denied.
4. `updateConsentState` grants only `analytics_storage`, keeping all three ad keys denied.
5. `exampleConsentAck` is called after `updateConsentState`; the loader flushes only after acknowledgement **and** script load.
6. All three measurement tags require `analytics_storage`; the consent template does not.
7. Preview shows the granted state before the Google tag or event tags fire.

If the order still cannot be demonstrated, **do not publish**. Keep the ID blank and pause the container.

## Late loads and blocked scripts

- **Slow script:** the loader stays `loading`, queue stays bounded by count and timeout, and no event flushes without acknowledgement. On timeout the state becomes `failed`, the queue is discarded, and a later grant does not replay old events.
- **Blocked script:** network error moves to `failed`; navigation and synthetic form still work. Do not add retries that create duplicate loaders.
- **Withdrawal during load:** the generation token invalidates callbacks; script load completion and acknowledgements from the old generation are ignored; no event is sent.
- **Reload after failure:** a fresh eligible action starts a new generation; nothing from the failed generation is replayed.

## Both rollback methods

### 1. Container rollback (no app release)

1. Pause the affected measurement tags or publish the previous named container version with notes.
2. Keep the consent template default denial in place.
3. Repeat Preview and clean-browser checks: all four keys denied when denied, no measurement tag fires pre-consent, expected counts after grant.
4. Record the rollback version, time, operator and reason privately.

### 2. App/ID rollback (build and deploy)

1. Clear `NEXT_PUBLIC_GTM_ID` and rebuild/redeploy, or restore the previous known-good build. Do not edit a running deployment in place.
2. Purge stale CDN/browser assets where applicable so old HTML or scripts are not served.
3. Verify in a clean profile: no Google requests, no `_ga*` cookies, navigation and form work.
4. If a previously granted browser still has analytics cookies, verify withdrawal and reload behavior; historical erasure is separate (`O01`).

### Docs rollback

Revert the bad commit on `main` (or re-run the Pages workflow for a verified commit) and confirm deep links, downloads and search under the base path. Use `pnpm check:docs` before pushing the fix.

## When to stop and escalate

Stop collection immediately and follow [Rollback and emergency stop](../../operations/rollback/) if you observe:

- any Google request before a valid choice or after withdrawal that you cannot explain,
- form values, tokens, referrers or sensitive paths in outbound requests,
- duplicate tags or a container change without review,
- a breach or suspected personal data breach.

Record limited evidence privately (UTC time, build/container version, sanitized observations), escalate to the processor as required and assess breach notification duties per `O03`. Do not include live identifiers or personal data in public issues; use the synthetic reproduction steps above or report privately per `SECURITY.md`.
